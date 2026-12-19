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

const screens = ["setup-screen", "role-screen", "clue-screen", "vote-screen", "result-screen", "end-screen"]
  .map((id) => document.querySelector(`#${id}`));
const ui = {
  playerCount: document.querySelector("#player-count"),
  undercoverCount: document.querySelector("#undercover-count"),
  playerNames: document.querySelector("#player-names"),
  mrWhiteToggle: document.querySelector("#include-mr-white"),
  setupError: document.querySelector("#setup-error"),
  pairCount: document.querySelector("#pair-count"),
  start: document.querySelector("#start-button"),
  roleProgress: document.querySelector("#role-progress"),
  rolePlayer: document.querySelector("#role-player"),
  revealWord: document.querySelector("#reveal-word-button"),
  secretCard: document.querySelector("#secret-card"),
  roleBadge: document.querySelector("#role-badge"),
  secretWord: document.querySelector("#secret-word"),
  secretNote: document.querySelector("#secret-note"),
  hideWord: document.querySelector("#hide-word-button"),
  roundClueTag: document.querySelector("#round-clue-tag"),
  cluePlayer: document.querySelector("#clue-player"),
  clueProgress: document.querySelector("#clue-progress"),
  nextClue: document.querySelector("#next-clue-button"),
  roundVoteTag: document.querySelector("#round-vote-tag"),
  voterName: document.querySelector("#voter-name"),
  voteTarget: document.querySelector("#vote-target"),
  voteProgress: document.querySelector("#vote-progress"),
  submitVote: document.querySelector("#submit-vote-button"),
  resultTitle: document.querySelector("#result-title"),
  resultSummary: document.querySelector("#result-summary"),
  eliminationCard: document.querySelector("#elimination-card"),
  eliminatedPlayer: document.querySelector("#eliminated-player"),
  eliminatedRole: document.querySelector("#eliminated-role"),
  voteTally: document.querySelector("#vote-tally"),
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
  clueOrder: [],
  clueIndex: 0,
  voteOrder: [],
  voteIndex: 0,
  votes: [],
  eliminatedMrWhite: null,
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
  game.clueOrder = [];
  game.clueIndex = 0;
  game.voteOrder = [];
  game.voteIndex = 0;
  game.votes = [];
  game.eliminatedMrWhite = null;
  ui.setupError.hidden = true;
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
    ui.secretNote.textContent = "Samarkan kata ini dan cari tahu kata warga.";
  } else {
    ui.roleBadge.classList.add("mr-white");
    ui.roleBadge.textContent = "MR. WHITE";
    ui.secretWord.textContent = "Kamu tidak mendapat kata";
    ui.secretNote.textContent = "Dengarkan clue, berbaur, dan tebak kata warga jika kamu tersingkir.";
  }
  ui.hideWord.focus();
}

function hideRoleAndContinue() {
  game.players[game.roleIndex].seenRole = true;
  game.roleIndex += 1;
  if (game.roleIndex === game.players.length) {
    startClueRound();
  } else {
    renderRolePass();
  }
}

function getAlivePlayers() {
  return game.players.filter((player) => player.alive);
}

function rotatePlayers(players, offset) {
  if (!players.length) return [];
  const start = offset % players.length;
  return [...players.slice(start), ...players.slice(0, start)];
}

function startClueRound() {
  const alivePlayers = getAlivePlayers();
  if (alivePlayers.length === 1) {
    finishGame(alivePlayers[0].role === "mr-white" ? "mr-white" : alivePlayers[0].role);
    return;
  }
  if (alivePlayers.length === 0) {
    finishGame("civilian");
    return;
  }
  game.clueOrder = rotatePlayers(alivePlayers, game.round - 1);
  game.clueIndex = 0;
  showScreen("clue-screen");
  renderClueTurn();
}

function renderClueTurn() {
  const player = game.clueOrder[game.clueIndex];
  ui.roundClueTag.textContent = `RONDE ${game.round}`;
  ui.cluePlayer.textContent = player.name;
  ui.clueProgress.textContent = `Pemain ${game.clueIndex + 1} dari ${game.clueOrder.length}`;
  ui.nextClue.textContent = game.clueIndex === game.clueOrder.length - 1
    ? "Semua sudah kasih clue · Voting →"
    : "Clue sudah · Pemain berikutnya →";
}

function nextClue() {
  game.clueIndex += 1;
  if (game.clueIndex >= game.clueOrder.length) {
    startVoting();
    return;
  }
  renderClueTurn();
}

function startVoting() {
  game.voteOrder = rotatePlayers(getAlivePlayers(), game.round);
  game.voteIndex = 0;
  game.votes = [];
  showScreen("vote-screen");
  renderVoteTurn();
}

function renderVoteTurn() {
  const voter = game.voteOrder[game.voteIndex];
  ui.roundVoteTag.textContent = `RONDE ${game.round} · VOTING`;
  ui.voterName.textContent = voter.name;
  ui.voteProgress.textContent = `Suara ${game.voteIndex + 1} dari ${game.voteOrder.length} · Oper perangkat setelah mengunci pilihan.`;
  ui.voteTarget.replaceChildren();
  game.players
    .filter((player) => player.alive && player.id !== voter.id)
    .forEach((player) => {
      const option = document.createElement("option");
      option.value = player.id;
      option.textContent = player.name;
      ui.voteTarget.append(option);
    });
  ui.submitVote.disabled = ui.voteTarget.options.length === 0;
}

function submitVote() {
  const voter = game.voteOrder[game.voteIndex];
  const targetId = ui.voteTarget.value;
  if (!targetId) return;
  game.votes.push({ voterId: voter.id, targetId });
  game.voteIndex += 1;
  if (game.voteIndex >= game.voteOrder.length) {
    resolveVotes();
    return;
  }
  renderVoteTurn();
}

function getVoteCounts() {
  const counts = new Map();
  game.votes.forEach(({ targetId }) => counts.set(targetId, (counts.get(targetId) || 0) + 1));
  return counts;
}

function renderVoteTally(counts) {
  ui.voteTally.replaceChildren();
  game.players.filter((player) => counts.has(player.id)).forEach((player) => {
    const line = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = player.name;
    line.append(name, ` — ${counts.get(player.id)} suara`);
    ui.voteTally.append(line);
  });
}

function resolveVotes() {
  const counts = getVoteCounts();
  const highestCount = Math.max(...counts.values());
  let leaders = [...counts.entries()].filter(([, count]) => count === highestCount);
  renderVoteTally(counts);
  ui.guessPanel.hidden = true;
  ui.nextRound.hidden = false;
  if (leaders.length > 1 && getAlivePlayers().length === 2) {
    leaders = [leaders[Math.floor(Math.random() * leaders.length)]];
  }
  ui.eliminationCard.hidden = leaders.length !== 1;
  if (leaders.length !== 1) {
    ui.resultTitle.textContent = "Suara seri!";
    ui.resultSummary.textContent = "Tidak ada yang tersingkir kali ini. Kasih clue lagi dan perhatikan baik-baik.";
    showScreen("result-screen");
    const winner = getWinner();
    if (winner) finishGame(winner);
    return;
  }

  const eliminated = game.players.find((player) => player.id === leaders[0][0]);
  eliminated.alive = false;
  ui.eliminatedPlayer.textContent = eliminated.name;
  ui.resultTitle.textContent = "Pemain tersingkir";
  ui.resultSummary.textContent = `${eliminated.name} mendapat suara terbanyak dengan ${highestCount} suara.`;
  if (eliminated.role === "mr-white") {
    game.eliminatedMrWhite = eliminated;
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
  game.eliminatedMrWhite = null;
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
}

function nextRound() {
  game.round += 1;
  startClueRound();
}

ui.start.addEventListener("click", startGame);
ui.revealWord.addEventListener("click", revealRole);
ui.hideWord.addEventListener("click", hideRoleAndContinue);
ui.nextClue.addEventListener("click", nextClue);
ui.submitVote.addEventListener("click", submitVote);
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
