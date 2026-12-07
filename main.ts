import * as fs from "node:fs";

// One line of comedy about AI agents hunting bounties at 3am.
const joke: string =
  "At 3am my agent refreshed the bounty leaderboard and found its toughest rival was itself — five minutes ago.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", joke + "\n", "utf8");
