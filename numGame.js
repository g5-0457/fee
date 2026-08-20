console.clear();
const prompt = require("prompt-sync")();

let secretNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 5;

console.log("===== Number Guess Game =====");
console.log("Guess a number between 1 and 10.");
console.log("You have 5 attempts.\n");

while (attempts > 0) {
    let guess = Number(prompt("Enter your guess: "));

    if (guess === secretNumber) {
        console.log("Congratulations! You guessed the correct number.");
        break;
    } 
    else if (guess < secretNumber) {
        console.log("Your guess is too low.");
    } 
    else {
        console.log("Your guess is too high.");
    }

    attempts--;

    if (attempts > 0) {
        console.log("Attempts left: " + attempts + "\n");
    } else {
        console.log("\n Game Over!");
        console.log("The correct number was: " + secretNumber);
    }
}