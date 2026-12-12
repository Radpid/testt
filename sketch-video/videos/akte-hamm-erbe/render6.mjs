// AKTE 10 · rendu par tranches, à la cadence de sortie. Sources locales uniquement.
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const dir = fileURLToPath(new URL(".", import.meta.url));
process.chdir(dir);
fs.mkdirSync("out", { recursive: true });
const hybrid = process.argv.includes("--hybrid");
const hook = process.argv.find((arg) => /^--hook=[ABC]$/.test(arg))?.at(-1);
const short = process.argv.includes("--short");
const cover = process.argv.includes("--cover");
const browser = await chromium.launch(
  process.env.CHROMIUM_PATH
    ? { executablePath: process.env.CHROMIUM_PATH }
    : {},
);
try {
  const page = await browser.newPage({
    viewport: { width: 1080, height: 1920 },
  });
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("response", (r) => {
    if (!r.ok()) errors.push(r.url());
  });
  // Playwright sert les fichiers du projet, y compris si Chromium interdit file://.
  const root = path.resolve(dir, "../..");
  await page.route("http://episode.local/**", (route) => {
    const f = path.resolve(root, "." + new URL(route.request().url()).pathname);
    if (!f.startsWith(root + path.sep) || !fs.existsSync(f))
      return route.abort();
    return route.fulfill({ path: f });
  });
  await page.goto(
    hook
      ? "http://episode.local/videos/akte-hamm-erbe/galerie.html?render=1&v=" +
          hook
      : "http://episode.local/videos/akte-hamm-erbe/" +
          (hybrid ? "index.html" : "version6.html") +
          "?render=1" +
          (cover ? "&cover" : short ? "&short" : ""),
  );
  await page.waitForFunction(() => window.SV && (SV.ready || SV.error));
  const { duration, error, warnings } = await page.evaluate(() => ({
    duration: SV.duration,
    error: SV.error,
    warnings: SV.state.tm.warnings,
  }));
  if (error || errors.length || warnings.length)
    throw Error([error, ...errors, ...warnings].join(" "));
  if (process.argv.includes("--check")) {
    const result = await page.evaluate(() => {
      const errors = [],
        checked = new Set(),
        pages = new Set(),
        el = SV.state.cap;
      let min = 900,
        max = 0,
        bottom = 0,
        minfs = 100;
      for (const b of SV.state.tm.beats.filter((b) => b.start < SV.duration))
        for (const [n, [a, z]] of b.words.entries()) {
          SV.seek((a + z) / 2);
          const box = el.getBoundingClientRect();
          pages.add(SV.state.capKey);
          min = Math.min(min, box.left);
          max = Math.max(max, box.right);
          bottom = Math.max(bottom, box.bottom);
          minfs = Math.min(minfs, parseInt(el.style.fontSize));
          if (
            box.left < 70 ||
            box.right > 915 ||
            box.bottom > 1650 ||
            !el.querySelector('.w[data-i="' + n + '"]')
          )
            errors.push([
              b.id,
              n,
              box.left,
              box.right,
              box.bottom,
              el.textContent,
            ]);
          checked.add(b.id + ":" + n);
        }
      return {
        min,
        max,
        bottom,
        minfs,
        errors,
        checked: checked.size,
        pages: pages.size,
        duration: SV.duration,
      };
    });
    console.log(result);
    if (result.errors.length || errors.length)
      throw Error("Contrôle des sous-titres ou du rendu en échec");
  } else if (cover) {
    await page.screenshot({
      path: hybrid ? "out/AKTE10-v8-cover.png" : "out/AKTE10-cover.png",
    });
    await page.screenshot({
      clip: { x: 0, y: 240, width: 1080, height: 1440 },
      path: hybrid ? "out/AKTE10-v8-grid.png" : "out/AKTE10-grid.png",
    });
  } else {
    const [
      from = "0",
      to = String(duration),
      name = hybrid
        ? "AKTE10-v8"
        : hook
          ? "Choix-" + hook
          : short
            ? "AKTE10-30s"
            : "AKTE10",
    ] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
    const cdp = await page.context().newCDPSession(page);
    const fps = 30,
      start = Math.round(+from * fps),
      end = Math.round(+to * fps);
    const dest = "out/" + name + ".mp4";
    const ff = spawn(
      "ffmpeg",
      [
        "-y",
        "-loglevel",
        "error",
        "-f",
        "image2pipe",
        "-framerate",
        String(fps),
        "-i",
        "pipe:0",
        "-ss",
        String(start / fps),
        "-i",
        short ? "out/short6.wav" : "out/score6.wav",
        ...(hook ? ["-af", "afade=t=out:st=5.413:d=0.12"] : []),
        "-t",
        String((end - start) / fps),
        "-vf",
        "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p",
        "-colorspace",
        "bt709",
        "-color_range",
        "tv",
        "-color_trc",
        "bt709",
        "-color_primaries",
        "bt709",
        "-g",
        "60",
        "-c:v",
        "libx264",
        "-threads",
        "2",
        "-preset",
        "veryfast",
        "-crf",
        "20",
        "-maxrate",
        "10M",
        "-bufsize",
        "17M",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "256k",
        "-movflags",
        "+faststart",
        dest,
      ],
      { stdio: ["pipe", "inherit", "inherit"] },
    );
    const done = once(ff, "close"),
      now = Date.now();
    try {
      for (let i = start; i < end; i++) {
        await page.evaluate((t) => SV.seek(t), i / fps);
        const { data } = await cdp.send("Page.captureScreenshot", {
          format: "jpeg",
          quality: 94,
          optimizeForSpeed: true,
        });
        if (!ff.stdin.write(Buffer.from(data, "base64")))
          await once(ff.stdin, "drain");
        if ((i - start) % 90 === 0)
          console.log(i, end, Math.round((Date.now() - now) / 100) / 10 + " s");
        if (errors.length) throw Error(errors.join(" "));
      }
    } finally {
      ff.stdin.end();
    }
    if ((await done)[0]) throw Error("Échec ffmpeg");
    console.log(dest);
  }
} finally {
  await browser.close();
}
