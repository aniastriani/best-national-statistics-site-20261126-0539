// Nusantara Statistics — the hand-in program (Node 22, stdlib only).
//
// The site itself is the static files in app/ beside this file, and
// its screenshots are in screenshots/. This program's whole job is
// to hand them in: it copies both folders into the grader's output
// directory and writes dossier.json there, the summary the judge
// reads, using the vendored make.fun helper. The helper must stay
// exactly as the kit shipped it — the scorer re-derives the dossier
// from its own copy and the two have to match byte for byte.
//
// Run it outside the grader with an output folder of your own:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Caps the scorer enforces (from its reference gate): at most four
// screenshots, none over 256 KiB; app/ at most 993 entries and
// 16 MiB; the dossier itself at most 1.5 MiB. The text cap shapes
// how much source the dossier quotes.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
