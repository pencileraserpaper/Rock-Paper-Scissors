let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
};

updateScoreElement();

function playGame(playerMove){
    const computerMove = pickComputerMove();

    let res = '';

    if(playerMove === computerMove){
        res = 'Tie';
    }else if(
        (playerMove === 'rock' && computerMove === 'scissors') ||
        (playerMove === 'paper' && computerMove === 'rock') ||
        (playerMove === 'scissors' && computerMove === 'paper')
    ){
        res = 'You win';
    }else{
        res = 'You lose';
    }

    if(res === 'You win'){
        score.wins += 1;
    }else if(res === 'You lose'){
        score.losses += 1;
    }else if(res === 'Tie'){
        score.ties += 1;
    }

    localStorage.setItem('score', JSON.stringify(score));

    updateScoreElement();

    document.querySelector('.js-result')
        .innerHTML = res;

    document.querySelector('.js-moves')
        .innerHTML = `You
            <img src="images/${playerMove}-emoji.png" alt="" class="move-icon">
            <img src="images/${computerMove}-emoji.png" alt="" class="move-icon">
            Computer`;
}

function updateScoreElement(){
    document.querySelector('.js-score')
        .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function pickComputerMove() {
    const randomNum = Math.floor(Math.random() * 3);
    return ['rock', 'paper', 'scissors'][randomNum];
}

document.querySelector('.js-rock-button').addEventListener('click', () => {
    playGame('rock');
});
document.querySelector('.js-paper-button').addEventListener('click', () => {
    playGame('paper');
});
document.querySelector('.js-scissors-button').addEventListener('click', () => {
    playGame('scissors');
});
document.querySelector('.js-reset-button').addEventListener('click', () => {
    score.wins = 0;
    score.losses = 0;
    score.ties = 0;
    localStorage.removeItem('score');
    updateScoreElement();
    document.querySelector('.js-result')
        .innerHTML = '';
    document.querySelector('.js-moves')
        .innerHTML = '';
});