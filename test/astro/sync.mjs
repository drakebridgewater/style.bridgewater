// Copy astro/ and the stylesheet in, as an app's sync script would (Vite won't follow a symlink out of the project).
import { cpSync, rmSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../..");
for (const d of ["src/bw", "public/brand"]) { rmSync(join(here, d), { recursive: true, force: true }); mkdirSync(join(here, d), { recursive: true }); }
cpSync(join(root, "astro"), join(here, "src/bw"), { recursive: true });
for (const f of ["bridgewater.css", "bundle.js", "fonts"]) cpSync(join(root, "components", f), join(here, "public/brand", f), { recursive: true });
console.log("synced astro/ and components/ into test/astro");
