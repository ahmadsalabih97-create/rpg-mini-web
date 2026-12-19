const WORD_PAIRS = [
  { category: "Makanan", civilian: "Nasi goreng", undercover: "Mi goreng" },
  { category: "Makanan", civilian: "Bakso", undercover: "Soto" },
  { category: "Makanan", civilian: "Rendang", undercover: "Gulai" },
  { category: "Makanan", civilian: "Sate ayam", undercover: "Ayam bakar" },
  { category: "Makanan", civilian: "Pempek", undercover: "Siomay" },
  { category: "Makanan", civilian: "Rawon", undercover: "Semur" },
  { category: "Makanan", civilian: "Bubur ayam", undercover: "Nasi uduk" },
  { category: "Makanan", civilian: "Martabak manis", undercover: "Pancake" },
  { category: "Makanan", civilian: "Gado-gado", undercover: "Pecel" },
  { category: "Makanan", civilian: "Sambal", undercover: "Saus tomat" },
  { category: "Makanan", civilian: "Kerupuk", undercover: "Emping" },
  { category: "Makanan", civilian: "Donat", undercover: "Roti sobek" },
  { category: "Minuman", civilian: "Kopi", undercover: "Teh" },
  { category: "Minuman", civilian: "Es teh", undercover: "Es jeruk" },
  { category: "Minuman", civilian: "Jus mangga", undercover: "Jus alpukat" },
  { category: "Minuman", civilian: "Susu", undercover: "Yoghurt" },
  { category: "Minuman", civilian: "Es teler", undercover: "Es campur" },
  { category: "Minuman", civilian: "Air kelapa", undercover: "Air mineral" },
  { category: "Minuman", civilian: "Kopi susu", undercover: "Cokelat panas" },
  { category: "Minuman", civilian: "Soda", undercover: "Sari buah" },
  { category: "Minuman", civilian: "Jamu", undercover: "Teh herbal" },
  { category: "Minuman", civilian: "Milkshake", undercover: "Smoothie" },
  { category: "Hewan", civilian: "Kucing", undercover: "Anjing" },
  { category: "Hewan", civilian: "Harimau", undercover: "Singa" },
  { category: "Hewan", civilian: "Buaya", undercover: "Komodo" },
  { category: "Hewan", civilian: "Lumba-lumba", undercover: "Paus" },
  { category: "Hewan", civilian: "Lebah", undercover: "Tawon" },
  { category: "Hewan", civilian: "Elang", undercover: "Burung hantu" },
  { category: "Hewan", civilian: "Kambing", undercover: "Domba" },
  { category: "Hewan", civilian: "Kelinci", undercover: "Tupai" },
  { category: "Hewan", civilian: "Kuda", undercover: "Keledai" },
  { category: "Hewan", civilian: "Penyu", undercover: "Kura-kura" },
  { category: "Hewan", civilian: "Katak", undercover: "Salamander" },
  { category: "Hewan", civilian: "Merpati", undercover: "Gagak" },
  { category: "Alam", civilian: "Gunung", undercover: "Bukit" },
  { category: "Alam", civilian: "Sungai", undercover: "Danau" },
  { category: "Alam", civilian: "Pantai", undercover: "Pulau" },
  { category: "Alam", civilian: "Hutan", undercover: "Savana" },
  { category: "Alam", civilian: "Gua", undercover: "Terowongan" },
  { category: "Alam", civilian: "Gurun", undercover: "Padang rumput" },
  { category: "Alam", civilian: "Air terjun", undercover: "Mata air" },
  { category: "Alam", civilian: "Petir", undercover: "Guntur" },
  { category: "Alam", civilian: "Pelangi", undercover: "Aurora" },
  { category: "Alam", civilian: "Salju", undercover: "Hujan es" },
  { category: "Benda", civilian: "Pensil", undercover: "Pulpen" },
  { category: "Benda", civilian: "Buku", undercover: "Majalah" },
  { category: "Benda", civilian: "Meja", undercover: "Kursi" },
  { category: "Benda", civilian: "Sendok", undercover: "Garpu" },
  { category: "Benda", civilian: "Sepatu", undercover: "Sandal" },
  { category: "Benda", civilian: "Topi", undercover: "Helm" },
  { category: "Benda", civilian: "Koper", undercover: "Tas ransel" },
  { category: "Benda", civilian: "Payung", undercover: "Jas hujan" },
  { category: "Benda", civilian: "Jam tangan", undercover: "Jam dinding" },
  { category: "Benda", civilian: "Kacamata", undercover: "Teropong" },
  { category: "Benda", civilian: "Dompet", undercover: "Tempat pensil" },
  { category: "Benda", civilian: "Kunci", undercover: "Gembok" },
  { category: "Teknologi", civilian: "Laptop", undercover: "Komputer" },
  { category: "Teknologi", civilian: "Ponsel", undercover: "Tablet" },
  { category: "Teknologi", civilian: "Headphone", undercover: "Earphone" },
  { category: "Teknologi", civilian: "Keyboard", undercover: "Mouse" },
  { category: "Teknologi", civilian: "Wi-Fi", undercover: "Bluetooth" },
  { category: "Teknologi", civilian: "Televisi", undercover: "Proyektor" },
  { category: "Teknologi", civilian: "Charger", undercover: "Power bank" },
  { category: "Teknologi", civilian: "Printer", undercover: "Scanner" },
  { category: "Teknologi", civilian: "Kamera", undercover: "Webcam" },
  { category: "Teknologi", civilian: "Konsol game", undercover: "PC gaming" },
  { category: "Tempat", civilian: "Sekolah", undercover: "Kampus" },
  { category: "Tempat", civilian: "Rumah", undercover: "Kos" },
  { category: "Tempat", civilian: "Pasar", undercover: "Mal" },
  { category: "Tempat", civilian: "Bioskop", undercover: "Teater" },
  { category: "Tempat", civilian: "Rumah sakit", undercover: "Klinik" },
  { category: "Tempat", civilian: "Stasiun", undercover: "Terminal" },
  { category: "Tempat", civilian: "Bandara", undercover: "Pelabuhan" },
  { category: "Tempat", civilian: "Perpustakaan", undercover: "Toko buku" },
  { category: "Tempat", civilian: "Museum", undercover: "Galeri seni" },
  { category: "Tempat", civilian: "Restoran", undercover: "Kafe" },
  { category: "Profesi", civilian: "Dokter", undercover: "Perawat" },
  { category: "Profesi", civilian: "Guru", undercover: "Dosen" },
  { category: "Profesi", civilian: "Polisi", undercover: "Satpam" },
  { category: "Profesi", civilian: "Pilot", undercover: "Pramugari" },
  { category: "Profesi", civilian: "Koki", undercover: "Barista" },
  { category: "Profesi", civilian: "Petani", undercover: "Pekebun" },
  { category: "Profesi", civilian: "Penyanyi", undercover: "Pemusik" },
  { category: "Profesi", civilian: "Wartawan", undercover: "Penulis" },
  { category: "Profesi", civilian: "Arsitek", undercover: "Desainer" },
  { category: "Profesi", civilian: "Pemadam kebakaran", undercover: "Tim SAR" },
  { category: "Olahraga", civilian: "Sepak bola", undercover: "Futsal" },
  { category: "Olahraga", civilian: "Bulu tangkis", undercover: "Tenis" },
  { category: "Olahraga", civilian: "Bola basket", undercover: "Bola voli" },
  { category: "Olahraga", civilian: "Lari", undercover: "Jalan cepat" },
  { category: "Olahraga", civilian: "Renang", undercover: "Menyelam" },
  { category: "Olahraga", civilian: "Tinju", undercover: "Karate" },
  { category: "Olahraga", civilian: "Skateboard", undercover: "Sepatu roda" },
  { category: "Olahraga", civilian: "Yoga", undercover: "Pilates" },
  { category: "Olahraga", civilian: "Bersepeda", undercover: "Bersepeda gunung" },
  { category: "Olahraga", civilian: "Panahan", undercover: "Menembak" },
  { category: "Rumah", civilian: "Kompor", undercover: "Oven" },
  { category: "Rumah", civilian: "Kulkas", undercover: "Freezer" },
  { category: "Rumah", civilian: "Mesin cuci", undercover: "Mesin pengering" },
  { category: "Rumah", civilian: "Sapu", undercover: "Pel" },
  { category: "Rumah", civilian: "Bantal", undercover: "Guling" },
  { category: "Rumah", civilian: "Kasur", undercover: "Sofa" },
  { category: "Rumah", civilian: "Kipas angin", undercover: "AC" },
  { category: "Rumah", civilian: "Panci", undercover: "Wajan" },
  { category: "Rumah", civilian: "Gelas", undercover: "Cangkir" },
  { category: "Rumah", civilian: "Sabun", undercover: "Sampo" },
  { category: "Transportasi", civilian: "Bus", undercover: "Angkot" },
  { category: "Transportasi", civilian: "Kereta", undercover: "MRT" },
  { category: "Transportasi", civilian: "Kapal", undercover: "Feri" },
  { category: "Transportasi", civilian: "Mobil", undercover: "Taksi" },
  { category: "Transportasi", civilian: "Sepeda", undercover: "Skuter" },
  { category: "Transportasi", civilian: "Helikopter", undercover: "Pesawat" },
  { category: "Transportasi", civilian: "Becak", undercover: "Delman" },
  { category: "Transportasi", civilian: "Truk", undercover: "Pikap" },
  { category: "Transportasi", civilian: "Kapal selam", undercover: "Kapal pesiar" },
  { category: "Transportasi", civilian: "Mobil balap", undercover: "Go-kart" },
];

const screens = ["setup-screen", "role-screen", "elimination-screen", "result-screen", "end-screen"]
  .map((id) => document.querySelector(`#${id}`));
const ui = {
  playerCount: document.querySelector("#player-count"),
  undercoverCount: document.querySelector("#undercover-count"),
  playerNames: document.querySelector("#player-names"),
  mrWhiteToggle: document.querySelector("#include-mr-white"),
  setupError: document.querySelector("#setup-error"),
  pairCount: document.querySelector("#pair-count"),
  start: document.querySelector("#start-button"),
  soundToggle: document.querySelector("#sound-toggle"),
  roleProgress: document.querySelector("#role-progress"),
  rolePlayer: document.querySelector("#role-player"),
  revealWord: document.querySelector("#reveal-word-button"),
  secretCard: document.querySelector("#secret-card"),
  roleBadge: document.querySelector("#role-badge"),
  secretWord: document.querySelector("#secret-word"),
  secretNote: document.querySelector("#secret-note"),
  hideWord: document.querySelector("#hide-word-button"),
  roundEliminationTag: document.querySelector("#round-elimination-tag"),
  eliminationList: document.querySelector("#elimination-list"),
  resultTitle: document.querySelector("#result-title"),
  resultSummary: document.querySelector("#result-summary"),
  eliminationCard: document.querySelector("#elimination-card"),
  eliminatedPlayer: document.querySelector("#eliminated-player"),
  eliminatedRole: document.querySelector("#eliminated-role"),
  nextRound: document.querySelector("#next-round-button"),
  guessPanel: document.querySelector("#mr-white-guess"),
  guessInput: document.querySelector("#guess-input"),
  guessButton: document.querySelector("#guess-button"),
  guessFeedback: document.querySelector("#guess-feedback"),
  winnerIcon: document.querySelector("#winner-icon"),
  winnerTitle: document.querySelector("#winner-title"),
  winnerSummary: document.querySelector("#winner-summary"),
  finalCivilianWord: document.querySelector("#final-civilian-word"),
  finalUndercoverWord: document.querySelector("#final-undercover-word"),
  finalPlayers: document.querySelector("#final-players"),
  playAgain: document.querySelector("#play-again-button"),
};

const game = {
  players: [],
  pair: null,
  round: 1,
  roleIndex: 0,
};

let soundContext;
let soundEnabled = true;

const soundPatterns = {
  elimination: [
    [170, 0.14, "triangle", 0, 0.14],
    [82, 0.26, "sawtooth", 0.08, 0.11],
  ],
  civilianWin: [
    [523, 0.18, "triangle", 0, 0.12],
    [659, 0.18, "triangle", 0.15, 0.12],
    [784, 0.34, "triangle", 0.3, 0.14],
  ],
  undercoverWin: [
    [392, 0.2, "square", 0, 0.1],
    [330, 0.2, "square", 0.17, 0.1],
    [262, 0.38, "sawtooth", 0.34, 0.12],
  ],
  mrWhiteWin: [
    [440, 0.16, "sine", 0, 0.11],
    [660, 0.16, "sine", 0.14, 0.11],
    [880, 0.32, "sine", 0.28, 0.13],
  ],
  soundOn: [
    [660, 0.12, "triangle", 0, 0.1],
    [880, 0.22, "triangle", 0.12, 0.12],
  ],
};

ui.pairCount.textContent = WORD_PAIRS.length;

function showScreen(screenId) {
  screens.forEach((screen) => { screen.hidden = screen.id !== screenId; });
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function getPlayerNames(count) {
  const names = ui.playerNames.value.split(",").map((name) => name.trim()).filter(Boolean);
  const usedNames = new Set();
  return Array.from({ length: count }, (_, index) => {
    const baseName = names[index] || `Pemain ${index + 1}`;
    let name = baseName;
    let suffix = 2;
    while (usedNames.has(name.toLocaleLowerCase())) {
      name = `${baseName} ${suffix}`;
      suffix += 1;
    }
    usedNames.add(name.toLocaleLowerCase());
    return name;
  });
}

function startGame() {
  const playerCount = Number(ui.playerCount.value);
  const undercoverCount = Number(ui.undercoverCount.value);
  const mrWhiteCount = ui.mrWhiteToggle.checked ? 1 : 0;
  if (!Number.isInteger(playerCount) || playerCount < 3 || playerCount > 12) {
    ui.setupError.textContent = "Masukkan jumlah pemain antara 3 sampai 12.";
    ui.setupError.hidden = false;
    return;
  }
  if (undercoverCount < 1 || undercoverCount + mrWhiteCount >= playerCount) {
    ui.setupError.textContent = "Jumlah penyusup terlalu banyak. Sisakan setidaknya satu warga.";
    ui.setupError.hidden = false;
    return;
  }

  const pair = WORD_PAIRS[Math.floor(Math.random() * WORD_PAIRS.length)];
  const roles = shuffle([
    ...Array(undercoverCount).fill("undercover"),
    ...Array(mrWhiteCount).fill("mr-white"),
    ...Array(playerCount - undercoverCount - mrWhiteCount).fill("civilian"),
  ]);
  game.players = getPlayerNames(playerCount).map((name, index) => ({
    id: `player-${index}`,
    name,
    role: roles[index],
    alive: true,
    seenRole: false,
  }));
  game.pair = pair;
  game.round = 1;
  game.roleIndex = 0;
  ui.setupError.hidden = true;
  if (soundEnabled) resumeAudio();
  showScreen("role-screen");
  renderRolePass();
}

function renderRolePass() {
  const player = game.players[game.roleIndex];
  ui.roleProgress.textContent = `KATA RAHASIA · ${game.roleIndex + 1}/${game.players.length}`;
  ui.rolePlayer.textContent = player.name;
  ui.secretCard.hidden = true;
  ui.revealWord.hidden = false;
  ui.revealWord.focus();
}

function revealRole() {
  const player = game.players[game.roleIndex];
  ui.secretCard.hidden = false;
  ui.revealWord.hidden = true;
  ui.roleBadge.className = "role-badge";
  if (player.role === "civilian") {
    ui.roleBadge.textContent = "WARGA";
    ui.secretWord.textContent = game.pair.civilian;
    ui.secretNote.textContent = "Kata warga. Cari siapa yang mendapat kata berbeda.";
  } else if (player.role === "undercover") {
    ui.roleBadge.classList.add("undercover");
    ui.roleBadge.textContent = "UNDERCOVER";
    ui.secretWord.textContent = game.pair.undercover;
    ui.secretNote.textContent = "Ingat kata ini. Diskusikan dan samarkan peranmu.";
  } else {
    ui.roleBadge.classList.add("mr-white");
    ui.roleBadge.textContent = "MR. WHITE";
    ui.secretWord.textContent = "Kamu tidak mendapat kata";
    ui.secretNote.textContent = "Diskusikan seperti pemain lain. Jika tersingkir, tebak kata warga.";
  }
  ui.hideWord.focus();
}

function hideRoleAndContinue() {
  game.players[game.roleIndex].seenRole = true;
  game.roleIndex += 1;
  if (game.roleIndex === game.players.length) {
    startElimination();
  } else {
    renderRolePass();
  }
}

function getAlivePlayers() {
  return game.players.filter((player) => player.alive);
}

function startElimination() {
  const alivePlayers = getAlivePlayers();
  if (alivePlayers.length < 2) {
    const survivor = alivePlayers[0];
    finishGame(survivor ? survivor.role : "civilian");
    return;
  }
  ui.roundEliminationTag.textContent = `SESI ELIMINASI ${game.round}`;
  ui.eliminationList.replaceChildren();
  alivePlayers.forEach((player) => {
    const button = document.createElement("button");
    button.className = "elimination-button";
    button.type = "button";
    button.textContent = `Pilih ${player.name}`;
    button.setAttribute("aria-label", `Eliminasi ${player.name}`);
    button.addEventListener("click", () => eliminatePlayer(player.id));
    ui.eliminationList.append(button);
  });
  showScreen("elimination-screen");
}

function eliminatePlayer(playerId) {
  const eliminated = game.players.find((player) => player.id === playerId);
  if (!eliminated || !eliminated.alive) return;
  eliminated.alive = false;
  playSound("elimination");
  ui.eliminatedPlayer.textContent = eliminated.name;
  ui.resultTitle.textContent = "Pemain tersingkir";
  ui.resultSummary.textContent = `${eliminated.name} dipilih dalam voting langsung.`;
  ui.guessPanel.hidden = true;
  ui.nextRound.hidden = false;
  ui.eliminationCard.hidden = false;
  if (eliminated.role === "mr-white") {
    ui.eliminatedRole.textContent = "Perannya belum dibuka. Mr. White masih punya satu kesempatan!";
    ui.guessInput.value = "";
    ui.guessFeedback.textContent = "";
    ui.guessInput.disabled = false;
    ui.guessButton.disabled = false;
    ui.guessPanel.hidden = false;
    ui.nextRound.hidden = true;
    showScreen("result-screen");
    ui.guessInput.focus();
    return;
  }

  ui.eliminatedRole.textContent = `Peran: ${getRoleName(eliminated.role)}.`;
  showScreen("result-screen");
  const winner = getWinner();
  if (winner) finishGame(winner);
}

function getRoleName(role) {
  if (role === "undercover") return "Undercover";
  if (role === "mr-white") return "Mr. White";
  return "Warga";
}

function normalizeWord(word) {
  return word.trim().toLocaleLowerCase("id-ID").replace(/\s+/g, " ");
}

function submitMrWhiteGuess() {
  const guess = normalizeWord(ui.guessInput.value);
  if (!guess) {
    ui.guessFeedback.textContent = "Isi tebakanmu dulu.";
    return;
  }
  if (guess === normalizeWord(game.pair.civilian)) {
    finishGame("mr-white");
    return;
  }
  ui.guessFeedback.textContent = "Tebakan salah! Kata warga akhirnya terungkap.";
  ui.guessInput.disabled = true;
  ui.guessButton.disabled = true;
  ui.eliminatedRole.textContent = `Peran: Mr. White. Kata warga: ${game.pair.civilian}.`;
  const winner = getWinner();
  if (winner) {
    finishGame(winner);
    return;
  }
  ui.nextRound.hidden = false;
  ui.nextRound.focus();
}

function getWinner() {
  const alive = getAlivePlayers();
  const undercover = alive.filter((player) => player.role === "undercover").length;
  const mrWhite = alive.filter((player) => player.role === "mr-white").length;
  const civilians = alive.filter((player) => player.role === "civilian").length;
  if (undercover === 0 && mrWhite === 0) return "civilian";
  if (undercover > 0 && undercover >= civilians + mrWhite) return "undercover";
  return null;
}

function finishGame(winner) {
  const titles = {
    civilian: ["🏆", "Warga Menang!", "Semua Undercover dan Mr. White berhasil ditemukan."],
    undercover: ["🕵️", "Undercover Menang!", "Para Undercover berhasil menyamai jumlah warga yang tersisa."],
    "mr-white": ["🎭", "Mr. White Menang!", "Mr. White berhasil mencuri kemenangan."],
  };
  const [icon, title, summary] = titles[winner];
  ui.winnerIcon.textContent = icon;
  ui.winnerTitle.textContent = title;
  ui.winnerSummary.textContent = `${summary} Kategori kata: ${game.pair.category}.`;
  ui.finalCivilianWord.textContent = game.pair.civilian;
  ui.finalUndercoverWord.textContent = game.pair.undercover;
  ui.finalPlayers.replaceChildren();
  game.players.forEach((player) => {
    const chip = document.createElement("span");
    chip.className = "player-chip";
    const name = document.createElement("strong");
    name.textContent = player.name;
    chip.append(name, ` · ${getRoleName(player.role)}${player.alive ? "" : " · tersingkir"}`);
    ui.finalPlayers.append(chip);
  });
  showScreen("end-screen");
  playSound({
    civilian: "civilianWin",
    undercover: "undercoverWin",
    "mr-white": "mrWhiteWin",
  }[winner]);
}

function getAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    ui.soundToggle.disabled = true;
    ui.soundToggle.textContent = "🔇 Audio tidak didukung";
    return null;
  }
  if (!soundContext) soundContext = new AudioContextClass();
  return soundContext;
}

async function resumeAudio() {
  const context = getAudioContext();
  if (!context || context.state !== "suspended") return;
  try {
    await context.resume();
  } catch (error) {
    console.error("Browser gagal mengaktifkan audio game.", error);
  }
}

async function playSound(patternName) {
  if (!soundEnabled) return;
  const context = getAudioContext();
  if (!context) return;
  if (context.state === "suspended") {
    try {
      await context.resume();
    } catch (error) {
      console.error("Browser gagal memutar efek suara.", error);
      return;
    }
  }
  if (context.state !== "running") {
    console.error(`Audio game tidak berjalan (status: ${context.state}).`);
    return;
  }

  const startTime = context.currentTime + 0.04;
  soundPatterns[patternName].forEach(([frequency, duration, wave, delay, volume]) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const noteStart = startTime + delay;
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, noteStart);
    gain.gain.setValueAtTime(0.0001, noteStart);
    gain.gain.linearRampToValueAtTime(volume, noteStart + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(noteStart);
    oscillator.stop(noteStart + duration);
  });
}

ui.soundToggle.addEventListener("click", async () => {
  soundEnabled = !soundEnabled;
  ui.soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  ui.soundToggle.textContent = soundEnabled ? "🔊 Efek Suara: ON" : "🔇 Efek Suara: OFF";
  if (soundEnabled) {
    await playSound("soundOn");
  } else if (soundContext && soundContext.state === "running") {
    try {
      await soundContext.suspend();
    } catch (error) {
      console.error("Browser gagal mematikan audio game.", error);
    }
  }
});

function nextRound() {
  game.round += 1;
  startElimination();
}

ui.start.addEventListener("click", startGame);
ui.revealWord.addEventListener("click", revealRole);
ui.hideWord.addEventListener("click", hideRoleAndContinue);
ui.nextRound.addEventListener("click", nextRound);
ui.guessButton.addEventListener("click", submitMrWhiteGuess);
ui.guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") submitMrWhiteGuess();
});
ui.playAgain.addEventListener("click", () => {
  showScreen("setup-screen");
  ui.setupError.hidden = true;
  ui.playerCount.focus();
});
