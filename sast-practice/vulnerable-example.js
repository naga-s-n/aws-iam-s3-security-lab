// SAST Learning Exercise
// Secure example: avoid dynamically executing user input.

function calculateExpression(firstNumber, secondNumber) {
    return Number(firstNumber) + Number(secondNumber);
}

console.log(calculateExpression(2, 3));
