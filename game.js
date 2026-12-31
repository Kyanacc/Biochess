const boardElement = document.getElementById("board");
const gamePanel = document.querySelector(".game-panel");
const boardWrap = document.querySelector(".board-wrap");
const statusBar = document.querySelector(".status-bar");
const whitePlayerRow = document.querySelector(".player-white");
const blackPlayerRow = document.querySelector(".player-black");
const whitePlayerName = whitePlayerRow.querySelector(".player-info strong");
const blackPlayerName = blackPlayerRow.querySelector(".player-info strong");
const whiteRating = document.getElementById("whiteRating");
const blackRating = document.getElementById("blackRating");
const statusText = document.getElementById("statusText");
const turnIndicator = document.querySelector(".turn-dot");
const undoButton = document.getElementById("undoButton");
const surrenderButton = document.getElementById("surrenderButton");
const quizSurrenderButton = document.getElementById("quizSurrenderButton");
const historyList = document.getElementById("historyList");
const moveCount = document.getElementById("moveCount");
const newGameButton = document.getElementById("newGameButton");
const whiteCaptured = document.getElementById("whiteCaptured");
const blackCaptured = document.getElementById("blackCaptured");
const promotionModal = document.getElementById("promotionModal");
const promotionOptions = document.getElementById("promotionOptions");
const gameOverModal = document.getElementById("gameOverModal");
const gameOverTitle = document.getElementById("gameOverTitle");
const gameOverText = document.getElementById("gameOverText");
const reviewGameButton = document.getElementById("reviewGameButton");
const gameReviewModal = document.getElementById("gameReviewModal");
const reviewScores = document.getElementById("reviewScores");
const reviewMoveList = document.getElementById("reviewMoveList");
const playAgainButton = document.getElementById("playAgainButton");
const homeButton = document.getElementById("homeButton");
const reviewHomeButton = document.getElementById("reviewHomeButton");
const timeControlModal = document.getElementById("timeControlModal");
const timeControlSelect = document.getElementById("timeControlSelect");
const startGameButton = document.getElementById("startGameButton");
const whiteClock = document.getElementById("whiteClock");
const blackClock = document.getElementById("blackClock");
const startScreen = document.getElementById("startScreen");
const modePicker = document.getElementById("modePicker");
const onlineMenu = document.getElementById("onlineMenu");
const sameDeviceButton = document.getElementById("sameDeviceButton");
const onlineModeButton = document.getElementById("onlineModeButton");
const signUpButton = document.getElementById("signUpButton");
const signInButton = document.getElementById("signInButton");
const logOutButton = document.getElementById("logOutButton");
const signedOutActions = document.getElementById("signedOutActions");
const signedInActions = document.getElementById("signedInActions");
const profileUsername = document.getElementById("profileUsername");
const profileAvatarPreview = document.getElementById("profileAvatarPreview");
const profileAvatarPreset = document.getElementById("profileAvatarPreset");
const profileAvatarUpload = document.getElementById("profileAvatarUpload");
const saveProfileButton = document.getElementById("saveProfileButton");
const profileError = document.getElementById("profileError");
const authPanel = document.getElementById("authPanel");
const authError = document.getElementById("authError");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginTabButton = document.getElementById("loginTabButton");
const registerTabButton = document.getElementById("registerTabButton");
const botDifficultySelect = document.getElementById("botDifficultySelect");
const botTimeControlSelect = document.getElementById("botTimeControlSelect");
const playBotButton = document.getElementById("playBotButton");
const matchTimeControlSelect = document.getElementById("matchTimeControlSelect");
const matchmakingButton = document.getElementById("matchmakingButton");
const cancelMatchmakingButton = document.getElementById("cancelMatchmakingButton");
const matchmakingStatus = document.getElementById("matchmakingStatus");
const createPartyButton = document.getElementById("createPartyButton");
const joinPartyButton = document.getElementById("joinPartyButton");
const partyCodeInput = document.getElementById("partyCodeInput");
const onlineMenuError = document.getElementById("onlineMenuError");
const onlineLobbyModal = document.getElementById("onlineLobbyModal");
const onlineLobbyMessage = document.getElementById("onlineLobbyMessage");
const partyCodeWrap = document.getElementById("partyCodeWrap");
const partyCodeDisplay = document.getElementById("partyCodeDisplay");
const copyPartyCodeButton = document.getElementById("copyPartyCodeButton");
const lobbyTimeControl = document.getElementById("lobbyTimeControl");
const onlineTimeControlSelect = document.getElementById("onlineTimeControlSelect");
const startOnlineGameButton = document.getElementById("startOnlineGameButton");
const lobbyError = document.getElementById("lobbyError");
const coinFlipModal = document.getElementById("coinFlipModal");
const coinFlipVisual = document.getElementById("coinFlipVisual");
const coinFlipTitle = document.getElementById("coinFlipTitle");
const coinFlipMessage = document.getElementById("coinFlipMessage");
const coinFlipContinueButton = document.getElementById("coinFlipContinueButton");
const biologyQuizModal = document.getElementById("biologyQuizModal");
const biologyQuizCard = document.getElementById("biologyQuizCard");
const quizTurnLabel = document.getElementById("quizTurnLabel");
const quizQuestionElement = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const bpointsBalance = document.getElementById("bpointsBalance");
const bpointsWalletLabel = document.getElementById("bpointsWalletLabel");
const bpointsShopStatus = document.getElementById("bpointsShopStatus");
const buyCastleButton = document.getElementById("buyCastleButton");
const buyTowerButton = document.getElementById("buyTowerButton");
const profileRating = document.getElementById("profileRating");
const leaderboardList = document.getElementById("leaderboardList");
const leaderboardMessage = document.getElementById("leaderboardMessage");
const sortBscoreButton = document.getElementById("sortBscoreButton");
const sortBpointsButton = document.getElementById("sortBpointsButton");

const symbols = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙", t: "♖" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟", t: "♜" }
};
const letters = ["a", "b", "c", "d", "e", "f", "g", "h"];
const uniqueMovePrices = { castle: 6, tower: 10 };
const uniqueMoveNames = { castle: "castling", tower: "the tower move" };
const botBscores = { easy: 600, medium: 1200, hard: 1800 };
const guestWalletStorageKey = "biochessBpointsWallet";
let board;
let turn = "w";
let selected = null;
let validMoves = [];
let history = [];
let captured = { w: [], b: [] };
let enPassant = null;
let lastMove = null;
let gameOver = false;
let pendingPromotion = null;
let remainingTime = { w: 300000, b: 300000 };
let clockRunning = false;
let clockLastTickAt = null;
let clockOwner = "w";
let winner = null;
let resignedColor = null;
let gameMode = "local";
let localColor = null;
let botDifficulty = "medium";
let botMoveTimeout = null;
let botQuizTimeout = null;
let currentProfile = null;
let onlineProfiles = { w: null, b: null };
let onlineUnlocks = { w: [], b: [] };
let accountSessionToken = window.localStorage.getItem("biochessSessionToken");
let matchmakingEvents = null;
let registerAvatarDataUrl = null;
let profileAvatarDataUrl = null;
let matchmakingAttemptId = 0;
let moveCounts = { w: 0, b: 0 };
let questionAnswerTimeTotalMs = { w: 0, b: 0 };
let questionsAnswered = { w: 0, b: 0 };
let quizPendingPlayer = null;
let quizQuestionId = null;
let quizStartedAt = null;
let quizSubmitting = false;
let onlineCode = null;
let onlineToken = null;
let onlineEvents = null;
let onlineStarted = false;
let isPartyCreator = false;
let activeCoinFlipId = null;
let coinFlipTimeout = null;
let guestWallet = loadGuestWallet();
let bpointsPurchasePending = false;
let localMatchId = null;
const pendingBpointsRewards = new Set();
const awardedBpointsMatches = new Set();
const pendingBotRatings = new Set();
const ratedBotMatches = new Set();
let leaderboardSort = "bscore";
let leaderboardRequest = null;

function initialBoard() {
  return [
    [{ type: "r", color: "b" }, { type: "n", color: "b" }, { type: "b", color: "b" }, { type: "q", color: "b" }, { type: "k", color: "b" }, { type: "b", color: "b" }, { type: "n", color: "b" }, { type: "r", color: "b" }],
    Array.from({ length: 8 }, () => ({ type: "p", color: "b" })),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    Array.from({ length: 8 }, () => ({ type: "p", color: "w" })),
    [{ type: "r", color: "w" }, { type: "n", color: "w" }, { type: "b", color: "w" }, { type: "q", color: "w" }, { type: "k", color: "w" }, { type: "b", color: "w" }, { type: "n", color: "w" }, { type: "r", color: "w" }]
  ];
}

function cloneBoard(source) {
  return source.map(row => row.map(piece => piece ? { ...piece } : null));
}

function inBounds(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

function updateBoardPerspective() {
  const flipped = gameMode === "online" && localColor === "b";
  gamePanel.classList.toggle("black-perspective", flipped);
  if (flipped) {
    gamePanel.insertBefore(whitePlayerRow, boardWrap);
    gamePanel.insertBefore(blackPlayerRow, statusBar);
  } else {
    gamePanel.insertBefore(blackPlayerRow, boardWrap);
    gamePanel.insertBefore(whitePlayerRow, statusBar);
  }
  const whiteProfile = gameMode === "online" ? onlineProfiles.w : gameMode === "bot" ? currentProfile : null;
  const blackProfile = gameMode === "online" ? onlineProfiles.b : null;
  updatePlayerIdentity(
    "w",
    whiteProfile,
    "White",
    gameMode === "online" && localColor === "w"
  );
  const botName = `Bio Bot · ${botDifficulty[0].toUpperCase()}${botDifficulty.slice(1)}`;
  updatePlayerIdentity(
    "b",
    blackProfile,
    gameMode === "bot" ? botName : "Black",
    gameMode === "online" && localColor === "b",
    gameMode === "bot" ? botBscores[botDifficulty] : null
  );
}

function updatePlayerIdentity(color, profile, fallback, isSelf, fallbackBscore = null) {
  const row = color === "w" ? whitePlayerRow : blackPlayerRow;
  const name = color === "w" ? whitePlayerName : blackPlayerName;
  const rating = color === "w" ? whiteRating : blackRating;
  const avatar = row.querySelector(".avatar");
  name.textContent = profile ? `${profile.username}${isSelf ? " (You)" : ""}` : fallback;
  rating.textContent = Number.isSafeInteger(profile?.bscore)
    ? `Bscore ${profile.bscore}`
    : Number.isSafeInteger(fallbackBscore)
      ? `Bscore ${fallbackBscore}`
      : "";
  avatar.replaceChildren();
  if (profile?.avatarUrl) {
    const image = document.createElement("img");
    image.src = profile.avatarUrl;
    image.alt = "";
    avatar.appendChild(image);
  } else {
    const presets = { leaf: "🌿", dna: "🧬", owl: "🦉", flask: "🧪", pawn: "♟" };
    avatar.textContent = profile ? (presets[profile.avatarPreset] || "♟") : color.toUpperCase();
  }
}

function updateAccountControls() {
  const signedIn = Boolean(currentProfile);
  signedOutActions.hidden = signedIn;
  signedInActions.hidden = !signedIn;
  if (!signedIn) {
    renderBpointsShop();
    return;
  }
  profileUsername.textContent = currentProfile.username;
  profileRating.textContent = `Bscore ${Number.isSafeInteger(currentProfile.bscore) ? currentProfile.bscore : 1200} · ${currentProfile.ratedGames || 0} rated games`;
  profileAvatarPreset.value = currentProfile.avatarPreset || "leaf";
  profileAvatarPreview.replaceChildren();
  if (currentProfile.avatarUrl) {
    const image = document.createElement("img");
    image.src = currentProfile.avatarUrl;
    image.alt = "";
    profileAvatarPreview.appendChild(image);
  } else {
    const presets = { leaf: "🌿", dna: "🧬", owl: "🦉", flask: "🧪", pawn: "♟" };
    profileAvatarPreview.textContent = presets[currentProfile.avatarPreset] || "🌿";
  }
  renderBpointsShop();
}

function showAuthPanel(mode) {
  authPanel.hidden = false;
  authError.textContent = "";
  const registering = mode === "register";
  loginForm.hidden = registering;
  registerForm.hidden = !registering;
  loginTabButton.classList.toggle("active", !registering);
  registerTabButton.classList.toggle("active", registering);
  document.getElementById(registering ? "registerUsername" : "loginUsername").focus();
}

async function loadLeaderboard() {
  leaderboardRequest?.abort();
  leaderboardRequest = new AbortController();
  const { signal } = leaderboardRequest;
  leaderboardMessage.textContent = "Loading leaderboard…";
  try {
    const response = await fetch(`/api/leaderboard?sort=${leaderboardSort}`, { signal });
    if (!response.ok) throw new Error("Could not load the leaderboard. Please try again.");
    const result = await response.json();
    if (signal.aborted) return;
    leaderboardList.replaceChildren();
    for (const player of result.leaderboard) {
      const item = document.createElement("li");
      item.className = "leaderboard-row";
      const rank = document.createElement("span");
      rank.className = "leaderboard-rank";
      rank.textContent = String(player.rank);
      const avatar = document.createElement("span");
      avatar.className = "leaderboard-avatar";
      if (player.avatarUrl) {
        const image = document.createElement("img");
        image.src = player.avatarUrl;
        image.alt = "";
        avatar.appendChild(image);
      } else {
        const presets = { leaf: "🌿", dna: "🧬", owl: "🦉", flask: "🧪", pawn: "♟" };
        avatar.textContent = presets[player.avatarPreset] || "🌿";
      }
      const username = document.createElement("strong");
      username.className = "leaderboard-username";
      username.textContent = player.username;
      const scores = document.createElement("span");
      scores.className = "leaderboard-scores";
      scores.textContent = `Bscore ${player.bscore} · ${player.bpoints} Bpoints`;
      item.append(rank, avatar, username, scores);
      leaderboardList.appendChild(item);
    }
    if (result.leaderboard.length === 0) {
      leaderboardMessage.textContent = "No signed-in players yet. Create an account to join.";
    } else {
      leaderboardMessage.textContent = "";
    }
  } catch (error) {
    if (signal.aborted) return;
    console.error("Could not load the leaderboard:", error);
    leaderboardList.replaceChildren();
    leaderboardMessage.textContent = "Could not load the leaderboard. Please try again.";
  }
}

function setLeaderboardSort(sort) {
  leaderboardSort = sort === "bpoints" ? "bpoints" : "bscore";
  const sortingByBscore = leaderboardSort === "bscore";
  sortBscoreButton.classList.toggle("active", sortingByBscore);
  sortBscoreButton.setAttribute("aria-pressed", String(sortingByBscore));
  sortBpointsButton.classList.toggle("active", !sortingByBscore);
  sortBpointsButton.setAttribute("aria-pressed", String(!sortingByBscore));
  void loadLeaderboard();
}

async function accountRequest(path, body) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Account request failed.");
  return result;
}

function sanitizeUnlockedMoves(moves) {
  return Array.isArray(moves)
    ? [...new Set(moves.filter(move => Object.prototype.hasOwnProperty.call(uniqueMovePrices, move)))]
    : [];
}

function loadGuestWallet() {
  const emptyWallet = { balance: 0, unlockedMoves: [], rewardedMatches: [] };
  const storedWallet = window.localStorage.getItem(guestWalletStorageKey);
  if (storedWallet === null) return emptyWallet;
  try {
    const parsed = JSON.parse(storedWallet);
    if (!parsed || !Number.isSafeInteger(parsed.balance) || parsed.balance < 0 ||
        !Array.isArray(parsed.unlockedMoves) || !Array.isArray(parsed.rewardedMatches)) {
      throw new Error("Stored Bpoints wallet has an invalid format.");
    }
    return {
      balance: parsed.balance,
      unlockedMoves: sanitizeUnlockedMoves(parsed.unlockedMoves),
      rewardedMatches: parsed.rewardedMatches.filter(matchId => typeof matchId === "string")
    };
  } catch (error) {
    console.error("Could not load the guest Bpoints wallet:", error);
    bpointsShopStatus.textContent = "Guest wallet data could not be read. New guest progress will start at 0.";
    return emptyWallet;
  }
}

function persistGuestWallet(nextWallet) {
  try {
    window.localStorage.setItem(guestWalletStorageKey, JSON.stringify(nextWallet));
    guestWallet = nextWallet;
    return true;
  } catch (error) {
    console.error("Could not save the guest Bpoints wallet:", error);
    bpointsShopStatus.textContent = `Could not save guest wallet: ${error.message}`;
    return false;
  }
}

function getCurrentWallet() {
  if (!currentProfile) return guestWallet;
  return {
    balance: Number.isSafeInteger(currentProfile.bpoints) && currentProfile.bpoints >= 0
      ? currentProfile.bpoints
      : 0,
    unlockedMoves: sanitizeUnlockedMoves(currentProfile.unlockedMoves),
    rewardedMatches: []
  };
}

function hasUniqueMoveUnlocked(color, itemId) {
  if (gameMode === "online") return onlineUnlocks[color].includes(itemId);
  if (gameMode === "bot" && color === "b") return false;
  return getCurrentWallet().unlockedMoves.includes(itemId);
}

function renderBpointsShop() {
  const wallet = getCurrentWallet();
  bpointsBalance.textContent = String(wallet.balance);
  bpointsWalletLabel.textContent = currentProfile
    ? `@${currentProfile.username} · account wallet`
    : "Guest wallet · this device";
  for (const [itemId, button] of [["castle", buyCastleButton], ["tower", buyTowerButton]]) {
    const owned = wallet.unlockedMoves.includes(itemId);
    const price = uniqueMovePrices[itemId];
    button.disabled = bpointsPurchasePending || owned || wallet.balance < price;
    button.textContent = owned
      ? "Owned"
      : wallet.balance >= price
        ? `Unlock · ${price} Bpoints`
        : `Need ${price - wallet.balance} more`;
  }
}

function mergeAccountProfile(user, fields) {
  if (!currentProfile) return;
  for (const field of fields) currentProfile[field] = user[field];
  updateAccountControls();
  render();
}

async function purchaseUniqueMove(itemId) {
  if (!Object.prototype.hasOwnProperty.call(uniqueMovePrices, itemId) || bpointsPurchasePending) return;
  const wallet = getCurrentWallet();
  if (wallet.unlockedMoves.includes(itemId)) {
    bpointsShopStatus.textContent = `${uniqueMoveNames[itemId]} is already unlocked.`;
    return;
  }
  const price = uniqueMovePrices[itemId];
  if (wallet.balance < price) {
    bpointsShopStatus.textContent = `You need ${price} Bpoints to unlock ${uniqueMoveNames[itemId]}.`;
    return;
  }

  bpointsPurchasePending = true;
  bpointsShopStatus.textContent = "";
  renderBpointsShop();
  try {
    if (currentProfile && accountSessionToken) {
      const result = await accountRequest("/api/account/economy", {
        sessionToken: accountSessionToken,
        action: "purchase",
        itemId
      });
      mergeAccountProfile(result.user, ["bpoints", "unlockedMoves"]);
    } else {
      const nextWallet = {
        ...guestWallet,
        balance: guestWallet.balance - price,
        unlockedMoves: [...guestWallet.unlockedMoves, itemId]
      };
      if (!persistGuestWallet(nextWallet)) return;
    }
    bpointsShopStatus.textContent = `${uniqueMoveNames[itemId]} permanently unlocked.`;
    updateAccountControls();
    void loadLeaderboard();
  } catch (error) {
    bpointsShopStatus.textContent = `Purchase failed: ${error.message}`;
  } finally {
    bpointsPurchasePending = false;
    renderBpointsShop();
  }
}

function createMatchId() {
  return typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getMatchReward() {
  if (winner === null) return { points: 0, outcome: "draw" };
  if (gameMode === "local") {
    return resignedColor
      ? { points: 0, outcome: "surrender" }
      : { points: 3, outcome: "shared_decisive" };
  }
  const playerColor = gameMode === "bot" ? "w" : localColor;
  if (playerColor !== "w" && playerColor !== "b") return { points: 0, outcome: "draw" };
  if (resignedColor === playerColor) return { points: 0, outcome: "surrender" };
  return winner === playerColor
    ? { points: 2, outcome: "win" }
    : { points: 1, outcome: "loss" };
}

function getCurrentMatchId() {
  return gameMode === "online" && onlineCode ? `online-${onlineCode}` : localMatchId;
}

async function awardBpointsForMatch() {
  const matchId = getCurrentMatchId();
  if (!matchId || awardedBpointsMatches.has(matchId) || pendingBpointsRewards.has(matchId)) return;
  const reward = getMatchReward();
  if (!reward.points) {
    awardedBpointsMatches.add(matchId);
    bpointsShopStatus.textContent = reward.outcome === "surrender"
      ? "No Bpoints awarded for surrender."
      : "Draw: no Bpoints awarded.";
    return;
  }

  pendingBpointsRewards.add(matchId);
  try {
    if (currentProfile && accountSessionToken) {
      const result = await accountRequest("/api/account/economy", {
        sessionToken: accountSessionToken,
        action: "reward",
        matchId,
        outcome: reward.outcome
      });
      mergeAccountProfile(result.user, ["bpoints"]);
      awardedBpointsMatches.add(matchId);
      const message = result.awarded
        ? reward.outcome === "shared_decisive"
          ? "Shared same-device wallet earned +3 Bpoints (2 for the win, 1 for the loss)."
          : `You earned +${reward.points} Bpoints.`
        : "This match's Bpoints reward was already collected.";
      bpointsShopStatus.textContent = message;
      void loadLeaderboard();
      if (getCurrentMatchId() === matchId && !gameOverModal.hidden) {
        gameOverText.textContent = `${gameOverText.textContent} ${message}`;
      }
      return;
    }

    if (guestWallet.rewardedMatches.includes(matchId)) {
      awardedBpointsMatches.add(matchId);
      bpointsShopStatus.textContent = "This match's Bpoints reward was already collected.";
      return;
    }
    const nextWallet = {
      ...guestWallet,
      balance: guestWallet.balance + reward.points,
      rewardedMatches: [...guestWallet.rewardedMatches, matchId]
    };
    if (!persistGuestWallet(nextWallet)) throw new Error(bpointsShopStatus.textContent);
    renderBpointsShop();
    awardedBpointsMatches.add(matchId);
    const message = reward.outcome === "shared_decisive"
      ? "Shared same-device wallet earned +3 Bpoints (2 for the win, 1 for the loss)."
      : `You earned +${reward.points} Bpoints.`;
    bpointsShopStatus.textContent = message;
    if (getCurrentMatchId() === matchId && !gameOverModal.hidden) {
      gameOverText.textContent = `${gameOverText.textContent} ${message}`;
    }
  } catch (error) {
    console.error("Could not award Bpoints for the match:", error);
    bpointsShopStatus.textContent = `Bpoints reward failed: ${error.message}`;
    if (!gameOverModal.hidden) gameOverText.textContent = `${gameOverText.textContent} Bpoints reward failed: ${error.message}`;
  } finally {
    pendingBpointsRewards.delete(matchId);
  }
}

async function updateBotBscore() {
  if (gameMode !== "bot" || !currentProfile || !accountSessionToken || !localMatchId) return;
  const matchId = `bot-${localMatchId}`;
  if (ratedBotMatches.has(matchId) || pendingBotRatings.has(matchId)) return;
  pendingBotRatings.add(matchId);
  const outcome = winner === null ? "draw" : winner === "w" ? "win" : "loss";
  try {
    const result = await accountRequest("/api/account/bot-result", {
      sessionToken: accountSessionToken,
      matchId,
      difficulty: botDifficulty,
      outcome
    });
    mergeAccountProfile(result.user, ["bscore", "ratedGames"]);
    ratedBotMatches.add(matchId);
    const change = result.change || 0;
    const ratingMessage = result.updated
      ? `Bscore ${change >= 0 ? "+" : ""}${change} vs ${botDifficulty} bot (${botBscores[botDifficulty]} Bscore).`
      : `Bot result already rated. Your Bscore is ${result.user.bscore}.`;
    if (!gameOverModal.hidden && getCurrentMatchId() === localMatchId) {
      gameOverText.textContent = `${gameOverText.textContent} ${ratingMessage}`;
    }
    void loadLeaderboard();
  } catch (error) {
    console.error("Could not update Bscore for the bot match:", error);
    if (!gameOverModal.hidden && getCurrentMatchId() === localMatchId) {
      gameOverText.textContent = `${gameOverText.textContent} Bscore update failed: ${error.message}`;
    }
  } finally {
    pendingBotRatings.delete(matchId);
  }
}

function applyAccountSession(result) {
  accountSessionToken = result.sessionToken;
  window.localStorage.setItem("biochessSessionToken", accountSessionToken);
  currentProfile = result.user;
  authPanel.hidden = true;
  authError.textContent = "";
  profileError.textContent = "";
  profileAvatarDataUrl = null;
  profileAvatarUpload.value = "";
  registerAvatarDataUrl = null;
  document.getElementById("registerAvatarUpload").value = "";
  updateAccountControls();
  void loadLeaderboard();
  render();
}

function readAvatarFile(file) {
  if (!file) return Promise.resolve(null);
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 1024 * 1024) {
    return Promise.reject(new Error("Choose a PNG, JPEG, or WebP image smaller than 1 MB."));
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : null);
    reader.onerror = () => reject(new Error("The selected picture could not be read."));
    reader.readAsDataURL(file);
  });
}

async function restoreAccountSession() {
  if (!accountSessionToken) {
    updateAccountControls();
    return;
  }
  try {
    const response = await fetch("/api/account/me", {
      headers: { authorization: `Bearer ${accountSessionToken}` }
    });
    const result = await response.json();
    if (response.status === 401) {
      accountSessionToken = null;
      window.localStorage.removeItem("biochessSessionToken");
      authError.textContent = result.error || "Saved sign-in has expired. Please log in again.";
      updateAccountControls();
      return;
    }
    if (!response.ok) throw new Error(result.error || "Could not restore your sign-in.");
    currentProfile = result.user;
    updateAccountControls();
    void loadLeaderboard();
    render();
  } catch (error) {
    authError.textContent = `Could not restore your sign-in: ${error.message}`;
  }
}

function updateProfileAvatarPreview(dataUrl) {
  profileAvatarPreview.replaceChildren();
  if (dataUrl) {
    const image = document.createElement("img");
    image.src = dataUrl;
    image.alt = "";
    profileAvatarPreview.appendChild(image);
    return;
  }
  const presets = { leaf: "🌿", dna: "🧬", owl: "🦉", flask: "🧪", pawn: "♟" };
  profileAvatarPreview.textContent = presets[profileAvatarPreset.value] || "🌿";
}

function render() {
  updateBoardPerspective();
  boardElement.innerHTML = "";
  const king = findKing(turn);
  const checked = king ? isSquareAttacked(king.row, king.col, turn === "w" ? "b" : "w") : false;
  const flipped = gameMode === "online" && localColor === "b";

  for (let displayRow = 0; displayRow < 8; displayRow++) {
    for (let displayCol = 0; displayCol < 8; displayCol++) {
      const row = flipped ? 7 - displayRow : displayRow;
      const col = flipped ? 7 - displayCol : displayCol;
      const square = document.createElement("button");
      square.type = "button";
      square.className = `square ${(row + col) % 2 ? "dark" : "light"}`;
      square.dataset.row = row;
      square.dataset.col = col;
      square.setAttribute("role", "gridcell");
      square.setAttribute("aria-label", `${letters[col]}${8 - row}${board[row][col] ? " " + pieceName(board[row][col]) : ""}`);

      if (selected && selected.row === row && selected.col === col) square.classList.add("selected");
      const targetMove = validMoves.find(move => move.row === row && move.col === col);
      if (targetMove) {
        if (targetMove.tower || targetMove.castle) {
          const direction = (targetMove.col - selected.col) * (flipped ? -1 : 1);
          const arrow = document.createElement("span");
          arrow.className = `special-move-arrow ${direction > 0 ? "toward-right" : "toward-left"}`;
          arrow.setAttribute("aria-hidden", "true");
          square.appendChild(arrow);
        } else {
          square.classList.add("valid");
          if (board[row][col] || targetMove.enPassant) square.classList.add("capture");
        }
      }
      if (lastMove && ((lastMove.from.row === row && lastMove.from.col === col) || (lastMove.to.row === row && lastMove.to.col === col))) {
        square.classList.add("last-move");
      }
      if (checked && king.row === row && king.col === col) square.classList.add("check");

      const piece = board[row][col];
      if (piece) {
        if (piece.type === "t") {
          const image = document.createElement("img");
          image.className = "piece-image tower-image";
          image.src = piece.color === "w" ? "/assets/tower-white.png" : "/assets/tower-black.png";
          image.alt = "";
          square.appendChild(image);
        } else {
          const span = document.createElement("span");
          span.className = `piece ${piece.color === "w" ? "white" : "black"}`;
          span.textContent = symbols[piece.color][piece.type];
          square.appendChild(span);
        }
      }
      square.addEventListener("click", () => handleSquareClick(row, col));
      boardElement.appendChild(square);
    }
  }
  updateStatus();
  renderClocks();
  renderHistory();
  renderCaptured();
  undoButton.disabled = history.length === 0 || gameMode === "online";
}

function pieceName(piece) {
  return `${piece.color === "w" ? "White" : "Black"} ${{ k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn", t: "tower" }[piece.type]}`;
}

function handleSquareClick(row, col) {
  if (gameOver || quizPendingPlayer !== null) return;
  if (gameMode === "online" && localColor !== turn) return;
  const piece = board[row][col];

  if (selected) {
    const move = validMoves.find(candidate => candidate.row === row && candidate.col === col);
    if (move) {
      makeMove(selected.row, selected.col, row, col, move);
      return;
    }
  }

  if (piece && piece.color === turn) {
    selected = { row, col };
    validMoves = getLegalMoves(row, col);
  } else {
    selected = null;
    validMoves = [];
  }
  render();
}

function getPseudoMoves(row, col) {
  const piece = board[row][col];
  if (!piece) return [];
  const moves = [];
  const forward = piece.color === "w" ? -1 : 1;

  function add(rowOffset, colOffset) {
    const nextRow = row + rowOffset;
    const nextCol = col + colOffset;
    if (!inBounds(nextRow, nextCol)) return false;
    const target = board[nextRow][nextCol];
    if (!target) {
      moves.push({ row: nextRow, col: nextCol });
      return true;
    }
    if (target.color !== piece.color) moves.push({ row: nextRow, col: nextCol, capture: true });
    return false;
  }

  if (piece.type === "p") {
    const oneRow = row + forward;
    if (inBounds(oneRow, col) && !board[oneRow][col]) {
      moves.push({ row: oneRow, col });
      const startRow = piece.color === "w" ? 6 : 1;
      const twoRow = row + forward * 2;
      if (row === startRow && !board[twoRow][col]) moves.push({ row: twoRow, col, doublePawn: true });
    }
    for (const colOffset of [-1, 1]) {
      const nextRow = row + forward;
      const nextCol = col + colOffset;
      if (!inBounds(nextRow, nextCol)) continue;
      if (board[nextRow][nextCol] && board[nextRow][nextCol].color !== piece.color) {
        moves.push({ row: nextRow, col: nextCol, capture: true });
      }
      if (enPassant && enPassant.row === nextRow && enPassant.col === nextCol) {
        moves.push({ row: nextRow, col: nextCol, capture: true, enPassant: true });
      }
    }
  }

  if (piece.type === "n") {
    for (const [r, c] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) add(r, c);
  }

  if (piece.type === "b" || piece.type === "r" || piece.type === "q") {
    const directions = [];
    if (piece.type === "b" || piece.type === "q") directions.push([-1,-1],[-1,1],[1,-1],[1,1]);
    if (piece.type === "r" || piece.type === "q") directions.push([-1,0],[1,0],[0,-1],[0,1]);
    for (const [r, c] of directions) {
      let offset = 1;
      while (inBounds(row + r * offset, col + c * offset)) {
        if (!add(r * offset, c * offset)) break;
        offset++;
      }
    }
  }

  if (piece.type === "t") {
    for (const [r, c] of [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]) {
      let offset = 1;
      while (inBounds(row + r * offset, col + c * offset)) {
        if (!add(r * offset, c * offset)) break;
        offset++;
      }
    }
  }

  if (piece.type === "b") {
    const homeRow = piece.color === "w" ? 7 : 0;
    if (row === homeRow && [2, 5].includes(col) && hasUniqueMoveUnlocked(piece.color, "tower")) {
      const rookCols = col === 2 ? [0] : [7];
      for (const rookCol of rookCols) {
        if (canFormTower(homeRow, col, rookCol, piece.color)) {
          moves.push({ row: homeRow, col: rookCol, tower: true });
        }
      }
    }
  }

  if (piece.type === "k") {
    for (const [r, c] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) add(r, c);
    const kingStartRow = piece.color === "w" ? 7 : 0;
    if (row === kingStartRow && col === 4 && !hasPieceMoved(piece, row, col) &&
        hasUniqueMoveUnlocked(piece.color, "castle")) {
      const enemy = piece.color === "w" ? "b" : "w";
      if (!isSquareAttacked(row, col, enemy)) {
        if (canCastle(row, 4, 7, enemy)) moves.push({ row, col: 6, castle: "king" });
        if (canCastle(row, 4, 0, enemy)) moves.push({ row, col: 2, castle: "queen" });
      }
    }
  }
  return moves;
}

function hasPieceMoved(piece, row, col) {
  if (!["k", "r", "b", "n"].includes(piece.type)) return false;
  const startRow = piece.color === "w" ? 7 : 0;
  const startCol = piece.type === "k" ? 4 : col;
  return history.some(move => move.piece.type === piece.type &&
    move.piece.color === piece.color &&
    move.from.row === startRow &&
    move.from.col === startCol);
}

function canFormTower(row, bishopCol, rookCol, color) {
  const bishop = board[row][bishopCol];
  const rook = board[row][rookCol];
  const knightCol = (bishopCol + rookCol) / 2;
  const knight = { type: "n", color };
  return bishop?.type === "b" && bishop.color === color &&
    rook?.type === "r" && rook.color === color &&
    !hasPieceMoved(bishop, row, bishopCol) &&
    !hasPieceMoved(rook, row, rookCol) &&
    hasPieceMoved(knight, row, knightCol) &&
    !board[row][knightCol];
}

function canCastle(row, kingCol, rookCol, enemy) {
  const rook = board[row][rookCol];
  if (!rook || rook.type !== "r" || rook.color === enemy) return false;
  if (hasPieceMoved(rook, row, rookCol) || isSquareAttacked(row, rookCol, enemy)) return false;
  const step = rookCol > kingCol ? 1 : -1;
  for (let col = kingCol + step; col !== rookCol; col += step) {
    if (board[row][col]) return false;
  }
  const destinationCol = rookCol > kingCol ? 6 : 2;
  const throughCol = rookCol > kingCol ? 5 : 3;
  return !isSquareAttacked(row, throughCol, enemy) && !isSquareAttacked(row, destinationCol, enemy);
}

function getLegalMoves(row, col) {
  const piece = board[row][col];
  return getPseudoMoves(row, col).filter(move => {
    const snapshot = cloneBoard(board);
    board[row][col] = null;
    board[move.row][move.col] = piece;
    if (move.enPassant) board[row][move.col] = null;
    if (move.tower) {
      board[move.row][move.col] = { type: "t", color: piece.color };
    }
    if (move.castle) {
      if (move.castle === "king") {
        board[row][5] = board[row][7];
        board[row][7] = null;
      } else {
        board[row][3] = board[row][0];
        board[row][0] = null;
      }
    }
    const king = findKing(piece.color);
    const safe = king && !isSquareAttacked(king.row, king.col, piece.color === "w" ? "b" : "w");
    board = snapshot;
    return safe;
  });
}

function findKing(color) {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (board[row][col]?.type === "k" && board[row][col].color === color) return { row, col };
    }
  }
  return null;
}

function isSquareAttacked(row, col, byColor) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (r === row && c === col) continue;
      const piece = board[r][c];
      if (!piece || piece.color !== byColor) continue;
      if (piece.type === "p") {
        const direction = piece.color === "w" ? -1 : 1;
        if (row === r + direction && Math.abs(col - c) === 1) return true;
      } else if (piece.type === "k") {
        if (Math.max(Math.abs(row - r), Math.abs(col - c)) === 1) return true;
      } else if (piece.type === "n") {
        if ((Math.abs(row-r) === 2 && Math.abs(col-c) === 1) || (Math.abs(row-r) === 1 && Math.abs(col-c) === 2)) return true;
      } else if (piece.type === "b" || piece.type === "r" || piece.type === "q" || piece.type === "t") {
        if (attacksAlong(r, c, row, col, piece.type)) return true;
      }
    }
  }
  return false;
}

function attacksAlong(fromRow, fromCol, toRow, toCol, type) {
  const rowDiff = toRow - fromRow;
  const colDiff = toCol - fromCol;
  if (rowDiff === 0 || colDiff === 0) {
    if (type === "b") return false;
  } else if (Math.abs(rowDiff) === Math.abs(colDiff)) {
    if (type === "r") return false;
  } else {
    return false;
  }

  const stepRow = Math.sign(rowDiff);
  const stepCol = Math.sign(colDiff);
  let row = fromRow + stepRow;
  let col = fromCol + stepCol;
  while (row !== toRow || col !== toCol) {
    if (board[row][col]) return false;
    row += stepRow;
    col += stepCol;
  }
  return true;
}

function makeMove(fromRow, fromCol, toRow, toCol, move, promotionType = null, fromRemote = false) {
  updateClock();
  if (gameOver) return;
  const piece = board[fromRow][fromCol];
  if (!piece) throw new Error("The selected piece is no longer on the board.");
  if (move.tower && !hasUniqueMoveUnlocked(piece.color, "tower")) {
    throw new Error("Unlock the tower move in the Bpoints shop first.");
  }
  if (move.castle && !hasUniqueMoveUnlocked(piece.color, "castle")) {
    throw new Error("Unlock castling in the Bpoints shop first.");
  }
  const capturedPiece = move.tower ? null : move.enPassant ? board[fromRow][toCol] : board[toRow][toCol];
  if (capturedPiece) captured[piece.color].push(capturedPiece);

  const snapshot = {
    board: cloneBoard(board),
    turn,
    enPassant,
    lastMove,
    captured: { w: [...captured.w], b: [...captured.b] },
    gameOver,
    remainingTime: { ...remainingTime },
    winner,
    clockRunning,
    clockOwner,
    moveCounts: { ...moveCounts },
    questionAnswerTimeTotalMs: { ...questionAnswerTimeTotalMs },
    questionsAnswered: { ...questionsAnswered }
  };
  history.push({
    from: { row: fromRow, col: fromCol },
    to: { row: toRow, col: toCol },
    piece: move.tower ? { type: "t", color: piece.color } : { ...piece },
    capturedPiece: capturedPiece ? { ...capturedPiece } : null,
    castle: move.castle || null,
    enPassant: Boolean(move.enPassant),
    tower: Boolean(move.tower),
    notation: "",
    snapshot
  });

  board[fromRow][fromCol] = null;
  board[toRow][toCol] = move.tower ? { type: "t", color: piece.color } : piece;

  if (move.enPassant) board[fromRow][toCol] = null;

  if (move.castle) {
    if (move.castle === "king") {
      board[toRow][5] = board[toRow][7];
      board[toRow][7] = null;
    } else {
      board[toRow][3] = board[toRow][0];
      board[toRow][0] = null;
    }
  }

  enPassant = move.doublePawn ? { row: (fromRow + toRow) / 2, col: fromCol } : null;
  lastMove = { from: { row: fromRow, col: fromCol }, to: { row: toRow, col: toCol } };
  selected = null;
  validMoves = [];

  if (piece.type === "p" && (toRow === 0 || toRow === 7)) {
    pendingPromotion = { row: toRow, col: toCol, color: piece.color, moveRecordIndex: history.length - 1 };
    if (promotionType) {
      board[toRow][toCol] = { type: promotionType, color: piece.color };
      history[history.length - 1].piece.promoted = promotionType;
      pendingPromotion = null;
      finishMove(fromRemote);
    } else {
      showPromotion(piece.color);
    }
  } else {
    finishMove(fromRemote);
  }
}

function showPromotion(color) {
  promotionOptions.innerHTML = "";
  for (const type of ["q", "r", "b", "n"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "promotion-option";
    button.textContent = symbols[color][type];
    button.setAttribute("aria-label", pieceName({ color, type }));
    button.addEventListener("click", () => {
      board[pendingPromotion.row][pendingPromotion.col] = { type, color };
      const record = history[pendingPromotion.moveRecordIndex];
      record.piece = { ...record.piece, promoted: type };
      promotionModal.hidden = true;
      pendingPromotion = null;
      finishMove();
    });
    promotionOptions.appendChild(button);
  }
  promotionModal.hidden = false;
}

function finishMove(fromRemote = false) {
  updateClock();
  if (gameOver) return;
  const moveRecord = history[history.length - 1];
  moveRecord.notation = getNotation(moveRecord);
  const movingColor = turn;
  turn = turn === "w" ? "b" : "w";
  moveCounts[movingColor]++;
  selected = null;
  validMoves = [];
  evaluateGameState();
  const opponentKing = findKing(turn);
  const givesCheck = opponentKing && isSquareAttacked(opponentKing.row, opponentKing.col, movingColor);
  moveRecord.quality = rateMove(moveRecord, givesCheck, gameOver && winner === movingColor);
  const needsQuiz = moveCounts[movingColor] % 5 === 0;
  const botNeedsQuiz = needsQuiz && gameMode === "bot" && movingColor === "b";
  const playerNeedsQuiz = needsQuiz &&
    (gameMode === "local" || (gameMode === "bot" && movingColor === "w"));
  if (!gameOver) {
    if (playerNeedsQuiz || botNeedsQuiz) {
      clockOwner = movingColor;
      clockLastTickAt = Date.now();
      const questionId = Math.floor(Math.random() * window.BIOLOGY_QUESTIONS.length);
      openBiologyQuiz(movingColor, questionId, botNeedsQuiz);
      if (botNeedsQuiz) scheduleBotBiologyAnswer(questionId);
    } else {
      clockOwner = gameMode === "online" && needsQuiz ? movingColor : turn;
      clockLastTickAt = Date.now();
    }
  }
  render();
  if (moveRecord.tower || moveRecord.castle) {
    playUniqueMoveEffect(moveRecord.to.row, moveRecord.to.col);
  }
  if (gameMode === "online" && !fromRemote) submitOnlineMove(moveRecord);
  if (gameMode === "bot" && turn === "b" && !gameOver && !playerNeedsQuiz) scheduleBotMove();
}

function playUniqueMoveEffect(row, col) {
  const square = boardElement.querySelector(`.square[data-row="${row}"][data-col="${col}"]`);
  if (!square) return;
  const burst = document.createElement("span");
  burst.className = "unique-move-burst";
  burst.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 8; index++) {
    const leaf = document.createElement("span");
    leaf.className = "unique-move-leaf";
    leaf.style.setProperty("--leaf-angle", `${index * 45}deg`);
    leaf.style.setProperty("--leaf-distance", `${18 + index % 2 * 5}px`);
    burst.appendChild(leaf);
  }
  square.appendChild(burst);
  window.setTimeout(() => burst.remove(), 1000);
}

function scheduleBotBiologyAnswer(questionId) {
  if (botQuizTimeout !== null) window.clearTimeout(botQuizTimeout);
  const question = window.BIOLOGY_QUESTIONS[questionId];
  if (!question) throw new Error("The biology question could not be loaded.");
  const answerDelays = { easy: 5000, medium: 4000, hard: 3000 };
  botQuizTimeout = window.setTimeout(() => {
    botQuizTimeout = null;
    if (gameMode !== "bot" || gameOver || quizPendingPlayer !== "b" || quizQuestionId !== questionId) return;
    void submitBiologyAnswer(question.answer);
  }, answerDelays[botDifficulty]);
}

function scheduleBotMove() {
  if (botMoveTimeout !== null) window.clearTimeout(botMoveTimeout);
  botMoveTimeout = window.setTimeout(() => {
    botMoveTimeout = null;
    if (gameMode !== "bot" || gameOver || turn !== "b" || quizPendingPlayer !== null) return;
    const candidates = [];
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if (board[row][col]?.color !== "b") continue;
        for (const move of getLegalMoves(row, col)) {
          candidates.push({ fromRow: row, fromCol: col, move, piece: board[row][col] });
        }
      }
    }
    if (!candidates.length) return;

    const scored = candidates.map(candidate => {
      const target = candidate.move.enPassant
        ? board[candidate.fromRow][candidate.move.col]
        : board[candidate.move.row][candidate.move.col];
      let score = Math.random() * (botDifficulty === "easy" ? 9 : botDifficulty === "medium" ? 4 : 1);
      if (target) score += movePieceValue(target) * (botDifficulty === "hard" ? 2 : 1);
      if (candidate.move.tower) score += 1;
      if (candidate.move.castle) score += botDifficulty === "hard" ? 3 : 1;
      const center = 3.5 - Math.abs(3.5 - candidate.move.col) + 3.5 - Math.abs(3.5 - candidate.move.row);
      score += center * (botDifficulty === "easy" ? .05 : .25);
      const savedBoard = cloneBoard(board);
      const from = candidate.piece;
      board[candidate.fromRow][candidate.fromCol] = null;
      board[candidate.move.row][candidate.move.col] = from;
      if (candidate.move.enPassant) board[candidate.fromRow][candidate.move.col] = null;
      if (candidate.move.castle === "king") {
        board[candidate.move.row][5] = board[candidate.move.row][7];
        board[candidate.move.row][7] = null;
      } else if (candidate.move.castle === "queen") {
        board[candidate.move.row][3] = board[candidate.move.row][0];
        board[candidate.move.row][0] = null;
      } else if (candidate.move.tower) {
        board[candidate.move.row][candidate.move.col] = { type: "t", color: "b" };
      }
      const whiteKing = findKing("w");
      if (whiteKing && isSquareAttacked(whiteKing.row, whiteKing.col, "b")) {
        score += botDifficulty === "hard" ? 4 : 1.5;
      }
      board = savedBoard;
      return { ...candidate, score };
    }).sort((a, b) => b.score - a.score);
    const choice = scored[0];
    makeMove(
      choice.fromRow,
      choice.fromCol,
      choice.move.row,
      choice.move.col,
      choice.move,
      choice.piece.type === "p" && choice.move.row === 0 ? "q" : null
    );
  }, 450);
}

function evaluateGameState() {
  const king = findKing(turn);
  const inCheck = king ? isSquareAttacked(king.row, king.col, turn === "w" ? "b" : "w") : false;
  let hasLegalMove = false;
  for (let row = 0; row < 8 && !hasLegalMove; row++) {
    for (let col = 0; col < 8 && !hasLegalMove; col++) {
      if (board[row][col]?.color === turn && getLegalMoves(row, col).length) hasLegalMove = true;
    }
  }
  if (!hasLegalMove) {
    gameOver = true;
    stopClock();
    if (inCheck) {
      winner = turn === "w" ? "b" : "w";
      showGameOver("Checkmate", `${winner === "w" ? "White" : "Black"} wins`);
    } else {
      winner = null;
      showGameOver("Stalemate", "The game is a draw");
    }
  }
}

function getNotation(moveRecord) {
  const piece = moveRecord.piece;
  if (moveRecord.tower) return `T@${letters[moveRecord.to.col]}${8 - moveRecord.to.row}`;
  if (piece.type === "p") {
    let text = moveRecord.capturedPiece ? letters[moveRecord.from.col] + "x" : "";
    text += letters[moveRecord.to.col] + (8 - moveRecord.to.row);
    if (piece.promoted) text += "=" + piece.promoted.toUpperCase();
    return text;
  }
  if (moveRecord.to.col === 6 && moveRecord.from.col === 4 && piece.type === "k") return "O-O";
  if (moveRecord.to.col === 2 && moveRecord.from.col === 4 && piece.type === "k") return "O-O-O";
  const names = { k: "K", q: "Q", r: "R", b: "B", n: "N", t: "T" };
  return names[piece.type] + (moveRecord.capturedPiece ? "x" : "") + letters[moveRecord.to.col] + (8 - moveRecord.to.row);
}

function movePieceValue(piece) {
  return { p: 1, n: 3, b: 3, r: 5, t: 8, q: 9, k: 100 }[piece.type];
}

function getHighValueTargets(attackingColor, position) {
  const activeBoard = board;
  board = position;
  try {
    const targets = [];
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const target = board[row][col];
        if (target && target.color !== attackingColor && target.type !== "k" &&
            movePieceValue(target) >= 3 && isSquareAttacked(row, col, attackingColor)) {
          targets.push({
            square: `${row}:${col}`,
            type: target.type,
            value: movePieceValue(target)
          });
        }
      }
    }
    return targets;
  } finally {
    board = activeBoard;
  }
}

function getNewHighValueThreats(attackingColor, previousBoard) {
  const previousTargets = getHighValueTargets(attackingColor, previousBoard);
  return getHighValueTargets(attackingColor, board).filter(target =>
    !previousTargets.some(previous =>
      previous.square === target.square && previous.type === target.type
    )
  );
}

function rateMove(moveRecord, givesCheck, endsInCheckmate) {
  const { piece, from, to } = moveRecord;
  const opponent = piece.color === "w" ? "b" : "w";
  const destinationAttacked = isSquareAttacked(to.row, to.col, opponent);
  const destinationDefended = isSquareAttacked(to.row, to.col, piece.color);

  if (moveRecord.tower || moveRecord.enPassant || moveRecord.castle) {
    const detail = moveRecord.tower
      ? "Combines an unmoved bishop and rook into a tower."
      : moveRecord.enPassant
        ? "Captures a pawn en passant."
        : "Moves the king and rook by castling.";
    return { label: "Unique", detail };
  }

  if (endsInCheckmate || (piece.promoted === "q" && givesCheck)) {
    return {
      label: "Brilliant",
      detail: endsInCheckmate
        ? "This move delivered checkmate."
        : "A checking queen promotion creates an immediate threat."
    };
  }
  const newThreats = getNewHighValueThreats(piece.color, moveRecord.snapshot.board);
  const createsFork = newThreats.length >= 2 &&
    newThreats.reduce((value, target) => value + target.value, 0) >= 11 &&
    newThreats.some(target => target.type === "q" || target.type === "r");
  const checkingSacrifice = piece.type !== "p" && piece.type !== "k" &&
    destinationAttacked && !destinationDefended && givesCheck &&
    newThreats.some(target => target.type === "q" || target.type === "r");
  if (createsFork || checkingSacrifice) {
    return {
      label: "Brilliant",
      detail: createsFork
        ? "Creates a fork against multiple valuable pieces."
        : "Sacrifices a piece with check while creating a major counter-threat."
    };
  }
  const startingRow = piece.color === "w" ? 6 : 1;
  if (piece.type === "p" && from.row === startingRow && moveCounts[piece.color] <= 3 &&
        destinationAttacked && !destinationDefended &&
        isPawnAttacking(to.row, to.col, opponent)) {
    return { label: "Strategic", detail: "Offers a pawn as an opening gambit for development and initiative." };
  }
  if (!givesCheck && piece.type !== "k" && destinationAttacked && !destinationDefended) {
    return { label: "Blunder", detail: "The moved piece is left attacked without a defender." };
  }
  if (piece.promoted) {
    return { label: "Great", detail: "Promoting a pawn adds a powerful piece to the board." };
  }
  if (moveRecord.capturedPiece &&
      (moveRecord.capturedPiece.type === "q" ||
       movePieceValue(moveRecord.capturedPiece) >= movePieceValue(piece) + 2)) {
    return { label: "Great", detail: `Wins a valuable ${pieceName(moveRecord.capturedPiece).toLowerCase()}.` };
  }
  if (givesCheck || moveRecord.capturedPiece) {
    return { label: "Basic", detail: givesCheck ? "Puts the opposing king in check." : "Wins a piece or pawn." };
  }
  if ((piece.type === "n" || piece.type === "b") &&
      from.row === (piece.color === "w" ? 7 : 0)) {
    return { label: "Basic", detail: "Develops a minor piece from its starting square." };
  }
  if (piece.type === "p" && [3, 4].includes(to.col)) {
    return { label: "Basic", detail: "A central pawn move helps contest the middle of the board." };
  }
  return { label: "Basic", detail: "A legal move that keeps the game going." };
}

function isPawnAttacking(row, col, byColor) {
  const pawnRow = row - (byColor === "w" ? -1 : 1);
  return [-1, 1].some(offset => {
    const pawn = board[pawnRow]?.[col + offset];
    return pawn?.type === "p" && pawn.color === byColor;
  });
}

function updateStatus() {
  const king = findKing(turn);
  const inCheck = king ? isSquareAttacked(king.row, king.col, turn === "w" ? "b" : "w") : false;
  if (gameOver) {
    statusText.textContent = "Game over";
  } else if (quizPendingPlayer !== null) {
    statusText.textContent = `${quizPendingPlayer === "w" ? "White" : "Black"} answering biology`;
  } else {
    statusText.textContent = `${turn === "w" ? "White" : "Black"} to move${inCheck ? " · Check" : ""}`;
  }
  turnIndicator.className = `turn-dot ${turn === "w" ? "white" : "black"}`;
  document.getElementById("whiteStatus").textContent = gameOver ? (winner === "w" ? "Winner" : "Ready") : (clockRunning && clockOwner === "w" ? (quizPendingPlayer === "w" ? "Quiz" : "Thinking") : "Ready");
  document.getElementById("blackStatus").textContent = gameOver ? (winner === "b" ? "Winner" : "Ready") : (clockRunning && clockOwner === "b" ? (quizPendingPlayer === "b" ? "Quiz" : "Thinking") : "Ready");
  surrenderButton.hidden = gameOver || (gameMode === "online" ? !onlineStarted : !clockRunning);
}

function formatTime(milliseconds) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatAnswerTime(milliseconds) {
  const totalSeconds = milliseconds / 1000;
  return totalSeconds < 60
    ? `${totalSeconds.toFixed(1)} sec`
    : `${Math.floor(totalSeconds / 60)} min ${(totalSeconds % 60).toFixed(1)} sec`;
}

function renderClocks() {
  for (const [color, element] of [["w", whiteClock], ["b", blackClock]]) {
    element.textContent = formatTime(remainingTime[color]);
    element.classList.toggle("active", clockRunning && !gameOver && clockOwner === color);
    element.classList.toggle("low-time", remainingTime[color] <= 10000);
  }
}

function updateClock() {
  if (!clockRunning || gameOver || clockLastTickAt === null) return;
  const now = Date.now();
  remainingTime[clockOwner] = Math.max(0, remainingTime[clockOwner] - (now - clockLastTickAt));
  clockLastTickAt = now;
  renderClocks();
  if (remainingTime[clockOwner] === 0) {
    if (gameMode === "online") return;
    if (botQuizTimeout !== null) window.clearTimeout(botQuizTimeout);
    botQuizTimeout = null;
    gameOver = true;
    winner = clockOwner === "w" ? "b" : "w";
    stopClock();
    selected = null;
    validMoves = [];
    promotionModal.hidden = true;
    biologyQuizModal.hidden = true;
    pendingPromotion = null;
    quizPendingPlayer = null;
    showGameOver("Time's up", `${winner === "w" ? "White" : "Black"} wins on time`);
    render();
  }
}

function stopClock() {
  clockRunning = false;
  clockLastTickAt = null;
}

function openBiologyQuiz(color, questionId, botAnswering = false) {
  const question = window.BIOLOGY_QUESTIONS[questionId];
  if (!question) throw new Error("The biology question could not be loaded.");
  quizPendingPlayer = color;
  quizQuestionId = questionId;
  quizStartedAt = Date.now();
  quizSubmitting = false;
  quizTurnLabel.textContent = botAnswering
    ? `Bio Bot · ${botDifficulty[0].toUpperCase()}${botDifficulty.slice(1)} is answering this checkpoint`
    : `${color === "w" ? "White" : "Black"} must answer correctly to continue`;
  quizQuestionElement.textContent = question.question;
  quizQuestionElement.hidden = botAnswering;
  quizFeedback.textContent = "";
  quizFeedback.classList.remove("correct");
  quizOptions.innerHTML = "";
  quizOptions.hidden = botAnswering;
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-option";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.disabled = botAnswering;
    button.addEventListener("click", () => submitBiologyAnswer(index));
    quizOptions.appendChild(button);
  });
  biologyQuizCard.classList.toggle("flip-black", gameMode === "local" && color === "b");
  biologyQuizModal.hidden = gameMode === "online" && localColor !== color;
  updateStatus();
}

async function submitBiologyAnswer(answerIndex) {
  if (quizPendingPlayer === null || quizSubmitting) return;
  const questionId = quizQuestionId;
  const question = window.BIOLOGY_QUESTIONS[questionId];
  if (!question) throw new Error("The biology question could not be loaded.");

  if (gameMode !== "online") {
    if (answerIndex !== question.answer) {
      quizFeedback.textContent = "Not quite. The clock is still running—try again.";
      return;
    }
    questionAnswerTimeTotalMs[quizPendingPlayer] += Date.now() - quizStartedAt;
    questionsAnswered[quizPendingPlayer]++;
    quizFeedback.textContent = "Correct. The next player's clock is running.";
    quizFeedback.classList.add("correct");
    quizPendingPlayer = null;
    quizQuestionId = null;
    quizStartedAt = null;
    biologyQuizModal.hidden = true;
    clockOwner = turn;
    clockLastTickAt = Date.now();
    render();
    if (gameMode === "bot" && turn === "b") scheduleBotMove();
    return;
  }

  quizSubmitting = true;
  for (const button of quizOptions.querySelectorAll("button")) button.disabled = true;
  try {
    await postOnline(`/api/rooms/${onlineCode}/answer`, {
      token: onlineToken,
      questionId,
      answerIndex
    });
  } catch (error) {
    quizFeedback.textContent = error.message;
  } finally {
    quizSubmitting = false;
    if (quizPendingPlayer !== null) {
      for (const button of quizOptions.querySelectorAll("button")) button.disabled = false;
    }
  }
}

async function postOnline(url, data) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data)
  });
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The online server returned an invalid response.");
  }
  if (!response.ok) throw new Error(result.error || "The online request could not be completed.");
  return result;
}

function openOnlineEvents() {
  onlineEvents?.close();
  const query = new URLSearchParams({ token: onlineToken });
  onlineEvents = new EventSource(`/api/rooms/${onlineCode}/events?${query}`);
  onlineEvents.onmessage = event => {
    try {
      handleOnlineMessage(JSON.parse(event.data));
    } catch (error) {
      console.error("Could not process online game update:", error);
      showGameOver("Connection error", error.message);
    }
  };
  onlineEvents.onerror = () => {
    if (!onlineLobbyModal.hidden) {
      onlineLobbyMessage.textContent = "Connection interrupted. Reconnecting...";
    }
  };
}

function applyOnlineState(message) {
  if (message.turn) turn = message.turn;
  if (message.remainingTime) remainingTime = { ...message.remainingTime };
  if (message.moveCounts) moveCounts = { ...message.moveCounts };
  if (message.questionAnswerTimeTotalMs) questionAnswerTimeTotalMs = { ...message.questionAnswerTimeTotalMs };
  if (message.questionsAnswered) questionsAnswered = { ...message.questionsAnswered };
  if (Object.prototype.hasOwnProperty.call(message, "clockOwner")) clockOwner = message.clockOwner;
  if (Object.prototype.hasOwnProperty.call(message, "gameOver")) gameOver = message.gameOver;
  if (Object.prototype.hasOwnProperty.call(message, "winner")) winner = message.winner;
  if (message.resultTitle === "Resignation" && (message.winner === "w" || message.winner === "b")) {
    resignedColor = message.winner === "w" ? "b" : "w";
  }
  clockRunning = Boolean(message.started !== false && !gameOver && clockOwner);
  clockLastTickAt = clockRunning ? Date.now() : null;
  if (gameOver) stopClock();
}

function applyServerMove(move) {
  const piece = board[move.from.row][move.from.col];
  if (!piece || piece.color !== turn || (move.color && move.color !== piece.color)) {
    throw new Error("Online move does not match the current player.");
  }
  const legalMove = getLegalMoves(move.from.row, move.from.col)
    .find(candidate => candidate.row === move.to.row && candidate.col === move.to.col);
  if (!legalMove) throw new Error("The other player's move is not legal on this board.");
  makeMove(move.from.row, move.from.col, move.to.row, move.to.col, legalMove, move.promotion || null, true);
}

function syncPendingQuiz(pending) {
  if (!pending) {
    quizPendingPlayer = null;
    quizQuestionId = null;
    quizStartedAt = null;
    biologyQuizModal.hidden = true;
    return;
  }
  if (quizPendingPlayer !== pending.player || quizQuestionId !== pending.questionId) {
    openBiologyQuiz(pending.player, pending.questionId);
  }
}

function showOpponentLeft(message) {
  applyOnlineState(message);
  syncPendingQuiz(null);
  winner = localColor;
  gameOver = true;
  stopClock();
  void awardBpointsForMatch();
  showGameOver("Opponent left", "You win—the other player left the party.");
  render();
}

function handleOnlineMessage(message) {
  if (message.unlockedMoves) {
    onlineUnlocks = {
      w: sanitizeUnlockedMoves(message.unlockedMoves.w),
      b: sanitizeUnlockedMoves(message.unlockedMoves.b)
    };
  }
  if (message.profiles) {
    onlineProfiles = { ...onlineProfiles, ...message.profiles };
    const selfProfile = onlineProfiles[localColor];
    if (currentProfile && selfProfile && Number.isSafeInteger(selfProfile.bscore)) {
      currentProfile.bscore = selfProfile.bscore;
      currentProfile.ratedGames = selfProfile.ratedGames;
      updateAccountControls();
      if (message.gameOver) void loadLeaderboard();
    }
    updateBoardPerspective();
  }
  if (message.type === "snapshot") {
    if (message.color) localColor = message.color;
    updateBoardPerspective();
    applyOnlineState(message);
    if (!message.started) {
      onlineLobbyMessage.textContent = message.playersJoined
        ? (isPartyCreator ? "Another player joined. Choose a clock and start." : "Joined. Waiting for the party creator to start.")
        : "Waiting for the other player to join...";
      startOnlineGameButton.disabled = !isPartyCreator || !message.playersJoined;
      lobbyTimeControl.hidden = !isPartyCreator || !message.playersJoined;
      if (message.playersJoined && message.coinFlip) playOnlineCoinFlip(localColor, message.coinFlip);
    } else {
      if (!onlineStarted) {
        coinFlipModal.hidden = true;
        newGame(message.timeLimitSeconds, "online");
        onlineStarted = true;
        if (message.coinFlip) playOnlineCoinFlip(localColor, message.coinFlip);
      }
      for (let index = history.length; index < (message.moves || []).length; index++) {
        applyServerMove(message.moves[index]);
      }
      syncPendingQuiz(message.pendingQuiz);
      applyOnlineState(message);
      if (message.gameOver) {
        void awardBpointsForMatch();
        showGameOver(message.resultTitle || "Game over", message.winner ? `${message.winner === "w" ? "White" : "Black"} wins` : "The game is a draw");
      }
      render();
    }
    return;
  }

  if (message.type === "player-joined") {
    onlineLobbyMessage.textContent = "Another player joined. Flipping the coin...";
    lobbyTimeControl.hidden = !isPartyCreator;
    startOnlineGameButton.disabled = !isPartyCreator;
    return;
  }
  if (message.type === "coin-flip") {
    localColor = message.color;
    updateBoardPerspective();
    playOnlineCoinFlip(localColor, message.coinFlip);
    render();
    return;
  }
  if (message.type === "player-left") {
    onlineLobbyMessage.textContent = "The other player left. Share the code to invite someone else.";
    startOnlineGameButton.disabled = true;
    lobbyTimeControl.hidden = true;
    coinFlipModal.hidden = true;
    if (coinFlipTimeout !== null) window.clearTimeout(coinFlipTimeout);
    activeCoinFlipId = null;
    return;
  }
  if (message.type === "game-start") {
    coinFlipModal.hidden = true;
    onlineStarted = true;
    newGame(message.timeLimitSeconds, "online");
    return;
  }
  if (message.type === "move") {
    if (message.color !== localColor) applyServerMove({ ...message.move, color: message.color });
    applyOnlineState(message);
    syncPendingQuiz(message.pendingQuiz);
    if (message.gameOver) {
      void awardBpointsForMatch();
      showGameOver(message.resultTitle || "Game over", message.winner ? `${message.winner === "w" ? "White" : "Black"} wins` : "The game is a draw");
    }
    render();
    return;
  }
  if (message.type === "clock") {
    applyOnlineState(message);
    if (message.pendingQuiz) syncPendingQuiz(message.pendingQuiz);
    renderClocks();
    updateStatus();
    return;
  }
  if (message.type === "quiz-result") {
    if (!message.correct) {
      quizSubmitting = false;
      quizFeedback.textContent = "Not quite. The clock is still running—try again.";
      for (const button of quizOptions.querySelectorAll("button")) button.disabled = false;
      return;
    }
    applyOnlineState(message);
    syncPendingQuiz(null);
    render();
    return;
  }
  if (message.type === "timeout") {
    applyOnlineState(message);
    syncPendingQuiz(null);
    void awardBpointsForMatch();
    showGameOver("Time's up", `${winner === "w" ? "White" : "Black"} wins on time`);
    render();
    return;
  }
  if (message.type === "resign") {
    applyOnlineState(message);
    syncPendingQuiz(null);
    void awardBpointsForMatch();
    showGameOver(
      "Resignation",
      winner === localColor ? "You win—your opponent resigned." : "You resigned. Your opponent wins."
    );
    render();
    return;
  }
  if (message.type === "opponent-left") {
    showOpponentLeft(message);
  }
}

function updateLobbyForHost(code) {
  startScreen.hidden = true;
  onlineLobbyModal.hidden = false;
  startOnlineGameButton.hidden = false;
  partyCodeWrap.hidden = false;
  partyCodeDisplay.textContent = code;
  lobbyTimeControl.hidden = true;
  startOnlineGameButton.disabled = true;
  onlineLobbyMessage.textContent = "Waiting for the other player to join...";
  lobbyError.textContent = "";
}

function updateLobbyForJoiner() {
  startScreen.hidden = true;
  onlineLobbyModal.hidden = false;
  startOnlineGameButton.hidden = false;
  partyCodeWrap.hidden = true;
  lobbyTimeControl.hidden = true;
  startOnlineGameButton.disabled = true;
  onlineLobbyMessage.textContent = "Joined. Waiting for the party creator to start.";
  lobbyError.textContent = "";
}

function playOnlineCoinFlip(color, coinFlip) {
  if (!coinFlip || !coinFlip.id || activeCoinFlipId === coinFlip.id) return;
  activeCoinFlipId = coinFlip.id;
  localColor = color;
  updateBoardPerspective();
  coinFlipVisual.classList.remove("flipping", "coin-white", "coin-black");
  coinFlipVisual.textContent = "♞";
  coinFlipTitle.textContent = "Flipping for colors...";
  coinFlipMessage.textContent = "The coin toss will decide which side you play.";
  coinFlipContinueButton.hidden = true;
  coinFlipModal.hidden = false;

  const revealColor = () => {
    coinFlipVisual.classList.remove("flipping");
    coinFlipVisual.classList.add(color === "w" ? "coin-white" : "coin-black");
    coinFlipVisual.textContent = symbols[color].k;
    const colorName = color === "w" ? "White" : "Black";
    coinFlipTitle.textContent = `You are ${colorName}`;
    coinFlipMessage.textContent = isPartyCreator
      ? `White moves first. Choose the time control, then start the game.`
      : onlineStarted
        ? `You will play as ${colorName}. White moves first; the game is underway.`
      : `You will play as ${colorName}. White moves first; the party creator will start the game.`;
    coinFlipContinueButton.hidden = false;
    coinFlipTimeout = null;
  };
  const startFlip = () => {
    coinFlipVisual.classList.add("flipping");
    coinFlipTimeout = window.setTimeout(revealColor, 2200);
  };
  const delay = Math.max(0, coinFlip.startAt - Date.now());
  coinFlipTimeout = window.setTimeout(startFlip, delay);
}

async function createParty() {
  onlineMenuError.textContent = "";
  try {
    const result = await postOnline("/api/rooms", {
      sessionToken: accountSessionToken,
      unlockedMoves: getCurrentWallet().unlockedMoves
    });
    onlineCode = result.code;
    onlineToken = result.token;
    localColor = result.color;
    gameMode = "online";
    onlineStarted = false;
    isPartyCreator = true;
    onlineUnlocks = { w: [], b: [] };
    onlineProfiles = { w: null, b: null };
    updateLobbyForHost(result.code);
    openOnlineEvents();
  } catch (error) {
    onlineMenuError.textContent = error.message;
  }
}

async function joinParty() {
  onlineMenuError.textContent = "";
  const code = partyCodeInput.value.trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(code)) {
    onlineMenuError.textContent = "Enter the 6-character party code.";
    return;
  }
  try {
    const result = await postOnline(`/api/rooms/${code}/join`, {
      sessionToken: accountSessionToken,
      unlockedMoves: getCurrentWallet().unlockedMoves
    });
    onlineCode = result.code;
    onlineToken = result.token;
    localColor = result.color;
    gameMode = "online";
    onlineStarted = false;
    isPartyCreator = false;
    onlineUnlocks = { w: [], b: [] };
    onlineProfiles = { w: null, b: null };
    updateLobbyForJoiner();
    playOnlineCoinFlip(localColor, result.coinFlip);
    openOnlineEvents();
  } catch (error) {
    onlineMenuError.textContent = error.message;
  }
}

function setMatchmakingSearching(searching) {
  matchmakingButton.hidden = searching;
  cancelMatchmakingButton.hidden = !searching;
  matchTimeControlSelect.disabled = searching;
}

function enterMatchedGame(match) {
  if (gameMode === "online" && onlineCode === match.code && onlineToken === match.token) return;
  matchmakingAttemptId++;
  matchmakingEvents?.close();
  matchmakingEvents = null;
  setMatchmakingSearching(false);
  matchmakingStatus.textContent = "Match found. Connecting...";
  onlineCode = match.code;
  onlineToken = match.token;
  localColor = match.color;
  gameMode = "online";
  onlineStarted = false;
  isPartyCreator = false;
  onlineProfiles = { w: null, b: null };
  onlineUnlocks = { w: [], b: [] };
  updateLobbyForJoiner();
  onlineLobbyMessage.textContent = "Match found. Starting your game...";
  startOnlineGameButton.hidden = true;
  openOnlineEvents();
}

async function startMatchmaking() {
  if (!accountSessionToken) {
    matchmakingStatus.textContent = "Log in or sign up before finding a match.";
    showAuthPanel("login");
    return;
  }
  const attemptId = ++matchmakingAttemptId;
  setMatchmakingSearching(true);
  matchmakingStatus.textContent = "Connecting to matchmaking...";
  matchmakingEvents?.close();
  matchmakingEvents = new EventSource(`/api/matchmaking/events?token=${encodeURIComponent(accountSessionToken)}`);
  const source = matchmakingEvents;
  let joinedQueue = false;
  source.onmessage = async event => {
    let message;
    try {
      message = JSON.parse(event.data);
    } catch (error) {
      console.error("Could not read matchmaking update:", error);
      matchmakingStatus.textContent = "Received an invalid matchmaking update.";
      source.close();
      setMatchmakingSearching(false);
      return;
    }
    if (attemptId !== matchmakingAttemptId) return;
    if (message.type === "ready" && !joinedQueue) {
      joinedQueue = true;
      try {
        const result = await postOnline("/api/matchmaking/join", {
          sessionToken: accountSessionToken,
          timeLimitSeconds: Number(matchTimeControlSelect.value)
        });
        if (attemptId !== matchmakingAttemptId) return;
        if (result.status === "matched") enterMatchedGame(result.match);
        else matchmakingStatus.textContent = "Looking for an opponent with the same time control...";
      } catch (error) {
        matchmakingStatus.textContent = error.message;
        source.close();
        if (matchmakingEvents === source) matchmakingEvents = null;
        setMatchmakingSearching(false);
      }
      return;
    }
    if (message.type === "queued") {
      matchmakingStatus.textContent = "Looking for an opponent with the same time control...";
    } else if (message.type === "matched") {
      enterMatchedGame(message);
    } else if (message.type === "cancelled") {
      matchmakingStatus.textContent = "Search cancelled.";
      setMatchmakingSearching(false);
    }
  };
  source.onerror = () => {
    if (attemptId !== matchmakingAttemptId) return;
    matchmakingStatus.textContent = "Matchmaking connection lost. Please try again.";
    source.close();
    if (matchmakingEvents === source) matchmakingEvents = null;
    setMatchmakingSearching(false);
  };
}

async function cancelMatchmaking() {
  matchmakingAttemptId++;
  matchmakingEvents?.close();
  matchmakingEvents = null;
  setMatchmakingSearching(false);
  matchmakingStatus.textContent = "Cancelling search...";
  try {
    await postOnline("/api/matchmaking/cancel", { sessionToken: accountSessionToken });
    matchmakingStatus.textContent = "Search cancelled.";
  } catch (error) {
    matchmakingStatus.textContent = error.message;
  }
}

async function startOnlineGame() {
  startOnlineGameButton.disabled = true;
  lobbyError.textContent = "";
  try {
    await postOnline(`/api/rooms/${onlineCode}/start`, {
      token: onlineToken,
      timeLimitSeconds: Number(onlineTimeControlSelect.value)
    });
  } catch (error) {
    lobbyError.textContent = error.message;
    startOnlineGameButton.disabled = false;
  }
}

async function submitOnlineMove(moveRecord) {
  const move = {
    from: moveRecord.from,
    to: moveRecord.to,
    promotion: moveRecord.piece.promoted || null,
    castle: moveRecord.castle || null,
    tower: Boolean(moveRecord.tower)
  };
  const result = gameOver ? { title: gameOverTitle.textContent, winner } : null;
  try {
    await postOnline(`/api/rooms/${onlineCode}/move`, { token: onlineToken, move, result });
  } catch (error) {
    if (/clock reached zero/i.test(error.message)) {
      gameOver = true;
      winner = clockOwner === "w" ? "b" : "w";
      stopClock();
      showGameOver("Time's up", `${winner === "w" ? "White" : "Black"} wins on time`);
    } else {
      gameOver = true;
      stopClock();
      showGameOver("Online move failed", error.message);
    }
    render();
  }
}

async function surrender() {
  if (gameOver) return;
  surrenderButton.disabled = true;
  quizSurrenderButton.disabled = true;

  if (gameMode === "online") {
    try {
      await postOnline(`/api/rooms/${onlineCode}/resign`, { token: onlineToken });
    } catch (error) {
      statusText.textContent = `Surrender failed: ${error.message}`;
      surrenderButton.disabled = false;
      quizSurrenderButton.disabled = false;
    }
    return;
  }

  if (botMoveTimeout !== null) window.clearTimeout(botMoveTimeout);
  if (botQuizTimeout !== null) window.clearTimeout(botQuizTimeout);
  botMoveTimeout = null;
  botQuizTimeout = null;
  const resigningColor = gameMode === "bot" ? "w" : quizPendingPlayer || turn;
  resignedColor = resigningColor;
  winner = resigningColor === "w" ? "b" : "w";
  gameOver = true;
  stopClock();
  selected = null;
  validMoves = [];
  pendingPromotion = null;
  quizPendingPlayer = null;
  quizQuestionId = null;
  quizStartedAt = null;
  promotionModal.hidden = true;
  biologyQuizModal.hidden = true;
  showGameOver("Resignation", `${winner === "w" ? "White" : "Black"} wins by resignation`);
  render();
}

async function leaveOnlineParty() {
  if (onlineCode && onlineToken) {
    try {
      await postOnline(`/api/rooms/${onlineCode}/leave`, { token: onlineToken });
    } catch (error) {
      const message = `Unable to return home from the online game: ${error.message}`;
      if (!onlineLobbyModal.hidden) {
        lobbyError.textContent = error.message;
      } else if (!gameReviewModal.hidden) {
        gameReviewModal.querySelector(".review-disclaimer").textContent = message;
      } else if (!gameOverModal.hidden) {
        gameOverText.textContent = message;
      } else {
        showGameOver("Connection error", message);
      }
      return;
    }
  }
  onlineEvents?.close();
  onlineEvents = null;
  onlineCode = null;
  onlineToken = null;
  localColor = null;
  onlineUnlocks = { w: [], b: [] };
  onlineProfiles = { w: null, b: null };
  onlineStarted = false;
  isPartyCreator = false;
  activeCoinFlipId = null;
  if (coinFlipTimeout !== null) window.clearTimeout(coinFlipTimeout);
  coinFlipTimeout = null;
  gameMode = "local";
  onlineLobbyModal.hidden = true;
  coinFlipModal.hidden = true;
  gameOverModal.hidden = true;
  gameReviewModal.hidden = true;
  biologyQuizModal.hidden = true;
  onlineMenu.hidden = true;
  modePicker.hidden = false;
  startScreen.hidden = false;
  stopClock();
}

function openTimeControl() {
  if (gameMode === "online") {
    leaveOnlineParty();
    return;
  }
  stopClock();
  gameOverModal.hidden = true;
  gameReviewModal.hidden = true;
  promotionModal.hidden = true;
  biologyQuizModal.hidden = true;
  startScreen.hidden = true;
  timeControlModal.hidden = false;
  renderClocks();
  updateStatus();
}

function renderHistory() {
  if (!history.length) {
    historyList.innerHTML = '<div class="empty-history"><span class="empty-icon">♟</span><p>No moves yet</p></div>';
  } else {
    historyList.innerHTML = "";
    for (let i = 0; i < history.length; i += 2) {
      const row = document.createElement("div");
      row.className = "move-row";
      row.innerHTML = `<span class="move-number">${i / 2 + 1}.</span>
        <span class="move-name">${history[i]?.notation || ""}</span>
        <span class="move-name">${history[i + 1]?.notation || ""}</span>`;
      historyList.appendChild(row);
    }
  }
  moveCount.textContent = `${history.length} ${history.length === 1 ? "move" : "moves"}`;
  historyList.scrollTop = historyList.scrollHeight;
}

function renderCaptured() {
  whiteCaptured.textContent = captured.w.map(piece => symbols.b[piece.type]).join("");
  blackCaptured.textContent = captured.b.map(piece => symbols.w[piece.type]).join("");
}

function showGameOver(title, text) {
  gameOverTitle.textContent = title;
  gameOverText.textContent = text;
  reviewGameButton.hidden = history.length === 0;
  gameOverModal.hidden = false;
  if (gameMode !== "online") void awardBpointsForMatch();
  if (gameMode === "bot") void updateBotBscore();
}

function showGameReview() {
  reviewScores.innerHTML = "";
  reviewMoveList.innerHTML = "";

  for (const [color, label] of [["w", "White"], ["b", "Black"]]) {
    const score = document.createElement("div");
    score.className = "review-score";
    const heading = document.createElement("strong");
    heading.textContent = `${label}${gameMode === "online" && localColor === color ? " (You)" : ""}`;
    const result = document.createElement("span");
    result.textContent = questionsAnswered[color] === 0
      ? "No checkpoints answered yet"
      : `Average solve time: ${formatAnswerTime(questionAnswerTimeTotalMs[color] / questionsAnswered[color])} · Total: ${formatAnswerTime(questionAnswerTimeTotalMs[color])}`;
    score.append(heading, result);
    reviewScores.appendChild(score);
  }

  if (!history.length) {
    const empty = document.createElement("p");
    empty.className = "review-empty";
    empty.textContent = "No moves were recorded in this match.";
    reviewMoveList.appendChild(empty);
  }

  history.forEach((move, index) => {
    const item = document.createElement("article");
    item.className = "review-move";
    const heading = document.createElement("div");
    heading.className = "review-move-heading";
    const notation = document.createElement("strong");
    notation.textContent = `${Math.floor(index / 2) + 1}${index % 2 === 0 ? "." : "..."} ${move.piece.color === "w" ? "White" : "Black"} · ${move.notation}`;
    const grade = document.createElement("span");
    grade.className = `move-grade grade-${(move.quality?.label || "Basic").toLowerCase()}`;
    grade.textContent = move.quality?.label === "Strategic"
      ? "📖 Strategic"
      : move.quality?.label || "Basic";
    const detail = document.createElement("p");
    detail.textContent = move.quality?.detail || "Move quality estimate unavailable.";
    heading.append(notation, grade);
    item.append(heading, detail);
    reviewMoveList.appendChild(item);
  });

  gameOverModal.hidden = true;
  gameReviewModal.hidden = false;
}

function undo() {
  if (!history.length) return;
  const move = history.pop();
  stopClock();
  board = cloneBoard(move.snapshot.board);
  turn = move.snapshot.turn;
  enPassant = move.snapshot.enPassant;
  lastMove = move.snapshot.lastMove;
  captured = { w: [...move.snapshot.captured.w], b: [...move.snapshot.captured.b] };
  gameOver = move.snapshot.gameOver;
  remainingTime = { ...move.snapshot.remainingTime };
  winner = move.snapshot.winner;
  clockOwner = move.snapshot.clockOwner;
  moveCounts = { ...move.snapshot.moveCounts };
  questionAnswerTimeTotalMs = { ...move.snapshot.questionAnswerTimeTotalMs };
  questionsAnswered = { ...move.snapshot.questionsAnswered };
  clockRunning = move.snapshot.clockRunning;
  clockLastTickAt = clockRunning ? Date.now() : null;
  selected = null;
  validMoves = [];
  gameOverModal.hidden = true;
  render();
}

function openMainMenu() {
  if (gameMode === "online") {
    leaveOnlineParty();
    return;
  }
  if (botMoveTimeout !== null) window.clearTimeout(botMoveTimeout);
  if (botQuizTimeout !== null) window.clearTimeout(botQuizTimeout);
  botMoveTimeout = null;
  botQuizTimeout = null;
  stopClock();
  gameOverModal.hidden = true;
  gameReviewModal.hidden = true;
  promotionModal.hidden = true;
  biologyQuizModal.hidden = true;
  timeControlModal.hidden = true;
  onlineLobbyModal.hidden = true;
  onlineMenu.hidden = true;
  modePicker.hidden = false;
  startScreen.hidden = false;
  document.querySelector(".start-modal").scrollTop = 0;
  matchmakingStatus.textContent = "";
}

function goHomeAfterGame() {
  if (gameMode === "online") {
    leaveOnlineParty();
    return;
  }
  openMainMenu();
}

function newGame(durationSeconds, mode = "local") {
  if (botMoveTimeout !== null) window.clearTimeout(botMoveTimeout);
  if (botQuizTimeout !== null) window.clearTimeout(botQuizTimeout);
  botMoveTimeout = null;
  botQuizTimeout = null;
  board = initialBoard();
  turn = "w";
  selected = null;
  validMoves = [];
  history = [];
  captured = { w: [], b: [] };
  enPassant = null;
  lastMove = null;
  gameOver = false;
  pendingPromotion = null;
  winner = null;
  resignedColor = null;
  gameMode = mode;
  localMatchId = createMatchId();
  if (mode !== "online") onlineUnlocks = { w: [], b: [] };
  if (mode === "local") {
    localColor = null;
    isPartyCreator = false;
  }
  moveCounts = { w: 0, b: 0 };
  questionAnswerTimeTotalMs = { w: 0, b: 0 };
  questionsAnswered = { w: 0, b: 0 };
  quizPendingPlayer = null;
  quizQuestionId = null;
  quizStartedAt = null;
  quizSubmitting = false;
  surrenderButton.disabled = false;
  quizSurrenderButton.disabled = false;
  clockOwner = "w";
  const selectedDuration = durationSeconds || Number(timeControlSelect.value);
  remainingTime = { w: selectedDuration * 1000, b: selectedDuration * 1000 };
  clockRunning = durationSeconds !== undefined;
  clockLastTickAt = clockRunning ? Date.now() : null;
  startScreen.hidden = true;
  onlineLobbyModal.hidden = true;
  timeControlModal.hidden = true;
  biologyQuizModal.hidden = true;
  promotionModal.hidden = true;
  gameOverModal.hidden = true;
  gameReviewModal.hidden = true;
  render();
}

undoButton.addEventListener("click", undo);
surrenderButton.addEventListener("click", surrender);
quizSurrenderButton.addEventListener("click", surrender);
newGameButton.addEventListener("click", openMainMenu);
sameDeviceButton.addEventListener("click", () => {
  gameMode = "local";
  localColor = null;
  timeControlSelect.value = botTimeControlSelect.value;
  startScreen.hidden = true;
  timeControlModal.hidden = false;
});
onlineModeButton.addEventListener("click", () => {
  modePicker.hidden = true;
  onlineMenu.hidden = false;
  onlineMenuError.textContent = "";
});
document.getElementById("backToModesButton").addEventListener("click", () => {
  onlineMenu.hidden = true;
  modePicker.hidden = false;
});
createPartyButton.addEventListener("click", createParty);
joinPartyButton.addEventListener("click", joinParty);
partyCodeInput.addEventListener("keydown", event => {
  if (event.key === "Enter") joinParty();
});
copyPartyCodeButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(onlineCode);
    copyPartyCodeButton.textContent = "Copied";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(partyCodeDisplay);
    selection.removeAllRanges();
    selection.addRange(range);
    document.execCommand("copy");
    copyPartyCodeButton.textContent = "Code selected";
  }
});
startOnlineGameButton.addEventListener("click", startOnlineGame);
document.getElementById("leavePartyButton").addEventListener("click", leaveOnlineParty);
coinFlipContinueButton.addEventListener("click", () => {
  coinFlipModal.hidden = true;
});
startGameButton.addEventListener("click", () => newGame(Number(timeControlSelect.value), "local"));
playBotButton.addEventListener("click", () => {
  botDifficulty = botDifficultySelect.value;
  newGame(Number(botTimeControlSelect.value), "bot");
});
matchmakingButton.addEventListener("click", startMatchmaking);
cancelMatchmakingButton.addEventListener("click", cancelMatchmaking);
buyCastleButton.addEventListener("click", () => purchaseUniqueMove("castle"));
buyTowerButton.addEventListener("click", () => purchaseUniqueMove("tower"));
sortBscoreButton.addEventListener("click", () => setLeaderboardSort("bscore"));
sortBpointsButton.addEventListener("click", () => setLeaderboardSort("bpoints"));
signInButton.addEventListener("click", () => showAuthPanel("login"));
signUpButton.addEventListener("click", () => showAuthPanel("register"));
loginTabButton.addEventListener("click", () => showAuthPanel("login"));
registerTabButton.addEventListener("click", () => showAuthPanel("register"));
document.getElementById("closeAuthButton").addEventListener("click", () => {
  authPanel.hidden = true;
  authError.textContent = "";
});
loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  authError.textContent = "";
  const form = new FormData(loginForm);
  try {
    const result = await accountRequest("/api/account/login", {
      username: form.get("username"),
      password: form.get("password")
    });
    applyAccountSession(result);
    loginForm.reset();
  } catch (error) {
    authError.textContent = error.message;
  }
});
registerForm.addEventListener("submit", async event => {
  event.preventDefault();
  authError.textContent = "";
  const form = new FormData(registerForm);
  try {
    const result = await accountRequest("/api/account/register", {
      username: form.get("username"),
      password: form.get("password"),
      avatarPreset: document.getElementById("registerAvatarPreset").value,
      avatarDataUrl: registerAvatarDataUrl || undefined
    });
    applyAccountSession(result);
    registerForm.reset();
  } catch (error) {
    authError.textContent = error.message;
  }
});
document.getElementById("registerAvatarUpload").addEventListener("change", async event => {
  authError.textContent = "";
  try {
    registerAvatarDataUrl = await readAvatarFile(event.target.files[0]);
  } catch (error) {
    registerAvatarDataUrl = null;
    event.target.value = "";
    authError.textContent = error.message;
  }
});
profileAvatarPreset.addEventListener("change", () => {
  profileAvatarDataUrl = null;
  profileAvatarUpload.value = "";
  updateProfileAvatarPreview(null);
});
profileAvatarUpload.addEventListener("change", async event => {
  profileError.textContent = "";
  try {
    profileAvatarDataUrl = await readAvatarFile(event.target.files[0]);
    if (profileAvatarDataUrl) updateProfileAvatarPreview(profileAvatarDataUrl);
  } catch (error) {
    profileAvatarDataUrl = null;
    event.target.value = "";
    profileError.textContent = error.message;
  }
});
saveProfileButton.addEventListener("click", async () => {
  profileError.textContent = "";
  try {
    const result = await accountRequest("/api/account/profile", {
      sessionToken: accountSessionToken,
      avatarPreset: profileAvatarPreset.value,
      avatarDataUrl: profileAvatarDataUrl || undefined
    });
    currentProfile = result.user;
    profileAvatarDataUrl = null;
    profileAvatarUpload.value = "";
    updateAccountControls();
    void loadLeaderboard();
    render();
  } catch (error) {
    profileError.textContent = error.message;
  }
});
logOutButton.addEventListener("click", async () => {
  profileError.textContent = "";
  try {
    await accountRequest("/api/account/logout", { sessionToken: accountSessionToken });
    accountSessionToken = null;
    currentProfile = null;
    window.localStorage.removeItem("biochessSessionToken");
    updateAccountControls();
    void loadLeaderboard();
    render();
  } catch (error) {
    profileError.textContent = error.message;
  }
});
playAgainButton.addEventListener("click", openTimeControl);
homeButton.addEventListener("click", goHomeAfterGame);
reviewHomeButton.addEventListener("click", goHomeAfterGame);
reviewGameButton.addEventListener("click", showGameReview);
document.getElementById("closeGameReviewButton").addEventListener("click", () => {
  gameReviewModal.hidden = true;
  gameOverModal.hidden = false;
});

board = initialBoard();
timeControlModal.hidden = true;
onlineLobbyModal.hidden = true;
startScreen.hidden = false;
render();
restoreAccountSession();
void loadLeaderboard();
window.setInterval(updateClock, 100);
