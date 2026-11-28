// main.ts — entry runner for makefun-x-reposts-02.
//
// Copies POSTS.json from the repository root into the output directory
// named by MAKEFUN_OUTPUT_DIR (default /output), creating that directory
// when it is missing. Prints nothing on success.
//
// Standard library only. No network, no wall clock, no files outside
// this repository, and the same input always produces the same bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repository root from this file's own location, not from
// process.cwd(): the grader runs `node /bot/main.ts` with an arbitrary
// working directory, so a cwd-relative POSTS.json lookup fails there.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoRoot, "POSTS.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch (error) {
  console.error(`error: cannot read POSTS.json: ${(error as Error).message}`);
  process.exit(1);
}

try {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
} catch (error) {
  console.error(`error: POSTS.json is not valid: ${(error as Error).message}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
