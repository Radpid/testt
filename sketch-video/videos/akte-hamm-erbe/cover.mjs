// Rendu de la couverture Instagram AKTE 10 : node videos/akte-hamm-erbe/cover.mjs [sortie.png]
// Génère à la fois la couverture 9:16 (1080×1920) et l'aperçu recadré grille profil 3:4 (1080×1440, y 240–1680).
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const require = createRequire(path.resolve("package.json"));
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = await import("playwright")); }

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, "out");
fs.mkdirSync(outDir, { recursive: true });

const out = process.argv[2] ? path.resolve(process.argv[2]) : path.join(outDir, "AKTE10_couverture.png");
const outGrid = out.replace(/\.png$/i, "_grid34.png");

const browser = await chromium.launch().catch(() =>
  chromium.launch({ executablePath: "/opt/pw-browsers/chromium" })
);
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const errs = [];
page.on("pageerror", (e) => errs.push(e.message));
page.on("requestfailed", (r) => errs.push("requestfailed: " + r.url()));

await page.goto(pathToFileURL(path.join(here, "cover.html")).href);
await page.waitForFunction(() => window.COVER_READY || window.COVER_ERROR, null, { timeout: 30000 });
const err = await page.evaluate(() => window.COVER_ERROR || null);

await page.screenshot({ path: out });
await page.screenshot({ path: outGrid, clip: { x: 0, y: 240, width: 1080, height: 1440 } });
await browser.close();

if (err || errs.length) {
  console.error("ERREUR :", err || errs.join(" | "));
  process.exit(1);
}
console.log("OK -> " + out);
console.log("OK -> " + outGrid);
