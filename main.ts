// Sorry, I Heard That Wrong — entry program.
// A smart speaker apologises for a mishearing, in one line, in entry.txt.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APOLOGY =
  "Sorry, I heard 'call Mom' as 'call Tom' — Tom says hi, he has your lawnmower, and he is not giving it back.";

function speakerOutDir(): string {
  const env = process.env.OUTPUT_DIR;
  return env && env.trim() !== "" ? env : "/output";
}

function resetDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const item of readdirSync(dir)) {
    rmSync(join(dir, item), { recursive: true, force: true });
  }
}

const speakerDir = speakerOutDir();
resetDir(speakerDir);
writeFileSync(join(speakerDir, "entry.txt"), APOLOGY + "\n", "utf8");
console.log("apology delivered:", APOLOGY.length, "chars");
