const paragraphs = [
  
  // 🟡 Medium (Sentences)
  "typing daily improves your keyboard speed",
  "focus on accuracy before increasing speed",
  "programmers type faster with regular practice",
  "mistakes are part of the learning process",
  "good posture helps in long typing sessions",
  "practice typing without looking at the keyboard",

  // 🔵 Professional / Real-world
  "web developers use html css and javascript to build interactive websites",
  "consistent practice improves both typing speed and confidence",
  "clean code and readable structure are important for developers",
  "software engineers rely on typing skills for productivity",
  "front end development requires attention to detail and precision",
  "typing efficiency saves time in real world programming tasks",

  // 🔴 Long Paragraphs (Challenge)
  "typing is a fundamental skill for computer science students and software professionals",
  "developing strong typing skills helps improve efficiency and reduces coding fatigue",
  "a good typing trainer focuses on accuracy speed consistency and real world usage"
];


let currentTask = 0;
let text = "";
let index = 0;
let timeLeft = 0;
let timer = null;

const textDisplay = document.getElementById("textDisplay");
const inputText = document.getElementById("inputText");

// Load best scores
document.getElementById("bestWpm").innerText =
  localStorage.getItem("bestWpm") || 0;
document.getElementById("bestAcc").innerText =
  localStorage.getItem("bestAcc") || 0;

// 🔹 START TEST
function startTest() {
    timeLeft = Number(document.getElementById("timeSelect").value);
    document.getElementById("time").innerText = timeLeft;

    currentTask = 0;
    loadTask();

    clearInterval(timer);
    timer = setInterval(updateTimer, 1000);

    inputText.disabled = false;
    inputText.focus();
}

// 🔹 LOAD TASK (NO NEXT KEY HINT)
function loadTask() {
    text = paragraphs[currentTask];
    index = 0;
    inputText.value = "";

    textDisplay.innerHTML = "";
    text.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        textDisplay.appendChild(span);
    });
}

// 🔹 DISABLE BACKSPACE
inputText.addEventListener("keydown", e => {
    if (e.key === "Backspace") e.preventDefault();
});

// 🔹 TYPING LOGIC (NO HINT)
inputText.addEventListener("input", e => {
    const spans = textDisplay.querySelectorAll("span");
    const typedChar = e.data;

    if (!typedChar || index >= spans.length) return;

    if (typedChar === spans[index].innerText) {
        spans[index].classList.add("correct");
    } else {
        spans[index].classList.add("wrong");
    }

    index++;

    // AUTO NEXT TASK
    if (index === spans.length) {
        setTimeout(nextTask, 800);
        inputText.value = "";
        return;
    }

    inputText.value = "";
});

// 🔹 TIMER
function updateTimer() {
    timeLeft--;
    document.getElementById("time").innerText = timeLeft;

    if (timeLeft <= 0) {
        clearInterval(timer);
        inputText.disabled = true;
        calculateResult();
    }
}

// 🔹 NEXT TASK
function nextTask() {
    currentTask++;

    if (currentTask >= paragraphs.length) {
        clearInterval(timer);
        inputText.disabled = true;
        calculateResult();
        alert("🎉 All typing tasks completed!");
        return;
    }

    loadTask();
}

// 🔹 RESULT
function calculateResult() {
    const correctChars = document.querySelectorAll(".correct").length;
    const totalTyped = document.querySelectorAll("span").length;

    const accuracy = ((correctChars / totalTyped) * 100) || 0;
    const minutes =
      (Number(document.getElementById("timeSelect").value) - timeLeft) / 60;
    const wpm = Math.round((correctChars / 5) / minutes) || 0;

    document.getElementById("wpm").innerText = wpm;
    document.getElementById("accuracy").innerText = accuracy.toFixed(2);

    if (wpm > (localStorage.getItem("bestWpm") || 0)) {
        localStorage.setItem("bestWpm", wpm);
        document.getElementById("bestWpm").innerText = wpm;
    }

    if (accuracy > (localStorage.getItem("bestAcc") || 0)) {
        localStorage.setItem("bestAcc", accuracy.toFixed(2));
        document.getElementById("bestAcc").innerText = accuracy.toFixed(2);
    }
}

// 🔹 RESTART
function restartTest() {
    clearInterval(timer);
    inputText.disabled = true;
    textDisplay.innerHTML = "";
    document.getElementById("time").innerText = 0;
    document.getElementById("wpm").innerText = 0;
    document.getElementById("accuracy").innerText = 0;
}

// 🔹 THEME TOGGLE
function toggleTheme() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}

// 🔹 ONLY PRESSED KEY HIGHLIGHT (NO NEXT KEY)
document.addEventListener("keydown", e => {
    const key = e.key.toUpperCase();
    document.querySelectorAll(".key").forEach(k => {
        if (k.innerText === key) {
            k.classList.add("active");
            setTimeout(() => k.classList.remove("active"), 150);
        }
    });
});
