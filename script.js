const TILE = 32;
const MAP_COLS = 20;
const MAP_ROWS = 13;
const MAX_ENERGY = 4;
const START_HP = 50;

const canvas = document.querySelector("#world");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const world = Array.from({ length: MAP_ROWS }, () => Array(MAP_COLS).fill("."));
for (let x = 0; x < MAP_COLS; x += 1) {
  world[0][x] = "#";
  world[MAP_ROWS - 1][x] = "#";
}
for (let y = 0; y < MAP_ROWS; y += 1) {
  world[y][0] = "#";
  world[y][MAP_COLS - 1] = "#";
}
for (let y = 1; y < MAP_ROWS - 1; y += 1) world[y][9] = "=";
for (let x = 1; x < MAP_COLS - 1; x += 1) world[6][x] = "=";
for (let x = 3; x < 17; x += 1) world[3][x] = "=";
for (let x = 2; x < 18; x += 1) world[10][x] = "=";

const treeTiles = [
  [3, 1], [4, 1], [14, 1], [16, 1], [2, 4], [5, 4], [16, 4],
  [3, 5], [6, 7], [7, 7], [13, 7], [17, 7], [2, 8], [11, 8],
  [5, 9], [12, 9], [15, 11], [4, 11],
];
const blockedTiles = new Set(treeTiles.map(([x, y]) => `${x},${y}`));

const items = [
  { x: 5, y: 2, type: "crystal", collected: false },
  { x: 15, y: 2, type: "crystal", collected: false },
  { x: 3, y: 9, type: "crystal", collected: false },
  { x: 17, y: 2, type: "potion", collected: false },
  { x: 7, y: 8, type: "potion", collected: false },
];

const enemies = [
  { id: "guard-1", name: "Slime Hutan", x: 13, y: 4, hp: 42, maxHp: 42, damage: [5, 9], heavy: [12, 17], boss: false, turn: 0, heavyQueued: false },
  { id: "guard-2", name: "Goblin Penjaga", x: 4, y: 8, hp: 54, maxHp: 54, damage: [6, 10], heavy: [13, 18], boss: false, turn: 0, heavyQueued: false },
  { id: "guard-3", name: "Kelelawar Liar", x: 16, y: 8, hp: 48, maxHp: 48, damage: [5, 11], heavy: [12, 19], boss: false, turn: 0, heavyQueued: false },
  { id: "forest-boss", name: "Raja Hutan", x: 17, y: 11, hp: 115, maxHp: 115, damage: [9, 14], heavy: [18, 24], boss: true, turn: 0, heavyQueued: false },
];

const heroSprite = [
  "....HH..",
  "...HHHH.",
  "...HSSS.",
  "...SEES.",
  "..TSSST.",
  "..TGGTW.",
  "...TGTW.",
  "..BB.BB.",
];
const slimeSprite = [
  "........", "........", "...RR...", "..RRRR..",
  ".RRYYRR.", ".RRRRRR.", "..R..R..", "........",
];
const goblinSprite = [
  "..GG.GG.", ".GGGGGG.", ".GSSSSG.", ".GE..EG.",
  "..SSSS..", "..GDDD..", ".G.DD.G.", ".B....B.",
];
const batSprite = [
  "B......B", "BB....BB", ".BB..BB.", "..BBBB..",
  "...EE...", "...RR...", "..B..B..", "........",
];
const bossSprite = [
  "P..PP..P", "PPPPPPPP", ".PSSSSP.", ".SEE..ES",
  ".SSRRSS.", "..PPPP..", ".P.PP.P.", "P......P",
];
const colors = {
  H: "#563a2e", S: "#f0bf78", E: "#29251e", T: "#357a4c",
  G: "#edc75d", W: "#d7d8bd", B: "#302b2a", R: "#a9dc68",
  Y: "#eddb77", D: "#40583b", ".": null, P: "#642f68",
};

const player = { x: 2, y: 2, facing: "down" };
let playerHp = START_HP;
let maxPlayerHp = START_HP;
let energy = 2;
let potions = 1;
let crystals = 0;
let guardsDefeated = 0;
let level = 1;
let activeEnemy = null;
let guarding = false;
let gameOver = false;
let won = false;
let lastMoveAt = 0;
let audioContext;
let musicTimer;
let musicEnabled = false;
let musicStep = 0;

const ui = {
  playerHp: document.querySelector("#player-hp"),
  playerHealth: document.querySelector("#player-health"),
  energyText: document.querySelector("#energy-text"),
  energyBar: document.querySelector("#energy-bar"),
  potions: document.querySelector("#potion-count"),
  crystals: document.querySelector("#crystal-count"),
  guards: document.querySelector("#guard-count"),
  level: document.querySelector("#level"),
  goal: document.querySelector("#quest-goal"),
  message: document.querySelector("#message"),
  battlePanel: document.querySelector("#battle-panel"),
  battleTitle: document.querySelector("#battle-title"),
  enemyName: document.querySelector("#enemy-name"),
  enemyHp: document.querySelector("#monster-hp"),
  enemyHealth: document.querySelector("#monster-health"),
  enemyIntent: document.querySelector("#monster-intent"),
  attack: document.querySelector("#attack-button"),
  special: document.querySelector("#special-button"),
  guard: document.querySelector("#guard-button"),
  heal: document.querySelector("#heal-button"),
  restart: document.querySelector("#restart-button"),
  sound: document.querySelector("#sound-button"),
};

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function setMessage(text) {
  ui.message.textContent = text;
}

function updateHud() {
  ui.playerHp.textContent = `${Math.max(0, playerHp)} / ${maxPlayerHp}`;
  ui.playerHealth.style.width = `${Math.max(0, playerHp) / maxPlayerHp * 100}%`;
  ui.playerHealth.style.background = playerHp <= maxPlayerHp * 0.35 ? "#d65b50" : "#67b65e";
  ui.energyText.textContent = `${energy} / ${MAX_ENERGY}`;
  ui.potions.textContent = potions;
  ui.crystals.textContent = `${crystals} / 3`;
  ui.guards.textContent = `${guardsDefeated} / 3`;
  ui.level.textContent = level;
  ui.energyBar.replaceChildren();

  for (let i = 0; i < MAX_ENERGY; i += 1) {
    const pip = document.createElement("span");
    pip.className = `energy-pip${i < energy ? " filled" : ""}`;
    ui.energyBar.append(pip);
  }

  ui.attack.disabled = !activeEnemy || gameOver;
  ui.special.disabled = !activeEnemy || gameOver || energy < 3;
  ui.guard.disabled = !activeEnemy || gameOver;
  ui.heal.disabled = !activeEnemy || gameOver || potions <= 0 || playerHp >= maxPlayerHp;
}

function drawTile(x, y, tile, time) {
  const px = x * TILE;
  const py = y * TILE;
  const variant = (x * 17 + y * 31) % 4;

  if (tile === "#") {
    ctx.fillStyle = "#233b30";
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = "#365740";
    ctx.fillRect(px + 2, py + 2, 28, 8);
    ctx.fillStyle = "#1a2e27";
    ctx.fillRect(px + 2, py + 12, 28, 18);
    ctx.fillStyle = "#526843";
    ctx.fillRect(px + 4, py + 10, 4, 3);
    ctx.fillRect(px + 23, py + 8, 5, 4);
    return;
  }

  if (tile === "=") {
    ctx.fillStyle = "#947345";
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = "#b28a51";
    ctx.fillRect(px + 4 + variant, py + 7, 5, 3);
    ctx.fillRect(px + 20 - variant, py + 23, 6, 3);
    ctx.fillStyle = "#7b5d3b";
    ctx.fillRect(px + 14, py + 3 + variant, 3, 3);
    return;
  }

  ctx.fillStyle = variant % 2 ? "#38764b" : "#347047";
  ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = "#559052";
  ctx.fillRect(px + (variant * 5 + 3) % 25, py + (variant * 7 + 4) % 25, 3, 3);
  ctx.fillStyle = "#285c3e";
  ctx.fillRect(px + (variant * 3 + 16) % 27, py + (variant * 9 + 12) % 27, 2, 4);

  if (blockedTiles.has(`${x},${y}`)) {
    ctx.fillStyle = "#244f39";
    ctx.fillRect(px + 3, py + 7, 26, 19);
    ctx.fillRect(px + 7, py + 3, 18, 26);
    ctx.fillStyle = "#39764b";
    ctx.fillRect(px + 7, py + 6, 18, 17);
    ctx.fillStyle = "#4d8c50";
    ctx.fillRect(px + 11, py + 4, 10, 4);
    ctx.fillStyle = "#705039";
    ctx.fillRect(px + 13, py + 24, 7, 8);
    ctx.fillStyle = "#8c6744";
    ctx.fillRect(px + 14, py + 25, 4, 5);
  }

  if ((x + y) % 13 === 0) {
    const sparkle = Math.sin(time / 180 + x * 2 + y) > 0.88;
    if (sparkle) {
      ctx.fillStyle = "#d9e889";
      ctx.fillRect(px + 22, py + 7, 2, 2);
      ctx.fillRect(px + 21, py + 8, 4, 1);
    }
  }
}

function drawSprite(sprite, x, y, bob = 0, facing = "down") {
  const size = 4;
  ctx.save();
  if (facing === "left") {
    ctx.translate((x + 1) * TILE, 0);
    ctx.scale(-1, 1);
    x = 0;
  }
  sprite.forEach((row, rowIndex) => {
    [...row].forEach((pixel, columnIndex) => {
      const color = colors[pixel];
      if (!color) return;
      ctx.fillStyle = color;
      ctx.fillRect(x * TILE + columnIndex * size + 4, y * TILE + rowIndex * size + 3 + bob, size, size);
    });
  });
  ctx.restore();
}

function getEnemySprite(enemy) {
  if (enemy.boss) return bossSprite;
  if (enemy.id === "guard-2") return goblinSprite;
  if (enemy.id === "guard-3") return batSprite;
  return slimeSprite;
}

function drawItem(item, time) {
  const x = item.x * TILE;
  const y = item.y * TILE;
  const bob = Math.round(Math.sin(time / 170 + item.x) * 2);
  if (item.type === "crystal") {
    ctx.fillStyle = "rgba(181, 255, 243, 0.22)";
    ctx.fillRect(x + 7, y + 6 + bob, 18, 20);
    ctx.fillStyle = "#8bf6dc";
    ctx.fillRect(x + 13, y + 5 + bob, 7, 4);
    ctx.fillRect(x + 9, y + 9 + bob, 15, 11);
    ctx.fillRect(x + 13, y + 20 + bob, 7, 5);
    ctx.fillStyle = "#e7fff0";
    ctx.fillRect(x + 13, y + 9 + bob, 4, 7);
  } else {
    ctx.fillStyle = "#e8d99a";
    ctx.fillRect(x + 11, y + 7 + bob, 10, 4);
    ctx.fillStyle = "#b74553";
    ctx.fillRect(x + 9, y + 12 + bob, 14, 14);
    ctx.fillStyle = "#f27476";
    ctx.fillRect(x + 12, y + 14 + bob, 4, 7);
    ctx.fillStyle = "#eadfbd";
    ctx.fillRect(x + 14, y + 4 + bob, 4, 3);
  }
}

function render(time = 0) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < MAP_ROWS; y += 1) {
    for (let x = 0; x < MAP_COLS; x += 1) drawTile(x, y, world[y][x], time);
  }

  items.filter((item) => !item.collected).forEach((item) => drawItem(item, time));
  enemies.forEach((enemy) => {
    const bob = Math.round(Math.sin(time / 210 + enemy.x) * 2);
    if (activeEnemy === enemy && Math.floor(time / 130) % 2 === 0) {
      ctx.fillStyle = "#ffe878";
      ctx.fillRect(enemy.x * TILE + 13, enemy.y * TILE + 1, 6, 3);
    }
    drawSprite(getEnemySprite(enemy), enemy.x, enemy.y, bob);
  });

  const heroBob = Math.round(Math.sin(time / 120) * 1.5);
  drawSprite(heroSprite, player.x, player.y, heroBob, player.facing);
  window.requestAnimationFrame(render);
}

function findEnemy(x, y) {
  return enemies.find((enemy) => enemy.x === x && enemy.y === y);
}

function collectItemAtPlayer() {
  const item = items.find((entry) => !entry.collected && entry.x === player.x && entry.y === player.y);
  if (!item) return;

  item.collected = true;
  if (item.type === "crystal") {
    crystals += 1;
    setMessage(`Kristal hutan didapat! (${crystals}/3).`);
    playSound("crystal");
  } else {
    potions = Math.min(3, potions + 1);
    setMessage(`Ramuan ditemukan! Stok sekarang ${potions}.`);
    playSound("heal");
  }
  updateHud();
  updateQuest();
}

function movePlayer(direction) {
  if (activeEnemy || gameOver) return;
  const delta = {
    up: [0, -1],
    down: [0, 1],
    left: [-1, 0],
    right: [1, 0],
  }[direction];
  if (!delta) return;

  player.facing = direction;
  const nextX = player.x + delta[0];
  const nextY = player.y + delta[1];
  const now = performance.now();
  if (now - lastMoveAt < 105) return;
  lastMoveAt = now;

  if (nextX < 1 || nextX >= MAP_COLS - 1 || nextY < 1 || nextY >= MAP_ROWS - 1) return;
  if (blockedTiles.has(`${nextX},${nextY}`)) {
    setMessage("Pohon menghalangi jalan. Cari jalan memutar!");
    return;
  }

  const enemy = findEnemy(nextX, nextY);
  if (enemy) {
    if (enemy.boss && (crystals < 3 || guardsDefeated < 3)) {
      setMessage("Gerbang Raja Hutan terkunci. Kumpulkan 3 kristal dan kalahkan 3 penjaga!");
      playSound("locked");
      return;
    }
    startBattle(enemy);
    return;
  }

  player.x = nextX;
  player.y = nextY;
  playSound("step");
  collectItemAtPlayer();
}

function startBattle(enemy) {
  activeEnemy = enemy;
  guarding = false;
  enemy.turn = 0;
  enemy.heavyQueued = false;
  ui.battlePanel.hidden = false;
  ui.battleTitle.textContent = enemy.boss ? "BOSS: PERTARUNGAN" : "PERTARUNGAN";
  ui.enemyName.textContent = enemy.name;
  ui.enemyIntent.textContent = enemy.boss
    ? "Raja Hutan mengaum. Blok serangan besarnya!"
    : `${enemy.name} menghadang jalanmu!`;
  ui.enemyIntent.classList.remove("warning");
  setMessage(`Duel dimulai melawan ${enemy.name}! Pilih aksi pertamamu.`);
  playSound("encounter");
  updateBattleHud();
}

function updateBattleHud() {
  if (!activeEnemy) return;
  ui.enemyHp.textContent = `${Math.max(0, activeEnemy.hp)} / ${activeEnemy.maxHp}`;
  ui.enemyHealth.style.width = `${Math.max(0, activeEnemy.hp) / activeEnemy.maxHp * 100}%`;
  updateHud();
}

function enemyDamagePlayer(min, max, heavy = false) {
  const rawDamage = randomBetween(min, max);
  const damage = guarding ? Math.ceil(rawDamage * 0.25) : rawDamage;
  playerHp -= damage;
  guarding = false;
  setMessage(`${activeEnemy.name} ${heavy ? "menghantam" : "menyerang"}: -${damage} HP${damage < rawDamage ? " (blok berhasil!)" : ""}`);
  playSound(heavy ? "heavy" : "hit");
}

function enemyTurn() {
  if (!activeEnemy) return;
  activeEnemy.turn += 1;

  if (activeEnemy.heavyQueued) {
    activeEnemy.heavyQueued = false;
    ui.enemyIntent.textContent = `${activeEnemy.name} melepas serangan berat!`;
    ui.enemyIntent.classList.remove("warning");
    enemyDamagePlayer(...activeEnemy.heavy, true);
  } else if (activeEnemy.turn % 3 === 2) {
    activeEnemy.heavyQueued = true;
    ui.enemyIntent.textContent = `${activeEnemy.name} mengumpulkan tenaga! Blok untuk menahan serangan berikutnya.`;
    ui.enemyIntent.classList.add("warning");
    setMessage(`${activeEnemy.name} mengumpulkan tenaga. Serangan berat berikutnya akan sakit!`);
    playSound("charge");
  } else {
    enemyDamagePlayer(...activeEnemy.damage);
    ui.enemyIntent.textContent = "Monster siap menyerang.";
    ui.enemyIntent.classList.remove("warning");
  }

  if (playerHp <= 0) {
    playerHp = 0;
    gameOver = true;
    setMessage("Pahlawan tumbang! Jelajahi lagi dan coba strategi berbeda.");
    ui.restart.hidden = false;
  }
}

function resolvePlayerTurn(action) {
  if (!activeEnemy || gameOver) return;
  action();

  if (activeEnemy && activeEnemy.hp <= 0) {
    defeatEnemy();
  } else if (activeEnemy) {
    enemyTurn();
  }

  if (!activeEnemy && !gameOver) updateHud();
  else updateBattleHud();
}

function hitEnemy(amount, label) {
  activeEnemy.hp = Math.max(0, activeEnemy.hp - amount);
  setMessage(`${label}! ${activeEnemy.name} menerima ${amount} damage.`);
  playSound("hit");
}

function defeatEnemy() {
  const defeated = activeEnemy;
  enemies.splice(enemies.indexOf(defeated), 1);
  activeEnemy = null;
  guarding = false;
  ui.battlePanel.hidden = true;

  if (defeated.boss) {
    won = true;
    gameOver = true;
    setMessage("Raja Hutan tumbang! Kamu menyelamatkan Hutan Pixel. Tamat!");
    ui.goal.textContent = "Petualangan selesai! Kamu adalah legenda hutan.";
    ui.restart.hidden = false;
    playSound("win");
  } else {
    guardsDefeated += 1;
    level += 1;
    maxPlayerHp += 5;
    playerHp = Math.min(maxPlayerHp, playerHp + 8);
    setMessage(`${defeated.name} dikalahkan! Naik ke level ${level} dan pulih 8 HP.`);
    playSound("win");
  }

  updateHud();
  updateQuest();
}

function updateQuest() {
  if (guardsDefeated >= 3 && crystals >= 3) {
    ui.goal.textContent = "Gerbang terbuka! Temui Raja Hutan di ujung tenggara.";
  } else if (guardsDefeated >= 3) {
    ui.goal.textContent = "Semua penjaga kalah. Cari kristal yang tersisa untuk membuka gerbang.";
  } else if (crystals >= 3) {
    ui.goal.textContent = "Kristal lengkap. Kalahkan semua penjaga hutan.";
  } else {
    ui.goal.textContent = "Kumpulkan 3 kristal dan kalahkan 3 penjaga.";
  }
}

ui.attack.addEventListener("click", () => resolvePlayerTurn(() => {
  const damage = randomBetween(9, 14);
  energy = Math.min(MAX_ENERGY, energy + 1);
  hitEnemy(damage, "Serangan cepat");
}));

ui.special.addEventListener("click", () => {
  if (energy < 3) return;
  resolvePlayerTurn(() => {
    energy -= 3;
    hitEnemy(randomBetween(24, 32), "Serangan berat");
  });
});

ui.guard.addEventListener("click", () => resolvePlayerTurn(() => {
  guarding = true;
  energy = Math.min(MAX_ENERGY, energy + 1);
  setMessage("Kamu bersiap bertahan. Damage serangan berikutnya berkurang 75%.");
  playSound("block");
}));

ui.heal.addEventListener("click", () => {
  if (potions <= 0 || playerHp >= maxPlayerHp) return;
  resolvePlayerTurn(() => {
    const healed = Math.min(18, maxPlayerHp - playerHp);
    playerHp += healed;
    potions -= 1;
    setMessage(`Ramuan memulihkan ${healed} HP. Sisa ramuan: ${potions}.`);
    playSound("heal");
  });
});

function restartGame() {
  player.x = 2;
  player.y = 2;
  player.facing = "down";
  playerHp = START_HP;
  maxPlayerHp = START_HP;
  energy = 2;
  potions = 1;
  crystals = 0;
  guardsDefeated = 0;
  level = 1;
  activeEnemy = null;
  guarding = false;
  gameOver = false;
  won = false;
  enemies.splice(0, enemies.length,
    { id: "guard-1", name: "Slime Hutan", x: 13, y: 4, hp: 42, maxHp: 42, damage: [5, 9], heavy: [12, 17], boss: false, turn: 0, heavyQueued: false },
    { id: "guard-2", name: "Goblin Penjaga", x: 4, y: 8, hp: 54, maxHp: 54, damage: [6, 10], heavy: [13, 18], boss: false, turn: 0, heavyQueued: false },
    { id: "guard-3", name: "Kelelawar Liar", x: 16, y: 8, hp: 48, maxHp: 48, damage: [5, 11], heavy: [12, 19], boss: false, turn: 0, heavyQueued: false },
    { id: "forest-boss", name: "Raja Hutan", x: 17, y: 11, hp: 115, maxHp: 115, damage: [9, 14], heavy: [18, 24], boss: true, turn: 0, heavyQueued: false },
  );
  items.forEach((item) => { item.collected = false; });
  ui.battlePanel.hidden = true;
  ui.restart.hidden = true;
  setMessage("Gunakan WASD atau tombol arah untuk mulai menjelajah!");
  updateQuest();
  updateHud();
}

ui.restart.addEventListener("click", restartGame);

const movementKeys = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right",
};

document.addEventListener("keydown", (event) => {
  const direction = movementKeys[event.key];
  if (direction) {
    event.preventDefault();
    movePlayer(direction);
    return;
  }
  if (!activeEnemy) return;
  if (event.key === "1") ui.attack.click();
  if (event.key === "2") ui.special.click();
  if (event.key === "3") ui.guard.click();
  if (event.key === "4") ui.heal.click();
});

document.querySelectorAll(".dpad button").forEach((button) => {
  button.addEventListener("click", () => {
    movePlayer(button.dataset.move);
    canvas.focus();
  });
});

canvas.addEventListener("click", () => canvas.focus());

function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function tone(frequency, duration, type = "square", volume = 0.025, delay = 0) {
  if (!musicEnabled) return;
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
    step: [[145, 0.035, 0, 0.008]],
    crystal: [[660, 0.11], [880, 0.14, 0.08]],
    heal: [[440, 0.12], [554, 0.12, 0.1], [659, 0.2, 0.2]],
    encounter: [[196, 0.15], [294, 0.17, 0.14], [392, 0.2, 0.29]],
    hit: [[180, 0.09], [110, 0.12, 0.07]],
    heavy: [[110, 0.18], [75, 0.22, 0.08]],
    charge: [[220, 0.14], [330, 0.14, 0.12], [440, 0.2, 0.24]],
    block: [[260, 0.08], [390, 0.12, 0.06]],
    locked: [[160, 0.1], [120, 0.15, 0.1]],
    win: [[523, 0.16], [659, 0.16, 0.15], [784, 0.28, 0.3]],
  };
  (sounds[name] || []).forEach(([frequency, duration, delay = 0, volume = 0.04]) => {
    tone(frequency, duration, "square", volume, delay);
  });
}

function playMusicStep() {
  const melody = [392, 0, 523, 440, 0, 330, 392, 0, 294, 0, 349, 392, 0, 262, 330, 0];
  const note = melody[musicStep % melody.length];
  if (note) tone(note, 0.14, "square", 0.016);
  if (musicStep % 4 === 0) {
    tone([98, 110, 82, 110][Math.floor(musicStep / 4) % 4], 0.2, "triangle", 0.022);
  }
  musicStep += 1;
}

ui.sound.addEventListener("click", () => {
  musicEnabled = !musicEnabled;
  ui.sound.setAttribute("aria-pressed", String(musicEnabled));
  if (musicEnabled) {
    getAudioContext();
    ui.sound.textContent = "🔊 Musik & efek suara: ON";
    playMusicStep();
    musicTimer = window.setInterval(playMusicStep, 190);
  } else {
    ui.sound.textContent = "🔇 Nyalakan musik";
    window.clearInterval(musicTimer);
    if (audioContext) audioContext.suspend();
  }
});

function updateClock(time) {
  const phase = Math.floor(time / 18000) % 3;
  document.querySelector("#map-clock").textContent = ["DAY 1", "DUSK", "NIGHT"][phase];
}

function animationLoop(time) {
  updateClock(time);
  render(time);
}

updateHud();
updateQuest();
window.requestAnimationFrame(animationLoop);
