const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const biologyQuestions = require("./biology-questions.js");

const port = Number(process.env.PORT) || 3000;
const rooms = new Map();
const dataDirectory = path.join(__dirname, "data");
const avatarsDirectory = path.join(dataDirectory, "avatars");
const usersFile = path.join(dataDirectory, "users.json");
const users = loadUsers();
const sessions = new Map();
const matchmakingQueues = new Map();
const matchmakingStreams = new Map();
const allowedTimeControls = [60, 180, 300, 600, 900, 1800, 3600];
const uniqueMovePrices = { castle: 6, tower: 10 };
const initialBscore = 1200;
const ratingKFactor = 32;
const botBscores = { easy: 600, medium: 1200, hard: 1800 };
const publicFiles = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
  ["/game.js", ["game.js", "text/javascript; charset=utf-8"]],
  ["/biology-questions.js", ["biology-questions.js", "text/javascript; charset=utf-8"]],
  ["/assets/biochess-logo.svg", ["assets/biochess-logo.svg", "image/svg+xml"]],
  ["/assets/tower-white.png", ["assets/tower-white.png", "image/png"]],
  ["/assets/tower-black.png", ["assets/tower-black.png", "image/png"]]
]);

function loadUsers() {
  try {
    const records = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "users.json"), "utf8"));
    if (!Array.isArray(records)) throw new Error("Stored account data is invalid.");
    return records;
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw new Error(`Could not load Biochess accounts: ${error.message}`);
  }
}

function saveUsers() {
  fs.mkdirSync(dataDirectory, { recursive: true });
  const temporaryFile = `${usersFile}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(users, null, 2), { mode: 0o600 });
  fs.renameSync(temporaryFile, usersFile);
}

function publicProfile(user) {
  return {
    username: user.username,
    avatarPreset: user.avatarPreset,
    avatarUrl: user.avatarUrl,
    bpoints: Number.isSafeInteger(user.bpoints) && user.bpoints >= 0 ? user.bpoints : 0,
    bscore: getBscore(user),
    ratedGames: getRatedGames(user),
    unlockedMoves: sanitizeUnlockedMoves(user.unlockedMoves)
  };
}

function publicGameProfile(user) {
  return {
    username: user.username,
    avatarPreset: user.avatarPreset,
    avatarUrl: user.avatarUrl,
    bscore: getBscore(user),
    ratedGames: getRatedGames(user),
    unlockedMoves: sanitizeUnlockedMoves(user.unlockedMoves)
  };
}

function getBscore(user) {
  return Number.isSafeInteger(user?.bscore) && user.bscore >= 0 ? user.bscore : initialBscore;
}

function getRatedGames(user) {
  return Number.isSafeInteger(user?.ratedGames) && user.ratedGames >= 0 ? user.ratedGames : 0;
}

function updateBscore(user, opponentBscore, score) {
  const expectedScore = 1 / (1 + 10 ** ((opponentBscore - getBscore(user)) / 400));
  user.bscore = Math.max(0, Math.round(getBscore(user) + ratingKFactor * (score - expectedScore)));
  user.ratedGames = getRatedGames(user) + 1;
}

function applyRoomRatings(room) {
  if (room.ratingsApplied) return;
  const white = room.players.w;
  const black = room.players.b;
  if (!white?.userId || !black?.userId || white.userId === black.userId) {
    room.ratingsApplied = true;
    return;
  }
  const whiteUser = users.find(user => user.id === white.userId);
  const blackUser = users.find(user => user.id === black.userId);
  if (!whiteUser || !blackUser) {
    room.ratingsApplied = true;
    return;
  }

  const whiteBefore = getBscore(whiteUser);
  const blackBefore = getBscore(blackUser);
  const whiteScore = room.winner === "w" ? 1 : room.winner === "b" ? 0 : 0.5;
  updateBscore(whiteUser, blackBefore, whiteScore);
  updateBscore(blackUser, whiteBefore, 1 - whiteScore);
  white.profile = publicGameProfile(whiteUser);
  black.profile = publicGameProfile(blackUser);
  saveUsers();
  room.ratingsApplied = true;
}

function sanitizeUnlockedMoves(moves) {
  return Array.isArray(moves)
    ? [...new Set(moves.filter(move => Object.prototype.hasOwnProperty.call(uniqueMovePrices, move)))]
    : [];
}

function playerUnlockedMoves(player) {
  return player?.profile ? sanitizeUnlockedMoves(player.profile.unlockedMoves) : sanitizeUnlockedMoves(player?.unlockedMoves);
}

function getSession(token) {
  const userId = sessions.get(token);
  return userId ? users.find(user => user.id === userId) || null : null;
}

function createSession(user) {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, user.id);
  return { sessionToken: token, user: publicProfile(user) };
}

function validateCredentials(username, password) {
  if (typeof username !== "string" || !/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
    throw Object.assign(new Error("Username must be 3–20 letters, numbers, or underscores."), { status: 400 });
  }
  if (typeof password !== "string" || password.length < 8 || password.length > 128) {
    throw Object.assign(new Error("Password must be 8–128 characters."), { status: 400 });
  }
}

function saveAvatar(dataUrl) {
  if (typeof dataUrl !== "string" || dataUrl.length > 1_500_000) {
    throw Object.assign(new Error("Profile image is too large (maximum 1 MB)."), { status: 400 });
  }
  const match = dataUrl.match(/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) throw Object.assign(new Error("Choose a PNG, JPEG, or WebP profile image."), { status: 400 });
  const mime = match[1] === "jpeg" ? "image/jpeg" : `image/${match[1]}`;
  const contents = Buffer.from(match[2], "base64");
  if (contents.length > 1_000_000) {
    throw Object.assign(new Error("Profile image is too large (maximum 1 MB)."), { status: 400 });
  }
  const validSignature = mime === "image/png"
    ? contents.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
    : mime === "image/jpeg"
      ? contents[0] === 255 && contents[1] === 216 && contents[2] === 255
      : contents.toString("ascii", 0, 4) === "RIFF" && contents.toString("ascii", 8, 12) === "WEBP";
  if (!validSignature) throw Object.assign(new Error("The selected file is not a valid image."), { status: 400 });
  const extension = mime === "image/jpeg" ? "jpg" : match[1];
  const fileName = `${crypto.randomUUID()}.${extension}`;
  fs.mkdirSync(avatarsDirectory, { recursive: true });
  fs.writeFileSync(path.join(avatarsDirectory, fileName), contents, { flag: "wx", mode: 0o644 });
  return `/api/avatars/${fileName}`;
}

function sendJson(response, status, value) {
  response.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(value));
}

function broadcast(room, message) {
  const data = `data: ${JSON.stringify(message)}\n\n`;
  for (const player of Object.values(room.players)) {
    if (player) {
      for (const response of player.streams) {
        response.write(data);
      }
    }
  }
}

function sendToPlayer(room, color, message) {
  const player = room.players[color];
  if (!player) return;
  const data = `data: ${JSON.stringify(message)}\n\n`;
  for (const response of player.streams) response.write(data);
}

function roomUnlocks(room) {
  return {
    w: playerUnlockedMoves(room.players.w),
    b: playerUnlockedMoves(room.players.b)
  };
}

function getRoomSnapshot(room, color) {
  return {
    type: "snapshot",
    color,
    started: room.started,
    timeLimitSeconds: room.timeLimitSeconds,
    playersJoined: Boolean(room.players.w && room.players.b),
    profiles: {
      w: room.players.w?.profile || null,
      b: room.players.b?.profile || null
    },
    unlockedMoves: roomUnlocks(room),
    coinFlip: room.coinFlip ? { ...room.coinFlip } : null,
    turn: room.turn,
    clockOwner: room.clockOwner,
    remainingTime: { ...room.remainingTime },
    moveCounts: { ...room.moveCounts },
    questionAnswerTimeTotalMs: { ...room.questionAnswerTimeTotalMs },
    questionsAnswered: { ...room.questionsAnswered },
    moves: room.moves.map(move => ({ ...move, from: { ...move.from }, to: { ...move.to } })),
    pendingQuiz: room.pendingQuiz,
    gameOver: room.gameOver,
    winner: room.winner,
    resultTitle: room.resultTitle
  };
}

function createRoom(profile = null, guestUnlocks = [], userId = null) {
  let code;
  do {
    code = crypto.randomBytes(3).toString("hex").toUpperCase();
  } while (rooms.has(code));

  const token = crypto.randomBytes(24).toString("hex");
  const room = {
    code,
    creatorToken: token,
    players: {
      w: { token, streams: [], profile, userId, unlockedMoves: profile ? profile.unlockedMoves : sanitizeUnlockedMoves(guestUnlocks) },
      b: null
    },
    coinFlip: null,
    createdAt: Date.now(),
    started: false,
    timeLimitSeconds: null,
    turn: "w",
    clockOwner: null,
    remainingTime: { w: 0, b: 0 },
    moveCounts: { w: 0, b: 0 },
    questionAnswerTimeTotalMs: { w: 0, b: 0 },
    questionsAnswered: { w: 0, b: 0 },
    moves: [],
    pendingQuiz: null,
    lastClockAt: null,
    lastClockBroadcastAt: 0,
    lastHeartbeatAt: Date.now(),
    gameOver: false,
    winner: null,
    resultTitle: null,
    ratingsApplied: false
  };
  rooms.set(code, room);
  return { room, token };
}

function getAuthenticatedRoom(url, body) {
  const match = url.pathname.match(/^\/api\/rooms\/([A-Z0-9]{6})(?:\/(join|events|start|move|answer|leave|resign))?$/);
  if (!match) return null;
  const room = rooms.get(match[1]);
  if (!room) return { error: "Party not found. Check the code and try again.", status: 404 };
  const token = body.token || url.searchParams.get("token");
  const color = ["w", "b"].find(side => room.players[side] && room.players[side].token === token);
  if (!color) return { error: "This party link is not valid. Rejoin using the party code.", status: 403 };
  return { room, color, action: match[2] || "" };
}

function syncClock(room) {
  if (!room.started || room.gameOver || !room.clockOwner || room.lastClockAt === null) return false;
  const now = Date.now();
  room.remainingTime[room.clockOwner] = Math.max(0, room.remainingTime[room.clockOwner] - (now - room.lastClockAt));
  room.lastClockAt = now;
  if (room.remainingTime[room.clockOwner] === 0) {
    room.winner = room.clockOwner === "w" ? "b" : "w";
    room.resultTitle = "Time's up";
    room.gameOver = true;
    room.clockOwner = null;
    room.lastClockAt = null;
    applyRoomRatings(room);
    return true;
  }
  return false;
}

function roomState(room) {
  return {
    turn: room.turn,
    clockOwner: room.clockOwner,
    remainingTime: { ...room.remainingTime },
    moveCounts: { ...room.moveCounts },
    questionAnswerTimeTotalMs: { ...room.questionAnswerTimeTotalMs },
    questionsAnswered: { ...room.questionsAnswered },
    profiles: {
      w: room.players.w?.profile || null,
      b: room.players.b?.profile || null
    },
    unlockedMoves: roomUnlocks(room),
    pendingQuiz: room.pendingQuiz,
    gameOver: room.gameOver,
    winner: room.winner,
    resultTitle: room.resultTitle
  };
}

async function readJson(request, maxBytes = 16384) {
  let raw = "";
  for await (const chunk of request) {
    raw += chunk;
    if (raw.length > maxBytes) throw Object.assign(new Error("Request is too large."), { status: 413 });
  }
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw Object.assign(new Error("Request body must be valid JSON."), { status: 400 });
  }
}

function handleApiError(response, error) {
  sendJson(response, error.status || 400, { error: error.message || "The request could not be completed." });
}

function isCoordinate(value) {
  return Number.isInteger(value) && value >= 0 && value <= 7;
}

function sendMatchmakingEvent(sessionToken, message, close = false) {
  const streams = matchmakingStreams.get(sessionToken) || [];
  const data = `data: ${JSON.stringify(message)}\n\n`;
  for (const stream of streams) {
    stream.write(data);
    if (close) stream.end();
  }
  if (close) matchmakingStreams.delete(sessionToken);
}

function createMatchedGame(first, second, timeLimitSeconds) {
  const { room } = createRoom(first.profile, [], first.userId);
  const firstToken = crypto.randomBytes(24).toString("hex");
  const secondToken = crypto.randomBytes(24).toString("hex");
  const firstColor = crypto.randomInt(0, 2) === 0 ? "w" : "b";
  const firstPlayer = {
    token: firstToken,
    streams: [],
    profile: first.profile,
    userId: first.userId,
    unlockedMoves: sanitizeUnlockedMoves(first.profile?.unlockedMoves)
  };
  const secondPlayer = {
    token: secondToken,
    streams: [],
    profile: second.profile,
    userId: second.userId,
    unlockedMoves: sanitizeUnlockedMoves(second.profile?.unlockedMoves)
  };
  room.players = firstColor === "w"
    ? { w: firstPlayer, b: secondPlayer }
    : { w: secondPlayer, b: firstPlayer };
  room.started = true;
  room.timeLimitSeconds = timeLimitSeconds;
  room.remainingTime = { w: timeLimitSeconds * 1000, b: timeLimitSeconds * 1000 };
  room.clockOwner = "w";
  room.lastClockAt = Date.now();
  room.lastClockBroadcastAt = 0;
  const coinFlip = { id: crypto.randomBytes(8).toString("hex"), startAt: Date.now() };
  room.coinFlip = coinFlip;
  const firstMatch = { code: room.code, token: firstToken, color: firstColor };
  const secondMatch = { code: room.code, token: secondToken, color: firstColor === "w" ? "b" : "w" };
  sendMatchmakingEvent(first.sessionToken, { type: "matched", ...firstMatch }, true);
  return {
    first: firstMatch,
    second: secondMatch
  };
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);

  if (request.method === "GET" && publicFiles.has(url.pathname)) {
    const [fileName, contentType] = publicFiles.get(url.pathname);
    const filePath = path.join(__dirname, fileName);
    fs.readFile(filePath, (error, contents) => {
      if (error) {
        sendJson(response, 500, { error: "A game file could not be loaded." });
        return;
      }
      response.writeHead(200, {
        "content-type": contentType,
        "cache-control": "no-cache"
      });
      response.end(contents);
    });
    return;
  }

  if (url.pathname === "/api/rooms" && request.method === "POST") {
    try {
      const body = await readJson(request);
      const user = body.sessionToken ? getSession(body.sessionToken) : null;
      if (body.sessionToken && !user) throw Object.assign(new Error("Please sign in again."), { status: 401 });
      const { room, token } = createRoom(
        user ? publicGameProfile(user) : null,
        user ? [] : body.unlockedMoves,
        user?.id || null
      );
      sendJson(response, 201, { code: room.code, token, color: "w" });
    } catch (error) {
      handleApiError(response, error);
    }
    return;
  }

  if (url.pathname === "/api/health" && request.method === "GET") {
    sendJson(response, 200, { ok: true });
    return;
  }

  const avatarMatch = url.pathname.match(/^\/api\/avatars\/([a-f0-9-]{36}\.(?:png|jpg|webp))$/);
  if (request.method === "GET" && avatarMatch) {
    const filePath = path.join(avatarsDirectory, avatarMatch[1]);
    fs.readFile(filePath, (error, contents) => {
      if (error) {
        sendJson(response, error.code === "ENOENT" ? 404 : 500, { error: "Profile image could not be loaded." });
        return;
      }
      const extension = path.extname(filePath);
      const contentType = extension === ".jpg" ? "image/jpeg" : extension === ".webp" ? "image/webp" : "image/png";
      response.writeHead(200, { "content-type": contentType, "cache-control": "public, max-age=31536000, immutable" });
      response.end(contents);
    });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/account/me") {
    const user = getSession(url.searchParams.get("token"));
    if (!user) {
      sendJson(response, 401, { error: "Sign in to continue." });
      return;
    }
    sendJson(response, 200, { user: publicProfile(user) });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/leaderboard") {
    const sort = url.searchParams.get("sort") === "bpoints" ? "bpoints" : "bscore";
    const leaderboard = users
      .map(user => ({
        username: user.username,
        avatarPreset: user.avatarPreset,
        avatarUrl: user.avatarUrl,
        bscore: getBscore(user),
        bpoints: Number.isSafeInteger(user.bpoints) && user.bpoints >= 0 ? user.bpoints : 0,
        ratedGames: getRatedGames(user)
      }))
      .sort((first, second) =>
        sort === "bpoints"
          ? second.bpoints - first.bpoints || second.bscore - first.bscore || first.username.localeCompare(second.username)
          : second.bscore - first.bscore || second.bpoints - first.bpoints || first.username.localeCompare(second.username))
      .slice(0, 100)
      .map((user, index) => ({ rank: index + 1, ...user }));
    sendJson(response, 200, { sort, leaderboard });
    return;
  }

  if (request.method === "POST" && url.pathname.startsWith("/api/account/")) {
    try {
      const body = await readJson(request, url.pathname === "/api/account/register" || url.pathname === "/api/account/profile" ? 1_600_000 : 16384);
      if (url.pathname === "/api/account/register") {
        validateCredentials(body.username, body.password);
        const normalizedUsername = body.username.toLowerCase();
        if (users.some(user => user.normalizedUsername === normalizedUsername)) {
          throw Object.assign(new Error("That username is already taken."), { status: 409 });
        }
        const salt = crypto.randomBytes(16);
        const user = {
          id: crypto.randomUUID(),
          username: body.username,
          normalizedUsername,
          salt: salt.toString("hex"),
          passwordHash: crypto.scryptSync(body.password, salt, 64).toString("hex"),
          avatarPreset: ["leaf", "dna", "owl", "flask", "pawn"].includes(body.avatarPreset) ? body.avatarPreset : "leaf",
          avatarUrl: body.avatarDataUrl ? saveAvatar(body.avatarDataUrl) : null,
          bpoints: 0,
          bscore: initialBscore,
          ratedGames: 0,
          ratedMatches: [],
          unlockedMoves: [],
          rewardedMatches: [],
          createdAt: Date.now()
        };
        users.push(user);
        saveUsers();
        sendJson(response, 201, createSession(user));
        return;
      }

      if (url.pathname === "/api/account/login") {
        if (typeof body.username !== "string" || typeof body.password !== "string" || body.password.length > 128) {
          throw Object.assign(new Error("Enter a valid username and password."), { status: 400 });
        }
        const normalizedUsername = body.username.toLowerCase();
        const user = users.find(record => record.normalizedUsername === normalizedUsername);
        const salt = user ? Buffer.from(user.salt, "hex") : Buffer.alloc(16);
        const expected = user ? Buffer.from(user.passwordHash, "hex") : Buffer.alloc(64);
        const actual = crypto.scryptSync(body.password, salt, 64);
        if (!user || expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
          throw Object.assign(new Error("Username or password is incorrect."), { status: 401 });
        }
        sendJson(response, 200, createSession(user));
        return;
      }

      if (url.pathname === "/api/account/logout") {
        sessions.delete(body.sessionToken);
        sendJson(response, 200, { ok: true });
        return;
      }

      if (url.pathname === "/api/account/profile") {
        const user = getSession(body.sessionToken);
        if (!user) throw Object.assign(new Error("Sign in to update your profile."), { status: 401 });
        if (body.avatarDataUrl) user.avatarUrl = saveAvatar(body.avatarDataUrl);
        if (["leaf", "dna", "owl", "flask", "pawn"].includes(body.avatarPreset)) {
          user.avatarPreset = body.avatarPreset;
          if (!body.avatarDataUrl) user.avatarUrl = null;
        }
        saveUsers();
        sendJson(response, 200, { user: publicProfile(user) });
        return;
      }

      if (url.pathname === "/api/account/bot-result") {
        const user = getSession(body.sessionToken);
        if (!user) throw Object.assign(new Error("Sign in to update your Bscore."), { status: 401 });
        if (!Object.prototype.hasOwnProperty.call(botBscores, body.difficulty) ||
            !["win", "loss", "draw"].includes(body.outcome) ||
            typeof body.matchId !== "string" ||
            !/^[a-zA-Z0-9:_-]{1,128}$/.test(body.matchId)) {
          throw Object.assign(new Error("The bot match rating data is invalid."), { status: 400 });
        }
        if (!Array.isArray(user.ratedMatches)) user.ratedMatches = [];
        if (user.ratedMatches.includes(body.matchId)) {
          sendJson(response, 200, { user: publicProfile(user), updated: false });
          return;
        }
        const oldBscore = getBscore(user);
        const outcomeScore = body.outcome === "win" ? 1 : body.outcome === "loss" ? 0 : 0.5;
        updateBscore(user, botBscores[body.difficulty], outcomeScore);
        user.ratedMatches.push(body.matchId);
        saveUsers();
        sendJson(response, 200, {
          user: publicProfile(user),
          updated: true,
          change: user.bscore - oldBscore,
          opponentBscore: botBscores[body.difficulty]
        });
        return;
      }

      if (url.pathname === "/api/account/economy") {
        const user = getSession(body.sessionToken);
        if (!user) throw Object.assign(new Error("Sign in again to manage Bpoints."), { status: 401 });
        user.bpoints = Number.isSafeInteger(user.bpoints) && user.bpoints >= 0 ? user.bpoints : 0;
        user.unlockedMoves = sanitizeUnlockedMoves(user.unlockedMoves);

        if (body.action === "purchase") {
          if (!Object.prototype.hasOwnProperty.call(uniqueMovePrices, body.itemId)) {
            throw Object.assign(new Error("That unique move is not available in the shop."), { status: 400 });
          }
          const price = uniqueMovePrices[body.itemId];
          if (user.unlockedMoves.includes(body.itemId)) {
            sendJson(response, 200, { user: publicProfile(user), purchased: false });
            return;
          }
          if (user.bpoints < price) {
            throw Object.assign(new Error(`You need ${price} Bpoints to buy this move.`), { status: 409 });
          }
          user.bpoints -= price;
          user.unlockedMoves.push(body.itemId);
          saveUsers();
          sendJson(response, 200, { user: publicProfile(user), purchased: true });
          return;
        }

        if (body.action === "reward") {
          const rewards = { win: 2, loss: 1, shared_decisive: 3 };
          if (!Object.prototype.hasOwnProperty.call(rewards, body.outcome) ||
              typeof body.matchId !== "string" ||
              !/^[a-zA-Z0-9:_-]{1,128}$/.test(body.matchId)) {
            throw Object.assign(new Error("The Bpoints match reward is invalid."), { status: 400 });
          }
          const rewardPoints = rewards[body.outcome];
          if (!Array.isArray(user.rewardedMatches)) user.rewardedMatches = [];
          if (user.rewardedMatches.includes(body.matchId)) {
            sendJson(response, 200, { user: publicProfile(user), awarded: false });
            return;
          }
          if (!Number.isSafeInteger(user.bpoints + rewardPoints)) {
            throw Object.assign(new Error("The Bpoints balance is too large to update."), { status: 409 });
          }
          user.bpoints += rewardPoints;
          user.rewardedMatches.push(body.matchId);
          saveUsers();
          sendJson(response, 200, { user: publicProfile(user), awarded: true, points: rewardPoints });
          return;
        }

        throw Object.assign(new Error("Unknown Bpoints action."), { status: 400 });
      }

      throw Object.assign(new Error("Unknown account action."), { status: 404 });
    } catch (error) {
      sendJson(response, error.status || 500, { error: error.message || "Account request failed." });
    }
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/matchmaking/events") {
    const sessionToken = url.searchParams.get("token");
    if (!getSession(sessionToken)) {
      sendJson(response, 401, { error: "Sign in again before matchmaking." });
      return;
    }
    response.writeHead(200, {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
      "x-accel-buffering": "no"
    });
    response.write(`data: ${JSON.stringify({ type: "ready" })}\n\n`);
    const streams = matchmakingStreams.get(sessionToken) || [];
    streams.push(response);
    matchmakingStreams.set(sessionToken, streams);
    if (matchmakingQueues.has(sessionToken)) response.write(`data: ${JSON.stringify({ type: "queued" })}\n\n`);
    response.on("close", () => {
      const currentStreams = matchmakingStreams.get(sessionToken) || [];
      const remaining = currentStreams.filter(stream => stream !== response);
      if (remaining.length) matchmakingStreams.set(sessionToken, remaining);
      else matchmakingStreams.delete(sessionToken);
    });
    return;
  }

  if (request.method === "GET" && url.pathname.match(/^\/api\/rooms\/[A-Z0-9]{6}\/events$/)) {
    const authenticated = getAuthenticatedRoom(url, {});
    if (!authenticated || authenticated.error) {
      sendJson(response, authenticated?.status || 404, { error: authenticated?.error || "Party not found." });
      return;
    }
    const { room, color } = authenticated;
    response.writeHead(200, {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
      "x-accel-buffering": "no"
    });
    response.write(`data: ${JSON.stringify(getRoomSnapshot(room, color))}\n\n`);
    const player = room.players[color];
    player.streams.push(response);
    response.on("close", () => {
      player.streams = player.streams.filter(stream => stream !== response);
    });
    return;
  }

  if (!url.pathname.startsWith("/api/") || request.method !== "POST") {
    sendJson(response, 404, { error: "Not found." });
    return;
  }

  try {
    const body = await readJson(request);
    if (url.pathname === "/api/matchmaking/join") {
      const user = getSession(body.sessionToken);
      if (!user) throw Object.assign(new Error("Sign in before joining matchmaking."), { status: 401 });
      const timeLimitSeconds = Number(body.timeLimitSeconds);
      if (!allowedTimeControls.includes(timeLimitSeconds)) {
        throw Object.assign(new Error("Choose one of the listed time controls."), { status: 400 });
      }
      if (matchmakingQueues.has(body.sessionToken)) {
        throw Object.assign(new Error("You are already waiting for a match."), { status: 409 });
      }
      if ([...matchmakingQueues.values()].some(waiting => waiting.userId === user.id)) {
        throw Object.assign(new Error("This account is already waiting for a match."), { status: 409 });
      }
      if (matchmakingQueues.size >= 1000) {
        throw Object.assign(new Error("Matchmaking is busy. Please try again soon."), { status: 503 });
      }
      const entry = {
        sessionToken: body.sessionToken,
        userId: user.id,
        profile: publicGameProfile(user),
        timeLimitSeconds,
        createdAt: Date.now()
      };
      const opponent = [...matchmakingQueues.values()].find(waiting =>
        waiting.userId !== user.id && waiting.timeLimitSeconds === timeLimitSeconds);
      if (opponent) {
        matchmakingQueues.delete(opponent.sessionToken);
        const match = createMatchedGame(opponent, entry, timeLimitSeconds);
        sendJson(response, 200, { status: "matched", match: match.second });
        return;
      }
      matchmakingQueues.set(body.sessionToken, entry);
      sendMatchmakingEvent(body.sessionToken, { type: "queued", timeLimitSeconds });
      sendJson(response, 200, { status: "queued" });
      return;
    }

    if (url.pathname === "/api/matchmaking/cancel") {
      if (!getSession(body.sessionToken)) {
        throw Object.assign(new Error("Sign in again before leaving matchmaking."), { status: 401 });
      }
      matchmakingQueues.delete(body.sessionToken);
      sendMatchmakingEvent(body.sessionToken, { type: "cancelled" });
      sendJson(response, 200, { ok: true });
      return;
    }

    const joinMatch = url.pathname.match(/^\/api\/rooms\/([A-Z0-9]{6})\/join$/);
    if (joinMatch) {
      const room = rooms.get(joinMatch[1]);
      if (!room) throw Object.assign(new Error("Party not found. Check the code and try again."), { status: 404 });
      if (room.started || room.gameOver) throw Object.assign(new Error("This party has already started."), { status: 409 });
      if (Object.values(room.players).filter(Boolean).length >= 2) {
        throw Object.assign(new Error("This party already has two players."), { status: 409 });
      }
      const creator = Object.values(room.players).find(player => player && player.token === room.creatorToken);
      if (!creator) throw Object.assign(new Error("The party creator is no longer available."), { status: 409 });
      const token = crypto.randomBytes(24).toString("hex");
      const user = body.sessionToken ? getSession(body.sessionToken) : null;
      if (body.sessionToken && !user) throw Object.assign(new Error("Please sign in again."), { status: 401 });
      const joinerProfile = user ? publicGameProfile(user) : null;
      const joiner = {
        token,
        streams: [],
        profile: joinerProfile,
        userId: user?.id || null,
        unlockedMoves: user
          ? joinerProfile.unlockedMoves
          : sanitizeUnlockedMoves(body.unlockedMoves)
      };
      const creatorColor = crypto.randomInt(0, 2) === 0 ? "w" : "b";
      const joinerColor = creatorColor === "w" ? "b" : "w";
      const coinFlip = { id: crypto.randomBytes(8).toString("hex"), startAt: Date.now() + 250 };
      room.players = creatorColor === "w"
        ? { w: creator, b: joiner }
        : { w: joiner, b: creator };
      room.coinFlip = coinFlip;
      broadcast(room, { type: "player-joined" });
      for (const color of ["w", "b"]) {
        sendToPlayer(room, color, { type: "coin-flip", color, coinFlip });
      }
      sendJson(response, 200, { code: room.code, token, color: joinerColor, coinFlip });
      return;
    }

    const authenticated = getAuthenticatedRoom(url, body);
    if (!authenticated || authenticated.error) {
      throw Object.assign(
        new Error(authenticated?.error || "Party not found."),
        { status: authenticated?.status || 404 }
      );
    }

    const { room, color, action } = authenticated;
    if (action === "start") {
      if (body.token !== room.creatorToken) {
        throw Object.assign(new Error("Only the party creator can start the game."), { status: 403 });
      }
      if (!room.players.b) throw Object.assign(new Error("Wait for the other player to join first."), { status: 409 });
      if (room.started) throw Object.assign(new Error("This game has already started."), { status: 409 });
      const seconds = Number(body.timeLimitSeconds);
      if (![60, 180, 300, 600, 900, 1800, 3600].includes(seconds)) {
        throw Object.assign(new Error("Choose one of the available time controls."), { status: 400 });
      }
      room.started = true;
      room.timeLimitSeconds = seconds;
      room.remainingTime = { w: seconds * 1000, b: seconds * 1000 };
      room.turn = "w";
      room.clockOwner = "w";
      room.lastClockAt = Date.now();
      room.moveCounts = { w: 0, b: 0 };
      room.questionAnswerTimeTotalMs = { w: 0, b: 0 };
      room.questionsAnswered = { w: 0, b: 0 };
      room.moves = [];
      broadcast(room, { type: "game-start", timeLimitSeconds: seconds, ...roomState(room) });
      sendJson(response, 200, { ok: true });
      return;
    }

    if (action === "move") {
      const timedOut = syncClock(room);
      if (timedOut) {
        broadcast(room, { type: "timeout", ...roomState(room) });
        throw Object.assign(new Error("Your clock reached zero."), { status: 409 });
      }
      if (!room.started || room.gameOver) throw Object.assign(new Error("This game is not active."), { status: 409 });
      if (room.pendingQuiz) throw Object.assign(new Error("Answer the biology question before continuing."), { status: 409 });
      if (color !== room.turn || color !== room.clockOwner) {
        throw Object.assign(new Error("It is not your turn."), { status: 403 });
      }
      const move = body.move;
      if (!move || !move.from || !move.to ||
          !isCoordinate(move.from.row) || !isCoordinate(move.from.col) ||
          !isCoordinate(move.to.row) || !isCoordinate(move.to.col) ||
          (move.promotion && !["q", "r", "b", "n"].includes(move.promotion)) ||
          (move.castle && !["king", "queen"].includes(move.castle)) ||
          (move.tower !== undefined && typeof move.tower !== "boolean")) {
        throw Object.assign(new Error("The move data is invalid."), { status: 400 });
      }
      const unlockedMoves = playerUnlockedMoves(room.players[color]);
      if (move.tower && !unlockedMoves.includes("tower")) {
        throw Object.assign(new Error("Unlock the tower move in the Bpoints shop first."), { status: 403 });
      }
      if (move.castle && !unlockedMoves.includes("castle")) {
        throw Object.assign(new Error("Unlock castling in the Bpoints shop first."), { status: 403 });
      }

      room.moveCounts[color]++;
      const acceptedMove = { ...move, color, from: { ...move.from }, to: { ...move.to } };
      room.moves.push(acceptedMove);
      room.turn = color === "w" ? "b" : "w";
      if (body.result && typeof body.result.title === "string") {
        room.gameOver = true;
        room.winner = body.result.winner === "w" || body.result.winner === "b" ? body.result.winner : null;
        room.resultTitle = body.result.title;
        room.clockOwner = null;
        room.lastClockAt = null;
      } else if (room.moveCounts[color] % 5 === 0) {
        const questionId = crypto.randomInt(0, biologyQuestions.length);
        room.pendingQuiz = { player: color, questionId, startedAt: Date.now() };
        room.clockOwner = color;
        room.lastClockAt = Date.now();
      } else {
        room.clockOwner = room.turn;
        room.lastClockAt = Date.now();
      }

      if (room.gameOver) applyRoomRatings(room);
      broadcast(room, { type: "move", color, move: acceptedMove, ...roomState(room) });
      sendJson(response, 200, { ok: true });
      return;
    }

    if (action === "answer") {
      const timedOut = syncClock(room);
      if (timedOut) {
        broadcast(room, { type: "timeout", ...roomState(room) });
        throw Object.assign(new Error("Your clock reached zero."), { status: 409 });
      }
      const pending = room.pendingQuiz;
      if (!pending || pending.player !== color || pending.questionId !== body.questionId) {
        throw Object.assign(new Error("There is no biology question waiting for you."), { status: 409 });
      }
      const question = biologyQuestions[pending.questionId];
      if (body.answerIndex !== question.answer) {
        sendToPlayer(room, color, { type: "quiz-result", correct: false, questionId: pending.questionId });
        sendJson(response, 200, { ok: true, correct: false });
        return;
      }
      room.pendingQuiz = null;
      room.questionAnswerTimeTotalMs[color] += Math.max(0, Date.now() - pending.startedAt);
      room.questionsAnswered[color]++;
      room.clockOwner = room.turn;
      room.lastClockAt = Date.now();
      broadcast(room, { type: "quiz-result", correct: true, ...roomState(room) });
      sendJson(response, 200, { ok: true, correct: true });
      return;
    }

    if (action === "resign") {
      const timedOut = syncClock(room);
      if (timedOut) {
        broadcast(room, { type: "timeout", ...roomState(room) });
        throw Object.assign(new Error("Your clock reached zero."), { status: 409 });
      }
      if (!room.started || room.gameOver) {
        throw Object.assign(new Error("This game is not active."), { status: 409 });
      }
      room.gameOver = true;
      room.winner = color === "w" ? "b" : "w";
      room.resultTitle = "Resignation";
      room.pendingQuiz = null;
      room.clockOwner = null;
      room.lastClockAt = null;
      applyRoomRatings(room);
      broadcast(room, { type: "resign", ...roomState(room) });
      sendJson(response, 200, { ok: true, winner: room.winner });
      return;
    }

    if (action === "leave") {
      if (room.started && !room.gameOver) {
        room.gameOver = true;
        room.winner = color === "w" ? "b" : "w";
        room.resultTitle = "Opponent left";
        room.clockOwner = null;
        room.lastClockAt = null;
        applyRoomRatings(room);
        broadcast(room, { type: "opponent-left", ...roomState(room) });
        room.players[color] = null;
      } else {
        room.players[color] = null;
        room.coinFlip = null;
        broadcast(room, { type: "player-left" });
      }
      if (!room.players.w && !room.players.b) rooms.delete(room.code);
      sendJson(response, 200, { ok: true });
      return;
    }

    throw Object.assign(new Error("Unknown party action."), { status: 404 });
  } catch (error) {
    handleApiError(response, error);
  }
});

setInterval(() => {
  const now = Date.now();
  for (const room of rooms.values()) {
    if (now - room.lastHeartbeatAt >= 15000) {
      room.lastHeartbeatAt = now;
      for (const player of Object.values(room.players)) {
        if (player) for (const stream of player.streams) stream.write(": keep-alive\n\n");
      }
    }
    if (room.started && !room.gameOver) {
      const timedOut = syncClock(room);
      if (timedOut) {
        broadcast(room, { type: "timeout", ...roomState(room) });
      } else if (now - room.lastClockBroadcastAt >= 250) {
        room.lastClockBroadcastAt = now;
        broadcast(room, { type: "clock", ...roomState(room) });
      }
    }
  }
}, 100);

server.listen(port, "0.0.0.0", () => {
  console.log(`Biochess is listening on port ${port}`);
});
