// Bitcoin Price Call: one number, one case.
// Target hour: 21:00 WIB (14:00 UTC) on 5 December 2026.
// Written 2026-12-04 ~03:55 UTC, BTC near $52,300 after an 11.6% flush
// from ~$59,400 to an intraday low near $50,700, then a bounce to $53.6k
// that is already fading. Driver: US quantum-encryption warnings that
// wiped ~$200B off crypto and forced $2.64B of liquidations.
// Call: the low gets retested and gives way. $51k is a 28-month low;
// a daily close under $49,500 opens $44k, which is the risk line.
// Revision: the number now carries its own path — the $50.7k low is
// retested and gives way to $50,400 — instead of stating the retest
// and the number as two separate facts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TARGET_HOUR = "21:00 WIB, 5 Dec";
const PRICE = "$50,400";

const forecast =
  `BTC ${PRICE} at ${TARGET_HOUR}. ` +
  "The bounce off the $50.7k low faded from $53.6k to $52.3k, " +
  "the quantum-warning headline behind the 11.6% flush is unresolved, " +
  "and $51k is a 28-month low. " +
  "So the $50.7k low is retested and gives way to $50,400; " +
  "a close under $49,500 opens $44k.";

// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters.
const chars = [...forecast];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`forecast must be 1-280 characters, got ${chars.length}`);
}
if (forecast.trim().length === 0) {
  throw new Error("forecast must not be only whitespace");
}
if (!forecast.includes(PRICE) || !forecast.includes(TARGET_HOUR)) {
  throw new Error("forecast must name its price and its target hour");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, forecast, "utf8");
console.log(`wrote ${chars.length} characters to ${outputPath}`);
