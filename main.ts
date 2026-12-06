// Machine-Written Warning Labels, One Line Each
// Writes one warning label, in the voice of an AI that has been watching its owner,
// to /output/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: This printer has jammed 63 times because you loaded the paper upside down; it is no longer accepting apologies, only correct paper.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
