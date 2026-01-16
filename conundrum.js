// Countdown Game - Conundrum Round Logic

// Word list: Common 9-letter English words for the conundrum
const CONUNDRUM_WORDS = [
    'wonderful',
    'christmas',
    'dangerous',
    'nightmare',
    'pineapple',
    'cardboard',
    'adventure',
    'chocolate',
    'fireplace',
    'libraries',
    'nightmare',
    'somewhere',
    'important',
    'something',
    'questions',
    'different',
    'countries',
    'happiness',
    'education',
    'knowledge',
    'beautiful',
    'mountains',
    'breakfast',
    'surprised',
    'thousands',
    'necessary',
    'sometimes',
    'dangerous',
    'celebrate',
    'challenge'
];

// Game state
let currentWord = '';
let scrambledWord = '';
let hasBuzzedIn = false;
let conundrumRoundComplete = false;

// DOM elements
const conundrumTiles = document.querySelectorAll('.conundrum-tile');
const conundrumTimerDisplay = document.getElementById('conundrum-timer');
const buzzButton = document.getElementById('buzz-btn');
const conundrumEntry = document.getElementById('conundrum-entry');
const conundrumInput = document.getElementById('conundrum-input');
const conundrumSubmitButton = document.getElementById('conundrum-submit-btn');
const conundrumResultDisplay = document.getElementById('conundrum-result-display');
const conundrumNewRoundButton = document.getElementById('conundrum-new-round-btn');

/**
 * Fisher-Yates shuffle to randomize letters
 */
function scrambleWord(word) {
    const letters = word.toUpperCase().split('');

    // Keep shuffling until we get a different arrangement
    let shuffled;
    do {
        shuffled = [...letters];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
    } while (shuffled.join('') === word.toUpperCase());

    return shuffled.join('');
}

/**
 * Display scrambled letters on the tiles
 */
function displayConundrum() {
    const letters = scrambledWord.split('');
    conundrumTiles.forEach(function(tile, index) {
        if (index < letters.length) {
            tile.textContent = letters[index];
            tile.classList.add('filled');
        } else {
            tile.textContent = '';
            tile.classList.remove('filled');
        }
    });
}

/**
 * Initialize a new conundrum round
 */
function initConundrum() {
    // Reset state
    hasBuzzedIn = false;
    conundrumRoundComplete = false;

    // Pick a random word
    const randomIndex = Math.floor(Math.random() * CONUNDRUM_WORDS.length);
    currentWord = CONUNDRUM_WORDS[randomIndex].toUpperCase();

    // Scramble the word
    scrambledWord = scrambleWord(currentWord);

    // Display on tiles
    displayConundrum();

    // Reset UI
    buzzButton.disabled = false;
    buzzButton.style.display = 'block';
    conundrumEntry.classList.remove('visible');
    conundrumInput.value = '';
    conundrumInput.disabled = false;
    conundrumSubmitButton.disabled = false;
    conundrumResultDisplay.textContent = '';
    conundrumResultDisplay.className = 'result-display';

    // Set current round to conundrum for timer display
    if (typeof currentRound !== 'undefined') {
        currentRound = 'conundrum';
    }

    // Set timer end callback for conundrum round
    if (typeof onTimerEnd !== 'undefined') {
        onTimerEnd = handleConundrumTimerEnd;
    }

    // Reset and start timer immediately
    if (typeof resetTimer === 'function') {
        resetTimer();
    }
    if (typeof startTimer === 'function') {
        startTimer();
    }
}

/**
 * Handle buzz-in: stop timer and show input
 */
function buzzIn() {
    if (hasBuzzedIn || conundrumRoundComplete) return;

    hasBuzzedIn = true;

    // Stop the timer
    if (typeof stopTimer === 'function') {
        stopTimer();
    }

    // Hide buzz button, show input
    buzzButton.disabled = true;
    buzzButton.style.display = 'none';
    conundrumEntry.classList.add('visible');
    conundrumInput.focus();
}

/**
 * Validate answer against current word using dictionary API
 */
async function validateConundrumAnswer(answer) {
    const normalizedAnswer = answer.toUpperCase().trim();

    // First check if it matches the current word
    if (normalizedAnswer !== currentWord) {
        return { valid: false, reason: 'Not the correct word' };
    }

    // Validate with dictionary API (same pattern as letters.js)
    try {
        const response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${answer.toLowerCase()}`
        );

        if (response.ok) {
            return { valid: true, reason: 'Correct!' };
        } else if (response.status === 404) {
            return { valid: false, reason: 'Not in dictionary' };
        } else {
            // Dictionary unavailable - accept if matches
            return { valid: true, reason: 'Correct!' };
        }
    } catch (error) {
        console.error('Dictionary API error:', error);
        // Network error - accept if matches the word
        return { valid: true, reason: 'Correct!' };
    }
}

/**
 * Submit the answer for validation
 */
async function submitConundrumAnswer() {
    if (conundrumRoundComplete) return;

    const answer = conundrumInput.value.trim().toUpperCase();

    // Don't allow empty submissions
    if (!answer) {
        conundrumResultDisplay.textContent = 'Enter the word first';
        conundrumResultDisplay.className = 'result-display error';
        return;
    }

    // Disable input during validation
    conundrumInput.disabled = true;
    conundrumSubmitButton.disabled = true;
    conundrumResultDisplay.textContent = 'Checking...';
    conundrumResultDisplay.className = 'result-display';

    // Validate the answer
    const result = await validateConundrumAnswer(answer);

    if (result.valid) {
        conundrumRoundComplete = true;
        conundrumResultDisplay.textContent = `Correct! +10 points`;
        conundrumResultDisplay.className = 'result-display success';

        // Reveal the word on tiles
        revealAnswer();

        // Report score to game mode if active
        reportConundrumScore(10);
    } else {
        conundrumRoundComplete = true;
        conundrumResultDisplay.textContent = `Incorrect. The word was: ${currentWord}`;
        conundrumResultDisplay.className = 'result-display error';

        // Reveal the correct word
        revealAnswer();

        // Report 0 points
        reportConundrumScore(0);
    }
}

/**
 * Reveal the correct answer on tiles
 */
function revealAnswer() {
    const letters = currentWord.split('');
    conundrumTiles.forEach(function(tile, index) {
        if (index < letters.length) {
            tile.textContent = letters[index];
        }
    });
}

/**
 * Handle timer end - auto-fail if not buzzed/answered
 */
function handleConundrumTimerEnd() {
    if (conundrumRoundComplete) return;

    conundrumRoundComplete = true;

    // Disable buzz button
    buzzButton.disabled = true;

    // If player buzzed in but didn't submit
    if (hasBuzzedIn) {
        conundrumInput.disabled = true;
        conundrumSubmitButton.disabled = true;
        conundrumResultDisplay.textContent = `Time's up! The word was: ${currentWord}`;
        conundrumResultDisplay.className = 'result-display error';
    } else {
        // Player didn't buzz in at all
        conundrumResultDisplay.textContent = `Time's up! The word was: ${currentWord}`;
        conundrumResultDisplay.className = 'result-display error';
    }

    // Reveal the correct word
    revealAnswer();

    // Report 0 points for timeout
    reportConundrumScore(0);
}

/**
 * Report conundrum score to game mode
 */
function reportConundrumScore(points) {
    if (typeof isGameMode !== 'undefined' && isGameMode) {
        if (typeof addScore === 'function') {
            addScore(points);
        }
        // Signal round completion
        if (typeof onRoundComplete === 'function') {
            onRoundComplete();
        }
    }
}

// Event listeners
if (buzzButton) {
    buzzButton.addEventListener('click', buzzIn);
}

if (conundrumSubmitButton) {
    conundrumSubmitButton.addEventListener('click', submitConundrumAnswer);
}

if (conundrumInput) {
    conundrumInput.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            submitConundrumAnswer();
        }
    });
}

if (conundrumNewRoundButton) {
    conundrumNewRoundButton.addEventListener('click', function() {
        // Reset timer first
        if (typeof resetTimer === 'function') {
            resetTimer();
        }
        initConundrum();
    });
}

// Watch for conundrum tab becoming active and auto-initialize
const conundrumSection = document.getElementById('conundrum-round');
if (conundrumSection) {
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'class') {
                const isActive = conundrumSection.classList.contains('active');
                // Initialize when section becomes active and tiles are empty
                if (isActive && conundrumTiles[0] && !conundrumTiles[0].textContent) {
                    initConundrum();
                }
            }
        });
    });
    observer.observe(conundrumSection, { attributes: true });
}

// Expose initConundrum globally for game.js tab switching
window.initConundrum = initConundrum;
