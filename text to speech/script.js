let speech = new SpeechSynthesisUtterance();
let button = document.querySelector("button");

let voices =[];

let selectVoice = document.querySelector("select");

window.speechSynthesis.onvoiceschanged = ()=>{
    voices = window.speechSynthesis.getVoices();
    speech.voice = voices[0];
    voices.forEach((voice,i)=>(selectVoice.options[i] = new Option(voice.name, i)));
}

selectVoice.addEventListener("change", ()=>{
    speech.voice = voices[selectVoice.value];
});
button.addEventListener("click", ()=>{
    speech.text = document.querySelector("textarea").value;
    window.speechSynthesis.speak(speech);
});