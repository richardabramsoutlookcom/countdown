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

    // Reset timer
    if (typeof resetTimer === 'function') {
        resetTimer();
    }
}

// Event listeners
vowelButton.addEventListener('click', selectVowel);
consonantButton.addEventListener('click', selectConsonant);
newRoundButton.addEventListener('click', resetRound);

// Initialize
resetRound();
