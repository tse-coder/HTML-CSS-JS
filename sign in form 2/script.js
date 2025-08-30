let loginForm =document.getElementById("login-form");
let loginMessage =document.getElementById("login-message");

let signupForm =document.getElementById("signup-form");
let signupMessage =document.getElementById("signup-message");

let back = document.querySelector(".back");

let placeholders = document.querySelectorAll(".placeholder");
let inputs = document.querySelectorAll("input");

for(let i = 0; i < placeholders.length; i++){
    
    inputs[i].addEventListener("focus", ()=>{
        for(let j = 0; j < placeholders.length; j++){
            if(!inputs[j].value){
                placeholders[j].classList.remove("active");
            }
        }
        placeholders[i].classList.add("active");
    })
}
function goToSignup(){
    back.style.transform = "rotate(-45deg)";
    loginForm.style.left =  "-100%";
    loginMessage.style.right = "-100%";
    signupForm.style.right =  "0";
    signupMessage.style.left = "0";
}
function goToLogin(){
    back.style.transform = "rotate(45deg)";
    loginForm.style.left =  "0";
    loginMessage.style.right = "0";
    signupForm.style.right =  "-100%";
    signupMessage.style.left = "-100%";
}
