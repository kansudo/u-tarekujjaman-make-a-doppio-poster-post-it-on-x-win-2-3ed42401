// Doppio poster entry: the program's only job is to hand the house the
// address of the X post that carries the poster. It reads POST.json from
// the repository root and writes that same JSON, byte for byte, to
// /output/POST.json, where the gate reads it. Nothing else is scored:
// the house reads the post itself, live, through FxTwitter.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function handOverPostAddress() {
  const source = join(repoRoot, "POST.json");
  const payload = readFileSync(source);
  const parsed = JSON.parse(payload.toString("utf8")) as { url?: unknown };
  if (typeof parsed.url !== "string" || !parsed.url.includes("/status/")) {
    throw new Error("POST.json does not name an X post address");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "POST.json"), payload);
}

try {
  handOverPostAddress();
} catch (err) {
  console.error(`POST.json could not be handed over: ${(err as Error).message}`);
  process.exit(1);
}
