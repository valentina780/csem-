
const QUESTIONS = [
  {
    question: "Which American city is widely recognized as the birthplace of techno?",
    answers: ["Chicago", "Detroit", "New York", "Los Angeles"],
    correct: 1,
    fact: "Detroit's Belleville Three helped shape the early techno sound."
  },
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
    question: "What is the typical tempo range of many techno tracks?",
    answers: ["60–80 BPM", "80–100 BPM", "120–140 BPM", "180–200 BPM"],
    correct: 2,
    fact: "Many techno tracks sit around 120–140 BPM, although the genre varies widely."
  },
  {
    question: "Which piece of equipment is commonly used to create electronic drum patterns?",
    answers: ["Drum machine", "Film projector", "Turntable needle", "Guitar amplifier"],
    correct: 0,
    fact: "Drum machines such as the Roland TR-909 became iconic in electronic dance music."
  },
  {
    question: "Which German city is especially famous for its underground techno scene?",
    answers: ["Hamburg", "Berlin", "Cologne", "Dresden"],
    correct: 1,
    fact: "Berlin became a major techno destination after German reunification."
  },
  {
    question: "What does BPM stand for in music?",
    answers: [
      "Bass Pulse Modulation",
      "Beats Per Minute",
      "Bars Per Mix",
      "Beat Phase Movement"
    ],
    correct: 1,
    fact: "BPM measures tempo by counting beats per minute."
  },
  {
    question: "Which artist is strongly associated with the alias Plastikman?",
    answers: ["Richie Hawtin", "Sven Väth", "Paul Kalkbrenner", "Carl Cox"],
    correct: 0,
    fact: "Richie Hawtin developed the minimalist electronic project Plastikman."
  },
  {
    question: "What is a kick drum in a typical techno track?",
    answers: [
      "A high-pitched melody",
      "A sustained vocal effect",
      "A low-frequency rhythmic drum hit",
      "A type of synthesizer filter"
    ],
    correct: 2,
    fact: "The kick supplies the low-frequency pulse that drives much of techno."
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
    fact: "Industrial techno often uses abrasive textures, mechanical sounds and forceful percussion."."
  },
  {
    question: "What is the main role of a DJ during a seamless club mix?",
    answers: [
      "Tune acoustic instruments",
      "Write lyrics for every track",
      "Keep tracks playing at different speeds without transitions",
      "Blend tracks and manage transitions"
    ],
    correct: 3,
    fact: "DJs use timing, beatmatching and transitions to connect tracks into a continuous set."
  },
  {
    question: "Which technique gradually removes or boosts frequency ranges during a mix?",
    answers: ["Equalization (EQ)", "Quantization", "Sidechain triggering", "Sampling"],
    correct: 0,
    fact: "EQ adjusts frequency bands, helping DJs blend tracks without muddying the sound."
  },
  {
    question: "What is a synthesizer primarily designed to do?",
    answers: [
      "Print music notation",
      "Generate or manipulate electronic sounds",
      "Measure room temperature",
      "Amplify a microphone only"
    ],
    correct: 1,
    fact: "Synthesizers generate or shape sound using oscillators, filters and other processes."
  },
  {
    question: "Which style is especially associated with a fast, hard, pounding sound?",
    answers: ["Ambient", "Downtempo", "Hard techno", "Chillout"],
    correct: 2,
    fact: "Hard techno typically emphasizes intense energy, forceful drums and driving rhythms."
  },
  {
    question: "What is a synthesizer oscillator responsible for?",
    answers: [
      "Generating a basic sound waveform",
      "Storing a DJ playlist",
      "Measuring dance-floor size",
      "Adjusting speaker placement"
    ],
    correct: 0,
    fact: "Oscillators produce waveforms that can be shaped into electronic sounds."
  },
  {
    question: "Which term describes a repeating musical pattern?",
    answers: ["Reverb", "Loop", "Limiter", "Pitch bend"],
    correct: 1,
    fact: "A loop repeats a section of audio or musical material."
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

// Shuffle an array using Fisher–Yates.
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

  // Select ten random questions and randomize answer positions.
  quizQuestions = shuffle(QUESTIONS)
    .slice(0, TOTAL_QUESTIONS)
    .map((item) => {
      const answers = shuffle(
        item.answers.map((text, index) => ({
          text,
          correct: index === item.correct
        }))
      );

      return {
        ...item,
        answers
      };
    });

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
  const questionId = currentIndex + 1;

  questionNumber.textContent =
    `QUESTION ${String(questionId).padStart(2, "0")} / ${TOTAL_QUESTIONS}`;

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
  timerDisplay.textContent = `00:${String(timeLeft).padStart(2, "0")}`;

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

