const buttons = document.querySelectorAll('button');
const resultDiv = document.createElement('div');
const computerMoveDiv = document.createElement('div');
document.body.appendChild(resultDiv);
document.body.appendChild(computerMoveDiv);

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const humanChoice = button.id;
        const computerChoice = getComputerChoice();
        computerMoveDiv.textContent = `Computer chose: ${computerChoice}`;

        if (humanChoice === computerChoice) {
            resultDiv.textContent = "It's a tie!";
            resultDiv.style.color = 'blue';
            
        } else if (
            (humanChoice === 'rock' && computerChoice === 'scissors') ||
            (humanChoice === 'paper' && computerChoice === 'rock') ||
            (humanChoice === 'scissors' && computerChoice === 'paper')
        ) {
            resultDiv.textContent = "You win!";
            resultDiv.style.color = 'green';    
        } else {
            resultDiv.textContent = "Computer wins!";
            resultDiv.style.color = 'red';
        }
    });
});
