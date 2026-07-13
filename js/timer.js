function increaseTime(){

    seconds++;

    const minutes=Math.floor(seconds/60);

    const remainingSeconds=seconds%60;

    timeEl.innerText=`Time : ${String(minutes).padStart(2,"0")}:${String(remainingSeconds).padStart(2,"0")}`;

}