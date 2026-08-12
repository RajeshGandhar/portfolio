// Build-time guard: every image declared in the canonical project
// records must exist under public/.
//
// This lives in a script rather than in src/data/projects/index.ts
// because that module is imported by client components — pulling
// node:fs into it would break the browser bundle.
//
// Run automatically via the `prebuild` npm script.

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { readdirSync } from "node:fs";

const DATA_DIR = "src/data/projects";
const declared = [];

for (const file of readdirSync(DATA_DIR)) {
  if (!file.endsWith(".ts") || file === "types.ts" || file === "schema.ts") continue;
  const source = readFileSync(join(DATA_DIR, file), "utf8");
  for (const match of source.matchAll(/src:\s*"(\/images\/[^"]+)"/g)) {
    declared.push({ file, src: match[1] });
  }
}

const missing = declared.filter((d) => !existsSync(join("public", d.src)));

if (missing.length > 0) {
  console.error("\n✖ Missing project media files:\n");
  for (const m of missing) console.error(`  ${m.src}   (declared in ${m.file})`);
  console.error(
    "\nAdd the file under public/, or remove the entry from the project record.\n" +
      "Never ship a broken image — and never substitute a mockup for a real capture.\n"
  );
  process.exit(1);
}

console.log(`✓ media check: ${declared.length} image(s) declared, all present`);
