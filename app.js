let gameSeq=[];
let userSeq=[];

let boxs=["red","yellow","blue","green"];

let started=false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
          if(started==false){
                 console.log("Game is Started");
                 started=true;

                 levelUp();
          }
});

function gameFlash(box){
          box.classList.add("flash");
          setTimeout(function(){
            box.classList.remove("flash");
          }, 250);
}

function userFlash(box){
          box.classList.add("userflash");
          setTimeout(function(){
            box.classList.remove("userflash");
          }, 250);
}

function levelUp() {
          userSeq=[];
        level++;  
        h2.innerText=`Level ${level}`;

        let randIdx=Math.floor(Math.random()*3);
        let randColor=boxs[randIdx];
        let randbox=document.querySelector(`.${randColor}`);
        gameSeq.push(randColor);
        console.log(gameSeq);
        gameFlash(randbox);
}

function checkAns(idx){
          //console.log("curr level:",level);

          if(userSeq[idx]===gameSeq[idx]){
             if(userSeq.length==gameSeq.length){
                    setTimeout(levelUp,1000);
             }
          } else{
                    h2.innerHTML=`Game over! Your score was <b>${level}</b> <br> Press any key to start.`;
                    document.querySelector("body").style.backgroundColorcolor="red";
                    setTimeout(function(){
                              document.querySelector("body").style.backgroundcolor="white";
                    },150);
                    reset();
          }
}

function boxPress() {
          let box=this;
          userFlash(box);

          userColor=box.getAttribute("id");
          userSeq.push(userColor);

          checkAns(userSeq.length-1);
}

let allboxs=document.querySelectorAll(".box");
for(box of allboxs) {
  box.addEventListener("click",boxPress);
}

function reset(){
        started=false;  
        gameSeq=[];
        userSeq=[];
        level=0;
}