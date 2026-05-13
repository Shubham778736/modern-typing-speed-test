const quoteElement = document.getElementById("quote");
const inputElement = document.getElementById("input");

const timerElement = document.getElementById("timer");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const mistakesElement = document.getElementById("mistakes");

const restartBtn = document.getElementById("restartBtn");
const difficultySelect = document.getElementById("difficulty");
const themeBtn = document.getElementById("themeBtn");

let timer = 60;
let interval = null;
let started = false;

let mistakes = 0;
let totalTyped = 0;

const easyTexts = [
  "Coding is fun and creative.",
  "Practice makes a person perfect.",
  "Typing fast improves productivity."
];

const mediumTexts = [
  "JavaScript allows developers to build interactive websites easily.",
  "Typing speed tests help improve accuracy and concentration over time.",
  "Responsive web design creates better experiences across all devices."
];

const hardTexts = [
  "Artificial intelligence is transforming software development and digital experiences rapidly.",
  "Frontend developers combine creativity and programming skills to build visually appealing interfaces.",
  "Consistency and daily practice are the most effective ways to improve typing speed and accuracy."
];

function getRandomText(){

  let level = difficultySelect.value;
  let texts = mediumTexts;

  if(level === "easy"){
    texts = easyTexts;
  }
  else if(level === "hard"){
    texts = hardTexts;
  }

  return texts[Math.floor(Math.random() * texts.length)];
}

let currentText = "";

function loadParagraph(){

  currentText = getRandomText();

  quoteElement.innerHTML = "";

  currentText.split("").forEach(char => {

    const span = document.createElement("span");
    span.innerText = char;

    quoteElement.appendChild(span);

  });

}

loadParagraph();

function startTimer(){

  interval = setInterval(() => {

    if(timer > 0){

      timer--;
      timerElement.innerText = timer;

      calculateWPM();

    }
    else{

      clearInterval(interval);
      inputElement.disabled = true;

    }

  },1000);

}

inputElement.addEventListener("input", () => {

  const typed = inputElement.value.split("");
  const characters = quoteElement.querySelectorAll("span");

  if(!started){

    startTimer();
    started = true;

  }

  mistakes = 0;
  totalTyped = typed.length;

  characters.forEach((char,index) => {

    if(typed[index] == null){

      char.classList.remove("correct");
      char.classList.remove("wrong");

    }
    else if(typed[index] === char.innerText){

      char.classList.add("correct");
      char.classList.remove("wrong");

    }
    else{

      char.classList.add("wrong");
      char.classList.remove("correct");

      mistakes++;

      playSound();

    }

  });

  mistakesElement.innerText = mistakes;

  let correctChars = totalTyped - mistakes;

  let accuracy =
    totalTyped > 0
      ? Math.floor((correctChars / totalTyped) * 100)
      : 100;

  accuracyElement.innerText = accuracy + "%";

});

function calculateWPM(){

  let words = inputElement.value.trim().split(" ").length;

  let wpm = Math.round(words / (60 - timer) * 60);

  if(wpm < 0 || !isFinite(wpm)){
    wpm = 0;
  }

  wpmElement.innerText = wpm;

}

restartBtn.addEventListener("click", resetTest);

function resetTest(){

  clearInterval(interval);

  timer = 60;
  started = false;

  mistakes = 0;
  totalTyped = 0;

  timerElement.innerText = 60;
  wpmElement.innerText = 0;
  accuracyElement.innerText = "100%";
  mistakesElement.innerText = 0;

  inputElement.value = "";
  inputElement.disabled = false;

  loadParagraph();

}

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("light");

  if(document.body.classList.contains("light")){
    themeBtn.innerText = "☀️";
  }
  else{
    themeBtn.innerText = "🌙";
  }

});

function playSound(){

  const audio = new Audio(
    "https://www.soundjay.com/button/beep-07.wav"
  );

  audio.volume = 0.1;

  audio.play();

}