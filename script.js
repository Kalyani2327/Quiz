const topic = localStorage.getItem("selectedTopic");
const quizData = questionsData[topic];
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 10;

document.getElementById("quiz-topic").innerText = "Topic: " + topic.toUpperCase();

function startTimer() {
  clearInterval(timer);
  timeLeft = 10;
  const timerEl = document.getElementById("timer");
  timerEl.textContent = `Time left: ${timeLeft}s`;
  timerEl.classList.remove("warning");

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time left: ${timeLeft}s`;

    if (timeLeft <= 3) {
      timerEl.classList.add("warning"); 
    }

    if (timeLeft <= 0) {
      clearInterval(timer);
      autoSubmit();
    }
  }, 1000);
}

function autoSubmit() {
  clearInterval(timer);

  currentQuestion++;
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

function showQuestion() {
  const questionContainer = document.getElementById("question-container");
  questionContainer.innerHTML = "";

  const question = quizData[currentQuestion];
  const questionEl = document.createElement("h3");
  questionEl.textContent = question.question;
  questionContainer.appendChild(questionEl);

  question.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.textContent = answer.text;
    btn.classList.add("answer-btn");

    btn.onclick = () => {
      clearInterval(timer); 
      document.querySelectorAll(".answer-btn").forEach(b => (b.disabled = true));
      if (answer.correct) {
        btn.classList.add("correct");
        score++;
        document.getElementById("score-display").textContent = `Score: ${score}`;
      } else {
        btn.classList.add("wrong");
        const correctBtn = [...document.querySelectorAll(".answer-btn")]
          .find(b => question.answers.find(a => a.text === b.textContent && a.correct));
        if (correctBtn) correctBtn.classList.add("correct");
      }
      document.getElementById("next-btn").disabled = false;
    };
    questionContainer.appendChild(btn);
  });
  document.getElementById("progress").textContent =
    `Question ${currentQuestion + 1} of ${quizData.length}`;
  document.getElementById("score-display").textContent = `Score: ${score}`;
  document.getElementById("next-btn").disabled = true;
  startTimer();
}

function endQuiz() {
  document.getElementById("question-container").innerHTML = "<h3>Quiz Complete!</h3>";
  document.getElementById("next-btn").style.display = "none";
  document.getElementById("score-container").style.display = "block";
  document.getElementById("score-container").innerHTML =
    `<h2>Your Score: ${score} / ${quizData.length}</h2>`;
}

document.getElementById("next-btn").addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    endQuiz();
  }
});

showQuestion();
