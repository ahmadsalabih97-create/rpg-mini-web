const MAX_ATTEMPTS = 10;

let secretNumber = randomNumber();
let attempts = 0;
let wrongInputs = 0;
let gameOver = false;

const form = document.querySelector("#guess-form");
const guessInput = document.querySelector("#guess");
const guessButton = document.querySelector("#guess-button");
const attemptsText = document.querySelector("#attempts");
const attemptDots = document.querySelector("#attempt-dots");
const hint = document.querySelector("#hint");
const historyList = document.querySelector("#history-list");
const restartButton = document.querySelector("#restart-button");

function randomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

function createAttemptDots() {
  attemptDots.replaceChildren();

  for (let i = 0; i < MAX_ATTEMPTS; i += 1) {
    const dot = document.createElement("span");
    dot.className = `attempt-dot${i < attempts ? " used" : ""}`;
    attemptDots.append(dot);
  }
}

function setHint(message, type) {
  hint.textContent = message;
  hint.className = `hint ${type}`;
}

function addHistory(message) {
  const item = document.createElement("li");
  item.textContent = message;
  historyList.append(item);
  historyList.scrollTop = historyList.scrollHeight;
}

function updateStatus() {
  attemptsText.textContent = `${attempts} / ${MAX_ATTEMPTS}`;
  createAttemptDots();
}

function finishGame() {
  gameOver = true;
  guessInput.disabled = true;
  guessButton.disabled = true;
  restartButton.hidden = false;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (gameOver) return;

  const input = guessInput.value.trim();
  if (!/^[+-]?\d+$/.test(input)) {
    wrongInputs += 1;

    if (wrongInputs === 1) {
      setHint("Ketik angka aja ya cok", "invalid");
      addHistory("Input salah: Ketik angka aja ya cok");
    } else {
      setHint("Bocah ora bisa baca apa ya — stress lu ya bi", "invalid");
      addHistory("Input salah: Bocah ora bisa baca apa ya");
      addHistory("stress lu ya bi");
    }

    guessInput.select();
    return;
  }

  const guess = Number(input);
  attempts += 1;
  updateStatus();
  addHistory(`Percobaan ke-${attempts}: Anda menebak ${guess}.`);

  if (guess === secretNumber) {
    setHint(`Selamat! Anda menebak angka rahasia ${secretNumber} dalam ${attempts} percobaan.`, "win");
    addHistory(`Selamat! Anda menebak angka rahasia ${secretNumber} dalam ${attempts} percobaan.`);
    finishGame();
  } else if (guess < secretNumber) {
    setHint("Tebakan Anda terlalu rendah. Coba lagi!", "low");
    addHistory("Tebakan Anda terlalu rendah. Coba lagi!");
  } else {
    setHint("Tebakan Anda terlalu tinggi. Coba lagi!", "high");
    addHistory("Tebakan Anda terlalu tinggi. Coba lagi!");
  }

  if (!gameOver && attempts >= MAX_ATTEMPTS) {
    setHint(`BUAHAHAAY, CEMEN BGT LU ABI (${MAX_ATTEMPTS}). Angka rahasia adalah ${secretNumber}.`, "lost");
    addHistory(`BUAHAHAAY, CEMEN BGT LU ABI (${MAX_ATTEMPTS}). Angka rahasia adalah ${secretNumber}.`);
    finishGame();
  }

  guessInput.value = "";
  guessInput.focus();
});

restartButton.addEventListener("click", () => {
  secretNumber = randomNumber();
  attempts = 0;
  wrongInputs = 0;
  gameOver = false;
  guessInput.disabled = false;
  guessButton.disabled = false;
  guessInput.value = "";
  historyList.replaceChildren();
  restartButton.hidden = true;
  setHint("Mulai tebak angkanya!", "");
  updateStatus();
  guessInput.focus();
});

updateStatus();
