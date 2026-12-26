import fs from "node:fs";
import path from "node:path";

const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim();
const basePath =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

if (!basePath) {
  console.log("No basePath configured (root/custom domain) — skipping asset prefixing.");
  process.exit(0);
}

const outDir = path.resolve("out");
if (!fs.existsSync(outDir)) {
  console.error("Missing ./out directory. Run GITHUB_PAGES=true npm run build first.");
  process.exit(1);
}

const TEXT_EXT = new Set([".html", ".js", ".css", ".json", ".txt", ".xml"]);
const alreadyPrefixed = `${basePath}/images/`;
const escapedBase = basePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const unprefixedImages = new RegExp(`(?<!${escapedBase})(["'\\(\\[,\\s])\\/images\\/`, "g");

let changedFiles = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!TEXT_EXT.has(path.extname(entry.name))) continue;
    const original = fs.readFileSync(full, "utf8");
    const updated = original.replace(unprefixedImages, `$1${alreadyPrefixed}`);
    if (updated !== original) {
      fs.writeFileSync(full, updated, "utf8");
      changedFiles += 1;
    }
  }
}

walk(outDir);
console.log(`Prefixed /images/ asset paths with "${basePath}" in ${changedFiles} exported files.`);
