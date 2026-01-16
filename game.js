// Countdown Game - Timer, Audio, and Round Management

// Current round type ('letters', 'numbers', or 'conundrum')
let currentRound = 'letters';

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

// Timer end callback (set by letters.js or numbers.js depending on current round)
let onTimerEnd = null;

// Audio setup
const countdownAudio = new Audio('audio/countdown.mp3');
countdownAudio.loop = true; // Loop in case audio is shorter than 30 seconds

// Handle audio loading errors gracefully
countdownAudio.onerror = function() {
    console.log('Countdown audio not found - timer will run without music');
};

/**
 * Start the 30-second countdown timer
 */
function startTimer() {
    if (isRunning) return;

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

    countdownAudio.pause();
    countdownAudio.currentTime = 0;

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
    });
}
