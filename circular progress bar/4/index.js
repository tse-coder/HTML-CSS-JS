const dots = document.querySelectorAll(".dots");
let anim;
function set(){
    for(let i = 0; i<dots.length; i++){
        dots[i].style.top = "-30px";
        setTimeout(()=>{
            dots[i].style.top = "0";
        },(i+1)*200)
    }
}
set()
setInterval(set,1200)