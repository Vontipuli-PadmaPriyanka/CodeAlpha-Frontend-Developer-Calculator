const currentDisplay = document.getElementById("current-display");
const previousDisplay = document.getElementById("previous-display");

let currentNumber = "";
let previousNumber = "";
let selectedOperator = null;
let shouldResetDisplay = false;


// -----------------------------
// Number Buttons
// -----------------------------

document.querySelectorAll("[data-number]").forEach(button => {

    button.addEventListener("click", () => {

        const number = button.dataset.number;

        inputNumber(number);

    });

});


// -----------------------------
// Operator Buttons
// -----------------------------

document.querySelectorAll("[data-operator]").forEach(button => {

    button.addEventListener("click", () => {

        const operator = button.dataset.operator;

        chooseOperator(operator);

    });

});


// -----------------------------
// Function Buttons
// -----------------------------

document.querySelector("[data-action='clear']")
    .addEventListener("click", clearCalculator);


document.querySelector("[data-action='delete']")
    .addEventListener("click", deleteNumber);


document.querySelector("[data-action='equals']")
    .addEventListener("click", calculate);


// -----------------------------
// Enter Number
// -----------------------------

function inputNumber(number) {

    if (shouldResetDisplay) {

        currentNumber = "";
        shouldResetDisplay = false;

    }


    // Prevent multiple decimal points

    if (number === "." && currentNumber.includes(".")) {
        return;
    }


    // Prevent starting with multiple zeros

    if (currentNumber === "0" && number !== ".") {
        currentNumber = number;
    }

    else {

        currentNumber += number;

    }


    updateDisplay();

}


// -----------------------------
// Choose Operator
// -----------------------------

function chooseOperator(operator) {

    if (currentNumber === "" && previousNumber === "") {
        return;
    }


    // If operator is already selected,
    // calculate the previous operation first.

    if (selectedOperator !== null && currentNumber !== "") {

        calculate();

    }


    previousNumber = currentNumber;

    selectedOperator = operator;

    shouldResetDisplay = true;


    previousDisplay.textContent =
        `${previousNumber} ${selectedOperator}`;

}


// -----------------------------
// Calculate Result
// -----------------------------

function calculate() {

    if (
        previousNumber === "" ||
        currentNumber === "" ||
        selectedOperator === null
    ) {
        return;
    }


    const firstNumber = parseFloat(previousNumber);
    const secondNumber = parseFloat(currentNumber);

    let result;


    switch (selectedOperator) {

        case "+":
            result = firstNumber + secondNumber;
            break;


        case "-":
            result = firstNumber - secondNumber;
            break;


        case "×":
            result = firstNumber * secondNumber;
            break;


        case "÷":

            if (secondNumber === 0) {

                currentDisplay.textContent = "Error";

                previousDisplay.textContent = "Cannot divide by 0";

                resetCalculatorState();

                return;

            }

            result = firstNumber / secondNumber;

            break;

        case "%":
            result = firstNumber % secondNumber;
            break;

           

            


    }


    // Avoid very long decimal values

    result = Number(result.toFixed(10));


    currentNumber = result.toString();

    previousNumber = "";

    selectedOperator = null;

    shouldResetDisplay = true;


    previousDisplay.textContent = "";

    updateDisplay();

}


// -----------------------------
// Clear Calculator
// -----------------------------

function clearCalculator() {

    currentNumber = "";

    previousNumber = "";

    selectedOperator = null;

    shouldResetDisplay = false;

    previousDisplay.textContent = "";

    currentDisplay.textContent = "0";

}


// -----------------------------
// Delete Last Number
// -----------------------------

function deleteNumber() {

    if (shouldResetDisplay) {
        return;
    }

    currentNumber = currentNumber.slice(0, -1);


    if (currentNumber === "") {
        currentDisplay.textContent = "0";
    }

    else {
        updateDisplay();
    }

}


// -----------------------------
// Update Display
// -----------------------------

function updateDisplay() {

    currentDisplay.textContent =
        currentNumber || "0";

}


// -----------------------------
// Reset Internal State
// -----------------------------

function resetCalculatorState() {

    currentNumber = "";

    previousNumber = "";

    selectedOperator = null;

    shouldResetDisplay = false;

}


// -----------------------------
// Keyboard Support
// -----------------------------

document.addEventListener("keydown", event => {

    const key = event.key;


    // Numbers

    if (
        (key >= "0" && key <= "9") ||
        key === "."
    ) {

        inputNumber(key);

        return;

    }


    // Operators

    if (
        key === "+" ||
        key === "-" ||
        key === "*"
    ) {

        const operator =
            key === "*" ? "×" : key;

        chooseOperator(operator);

        return;

    }


    // Division

    if (key === "/") {

        chooseOperator("÷");

        return;

    }


    // Enter or =

    if (
        key === "Enter" ||
        key === "="
    ) {

        calculate();

        return;

    }


    // Backspace

    if (key === "Backspace") {

        deleteNumber();

        return;

    }


    // Escape = Clear

    if (key === "Escape") {

        clearCalculator();

        return;

    }

});