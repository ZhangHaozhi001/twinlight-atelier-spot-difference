// main.ts — hand Twinlight Atelier in: copy game/ and screenshots/ to the
// output directory and write dossier.json with the kit's buildDossier.
// Runs on Node 22 standard library only, twice byte-identical: the copy
// walks entries in sorted order and nothing time-based is written.

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

function copyTree(name: string): void {
  cpSync(join(repoDir, name), join(outputDir, name), {
    recursive: true,
    dereference: false,
    force: true,
  });
}

mkdirSync(outputDir, { recursive: true });
copyTree("game");
copyTree("screenshots");

const dossier = buildDossier(outputDir, CAPS);
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log(`twinlight-atelier: game/, screenshots/ and dossier.json (${dossier.length} bytes) written to ${outputDir}`);
