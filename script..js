
const QUESTIONS = [
  {
    question: "Fantasm is associated with which sound?",
    answers: [
      "Ambient drone",
      "Industrial and hard techno",
      "Acoustic jazz",
      "Liquid drum and bass"
    ],
    correct: 1,
    fact: "Fantasm is known for industrial and hard techno, powerful kicks and dark atmospheres."
  },
  {
    question: "Which influences are associated with Kruelty's sound?",
    answers: [
      "Disco and funk",
      "Ambient and classical",
      "Hardstyle and industrial music",
      "Reggae and dub"
    ],
    correct: 2,
    fact: "Kruelty blends hard techno with hardstyle and industrial hardcore influences."
  },
  {
    question: "Which of these is one of the artists in your requested lineup?",
    answers: ["Yoshiko", "Yoshikawa", "Yoshina", "Yoshikooh"],
    correct: 0,
    fact: "Yoshiko is on the TECHNO//PULSE featured artist list."
  },
  {
    question: "Which artist name is spelled exactly as requested?",
    answers: ["Asbak", "Aasbak", "Asbakk", "Asback"],
    correct: 0,
    fact: "Asbak is the spelling you supplied."
  },
  {
    question: "Which name belongs to your featured artist roster?",
    answers: ["USH", "UHS", "U5H", "USHH"],
    correct: 0,
    fact: "USH is one of the artists on your list."
  },
  {
    question: "Which spelling matches the artist you named?",
    answers: [
      "Toxic Machines",
      "Toxik Machinery",
      "Toxic Machinery",
      "Toxic Machinary"
    ],
    correct: 2,
    fact: "Toxic Machinery is the exact name from your list."
  },
  {
    question: "Which is the correct artist name?",
    answers: [
      "Lekkerface",
      "Lekkerfaces",
      "Lekkerfase",
      "Lekkerphases"
    ],
    correct: 1,
    fact: "Lekkerfaces is the spelling you requested."
  },
  {
    question: "Which name appears on your featured artist list?",
    answers: ["Hades", "Hadesz", "Hadess", "Hadesz!"],
    correct: 0,
    fact: "Hades is included in your artist roster."
  },
  {
    question: "Choose the exact spelling from your list.",
    answers: ["SLVL", "SLVV", "SIVL", "SLVLL"],
    correct: 0,
    fact: "SLVL is the exact name you supplied."
  },
  {
    question: "Which artist name is written correctly?",
    answers: [
      "Brutalismus 300",
      "Brutalism 3000",
      "Brutalismus 3000",
      "Brutalismus 30000"
    ],
    correct: 2,
    fact: "Brutalismus 3000 is the name you included."
  },
  {
    question: "Which name was included in your artist list?",
    answers: [
      "Restricted",
      "Restrikted",
      "Restrictted",
      "Restrikt"
    ],
    correct: 0,
    fact: "Restricted is one of the names featured in this quiz."
  },
  {
    question: "What does BPM mean in electronic music?",
    answers: [
      "Bass Pressure Meter",
      "Beats Per Minute",
      "Bars Per Melody",
      "Beat Pattern Machine"
    ],
    correct: 1,
    fact: "BPM measures musical tempo in beats per minute."
  },
  {
    question: "Which description best fits industrial techno?",
    answers: [
      "Soft acoustic guitar and vocals",
      "Orchestral strings as the main focus",
      "Harsh textures, metallic sounds and driving rhythms",
      "Slow piano ballads"
    ],
    correct: 2,
    fact: "Industrial techno often uses abrasive textures, mechanical sounds and forceful percussion."
  },
  {
    question: "What is schranz generally known for?",
    answers: [
      "Fast, pounding and distorted techno",
      "Slow ambient soundscapes",
      "Acoustic folk melodies",
      "Relaxed lounge music"
    ],
    correct: 0,
    fact: "Schranz is a hard, driving techno style associated with repetitive, forceful rhythms."
  },
  {
    question: "What is a common characteristic of hard techno?",
    answers: [
      "No percussion",
      "Only acoustic instruments",
      "Very quiet, beatless arrangements",
      "Forceful kicks and intense energy"
    ],
    correct: 3,
    fact: "Hard techno often emphasizes heavy kicks, high energy and driving rhythms."
  },
  {
    question: "What does uptempo generally suggest in hardcore dance music?",
    answers: [
      "A slower tempo than ambient music",
      "A very fast, high-energy style",
      "Music without a beat",
      "An acoustic recording technique"
    ],
    correct: 1,
    fact: "Uptempo hardcore is characterized by very fast tempos and intense energy."
  },
  {
    question: "What is a bounce-oriented dance track trying to create?",
    answers: [
      "A completely beatless atmosphere",
      "A free-time orchestral passage",
      "A springy, propulsive groove",
      "A spoken-word-only performance"
    ],
    correct: 2,
    fact: "Bounce-oriented tracks emphasize a lively groove that encourages rhythmic movement."
  },
  {
    question: "In electronic music, what is a kick drum?",
    answers: [
      "A low-frequency drum hit",
      "A high melodic lead",
      "A vocal recording effect",
      "A type of lighting fixture"
    ],
    correct: 0,
    fact: "The kick drum provides a powerful low-frequency rhythmic foundation."
  },
  {
    question: "What is a bochka in common Russian dance-music slang?",
    answers: [
      "A light show",
      "A vocal melody",
      "A DJ headphone",
      "A kick or bass drum"
    ],
    correct: 3,
    fact: "Bochka literally means barrel and is used colloquially for a bass drum or kick in some Russian-speaking dance contexts."
  },
  {
    question: "Which city is widely recognized as the birthplace of techno?",
    answers: ["Detroit", "Madrid", "Oslo", "Vienna"],
    correct: 0,
    fact: "Detroit played a foundational role in the development of techno in the 1980s."
  },
  {
    question: "Which instrument is commonly used to create acid-style squelching sounds?",
    answers: [
      "A grand piano",
      "A Roland TB-303-style bass synthesizer",
      "A saxophone",
      "A concert harp"
    ],
    correct: 1,
    fact: "The Roland TB-303 became famous for its resonant, squelchy acid bass sound."
  },
  {
    question: "What does a DJ use EQ for when mixing tracks?",
    answers: [
      "To change the venue's lighting",
      "To write lyrics",
      "To adjust frequency ranges",
      "To increase the number of tracks automatically"
    ],
    correct: 2,
    fact: "Equalization adjusts bass, midrange and treble frequencies to help tracks blend."
  },
  {
    question: "What is the main purpose of beatmatching?",
    answers: [
      "To synchronize the tempos of tracks",
      "To make every track the same key",
      "To remove all bass frequencies",
      "To add vocals to instrumentals"
    ],
    correct: 0,
    fact: "Beatmatching aligns track tempos so their beats can flow together."
  },
  {
    question: "Which spelling matches the artist Fantasm?",
    answers: ["Fantasm", "Phantasm", "Fantazm", "Fantasmn"],
    correct: 0,
    fact: "Fantasm is the exact artist name used in this quiz."
  },
  {
    question: "Which spelling matches the artist Kruelty?",
    answers: ["Cruelty", "Krueltee", "Kruelty", "Kruelti"],
    correct: 2,
    fact: "Kruelty is the exact artist name used in this quiz."
  }
];

const TOTAL_QUESTIONS = 10;
const TIME_LIMIT = 15;
const POINTS_PER_ANSWER = 100;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const scoreDisplay = document.getElementById("score");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const timerDisplay = document.getElementById("timer");
const feedbackDisplay = document.getElementById("feedback");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.getElementById("progress-track");

let quizQuestions = [];
let currentIndex = 0;
let score = 0;
let correctCount = 0;
let timeLeft = TIME_LIMIT;
let timerId = null;
let answered = false;
let acceptingAnswers = false;
let gameId = 0;

function shuffle(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function showScreen(screen) {
  startScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  screen.classList.remove("hidden");
}

function startGame() {
  clearInterval(timerId);

  gameId++;
  score = 0;
  correctCount = 0;
  currentIndex = 0;
  answered = false;
  acceptingAnswers = false;

  quizQuestions = shuffle(QUESTIONS)
    .slice(0, TOTAL_QUESTIONS)
    .map((item) => ({
      ...item,
      answers: shuffle(
        item.answers.map((text, index) => ({
          text,
          correct: index === item.correct
        }))
      )
    }));

  scoreDisplay.textContent = "0000";
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  clearInterval(timerId);

  answered = false;
  acceptingAnswers = true;
  timeLeft = TIME_LIMIT;

  const item = quizQuestions[currentIndex];

  questionNumber.textContent =
    `QUESTION ${String(currentIndex + 1).padStart(2, "0")} / ${TOTAL_QUESTIONS}`;

  questionText.textContent = item.question;
  feedbackDisplay.textContent = "";
  feedbackDisplay.className = "feedback";
  nextBtn.classList.add("hidden");
  timerDisplay.classList.remove("urgent");

  progressFill.style.width =
    `${(currentIndex / TOTAL_QUESTIONS) * 100}%`;

  progressTrack.setAttribute("aria-valuenow", currentIndex);

  answersContainer.replaceChildren();

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-btn";

    const key = document.createElement("span");
    key.className = "answer-key";
    key.textContent = String.fromCharCode(65 + index);

    const label = document.createElement("span");
    label.textContent = answer.text;

    button.append(key, label);
    button.addEventListener("click", () => selectAnswer(index));

    answersContainer.appendChild(button);
  });

  updateTimer();

  const thisGame = gameId;

  timerId = setInterval(() => {
    if (thisGame !== gameId || !acceptingAnswers) return;

    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
      finishQuestion(null);
    }
  }, 1000);
}

function updateTimer() {
  timerDisplay.textContent =
    `00:${String(timeLeft).padStart(2, "0")}`;

  timerDisplay.classList.toggle("urgent", timeLeft <= 5);
}

function selectAnswer(index) {
  if (!acceptingAnswers || answered) return;
  finishQuestion(index);
}

function finishQuestion(selectedIndex) {
  if (answered) return;

  answered = true;
  acceptingAnswers = false;
  clearInterval(timerId);

  const item = quizQuestions[currentIndex];
  const buttons = [...answersContainer.querySelectorAll("button")];
  const correctIndex = item.answers.findIndex((answer) => answer.correct);
  const isCorrect = selectedIndex === correctIndex;

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === correctIndex) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score += POINTS_PER_ANSWER;
    correctCount++;

    feedbackDisplay.textContent = `✓ Correct! ${item.fact}`;
    feedbackDisplay.classList.add("good");
  } else if (selectedIndex === null) {
    feedbackDisplay.textContent =
      `Time's up! The answer was ${item.answers[correctIndex].text}. ${item.fact}`;
    feedbackDisplay.classList.add("bad");
  } else {
    feedbackDisplay.textContent =
      `Not quite! The answer was ${item.answers[correctIndex].text}. ${item.fact}`;
    feedbackDisplay.classList.add("bad");
  }

  scoreDisplay.textContent = String(score).padStart(4, "0");

  progressFill.style.width =
    `${((currentIndex + 1) / TOTAL_QUESTIONS) * 100}%`;

  progressTrack.setAttribute("aria-valuenow", currentIndex + 1);

  nextBtn.innerHTML = currentIndex === TOTAL_QUESTIONS - 1
    ? 'VIEW RESULTS <span aria-hidden="true">↗</span>'
    : 'NEXT QUESTION <span aria-hidden="true">→</span>';

  nextBtn.classList.remove("hidden");
  nextBtn.focus();
}

function nextQuestion() {
  if (!answered) return;

  currentIndex++;

  if (currentIndex >= TOTAL_QUESTIONS) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
  clearInterval(timerId);
  acceptingAnswers = false;
  showScreen(resultScreen);

  document.getElementById("final-score").textContent =
    String(score).padStart(4, "0");

  document.getElementById("correct-count").textContent =
    `${correctCount}/${TOTAL_QUESTIONS}`;

  document.getElementById("accuracy").textContent =
    `${Math.round((correctCount / TOTAL_QUESTIONS) * 100)}%`;

  let title;
  let description;
  let symbol;

  if (correctCount >= 9) {
    title = "TECHNO MASTER.";
    description = "Pure underground knowledge. You know your frequencies.";
    symbol = "✳";
  } else if (correctCount >= 7) {
    title = "IN THE GROOVE.";
    description = "Solid knowledge. The dance floor is calling.";
    symbol = "◈";
  } else if (correctCount >= 4) {
    title = "FIND YOUR RHYTHM.";
    description = "You've got the foundations. Keep digging into the sound.";
    symbol = "〰";
  } else {
    title = "BACK TO THE DECKS.";
    description = "Every set starts somewhere. Explore, listen and try again.";
    symbol = "↗";
  }

  document.getElementById("result-title").textContent = title;
  document.getElementById("result-description").textContent = description;
  document.getElementById("result-symbol").textContent = symbol;

  restartBtn.focus();
}

startBtn.addEventListener("click", startGame);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startGame);
