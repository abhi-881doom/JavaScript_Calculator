
const display = document.getElementById("display");
const previousDisplay = document.getElementById("previousDisplay");

let currentInput = "0";
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;
let justCalculated = false;

// Update calculator display
function updateDisplay() {
    display.value = currentInput;
}

// Enter a number
function inputNumber(number) {
    if (currentInput === "Error") {
        currentInput = number;
        justCalculated = false;
    } else if (waitingForSecondOperand || justCalculated) {
        currentInput = number;
        waitingForSecondOperand = false;
        justCalculated = false;
    } else {
        currentInput =
            currentInput === "0" ? number : currentInput + number;
    }

    updateDisplay();
}

// Enter decimal point
function inputDecimal() {
    if (currentInput === "Error") {
        currentInput = "0.";
        justCalculated = false;
    } else if (waitingForSecondOperand || justCalculated) {
        currentInput = "0.";
        waitingForSecondOperand = false;
        justCalculated = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Select arithmetic operator
function chooseOperator(nextOperator) {
    if (currentInput === "Error") return;

    const inputValue = Number(currentInput);

    if (operator && !waitingForSecondOperand) {
        const result = calculate(firstOperand, inputValue, operator);

        if (result === null) {
            showError();
            return;
        }

        currentInput = String(result);
        firstOperand = result;
        updateDisplay();
    } else {
        firstOperand = inputValue;
    }

    operator = nextOperator;
    waitingForSecondOperand = true;
    justCalculated = false;

    previousDisplay.textContent =
        `${firstOperand} ${getOperatorSymbol(operator)}`;
}

// Perform calculation
function calculate(first, second, selectedOperator) {
    let result;

    switch (selectedOperator) {
        case "+":
            result = first + second;
            break;

        case "-":
            result = first - second;
            break;

        case "*":
            result = first * second;
            break;

        case "/":
            if (second === 0) {
                return null;
            }
            result = first / second;
            break;

        default:
            return second;
    }

    if (!Number.isFinite(result)) {
        return null;
    }

    return Number.parseFloat(result.toPrecision(12));
}

// Display operator symbol
function getOperatorSymbol(selectedOperator) {
    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    return symbols[selectedOperator];
}

// Calculate final result
function calculateResult() {
    if (operator === null || waitingForSecondOperand) return;

    const secondOperand = Number(currentInput);
    const result = calculate(firstOperand, secondOperand, operator);

    if (result === null) {
        showError();
        return;
    }

    previousDisplay.textContent =
        `${firstOperand} ${getOperatorSymbol(operator)} ${secondOperand} =`;

    currentInput = String(result);
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    justCalculated = true;

    updateDisplay();
}

// Percentage calculation
function calculatePercentage() {
    if (currentInput === "Error") return;

    currentInput = String(
        Number.parseFloat((Number(currentInput) / 100).toPrecision(12))
    );

    waitingForSecondOperand = false;
    justCalculated = false;
    updateDisplay();
}

// Clear current number
function clearCurrent() {
    currentInput = "0";
    waitingForSecondOperand = false;
    justCalculated = false;
    updateDisplay();
}

// Clear everything
function allClear() {
    currentInput = "0";
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    justCalculated = false;

    previousDisplay.textContent = "";
    updateDisplay();
}

// Display error message
function showError() {
    currentInput = "Error";
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = true;
    justCalculated = true;

    previousDisplay.textContent = "Cannot divide by zero";
    updateDisplay();
}

// Handle button clicks using event delegation
document.querySelector(".buttons").addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined) {
        inputNumber(button.dataset.number);
    } else if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    } else {
        switch (button.dataset.action) {
            case "decimal":
                inputDecimal();
                break;

            case "calculate":
                calculateResult();
                break;

            case "percent":
                calculatePercentage();
                break;

            case "clear":
                clearCurrent();
                break;

            case "all-clear":
                allClear();
                break;
        }
    }
});

// Initial display
updateDisplay();
