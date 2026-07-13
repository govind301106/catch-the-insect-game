startBtn.addEventListener("click",()=>{

    startScreen.classList.remove("active");

    selectScreen.classList.add("active");

});


insectBtns.forEach(button=>{

    button.addEventListener("click",()=>{

        const img=button.querySelector("img");

        selectedInsect={

            src:img.getAttribute("src"),

            alt:img.getAttribute("alt")

        };

        selectScreen.classList.remove("active");

        gameScreen.classList.add("active");

        startGame();

    });

});


endBtn.addEventListener("click",endGame);

restartBtn.addEventListener("click",restartGame);