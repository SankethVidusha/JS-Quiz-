


const questions=[
  {
  question : "who is the largest animal in the world",
    answers :[
      {text: "shark", correct: false},
      {text: "blue whale", correct: true},
      {text: "elephant", correct: false},
      {text: "giraffe", correct: false}
    ]
  },

  {
    question : "who is the largest animal in the world",
      answers :[
        {text: "shark", correct: false},
        {text: "blue whale", correct: true},
        {text: "elephant", correct: false},
        {text: "giraffe", correct: false}
      ]
    },

    {
      question : "who is the largest animal in the world",
        answers :[
          {text: "shark", correct: false},
          {text: "blue whale", correct: true},
          {text: "elephant", correct: false},
          {text: "giraffe", correct: false}
        ]
      },

      {
        question : "who is the largest animal in the world",
          answers :[
            {text: "shark", correct: false},
            {text: "blue whale", correct: true},
            {text: "elephant", correct: false},
            {text: "giraffe", correct: false}
          ]
        },
]

const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-button");
const nextButton=document.getElementById("next-btn");

let currentQuestionIndex=0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="next";
    showQuestion();
}

function showQuestion(){
  resetstate();
  let questionNo=currentQuestionIndex+1;
  let currentQuestion=questions[currentQuestionIndex];

  questionElement.innerHTML=questionNo +"."+ currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button=document.createElement("button");
    button.innerHTML=answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if(answer.correct){
      button.dataset.correct=answer.correct;
    }
  button.addEventListener("click",selectAnswer);  
  });
  
}

function resetstate(){
  nextButton.style.display="none";
  while(answerButtons.firstChild){
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e){
  const selectedBtn=e.target;
  const iscorrect=selectedBtn.dataset.correct==="true";
  if(iscorrect){
    selectedBtn.classList.add("correct");
    score++;
  }
  else{
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerButtons.children).forEach(button=>{
      if(button.dataset.correct==="true"){
        button.classList.add("correct");
      }
      button.disabled=true;
  });
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", ()=>{
  if(currentQuestionIndex < questions.length){
    handleNextButton();
  }

  else{
    startQuiz();
  }

  function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
      showQuestion();
    }
    else{
      showscore();
    }
  }
})

function showscore(){
  resetstate();
  questionElement.innerHTML=`you scored ${score} out of ${questions.length}`;
  nextButton.innerHTML="play again";
  nextButton.style.display="block";
}
startQuiz();
