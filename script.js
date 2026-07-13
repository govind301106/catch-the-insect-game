let selectedInsect = {};

// Screens
const startScreen = document.getElementById("start-screen");
const selectScreen = document.getElementById("select-screen");
const gameScreen = document.getElementById("game-screen");

// Buttons
const startBtn = document.getElementById("start-btn");
const insectBtns = document.querySelectorAll(".insect-btn");

startBtn.addEventListener("click", () => {

    startScreen.classList.remove("active");

    selectScreen.classList.add("active");

});

insectBtns.forEach((button) => {

    button.addEventListener("click", () => {

        const img = button.querySelector("img");

        selectedInsect = {
            src: img.getAttribute("src"),
            alt: img.getAttribute("alt")
        };

        selectScreen.classList.remove("active");
        gameScreen.classList.add("active");

        startGame();

    });

});

function startGame() {

    console.log("Game Started!");

}