// Exécuter depuis l'épisode : node controle-bras.cjs [début] [fin] [ips] [--detail] [--render] [--strict]
// --strict donne le code de sortie 2 si des alertes restent à examiner.
// Le script n'altère ni l'animation ni les fichiers sources. Instrumentation Playwright en mémoire.
// Par défaut toutes les images du Reel à 30 i/s. Les seuils décrivent le
// dessin projeté, pas l’anatomie réelle. Les objets de premier plan restent
// à vérifier visuellement. --render construit aussi les nœuds SVG du film.
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "../..");
const base = "http://episode.local/";

const args = process.argv.slice(2);
const [a = 0, z = 2683 / 30, fps = 30] = args
  .filter((v) => !v.startsWith("--"))
  .map(Number);
(async () => {
  if (![a, z, fps].every(Number.isFinite) || a < 0 || a >= z || fps <= 0)
    throw Error(
      "Usage : node controle-bras.cjs [début] [fin] [ips] [--detail] [--render] [--strict]",
    );
  const b = await chromium.launch(
    process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {},
  );
  try {
    const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    const errors = [];
    pg.on("pageerror", (e) => errors.push(e.message));
    let loaded = false;
    await pg.route("**/*", async (route) => {
      const u = new URL(route.request().url());
      const file = path.resolve(root, "." + u.pathname);
      if (
        u.origin + "/" !== base ||
        !file.startsWith(root + path.sep) ||
        !fs.existsSync(file)
      ) {
        errors.push("Ressource inaccessible : " + u.pathname);
        return route.abort();
      }
      if (file !== path.join(root, "serie/lib/persona.js"))
        return route.fulfill({ path: file });
      // Persona.util.rig(params) ne fournit que les ancres externes. Le code
      // servi en mémoire observe aussi les coudes du même squelette résolu.
      const source = fs.readFileSync(file, "utf8");
      const code = source.replace(
        /(const\s+R\s*=\s*rig\(p,\s*L\),\s*side\s*=\s*R\.side,[^;]*;)/,
        "$1\n if(window.__armsProbe && window.__armsProbe(g,p,R))return R.anchors;",
      );
      loaded = source !== code;
      return route.fulfill({ contentType: "text/javascript", body: code });
    });
    await pg.goto(base + "videos/akte-hamm-erbe/index.html?render=1");
    await pg.waitForFunction(() => window.SV && (SV.ready || SV.error), null, {
      timeout: 15000,
    });
    if (errors.length) throw Error(errors.join("\n"));
    if (!loaded) throw Error("Point de contrôle Persona introuvable");
    const report = await pg.evaluate(
      ({ a, z, fps, render }) => {
        if (SV.error) throw Error(SV.error);
        const tags = Object.fromEntries(
          Object.entries(CAST).map(([k, v]) => [v.seed, k]),
        );
        const minus = (a, b) => a.map((x, i) => x - b[i]);
        const dist = (a, b) => Math.hypot(...minus(a, b));
        const cross = (a, b, c) =>
          (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        const intersects = ([a, b], [c, d]) =>
          cross(a, b, c) * cross(a, b, d) < 0 &&
          cross(c, d, a) * cross(c, d, b) < 0;
        let t,
          ix = 0,
          seen = {},
          last = {},
          scan = 0,
          count = 0;
        const cuts = [
          0, 1.35, 1.66, 4.07, 5.55, 8.095, 13.46, 17.404, 21.03,
          25.19, 30.34, 32.45, 33.65, 35.6, 37.53, 39.1, 44.88, 47.55, 49.13,
          51.51, 55.04, 56.88, 58.8, 62.44, 66.86, 71.46, 72.7, 76.22, 80.03,
          82.52, 85.34, 88.97,
        ];
        const events = new Map();
        // Un même personnage peut être composé en plusieurs passes. Si un bras
        // est masqué sur le corps, on récupère la vraie pose projetée de sa manche
        // dans le calque only:armL/armR. La main redessinée par-dessus un papier
        // ne doit ni ajouter un second acteur ni rétablir les coudes par défaut.
        const layers = new WeakMap(),
          poses = new Map(),
          latest = new Map();
        let projected = 0,
          measured = 0;
        window.__armsProbe = (g, p, R) => {
          const name = tags[p.seed] || "seed" + p.seed;
          const only = p.only ? [].concat(p.only) : null;
          const parts = ["L", "R"].filter((k) =>
            only
              ? only.includes("arm" + k) || only.includes("arms")
              : !p.hide?.includes("arm" + k),
          );
          if (only && !parts.length) return !render;
          let base = only && (layers.get(g) || latest.get(name));
          if (!base) {
            const seq = (seen[name] = (seen[name] || 0) + 1);
            const id = name + (seq > 1 ? "#" + seq : "");
            base = { id, p, R, arms: {} };
            poses.set(id, base);
            latest.set(name, base);
          }
          layers.set(g, base);
          for (const k of parts) {
            if (only && !base.arms[k]) projected++;
            base.arms[k] = { R, p };
          }
          return !render;
        };
        function inspect({ id, p, R, arms }) {
          const prev = last[id],
            cut = cuts.some((c) => t >= c && t - 1 / fps + 1e-7 < c);
          const continuous =
            !cut &&
            prev &&
            prev.ix === ix - 1 &&
            prev.facing === p.facing &&
            prev.side === R.side;
          const sides = {};
          const add = (what, score, val, pose, aux) => {
            const key = id + " " + what;
            if (!events.has(key)) events.set(key, []);
            const ls = events.get(key);
            if (!ls.length || ls.at(-1).ix < ix - 1)
              ls.push({ id, what, from: t, max: -Infinity });
            const rec = ls.at(-1);
            rec.ix = ix;
            rec.to = t;
            if (score > rec.max)
              Object.assign(rec, { peak: t, max: score, val, pose, aux });
          };
          count++;
          for (const k of ["L", "R"]) {
            if (!arms[k]) continue;
            measured++;
            const { R, p } = arms[k];
            const J = R["A" + k],
              [sh, el, wr] = J,
              hand = R.handOf(J);
            const segs = [
              [sh, el],
              [el, hand],
            ];
            sides[k] = { segs, el, hand, sh };
            const reach = dist(sh, hand);
            const pose = [sh, el, hand].map((q) => q.map((v) => Math.round(v)));
            const key = ["pose", "joint", "reach", "arm"]
              .map((m) => m + k)
              .find((m) => p[m]);
            const aux = [
              key,
              p[key]?.flat().map((n) => Math.round(n * 10) / 10),
              p["bend" + k],
            ];
            const [u, v, w] = [dist(sh, el), dist(el, wr), dist(sh, wr)];
            if (
              ![u, v, w, reach].every(Number.isFinite) ||
              Math.min(u, v) < 0.01
            ) {
              add(
                "joint-invalide-" + k,
                1,
                "coordonnées ou segment invalides",
                pose,
                aux,
              );
              continue;
            }
            const angle =
              (Math.acos(
                Math.max(
                  -1,
                  Math.min(1, (u * u + v * v - w * w) / (2 * u * v)),
                ),
              ) *
                180) /
              Math.PI;
            // Un bras projeté vers nous peut être court et pourtant bien
            // ouvert. Ramener le seuil à la longueur visible, sans descendre
            // sous le diamètre de la paume. Bras standard 58 + 54 + 10.
            const close = Math.max(23, (35 / 122) * (u + v + dist(wr, hand)));
            if (angle < 31 || reach < close)
              add(
                "pli-" + k,
                Math.max(31 - angle, close - reach),
                "angle " +
                  angle.toFixed(1) +
                  "° épaule-main " +
                  reach.toFixed(1),
                pose,
                aux,
              );
            const old = continuous && prev.sides[k];
            if (old) {
              const dh = dist(minus(hand, sh), minus(old.hand, old.sh)),
                de = dist(minus(el, sh), minus(old.el, old.sh));
              if (Math.max(dh, de) > Math.max(28, 720 / fps))
                add(
                  "saut-" + k,
                  Math.max(dh, de),
                  "main " + dh.toFixed(1) + " coude " + de.toFixed(1),
                  pose,
                  aux,
                );
            }
          }
          const { L, R: Rt } = sides;
          if (!R.side && L && Rt) {
            const pose = [L, Rt].map((v) =>
              [v.sh, v.el, v.hand].map((q) => q.map(Math.round)),
            );
            if (L.segs.some((s) => Rt.segs.some((r) => intersects(s, r))))
              add("CROISEMENT", 1, "segments", pose);
            const d = dist(L.hand, Rt.hand);
            if (d < 23) add("contact-mains", 23 - d, d.toFixed(1), pose);
            const e = dist(L.el, Rt.el);
            if (e < 27) add("contact-coudes", 27 - e, e.toFixed(1), pose);
            for (const [k, arm] of Object.entries(sides)) {
              const opp = k === "L" ? Rt : L;
              const near = dist(arm.hand, opp.sh);
              if (near < 31)
                add(
                  "main-épaule-opposée-" + k,
                  31 - near,
                  near.toFixed(1),
                  pose,
                );
            }
          }
          last[id] = { ix, sides, facing: p.facing, side: R.side };
        }
        const scene = window.frame8 || window.frame7;
        const run = render || !scene ? (t) => SV.seek(t) : scene;
        for (
          ix = Math.ceil(a * fps - 1e-8);
          ix < Math.min(z, SV.duration) * fps - 1e-7;
          ix++
        ) {
          t = ix / fps;
          seen = {};
          poses.clear();
          latest.clear();
          run(t);
          for (const body of poses.values()) inspect(body);
          scan++;
        }
        return {
          scan,
          count,
          projected,
          measured,
          list: [...events.values()].flat().sort((a, b) => a.from - b.from),
        };
      },
      { a, z, fps, render: args.includes("--render") },
    );
    if (errors.length) throw Error(errors.join("\n"));
    console.log(
      report.scan +
        " images, " +
        report.count +
        " poses, " +
        report.measured +
        " bras dont " +
        report.projected +
        " bras sur calques séparés, " +
        report.list.length +
        " alertes géométriques avant masquage.",
    );
    if (!report.count && a === 0 && z >= 89)
      throw Error("Aucune pose détectée");
    for (const e of report.list)
      console.log(
        [
          e.from.toFixed(3) + "–" + e.to.toFixed(3),
          e.id,
          e.what,
          "@" + e.peak.toFixed(3),
          e.val,
          args.includes("--detail") ? JSON.stringify([e.pose, e.aux]) : "",
        ].join(" "),
      );
    if (args.includes("--strict") && report.list.length) process.exitCode = 2;
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
