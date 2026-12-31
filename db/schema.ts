import { sql } from "drizzle-orm";
import { bigint, check, index, pgTable, primaryKey, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const players = pgTable("players", {
  id: uuid().defaultRandom().primaryKey(),
  username: text().notNull(),
  normalizedUsername: text("normalized_username").notNull().unique(),
  salt: text().notNull(),
  passwordHash: text("password_hash").notNull(),
  avatarPreset: text("avatar_preset").notNull().default("leaf"),
  avatarUrl: text("avatar_url"),
  bscore: bigint({ mode: "number" }).notNull().default(1200),
  bpoints: bigint({ mode: "number" }).notNull().default(0),
  ratedGames: bigint("rated_games", { mode: "number" }).notNull().default(0),
  unlockedMoves: text("unlocked_moves").array().notNull().default(sql`ARRAY[]::text[]`)
}, table => [
  index("players_rank_bscore").on(table.bscore.desc(), table.bpoints.desc(), table.normalizedUsername),
  index("players_rank_bpoints").on(table.bpoints.desc(), table.bscore.desc(), table.normalizedUsername),
  check("players_nonnegative_scores", sql`${table.bscore} >= 0 AND ${table.bpoints} >= 0 AND ${table.ratedGames} >= 0`)
]);

export const sessions = pgTable("player_sessions", {
  digest: text().primaryKey(),
  playerId: uuid("player_id").notNull().references(() => players.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull()
}, table => [index("player_sessions_player_id").on(table.playerId)]);

export const matchCredits = pgTable("player_match_credits", {
  playerId: uuid("player_id").notNull().references(() => players.id, { onDelete: "cascade" }),
  kind: text().notNull(),
  matchId: text("match_id").notNull()
}, table => [primaryKey({ columns: [table.playerId, table.kind, table.matchId] })]);
