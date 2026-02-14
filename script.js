let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {

    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let resultText = "";

    if (userChoice === computerChoice) {
        resultText = "It's a Draw! 🤝";
    } 
    else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        resultText = "You Win! 🎉";
        userScore++;
        document.getElementById("winSound").play();
    } 
    else {
        resultText = "Computer Wins! 🤖";
        computerScore++;
        document.getElementById("loseSound").play();
    }

    document.getElementById("userScore").innerText = userScore;
    document.getElementById("computerScore").innerText = computerScore;

    document.getElementById("result").innerHTML =
        "You chose: " + userChoice +
        "<br>Computer chose: " + computerChoice +
        "<br><br>" + resultText;
}

function resetGame() {
    userScore = 0;
    computerScore = 0;

    document.getElementById("userScore").innerText = 0;
    document.getElementById("computerScore").innerText = 0;

    document.getElementById("result").innerText = "Game Restarted! Choose again 🎮";
}
