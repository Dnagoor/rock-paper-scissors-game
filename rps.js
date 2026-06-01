const choices = ['rock', 'paper', 'scissors'];

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerscore = document.getElementById("playerScore");
const computerscore=document.getElementById("computerScore");
let pscore =0;
let cscore=0;
function playGame(playerChoice){
    const computerChoice = choices[Math.floor(Math.random()*3)];
    let result ="";

    if(playerChoice === computerChoice){
        result = "IT'S A TIE!";

    }
    else{
        switch(playerChoice){
            case "rock":
                result=(computerChoice==="scissors") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "paper":
                result=(computerChoice==="rock") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "scissors":
                result=(computerChoice==="paper") ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }
    playerDisplay.textContent=`PLAYER: ${playerChoice}`;
    computerDisplay.textContent=`COMPUTER: ${computerChoice}`;
    resultDisplay.textContent= result;

    resultDisplay.classList.remove("greenText", "redText");

    switch(result){
        case "YOU WIN!":
            resultDisplay.classList.add("greenText");
            pscore++;
            playerscore.textContent=pscore;
            break;

        case "YOU LOSE!":
            resultDisplay.classList.add("redText");
            cscore++;
            computerscore.textContent=cscore;
            break;


    }

}