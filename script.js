const questions = [
  {
    text: "You get two job offers. What matters most in your decision?",
    answers: [
      {
        text: "The one that pushes me out of my comfort zone",
        house: "gryffindor",
      },
      {
        text: "The one with better prospects for moving up",
        house: "slytherin",
      },
      {
        text: "The one where I'll learn the most",
        house: "ravenclaw",
      },
      {
        text: "The one with the better team and atmosphere",
        house: "hufflepuff",
      },
    ],
  },
  {
    text: "You receive a surprise bonus. What do you do with it?",
    answers: [
      {
        text: "Do or book something I've been putting off",
        house: "gryffindor",
      },
      {
        text: "Put it toward a long-term goal or investment",
        house: "slytherin",
      },
      {
        text: "Spend it on something I've been looking at for a while, or on learning",
        house: "ravenclaw",
      },
      {
        text: "Save part of it and share some with people close to me",
        house: "hufflepuff",
      },
    ],
  },
  {
    text: "Your manager gives you critical feedback. How do you react?",
    answers: [
      {
        text: "Say so honestly if I disagree",
        house: "gryffindor",
      },
      {
        text: "Take what's useful and think about how to use it to move forward",
        house: "slytherin",
      },
      {
        text: "Ask for specific examples so I understand the reasoning",
        house: "ravenclaw",
      },
      {
        text: "Take it seriously and quietly work on improving",
        house: "hufflepuff",
      },
    ],
  },
  {
    text: "Your friends can't agree on where to go on holiday. What do you do?",
    answers: [
      {
        text: "Suggest the most exciting option",
        house: "gryffindor",
      },
      {
        text: "Make a case for the plan I think is the best and get people on board",
        house: "slytherin",
      },
      {
        text: "Research the options and compare them",
        house: "ravenclaw",
      },
      {
        text: "Look for a compromise everyone is happy with",
        house: "hufflepuff",
      },
    ],
  },
  {
    text: "You've just moved somewhere new. How do you settle in?",
    answers: [
      {
        text: "Say yes to every invitation, even if it's outside my comfort zone",
        house: "gryffindor",
      },
      {
        text: "Find the right groups and circles to join",
        house: "slytherin",
      },
      {
        text: "Explore on my own and learn about the area",
        house: "ravenclaw",
      },
      {
        text: "Stay in touch with old friends and slowly build a few close connections",
        house: "hufflepuff",
      },
    ],
  },
  {
    text: "A colleague presents your work as theirs. What's your first step?",
    answers: [
      {
        text: "Bring it up with them directly",
        house: "gryffindor",
      },
      {
        text: "Make sure my contribution is visible from now on",
        house: "slytherin",
      },
      {
        text: "Think about whether it was intentional before reacting",
        house: "ravenclaw",
      },
      {
        text: "Talk to them privately, assuming it was a misunderstanding",
        house: "hufflepuff",
      },
    ],
  },
  {
    text: "Your plans get cancelled and you have an evening to yourself. What do you do?",
    answers: [
      {
        text: "Do something spontaneous",
        house: "gryffindor",
      },
      {
        text: "Make progress on a personal goal or project",
        house: "slytherin",
      },
      {
        text: "Dive into a book, a documentary, or a new hobby",
        house: "ravenclaw",
      },
      {
        text: "Call someone or invite people over",
        house: "hufflepuff",
      },
    ],
  },
  {
    text: "A close friend tells you they're thinking of quitting their job to start a business. What do you say?",
    answers: [
      {
        text: "Go for it",
        house: "gryffindor",
      },
      {
        text: "Let's work out how to make it succeed",
        house: "slytherin",
      },
      {
        text: "Walk me through the plan and the numbers",
        house: "ravenclaw",
      },
      {
        text: "Whatever you choose, I'm behind you",
        house: "hufflepuff",
      },
    ],
  },
  {
    text: "You make a mistake at work that affects other people. What do you do?",
    answers: [
      {
        text: "Admit it right away and take responsibility",
        house: "gryffindor",
      },
      {
        text: "Fix it quickly and limit the damage",
        house: "slytherin",
      },
      {
        text: "Work out exactly how it happened so it won't repeat",
        house: "ravenclaw",
      },
      {
        text: "Apologize to the people affected and offer to help",
        house: "hufflepuff",
      },
    ],
  },
  {
    text: "Which of these makes a day feel like a good one?",
    answers: [
      {
        text: "Something unexpected or a bit of a challenge happened",
        house: "gryffindor",
      },
      {
        text: "I got ahead on something that matters to me",
        house: "slytherin",
      },
      {
        text: "I learned or figured something out",
        house: "ravenclaw",
      },
      {
        text: "I spent time with people I care about",
        house: "hufflepuff",
      },
    ],
  },
];

let currentQuestionIndex = 0;
let selectedHouse = null;
let tiedHouses = [];
const scores = {
  gryffindor: 0,
  slytherin: 0,
  ravenclaw: 0,
  hufflepuff: 0,
};
const houses = {
  gryffindor: {
    name: "Gryffindor",
    description:
      "Gryffindors meet challenges with courage and act on what they believe is right. They value daring, chivalry, and determination.",
    traits: ["Courage", "Daring", "Chivalry"],
  },
  slytherin: {
    name: "Slytherin",
    description:
      "Slytherins pursue their goals with ambition and resourcefulness. Their cunning helps them find a way forward when the path is difficult.",
    traits: ["Ambition", "Cunning", "Resourcefulness"],
  },
  ravenclaw: {
    name: "Ravenclaw",
    description:
      "Ravenclaws enjoy exploring ideas and understanding how things work. They bring intelligence, curiosity, creativity, and wit to what they do.",
    traits: ["Intelligence", "Curiosity", "Creativity", "Wit"],
  },
  hufflepuff: {
    name: "Hufflepuff",
    description:
      "Hufflepuffs support the people around them and put care into their work. They value loyalty, fairness, patience, and steady effort.",
    traits: ["Loyalty", "Hard work", "Fairness", "Patience"],
  },
};

document.getElementById("start-button").addEventListener("click", () => {
  showScreen("quiz-screen");
  showQuestion();
});

document
  .getElementById("restart-button")
  .addEventListener("click", restartQuiz);

document.getElementById("next-button").addEventListener("click", () => {
  scores[selectedHouse]++;
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
});

document.getElementById("tie-choose-button").addEventListener("click", () => {
  const chosen = tiedHouses[Math.floor(Math.random() * tiedHouses.length)];
  showResult(chosen);
});

function showQuestion() {
  const question = questions[currentQuestionIndex];
  const progressElement = document.getElementById("progress");
  const questionTextElement = document.getElementById("question-text");
  const answersElement = document.getElementById("answers");
  const nextButton = document.getElementById("next-button");

  progressElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionTextElement.textContent = question.text;
  answersElement.innerHTML = "";
  nextButton.disabled = true;
  nextButton.textContent =
    currentQuestionIndex === questions.length - 1 ? "Finish" : "Next";

  shuffle(question.answers).forEach((answer) => {
    const listItem = document.createElement("li");
    const button = document.createElement("button");

    button.className = "btn answer-btn";
    button.textContent = answer.text;
    button.addEventListener("click", () => {
      document.querySelectorAll(".answer-btn").forEach((answerButton) => {
        answerButton.classList.remove("selected");
      });

      button.classList.add("selected");
      selectedHouse = answer.house;
      nextButton.disabled = false;
    });

    listItem.appendChild(button);
    answersElement.appendChild(listItem);
  });

  selectedHouse = null;
}

function shuffle(array) {
  const shuffledArray = [...array];

  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }

  return shuffledArray;
}

function showScreen(screenId) {
  const screenElements = document.querySelectorAll(".screen");

  screenElements.forEach((screenElement) =>
    screenElement.classList.remove("active"),
  );

  document.getElementById(screenId).classList.add("active");
}

function getTiedHouses() {
  const highestScore = Math.max(...Object.values(scores));
  return Object.keys(scores).filter((house) => scores[house] === highestScore);
}

function showResult(houseKey) {
  const house = houses[houseKey];
  document.getElementById("result-screen").dataset.house = houseKey;
  const houseCrestElement = document.getElementById("house-crest");
  const houseNameElement = document.getElementById("house-name");
  const houseDescriptionElement = document.getElementById("house-description");
  const houseTraitsElement = document.getElementById("house-traits");

  houseCrestElement.src = `images/${houseKey}.png`;
  houseCrestElement.alt = `${house.name} crest`;
  houseNameElement.textContent = house.name;
  houseDescriptionElement.textContent = house.description;
  houseTraitsElement.innerHTML = "";

  house.traits.forEach((trait) => {
    const listItem = document.createElement("li");
    listItem.textContent = trait;
    houseTraitsElement.appendChild(listItem);
  });

  showScreen("result-screen");
}

function restartQuiz() {
  currentQuestionIndex = 0;
  selectedHouse = null;
  tiedHouses = [];
  Object.keys(scores).forEach((house) => {
    scores[house] = 0;
  });

  showScreen("start-screen");
}

function showTieScreen(houseKeys) {
  tiedHouses = houseKeys;
  const tieChoicesElement = document.getElementById("tie-choices");
  tieChoicesElement.innerHTML = "";

  houseKeys.forEach((houseKey) => {
    const button = document.createElement("button");
    button.className = "btn tie-btn";
    const crest = document.createElement("img");
    crest.src = `images/${houseKey}.png`;
    crest.alt = `${houses[houseKey].name} crest`;
    crest.className = "crest";
    const label = document.createElement("span");
    label.textContent = houses[houseKey].name;

    button.appendChild(crest);
    button.appendChild(label);
    button.addEventListener("click", () => showResult(houseKey));
    tieChoicesElement.appendChild(button);
  });

  showScreen("tie-screen");
}

function finishQuiz() {
  const topHouses = getTiedHouses();

  if (topHouses.length === 1) {
    showResult(topHouses[0]);
  } else {
    showTieScreen(topHouses);
  }
}

showScreen("start-screen");
