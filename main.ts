import * as fs from "node:fs";
import * as path from "node:path";

// Build the entry from its clauses so the sentence reads as one breath:
// a boss who walked out, a unionised cast, and a hostage ending.
function buildEntry(): string {
  const head = "Our final boss escaped the game, unionized the NPCs,";
  const tail = "and is now holding the ending hostage until we meet his overtime demands.";
  return [head, tail].join(" ");
}

function main(): void {
  const dir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "entry.txt"), buildEntry(), {
    encoding: "utf8",
  });
}

main();
