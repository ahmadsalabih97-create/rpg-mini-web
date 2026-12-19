const TILE = 32;
const MAP_COLS = 20;
const MAP_ROWS = 13;
const MAX_ENERGY = 4;
const START_HP = 50;

const canvas = document.querySelector("#world");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
const terrainCanvas = document.createElement("canvas");
terrainCanvas.width = canvas.width;
terrainCanvas.height = canvas.height;
const terrainCtx = terrainCanvas.getContext("2d");
terrainCtx.imageSmoothingEnabled = false;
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

const zoneDefinitions = {
  forest: {
    name: "Hutan Hijau",
    label: "HUTAN HIJAU",
    unlockLevel: 1,
    theme: {
      wall: "#233b30", wallTop: "#365740", wallDark: "#1a2e27", wallAccent: "#526843",
      path: "#947345", pathLight: "#b28a51", pathDark: "#7b5d3b",
      grassA: "#38764b", grassB: "#347047", grassLight: "#559052", grassDark: "#285c3e",
      treeShadow: "#244f39", tree: "#39764b", treeTop: "#4d8c50", trunk: "#705039", trunkLight: "#8c6744", sparkle: "#d9e889",
    },
    items: [
      { x: 5, y: 2, type: "crystal" },
      { x: 15, y: 2, type: "crystal" },
      { x: 3, y: 9, type: "crystal" },
      { x: 17, y: 2, type: "potion" },
      { x: 7, y: 8, type: "potion" },
    ],
    enemies: [
      { id: "guard-1", name: "Slime Hutan", x: 13, y: 4, hp: 42, damage: [5, 9], heavy: [12, 17], xp: 28, gold: 18 },
      { id: "guard-2", name: "Goblin Penjaga", x: 4, y: 8, hp: 54, damage: [6, 10], heavy: [13, 18], xp: 38, gold: 24 },
      { id: "guard-3", name: "Kelelawar Liar", x: 16, y: 8, hp: 48, damage: [5, 11], heavy: [12, 19], xp: 34, gold: 22 },
      { id: "forest-boss", name: "Raja Hutan", x: 17, y: 11, hp: 115, damage: [9, 14], heavy: [18, 24], xp: 100, gold: 90, boss: true },
    ],
  },
  cave: {
    name: "Gua Kristal",
    label: "GUA KRISTAL",
    unlockLevel: 3,
    theme: {
      wall: "#172d3a", wallTop: "#294d5c", wallDark: "#10232f", wallAccent: "#4c8491",
      path: "#526b72", pathLight: "#75949a", pathDark: "#354b55",
      grassA: "#23545a", grassB: "#1e4a52", grassLight: "#397b7d", grassDark: "#163c47",
      treeShadow: "#183f49", tree: "#28616a", treeTop: "#43838a", trunk: "#594d45", trunkLight: "#806c58", sparkle: "#a9f3f0",
    },
    items: [
      { x: 5, y: 2, type: "potion" },
      { x: 15, y: 2, type: "crystal" },
      { x: 3, y: 9, type: "potion" },
    ],
    enemies: [
      { id: "cave-1", name: "Slime Kristal", x: 13, y: 4, hp: 72, damage: [8, 12], heavy: [16, 22], xp: 52, gold: 40 },
      { id: "cave-2", name: "Kelelawar Gua", x: 4, y: 8, hp: 80, damage: [8, 13], heavy: [17, 24], xp: 58, gold: 46, sprite: "bat" },
      { id: "cave-3", name: "Golem Kristal", x: 16, y: 8, hp: 105, damage: [10, 15], heavy: [20, 27], xp: 75, gold: 60, sprite: "goblin" },
    ],
  },
  ruins: {
    name: "Reruntuhan Kuno",
    label: "RERUNTUHAN KUNO",
    unlockLevel: 5,
    theme: {
      wall: "#34383a", wallTop: "#57594d", wallDark: "#282d30", wallAccent: "#8a835c",
      path: "#766b50", pathLight: "#a18a62", pathDark: "#514b3d",
      grassA: "#526044", grassB: "#46553d", grassLight: "#77805a", grassDark: "#354737",
      treeShadow: "#3d4937", tree: "#596747", treeTop: "#788052", trunk: "#63503c", trunkLight: "#96734d", sparkle: "#e5d38a",
    },
    items: [
      { x: 5, y: 2, type: "potion" },
      { x: 15, y: 2, type: "crystal" },
      { x: 3, y: 9, type: "potion" },
    ],
    enemies: [
      { id: "ruins-1", name: "Penjaga Batu", x: 13, y: 4, hp: 125, damage: [12, 17], heavy: [23, 30], xp: 85, gold: 72, sprite: "goblin" },
      { id: "ruins-2", name: "Arwah Kuno", x: 4, y: 8, hp: 112, damage: [11, 18], heavy: [22, 31], xp: 82, gold: 68, sprite: "bat" },
      { id: "ruins-3", name: "Ksatria Terlupakan", x: 16, y: 8, hp: 150, damage: [14, 19], heavy: [26, 34], xp: 105, gold: 90, sprite: "goblin" },
    ],
  },
};

let currentZoneId = "forest";
let enemies = [];
let items = [];
let collectedItems = {};
let bossDefeated = false;
let respawnTimers = [];

function createEnemies(zoneId) {
  return zoneDefinitions[zoneId].enemies
    .filter((template) => !(template.boss && bossDefeated))
    .map((template) => ({
      ...template,
      zoneId,
      maxHp: template.hp,
      damage: [...template.damage],
      heavy: [...template.heavy],
      boss: Boolean(template.boss),
      turn: 0,
      heavyQueued: false,
    }));
}

function createItems(zoneId) {
  return zoneDefinitions[zoneId].items.map((item, index) => ({
    ...item,
    collected: Boolean(collectedItems[`${zoneId}-${index}`]),
  }));
}

enemies = createEnemies(currentZoneId);
items = createItems(currentZoneId);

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
let experience = 0;
let gold = 0;
const weapons = [
  { id: "wood", name: "Pedang Kayu", attack: 0, price: 0, owned: true, upgrade: 0 },
  { id: "iron", name: "Pedang Besi", attack: 4, price: 70, owned: false, upgrade: 0 },
  { id: "crystal", name: "Pedang Kristal", attack: 9, price: 180, owned: false, upgrade: 0 },
];
let equippedWeaponId = "wood";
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
  experienceText: document.querySelector("#experience-text"),
  experienceBar: document.querySelector("#experience-bar"),
  gold: document.querySelector("#gold-count"),
  weaponSummary: document.querySelector("#weapon-summary"),
  weaponSelect: document.querySelector("#weapon-select"),
  weaponAction: document.querySelector("#weapon-action"),
  upgrade: document.querySelector("#upgrade-button"),
  upgradeCost: document.querySelector("#upgrade-cost"),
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
  map: document.querySelector("#map-screen"),
  mapButton: document.querySelector("#map-button"),
  closeMap: document.querySelector("#close-map"),
};
const joystickBase = document.querySelector(".joystick-base");
const joystickKnob = document.querySelector("#joystick-knob");
let joystickPointerId = null;
let joystickMoveTimer = null;
let joystickDirection = null;

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function setMessage(text) {
  ui.message.textContent = text;
  ui.battleMessage.textContent = text;
}

function getExperienceTarget() {
  return 60 + (level - 1) * 35;
}

function getWeapon(id) {
  return weapons.find((weapon) => weapon.id === id);
}

function getWeaponPower(weapon) {
  return weapon.attack + weapon.upgrade * 2;
}

function updateEquipmentHud() {
  if (!ui.weaponSelect.options.length) {
    weapons.forEach((weapon) => {
      const option = document.createElement("option");
      option.value = weapon.id;
      option.selected = weapon.id === equippedWeaponId;
      ui.weaponSelect.append(option);
    });
  }

  const selectedWeapon = getWeapon(ui.weaponSelect.value) || getWeapon(equippedWeaponId);
  weapons.forEach((weapon) => {
    const option = [...ui.weaponSelect.options].find((entry) => entry.value === weapon.id);
    if (option) {
      option.textContent = weapon.owned
        ? `${weapon.name} · ATK +${getWeaponPower(weapon)}${weapon.id === equippedWeaponId ? " · Dipakai" : ""}`
        : `${weapon.name} · ${weapon.price} emas`;
    }
  });

  const equipped = getWeapon(equippedWeaponId);
  const attackBonus = getWeaponPower(equipped);
  ui.attack.querySelector("small").textContent = `${9 + attackBonus}-${14 + attackBonus} dmg · +1 energi`;
  ui.special.querySelector("small").textContent = `${24 + attackBonus}-${32 + attackBonus} dmg · 3 energi`;
  ui.weaponSummary.textContent = `${equipped.name} · ATK +${getWeaponPower(equipped)} · Upgrade +${equipped.upgrade}`;
  if (selectedWeapon) {
    ui.weaponAction.textContent = selectedWeapon.owned
      ? selectedWeapon.id === equippedWeaponId ? "Sedang Dipakai" : "Pakai Senjata"
      : `Beli · ${selectedWeapon.price} emas`;
    ui.weaponAction.disabled = !selectedWeapon.owned && gold < selectedWeapon.price;
  }

  const targetWeapon = selectedWeapon || equipped;
  const targetCost = 45 + targetWeapon.upgrade * 35;
  ui.upgrade.textContent = targetWeapon.upgrade >= 5 ? "Upgrade Maksimal" : `Upgrade Senjata · ${targetCost} emas`;
  ui.upgrade.disabled = targetWeapon.upgrade >= 5 || !targetWeapon.owned || gold < targetCost;
  ui.upgradeCost.textContent = `Setiap upgrade menambah +2 ATK (maks. +5). Emas: ${gold}`;
  ui.gold.textContent = gold;
  ui.experienceText.textContent = `${experience} / ${getExperienceTarget()} XP`;
  ui.experienceBar.style.width = `${experience / getExperienceTarget() * 100}%`;
}

function updateMapAreas() {
  document.querySelectorAll(".area-card").forEach((button) => {
    const zone = zoneDefinitions[button.dataset.zone];
    const locked = level < zone.unlockLevel;
    button.disabled = locked;
    button.classList.toggle("current", button.dataset.zone === currentZoneId);
    const status = button.querySelector("small");
    status.textContent = locked
      ? `Terbuka di level ${zone.unlockLevel}`
      : button.dataset.zone === currentZoneId ? "Sedang dijelajahi" : "Klik untuk berangkat";
  });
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
  updateEquipmentHud();
  updateMapAreas();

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
  ui.mapButton.disabled = Boolean(activeEnemy || gameOver);
}

function drawTile(target, x, y, tile, theme) {
  const px = x * TILE;
  const py = y * TILE;
  const variant = (x * 17 + y * 31) % 4;

  if (tile === "#") {
    target.fillStyle = theme.wall;
    target.fillRect(px, py, TILE, TILE);
    target.fillStyle = theme.wallTop;
    target.fillRect(px + 2, py + 2, 28, 8);
    target.fillStyle = theme.wallDark;
    target.fillRect(px + 2, py + 12, 28, 18);
    target.fillStyle = theme.wallAccent;
    target.fillRect(px + 4, py + 10, 4, 3);
    target.fillRect(px + 23, py + 8, 5, 4);
    return;
  }

  if (tile === "=") {
    target.fillStyle = theme.path;
    target.fillRect(px, py, TILE, TILE);
    target.fillStyle = theme.pathLight;
    target.fillRect(px + 4 + variant, py + 7, 5, 3);
    target.fillRect(px + 20 - variant, py + 23, 6, 3);
    target.fillStyle = theme.pathDark;
    target.fillRect(px + 14, py + 3 + variant, 3, 3);
    return;
  }

  target.fillStyle = variant % 2 ? theme.grassA : theme.grassB;
  target.fillRect(px, py, TILE, TILE);
  target.fillStyle = theme.grassLight;
  target.fillRect(px + (variant * 5 + 3) % 25, py + (variant * 7 + 4) % 25, 3, 3);
  target.fillStyle = theme.grassDark;
  target.fillRect(px + (variant * 3 + 16) % 27, py + (variant * 9 + 12) % 27, 2, 4);

  if (blockedTiles.has(`${x},${y}`)) {
    target.fillStyle = theme.treeShadow;
    target.fillRect(px + 3, py + 7, 26, 19);
    target.fillRect(px + 7, py + 3, 18, 26);
    target.fillStyle = theme.tree;
    target.fillRect(px + 7, py + 6, 18, 17);
    target.fillStyle = theme.treeTop;
    target.fillRect(px + 11, py + 4, 10, 4);
    target.fillStyle = theme.trunk;
    target.fillRect(px + 13, py + 24, 7, 8);
    target.fillStyle = theme.trunkLight;
    target.fillRect(px + 14, py + 25, 4, 5);
  }

  if ((x + y) % 13 === 0) {
    target.fillStyle = theme.sparkle;
    target.fillRect(px + 22, py + 7, 2, 2);
    target.fillRect(px + 21, py + 8, 4, 1);
  }
}

function drawTerrain() {
  const theme = zoneDefinitions[currentZoneId].theme;
  terrainCtx.clearRect(0, 0, terrainCanvas.width, terrainCanvas.height);
  for (let y = 0; y < MAP_ROWS; y += 1) {
    for (let x = 0; x < MAP_COLS; x += 1) {
      drawTile(terrainCtx, x, y, world[y][x], theme);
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
  if (enemy.sprite === "goblin" || enemy.id === "guard-2") return goblinSprite;
  if (enemy.sprite === "bat" || enemy.id === "guard-3") return batSprite;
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
  if (!ui.map.hidden) {
    window.requestAnimationFrame(render);
    return;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(terrainCanvas, 0, 0);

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
    const itemIndex = items.indexOf(item);
    collectedItems[`${currentZoneId}-${itemIndex}`] = true;
    crystals = Math.min(3, crystals + 1);
    setMessage(`Kristal hutan didapat! (${crystals}/3).`);
    playSound("crystal");
  } else {
    collectedItems[`${currentZoneId}-${items.indexOf(item)}`] = true;
    potions = Math.min(3, potions + 1);
    setMessage(`Ramuan ditemukan! Stok sekarang ${potions}.`);
    playSound("heal");
  }
  updateHud();
  updateQuest();
}

function movePlayer(direction) {
  if (activeEnemy || gameOver || !ui.map.hidden) return;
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

function switchZone(zoneId) {
  const zone = zoneDefinitions[zoneId];
  if (!zone || level < zone.unlockLevel || activeEnemy || gameOver) return;

  respawnTimers.forEach((timer) => window.clearTimeout(timer));
  respawnTimers = [];
  currentZoneId = zoneId;
  enemies = createEnemies(zoneId);
  items = createItems(zoneId);
  drawTerrain();
  player.x = 2;
  player.y = 2;
  player.facing = "down";
  walkMotion = null;
  document.querySelector(".map-label").firstChild.textContent = `${zone.label} `;
  ui.map.hidden = true;
  setMessage(`Kamu tiba di ${zone.name}. Jelajahi area dan buru monster untuk mendapatkan XP serta emas.`);
  updateHud();
}

function showMap() {
  if (activeEnemy || gameOver) return;
  resetJoystick();
  updateMapAreas();
  ui.map.hidden = false;
  document.querySelector('[data-zone="' + currentZoneId + '"]').focus();
}

function startBattle(enemy) {
  resetJoystick();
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

function gainExperience(amount) {
  experience += amount;
  let levelsGained = 0;
  while (experience >= getExperienceTarget()) {
    experience -= getExperienceTarget();
    level += 1;
    maxPlayerHp += 8;
    playerHp = Math.min(maxPlayerHp, playerHp + 8);
    levelsGained += 1;
  }
  return levelsGained;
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
  const totalDamage = amount + getWeaponPower(getWeapon(equippedWeaponId));
  activeEnemy.hp = Math.max(0, activeEnemy.hp - totalDamage);
  queueBattleAnimation("hero", "attack", 270);
  queueBattleAnimation("enemy", "hurt", 220);
  setMessage(`${label}! ${activeEnemy.name} menerima ${totalDamage} damage.`);
  playSound("hit");
}

function defeatEnemy() {
  const defeated = activeEnemy;
  enemies.splice(enemies.indexOf(defeated), 1);
  activeEnemy = null;
  guarding = false;

  if (defeated.boss) {
    bossDefeated = true;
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
    gold += defeated.gold;
    gainExperience(defeated.xp);
  } else {
    ui.battleScreen.hidden = true;
    document.body.classList.remove("battle-open");
    battleDisplayEnemy = null;
    guardsDefeated += 1;
    gold += defeated.gold;
    const levelsGained = gainExperience(defeated.xp);
    const levelMessage = levelsGained ? ` Naik ${levelsGained} level!` : "";
    const potionDrop = Math.random() < 0.2 && potions < 3;
    if (potionDrop) potions += 1;
    setMessage(`${defeated.name} dikalahkan! +${defeated.xp} XP, +${defeated.gold} emas.${levelMessage}${potionDrop ? " Ramuan ditemukan!" : ""}`);
    const timer = window.setTimeout(() => {
      if (currentZoneId !== defeated.zoneId || gameOver) return;
      enemies.push({
        ...defeated,
        hp: defeated.maxHp,
        turn: 0,
        heavyQueued: false,
      });
      setMessage(`${defeated.name} muncul kembali. Siap untuk berburu lagi!`);
    }, 15000);
    respawnTimers.push(timer);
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

ui.weaponSelect.addEventListener("change", updateHud);

ui.weaponAction.addEventListener("click", () => {
  const weapon = getWeapon(ui.weaponSelect.value);
  if (!weapon) return;
  if (!weapon.owned) {
    if (gold < weapon.price) return;
    gold -= weapon.price;
    weapon.owned = true;
    equippedWeaponId = weapon.id;
    setMessage(`${weapon.name} dibeli dan langsung dipakai!`);
  } else {
    equippedWeaponId = weapon.id;
    setMessage(`${weapon.name} sekarang dipakai. Seranganmu makin kuat!`);
  }
  updateHud();
});

ui.upgrade.addEventListener("click", () => {
  const weapon = getWeapon(ui.weaponSelect.value);
  if (!weapon || !weapon.owned || weapon.upgrade >= 5) return;
  const cost = 45 + weapon.upgrade * 35;
  if (gold < cost) return;
  gold -= cost;
  weapon.upgrade += 1;
  setMessage(`${weapon.name} berhasil di-upgrade ke +${weapon.upgrade}! ATK bertambah 2.`);
  updateHud();
});

ui.mapButton.addEventListener("click", showMap);
ui.closeMap.addEventListener("click", () => {
  ui.map.hidden = true;
  ui.mapButton.focus();
});
document.querySelectorAll(".area-card").forEach((button) => {
  button.addEventListener("click", () => switchZone(button.dataset.zone));
});

function restartGame() {
  resetJoystick();
  respawnTimers.forEach((timer) => window.clearTimeout(timer));
  respawnTimers = [];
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
  experience = 0;
  gold = 0;
  weapons.forEach((weapon) => {
    weapon.owned = weapon.id === "wood";
    weapon.upgrade = 0;
  });
  equippedWeaponId = "wood";
  ui.weaponSelect.value = "wood";
  collectedItems = {};
  bossDefeated = false;
  currentZoneId = "forest";
  activeEnemy = null;
  battleDisplayEnemy = null;
  guarding = false;
  gameOver = false;
  won = false;
  walkMotion = null;
  battleAnimations = [];
  battleAnimationEnd = 0;
  enemies = createEnemies(currentZoneId);
  items = createItems(currentZoneId);
  drawTerrain();
  document.querySelector(".map-label").firstChild.textContent = "HUTAN HIJAU ";
  ui.battleScreen.hidden = true;
  ui.map.hidden = true;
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
  if (event.key === "Escape" && !ui.map.hidden) {
    ui.map.hidden = true;
    ui.mapButton.focus();
    return;
  }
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

function updateJoystick(event) {
  const bounds = joystickBase.getBoundingClientRect();
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  let offsetX = event.clientX - centerX;
  let offsetY = event.clientY - centerY;
  const maxOffset = bounds.width * 0.29;
  const distance = Math.hypot(offsetX, offsetY);

  if (distance > maxOffset) {
    offsetX = offsetX / distance * maxOffset;
    offsetY = offsetY / distance * maxOffset;
  }
  joystickKnob.style.setProperty("--stick-x", `${offsetX}px`);
  joystickKnob.style.setProperty("--stick-y", `${offsetY}px`);

  if (distance < 14) return null;
  return Math.abs(offsetX) > Math.abs(offsetY)
    ? offsetX < 0 ? "left" : "right"
    : offsetY < 0 ? "up" : "down";
}

function resetJoystick() {
  if (joystickMoveTimer !== null) {
    window.clearInterval(joystickMoveTimer);
    joystickMoveTimer = null;
  }
  joystickPointerId = null;
  joystickDirection = null;
  joystickKnob.style.setProperty("--stick-x", "0px");
  joystickKnob.style.setProperty("--stick-y", "0px");
}

joystickBase.addEventListener("pointerdown", (event) => {
  if (joystickPointerId !== null || activeEnemy || gameOver || !ui.map.hidden) return;
  event.preventDefault();
  joystickPointerId = event.pointerId;
  joystickBase.setPointerCapture(event.pointerId);
  joystickDirection = updateJoystick(event);
  if (joystickDirection) movePlayer(joystickDirection);
  joystickMoveTimer = window.setInterval(() => {
    if (joystickDirection) movePlayer(joystickDirection);
  }, 150);
});

joystickBase.addEventListener("pointermove", (event) => {
  if (event.pointerId !== joystickPointerId) return;
  const direction = updateJoystick(event);
  if (direction && direction !== joystickDirection) movePlayer(direction);
  joystickDirection = direction;
});

joystickBase.addEventListener("pointerup", resetJoystick);
joystickBase.addEventListener("pointercancel", resetJoystick);
joystickBase.addEventListener("lostpointercapture", resetJoystick);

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

let lastClockPhase = -1;

function updateClock(time) {
  const phase = Math.floor(time / 18000) % 3;
  if (phase === lastClockPhase) return;
  lastClockPhase = phase;
  document.querySelector("#map-clock").textContent = ["DAY 1", "DUSK", "NIGHT"][phase];
}

function animationLoop(time) {
  updateClock(time);
  render(time);
}

updateHud();
updateQuest();
drawTerrain();
window.requestAnimationFrame(animationLoop);
