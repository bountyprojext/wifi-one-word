// A single verdict on the connection, then a short aside.
// The aside must earn its place with a fresh turn, not by
// explaining the verdict a second time.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const verdict = "Moonwalking";
const aside = "3% since 9; Jackson estate wants royalties.";
const line = [verdict, aside].join(" — ");

const destinations = [join(process.cwd(), "output")];
if (existsSync("/output")) destinations.push("/output");

for (const dir of destinations) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), `${line}\n`, "utf8");
  } catch {
    // Read-only mounts are fine; stdout still carries the entry.
  }
}

console.log(line);
