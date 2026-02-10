//needed variables and selectors for score
let userScore = 0;
let userScoreNo = document.querySelector("#my-score-no");
let compScore = 0;
let compScoreNo = document.querySelector("#comp-score-no");

//winner text slector
let winText = document.querySelector(".winnerText");

//choices selector
const choices = document.querySelectorAll(".choice");

//Random schoices of comp
const getCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

//function for draw game
const drawGame = () => {
  winText.innerText = "The game was a DRAW";
  console.log("the game was a draw");
  winText.classList.remove("compWin", "youWin");
};

//Shwing winner
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScoreNo.innerText = userScore;
    winText.classList.add("youWin");
    winText.classList.remove("compWin");
    winText.innerText = `You WIN! Your ${userChoice} beats ${compChoice}`;
  } else {
    compScore++;
    compScoreNo.innerText = compScore;
    winText.classList.add("compWin");
    winText.classList.remove("youWin");
    winText.innerText = `You LOSE, ${compChoice} beats you ${userChoice}`;
  }
};

//Game Logic
const playGame = (userChoice) => {
  const compChoice = getCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

//clickable divs
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
