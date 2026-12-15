// Twinlight Atelier hand-in: copy game/ and screenshots/ to the output
// directory and write dossier.json with the kit library. Deterministic:
// sorted traversal, no timestamps, identical bytes on every run.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function copyTree(name: string): void {
  const from = join(here, name);
  const to = join(outDir, name);
  if (!existsSync(from)) throw new Error('missing ' + name + '/ beside main.ts');
  if (existsSync(to)) rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });
  const entries = readdirSync(from, { recursive: true }) as string[];
  entries.sort();
  cpSync(from, to, { recursive: true, dereference: false });
  console.log(name + '/ copied (' + entries.length + ' entries)');
}

mkdirSync(outDir, { recursive: true });
copyTree('game');
copyTree('screenshots');
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log('dossier.json written (' + dossier.length + ' bytes)');
