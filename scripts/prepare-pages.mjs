import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const src = join(root, "html");
const dest = join(root, "out");

if (!existsSync(src)) {
  console.error("Missing html/ directory — nothing to deploy.");
  process.exit(1);
}

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });

console.log("Prepared static site: html/ → out/");
