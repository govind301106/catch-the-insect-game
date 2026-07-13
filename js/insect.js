function createInsect() {

    const insect = document.createElement("img");

    insect.src = selectedInsect.src;
    insect.alt = selectedInsect.alt;

    insect.classList.add("insect");

    const {x,y}=getRandomLocation();

    insect.style.left=`${x}px`;
    insect.style.top=`${y}px`;

    const rotation=Math.random()*360;

    insect.style.transform=`rotate(${rotation}deg)`;

    insect.addEventListener("click",catchInsect);

    gameArea.appendChild(insect);

}

function getRandomLocation(){

    const width=gameArea.clientWidth;
    const height=gameArea.clientHeight;

    const x=Math.random()*(width-100);

    const y=100+Math.random()*(height-200);

    return {x,y};

}

function catchInsect(event){

    increaseScore();

    const insect=event.currentTarget;

    insect.style.pointerEvents="none";

    insect.style.transform+=" scale(0)";

    setTimeout(()=>{

        insect.remove();

        createInsect();

        if(score%5===0){

            setTimeout(createInsect,500);

        }

    },200);

}