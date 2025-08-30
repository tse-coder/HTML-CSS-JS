let nav = document.getElementById("nav");

let login = document.getElementById("login");
let signup = document.getElementById("signup");
let activated = document.querySelector(".activated");

let signupbox = document.querySelector(".signup");
let loginbox =  document.querySelector(".login");

let eye = document.querySelectorAll(".eye");
let passwords = document.querySelectorAll(".password");

login.onclick = function(){
    activated.style.left = "0";
    loginbox.style.left = "0";
    signupbox.style.left = "-100%";
}
signup.onclick = function(){
    activated.style.left = "50%";
    loginbox.style.left = "100%";
    signupbox.style.left = "0";
}

function change(x){
    if(passwords[x].type == "password"){
        passwords[x].type = "text";
        eye[x].src = "images/opened.png";
    }else if(passwords[x].type == "text"){
        passwords[x].type = "password";
        eye[x].src = "images/closed.png";
    }
}

