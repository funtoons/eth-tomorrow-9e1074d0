import { mkdirSync, writeFileSync } from "node:fs";

// Fixed forecast from live research on 2026-12-05 (see README.md).
// Deterministic and offline: no network, no randomness, no clock.
const entry =
  "ETH bounces tomorrow to $1,380-$1,400, capped near $1,432. " +
  "At ~$1,297 after a 16% drop, the marginal seller is mechanical: spot ETFs shed $957m in 14 sessions ($70m on Dec 4) and $604m of positions were liquidated, pushing daily RSI below 18. " +
  "Sunday closes the ETF redemption channel while flushed longs leave fewer forced sellers, so short covering lifts price into the $1,432 breakdown midpoint. " +
  "Wrong on an hourly close below $1,243, today's low.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
