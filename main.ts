// MERAPI RIDGE KART hand-in (Node 22, standard library only).
//
// The game lives in game/: one self-contained index.html that a desktop browser plays
// offline — no library, no build step, no network request. Eight karts race a pseudo-3D
// circuit on the ridge of a volcano across a three-heat grand prix: Heat 1 Fajar (dawn,
// clean grip), Heat 2 Hujan Abu (ash rain, slippery, headlights, short view) and Heat 3
// Erupsi (lava vents erupt beside the track; dodge the column, edge a cooling vent for a
// heat boost). Drift through corners to charge a boost, grab item boxes for Turbo Sambal,
// Perisai Batu or Kulit Pisang, cut the hairpin on the rough lava-rock shortcut, and cross
// the finish first: points 10-8-6-5-4-3-2-1 over the three heats decide the trophy podium.
// Keyboard and mouse (plus touch buttons), synthesised WebAudio, every sprite drawn in
// code. Deterministic screenshot staging at ?shot=cover|ash|eruption|podium and a
// hands-free full-grand-prix autopilot at ?auto=1.
//
// This program hands the entry in: it copies game/ and screenshots/ from beside this file
// to /output and writes /output/dossier.json with the vendored make.fun library. Play it
// locally with `node serve.ts`, then open http://localhost:8080. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: dossier text 160 KiB, at most 4 screenshots of 256 KiB each,
// game/ at most 993 entries and 48 MiB with paths of at most 1000 bytes, so the whole
// /output stays inside the platform cap it shares with dossier.json.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log('merapi-ridge-kart: dossier.json written (' + dossier.length + ' bytes) to ' + out);
  console.log('grand prix: 3 heats (Fajar / Hujan Abu / Erupsi), 8 karts, 3 laps each, drift boost, items, shortcut, podium');
} catch (err) {
  if (err instanceof DossierError) {
    // buildDossier refuses at the first cap an entry breaks; name it so a local run
    // shows exactly what to shrink before submitting.
    console.error('dossier refused: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
