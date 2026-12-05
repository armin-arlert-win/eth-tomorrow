import * as fs from "node:fs";
import * as path from "node:path";

// ETH tomorrow: the bounce already failed. $1,243 to $1,429 is exactly the
// 50% retracement of the $1,243-$1,615 drop, and sellers rejected it within
// hours; the $1,300 shelf that held on Dec 4 broke on Dec 5, leaving thin
// air below until the $1,200 round number. Second leg down.
const TEXT =
  "ETH trades $1,180-$1,220 tomorrow, closing near $1,200. The bounce already failed: $1,243 to $1,429 was the 50% retracement of the $1,243-$1,615 drop, and sellers rejected it within hours, price back under $1,370. The $1,300 shelf that held on Dec 4 broke on Dec 5, leaving thin air below until the $1,200 round number, and the AI-stock sell-off and quantum fears that started the drop are unresolved into a thin Sunday book with no fresh spot bid. Wrong if ETH prints a 4-hour close above $1,429, the Dec 5 high: that breaks the lower-high sequence and proves buyers absorbed the supply.";

if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (TEXT.length < 1 || TEXT.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${TEXT.length}`);
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TEXT, "utf8");
console.log(TEXT);
