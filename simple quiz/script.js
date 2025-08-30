const questions =[
    {
        question:"What is the largest continent in the world?",
        answers:[
            {text:"Australia", correct: false},
            {text:"Asia", correct: true},
            {text:"Africa", correct: false},
            {text:"North America", correct: false}
        ]
    },{
        question:"What is the smalest continent in the world?",
        answers:[
            {text:"Australia", correct: true},
            {text:"Asia", correct: false},
            {text:"Africa", correct: false},
            {text:"North America", correct: false}
        ]
    },{
        question:"What is the largest animal in the world?",
        answers:[
            {text:"Elephant", correct: false},
            {text:"Rabbit", correct: false},
            {text:"Shark", correct: false},
            {text:"Blue Whale", correct: true}
        ]
    },{
        question:"Which one of the following is fruit?",
        answers:[
            {text:"Cabage", correct: false},
            {text:"potato", correct: false},
            {text:"Apple", correct: true},
            {text:"Milk", correct: false}
        ]
    }
]


let question = document.getElementById("question");
let answerButtons = document.getElementById("answer-btns");
let nextButton = document.getElementById("next-btn");

let questionIndex;
let score;



function startQuiz(){
    questionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuiz();
}
function showQuiz(){
    resetState();
    let currentquestion = questions[questionIndex];
    let questionNumber = questionIndex +1;
    question.innerHTML = questionNumber + ". " + currentquestion.question;

    currentquestion.answers.forEach(answer => {
        let button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}
function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score ++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(btn =>{
        if(btn.dataset.correct ==="true"){
            btn.classList.add("correct");
        }
        btn.disabled = "true";
    });
    nextButton.style.display = "block";
}
function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function handleNextButton(){
    questionIndex++;
    if(questionIndex < questions.length){
        showQuiz();
    }else{
        showScore();
    }
}
function showScore(){
    resetState();
    question.innerHTML = `you got ${score} out of ${questions.length}`;
    nextButton.innerHTML = "Restart quiz";
    nextButton.style.display = "block";
}
nextButton.onclick = function(){
    if(questionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
}

startQuiz();