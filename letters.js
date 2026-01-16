// Countdown Game - Letters Round Logic

// Letter distributions (weighted like the TV show)
// More common letters appear more frequently
const VOWELS = [
    'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', // 15
    'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'E', // 21
    'I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', // 13
    'O', 'O', 'O', 'O', 'O', 'O', 'O', 'O', 'O', 'O', 'O', 'O', 'O', // 13
    'U', 'U', 'U', 'U', 'U' // 5
];

const CONSONANTS = [
    'B', 'B', // 2
    'C', 'C', 'C', // 3
    'D', 'D', 'D', 'D', 'D', 'D', // 6
    'F', 'F', // 2
    'G', 'G', 'G', // 3
    'H', 'H', // 2
    'J', // 1
    'K', // 1
    'L', 'L', 'L', 'L', 'L', // 5
    'M', 'M', 'M', 'M', // 4
    'N', 'N', 'N', 'N', 'N', 'N', 'N', 'N', // 8
    'P', 'P', 'P', 'P', // 4
    'Q', // 1
    'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', // 9
    'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', 'S', // 9
    'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', // 9
    'V', // 1
    'W', // 1
    'X', // 1
    'Y', // 1
    'Z' // 1
];

// Game state
let selectedLetters = [];
const MAX_LETTERS = 9;
let roundComplete = false;
let submittedWord = null;
let currentRoundScore = 0;

// DOM elements
const vowelButton = document.getElementById('vowel-btn');
const consonantButton = document.getElementById('consonant-btn');
const newRoundButton = document.getElementById('new-round-btn');
const tiles = document.querySelectorAll('.tile');
const wordEntry = document.getElementById('word-entry');
const wordInput = document.getElementById('word-input');
const submitButton = document.getElementById('submit-btn');
const resultDisplay = document.getElementById('result-display');

/**
 * Get a random letter from an array
 */
function getRandomLetter(letterArray) {
    const index = Math.floor(Math.random() * letterArray.length);
    return letterArray[index];
}

/**
 * Select a vowel and add to the selection
 */
function selectVowel() {
    if (selectedLetters.length >= MAX_LETTERS) return;

    const vowel = getRandomLetter(VOWELS);
    selectedLetters.push(vowel);
    updateTiles();
    checkSelectionComplete();
}

/**
 * Select a consonant and add to the selection
 */
function selectConsonant() {
    if (selectedLetters.length >= MAX_LETTERS) return;

    const consonant = getRandomLetter(CONSONANTS);
    selectedLetters.push(consonant);
    updateTiles();
    checkSelectionComplete();
}

/**
 * Update the tile display with selected letters
 */
function updateTiles() {
    tiles.forEach(function(tile, index) {
        if (index < selectedLetters.length) {
            tile.textContent = selectedLetters[index];
            tile.classList.add('filled');
        } else {
            tile.textContent = '';
            tile.classList.remove('filled');
        }
    });
}

/**
 * Check if all 9 letters have been selected
 */
function checkSelectionComplete() {
    if (selectedLetters.length >= MAX_LETTERS) {
        // Disable selection buttons
        vowelButton.disabled = true;
        consonantButton.disabled = true;

        // Show word entry
        showWordEntry();

        // Set the timer callback for letters round
        if (typeof onTimerEnd !== 'undefined') {
            onTimerEnd = handleTimerEnd;
        }

        // Set current round to letters for timer display
        if (typeof currentRound !== 'undefined') {
            currentRound = 'letters';
        }

        // Start the timer (function from game.js)
        if (typeof resetTimer === 'function') {
            resetTimer();
        }
        if (typeof startTimer === 'function') {
            startTimer();
        }
    }
}

/**
 * Show the word entry input
 */
function showWordEntry() {
    wordEntry.classList.add('visible');
    wordInput.disabled = false;
    submitButton.disabled = false;
    wordInput.value = '';
    wordInput.focus();
}

/**
 * Hide the word entry input
 */
function hideWordEntry() {
    wordEntry.classList.remove('visible');
    wordInput.value = '';
    wordInput.disabled = true;
    submitButton.disabled = true;
}

/**
 * Reset the round to start fresh
 */
function resetRound() {
    // Clear letters
    selectedLetters = [];
    updateTiles();

    // Reset buttons
    vowelButton.disabled = false;
    consonantButton.disabled = false;

    // Hide word entry and result
    hideWordEntry();
    resultDisplay.textContent = '';
    resultDisplay.className = 'result-display';

    // Reset round state
    roundComplete = false;
    submittedWord = null;
    currentRoundScore = 0;

    // Reset timer
    if (typeof resetTimer === 'function') {
        resetTimer();
    }
}

/**
 * Check if a word can be made from the selected letters
 * Each letter can only be used once per occurrence in selectedLetters
 */
function checkLettersAvailable(word) {
    const available = [...selectedLetters]; // Copy the array
    const wordLetters = word.toUpperCase().split('');

    for (const letter of wordLetters) {
        const index = available.indexOf(letter);
        if (index === -1) {
            return false; // Letter not available
        }
        available.splice(index, 1); // Remove used letter
    }
    return true;
}

/**
 * Validate a word against the dictionary API
 * Returns: { valid: boolean, reason: string }
 */
async function validateWord(word) {
    // Check if word uses only available letters
    if (!checkLettersAvailable(word)) {
        return { valid: false, reason: 'Letters not available' };
    }

    // Check word against Free Dictionary API
    try {
        const response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`
        );

        if (response.ok) {
            return { valid: true, reason: 'Valid word' };
        } else if (response.status === 404) {
            return { valid: false, reason: 'Not in dictionary' };
        } else {
            return { valid: false, reason: 'Dictionary unavailable' };
        }
    } catch (error) {
        console.error('Dictionary API error:', error);
        return { valid: false, reason: 'Network error' };
    }
}

/**
 * Submit the entered word for validation
 */
async function submitWord() {
    if (roundComplete) return;

    const word = wordInput.value.trim().toUpperCase();

    // Don't allow empty submissions
    if (!word) {
        showResult(0, '', 'Enter a word first', false);
        return;
    }

    // Disable input during validation
    wordInput.disabled = true;
    submitButton.disabled = true;
    resultDisplay.textContent = 'Checking...';
    resultDisplay.className = 'result-display';

    // Validate the word
    const result = await validateWord(word);

    if (result.valid) {
        submittedWord = word;
        // Stop the timer when word is accepted
        if (typeof stopTimer === 'function') {
            stopTimer();
        }
        // Show final score immediately
        displayFinalScore(word);
    } else {
        showResult(0, word, result.reason, false);
        // Re-enable input so player can try again
        wordInput.disabled = false;
        submitButton.disabled = false;
        wordInput.value = '';
        wordInput.focus();
    }
}

/**
 * Show validation result (not final score yet)
 */
function showResult(points, word, message, success) {
    if (success) {
        resultDisplay.textContent = `${word}: ${message}`;
        resultDisplay.className = 'result-display success';
    } else {
        resultDisplay.textContent = message;
        resultDisplay.className = 'result-display error';
    }
}

/**
 * Handle timer end - finalize the round
 */
function handleTimerEnd() {
    if (roundComplete) return;
    roundComplete = true;

    // Disable input
    wordInput.disabled = true;
    submitButton.disabled = true;

    // If no word submitted, auto-submit current input
    if (!submittedWord && wordInput.value.trim()) {
        // Try to validate current word but don't wait (timer ended)
        const word = wordInput.value.trim().toUpperCase();
        if (checkLettersAvailable(word)) {
            // Will show as pending - user can start new round
            resultDisplay.textContent = `Time's up! "${word}" - checking...`;
            validateWord(word).then(function(result) {
                if (result.valid) {
                    submittedWord = word;
                    displayFinalScore(word);
                } else {
                    displayFinalScore(null);
                }
            });
            return;
        }
    }

    // Display final score
    displayFinalScore(submittedWord);
}

/**
 * Calculate score for a word
 * 9-letter words get 18 points (bonus)
 * All other words get 1 point per letter
 */
function calculateScore(word) {
    if (!word) return 0;
    if (word.length === 9) {
        return 18; // Bonus for using all letters
    }
    return word.length; // 1 point per letter
}

/**
 * Display final score for the round
 */
function displayFinalScore(word) {
    roundComplete = true;

    if (word) {
        currentRoundScore = calculateScore(word);

        if (word.length === 9) {
            // Special 9-letter word celebration
            resultDisplay.innerHTML = `NINE-LETTER WORD!<br>${word} = 18 points!`;
            resultDisplay.className = 'result-display bonus';
        } else {
            // Regular scoring
            resultDisplay.textContent = `${word} = ${word.length} letters = ${currentRoundScore} points`;
            resultDisplay.className = 'result-display success';
        }
    } else {
        currentRoundScore = 0;
        resultDisplay.textContent = 'No valid word - 0 points';
        resultDisplay.className = 'result-display error';
    }

    // Report score to game mode if active
    if (typeof isGameMode !== 'undefined' && isGameMode) {
        if (typeof addScore === 'function') {
            addScore(currentRoundScore);
        }
        // Signal round completion
        if (typeof onRoundComplete === 'function') {
            onRoundComplete();
        }
    }
}

// Event listeners
vowelButton.addEventListener('click', selectVowel);
consonantButton.addEventListener('click', selectConsonant);
newRoundButton.addEventListener('click', resetRound);
submitButton.addEventListener('click', submitWord);

// Allow Enter key to submit
wordInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        submitWord();
    }
});

// Initialize
resetRound();
