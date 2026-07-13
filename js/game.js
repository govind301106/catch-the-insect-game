let selectedInsect = {};
let score = 0;
let seconds = 0;
let timerInterval = null;

function increaseScore() {

    score++;

    scoreEl.innerText = `Score : ${score}`;
}

function startGame(){

    clearInterval(timerInterval);

    timerInterval=setInterval(increaseTime,1000);

    createInsect();

}

function endGame() {

    clearInterval(timerInterval);

    gameArea.replaceChildren();

    finalScore.innerText = `Score : ${score}`;
    finalTime.innerText = timeEl.innerText;

    gameScreen.classList.remove("active");
    endScreen.classList.add("active");
}

function restartGame() {

    clearInterval(timerInterval);

    score = 0;
    seconds = 0;

    scoreEl.innerText = "Score : 0";
    timeEl.innerText = "Time : 00:00";

    gameArea.replaceChildren();

    endScreen.classList.remove("active");
    selectScreen.classList.add("active");
}