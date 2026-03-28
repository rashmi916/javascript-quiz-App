// Questions Data (10 total now)
const questions = [
  {
    question: "What is JavaScript?",
    options: ["Programming Language", "Database", "Operating System", "Browser"],
    answer: "Programming Language"
  },
  {
    question: "Which keyword is used to declare a variable?",
    options: ["var", "int", "string", "define"],
    answer: "var"
  },
  {
    question: "Which method prints output in console?",
    options: ["console.log()", "print()", "echo()", "log()"],
    answer: "console.log()"
  },
  {
    question: "What is closure?",
    options: [
      "Function with its lexical scope",
      "Loop",
      "Object",
      "Condition"
    ],
    answer: "Function with its lexical scope"
  },
  {
    question: "Which symbol is used for comments?",
    options: ["//", "##", "<!-- -->", "**"],
    answer: "//"
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    answer: "Netscape"
  },
  {
    question: "Which keyword is used for constant variables?",
    options: ["let", "var", "const", "static"],
    answer: "const"
  },
  {
    question: "Which operator is used for strict equality?",
    options: ["==", "=", "===", "!="],
    answer: "==="
  },
  {
    question: "Which loop runs at least once?",
    options: ["for", "while", "do...while", "foreach"],
    answer: "do...while"
  },
  {
    question: "Which data type is NOT primitive?",
    options: ["String", "Number", "Object", "Boolean"],
    answer: "Object"
  }
];

// Variables
let currentIndex = 0;
let score = 0;

// Start Quiz
function startQuiz() {
  document.getElementById("startScreen").style.display = "none";
  document.getElementById("quizScreen").style.display = "block";
  loadQuestion();
}

// Load Question
function loadQuestion() {
  let q = questions[currentIndex];

  document.getElementById("question").innerText = q.question;

  document.getElementById("progress").innerText =
    `Question ${currentIndex + 1} of ${questions.length}`;

  document.getElementById("score").innerText =
    `Score: ${score}`;

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(option => {
    let btn = document.createElement("button");
    btn.innerText = option;
    btn.classList.add("btn", "btn-outline-primary");

    btn.onclick = function () {
      checkAnswer(option);

      let buttons = document.querySelectorAll("#options button");
      buttons.forEach(b => b.disabled = true);
    };

    optionsDiv.appendChild(btn);
  });
}

// Check Answer
function checkAnswer(selected) {
  let correct = questions[currentIndex].answer;

  let buttons = document.querySelectorAll("#options button");

  buttons.forEach(btn => {
    if (btn.innerText === correct) {
      btn.classList.add("btn-success");
    } else if (btn.innerText === selected) {
      btn.classList.add("btn-danger");
    }
  });

  if (selected === correct) {
    score++;
  }
}

// Next Question
function nextQuestion() {
  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".card").innerHTML = `
      <h2>Quiz Completed 🎉</h2>
      <p>Your Score: ${score} / ${questions.length}</p>
      <button class="btn btn-success" onclick="location.reload()">
        Restart
      </button>
    `;
  }
}