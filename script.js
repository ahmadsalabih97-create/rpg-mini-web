const MAX_PLAYER_HP = 50;
const MAX_MONSTER_HP = 100;

let playerHp = MAX_PLAYER_HP;
let monsterHp = MAX_MONSTER_HP;
let gameOver = false;

const playerHpText = document.querySelector("#player-hp");
const monsterHpText = document.querySelector("#monster-hp");
const playerHealth = document.querySelector("#player-health");
const monsterHealth = document.querySelector("#monster-health");
const log = document.querySelector("#log");
const attackButton = document.querySelector("#attack-button");
const healButton = document.querySelector("#heal-button");
const restartButton = document.querySelector("#restart-button");
const playerFighter = document.querySelector("#player-fighter");
const monsterFighter = document.querySelector("#monster-fighter");

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function updateStatus() {
  playerHpText.textContent = `${Math.max(playerHp, 0)} / ${MAX_PLAYER_HP}`;
  monsterHpText.textContent = `${Math.max(monsterHp, 0)} / ${MAX_MONSTER_HP}`;
  playerHealth.style.width = `${Math.max(playerHp, 0) / MAX_PLAYER_HP * 100}%`;
  monsterHealth.style.width = `${Math.max(monsterHp, 0) / MAX_MONSTER_HP * 100}%`;

  if (playerHp <= 20) {
    playerHealth.style.background = "#b94b43";
  } else {
    playerHealth.style.background = "#2f7a52";
  }
}

function addLog(message) {
  const line = document.createElement("p");
  line.textContent = message;
  log.append(line);
  log.scrollTop = log.scrollHeight;
}

function finishTurn() {
  if (monsterHp <= 0) {
    monsterHp = 0;
    gameOver = true;
    addLog("Kamu menang! Monster dikalahkan.");
  } else if (playerHp <= 0) {
    playerHp = 0;
    gameOver = true;
    addLog("Kamu kalah! Monster mengalahkanmu.");
  }

  if (gameOver) {
    attackButton.disabled = true;
    healButton.disabled = true;
    restartButton.hidden = false;
  }

  updateStatus();
}

function monsterAttack() {
  if (gameOver) return;

  const damage = randomBetween(3, 12);
  playerHp -= damage;
  monsterFighter.classList.add("monster-attacking");
  playerFighter.classList.add("hit");
  showDamage(playerFighter, `-${damage} HP`);
  addLog(`Monster menyerang dan memberikan ${damage} damage.`);
  window.setTimeout(() => {
    monsterFighter.classList.remove("monster-attacking");
    playerFighter.classList.remove("hit");
  }, 420);
}

function showDamage(fighter, text) {
  const pop = document.createElement("span");
  pop.className = "damage-pop";
  pop.textContent = text;
  pop.style.top = "38px";
  fighter.append(pop);
  window.setTimeout(() => pop.remove(), 650);
}

attackButton.addEventListener("click", () => {
  if (gameOver) return;

  const damage = randomBetween(5, 15);
  monsterHp -= damage;
  playerFighter.classList.add("attacking");
  monsterFighter.classList.add("hit");
  showDamage(monsterFighter, `-${damage} HP`);
  addLog(`Kamu menyerang monster dan memberikan ${damage} damage.`);
  window.setTimeout(() => {
    playerFighter.classList.remove("attacking");
    monsterFighter.classList.remove("hit");
  }, 420);

  if (monsterHp > 0) {
    monsterAttack();
  }
  finishTurn();
});

healButton.addEventListener("click", () => {
  if (gameOver) return;

  const healAmount = randomBetween(10, 20);
  const previousHp = playerHp;
  playerHp = Math.min(playerHp + healAmount, MAX_PLAYER_HP);
  const healed = playerHp - previousHp;
  playerFighter.classList.add("healing");
  if (healed > 0) showDamage(playerFighter, `+${healed} HP`);
  addLog(`Kamu sembuh ${healed} HP.`);
  window.setTimeout(() => playerFighter.classList.remove("healing"), 520);

  if (playerHp > 0) {
    monsterAttack();
  }
  finishTurn();
});

restartButton.addEventListener("click", () => {
  playerHp = MAX_PLAYER_HP;
  monsterHp = MAX_MONSTER_HP;
  gameOver = false;
  log.replaceChildren();
  addLog("Monster muncul! Pilih aksimu.");
  attackButton.disabled = false;
  healButton.disabled = false;
  restartButton.hidden = true;
  updateStatus();
});

updateStatus();
