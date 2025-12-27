let quiz = [
  {
    q: " Which tag is used to insert a line break?",
    options: ["break", "br", "lb", "hr"],
    correct: 1
  },
  {
    q: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "None of these"
    ],
    correct: 0
  },
  {
    q: "Which symbol is used for comments in JavaScript?",
    options: ["//", "<!-- -->", "#", "**"],
    correct: 0
  },
    {
    q: "Which keyword is used to declare variables in JavaScript?",
    options: [
      "variable",
      "int",
      "string",
      "var, let, const"
    ],
    correct: 3
  },
      {
    q: "What is JavaScript mainly used for?",
    options: [
      "Designing web pages",
      "Structuring web pages",
      "Making web pages interactive",
      "Managing databases"
    ],
    correct: 2
  },
];

let current = 0;
let score = 0;
let time = 10;
let timer;

function loadQuestion() {
  document.getElementById("question").innerText = quiz[current].q;
  for (let i = 0; i < 4; i++) {
    document.getElementById("opt" + i).innerText = quiz[current].options[i];
    document.getElementById("opt" + i).disabled = false;
    document.getElementById("opt" + i).style.background = "#f3f4f6";
  }
  document.getElementById("result").innerText = "";
  document.getElementById("nextBtn").style.display = "none";

  time = 10;
  document.getElementById("timer").innerText = "Time: " + time;
  clearInterval(timer);
  startTimer();
}

function startTimer() {
  timer = setInterval(function() {
    time--;
    document.getElementById("timer").innerText = "Time: " + time;
    if(time <= 0){
      clearInterval(timer);
      autoNext();
    }
  }, 1000);
}

function checkAnswer(option){
  clearInterval(timer);
  for(let i=0;i<4;i++){
    document.getElementById("opt"+i).disabled = true;
  }
  if(option === quiz[current].correct){
    score++;
    document.getElementById("opt"+option).style.background = "#34d399";
  } else {
    document.getElementById("opt"+option).style.background = "#f87171";
    document.getElementById("opt"+quiz[current].correct).style.background = "#34d399";
  }
  document.getElementById("nextBtn").style.display = "block";
}

function autoNext(){
  for(let i=0;i<4;i++){
    document.getElementById("opt"+i).disabled = true;
  }
  document.getElementById("opt"+quiz[current].correct).style.background = "#34d399";
  document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion(){
  current++;
  if(current < quiz.length){
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult(){
  document.getElementById("question").innerText = "";
  document.getElementById("timer").innerText = "";
  for(let i=0;i<4;i++){
    document.getElementById("opt"+i).style.display = "none";
  }
  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("result").innerHTML = 
    "Correct Answers: "+score+"<br>"+
    "Wrong Answers: "+(quiz.length - score)+"<br>"+
    "Final Score: "+score+" / "+quiz.length;
  document.getElementById("retryBtn").style.display = "block";
}

function retryQuiz(){
  current = 0;
  score = 0;
  for(let i=0;i<4;i++){
    document.getElementById("opt"+i).style.display = "block";
  }
  document.getElementById("retryBtn").style.display = "none";
  loadQuestion();
}

// Initialize first question
loadQuestion();