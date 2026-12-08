// One Warning Label That Should Exist
// Writes a single deadpan warning label to /output/entry.txt.
// Deterministic: fixed text, no randomness, no network, no clock.
import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Prolonged use may cause the user to believe they are the exception to every rule printed on this label.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL + "\n", "utf8");
