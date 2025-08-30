let hour1 = document.querySelectorAll(".hour1");
let hour2 = document.querySelectorAll(".hour2");

let minute1 = document.querySelectorAll(".minute1");
let minute2 = document.querySelectorAll(".minute2");

let second1 = document.querySelectorAll(".second1");
let second2 = document.querySelectorAll(".second2");

let sec1 = document.getElementById("first-second");
let sec2 = document.getElementById("second-second");

let min1 = document.getElementById("first-minute");
let min2 = document.getElementById("second-minute");

let hr1 = document.getElementById("first-hour");
let hr2 = document.getElementById("second-hour");

function showTime(){
    let time = new Date();

    let hour = time.getHours();
    let h1= hour%10;
    let h2 = (hour - h1)/10;

    let minute = time.getMinutes();
    let m1= minute%10;
    let m2 = (minute - m1)/10;

    let second = time.getSeconds();
    let s1= second%10;
    let s2 = (second - s1)/10;
    hour1.forEach(num=>{
        if(num.innerHTML == `${h1}`){
            num.classList.add("active");
            hr1.style.marginTop = "-" + (h1*33) + "px";
        }else{
            num.classList.remove("active");
        }
    });
    hour2.forEach(num=>{
        if(num.innerHTML == `${h2}`){
            num.classList.add("active");
            hr2.style.marginTop = "-" + (h2*33) + "px";
        }else{
            num.classList.remove("active");
        }
    });
    minute1.forEach(min=>{
        if(min.innerHTML == `${m1}`){
            min.classList.add("active");
            min1.style.marginTop = "-" + (m1*33) + "px";
        }else{
            min.classList.remove("active");
        }
    })
    minute2.forEach(num=>{
        if(num.innerHTML === `${m2}`){
            num.classList.add("active");
            min2.style.marginTop = "-" + (m2*33) + "px";
        }else{
            num.classList.remove("active");
        }
    });
    second1.forEach(num=>{
        if(num.innerHTML === `${s1}`){
            num.classList.add("active");
            sec1.style.marginTop = "-" + (s1*33) + "px";
        }else{
            num.classList.remove("active");
        }
    });
    second2.forEach(num=>{
        if(num.innerHTML === `${s2}`){
            num.classList.add("active");
            sec2.style.marginTop = "-" + (s2*33) + "px";
        }else{
            num.classList.remove("active");
        }
    });
}

timer = setInterval(showTime,1000)