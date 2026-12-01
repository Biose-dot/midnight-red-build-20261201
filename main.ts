import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry line lives in entry.txt; this program just copies it to the
// output path the grader reads, with no trailing newline so the gate
// counts exactly the line itself.
const text = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trimEnd();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
