function getComputerChoice() {
    let randomNumber =  Math.floor(Math.random()*3) ;

   if (randomNumber === 0) {
    return "Rock";
   } else if (randomNumber === 1) {
    return "Paper";
   } else {
    return "Scissors";
   }
}

function getHumanChoice() {
   let choice = prompt ("Choose one: Rock, Paper, or Scissors");
   return choice;
}

//console.log(getHumanChoice());
function playGame() {
let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    } else if (humanChoice === "rock" && computerChoice === "scissors"
        || humanChoice === "paper" && computerChoice === "rock"
        || humanChoice === "scissors" && computerChoice === "paper"
    ) {
         humanScore++;
         console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    }
    else {
        computerScore++;
         console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    }
    console.log(`Score: You = ${humanScore}, Computer = ${computerScore}`);
}

//const humanSelection = getHumanChoice();
//const computerSelection = getComputerChoice();

//playRound(humanSelection, computerSelection);


    for (let i=0; i<5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if (humanScore > computerScore) {
        console.log("Final Result: You win the game!");
    } else if (computerScore>humanScore) {
        console.log("Final Result: Computer wins the game!");
    } else {
        console.log("Final Result: It's a tie game!");
    }
}

playGame();