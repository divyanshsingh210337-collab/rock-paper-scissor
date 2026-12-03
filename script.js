const buttons = document.querySelectorAll("[data-choice]");
const resultText = document.querySelector("#result");
const scoreText = document.querySelector("#score");

let playerScore = 0;
let computerScore = 0;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const playerChoice = button.dataset.choice;
    const choices = ["rock", "paper", "scissors"];
    const computerChoice =
      choices[Math.floor(Math.random() * choices.length)];

    let result;

    if (playerChoice === computerChoice) {
      result = "It's a tie!";
    } else if (
      (playerChoice === "rock" && computerChoice === "scissors") ||
      (playerChoice === "paper" && computerChoice === "rock") ||
      (playerChoice === "scissors" && computerChoice === "paper")
    ) {
      result = "You win this round!";
      playerScore++;
    } else {
      result = "Computer wins this round!";
      computerScore++;
    }

    resultText.textContent =
      `You chose ${playerChoice}. Computer chose ${computerChoice}. ${result}`;

    scoreText.textContent =
      `You: ${playerScore} | Computer: ${computerScore}`;
  });
});