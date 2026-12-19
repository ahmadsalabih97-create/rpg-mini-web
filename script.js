const TILE = 32;
const MAP_COLS = 20;
const MAP_ROWS = 13;
const MAX_ENERGY = 4;
const START_HP = 50;

const canvas = document.querySelector("#world");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
const battleCanvas = document.querySelector("#battle-canvas");
const battleCtx = battleCanvas.getContext("2d");
battleCtx.imageSmoothingEnabled = false;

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
const heroWalkingSprite = [
  "....HH..",
  "...HHHH.",
  "...HSSS.",
  "...SEES.",
  "..TSSST.",
  "..TGGTW.",
  "..TGTW..",
  ".BB..BB.",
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
let battleDisplayEnemy = null;
let guarding = false;
let gameOver = false;
let won = false;
let lastMoveAt = 0;
let walkMotion = null;
let battleAnimations = [];
let battleAnimationEnd = 0;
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
  battleScreen: document.querySelector("#battle-screen"),
  battleTitle: document.querySelector("#battle-title"),
  enemyName: document.querySelector("#enemy-name"),
  enemyHp: document.querySelector("#monster-hp"),
  enemyHealth: document.querySelector("#monster-health"),
  enemyIntent: document.querySelector("#monster-intent"),
  battleMessage: document.querySelector("#battle-message"),
  battlePlayerHp: document.querySelector("#battle-player-hp"),
  battlePlayerHealth: document.querySelector("#battle-player-health"),
  battleEnergy: document.querySelector("#battle-energy"),
  battleEnergyBar: document.querySelector("#battle-energy-bar"),
  battlePotions: document.querySelector("#battle-potions"),
  battleLevel: document.querySelector("#battle-level"),
  attack: document.querySelector("#attack-button"),
  special: document.querySelector("#special-button"),
  guard: document.querySelector("#guard-button"),
  heal: document.querySelector("#heal-button"),
  restart: document.querySelector("#restart-button"),
  battleRestart: document.querySelector("#battle-restart"),
  sound: document.querySelector("#sound-button"),
};

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function setMessage(text) {
  ui.message.textContent = text;
  ui.battleMessage.textContent = text;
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
  ui.battlePlayerHp.textContent = `${Math.max(0, playerHp)} / ${maxPlayerHp}`;
  ui.battlePlayerHealth.style.width = `${Math.max(0, playerHp) / maxPlayerHp * 100}%`;
  ui.battleEnergy.textContent = `${energy} / ${MAX_ENERGY}`;
  ui.battlePotions.textContent = potions;
  ui.battleLevel.textContent = level;
  ui.battleEnergyBar.replaceChildren();

  for (let i = 0; i < MAX_ENERGY; i += 1) {
    const pip = document.createElement("span");
    pip.className = `energy-pip${i < energy ? " filled" : ""}`;
    ui.energyBar.append(pip);
    ui.battleEnergyBar.append(pip.cloneNode());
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

function drawPixelSprite(target, sprite, left, top, size, mirrored = false) {
  target.save();
  if (mirrored) {
    target.translate(left + 8 * size, 0);
    target.scale(-1, 1);
    left = 0;
  }
  sprite.forEach((row, rowIndex) => {
    [...row].forEach((pixel, columnIndex) => {
      const color = colors[pixel];
      if (!color) return;
      target.fillStyle = color;
      target.fillRect(left + columnIndex * size, top + rowIndex * size, size, size);
    });
  });
  target.restore();
}

function drawSprite(sprite, x, y, bob = 0, facing = "down") {
  drawPixelSprite(ctx, sprite, x * TILE + 4, y * TILE + 3 + bob, 4, facing === "left");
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

function queueBattleAnimation(actor, motion, duration = 280) {
  const start = Math.max(performance.now(), battleAnimationEnd);
  const animation = { actor, motion, start, end: start + duration };
  battleAnimations.push(animation);
  battleAnimationEnd = animation.end;
}

function getBattlePose(actor, time) {
  const animation = battleAnimations.find((entry) =>
    (entry.actor === actor || entry.actor === "both") && time >= entry.start && time <= entry.end);
  if (!animation) return { offset: 0, bob: 0, flash: false, motion: "" };

  const progress = (time - animation.start) / (animation.end - animation.start);
  if (animation.motion === "enter") {
    const distance = (1 - progress) * 84;
    return { offset: actor === "hero" ? -distance : distance, bob: 0, flash: false, motion: animation.motion };
  }
  if (animation.motion === "attack") {
    const thrust = Math.sin(progress * Math.PI) * 70;
    return { offset: actor === "hero" ? thrust : -thrust, bob: 0, flash: false, motion: animation.motion };
  }
  if (animation.motion === "hurt") {
    return { offset: Math.sin(progress * Math.PI * 8) * 7, bob: 0, flash: Math.floor(progress * 12) % 2 === 0, motion: animation.motion };
  }
  if (animation.motion === "heal") {
    return { offset: 0, bob: -Math.sin(progress * Math.PI) * 14, flash: false, motion: animation.motion };
  }
  if (animation.motion === "charge") {
    return { offset: Math.sin(progress * Math.PI * 6) * 5, bob: 0, flash: Math.floor(progress * 8) % 2 === 0, motion: animation.motion };
  }
  if (animation.motion === "block") {
    return { offset: actor === "hero" ? -5 : 0, bob: -Math.sin(progress * Math.PI) * 4, flash: false, motion: animation.motion };
  }
  return { offset: 0, bob: 0, flash: false, motion: animation.motion };
}

function drawBattleScene(time, enemy) {
  const target = battleCtx;
  const width = battleCanvas.width;
  const height = battleCanvas.height;
  const floorY = 218;

  target.clearRect(0, 0, width, height);
  target.fillStyle = enemy.boss ? "#29243d" : "#2d4556";
  target.fillRect(0, 0, width, height);

  for (let i = 0; i < 24; i += 1) {
    const starX = (i * 83 + 17) % width;
    const starY = (i * 41 + 13) % 145;
    target.fillStyle = Math.sin(time / 180 + i) > 0.35 ? "#d9dfa9" : "#74899a";
    target.fillRect(starX, starY, 3, 3);
  }

  target.fillStyle = enemy.boss ? "#46334c" : "#435c62";
  for (let i = 0; i < 12; i += 1) {
    const mountainX = i * 58 - 20;
    const peak = 84 + (i % 3) * 18;
    target.fillRect(mountainX, peak + 28, 62, floorY - peak - 28);
    target.fillRect(mountainX + 12, peak + 12, 38, 18);
    target.fillRect(mountainX + 22, peak, 18, 14);
  }

  target.fillStyle = enemy.boss ? "#3d3439" : "#345545";
  for (let i = 0; i < 10; i += 1) {
    const treeX = i * 70 - 10;
    target.fillRect(treeX + 15, 137, 12, 76);
    target.fillRect(treeX, 126, 42, 18);
    target.fillRect(treeX + 7, 112, 28, 18);
  }

  target.fillStyle = enemy.boss ? "#55403f" : "#7c6847";
  target.fillRect(0, floorY, width, height - floorY);
  target.fillStyle = enemy.boss ? "#76504c" : "#91a05a";
  target.fillRect(0, floorY, width, 10);
  for (let i = 0; i < 30; i += 1) {
    target.fillStyle = i % 2 ? "#64523b" : "#8a7450";
    target.fillRect((i * 47 + 13) % width, floorY + 19 + (i * 23) % 55, 9, 4);
  }

  const heroPose = getBattlePose("hero", time);
  const enemyPose = getBattlePose("enemy", time);
  const heroX = 184 + heroPose.offset;
  const enemyX = 454 + enemyPose.offset;
  const heroTop = floorY - 70 + heroPose.bob;
  const enemyTop = floorY - 70 + enemyPose.bob;

  target.fillStyle = "rgba(10, 15, 17, 0.45)";
  target.fillRect(136, floorY - 3, 100, 11);
  target.fillRect(404, floorY - 3, 100, 11);
  drawPixelSprite(target, heroSprite, heroX - 32, heroTop, 8);
  drawPixelSprite(target, getEnemySprite(enemy), enemyX - 32, enemyTop, 8, true);

  if (heroPose.flash) {
    target.strokeStyle = heroPose.motion === "hurt" ? "#fff6d0" : "#8cf0a1";
    target.lineWidth = 4;
    target.strokeRect(heroX - 35, heroTop - 3, 70, 70);
  }
  if (enemyPose.flash) {
    target.strokeStyle = enemyPose.motion === "charge" ? "#ff8c63" : "#fff6d0";
    target.lineWidth = 4;
    target.strokeRect(enemyX - 35, enemyTop - 3, 70, 70);
  }
  if (heroPose.motion === "attack" && heroPose.offset > 45) {
    target.fillStyle = "#fff2a1";
    target.fillRect(304, floorY - 46, 34, 5);
    target.fillRect(321, floorY - 58, 5, 28);
  }

  battleAnimations = battleAnimations.filter((animation) => animation.end >= time - 20);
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

  let drawX = player.x;
  let drawY = player.y;
  let walking = false;
  let walkPhase = 0;
  if (walkMotion) {
    const progress = Math.min(1, (time - walkMotion.start) / walkMotion.duration);
    if (progress >= 1) {
      walkMotion = null;
    } else {
      walking = true;
      const steppedProgress = Math.floor(progress * 8) / 8;
      drawX = walkMotion.fromX + (walkMotion.toX - walkMotion.fromX) * steppedProgress;
      drawY = walkMotion.fromY + (walkMotion.toY - walkMotion.fromY) * steppedProgress;
      walkPhase = Math.floor((time - walkMotion.start) / 55);
    }
  }
  const heroBob = walking ? (walkPhase % 2 ? -2 : 1) : Math.round(Math.sin(time / 180) * 1);
  drawSprite(walking && walkPhase % 2 ? heroWalkingSprite : heroSprite, drawX, drawY, heroBob, player.facing);

  const displayEnemy = activeEnemy || battleDisplayEnemy;
  if (!ui.battleScreen.hidden && displayEnemy) drawBattleScene(time, displayEnemy);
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

  walkMotion = {
    fromX: player.x,
    fromY: player.y,
    toX: nextX,
    toY: nextY,
    start: now,
    duration: 130,
  };
  player.x = nextX;
  player.y = nextY;
  playSound("step");
  collectItemAtPlayer();
}

function startBattle(enemy) {
  activeEnemy = enemy;
  battleDisplayEnemy = enemy;
  guarding = false;
  enemy.turn = 0;
  enemy.heavyQueued = false;
  battleAnimations = [];
  battleAnimationEnd = performance.now();
  ui.battleScreen.hidden = false;
  ui.battleRestart.hidden = true;
  document.body.classList.add("battle-open");
  ui.battleTitle.textContent = enemy.boss ? "BOSS: PERTARUNGAN" : "PERTARUNGAN";
  ui.enemyName.textContent = enemy.name;
  ui.enemyIntent.textContent = enemy.boss
    ? "Raja Hutan mengaum. Blok serangan besarnya!"
    : `${enemy.name} menghadang jalanmu!`;
  ui.enemyIntent.classList.remove("warning");
  setMessage(`Duel dimulai melawan ${enemy.name}! Pilih aksi pertamamu.`);
  playSound("encounter");
  updateBattleHud();
  queueBattleAnimation("both", "enter", 350);
  window.setTimeout(() => ui.attack.focus(), 0);
}

function updateBattleHud() {
  const enemy = activeEnemy || battleDisplayEnemy;
  if (!enemy) return;
  ui.enemyHp.textContent = `${Math.max(0, enemy.hp)} / ${enemy.maxHp}`;
  ui.enemyHealth.style.width = `${Math.max(0, enemy.hp) / enemy.maxHp * 100}%`;
  updateHud();
}

function enemyDamagePlayer(min, max, heavy = false) {
  queueBattleAnimation("enemy", "attack", heavy ? 340 : 260);
  queueBattleAnimation("hero", "hurt", 220);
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
    queueBattleAnimation("enemy", "charge", 300);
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
    ui.battleRestart.hidden = false;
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
  queueBattleAnimation("hero", "attack", 270);
  queueBattleAnimation("enemy", "hurt", 220);
  setMessage(`${label}! ${activeEnemy.name} menerima ${amount} damage.`);
  playSound("hit");
}

function defeatEnemy() {
  const defeated = activeEnemy;
  enemies.splice(enemies.indexOf(defeated), 1);
  activeEnemy = null;
  guarding = false;

  if (defeated.boss) {
    won = true;
    gameOver = true;
    battleDisplayEnemy = defeated;
    setMessage("Raja Hutan tumbang! Kamu menyelamatkan Hutan Pixel. Tamat!");
    ui.goal.textContent = "Petualangan selesai! Kamu adalah legenda hutan.";
    ui.restart.hidden = false;
    ui.battleRestart.hidden = false;
    ui.enemyIntent.textContent = "Raja Hutan telah dikalahkan!";
    ui.enemyIntent.classList.remove("warning");
    playSound("win");
  } else {
    ui.battleScreen.hidden = true;
    document.body.classList.remove("battle-open");
    battleDisplayEnemy = null;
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
  queueBattleAnimation("hero", "block", 300);
  setMessage("Kamu bersiap bertahan. Damage serangan berikutnya berkurang 75%.");
  playSound("block");
}));

ui.heal.addEventListener("click", () => {
  if (potions <= 0 || playerHp >= maxPlayerHp) return;
  resolvePlayerTurn(() => {
    const healed = Math.min(18, maxPlayerHp - playerHp);
    playerHp += healed;
    potions -= 1;
    queueBattleAnimation("hero", "heal", 360);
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
  battleDisplayEnemy = null;
  guarding = false;
  gameOver = false;
  won = false;
  walkMotion = null;
  battleAnimations = [];
  battleAnimationEnd = 0;
  enemies.splice(0, enemies.length,
    { id: "guard-1", name: "Slime Hutan", x: 13, y: 4, hp: 42, maxHp: 42, damage: [5, 9], heavy: [12, 17], boss: false, turn: 0, heavyQueued: false },
    { id: "guard-2", name: "Goblin Penjaga", x: 4, y: 8, hp: 54, maxHp: 54, damage: [6, 10], heavy: [13, 18], boss: false, turn: 0, heavyQueued: false },
    { id: "guard-3", name: "Kelelawar Liar", x: 16, y: 8, hp: 48, maxHp: 48, damage: [5, 11], heavy: [12, 19], boss: false, turn: 0, heavyQueued: false },
    { id: "forest-boss", name: "Raja Hutan", x: 17, y: 11, hp: 115, maxHp: 115, damage: [9, 14], heavy: [18, 24], boss: true, turn: 0, heavyQueued: false },
  );
  items.forEach((item) => { item.collected = false; });
  ui.battleScreen.hidden = true;
  document.body.classList.remove("battle-open");
  ui.restart.hidden = true;
  ui.battleRestart.hidden = true;
  setMessage("Gunakan WASD atau tombol arah untuk mulai menjelajah!");
  updateQuest();
  updateHud();
}

ui.restart.addEventListener("click", restartGame);
ui.battleRestart.addEventListener("click", restartGame);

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
