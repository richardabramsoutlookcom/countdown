// Countdown Game - Timer, Audio, Round Management, and Full Game Mode

// Current round type ('letters', 'numbers', or 'conundrum')
let currentRound = 'letters';

// Full Game Mode state
let isGameMode = false;
let currentGameRound = 0; // 0-6 for 7 rounds
let gameScore = 0;
const roundSequence = ['letters', 'letters', 'letters', 'numbers', 'numbers', 'numbers', 'conundrum'];

// Round completion callback (set by each round file when complete)
let onRoundComplete = null;

// Timer state
let secondsRemaining = 30;
let timerIntervalId = null;
let isRunning = false;

// DOM elements
const timerDisplay = document.getElementById('timer');
const numbersTimerDisplay = document.getElementById('numbers-timer');
const conundrumTimerDisplay = document.getElementById('conundrum-timer');
const startButton = document.getElementById('start-btn');

// Round tabs and sections
const lettersTab = document.getElementById('letters-tab');
const numbersTab = document.getElementById('numbers-tab');
const conundrumTab = document.getElementById('conundrum-tab');
const lettersRound = document.getElementById('letters-round');
const numbersRound = document.getElementById('numbers-round');
const conundrumRound = document.getElementById('conundrum-round');
const roundTabs = document.querySelector('.round-tabs');

// Game mode elements
const startGameButton = document.getElementById('start-game-btn');
const roundIndicator = document.getElementById('current-round-indicator');
const gameScoreDisplay = document.getElementById('game-score');
const gameCompleteOverlay = document.getElementById('game-complete-overlay');
const finalScoreDisplay = document.getElementById('final-score');
const highScoreMessage = document.getElementById('high-score-message');
const playAgainButton = document.getElementById('play-again-btn');
const highScoresList = document.getElementById('high-scores-list');

// New round buttons (to disable during game mode)
const newRoundBtn = document.getElementById('new-round-btn');
const numbersNewRoundBtn = document.getElementById('numbers-new-round-btn');
const conundrumNewRoundBtn = document.getElementById('conundrum-new-round-btn');

// Timer end callback (set by letters.js or numbers.js depending on current round)
let onTimerEnd = null;

// Audio setup
const countdownAudio = new Audio('audio/Countdown.mp3');
countdownAudio.loop = true; // Loop in case audio is shorter than 30 seconds
let audioStopTimeoutId = null; // Track pending audio stop

// Handle audio loading errors gracefully
countdownAudio.onerror = function() {
    console.log('Countdown audio not found - timer will run without music');
};

/**
 * Start the 30-second countdown timer
 */
function startTimer() {
    if (isRunning) return;

    // Cancel any pending audio stop from a previous timer
    if (audioStopTimeoutId) {
        clearTimeout(audioStopTimeoutId);
        audioStopTimeoutId = null;
    }

    isRunning = true;
    if (startButton) {
        startButton.disabled = true;
    }

    // Try to play audio (may fail if file doesn't exist)
    countdownAudio.currentTime = 0;
    countdownAudio.play().catch(function(error) {
        console.log('Audio playback failed:', error.message);
    });

    // Start the countdown interval
    timerIntervalId = setInterval(function() {
        secondsRemaining--;
        updateTimerDisplay();

        if (secondsRemaining <= 0) {
            stopTimer();
            // Call the timer end callback if set
            if (typeof onTimerEnd === 'function') {
                onTimerEnd();
            }
        }
    }, 1000);
}

/**
 * Update the appropriate timer display based on current round
 */
function updateTimerDisplay() {
    if (currentRound === 'letters' && timerDisplay) {
        timerDisplay.textContent = secondsRemaining;
    }
    if (currentRound === 'numbers' && numbersTimerDisplay) {
        numbersTimerDisplay.textContent = secondsRemaining;
    }
    if (currentRound === 'conundrum' && conundrumTimerDisplay) {
        conundrumTimerDisplay.textContent = secondsRemaining;
    }
}

/**
 * Stop the timer and audio
 */
function stopTimer() {
    if (timerIntervalId) {
        clearInterval(timerIntervalId);
        timerIntervalId = null;
    }

    // Cancel any existing audio stop timeout before scheduling a new one
    if (audioStopTimeoutId) {
        clearTimeout(audioStopTimeoutId);
    }

    // Delay audio stop by 1 second to let the final note play
    audioStopTimeoutId = setTimeout(function() {
        countdownAudio.pause();
        countdownAudio.currentTime = 0;
        audioStopTimeoutId = null;
    }, 1000);

    isRunning = false;
    if (startButton) {
        startButton.disabled = false;
    }
}

/**
 * Reset timer to 30 seconds
 */
function resetTimer() {
    stopTimer();
    secondsRemaining = 30;
    updateTimerDisplay();
    // Also update all displays to show 30
    if (timerDisplay) timerDisplay.textContent = 30;
    if (numbersTimerDisplay) numbersTimerDisplay.textContent = 30;
    if (conundrumTimerDisplay) conundrumTimerDisplay.textContent = 30;
}

/**
 * Switch to a different round
 */
function switchRound(roundType) {
    // Stop any running timer
    stopTimer();
    resetTimer();

    currentRound = roundType;

    // Update tabs
    if (lettersTab && numbersTab && conundrumTab) {
        lettersTab.classList.toggle('active', roundType === 'letters');
        numbersTab.classList.toggle('active', roundType === 'numbers');
        conundrumTab.classList.toggle('active', roundType === 'conundrum');
    }

    // Update sections
    if (lettersRound && numbersRound && conundrumRound) {
        lettersRound.classList.toggle('active', roundType === 'letters');
        numbersRound.classList.toggle('active', roundType === 'numbers');
        conundrumRound.classList.toggle('active', roundType === 'conundrum');
    }
}

// Event listeners
// Note: Start button kept for manual testing but hidden in letters round
// Timer auto-starts when 9 letters selected
if (startButton) {
    startButton.addEventListener('click', function() {
        if (!isRunning) {
            resetTimer();
            startTimer();
        }
    });
    // Hide start button since timer auto-starts in letters round
    startButton.style.display = 'none';
}

// Tab switching
if (lettersTab) {
    lettersTab.addEventListener('click', function() {
        switchRound('letters');
    });
}

if (numbersTab) {
    numbersTab.addEventListener('click', function() {
        switchRound('numbers');
    });
}

if (conundrumTab) {
    conundrumTab.addEventListener('click', function() {
        switchRound('conundrum');
        // Auto-initialize conundrum when tab is clicked
        setTimeout(function() {
            if (window.initConundrum) {
                window.initConundrum();
            }
        }, 0);
    });
}

// ========== Full Game Mode Functions ==========

/**
 * Start a full 7-round game
 */
function startFullGame() {
    isGameMode = true;
    currentGameRound = 0;
    gameScore = 0;

    // Hide tabs, show game mode indicators
    if (roundTabs) roundTabs.style.display = 'none';
    if (startGameButton) startGameButton.style.display = 'none';
    if (roundIndicator) roundIndicator.classList.add('visible');
    if (gameScoreDisplay) {
        gameScoreDisplay.classList.add('visible');
        gameScoreDisplay.textContent = 'Score: 0';
    }

    // Hide overlay if visible
    if (gameCompleteOverlay) gameCompleteOverlay.classList.remove('visible');

    // Disable new round buttons during game mode
    disableNewRoundButtons();

    // Set up round completion callback
    onRoundComplete = nextRound;

    // Update round indicator and switch to first round
    updateRoundIndicator();
    showCurrentRound();
}

/**
 * Move to the next round in the sequence
 */
function nextRound() {
    currentGameRound++;

    if (currentGameRound < 7) {
        // Brief pause to show score, then next round
        setTimeout(function() {
            updateRoundIndicator();
            showCurrentRound();
        }, 1500);
    } else {
        // Game complete
        setTimeout(function() {
            endGame();
        }, 1500);
    }
}

/**
 * Add points to the game score
 */
function addScore(points) {
    if (!isGameMode) return;

    gameScore += points;
    if (gameScoreDisplay) {
        gameScoreDisplay.textContent = `Score: ${gameScore}`;
        // Brief animation on score update
        gameScoreDisplay.style.transform = 'scale(1.2)';
        setTimeout(function() {
            gameScoreDisplay.style.transform = 'scale(1)';
        }, 200);
    }
}

/**
 * End the full game and show results
 */
function endGame() {
    isGameMode = false;

    // Clear round completion callback
    onRoundComplete = null;

    // Re-enable new round buttons
    enableNewRoundButtons();

    // Show tabs and start button again
    if (roundTabs) roundTabs.style.display = 'flex';
    if (startGameButton) startGameButton.style.display = 'block';

    // Hide game mode indicators
    if (roundIndicator) roundIndicator.classList.remove('visible');
    if (gameScoreDisplay) gameScoreDisplay.classList.remove('visible');

    // Check and save high score
    const isNewHighScore = saveHighScore(gameScore);

    // Show overlay with final score
    if (finalScoreDisplay) finalScoreDisplay.textContent = `Final Score: ${gameScore}`;
    if (highScoreMessage) {
        highScoreMessage.textContent = isNewHighScore ? 'NEW HIGH SCORE!' : '';
    }
    if (gameCompleteOverlay) gameCompleteOverlay.classList.add('visible');

    // Update high scores display
    loadHighScores();
}

/**
 * Save high score to localStorage
 * Returns true if it's a new high score (top 5)
 */
function saveHighScore(score) {
    const key = 'countdown-high-scores';
    let highScores = [];

    try {
        const stored = localStorage.getItem(key);
        if (stored) {
            highScores = JSON.parse(stored);
        }
    } catch (e) {
        console.error('Error loading high scores:', e);
    }

    // Add new score
    const newEntry = {
        score: score,
        date: new Date().toLocaleDateString()
    };
    highScores.push(newEntry);

    // Sort by score descending
    highScores.sort(function(a, b) {
        return b.score - a.score;
    });

    // Keep only top 5
    highScores = highScores.slice(0, 5);

    // Check if new score is in top 5
    const isNewHighScore = highScores.some(function(entry) {
        return entry.score === score && entry.date === newEntry.date;
    });

    // Save back
    try {
        localStorage.setItem(key, JSON.stringify(highScores));
    } catch (e) {
        console.error('Error saving high scores:', e);
    }

    return isNewHighScore;
}

/**
 * Load and display high scores from localStorage
 */
function loadHighScores() {
    if (!highScoresList) return;

    const key = 'countdown-high-scores';
    let highScores = [];

    try {
        const stored = localStorage.getItem(key);
        if (stored) {
            highScores = JSON.parse(stored);
        }
    } catch (e) {
        console.error('Error loading high scores:', e);
    }

    // Clear existing list
    highScoresList.innerHTML = '';

    if (highScores.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No high scores yet';
        li.style.listStyle = 'none';
        li.style.textAlign = 'center';
        li.style.opacity = '0.6';
        highScoresList.appendChild(li);
        return;
    }

    // Add each score
    highScores.forEach(function(entry) {
        const li = document.createElement('li');
        li.innerHTML = `<span class="score-value">${entry.score}</span><span class="score-date">${entry.date}</span>`;
        highScoresList.appendChild(li);
    });
}

/**
 * Reset to free play mode
 */
function resetToFreePlay() {
    isGameMode = false;

    // Clear round completion callback
    onRoundComplete = null;

    // Show tabs, hide game mode indicators
    if (roundTabs) roundTabs.style.display = 'flex';
    if (startGameButton) startGameButton.style.display = 'block';
    if (roundIndicator) roundIndicator.classList.remove('visible');
    if (gameScoreDisplay) gameScoreDisplay.classList.remove('visible');

    // Hide overlay
    if (gameCompleteOverlay) gameCompleteOverlay.classList.remove('visible');

    // Re-enable new round buttons
    enableNewRoundButtons();

    // Switch to letters round
    switchRound('letters');
}

/**
 * Update the round indicator text
 */
function updateRoundIndicator() {
    if (!roundIndicator) return;

    const roundType = roundSequence[currentGameRound];
    let text = '';

    if (roundType === 'letters') {
        // Count which letters round (1, 2, or 3)
        let lettersCount = 0;
        for (let i = 0; i <= currentGameRound; i++) {
            if (roundSequence[i] === 'letters') lettersCount++;
        }
        text = `Letters ${lettersCount}/3`;
    } else if (roundType === 'numbers') {
        // Count which numbers round (1, 2, or 3)
        let numbersCount = 0;
        for (let i = 0; i <= currentGameRound; i++) {
            if (roundSequence[i] === 'numbers') numbersCount++;
        }
        text = `Numbers ${numbersCount}/3`;
    } else if (roundType === 'conundrum') {
        text = 'Conundrum';
    }

    roundIndicator.textContent = text;
}

/**
 * Show the current round based on game sequence
 */
function showCurrentRound() {
    const roundType = roundSequence[currentGameRound];

    // Switch to the correct round section
    switchRound(roundType);

    // Reset the specific round
    if (roundType === 'letters' && typeof resetRound === 'function') {
        resetRound();
    } else if (roundType === 'numbers' && typeof resetNumbersRound === 'function') {
        resetNumbersRound();
    } else if (roundType === 'conundrum' && typeof initConundrum === 'function') {
        initConundrum();
    }
}

/**
 * Disable new round buttons during game mode
 */
function disableNewRoundButtons() {
    if (newRoundBtn) newRoundBtn.disabled = true;
    if (numbersNewRoundBtn) numbersNewRoundBtn.disabled = true;
    if (conundrumNewRoundBtn) conundrumNewRoundBtn.disabled = true;
}

/**
 * Enable new round buttons for free play
 */
function enableNewRoundButtons() {
    if (newRoundBtn) newRoundBtn.disabled = false;
    if (numbersNewRoundBtn) numbersNewRoundBtn.disabled = false;
    if (conundrumNewRoundBtn) conundrumNewRoundBtn.disabled = false;
}

// Game mode event listeners
if (startGameButton) {
    startGameButton.addEventListener('click', startFullGame);
}

if (playAgainButton) {
    playAgainButton.addEventListener('click', function() {
        gameCompleteOverlay.classList.remove('visible');
        startFullGame();
    });
}

// Load high scores on page load
document.addEventListener('DOMContentLoaded', function() {
    loadHighScores();
});
