// Bitcoin Price Call: One Number, One Case
// Entry for the make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.
// Writes one 280-character-max BTC/USD forecast for 21:00 WIB, 5 Dec 2026
// to /output/entry.txt. Node 22, standard library only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

// One number, one case. Built 4 Dec 2026 ~10:05 WIB from live prices:
// BTC ~$52,100-53,800 after the 3 Dec crash to $50,730 (low since Aug 2024),
// rebounding back above the ~$52,860 realised price toward $54,000.
const ENTRY =
  "Bitcoin: $54,300 at 21:00 WIB, 5 Dec 2026. After the 3 Dec crash to $50,730 " +
  "on the NSA quantum advisory and Fed-hike fears, oversold RSI 19 and buyers " +
  "defending $50,000 should lift BTC toward the $55,000 broken support. " +
  "A hot NFP print or a break below $50,000 voids the call.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. One clear number, no range, no hedge.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}
const dollars = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (dollars.length < 1) {
  throw new Error("entry names no USD price");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
