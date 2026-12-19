const MAX_PLAYER_HP = 50;
const MAX_MONSTER_HP = 140;
const MAX_ENERGY = 4;
const MAX_POTIONS = 3;
const POTION_HEAL = 18;

let playerHp = MAX_PLAYER_HP;
let monsterHp = MAX_MONSTER_HP;
let energy = 2;
let potions = MAX_POTIONS;
let monsterTurn = 0;
let heavyAttackQueued = false;
let guarding = false;
let gameOver = false;
let audioContext;
let musicTimer;
let musicStep = 0;
let soundEnabled = false;

const playerHpText = document.querySelector("#player-hp");
const monsterHpText = document.querySelector("#monster-hp");
const playerHealth = document.querySelector("#player-health");
const monsterHealth = document.querySelector("#monster-health");
const energyText = document.querySelector("#energy-text");
const energyBar = document.querySelector("#energy-bar");
const potionCount = document.querySelector("#potion-count");
const monsterIntent = document.querySelector("#monster-intent");
const log = document.querySelector("#log");
const attackButton = document.querySelector("#attack-button");
const specialButton = document.querySelector("#special-button");
const guardButton = document.querySelector("#guard-button");
const healButton = document.querySelector("#heal-button");
const restartButton = document.querySelector("#restart-button");
const soundButton = document.querySelector("#sound-button");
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
  playerHealth.style.background = playerHp <= 20 ? "#b94b43" : "#2f7a52";
  energyText.textContent = `${energy} / ${MAX_ENERGY}`;
  potionCount.textContent = potions;
  energyBar.replaceChildren();

  for (let i = 0; i < MAX_ENERGY; i += 1) {
    const pip = document.createElement("span");
    pip.className = `energy-pip${i < energy ? " filled" : ""}`;
    energyBar.append(pip);
  }

  attackButton.disabled = gameOver;
  specialButton.disabled = gameOver || energy < 3;
  guardButton.disabled = gameOver;
  healButton.disabled = gameOver || potions <= 0 || playerHp >= MAX_PLAYER_HP;
}

function addLog(message) {
  const line = document.createElement("p");
  line.textContent = message;
  log.append(line);
  log.scrollTop = log.scrollHeight;
}

function animate(fighter, className, duration = 440) {
  fighter.classList.remove(className);
  void fighter.offsetWidth;
  fighter.classList.add(className);
  window.setTimeout(() => fighter.classList.remove(className), duration);
}

function showDamage(fighter, text) {
  const pop = document.createElement("span");
  pop.className = "damage-pop";
  pop.textContent = text;
  pop.style.top = "38px";
  fighter.append(pop);
  window.setTimeout(() => pop.remove(), 650);
}

function finishGame() {
  if (monsterHp <= 0) {
    monsterHp = 0;
    gameOver = true;
    monsterIntent.textContent = "Monster tumbang! Kamu menang!";
    monsterIntent.classList.remove("warning");
    addLog("Kamu menang! Monster dikalahkan.");
    playSound("win");
  } else if (playerHp <= 0) {
    playerHp = 0;
    gameOver = true;
    monsterIntent.textContent = "Pahlawan tumbang. Coba strategi lain!";
    monsterIntent.classList.remove("warning");
    addLog("Kamu kalah! Monster mengalahkanmu.");
    playSound("lose");
  }

  if (gameOver) {
    restartButton.hidden = false;
  }
}

function damageMonster(amount, label) {
  monsterHp = Math.max(0, monsterHp - amount);
  animate(playerFighter, "attacking");
  animate(monsterFighter, "hit");
  showDamage(monsterFighter, `-${amount}`);
  addLog(`${label}: monster menerima ${amount} damage.`);
  playSound("hit");
  finishGame();
}

function monsterAttack() {
  if (gameOver) return;

  monsterTurn += 1;
  animate(monsterFighter, "monster-attacking");

  if (heavyAttackQueued) {
    const rawDamage = randomBetween(15, 22);
    const damage = guarding ? Math.ceil(rawDamage * 0.25) : rawDamage;
    heavyAttackQueued = false;
    playerHp -= damage;
    monsterIntent.textContent = "Monster melepas hantaman berat!";
    monsterIntent.classList.remove("warning");
    animate(playerFighter, "hit");
    showDamage(playerFighter, `-${damage} HP`);
    addLog(`Hantaman berat monster memberikan ${damage} damage${guarding ? " (blok berhasil!)" : ""}.`);
    playSound("heavy");
    guarding = false;
  } else if (monsterTurn % 3 === 2) {
    heavyAttackQueued = true;
    monsterIntent.textContent = "Monster mengumpulkan tenaga! Blok untuk menahan hantaman berikutnya.";
    monsterIntent.classList.add("warning");
    addLog("Monster mengumpulkan tenaga untuk hantaman berat! Bersiaplah.");
    playSound("charge");
    return;
  } else {
    const rawDamage = randomBetween(7, 11);
    const damage = guarding ? Math.ceil(rawDamage * 0.25) : rawDamage;
    playerHp -= damage;
    monsterIntent.textContent = guarding ? "Blok menahan sebagian serangan!" : "Monster siap menyerang.";
    animate(playerFighter, "hit");
    showDamage(playerFighter, `-${damage} HP`);
    addLog(`Monster menyerang dan memberikan ${damage} damage${guarding ? " (blok berhasil!)" : ""}.`);
    playSound("hit");
    guarding = false;
  }
}

function takeTurn(action) {
  if (gameOver) return;

  action();
  if (monsterHp > 0) {
    monsterAttack();
  }
  finishGame();
  updateStatus();
}

attackButton.addEventListener("click", () => {
  takeTurn(() => {
    const damage = randomBetween(9, 14);
    energy = Math.min(MAX_ENERGY, energy + 1);
    damageMonster(damage, "Serangan cepat");
    addLog(`Energi bertambah menjadi ${energy}/${MAX_ENERGY}.`);
  });
});

specialButton.addEventListener("click", () => {
  if (energy < 3 || gameOver) return;

  takeTurn(() => {
    energy -= 3;
    const damage = randomBetween(24, 32);
    damageMonster(damage, "Serangan berat");
    addLog(`Energi tersisa ${energy}/${MAX_ENERGY}.`);
  });
});

guardButton.addEventListener("click", () => {
  takeTurn(() => {
    guarding = true;
    energy = Math.min(MAX_ENERGY, energy + 1);
    monsterIntent.textContent = heavyAttackQueued
      ? "Kamu bersiap menahan hantaman berat!"
      : "Kamu mengambil posisi bertahan.";
    addLog(`Kamu bertahan. Serangan berikutnya berkurang 75%; energi ${energy}/${MAX_ENERGY}.`);
    playSound("block");
  });
});

healButton.addEventListener("click", () => {
  if (potions <= 0 || playerHp >= MAX_PLAYER_HP || gameOver) return;

  takeTurn(() => {
    const healed = Math.min(POTION_HEAL, MAX_PLAYER_HP - playerHp);
    playerHp += healed;
    potions -= 1;
    animate(playerFighter, "healing", 540);
    showDamage(playerFighter, `+${healed} HP`);
    addLog(`Ramuan memulihkan ${healed} HP. Sisa ramuan: ${potions}.`);
    playSound("heal");
  });
});

restartButton.addEventListener("click", () => {
  playerHp = MAX_PLAYER_HP;
  monsterHp = MAX_MONSTER_HP;
  energy = 2;
  potions = MAX_POTIONS;
  monsterTurn = 0;
  heavyAttackQueued = false;
  guarding = false;
  gameOver = false;
  log.replaceChildren();
  addLog("Monster muncul! Atur energi, blok hantaman, dan hemat ramuanmu.");
  monsterIntent.textContent = "Monster siap menyerang.";
  monsterIntent.classList.remove("warning");
  restartButton.hidden = true;
  updateStatus();
  playSound("start");
});

function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function tone(frequency, duration, type = "square", volume = 0.035, delay = 0) {
  if (!soundEnabled) return;
  const context = getAudioContext();
  if (!context) return;

  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const start = context.currentTime + delay;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
}

function playSound(name) {
  const sounds = {
    hit: [[180, 0.09], [110, 0.12, 0.07]],
    heavy: [[110, 0.18], [75, 0.22, 0.08]],
    charge: [[220, 0.14], [330, 0.14, 0.12], [440, 0.2, 0.24]],
    block: [[260, 0.08], [390, 0.12, 0.06]],
    heal: [[440, 0.12], [554, 0.12, 0.1], [659, 0.2, 0.2]],
    win: [[523, 0.16], [659, 0.16, 0.15], [784, 0.28, 0.3]],
    lose: [[330, 0.18], [247, 0.2, 0.18], [165, 0.35, 0.38]],
    start: [[392, 0.1], [523, 0.16, 0.1]],
  };

  (sounds[name] || []).forEach(([frequency, duration, delay = 0]) => {
    tone(frequency, duration, "square", 0.045, delay);
  });
}

function playMusicStep() {
  const melody = [392, 0, 523, 440, 0, 330, 392, 0, 294, 0, 349, 392, 0, 262, 330, 0];
  const note = melody[musicStep % melody.length];
  if (note) tone(note, 0.14, "square", 0.018);
  if (musicStep % 4 === 0) tone([98, 110, 82, 110][Math.floor(musicStep / 4) % 4], 0.2, "triangle", 0.026);
  musicStep += 1;
}

soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundButton.setAttribute("aria-pressed", String(soundEnabled));

  if (soundEnabled) {
    getAudioContext();
    soundButton.textContent = "🔊 Musik & suara: ON";
    playMusicStep();
    musicTimer = window.setInterval(playMusicStep, 190);
  } else {
    soundButton.textContent = "🔇 Nyalakan musik & suara";
    window.clearInterval(musicTimer);
    if (audioContext) audioContext.suspend();
  }
});

addLog("Monster muncul! Atur energi, blok hantaman, dan hemat ramuanmu.");
updateStatus();
