
const questions = [
    {
        question: "Promise Have how many methods",
         options: [
             "3",
             "6",
             "5",
             "4"
         ],
        answer: 3
    },
     {
      question: "What does var print in a setTimeout loop?",
      options: [
        "Each iteration value — 0,1,2",
        "The final value after loop ends",
        "undefined",
        "ReferenceError"
      ],
      answer: 1 
    },
    {
        question: "What is typeof null?",
         options: [
             "object",
             "undefined",
             "string ",
             "number"
         ],
        answer: 0
    },
    {
          question: "What is the priority first microtask or macrotask?",
          options: ["Microtask", "Macrotask", "Both A & B", " None of these "],
          answer: 0
    },
    {
      question: "What does async/await replace?",
      options: [
        ".then().catch() chain",
        "try() catch()",
        "function",
        "loop"
      ],
      answer: 0 
    }

    
]
// DOM elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");
const quizDiv = document.getElementById("quiz");
const resultDiv = document.getElementById("result");
const finalScoreEl = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");

// State
let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;

// Render question
function renderQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option");
    btn.onclick = () => checkAnswer(index);
    optionsEl.appendChild(btn);
  });

  nextBtn.style.display = "none";
  startTimer();
}

// Check answer
function checkAnswer(selected) {
  clearInterval(timer);
  const correct = questions[currentQuestion].answer;
  const buttons = optionsEl.querySelectorAll(".option");

  buttons.forEach(btn => btn.disabled = true);

  if(selected === correct) {
    buttons[selected].style.background = "green";
    buttons[selected].style.color = "white";
    score++;
    scoreEl.textContent = `Score: ${score}`;
  } else {
    buttons[selected].style.background = "red";
    buttons[selected].style.color = "white";
    buttons[correct].style.background = "green";
    buttons[correct].style.color = "white";
  }

  nextBtn.style.display = "block";
}

// Timer
function startTimer() {
  timeLeft = 30;
  timerEl.textContent = `Time: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time: ${timeLeft}s`;

    if(timeLeft === 0) {
      clearInterval(timer);
      checkAnswer(-1); // time up — wrong answer
    }
  }, 1000);
}

// Next question
nextBtn.onclick = () => {
  currentQuestion++;
  if(currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
};

// Show result
function showResult() {
  quizDiv.style.display = "none";
  resultDiv.style.display = "block";
  finalScoreEl.textContent = `You scored ${score} out of ${questions.length}`;
}

// Restart
restartBtn.onclick = () => {
  currentQuestion = 0;
  score = 0;
  quizDiv.style.display = "block";
  resultDiv.style.display = "none";
  renderQuestion();
};

// Start quiz
renderQuestion();
console.log("Questions loaded:", questions.length);
console.log("Current question:", currentQuestion);