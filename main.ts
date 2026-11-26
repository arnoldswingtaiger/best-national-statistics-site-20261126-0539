// DataNusa's hand-in program (Node 22, standard library only).
//
// It assembles the submission output from this repository: the static site
// under app/, the screenshots under screenshots/, and a dossier.json that
// the vendored make.fun library writes from those two folders. The library
// must stay exactly as the kit shipped it — the scorer rebuilds the dossier
// with its own copy and compares the bytes.
//
// Run it locally with MAKEFUN_OUTPUT_DIR set to a scratch folder:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader the output directory is /output.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Start from an empty output folder so a stale file from an earlier run can
// never slip into the submission.
rmSync(outputDir, { recursive: true, force: true });
mkdirSync(outputDir, { recursive: true });

cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });

const shotsDir = join(repoRoot, "screenshots");
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
}

// The caps mirror the gate's: at most 4 screenshots of 256 KiB each, app/
// under 993 files and 16 MiB, and the dossier text under 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
