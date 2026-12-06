// Entry for "Your Cat's Name and Why It's Called That: One Line".
// Writes a single line of plain text — the cat's name and the real
// story behind it — to /output/entry.txt. No trailing newline: the
// file holds exactly one line, as the gate counts characters.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "We call him Traffic because we found him parked in the middle of the road at rush hour, and he still brings everything to a standstill.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
