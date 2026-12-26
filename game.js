let userScore = 0;
let compScore = 0;
const msg =document.querySelector("#msg");
const choices = document.querySelectorAll(".choice");
const userscorepara = document.querySelector("#userscore");
const compscorepara = document.querySelector("#compscore");
const gencompChoice = () =>{
   const options = ["rock","paper","scissor"];
  const randIdx =  Math.floor(Math.random()*3);
  return options[randIdx];
};
const drawgame = () =>{
    console.log("game was draw");
    msg.innerText = "game was draw . play again ! ";
    msg.style.backgroundColor = "red";
    userscorepara.innerText = compscorepara.innerText;
}
const showwinner = (userwin,userchoice,compchoice) => {
    if(userwin) {
         userScore++;
         userscorepara .innerText = userScore;
        console.log("you win");
        msg.innerText = `you win ! your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
    }else{
          compScore++;
        compscorepara .innerText = compScore;
        console.log("you lose");
        msg.innerText = `you lose ! your ${ compchoice} beats ${userchoice}`;
        msg.style.backgroundColor = "orange";
    }
}
 const playGame = (userchoice) =>{
    console.log("user choice = ",userchoice);
    const compchoice = gencompChoice();
    console.log("computer choice = ",compchoice);

    if(userchoice===compchoice){
      drawgame();
    }else{
        let userwin = true;
        if(userchoice==="rock"){
        userwin = compchoice === "paper" ? false : true;
        }else if(userchoice==="paper"){
            userwin = compchoice === "scissor" ? false : true;
        }else {
            userwin = compchoice === "rock" ? false :true;
        }
        showwinner(userwin,userchoice,compchoice);
    }
 }
choices.forEach ( (choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userchoice = choice.getAttribute("id");
       
        playGame(userchoice);
    });
});
