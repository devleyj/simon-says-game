let gameSeq = [];
let userseq = [];

let btns = ["yellow", "red", "purple", "green"];

let h2 = document.querySelector("h2");

let started = false;
let level = 0 ;

document.addEventListener("keypress", () =>{
  if(started === false){
    console.log("game started");
    started =  true;
    levelup();
  }
})

function gameFlash(btn){
  btn.classList.add("flash");
  setTimeout(function(){
    btn.classList.remove("flash");
  }, 100);

}

function checkAnswer(idx){
  if(userseq[idx] === gameSeq[idx]){
    if(userseq.length === gameSeq.length){
      setTimeout(levelup, 1000);
    }
  }else{
    h2.innerHTML = `Game over! Your score was <b> ${level}</b>  <br> Press any key to  restart`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function(){
      document.querySelector("body").style.backgroundColor = "white";
    }, 150);
    reset();
  }
}


function userFlash(btn){
  btn.classList.add("userFlash");
  setTimeout(function(){
    btn.classList.remove("userFlash");
  }, 100);

}


function levelup(){
  userseq = [];
  level++;
  h2.innerText = `Level ${level}`;

  //random button choose
  let randomIdx = Math.floor(Math.random()*4);
  let randomColor = btns[randomIdx];
  let randomBtn = document.querySelector(`.${randomColor}`);
  gameSeq.push(randomColor);

  //button flash
  gameFlash(randomBtn);
}

function btnPress(){
  let btn = this;
  userFlash(btn);
  let userColor = btn.getAttribute("id");
  userseq.push(userColor);

  checkAnswer(userseq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
  btn.addEventListener("click", btnPress)
}

function reset(){
  started = false;
  gameSeq = [];
  userseq = [];
  level = 0 ;
}