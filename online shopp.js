let categories = document.querySelectorAll(".category");
let  button = document.querySelector("#arrow");
let cards = document.querySelectorAll("#card");
let arrs = document.querySelector("#arr");
let ars = document.querySelector("#ar");
let containers = document.querySelectorAll("#container");
let as = document.querySelector("#a");
let wears = document.querySelectorAll(".circle");
let plays = document.querySelector("#play");
let fine = true;
let relate = document.querySelector("#relate");
let front = true;

let firstpage = true;
let win = true;
let wins = true;
let contain = true;

button.addEventListener("click",(event)=>{
    event.preventDefault();
    for(let i=0;i<categories.length;i++){
        if (firstpage){
        if(i<=7){
            categories[i].style.display = "none";
        }else {
            categories[i].style.display = "block";
        } 
    }else{
        if(i>7){
            categories[i].style.display = "none";
        }else{
            categories[i].style.display = "block";
        } 
    }
    } 
      if(firstpage){
        arrow.innerText = "<";
    }else {
        arrow.innerText =">";
    }
    firstpage = !firstpage;
});
 



arrs.addEventListener("click",()=>{
    for(let i=0;i<cards.length;i++){
        if (win){
        if(i<5){
            cards[i].style.display = "none";
        }else {
            cards[i].style.display = "block";
        } 
    }else{
        if(i>4){
            cards[i].style.display = "none";
        }else{
            cards[i].style.display = "block";
        } 
    }
    } 
    
    if(win){
        arrow.innerText = "<";
    }else {
        arrow.innerText =">";
    }
    win = !win;
});


ars.addEventListener("click",()=>{
    for(let i=0;i<cards.length;i++){
        if (wins){
        if(4<i<8){
            cards[i].style.display = "none";
        }else {
            cards[i].style.display = "block";
        } 
    }else{
        if(i>6){
            cards[i].style.display = "none";
        }else{
            cards[i].style.display = "block";
        } 
    }
    } 
    
    if(wins){
        arrow.innerText = ">";
    }else {
        arrow.innerText ="<";
    }
    wins = !wins;
});



as.addEventListener("click",()=>{
    for(let j=0;j<containers.length;j++){
        if (contain){
        if(j<6){
            containers[j].style.display = "none";
        }else {
            containers[j].style.display = "block";
        }
    }else{
        if(j>=6){
            containers[j].style.display = "none";
        }else{
            containers[j].style.display = "block";
        }
    }
    } 
    
    if(contain){
        as.innerText = ">";
    }else {
        as.innerText ="<";
    }
    
});


plays.addEventListener("click",()=>{
    for(let i=0;i<wears.length;i++){
        if (fine){
        if(i<=5){
            wears[i].style.display = "none";
        }else {
            wears[i].style.display = "block";
        } 
    }else{
        if(i>5){
            wears[i].style.display = "none";
        }else{
            wears[i].style.display = "block";
        } 
    }
    } 
      if(fine){
        plays.innerText = "<";
    }else {
        plays.innerText =">";
    }
    fine = !fine
    
});
 
relate.addEventListener("click",()=>{
    for(let i=0;i<wears.length;i++){
        if (front){
        if(i<10){
            wears[i].style.display = "block";
        }else {
            wears[i].style.display = "none";
        } 
    }else{
        if(i>=10){
            wears[i].style.display = "block";
        }else{
            wears[i].style.display = "none";
        } 
    }
    } 
      if(front){
       relate .innerText = ">";
    }else {
        relate.innerText ="<";
    }
    front = !front;
    
});