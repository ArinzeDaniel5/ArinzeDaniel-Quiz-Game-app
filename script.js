const questionEl=document.getElementById("question");
const answerBtns=document.querySelectorAll(".answer-btn");
const nextBtn=document.getElementById("nextBtn");
const scoreContainer=document.getElementById("scoreContainer");
const scoreEl=document.getElementById("score");
let currentQuestionIndex=0;
let score=0;
//QUESTIONS 
const questions=[
    {
        question:"What is the capital of France?",
        answers:[
            {text:"Berlin", correct:false},
            {text:"Madrid", correct:false},
            {text:"Paris", correct:true},
            {text:"Rome", correct:false},
        ]
    },
    {
        question:"What does CSS stand for?",
        answers:[
            {text:"Colourful Style Sheets", correct:false},
            {text:"Cascading Style Sheets", correct:true},
            {text:"Computer Style Sheets", correct:false},
            {text:"Creative Style System", correct:false}
        ]
    },
    {
        question:"Which language runs in the browser?",
       answers:[
           {text:"python", correct:false},
           {text:"Java", correct:false},
           {text:"C++", correct:false},
           {text:"JavaScript", correct:true},
       ]
    }
];
//START QUIZ
function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    scoreContainer.classList.add("hidden");
    nextBtn.style.display="none";
    showQuestion();
}
function showQuestion(){
    resetState();
    const currentQuestion=questions[currentQuestionIndex];
    questionEl.innerText=currentQuestion.question;
    answerBtns.forEach((btn, index)=>{
        const answer=currentQuestion.answers[index];
        btn.innerText=answer.text;
        btn.onclick=()=>
        selectAnswer(answer.correct,btn);
    });
}
function selectAnswer(correct,btn){
    if(correct){
        btn.classList.add("correct");
        score++;
    }else{
        btn.classList.add("wrong");
    }
    answerBtns.forEach(button=>
        button.disabled=true);
        nextBtn.style.display="block";
}
nextBtn.addEventListener("click",()=>{
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        showQuestion();
    }else{
        showScore();
    }
});
function showScore(){
    questionEl.innerText="Quiz Completed! 🎉";
    document.getElementById("answers").innerHTML="";
    nextBtn.style.display="none";
    scoreContainer.classList.remove("hidden");
    scoreEl.innerText=`${score}/${questions.length}`;
}
function restartQuiz(){
    location.reload();
}
startQuiz();
function resetState(){
    nextBtn.style.display = "none";
    answerBtns.forEach(btn => {
        btn.classList.remove("correct", "wrong");
        btn.disabled = false;
    });
}
