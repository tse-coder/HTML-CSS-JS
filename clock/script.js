
let minute = document.querySelector(".minute");
let clock = document.querySelectorAll(".O");
let display = document.querySelector(".display");
let hour = document.querySelector(".hour");
let second = document.querySelector(".second");
let local = document.getElementById("local");
let global = document.getElementById("global")




function countGlobalWatch(x){
    let now = new Date();
    let hours = now.getHours()%12 <10 ? "0" +now.getHours()%12: now.getHours()%12;
    let minutes =now.getMinutes() <10? "0"+now.getMinutes() : now.getMinutes();
    let seconds =now.getSeconds() <10? "0"+now.getSeconds() : now.getSeconds();

    display.innerHTML= hours+":"+minutes+":"+seconds;
    second.style.transform = "rotate("+ ((seconds*6)-180)+"deg)";
    minute.style.transform = "rotate("+ ((minutes*6)-180)+"deg)";
    hour.style.transform = "rotate("+ ((hours*30)-180)+"deg)";
}
function countLocalWatch(){
    let now = new Date();
    let hours = (now.getHours()%12) -6
    let minutes =now.getMinutes() <10? "0"+now.getMinutes() : now.getMinutes();
    let seconds =now.getSeconds() <10? "0"+now.getSeconds() : now.getSeconds();
    hours = hours < 0? 12 + hours : hours;
    hours = hours < 10? "0" + hours : hours;


    display.innerHTML= hours +":"+minutes+":"+seconds;
    second.style.transform = "rotate("+ ((seconds*6)-180)+"deg)";
    minute.style.transform = "rotate("+ ((minutes*6)-180)+"deg)";
    hour.style.transform = "rotate("+ (((hours)*30)-180)+"deg)";
}
let timer
local.onclick = function(){
    local.classList.add("active");
    global.classList.remove("active");
    clearInterval(timer);
    timer = setInterval(countLocalWatch,1000);
}
global.onclick = function(){
    local.classList.remove("active");
    global.classList.add("active");
    clearInterval(timer);
    timer = setInterval(countGlobalWatch,1000);
}


