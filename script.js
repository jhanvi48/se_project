const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris",
  },
  {
    question: "What is the largest planet in our solar system?",
    options: ["Mars", "Saturn", "Jupiter", "Neptune"],
    answer: "Jupiter",
  },
  {
  question: "Who founded the Mauryan Empire?",
  options: ["Ashoka", "Chandragupta Maurya", "Bindusara", "Harshavardhana"],
  answer: "Chandragupta Maurya",
  },
  {
    question: "What is the tallest mountain in the world?",
    options: ["Mount Everest", "K2", "Kangchenjunga", "Makalu"],
    answer: "Mount Everest",
  },
  {
    question: "Which is the largest ocean on Earth?",
    options: [
      "Pacific Ocean",
      "Indian Ocean",
      "Atlantic Ocean",
      "Arctic Ocean",
    ],
    answer: "Pacific Ocean",
  },
  {
    question: "What is the chemical symbol for gold?",
    options: ["Au", "Ag", "Cu", "Fe"],
    answer: "Au",
  },
  {
    question: "Who painted the Mona Lisa?",
    options: [
      "Pablo Picasso",
      "Vincent van Gogh",
      "Leonardo da Vinci",
      "Michelangelo",
    ],
    answer: "Leonardo da Vinci",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Mars", "Venus", "Mercury", "Uranus"],
    answer: "Mars",
  },
  {
    question: "What is the largest species of shark?",
    options: [
      "Great White Shark",
      "Whale Shark",
      "Tiger Shark",
      "Hammerhead Shark",
    ],
    answer: "Whale Shark",
  },
  {
    question: "Which animal is known as the King of the Jungle?",
    options: ["Lion", "Tiger", "Elephant", "Giraffe"],
    answer: "Lion",
  },
  {
    question: "What is the capital of Japan?",
    options: ["Tokyo", "Kyoto", "Osaka", "Nagoya"],
    answer: "Tokyo",
  },
  {
    question: "Which element has the atomic number 1?",
    options: ["Helium", "Oxygen", "Hydrogen", "Carbon"],
    answer: "Hydrogen",
  },
  {
  question: "Which war led Emperor Ashoka to embrace Buddhism?",
  options: ["Battle of Hydaspes", "Battle of Kalinga", "Battle of Tarain", "Battle of Haldighati"],
  answer: "Battle of Kalinga",
  },
  {
  question: "In which year did the Jallianwala Bagh massacre take place?",
  options: ["1905", "1919", "1930", "1942"],
  answer: "1919",
  },
  {
    question: "Which planet is known for its rings?",
    options: ["Venus", "Saturn", "Jupiter", "Neptune"],
    answer: "Saturn",
  },
  {
  question: "Chilika Lake, the largest coastal lagoon in India, is located in which state?",
  options: ["Andhra Pradesh", "West Bengal", "Odisha", "Tamil Nadu"],
  answer: "Odisha",
  },
  {
    question: "Which continent is the Sahara Desert located on?",
    options: ["Asia", "Africa", "Australia", "Europe"],
    answer: "Africa",
  },
  {
  question: "Through how many Indian states does the Tropic of Cancer pass?",
  options: ["6", "8", "10", "12"],
  answer: "8",
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    options: ["China", "South Korea", "Thailand", "Japan"],
    answer: "Japan",
  },
  {
  question: "What is the southernmost point of India called?",
  options: ["Kanyakumari", "Indira Point", "Rameswaram", "Cape Comorin"],
  answer: "Indira Point",
  },
];

const $ = id => document.getElementById(id);
const quizContainer = $("quiz"), resultContainer = $("result"), quizArea = $("quizArea");
const submitButton = $("submit"), nextButton = $("next"), retryButton = $("retry"), showAnswerButton = $("showAnswer");
const feedback = $("feedback"), review = $("review");
const POINTS_PER_QUESTION = 10;

let currentQuestion = 0, score = 0, incorrectAnswers = [], answered = false;

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function updateHeader() {
  $("counter").textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
  $("scoreLive").textContent = `Score: ${score}`;
  $("progress").style.width = `${(currentQuestion / quizData.length) * 100}%`;
}

function displayQuestion() {
  answered = false;
  const q = quizData[currentQuestion];
  updateHeader();
  feedback.textContent = ""; feedback.className = "feedback";
  submitButton.hidden = false; submitButton.disabled = true; nextButton.hidden = true;

  const questionEl = document.createElement("div");
  questionEl.className = "question";
  questionEl.textContent = q.question;

  const optionsEl = document.createElement("div");
  optionsEl.className = "options";

  const shuffled = [...q.options];
  shuffleArray(shuffled);

  shuffled.forEach(text => {
    const label = document.createElement("label");
    label.className = "option";
    const radio = document.createElement("input");
    radio.type = "radio"; radio.name = "quiz"; radio.value = text;
    radio.addEventListener("change", () => {
      if (answered) return;
      optionsEl.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
      label.classList.add("selected");
      submitButton.disabled = false;
    });
    label.append(radio, document.createTextNode(text));
    optionsEl.appendChild(label);
  });

  quizContainer.innerHTML = "";
  quizContainer.append(questionEl, optionsEl);
}

function checkAnswer() {
  const selected = document.querySelector('input[name="quiz"]:checked');
  if (!selected || answered) return;
  answered = true;

  const q = quizData[currentQuestion];
  const isRight = selected.value === q.answer;

  document.querySelectorAll(".option").forEach(opt => {
    const input = opt.querySelector("input");
    input.disabled = true;
    opt.classList.add("locked");
    opt.classList.remove("selected");
    const mark = document.createElement("span");
    mark.className = "mark";
    if (input.value === q.answer) { opt.classList.add("correct"); mark.textContent = "✓"; opt.appendChild(mark); }
    else if (input === selected) { opt.classList.add("wrong"); mark.textContent = "✗"; opt.appendChild(mark); }
  });

  if (isRight) {
    score += POINTS_PER_QUESTION;   // was: score++
    feedback.textContent = "Correct! +10 points";
    feedback.textContent = "Correct! Nice work.";
    feedback.className = "feedback right";
  } else {
    incorrectAnswers.push({ question: q.question, incorrectAnswer: selected.value, correctAnswer: q.answer });
    feedback.textContent = `Not quite. The correct answer is "${q.answer}".`;
    feedback.className = "feedback wrong";
  }

  $("scoreLive").textContent = `Score: ${score}`;
  submitButton.hidden = true;
  nextButton.hidden = false;
  nextButton.textContent = currentQuestion === quizData.length - 1 ? "See results" : "Next question";
  nextButton.focus();
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) displayQuestion();
  else displayResult();
}

function displayResult() {
  quizArea.hidden = true;
  resultContainer.hidden = false;
  review.innerHTML = "";
  showAnswerButton.hidden = incorrectAnswers.length === 0;

  const maxScore = quizData.length * POINTS_PER_QUESTION;
  $("finalScore").textContent = `${score} / ${maxScore}`;

  const pct = score / maxScore;
  $("message").textContent =
    pct === 1 ? "Perfect score!" :
    pct >= 0.6 ? "Good job, keep going!" :
    "Keep practicing, you'll get there.";
}

function retryQuiz() {
  currentQuestion = 0; score = 0; incorrectAnswers = [];
  resultContainer.hidden = true; quizArea.hidden = false;
  displayQuestion();
}

function showAnswer() {
  review.innerHTML = "";
  incorrectAnswers.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = `<strong>Question:</strong> ${item.question}<br>
      <strong>Your answer:</strong> ${item.incorrectAnswer}<br>
      <strong>Correct answer:</strong> <b class="ok">${item.correctAnswer}</b>`;
    review.appendChild(div);
  });
  showAnswerButton.hidden = true;
}

submitButton.addEventListener("click", checkAnswer);
nextButton.addEventListener("click", nextQuestion);
retryButton.addEventListener("click", retryQuiz);
showAnswerButton.addEventListener("click", showAnswer);

displayQuestion();
