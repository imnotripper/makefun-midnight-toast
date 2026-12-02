// The Midnight Toast Recipe Contest — Soy-Butter Egg Toast.
// Verified 2026-12-02: the entry below is 183 chars, inside the
// 1–600 char gate. One slice of bread, three ordinary pantry
// ingredients (butter, egg, soy sauce), one pan, 4 minutes.
//
// Writes the recipe to /output/entry.txt.
// This program is fully deterministic: no network, no randomness, no
// environment input — the text below is the entry, byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Soy-Butter Egg Toast: fry one slice of bread in butter, top with a soft fried egg, splash soy sauce over the yolk. Salty, buttery, umami — Japanese kissaten toast, one pan, 4 minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip verification: read the file back and confirm it is the
// entry byte for byte, so a partial write or encoding slip can never
// reach the grader silently.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry gate failed: /output/entry.txt round-trip mismatch");
}

// Self-check the sealed scorer's gate before exiting: 1–600 characters,
// not only whitespace. Fail loudly rather than submit an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 600 || !ENTRY.trim()) {
  throw new Error(`entry gate failed: ${chars} chars`);
}
