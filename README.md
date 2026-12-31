# Biochess

## Run locally

Install Node.js 18 or newer, then run `npm start` in this folder. Open
`http://localhost:3000` in a browser. The server uses Node's built-in modules
and does not need package installation.

## Deploy on Render

The root `render.yaml` configures one Node web service in Singapore with an
`/api/health` check and a 1 GB persistent disk mounted at `data/`. The disk is
required to keep account records and uploaded profile pictures across deploys,
and Render requires a paid web service for persistent disks. Review the current
price in Render before creating the service.

To publish, push the project to a GitHub repository, then create a Blueprint in
the Render Dashboard and connect that repository. Render reads `render.yaml`
and shows the service and disk before creation. Keep the repository private if
you prefer; `.gitignore` already excludes local account records and avatars.
The deployed service starts with an empty account store; local accounts are not
copied to Render. Keep one instance because party rooms and matchmaking are
stored in server memory.

Online party codes are held in memory by the server, so restarting it ends any
waiting parties or active online games. For players on different networks,
deploy this Node app to a public host that supports long-lived Server-Sent
Events connections and set its `PORT` environment variable if required.

The start screen offers bot games (easy, medium, or hard), same-device play,
party rooms, and matchmaking by time control. Create an account to use
matchmaking and keep a username and profile picture; passwords are salted and
hashed by the server. Account records and uploaded profile pictures are stored
in the local `data/` directory. Sessions and active matchmaking queues are
cleared when the server restarts.

The home screen's Bpoints shop permanently unlocks castling for 6 Bpoints and
the bishop-rook tower for 10. Decisive games award 2 Bpoints for a win and 1
for a loss; draws award none. Same-device games share a wallet and receive 3
Bpoints for a decisive result. Guest wallets are stored on that device, while
signed-in wallets are saved with the account.

Signed-in players start at 1200 Bscore. Rated results use the Elo expected-score
formula with a K-factor of 32; online games update both signed-in players, and
account bot games rate the player against Easy (600), Medium (1200), or Hard
(1800). Guest and same-device games are not rated. The home leaderboard lists
the top 100 signed-in accounts and can be sorted by Bscore or Bpoints.

When a second player joins a party, both screens show the same coin toss and
reveal each player's assigned color. Each board is then oriented with that
player's own pieces at the bottom. Only the party creator can choose the clock
and start the game; move ownership is determined by the player's authenticated
party session.

After a match, players can open a move-by-move review with rule-based move
labels and each player's average and total time to solve biology checkpoints.
Castling, en passant, and the custom tower combination are marked as Unique.
To form a tower, select an unmoved bishop and move it onto its same-side
unmoved rook's starting square after that side's knight has moved. The rook
and bishop combine there; the tower moves like a queen. The tower uses the
white and black artwork supplied for this game.
Checkpoint questions appear after each player's 5th, 10th, and subsequent
multiples-of-five moves. Bot opponents also answer their checkpoints correctly
after 5 seconds on Easy, 4 on Medium, or 3 on Hard; the bot's clock keeps
running while it answers. A player can surrender during an active match; their
opponent is awarded the win. Brilliant labels include checkmates, strong
forks, and certain checking sacrifices. The labels are quick heuristic
estimates, not a chess-engine evaluation. The question bank includes 75
biology questions, with answer choices rotated to vary the correct option
position.
