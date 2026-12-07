// Entry program for the news-image-20261207 bounty ("Sum up 7 December's
// world news in one image").
// It reads entry.png from the repository root and writes the same
// bytes to the output directory, then exits 0.
// Deterministic: no network access, no clock, no other input is read.
// The output directory comes from MAKEFUN_OUTPUT_DIR, falling back
// to /output when the variable is unset or empty.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
// Fail loudly on a missing file: silently copying nothing would only
// surface later as a confusing downstream error.
if (!existsSync(source)) {
  throw new Error(`entry.png not found at ${source}`);
}
const outDir = (process.env.MAKEFUN_OUTPUT_DIR || "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
