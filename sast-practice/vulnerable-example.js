// SAST Learning Exercise
// Intentionally insecure example for security scanning practice.

function calculateExpression(userInput) {
    return eval(userInput);
}

console.log(calculateExpression("2 + 3"));
