let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    return options[Math.floor(Math.random() * 3)];
}

const drawGame = () => {
    msg.innerText = "Game Draw";
    msg.style.backgroundColor = "white";
    msg.style.color = "black";
}

const showWInner = (userWin) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = "You Win!";
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = "You Lose";
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin;
        if (userChoice === "rock") userWin = compChoice !== "paper";
        else if (userChoice === "paper") userWin = compChoice !== "scissors";
        else userWin = compChoice !== "rock";

        showWInner(userWin);
    }
};

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        playGame(choice.getAttribute("id"));
    });
});
