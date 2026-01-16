// Countdown Game - Numbers Round Logic

// Number pools (matching TV show rules)
// Large numbers: 25, 50, 75, 100 - each can only be selected once
// Small numbers: 1-10, each appears twice
const LARGE_NUMBERS = [25, 50, 75, 100];
const SMALL_NUMBERS = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10];

// Game state
let selectedNumbers = [];
let availableLarge = [...LARGE_NUMBERS];
let availableSmall = [...SMALL_NUMBERS];
const MAX_NUMBERS = 6;
let numbersTarget = null;
let numbersRoundComplete = false;
let submittedNumber = null;
let numbersCurrentScore = 0;
let currentSolution = null;

// DOM elements
const largeButton = document.getElementById('large-btn');
const smallButton = document.getElementById('small-btn');
const numbersNewRoundButton = document.getElementById('numbers-new-round-btn');
const numberTiles = document.querySelectorAll('.number-tile');
const targetDisplay = document.getElementById('target-display');
const numberEntry = document.getElementById('number-entry');
const numberInput = document.getElementById('number-input');
const numberSubmitButton = document.getElementById('number-submit-btn');
const numberResultDisplay = document.getElementById('number-result-display');
const solutionDisplay = document.getElementById('solution-display');

/**
 * Get a random number from an array and remove it
 */
function getRandomNumber(numberArray) {
    const index = Math.floor(Math.random() * numberArray.length);
    return numberArray.splice(index, 1)[0];
}

/**
 * Select a large number and add to the selection
 */
function selectLarge() {
    if (selectedNumbers.length >= MAX_NUMBERS) return;
    if (availableLarge.length === 0) return;

    const num = getRandomNumber(availableLarge);
    selectedNumbers.push(num);
    updateNumberTiles();
    checkNumberSelectionComplete();

    // Disable large button if no more large numbers available
    if (availableLarge.length === 0) {
        largeButton.disabled = true;
    }
}

/**
 * Select a small number and add to the selection
 */
function selectSmall() {
    if (selectedNumbers.length >= MAX_NUMBERS) return;
    if (availableSmall.length === 0) return;

    const num = getRandomNumber(availableSmall);
    selectedNumbers.push(num);
    updateNumberTiles();
    checkNumberSelectionComplete();
}

/**
 * Update the tile display with selected numbers
 */
function updateNumberTiles() {
    numberTiles.forEach(function(tile, index) {
        if (index < selectedNumbers.length) {
            tile.textContent = selectedNumbers[index];
            tile.classList.add('filled');
        } else {
            tile.textContent = '';
            tile.classList.remove('filled');
        }
    });
}

/**
 * Generate a random target between 100 and 999
 */
function generateTarget() {
    return Math.floor(Math.random() * 900) + 100;
}

/**
 * Check if all 6 numbers have been selected
 */
function checkNumberSelectionComplete() {
    if (selectedNumbers.length >= MAX_NUMBERS) {
        // Disable selection buttons
        largeButton.disabled = true;
        smallButton.disabled = true;

        // Generate and display target
        numbersTarget = generateTarget();
        targetDisplay.textContent = numbersTarget;
        targetDisplay.classList.add('visible');

        // Show number entry
        showNumberEntry();

        // Set the timer callback for numbers round
        if (typeof onTimerEnd !== 'undefined') {
            onTimerEnd = handleNumbersTimerEnd;
        }

        // Set current round to numbers for timer display
        if (typeof currentRound !== 'undefined') {
            currentRound = 'numbers';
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
 * Show the number entry input
 */
function showNumberEntry() {
    numberEntry.classList.add('visible');
    numberInput.disabled = false;
    numberSubmitButton.disabled = false;
    numberInput.value = '';
    numberInput.focus();
}

/**
 * Hide the number entry input
 */
function hideNumberEntry() {
    numberEntry.classList.remove('visible');
    numberInput.value = '';
    numberInput.disabled = true;
    numberSubmitButton.disabled = true;
}

/**
 * Reset the numbers round to start fresh
 */
function resetNumbersRound() {
    // Reset number pools
    availableLarge = [...LARGE_NUMBERS];
    availableSmall = [...SMALL_NUMBERS];

    // Clear selected numbers
    selectedNumbers = [];
    updateNumberTiles();

    // Reset target
    numbersTarget = null;
    targetDisplay.textContent = '';
    targetDisplay.classList.remove('visible');

    // Reset buttons
    largeButton.disabled = false;
    smallButton.disabled = false;

    // Hide number entry and results
    hideNumberEntry();
    numberResultDisplay.textContent = '';
    numberResultDisplay.className = 'result-display';
    solutionDisplay.textContent = '';
    solutionDisplay.classList.remove('visible');

    // Reset round state
    numbersRoundComplete = false;
    submittedNumber = null;
    numbersCurrentScore = 0;
    currentSolution = null;

    // Reset timer
    if (typeof resetTimer === 'function') {
        resetTimer();
    }
}

/**
 * Solver algorithm: Find how to reach the target (or closest possible)
 * Uses recursive search through all possible operations
 */
function solve(numbers, target) {
    let bestSolution = {
        value: numbers[0],
        steps: [],
        exact: false,
        distance: Math.abs(numbers[0] - target)
    };

    // Check if any single number matches
    for (const num of numbers) {
        const distance = Math.abs(num - target);
        if (distance < bestSolution.distance) {
            bestSolution = {
                value: num,
                steps: [],
                exact: distance === 0,
                distance: distance
            };
        }
        if (distance === 0) {
            return bestSolution;
        }
    }

    // Recursive search function
    function search(available, steps) {
        // Check current numbers against target
        for (const num of available) {
            const distance = Math.abs(num - target);
            if (distance < bestSolution.distance) {
                bestSolution = {
                    value: num,
                    steps: [...steps],
                    exact: distance === 0,
                    distance: distance
                };
            }
            // Early exit if exact match found
            if (distance === 0) {
                return true;
            }
        }

        // Need at least 2 numbers to combine
        if (available.length < 2) {
            return false;
        }

        // Try all pairs
        for (let i = 0; i < available.length; i++) {
            for (let j = i + 1; j < available.length; j++) {
                const a = available[i];
                const b = available[j];

                // Create new array without the pair
                const remaining = available.filter((_, idx) => idx !== i && idx !== j);

                // Try all operations
                const operations = [
                    { result: a + b, symbol: '+', str: `${a} + ${b} = ${a + b}` },
                    { result: a * b, symbol: '*', str: `${a} * ${b} = ${a * b}` }
                ];

                // Subtraction (only if positive result)
                if (a > b) {
                    operations.push({ result: a - b, symbol: '-', str: `${a} - ${b} = ${a - b}` });
                } else if (b > a) {
                    operations.push({ result: b - a, symbol: '-', str: `${b} - ${a} = ${b - a}` });
                }

                // Division (only if whole number result)
                if (b !== 0 && a % b === 0) {
                    operations.push({ result: a / b, symbol: '/', str: `${a} / ${b} = ${a / b}` });
                }
                if (a !== 0 && b % a === 0 && a !== b) {
                    operations.push({ result: b / a, symbol: '/', str: `${b} / ${a} = ${b / a}` });
                }

                // Try each operation
                for (const op of operations) {
                    if (op.result > 0 && Number.isInteger(op.result)) {
                        const newSteps = [...steps, op.str];
                        const newAvailable = [...remaining, op.result];

                        // Recurse
                        const found = search(newAvailable, newSteps);
                        if (found) {
                            return true; // Exact match found, stop searching
                        }
                    }
                }
            }
        }

        return false;
    }

    // Start the search
    search(numbers, []);

    return bestSolution;
}

/**
 * Submit the entered number
 */
function submitNumber() {
    if (numbersRoundComplete) return;

    const value = parseInt(numberInput.value.trim(), 10);

    // Validate input
    if (isNaN(value) || value < 0) {
        showNumberResult(0, 'Enter a valid number', false);
        return;
    }

    submittedNumber = value;

    // Stop the timer when number is submitted
    if (typeof stopTimer === 'function') {
        stopTimer();
    }

    // Disable input
    numberInput.disabled = true;
    numberSubmitButton.disabled = true;

    // Show final score immediately
    displayNumberFinalScore();
}

/**
 * Show result message
 */
function showNumberResult(value, message, success) {
    if (success) {
        numberResultDisplay.textContent = `${value}: ${message}`;
        numberResultDisplay.className = 'result-display success';
    } else {
        numberResultDisplay.textContent = message;
        numberResultDisplay.className = 'result-display error';
    }
}

/**
 * Calculate score based on closeness to target
 * Exact: 10 points, Within 5: 7 points, Within 10: 5 points, Else: 0
 */
function calculateNumberScore(achieved, target) {
    if (achieved === null || achieved === undefined) return 0;

    const distance = Math.abs(achieved - target);

    if (distance === 0) return 10;
    if (distance <= 5) return 7;
    if (distance <= 10) return 5;
    return 0;
}

/**
 * Handle timer end - finalize the round
 */
function handleNumbersTimerEnd() {
    if (numbersRoundComplete) return;
    numbersRoundComplete = true;

    // Disable input
    numberInput.disabled = true;
    numberSubmitButton.disabled = true;

    // If no number submitted, try to use current input
    if (submittedNumber === null && numberInput.value.trim()) {
        const value = parseInt(numberInput.value.trim(), 10);
        if (!isNaN(value) && value >= 0) {
            submittedNumber = value;
        }
    }

    // Calculate and display final score
    displayNumberFinalScore();
}

/**
 * Display final score and solution
 */
function displayNumberFinalScore() {
    numbersRoundComplete = true;

    // Calculate score
    numbersCurrentScore = calculateNumberScore(submittedNumber, numbersTarget);

    // Show player's score
    if (submittedNumber !== null) {
        const distance = Math.abs(submittedNumber - numbersTarget);
        if (distance === 0) {
            numberResultDisplay.textContent = `${submittedNumber} = Exact! 10 points!`;
            numberResultDisplay.className = 'result-display bonus';
        } else if (numbersCurrentScore > 0) {
            numberResultDisplay.textContent = `${submittedNumber} (${distance} away) = ${numbersCurrentScore} points`;
            numberResultDisplay.className = 'result-display success';
        } else {
            numberResultDisplay.textContent = `${submittedNumber} (${distance} away) = 0 points`;
            numberResultDisplay.className = 'result-display error';
        }
    } else {
        numberResultDisplay.textContent = 'No number entered - 0 points';
        numberResultDisplay.className = 'result-display error';
    }

    // Solve and display solution
    currentSolution = solve([...selectedNumbers], numbersTarget);
    displaySolution();

    // Report score to game mode if active
    if (typeof isGameMode !== 'undefined' && isGameMode) {
        if (typeof addScore === 'function') {
            addScore(numbersCurrentScore);
        }
        // Signal round completion
        if (typeof onRoundComplete === 'function') {
            onRoundComplete();
        }
    }
}

/**
 * Display the solution
 */
function displaySolution() {
    if (!currentSolution) return;

    let solutionText = `Solution: ${currentSolution.value}`;
    if (!currentSolution.exact) {
        solutionText += ` (closest possible)`;
    }
    solutionText += '\n';

    if (currentSolution.steps.length > 0) {
        solutionText += currentSolution.steps.join('\n');
    } else {
        solutionText += `Use ${currentSolution.value} directly`;
    }

    solutionDisplay.textContent = solutionText;
    solutionDisplay.classList.add('visible');
}

// Event listeners
if (largeButton) {
    largeButton.addEventListener('click', selectLarge);
}
if (smallButton) {
    smallButton.addEventListener('click', selectSmall);
}
if (numbersNewRoundButton) {
    numbersNewRoundButton.addEventListener('click', resetNumbersRound);
}
if (numberSubmitButton) {
    numberSubmitButton.addEventListener('click', submitNumber);
}

// Allow Enter key to submit
if (numberInput) {
    numberInput.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            submitNumber();
        }
    });
}

// Initialize
resetNumbersRound();
