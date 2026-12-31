import type { Config } from "@netlify/functions";
import { asc, desc } from "drizzle-orm";
import { db } from "../../db/index.js";
import { players } from "../../db/schema.js";

export default async function leaderboard(request: Request) {
  const sort = new URL(request.url).searchParams.get("sort") === "bpoints" ? "bpoints" : "bscore";
  const primary = sort === "bpoints" ? players.bpoints : players.bscore;
  const secondary = sort === "bpoints" ? players.bscore : players.bpoints;

  try {
    const rows = await db.select({
      username: players.username,
      avatarPreset: players.avatarPreset,
      avatarUrl: players.avatarUrl,
      bscore: players.bscore,
      bpoints: players.bpoints,
      ratedGames: players.ratedGames
    }).from(players)
      .orderBy(desc(primary), desc(secondary), asc(players.normalizedUsername))
      .limit(100);

    return Response.json({ sort, leaderboard: rows.map((row, index) => ({ rank: index + 1, ...row })) }, {
      headers: { "cache-control": "no-store" }
    });
  } catch {
    console.error("Could not query the Biochess leaderboard.");
    return Response.json({ error: "Could not load the leaderboard. Please try again." }, { status: 503 });
  }
}

export const config: Config = { path: "/api/leaderboard", method: "GET" };
