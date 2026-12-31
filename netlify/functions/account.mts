import { createHash, randomBytes, scrypt as deriveKey, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import type { Config, Context } from "@netlify/functions";
import { and, eq, gt, lte, sql } from "drizzle-orm";
import { db } from "../../db/index.js";
import { matchCredits, players, sessions } from "../../db/schema.js";
import rules from "../../lib/account-rules.cjs";
import { saveAvatar } from "../../lib/avatars.js";

const { avatarPresets, botBscores, publicProfile, uniqueMovePrices, updateBscore, validateCredentials } = rules;
const scrypt = promisify(deriveKey);
const rewards = { win: 2, loss: 1, shared_decisive: 3 };
const sessionDuration = 30 * 24 * 60 * 60 * 1000;
type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];
type Player = typeof players.$inferSelect;
type Body = Record<string, unknown>;

function json(body: object, status = 200) {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

function fail(status: number, message: string): never {
  throw Object.assign(new Error(message), { status });
}

function digest(token: unknown) {
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) return null;
  return createHash("sha256").update(token).digest("hex");
}

async function startSession(connection: typeof db | Transaction, player: Player) {
  const now = new Date();
  const sessionToken = randomBytes(32).toString("hex");
  await connection.delete(sessions).where(and(eq(sessions.playerId, player.id), lte(sessions.expiresAt, now)));
  await connection.insert(sessions).values({
    digest: digest(sessionToken)!,
    playerId: player.id,
    expiresAt: new Date(now.getTime() + sessionDuration)
  });
  return { sessionToken, user: publicProfile(player) };
}

async function signedInPlayer(token: unknown, transaction?: Transaction) {
  const key = digest(token);
  if (!key) fail(401, "Sign in to continue.");
  const query = (transaction ?? db).select({ player: players }).from(sessions)
    .innerJoin(players, eq(players.id, sessions.playerId))
    .where(and(eq(sessions.digest, key), gt(sessions.expiresAt, new Date())));
  const [row] = await (transaction ? query.for("update", { of: players }) : query);
  if (!row) fail(401, "Sign in to continue.");
  return row.player;
}

async function readBody(request: Request, action: string): Promise<Body> {
  const maxBytes = action === "register" || action === "profile" ? 1_600_000 : 16_384;
  const payload = await request.text();
  if (Buffer.byteLength(payload) > maxBytes) fail(413, "Account request is too large.");
  try {
    const value = JSON.parse(payload);
    if (value && typeof value === "object" && !Array.isArray(value)) return value;
  } catch {
    fail(400, "Account request must contain valid JSON.");
  }
  fail(400, "Account request must contain a JSON object.");
}

async function register(body: Body) {
  validateCredentials(body.username, body.password);
  const username = body.username as string;
  const normalizedUsername = username.toLowerCase();
  const [existing] = await db.select({ id: players.id }).from(players)
    .where(eq(players.normalizedUsername, normalizedUsername));
  if (existing) fail(409, "That username is already taken.");

  const salt = randomBytes(16);
  const passwordHash = await scrypt(body.password as string, salt, 64) as Buffer;
  const avatarPreset = typeof body.avatarPreset === "string" && avatarPresets.includes(body.avatarPreset)
    ? body.avatarPreset : "leaf";
  const avatarUrl = body.avatarDataUrl ? await saveAvatar(body.avatarDataUrl) : null;

  return db.transaction(async transaction => {
    const [player] = await transaction.insert(players).values({
      username, normalizedUsername, salt: salt.toString("hex"), passwordHash: passwordHash.toString("hex"),
      avatarPreset, avatarUrl
    }).onConflictDoNothing({ target: players.normalizedUsername }).returning();
    if (!player) fail(409, "That username is already taken.");
    return json(await startSession(transaction, player), 201);
  });
}

async function login(body: Body) {
  if (typeof body.username !== "string" || typeof body.password !== "string" || body.password.length > 128) {
    fail(400, "Enter a valid username and password.");
  }
  const [player] = await db.select().from(players).where(eq(players.normalizedUsername, body.username.toLowerCase()));
  const salt = player ? Buffer.from(player.salt, "hex") : Buffer.alloc(16);
  const expected = player ? Buffer.from(player.passwordHash, "hex") : Buffer.alloc(64);
  const actual = await scrypt(body.password, salt, 64) as Buffer;
  if (!player || expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    fail(401, "Username or password is incorrect.");
  }
  return json(await startSession(db, player));
}

async function updateProfile(body: Body) {
  const player = await signedInPlayer(body.sessionToken);
  const changes: Partial<Pick<Player, "avatarUrl" | "avatarPreset">> = {};
  if (typeof body.avatarPreset === "string" && avatarPresets.includes(body.avatarPreset)) {
    changes.avatarPreset = body.avatarPreset;
    changes.avatarUrl = null;
  }
  if (body.avatarDataUrl) changes.avatarUrl = await saveAvatar(body.avatarDataUrl);
  if (Object.keys(changes).length === 0) return json({ user: publicProfile(player) });

  const [updated] = await db.update(players).set(changes).where(eq(players.id, player.id)).returning();
  return json({ user: publicProfile(updated) });
}

function matchId(value: unknown): string {
  if (typeof value !== "string" || !/^[a-zA-Z0-9:_-]{1,128}$/.test(value)) fail(400, "Invalid match ID.");
  return value;
}

async function claimMatch(transaction: Transaction, player: Player, kind: "rating" | "reward", id: string) {
  const [claim] = await transaction.insert(matchCredits).values({ playerId: player.id, kind, matchId: id })
    .onConflictDoNothing().returning({ matchId: matchCredits.matchId });
  return Boolean(claim);
}

async function recordBotResult(body: Body) {
  const id = matchId(body.matchId);
  if (typeof body.difficulty !== "string" || !Object.hasOwn(botBscores, body.difficulty) ||
      (body.outcome !== "win" && body.outcome !== "loss" && body.outcome !== "draw")) {
    fail(400, "The bot match rating data is invalid.");
  }
  const opponentBscore = botBscores[body.difficulty as keyof typeof botBscores];
  const score = body.outcome === "win" ? 1 : body.outcome === "loss" ? 0 : 0.5;

  const rating = await db.transaction(async transaction => {
    const player = await signedInPlayer(body.sessionToken, transaction);
    if (!await claimMatch(transaction, player, "rating", id)) return null;
    const before = player.bscore;
    updateBscore(player, opponentBscore, score);
    await transaction.update(players).set({ bscore: player.bscore, ratedGames: player.ratedGames })
      .where(eq(players.id, player.id));
    return { user: publicProfile(player), updated: true, change: player.bscore - before, opponentBscore };
  });
  if (rating) return json(rating);
  return json({ user: publicProfile(await signedInPlayer(body.sessionToken)), updated: false });
}

async function updateEconomy(body: Body) {
  if (body.action === "purchase") {
    if (body.itemId !== "castle" && body.itemId !== "tower") fail(400, "That unique move is not available in the shop.");
    const itemId = body.itemId;
    const price = uniqueMovePrices[itemId];

    return db.transaction(async transaction => {
      const player = await signedInPlayer(body.sessionToken, transaction);
      if (player.unlockedMoves.includes(itemId)) return json({ user: publicProfile(player), purchased: false });
      if (player.bpoints < price) fail(409, `You need ${price} Bpoints to buy this move.`);
      const [updated] = await transaction.update(players).set({
        bpoints: player.bpoints - price, unlockedMoves: [...player.unlockedMoves, itemId]
      }).where(eq(players.id, player.id)).returning();
      return json({ user: publicProfile(updated), purchased: true });
    });
  }

  if (body.action !== "reward") fail(400, "Unknown Bpoints action.");
  if (typeof body.outcome !== "string" || !Object.hasOwn(rewards, body.outcome)) {
    fail(400, "The Bpoints match reward is invalid.");
  }
  const id = matchId(body.matchId);
  const points = rewards[body.outcome as keyof typeof rewards];

  const reward = await db.transaction(async transaction => {
    const player = await signedInPlayer(body.sessionToken, transaction);
    if (!await claimMatch(transaction, player, "reward", id)) return null;
    const [updated] = await transaction.update(players).set({ bpoints: sql`${players.bpoints} + ${points}` })
      .where(and(eq(players.id, player.id), lte(players.bpoints, Number.MAX_SAFE_INTEGER - points))).returning();
    if (!updated) fail(409, "The Bpoints balance is too large to update.");
    return { user: publicProfile(updated), awarded: true, points };
  });
  if (reward) return json(reward);
  return json({ user: publicProfile(await signedInPlayer(body.sessionToken)), awarded: false });
}

export default async function account(request: Request, context: Context) {
  const { action } = context.params;
  try {
    if (action === "me") {
      if (request.method !== "GET") return new Response(null, { status: 405, headers: { allow: "GET" } });
      const token = request.headers.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
      const player = await signedInPlayer(token);
      return json({ user: publicProfile(player) });
    }
    if (request.method !== "POST") return new Response(null, { status: 405, headers: { allow: "POST" } });

    const body = await readBody(request, action);
    switch (action) {
      case "register": return await register(body);
      case "login": return await login(body);
      case "logout": {
        const key = digest(body.sessionToken);
        if (key) await db.delete(sessions).where(eq(sessions.digest, key));
        return json({ ok: true });
      }
      case "profile": return await updateProfile(body);
      case "bot-result": return await recordBotResult(body);
      case "economy": return await updateEconomy(body);
      default: return json({ error: "Unknown account action." }, 404);
    }
  } catch (error) {
    if (error instanceof Error && "status" in error && typeof error.status === "number" &&
        error.status >= 400 && error.status < 500) {
      return json({ error: error.message }, error.status);
    }
    console.error("Biochess account request failed.");
    return json({ error: "Account request failed. Please try again." }, 500);
  }
}

export const config: Config = { path: "/api/account/:action", method: ["GET", "POST"] };
