const uniqueMovePrices = { castle: 6, tower: 10 };
const initialBscore = 1200;
const ratingKFactor = 32;
const botBscores = { easy: 600, medium: 1200, hard: 1800 };
const avatarPresets = ["leaf", "dna", "owl", "flask", "pawn"];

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

function sanitizeUnlockedMoves(moves) {
  return Array.isArray(moves)
    ? [...new Set(moves.filter(move => Object.prototype.hasOwnProperty.call(uniqueMovePrices, move)))]
    : [];
}

function validateCredentials(username, password) {
  if (typeof username !== "string" || !/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
    throw Object.assign(new Error("Username must be 3–20 letters, numbers, or underscores."), { status: 400 });
  }
  if (typeof password !== "string" || password.length < 8 || password.length > 128) {
    throw Object.assign(new Error("Password must be 8–128 characters."), { status: 400 });
  }
}

function parseAvatar(dataUrl) {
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
  return { contents, extension };
}

module.exports = {
  avatarPresets,
  botBscores,
  getBscore,
  getRatedGames,
  initialBscore,
  parseAvatar,
  publicGameProfile,
  publicProfile,
  sanitizeUnlockedMoves,
  uniqueMovePrices,
  updateBscore,
  validateCredentials
};
