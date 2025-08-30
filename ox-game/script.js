let turn = document.querySelector(".turn")
let values = document.querySelectorAll(".box")

let unstarted = document.querySelector(".unstarted")
let started = document.querySelector(".started")
let winner = document.querySelector(".winner")
let draw = document.querySelector(".draw")
let wins = document.getElementById("wins")

let end = document.querySelector(".end");
let start = document.querySelector(".start");
let back = document.querySelector(".back");

let o_x

start.addEventListener("click",()=>{  // acivate the game if the start button is clicked
    started.style.display = "flex"
    unstarted.style.display = "none"
})
end.addEventListener("click",()=>{  // if the players wanna quit playing it should take them back to the starting position
    started.style.display = "none"
    unstarted.style.display = "flex"
    for(i = 0; i<values.length; i++){
        values[i].value = ""
    }
})
back.addEventListener("click",()=>{  // back to start
    unstarted.style.display = "flex"
    winner.style.display = "none"
    draw.style.display = "none"
})

function changeTurn(ord){    // changes the value of x and o after each turn
if(values[ord].value == ""){
    if(turn.innerHTML=="O's turn"){
        turn.innerHTML = "X's turn"
        o_x = "O"
    }else{
        turn.innerHTML = "O's turn"
        o_x = "X"
    }}
    values[ord].value = o_x
}
function finish(){       // displays the winner of the game after it is ended
    wins.innerHTML = "-- -- "+ o_x + " -- --"
    winner.style.display = "flex"
    started.style.display  = "none"
    for(i = 0; i<values.length; i++){
        values[i].value = ""
    }
}
function checker(){     //this checks whether the o's and x's are in a required pattern to win the game
    if((values[0].value==values[1].value)&&(values[1].value==values[2].value)&&(values[1].value!="")){
        finish()
    }else if((values[0].value==values[3].value)&&(values[3].value==values[6].value)&&(values[6].value!="")){
        finish()
    }else if((values[0].value==values[4].value)&&(values[4].value==values[8].value)&&(values[8].value!="")){
        finish()
    }else if((values[2].value==values[4].value)&&(values[4].value==values[6].value)&&(values[6].value!="")){
        finish()
    }else if((values[2].value==values[5].value)&&(values[5].value==values[8].value)&&(values[8].value!="")){
        finish()
    }else if((values[6].value==values[7].value)&&(values[7].value==values[8].value)&&(values[8].value!="")){
        finish()
    }else if((values[3].value==values[4].value)&&(values[4].value==values[5].value)&&(values[5].value!="")){
        finish()
    }else if((values[1].value==values[4].value)&&(values[4].value==values[7].value)&&(values[7].value!="")){
        finish()
    }
}
function drawCheck(){
    draw = true
    for(i = 0; i<values.length; i++){
        if(values[i].value == ""){
            draw = false
        }
    }
    if(draw){
        started.style.display = "none"
        alert("oops! its draw. you should better try again.")
        for(i = 0; i<values.length; i++){
            values[i].value = ""
        }
        unstarted.style.display = "flex"
    }
}
console.log(draw)