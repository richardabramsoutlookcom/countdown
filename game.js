// Countdown Game - Timer and Audio functionality

// Timer state
let secondsRemaining = 30;
let timerIntervalId = null;
let isRunning = false;

// DOM elements
const timerDisplay = document.getElementById('timer');
const startButton = document.getElementById('start-btn');

// Timer end callback (set by letters.js)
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
        timerDisplay.textContent = secondsRemaining;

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
    timerDisplay.textContent = secondsRemaining;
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
