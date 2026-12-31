CREATE TABLE "player_match_credits" (
	"player_id" uuid,
	"kind" text,
	"match_id" text,
	CONSTRAINT "player_match_credits_pkey" PRIMARY KEY("player_id","kind","match_id")
);
--> statement-breakpoint
CREATE TABLE "players" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"username" text NOT NULL,
	"normalized_username" text NOT NULL UNIQUE,
	"salt" text NOT NULL,
	"password_hash" text NOT NULL,
	"avatar_preset" text DEFAULT 'leaf' NOT NULL,
	"avatar_url" text,
	"bscore" bigint DEFAULT 1200 NOT NULL,
	"bpoints" bigint DEFAULT 0 NOT NULL,
	"rated_games" bigint DEFAULT 0 NOT NULL,
	"unlocked_moves" text[] DEFAULT ARRAY[]::text[] NOT NULL,
	CONSTRAINT "players_nonnegative_scores" CHECK ("bscore" >= 0 AND "bpoints" >= 0 AND "rated_games" >= 0)
);
--> statement-breakpoint
CREATE TABLE "player_sessions" (
	"digest" text PRIMARY KEY,
	"player_id" uuid NOT NULL,
	"expires_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE INDEX "players_rank_bscore" ON "players" ("bscore" DESC NULLS LAST,"bpoints" DESC NULLS LAST,"normalized_username");--> statement-breakpoint
CREATE INDEX "players_rank_bpoints" ON "players" ("bpoints" DESC NULLS LAST,"bscore" DESC NULLS LAST,"normalized_username");--> statement-breakpoint
CREATE INDEX "player_sessions_player_id" ON "player_sessions" ("player_id");--> statement-breakpoint
ALTER TABLE "player_match_credits" ADD CONSTRAINT "player_match_credits_player_id_players_id_fkey" FOREIGN KEY ("player_id") REFERENCES "players"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "player_sessions" ADD CONSTRAINT "player_sessions_player_id_players_id_fkey" FOREIGN KEY ("player_id") REFERENCES "players"("id") ON DELETE CASCADE;