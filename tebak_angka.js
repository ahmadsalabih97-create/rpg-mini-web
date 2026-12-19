const MAX_ATTEMPTS = 10;
const RECORDS_KEY = "tebak-angka-records-v1";

function loadRecords() {
  const rawRecords = window.localStorage.getItem(RECORDS_KEY);
  if (!rawRecords) {
    return { bestScore: 0, currentStreak: 0, bestStreak: 0 };
  }

  const savedRecords = JSON.parse(rawRecords);
  return {
    bestScore: Number.isSafeInteger(savedRecords.bestScore) && savedRecords.bestScore > 0
      ? savedRecords.bestScore
      : 0,
    currentStreak: Number.isSafeInteger(savedRecords.currentStreak) && savedRecords.currentStreak > 0
      ? savedRecords.currentStreak
      : 0,
    bestStreak: Number.isSafeInteger(savedRecords.bestStreak) && savedRecords.bestStreak > 0
      ? savedRecords.bestStreak
      : 0,
  };
}

let secretNumber = randomNumber();
let attempts = 0;
let wrongInputs = 0;
let gameOver = false;
let records = loadRecords();

const form = document.querySelector("#guess-form");
const guessInput = document.querySelector("#guess");
const guessButton = document.querySelector("#guess-button");
const attemptsText = document.querySelector("#attempts");
const attemptDots = document.querySelector("#attempt-dots");
const hint = document.querySelector("#hint");
const historyList = document.querySelector("#history-list");
const restartButton = document.querySelector("#restart-button");
const winCard = document.querySelector("#win-card");
const rankTitle = document.querySelector("#rank-title");
const rankSummary = document.querySelector("#rank-summary");
const roundScore = document.querySelector("#round-score");
const winStreak = document.querySelector("#win-streak");
const winBestScore = document.querySelector("#win-best-score");
const bestScoreText = document.querySelector("#best-score");
const currentStreakText = document.querySelector("#current-streak");
const bestStreakText = document.querySelector("#best-streak");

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
  bestScoreText.textContent = records.bestScore;
  currentStreakText.textContent = records.currentStreak;
  bestStreakText.textContent = records.bestStreak;
}

function saveRecords() {
  window.localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
  updateStatus();
}

function getRank() {
  if (attempts <= 2) return "Peramal Legendaris";
  if (attempts <= 5) return "Master Angka";
  if (attempts <= 8) return "Pemburu Jitu";
  return "Pantang Menyerah";
}

function finishGame(won) {
  gameOver = true;
  guessInput.disabled = true;
  guessButton.disabled = true;
  restartButton.hidden = false;

  if (won) {
    const score = (MAX_ATTEMPTS - attempts + 1) * 100;
    records.currentStreak += 1;
    records.bestStreak = Math.max(records.bestStreak, records.currentStreak);
    records.bestScore = Math.max(records.bestScore, score);
    saveRecords();

    rankTitle.textContent = getRank();
    rankSummary.textContent = `Angka ${secretNumber} ketemu dalam ${attempts} tebakan!`;
    roundScore.textContent = score;
    winStreak.textContent = records.currentStreak;
    winBestScore.textContent = records.bestScore;
    winCard.hidden = false;
  } else {
    records.currentStreak = 0;
    saveRecords();
  }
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
    finishGame(true);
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
    finishGame(false);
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
  winCard.hidden = true;
  restartButton.hidden = true;
  setHint("Mulai tebak angkanya!", "");
  updateStatus();
  guessInput.focus();
});

updateStatus();
