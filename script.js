const score = {
    win: 0,
    lose: 0,
    tie: 0
};


const savedScore = JSON.parse(localStorage.getItem('score'));
if (savedScore) {
    score.win = savedScore.win;
    score.lose = savedScore.lose;
    score.tie = savedScore.tie;
    updateScore();
}

function calculate(yourmove) {
    if (yourmove === 'reset') {
        score.win = 0;
        score.lose = 0;
        score.tie = 0;
        updateScore();
        document.getElementById('yourmove').innerHTML = '';
        document.getElementById('computersmove').innerHTML = '';
        document.getElementById('result').innerHTML = '';
        return;
    }

    const computermove = calculateComputerMove();
    const result = calculateResult(yourmove, computermove);

    document.getElementById('yourmove').innerHTML = yourmove;
    document.getElementById('computersmove').innerHTML = computermove;
    document.getElementById('result').innerHTML = result;

    if (result === "win") {
        score.win++;
    } else if (result === "lose") {
        score.lose++;
    } else if (result === "tie") {
        score.tie++;
    }

    updateScore();
}

function calculateComputerMove() {
    const number = Math.random();
    if (number < 1 / 3) {
        return "rock";
    } else if (number >= 1 / 3 && number < 2 / 3) {
        return "paper";
    } else if (number >= 2 / 3) {
        return "scissors";
    }
}

function calculateResult(yourmove, computermove) {
    if (yourmove === computermove) {
        return "tie";
    } else if (yourmove === "rock" && computermove === "scissors" ||
               yourmove === "paper" && computermove === "rock" ||
               yourmove === "scissors" && computermove === "paper") {
        return "win";
    } else {
        return "lose";
    }
}

function updateScore() {
    document.getElementById('wins').innerHTML = score.win;
    document.getElementById('losses').innerHTML = score.lose;
    document.getElementById('draws').innerHTML = score.tie;

   
    localStorage.setItem('score', JSON.stringify(score));
}
