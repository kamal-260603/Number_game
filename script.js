const randomNumber = Math.floor(Math.random() * 100) + 1;

const form = document.getElementById("form");
const input = form.querySelector("input[type='text']");
const guessesDiv = document.querySelector(".ele");

const message = document.createElement("div");
message.className = "element";
form.parentElement.after(message);

let attempts = 10;
let guesses = [];

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const guess = Number(input.value);

    if (!guess || guess < 1 || guess > 100) {
        message.textContent = "Enter a number between 1 and 100";
        return;
    }

    if (attempts === 0) {
        message.textContent = `Game over! Number was ${randomNumber}`;
        return;
    }

    attempts--;
    guesses.push(guess);
    guessesDiv.textContent = guesses.join(", ");

    if (guess === randomNumber) {
        message.textContent = "Correct guess! You win!";
        form.reset();
        return;
    } else if (guess < randomNumber) {
        message.textContent = "Too low";
    } else {
        message.textContent = "Too high";
    }

    if (attempts === 0) {
        message.textContent = `Game over! Number was ${randomNumber}`;
    }

    input.value = "";
});
