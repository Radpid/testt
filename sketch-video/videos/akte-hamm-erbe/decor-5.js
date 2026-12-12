/* decor-5.js — AKTE 10 (« الأرض للطبيب ») — Refonte visuelle v5, Vague 1A :
 * 7 objets vectoriels héros 100 % code (rough.js + SVG pur), autonomes vis-à-vis de l'ordre de chargement.
 *
 * Objets enregistrés sur window.EpDecor :
 *   1. D.parcelleHero(g, o)    — parcelle 2,3 ha, 4 bornes jaunes, mode loupe, morph -> pignon, marque réclamation
 *   2. D.fermeEpuree(g, o)     — ferme ouest-allemande épurée (pignon exact (0,-200)..(±240,0)), fumée, petit arbre
 *   3. D.panneauRefus(g, o)    — panneau « دار العجزة » + croix noire ✗ animée & pivotable 0..45° (0 rouge)
 *   4. D.tasseVapeur(g, o)     — grande tasse chaude + soucoupe + fenêtre croisillons '+' + 3 volutes + cuillère + morph tube
 *   5. D.stethoscopeHero(g, o) — stéthoscope médical au trait (mode autonome ou wear drapé sur MED, pavillon -> loupe)
 *   6. D.porteCombine(g, o)    — mode "door" (porte bois + 3 arcs toc-toc) | mode "phone" (combiné filaire + cordon spiralé)
 *   7. D.contratPlume(g, o)    — grand Vertrag notarié 22.01.2016 + plume calligraphique signant + sceau de cire jaune
 *
 * Règles graphiques absolues :
 *   - 0 rouge, 0 rose, 0 PNG, 0 image externe.
 *   - Vert sauge (#4A7C59 / #EBF2EC) STRICTEMENT réservé à parcelleHero + micro-touche végétale sur fermeEpuree (<= 5 %).
 *   - 100 % déterministe (graines rough.js fixes, aucun Math.random()).
 *   - Tolère o = {} sans erreur et expose .essais = [...] pour tools/essai_decor.mjs.
 */
(function () {
  "use strict";
  const SC = window.SketchCast;
  const U = SC.util;
  const NS = "http://www.w3.org/2000/svg";

  // ───────────────────────── palette stricte v5 (0 rouge, 0 rose)
  const INK = "#1C1A1C";
  const DARK = "#3A383A";
  const MUTED = "#6B686B";
  const WARM_M = "#9B9790";
  const WARM_L = "#CFCBC4";
  const WARM_XL = "#EFEFE8";
  const SH = "#D8D5CE";
  const PAPER = "#F7F7F1";
  const CREAM = "#FBFBF6";
  const WHITE = "#FFFFFF";
  const YEL = "#F8CE4E";
  const YEL_D = "#D8A420";
  const YEL_L = "#FEF4CF";
  const SAGE = "#4A7C59";
  const SAGE_BG = "#EBF2EC";
  const SAGE_D = "#355D41";

  const MAT = {
    white: { base: WHITE },
    cream: { base: CREAM },
    paper: { base: PAPER },
    warmXL: { base: WARM_XL, hatch: WARM_L, gap: 7, fw: 1.1 },
    warmL: { base: "#E6E3DC", hatch: "#B5B1AA", gap: 6, fw: 1.15 },
    warmM: { base: WARM_L, hatch: "#8C8882", gap: 5.5, fw: 1.25 },
    warmD: { base: "#A9A59E", hatch: "#5E5B58", gap: 5, fw: 1.35 },
    charcoal: { base: "#4E4C4E", hatch: INK, gap: 4.5, fw: 1.5 },
    inkDark: { base: DARK, hatch: INK, gap: 4.2, fw: 1.5 },
    yellow: { base: YEL, hatch: YEL_D, gap: 5.2, fw: 1.3 },
    yellowSoft: { base: YEL_L, hatch: "#E6C458", gap: 6.5, fw: 1.1 },
    // STRICTEMENT limité à parcelleHero + micro-feuillage fermeEpuree
    sage: { base: SAGE_BG, hatch: SAGE, gap: 6.2, fw: 1.55 },
    sageSoft: { base: SAGE_BG, hatch: SAGE, gap: 8.5, fw: 1.25 },
  };

  // ───────────────────────── utilitaires locaux déterministes
  let _uid = 1;
  const uid = (p) => `d5_${p}_${_uid++}`;
  const f = (v) => Math.round(v * 10) / 10;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const rad = (deg) => (deg * Math.PI) / 180;
  const deg = (r) => (r * 180) / Math.PI;
  const hs = (n) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const hasArabic = (s) => /[\u0600-\u06FF]/.test(String(s || ""));

  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    if (attrs) {
      for (const k in attrs) {
        if (attrs[k] != null) n.setAttribute(k, attrs[k]);
      }
    }
    if (parent) parent.appendChild(n);
    return n;
  };

  const ln = (g, d, sw, col, extra) =>
    el(
      "path",
      Object.assign(
        {
          d,
          fill: "none",
          stroke: col || INK,
          "stroke-width": sw || 2.4,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        },
        extra
      ),
      g
    );

  const poly = (pts, close) =>
    "M" +
    pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(" L") +
    (close ? " Z" : "");

  const circ = (cx, cy, r) =>
    `M${f(cx - r)} ${f(cy)} A${f(r)} ${f(r)} 0 1 1 ${f(cx + r)} ${f(cy)} A${f(r)} ${f(r)} 0 1 1 ${f(cx - r)} ${f(cy)} Z`;

  const ell = (cx, cy, rx, ry) =>
    `M${f(cx - rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 1 ${f(cx + rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 1 ${f(cx - rx)} ${f(cy)} Z`;

  const shadow = (g, d, dx = 8, dy = 10, op = 1) =>
    el(
      "path",
      { d, fill: SH, transform: `translate(${f(dx)} ${f(dy)})`, opacity: op === 1 ? null : f(op) },
      g
    );

  function addClip(g, shapeTag, shapeAttrs) {
    const id = uid("cp");
    const defs = el("defs", null, g);
    const cp = el("clipPath", { id }, defs);
    el(shapeTag, shapeAttrs, cp);
    return el("g", { "clip-path": `url(#${id})` }, g);
  }

  // Révélation progressive sans tremblement d'un trait rough.js via pathLength
  function revealNode(node, p) {
    if (!node) return;
    const t = clamp(p, 0, 1);
    if (t <= 0.002) {
      node.setAttribute("opacity", "0");
      return;
    }
    if (t >= 0.998) return;
    const paths = node.tagName === "path" ? [node] : Array.from(node.querySelectorAll("path"));
    paths.forEach((pt) => {
      pt.setAttribute("pathLength", "1000");
      pt.setAttribute("stroke-dasharray", "1000");
      pt.setAttribute("stroke-dashoffset", f(1000 * (1 - t)));
      pt.setAttribute("stroke-linecap", "round");
    });
  }

  // Échantillonnage cubique Bézier + découpe exacte à longueur d'arc p (0..1)
  function evalCubic(p0, p1, p2, p3, t) {
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ];
  }

  function sampleCubics(segs, steps = 20) {
    const pts = [];
    segs.forEach((s, idx) => {
      const start = idx === 0 ? 0 : 1;
      for (let i = start; i <= steps; i++) {
        pts.push(evalCubic(s[0], s[1], s[2], s[3], i / steps));
      }
    });
    return pts;
  }

  function subPolyline(pts, p) {
    const t = clamp(p, 0, 1);
    if (!pts.length) return { d: "", pt: [0, 0], ang: 0, pts: [] };
    if (pts.length === 1 || t <= 0.0005) {
      const ang = pts.length > 1 ? Math.atan2(pts[1][1] - pts[0][1], pts[1][0] - pts[0][0]) : 0;
      return { d: "", pt: pts[0], ang, pts: [pts[0]] };
    }
    const lens = [0];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      lens.push(total);
    }
    const target = total * t;
    const out = [pts[0]];
    let ang = 0;
    for (let i = 1; i < pts.length; i++) {
      if (lens[i] < target) {
        out.push(pts[i]);
        ang = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]);
      } else {
        const segLen = lens[i] - lens[i - 1] || 1;
        const frac = clamp((target - lens[i - 1]) / segLen, 0, 1);
        const endPt = lerp2(pts[i - 1], pts[i], frac);
        out.push(endPt);
        ang = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]);
        break;
      }
    }
    return { d: poly(out, false), pt: out[out.length - 1], ang, pts: out };
  }

  // Étoile d'éclat 4 branches éditoriale (jaune #F8CE4E + contour encre)
  function sparkle(g, cx, cy, r, o = {}) {
    const col = o.col || YEL;
    const sw = o.sw != null ? o.sw : 2.1;
    const ri = r * 0.28;
    const d =
      `M${f(cx)} ${f(cy - r)} Q${f(cx + ri * 0.4)} ${f(cy - ri * 0.4)} ${f(cx + r)} ${f(cy)} ` +
      `Q${f(cx + ri * 0.4)} ${f(cy + ri * 0.4)} ${f(cx)} ${f(cy + r)} ` +
      `Q${f(cx - ri * 0.4)} ${f(cy + ri * 0.4)} ${f(cx - r)} ${f(cy)} ` +
      `Q${f(cx - ri * 0.4)} ${f(cy - ri * 0.4)} ${f(cx)} ${f(cy - r)} Z`;
    const node = el("path", { d, fill: col, stroke: INK, "stroke-width": sw, "stroke-linejoin": "round", opacity: o.op }, g);
    if (r >= 12) el("circle", { cx: f(cx), cy: f(cy), r: f(r * 0.17), fill: WHITE, opacity: o.op }, g);
    return node;
  }

  const TW_FONT = "'AKTE Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace";
  const AR_FONT = "'Plex Arabic', sans-serif";
  const DE_FONT = "Kalam, 'Comic Sans MS', cursive";

  function tx(g, str, x, y, size, o = {}) {
    const s = String(str == null ? "" : str);
    const ar = o.ar != null ? o.ar : hasArabic(s);
    const font = o.font || (o.mono ? TW_FONT : ar ? AR_FONT : DE_FONT);
    const attrs = {
      x: f(x),
      y: f(y),
      "font-family": font,
      "font-weight": o.weight != null ? o.weight : 700,
      "font-size": f(size || 24),
      fill: o.fill || INK,
      "text-anchor": o.anchor || "middle",
    };
    if (o.ls != null) attrs["letter-spacing"] = o.ls;
    if (o.rtl != null ? o.rtl : ar) attrs.direction = "rtl";
    if (o.transform) attrs.transform = o.transform;
    if (o.op != null) attrs.opacity = f(o.op);
    if (o.halo) {
      attrs.stroke = o.halo === true ? WHITE : o.halo;
      attrs["stroke-width"] = o.haloW || 6;
      attrs["stroke-linejoin"] = "round";
      attrs["paint-order"] = "stroke";
    }
    const n = el("text", attrs, g);
    n.textContent = s;
    return n;
  }

  const D = (window.EpDecor = window.EpDecor || {});

  /* ═══════════════════════════════════════════════════════════════════════════
   * 1 · D.parcelleHero(g, o = {})  —  scènes b1, b7a, b13, b17, cover
   * Trapèze cadastral 2,3 ha : TL(-230,-120), TR(230,-120), BR(280,130), BL(-280,130).
   * Morph fold=1 -> pignon exact (0,-300), (240,-100), (-240,-100) [raccord b1(540,860) -> b3(540,760)].
   * ═══════════════════════════════════════════════════════════════════════════ */
  D.parcelleHero = (g, o = {}) => {
    o = Object.assign(
      {
        trace: 1,
        fill: 1,
        stones: 4,
        loupe: false,
        fold: 0,
        lift: 0,
        stampMark: 0,
        size: 1,
        seed: 5101,
      },
      o
    );

    const trace = clamp(o.trace, 0, 1);
    const fillP = clamp(o.fill, 0, 1);
    const fold = clamp(o.fold, 0, 1);
    const lift = clamp(o.lift, 0, 1);
    const stampP = clamp(o.stampMark, 0, 1);
    const sz = o.size || 1;
    const isLoupe = !!o.loupe;

    // Normalisation des 4 bornes cadastrales (nombre 0..4 ou tableau [0..1]×4)
    let stArr;
    if (Array.isArray(o.stones)) {
      stArr = [0, 1, 2, 3].map((i) => clamp(o.stones[i] || 0, 0, 1));
    } else {
      const n = clamp(Number(o.stones == null ? 4 : o.stones), 0, 4);
      stArr = [0, 1, 2, 3].map((i) => clamp(n - i, 0, 1));
    }

    const root = sz === 1 ? g : el("g", { transform: `scale(${f(sz)})` }, g);
    const C = U.ctx(root, o.seed, false, 1);

    // Sommets de base (raccord exact plan-v5-refonte.md § 3.2 b1 -> b3)
    const basePts = [
      [-230, -120], // TL
      [230, -120],  // TR
      [280, 130],   // BR
      [-280, 130],  // BL
    ];
    const foldPts = [
      [0, -300],    // apex
      [0, -300],    // apex
      [240, -100],  // eave R
      [-240, -100], // eave L
    ];

    const liftY = -28 * lift * (1 - fold);
    const curPts = basePts.map((pt, i) => {
      const m = lerp2(pt, foldPts[i], fold);
      return [m[0], m[1] + liftY];
    });
    const parcelD = poly(curPts, true);
    const center = [
      (curPts[0][0] + curPts[1][0] + curPts[2][0] + curPts[3][0]) / 4,
      (curPts[0][1] + curPts[1][1] + curPts[2][1] + curPts[3][1]) / 4,
    ];

    const loupeR = 265;
    const lensR = 244;
    const mapScale = isLoupe ? 0.72 : 1;

    // Sous-calque carte cadastrale (clippé + cadré à 0.72× dans le verre si loupe: true pour garder les 4 bornes visibles)
    let mapG = root;
    if (isLoupe) {
      // Ombre portée globale de la loupe + manche
      el("circle", { cx: 10, cy: 14, r: loupeR + 2, fill: SH, opacity: 0.72 }, root);
      // Fond papier clair de la lentille
      el("circle", { cx: 0, cy: 0, r: lensR, fill: CREAM }, root);
      const lensClip = addClip(root, "circle", { cx: 0, cy: 0, r: lensR });
      mapG = el("g", { transform: `scale(${mapScale})` }, lensClip);
    }
    const CM = C.sub(mapG);

    // 1) Quadrillage cadastral en perspective (disparaît proprement quand fold monte)
    const gridOp = clamp(1 - fold * 1.45, 0, 1);
    const gridTrace = clamp(trace / 0.65, 0, 1);
    if (gridOp > 0.02 && gridTrace > 0.01) {
      const gg = el("g", { opacity: f(gridOp) }, mapG);
      // Plan cadastral de fond en perspective légère
      const gTopY = -182, gBotY = 192;
      const topHalf = 278, botHalf = 342;
      // Feuille cadastrale pâle (sauf en mode loupe où le verre porte déjà le fond)
      if (!isLoupe) {
        const sheetPts = [[-topHalf, gTopY], [topHalf, gTopY], [botHalf, gBotY], [-botHalf, gBotY]];
        const sheetD = poly(sheetPts, true);
        el("path", { d: sheetD, fill: CREAM, opacity: f(0.75 * gridTrace) }, gg);
        const sNode = U.stroke(C.sub(gg), "cframe", sheetD, { sw: 1.8, stroke: WARM_L, r: 0.55, single: true });
        revealNode(sNode, gridTrace);
      }

      // Lignes de perspective verticales (fuyantes vers l'horizon)
      const cols = 8;
      for (let i = 0; i <= cols; i++) {
        const u = i / cols;
        const xT = lerp(-topHalf, topHalf, u);
        const xB = lerp(-botHalf, botHalf, u);
        const isEdge = i === 0 || i === cols;
        const line = ln(
          gg,
          `M${f(xT)} ${gTopY} L${f(xB)} ${gBotY}`,
          isEdge ? 1.5 : 1.1,
          isEdge ? WARM_L : "#E2DFD7",
          { opacity: 0.9 }
        );
        revealNode(line, clamp((gridTrace - i * 0.04) / 0.65, 0, 1));
      }
      // Lignes horizontales de grille cadastrale (espacement perspectif)
      const rows = [0, 0.16, 0.33, 0.52, 0.74, 1.0];
      rows.forEach((v, idx) => {
        const y = lerp(gTopY, gBotY, v);
        const hw = lerp(topHalf, botHalf, v);
        const line = ln(gg, `M${f(-hw)} ${f(y)} L${f(hw)} ${f(y)}`, 1.1, "#E2DFD7", { opacity: 0.9 });
        revealNode(line, clamp((gridTrace - idx * 0.05) / 0.65, 0, 1));
      });

      // Limites de parcelles voisines (gris chaud neutre — 0 vert hors parcelle !)
      const nbLines = [
        `M${f(-230)} -120 L${f(-268)} -175`,
        `M${f(230)} -120 L${f(264)} -175`,
        `M${f(-280)} 130 L${f(-328)} 185`,
        `M${f(280)} 130 L${f(330)} 185`,
        `M${f(-256)} 5 L${f(-316)} 18`,
        `M${f(256)} 5 L${f(316)} -12`,
      ];
      nbLines.forEach((d, idx) => {
        const l = ln(gg, d, 1.6, WARM_L, { "stroke-dasharray": "7 6" });
        revealNode(l, clamp((gridTrace - 0.25 - idx * 0.04) / 0.55, 0, 1));
      });

      // Micro-numéros de cadastre discrets hors parcelle (uniquement si pas loupe pour rester ultra-épuré)
      if (!isLoupe && gridTrace > 0.55) {
        const numOp = clamp((gridTrace - 0.55) / 0.45, 0, 1) * 0.8;
        tx(gg, "14", -252, -148, 13, { fill: WARM_M, mono: true, weight: 400, op: numOp });
        tx(gg, "17", 248, -148, 13, { fill: WARM_M, mono: true, weight: 400, op: numOp });
        tx(gg, "22", -294, 168, 13, { fill: WARM_M, mono: true, weight: 400, op: numOp });
        tx(gg, "29", 292, 168, 13, { fill: WARM_M, mono: true, weight: 400, op: numOp });
        // Mini repère Nord discret en haut-droite
        const nx = 248, ny = -158;
        ln(gg, `M${nx + 18} ${ny + 10} L${nx + 18} ${ny - 8} M${nx + 14} ${ny - 3} L${nx + 18} ${ny - 8} L${nx + 22} ${ny - 3}`, 1.6, MUTED, { opacity: numOp });
      }
    }

    // 2) Ombre portée de la parcelle (se creuse avec lift)
    if (trace > 0.12) {
      const shDx = lerp(7, 15, lift) * (1 - fold * 0.4);
      const shDy = lerp(10, 26, lift) * (1 - fold * 0.4);
      const shOp = clamp((trace - 0.12) / 0.4, 0, 1) * lerp(0.82, 0.58, lift);
      shadow(mapG, parcelD, shDx, shDy, shOp);
    }

    // 3) Remplissage vert sauge (#EBF2EC + hachures #4A7C59 + sillons agricoles)
    // En mode fold -> 1, le remplissage glisse doucement du vert sauge vers un ton pignon neutre crème/gris chaud
    if (fillP > 0.01) {
      const pClip = addClip(mapG, "path", { d: parcelD });
      // Balayage progressif de bas-gauche vers haut-droite sur fill: 0..1
      const revealW = 700 * fillP;
      const fillReveal = addClip(pClip, "rect", { x: -340, y: -340, width: f(revealW), height: 540 });

      const sageOp = clamp(1 - fold * 1.15, 0, 1);
      // Fond neutre du pignon apparaissant quand fold > 0.35
      if (fold > 0.2) {
        el("path", { d: parcelD, fill: CREAM, opacity: f(clamp((fold - 0.2) / 0.6, 0, 1)) }, fillReveal);
      }
      if (sageOp > 0.02) {
        const sg = el("g", { opacity: f(sageOp) }, fillReveal);
        el("path", { d: parcelD, fill: SAGE_BG }, sg);
        // Hachures expressives rough.js en vert sauge #4A7C59
        const hatchNode = U.shape(C.sub(sg), "phatch", parcelD, MAT.sage, { noStroke: true, r: 0.75, gap: 6.5 });
        hatchNode.setAttribute("opacity", "0.82");

        // Sillons agricoles perspectifs très subtils (lisibilité immédiate « terrain agricole »)
        for (let k = 1; k <= 5; k++) {
          const u = k / 6;
          const pTop = lerp2(curPts[0], curPts[1], u);
          const pBot = lerp2(curPts[3], curPts[2], u);
          ln(sg, `M${f(pTop[0])} ${f(pTop[1])} L${f(pBot[0])} ${f(pBot[1])}`, 1.25, SAGE, {
            opacity: 0.34,
            "stroke-dasharray": k % 2 === 0 ? "12 8" : null,
          });
        }
        // Fin liseré lumineux interne en haut de la parcelle
        ln(
          sg,
          `M${f(curPts[0][0] + 10)} ${f(curPts[0][1] + 5)} L${f(curPts[1][0] - 10)} ${f(curPts[1][1] + 5)}`,
          2.6,
          WHITE,
          { opacity: 0.65 }
        );
      }
    }

    // 4) Contour encre rough.js progressif de la parcelle
    const edgeTrace = clamp((trace - 0.15) / 0.85, 0, 1);
    if (edgeTrace > 0.005) {
      const sw = lerp(4.2, 5.0, fold);
      const border = U.stroke(CM, "pborder", parcelD, { sw, stroke: INK, r: 0.85 });
      revealNode(border, edgeTrace);
      // Double trait cadastral interne subtil quand à plat
      if (fold < 0.35 && edgeTrace > 0.6) {
        const inPts = curPts.map((pt) => lerp2(pt, center, 0.06));
        ln(mapG, poly(inPts, true), 1.35, SAGE_D, { opacity: f((1 - fold / 0.35) * 0.45) });
      }
    }

    // 5) Étiquette graphique sobre « 2,3 ha » (PAS de prix 250.000 € !)
    const labelOp = clamp((fillP - 0.3) / 0.5, 0, 1) * clamp(1 - fold * 2.2, 0, 1);
    if (labelOp > 0.03) {
      const lx = center[0] - 46 * stampP;
      const ly = center[1] + 18 * stampP + (isLoupe ? 4 : 0);
      const lg = el("g", { transform: `translate(${f(lx)} ${f(ly)})`, opacity: f(labelOp) }, mapG);
      const pw = isLoupe ? 172 : 142;
      const ph = isLoupe ? 60 : 48;
      const pillD = U.rrect(-pw / 2, -ph / 2, pw, ph, 13);
      shadow(lg, pillD, 4, 5, 0.72);
      U.shape(C.sub(lg), "hapill", pillD, MAT.white, { sw: 2.6, stroke: SAGE_D, r: 0.65 });
      tx(lg, "2,3 ha", 0, isLoupe ? 14 : 11, isLoupe ? 38 : 30, { fill: INK });
    }

    // 6) 4 bornes cadastrales jaunes (Grenzsteine) aux 4 coins
    const stoneVis = clamp(1 - fold * 2.8, 0, 1);
    if (stoneVis > 0.02) {
      curPts.forEach(([bx, by], idx) => {
        const sp = stArr[idx];
        if (sp <= 0.02) return;
        const popScale = sp < 0.72 ? lerp(0.25, 1.14, sp / 0.72) : lerp(1.14, 1.0, (sp - 0.72) / 0.28);
        const sg = el(
          "g",
          {
            transform: `translate(${f(bx)} ${f(by)}) scale(${f(popScale * (isLoupe ? 1.12 : 1))})`,
            opacity: f(clamp(sp * 3, 0, 1) * stoneVis),
          },
          mapG
        );
        // Halo d'éclat jaune pendant l'apparition
        if (sp > 0.18 && sp < 0.88) {
          const ringP = (sp - 0.18) / 0.7;
          el(
            "circle",
            {
              cx: 0,
              cy: 0,
              r: f(16 + ringP * 22),
              fill: "none",
              stroke: YEL,
              "stroke-width": f(4.2 * (1 - ringP * 0.7)),
              opacity: f(1 - ringP),
            },
            sg
          );
        }
        // Borne cadastrale 3D épurée (socle gris pierre + chapeau jaune #F8CE4E + croix arpentage)
        const wS = 26, hS = 26;
        // Ombre
        el("ellipse", { cx: 3, cy: 13, rx: 16, ry: 7, fill: SH }, sg);
        // Fût en pierre grise
        const bodyD = `M${-wS / 2} -4 L${wS / 2} -4 L${wS / 2 + 2} 11 Q0 16 ${-wS / 2 - 2} 11 Z`;
        U.shape(C.sub(sg), "stb" + idx, bodyD, MAT.warmL, { sw: 2.3, r: 0.55 });
        // Face supérieure jaune surligneur #F8CE4E (Grenzstein)
        const capD = U.rrect(-wS / 2, -hS / 2 - 2, wS, hS - 5, 5);
        U.shape(C.sub(sg), "stc" + idx, capD, MAT.yellow, { sw: 2.6, r: 0.55 });
        // Croix gravée de borne foncière
        ln(sg, "M-6 -4.5 L6 -4.5 M0 -10.5 L0 1.5", 2.1, INK);
      });
    }

    // 7) Marque de réclamation jaune/encre (b13 Insolvenzverwalter — 0 rouge, dégagée de « 2,3 ha »)
    if (stampP > 0.01) {
      const stScale = stampP < 0.65 ? lerp(1.45, 0.96, stampP / 0.65) : lerp(0.96, 1.0, (stampP - 0.65) / 0.35);
      const stg = el(
        "g",
        {
          transform: `translate(${f(center[0] + 126)} ${f(center[1] - 58)}) rotate(-11) scale(${f(stScale)})`,
          opacity: f(clamp(stampP * 3.5, 0, 1)),
        },
        mapG
      );
      const bd = U.rrect(-76, -32, 152, 64, 12);
      shadow(stg, bd, 5, 6, 0.75);
      U.shape(C.sub(stg), "stbg", bd, MAT.yellow, { sw: 4.2, stroke: INK, r: 0.8 });
      el("rect", { x: -67, y: -23, width: 134, height: 46, rx: 7, fill: "none", stroke: INK, "stroke-width": 1.8 }, stg);
      // Icône juridique § + réclamation (zéro rouge)
      tx(stg, "§ !", 0, 13, 36, { fill: INK, ls: 2 });
      // Éclats d'encre au choc
      if (stampP > 0.15 && stampP < 0.9) {
        const ep = (stampP - 0.15) / 0.75;
        [-148, -110, -35, 22, 138].forEach((aDeg) => {
          const a = rad(aDeg);
          const r0 = 76 + ep * 12, r1 = r0 + 18 * (1 - ep * 0.4);
          ln(stg, `M${f(Math.cos(a) * r0)} ${f(Math.sin(a) * r0)} L${f(Math.cos(a) * r1)} ${f(Math.sin(a) * r1)}`, 3.2, INK, { opacity: f(1 - ep) });
        });
      }
    }

    // 8) Cadre loupe ronde r = 265 + manche + reflet verre (b7a)
    if (isLoupe) {
      // Reflet verre diagonal en haut-gauche dans la lentille
      const reflG = el("g", { opacity: 0.72 }, root);
      el("path", { d: "M-178 -134 A220 220 0 0 1 -58 -210 L-44 -186 A194 194 0 0 0 -154 -116 Z", fill: WHITE }, reflG);
      el("path", { d: "M-204 -86 A220 220 0 0 1 -188 -114 L-166 -100 A194 194 0 0 0 -180 -76 Z", fill: WHITE }, reflG);
      // Fin liseré interne de lentille
      el("circle", { cx: 0, cy: 0, r: lensR - 2, fill: "none", stroke: WARM_L, "stroke-width": 2.2 }, root);

      // Manche de la loupe vers bas-droite (+43°)
      const hAng = 43;
      const hg = el("g", { transform: `rotate(${hAng})` }, root);
      // Ombre du manche
      el("path", { d: U.rrect(loupeR - 8, -22, 168, 44, 20), fill: SH, transform: "translate(7 10)" }, hg);
      // Virole métallique (jonction cadre-manche)
      U.shape(C.sub(hg), "lferr", U.rrect(loupeR - 8, -17, 34, 34, 6), MAT.warmL, { sw: 3.2, r: 0.6 });
      // Bague d'accent jaune #F8CE4E
      U.shape(C.sub(hg), "lring", U.rrect(loupeR + 22, -19, 18, 38, 4), MAT.yellow, { sw: 2.8, r: 0.55 });
      // Poignée principale en bois sombre / encre
      U.shape(C.sub(hg), "lhand", U.rrect(loupeR + 38, -23, 126, 46, 22), MAT.charcoal, { sw: 3.6, r: 0.7 });
      // Reflet longitudinal sur le manche
      ln(hg, `M${loupeR + 52} -11 L${loupeR + 144} -11`, 3, WARM_L, { opacity: 0.65 });

      // Anneau métallique épais de la loupe (r = 244 .. 265)
      const ringD = `${circ(0, 0, loupeR)} ${circ(0, 0, lensR)}`;
      el("path", { d: ringD, fill: "#E4E1D9", "fill-rule": "evenodd" }, root);
      // Arc de surbrillance jaune discret sur le quart haut-droit de la monture
      ln(root, `M108 -232 A255 255 0 0 1 232 -106`, 7.5, YEL, { opacity: 0.92 });
      // Contours rough.js extérieur et intérieur de la loupe
      U.stroke(C, "lout", circ(0, 0, loupeR), { sw: 4.8, stroke: INK, r: 0.85 });
      U.stroke(C, "lin", circ(0, 0, lensR), { sw: 3.2, stroke: INK, r: 0.65 });
      // Éclat jaune discret sur la monture
      sparkle(root, 186, -184, 17, { col: YEL, sw: 2 });
    }

    const scalePt = (p) => [f(p[0] * sz), f(p[1] * sz)];
    const scaleMapPt = (p) => [f(p[0] * mapScale * sz), f(p[1] * mapScale * sz)];
    return {
      center: scaleMapPt(center),
      corners: curPts.map(scaleMapPt),
      gable: [scalePt([0, -300]), scalePt([240, -100]), scalePt([-240, -100])],
      loupeR: f(loupeR * sz),
      w: f((isLoupe ? 640 : 580) * sz),
      h: f((isLoupe ? 640 : 380) * sz),
    };
  };
  D.parcelleHero.essais = [
    { trace: 1, fill: 1, stones: 4 },
    { trace: 1, fill: 1, stones: 4, loupe: true },
    { trace: 1, fill: 1, stones: [1, 1, 1, 1], stampMark: 1, lift: 0.65 },
  ];

  /* ═══════════════════════════════════════════════════════════════════════════
   * 2 · D.fermeEpuree(g, o = {})  —  scène b3
   * Pignon triangulaire EXACT (0, -200)..(±240, 0) [raccord direct b1 -> b3].
   * Ultra-épurée : murs sobres, grande porte de grange cintrée, 1 cheminée + fumée,
   * 1 petit arbre discret côté gauche (micro-touche végétale <= 5 %).
   * ═══════════════════════════════════════════════════════════════════════════ */
  D.fermeEpuree = (g, o = {}) => {
    o = Object.assign(
      {
        p: 1,
        smoke: 0.5,
        wind: 0,
        scale: 1,
        seed: 5201,
      },
      o
    );

    const p = clamp(o.p, 0, 1);
    const smoke = clamp(o.smoke, 0, 1);
    const wind = clamp(o.wind || 0, -20, 20);
    const sc = o.scale || 1;

    const root = sc === 1 ? g : el("g", { transform: `scale(${f(sc)})` }, g);
    const C = U.ctx(root, o.seed, false, 1);

    const wallW = 412, hw = wallW / 2; // x: -206..+206
    const wallH = 265;                 // y: 0..265 (sol en y = 265)
    const curWallH = wallH * p;

    // 1) Cheminée sobre sur le pan droit du toit + volutes de fumée
    const chimP = clamp((p - 0.08) / 0.5, 0, 1);
    if (chimP > 0.02) {
      const chY = lerp(-105, -172, chimP);
      const cg = el("g", { opacity: f(clamp(chimP * 2, 0, 1)) }, root);
      const chimD = `M98 ${f(chY)} L142 ${f(chY)} L142 -78 L98 -114 Z`;
      shadow(cg, chimD, 6, 5, 0.7);
      U.shape(C.sub(cg), "chim", chimD, MAT.warmM, { sw: 3.1, r: 0.65 });
      // Couronne de cheminée
      U.shape(C.sub(cg), "chcap", U.rrect(92, chY - 12, 56, 14, 3), MAT.warmL, { sw: 2.8, r: 0.55 });
      // 3 volutes de fumée douces et épurées
      if (smoke > 0.01) {
        const smG = el("g", null, cg);
        for (let i = 0; i < 3; i++) {
          const ph = (smoke + i * 0.33) % 1;
          const sx = 120 + ph * 52 + Math.sin(ph * Math.PI * 2 + i) * 10 + wind * 1.4;
          const sy = chY - 22 - ph * 86;
          const sr = lerp(11, 26, ph);
          const sOp = ph < 0.18 ? ph / 0.18 : clamp((1 - ph) / 0.82, 0, 1);
          el("circle", { cx: f(sx), cy: f(sy), r: f(sr), fill: WARM_XL, stroke: WARM_M, "stroke-width": 2.1, opacity: f(sOp * 0.85) }, smG);
          ln(smG, `M${f(sx - sr * 0.45)} ${f(sy - sr * 0.25)} A${f(sr * 0.6)} ${f(sr * 0.6)} 0 0 1 ${f(sx + sr * 0.3)} ${f(sy - sr * 0.45)}`, 1.7, WHITE, { opacity: f(sOp * 0.9) });
        }
      }
    }

    // 2) Murs sobres qui se déploient sous le pignon (y = 0 -> curWallH)
    if (curWallH > 6) {
      // Ombre portée du corps de ferme
      const wallD = `M${-hw} 0 L${hw} 0 L${hw} ${f(curWallH)} L${-hw} ${f(curWallH)} Z`;
      shadow(root, wallD, 10, 10, 0.8);

      const wg = addClip(root, "rect", { x: -hw - 10, y: -1, width: wallW + 20, height: f(curWallH + 2) });
      const CW = C.sub(wg);

      // Façade crépie blanc-crème épurée
      U.shape(CW, "wall", wallD, MAT.cream, { sw: 3.6, r: 0.75 });

      // Ombre portée douce sous l'avant-toit
      el("path", { d: `M${-hw + 2} 0 L${hw - 2} 0 L${hw - 2} 22 L${-hw + 2} 22 Z`, fill: SH, opacity: 0.72 }, wg);

      // Soubassement pierre gris chaud très sobre en bas
      const plinthD = `M${-hw + 2} ${wallH - 30} L${hw - 2} ${wallH - 30} L${hw - 2} ${wallH} L${-hw + 2} ${wallH} Z`;
      U.shape(CW, "plinth", plinthD, MAT.warmL, { sw: 2.2, r: 0.6 });

      // 2 poutres verticales d'angle très discrètes (clin d'œil discret ferme ouest-allemande)
      if (curWallH > 24) {
        ln(wg, `M${-hw + 18} 6 L${-hw + 18} ${wallH - 30}`, 3.2, DARK, { opacity: 0.8 });
        ln(wg, `M${hw - 18} 6 L${hw - 18} ${wallH - 30}`, 3.2, DARK, { opacity: 0.8 });
      }

      // Grande porte de grange cintrée (Deelentor) au centre (x: -74..+74, y: 74..265)
      const dx = 72, archTop = 76, archSpring = 136;
      const doorD =
        `M${-dx} ${wallH} L${-dx} ${archSpring} ` +
        `A${dx} ${archSpring - archTop} 0 0 1 ${dx} ${archSpring} ` +
        `L${dx} ${wallH} Z`;
      // Encadrement pierre/bois autour du cintre
      const frameD =
        `M${-dx - 9} ${wallH} L${-dx - 9} ${archSpring} ` +
        `A${dx + 9} ${archSpring - archTop + 9} 0 0 1 ${dx + 9} ${archSpring} ` +
        `L${dx + 9} ${wallH} Z`;
      U.shape(CW, "dframe", frameD, MAT.warmXL, { sw: 2.8, r: 0.65 });
      U.shape(CW, "door", doorD, MAT.warmM, { sw: 3.4, r: 0.7 });

      // Trait central des deux battants + planches verticales sobres
      ln(wg, `M0 ${archTop + 2} L0 ${wallH}`, 3.0, INK);
      [-48, -24, 24, 48].forEach((px) => {
        const yStart = archSpring - Math.sqrt(Math.max(0, 1 - (px * px) / (dx * dx))) * (archSpring - archTop);
        ln(wg, `M${px} ${f(yStart + 4)} L${px} ${wallH - 2}`, 1.4, MUTED, { opacity: 0.75 });
      });
      // Imposte semi-circulaire lumineuse (accent jaune discret sous le cintre)
      const fanD = `M${-dx + 14} ${archSpring - 4} A${dx - 14} ${archSpring - archTop - 14} 0 0 1 ${dx - 14} ${archSpring - 4} Z`;
      U.shape(CW, "fan", fanD, MAT.yellowSoft, { sw: 2.3, r: 0.55 });
      ln(wg, `M0 ${archSpring - 4} L0 ${archTop + 14} M0 ${archSpring - 4} L-36 ${archTop + 24} M0 ${archSpring - 4} L36 ${archTop + 24}`, 1.8, INK);
      // Poignées / pentures noires sobres
      [-13, 13].forEach((hx) => el("circle", { cx: hx, cy: 196, r: 4.5, fill: INK }, wg));
      [158, 228].forEach((hy) => {
        ln(wg, `M${-dx + 2} ${hy} L${-dx + 22} ${hy}`, 3.6, INK);
        ln(wg, `M${dx - 22} ${hy} L${dx - 2} ${hy}`, 3.6, INK);
      });

      // 2 fenêtres symétriques sobres de part et d'autre de la grange
      [-142, 142].forEach((wx, idx) => {
        const ww = 54, wh = 66, wy = 98;
        const winD = U.rrect(wx - ww / 2, wy, ww, wh, 3);
        shadow(wg, winD, 4, 5, 0.55);
        U.shape(CW, "win" + idx, winD, idx === 0 ? MAT.yellowSoft : MAT.white, { sw: 2.8, r: 0.6 });
        ln(wg, `M${wx} ${wy + 2} L${wx} ${wy + wh - 2} M${wx - ww / 2 + 2} ${wy + wh / 2} L${wx + ww / 2 - 2} ${wy + wh / 2}`, 2.1, INK);
        // Appui de fenêtre
        U.shape(CW, "sill" + idx, U.rrect(wx - ww / 2 - 6, wy + wh - 1, ww + 12, 9, 2), MAT.warmL, { sw: 2.1, r: 0.5 });
      });
    }

    // 3) PIGNON TRIANGULAIRE EXACT (0, -200)..(±240, 0) — raccord direct b1 -> b3 !
    const gablePts = [[0, -200], [240, 0], [-240, 0]];
    const gableD = poly(gablePts, true);
    shadow(root, gableD, 8, 9, 0.72);
    U.shape(C, "gable", gableD, MAT.cream, { sw: 4.0, r: 0.75 });

    // Charpente Fachwerk minimaliste dans le pignon (propre, zéro fouillis)
    ln(root, "M-142 -82 L142 -82", 3.4, DARK);
    ln(root, "M0 -196 L0 -82", 3.4, DARK);
    ln(root, "M-78 -82 L-114 -4", 2.8, DARK);
    ln(root, "M78 -82 L114 -4", 2.8, DARK);

    // Petite lucarne ronde du grenier avec touche chaude jaune #F8CE4E
    U.shape(C, "loft", circ(0, -44, 24), MAT.yellow, { sw: 2.8, r: 0.6 });
    ln(root, "M0 -68 L0 -20 M-24 -44 L24 -44", 2.1, INK);

    // Bandes de rive épaisses du toit (bargeboards gris chaud)
    const roofRimL = "M0 -206 L-248 -2 L-234 6 L0 -190 Z";
    const roofRimR = "M0 -206 L248 -2 L234 6 L0 -190 Z";
    U.shape(C, "rimL", roofRimL, MAT.warmM, { sw: 3.2, r: 0.65 });
    U.shape(C, "rimR", roofRimR, MAT.warmM, { sw: 3.2, r: 0.65 });
    // Petit faîtage propre au sommet
    el("circle", { cx: 0, cy: -200, r: 6.5, fill: DARK, stroke: INK, "stroke-width": 2.2 }, root);

    // 4) 1 petit arbre discret côté gauche (micro-touche végétale vert sauge <= 5 %)
    const treeP = clamp((p - 0.2) / 0.75, 0, 1);
    const treeBaseX = -286;
    const treeBaseY = curWallH;
    if (treeP > 0.02) {
      const tg = el(
        "g",
        {
          transform: `translate(${f(treeBaseX)} ${f(treeBaseY)}) rotate(${f(wind)}) scale(${f(treeP)})`,
          opacity: f(clamp(treeP * 2.5, 0, 1)),
        },
        root
      );
      const CT = C.sub(tg);
      // Ombre au pied de l'arbre
      el("ellipse", { cx: 6, cy: 3, rx: 34, ry: 8, fill: SH, opacity: 0.8 }, tg);
      // Tronc sobre
      const trunkD = "M-9 0 Q-7 -48 -5 -96 L5 -96 Q7 -48 9 0 Z";
      U.shape(CT, "trunk", trunkD, MAT.warmD, { sw: 2.8, r: 0.65 });
      ln(tg, "M-3 -72 L-22 -96 M3 -66 L20 -88", 2.5, INK);
      // Houppier compact et aéré — SEULE micro-touche sauge de la ferme (r ~ 48 px)
      const crownD = U.blob(
        [
          [0, -168],
          [34, -158],
          [52, -130],
          [44, -96],
          [16, -84],
          [-18, -84],
          [-46, -98],
          [-52, -132],
          [-32, -158],
        ],
        0.95
      );
      shadow(tg, crownD, 6, 7, 0.65);
      U.shape(CT, "crown", crownD, MAT.sageSoft, { sw: 3.1, stroke: INK, r: 0.85, gap: 8.5 });
      // Deux touches de lumière internes dans le feuillage
      ln(tg, "M-26 -144 Q-6 -154 14 -144", 2.2, WHITE, { opacity: 0.75 });
    }

    // 5) Ligne de sol épurée
    if (p > 0.15) {
      const gOp = clamp((p - 0.15) / 0.5, 0, 1);
      U.stroke(C, "ground", `M-350 ${f(curWallH)} L275 ${f(curWallH)}`, { sw: 2.8, stroke: INK, r: 0.75 }).setAttribute("opacity", f(gOp));
      ln(root, `M-325 ${f(curWallH + 10)} L-255 ${f(curWallH + 10)} M185 ${f(curWallH + 10)} L250 ${f(curWallH + 10)}`, 1.8, WARM_L, { opacity: f(gOp) });
    }

    const scalePt = (pt) => [f(pt[0] * sc), f(pt[1] * sc)];
    return {
      gable: gablePts.map(scalePt),
      peak: scalePt([0, -200]),
      eaveL: scalePt([-240, 0]),
      eaveR: scalePt([240, 0]),
      door: scalePt([0, 175]),
      chimney: scalePt([120, -172]),
      treeBase: scalePt([treeBaseX, wallH]),
      groundY: f(wallH * sc),
      w: f(625 * sc),
      h: f(470 * sc),
    };
  };
  D.fermeEpuree.essais = [
    { p: 0.04, smoke: 0.2, wind: 0 },
    { p: 0.62, smoke: 0.5, wind: -5 },
    { p: 1, smoke: 0.82, wind: 4 },
  ];

  /* ═══════════════════════════════════════════════════════════════════════════
   * 3 · D.panneauRefus(g, o = {})  —  scène b4 (+ bridge b4 -> b5)
   * Enseigne épurée maison de retraite + texte arabe « دار العجزة », barrée par
   * une grosse croix noire ✗ qui se trace en direct (strike: 0..1) et pivote
   * (rot: 0..45° pour devenir les croisillons '+' de b5). 0 rouge.
   * ═══════════════════════════════════════════════════════════════════════════ */
  D.panneauRefus = (g, o = {}) => {
    o = Object.assign(
      {
        strike: 1,
        rot: 0,
        onlyCross: false,
        scale: 1,
        seed: 5301,
      },
      o
    );

    const strike = clamp(o.strike, 0, 1);
    const rot = clamp(o.rot || 0, -90, 90);
    const onlyCross = !!o.onlyCross;
    const sc = o.scale || 1;

    const root = sc === 1 ? g : el("g", { transform: `scale(${f(sc)})` }, g);
    const C = U.ctx(root, o.seed, false, 1);

    const W = 368, H = 256, hw = W / 2, hh = H / 2;
    const crossR = 152; // rayon de chaque demi-branche : rot=45° -> croisillons '+' exacts 304×304 (tasseVapeur)

    // 1) Panneau directionnel / enseigne (masqué si onlyCross: true)
    if (!onlyCross) {
      // Poteau de panneau discret dessous
      const postD = `M-15 ${hh - 4} L15 ${hh - 4} L17 ${hh + 82} L-17 ${hh + 82} Z`;
      shadow(root, postD, 6, 6, 0.75);
      U.shape(C, "post", postD, MAT.warmM, { sw: 3.0, r: 0.65 });
      ln(root, `M-4 ${hh + 8} L-4 ${hh + 74} M6 ${hh + 14} L6 ${hh + 70}`, 1.4, MUTED);
      // Petite embase au sol
      ln(root, `M-42 ${hh + 82} L42 ${hh + 82}`, 2.6, INK);

      // Cadre de l'enseigne blanche/crème + double bordure sobre
      const boardD = U.rrect(-hw, -hh, W, H, 18);
      shadow(root, boardD, 9, 11, 0.82);
      U.shape(C, "board", boardD, MAT.white, { sw: 3.8, r: 0.75 });
      el("rect", { x: -hw + 11, y: -hh + 11, width: W - 22, height: H - 22, rx: 11, fill: "none", stroke: WARM_L, "stroke-width": 2.1 }, root);

      // Bandeau supérieur gris très pâle avec 2 rivets discrets
      el("path", { d: `M${-hw + 12} ${-hh + 22} Q${-hw + 12} ${-hh + 12} ${-hw + 22} ${-hh + 12} L${hw - 22} ${-hh + 12} Q${hw - 12} ${-hh + 12} ${hw - 12} ${-hh + 22} L${hw - 12} ${-hh + 38} L${-hw + 12} ${-hh + 38} Z`, fill: WARM_XL }, root);
      [-hw + 26, hw - 26].forEach((rx) => {
        el("circle", { cx: rx, cy: -hh + 25, r: 4.5, fill: WARM_L, stroke: INK, "stroke-width": 1.6 }, root);
      });

      // Pictogramme simple & lisible de maison de retraite (bâtiment résidence + canne discrète, 0 rouge)
      const ig = el("g", { transform: "translate(0 -34)" }, root);
      const CI = C.sub(ig);
      // Sol du picto
      ln(ig, "M-86 46 L86 46", 2.4, MUTED);
      // Bâtiment résidence épuré (corps + toit à deux pentes)
      const hBody = U.rrect(-64, -14, 98, 60, 3);
      U.shape(CI, "hb", hBody, MAT.warmXL, { sw: 2.8, r: 0.6 });
      const hRoof = "M-74 -12 L-15 -54 L44 -12 Z";
      U.shape(CI, "hr", hRoof, MAT.warmM, { sw: 3.0, r: 0.65 });
      // Porte cintrée + 5 fenêtres propres
      el("path", { d: "M-26 46 L-26 20 A11 11 0 0 1 -4 20 L-4 46 Z", fill: WHITE, stroke: INK, "stroke-width": 2.2 }, ig);
      [[-50, 0], [-22, -6], [8, 0], [-50, 22], [8, 22]].forEach(([fx, fy]) => {
        el("rect", { x: fx, y: fy, width: 14, height: 14, rx: 1.5, fill: WHITE, stroke: INK, "stroke-width": 1.8 }, ig);
      });
      // Icône canne de marche stylisée à droite de la résidence (lecture immédiate « maison de retraite »)
      ln(ig, "M58 44 L58 -20 A12 12 0 0 1 82 -20 L82 -13", 4.6, INK);
      ln(ig, "M52 44 L64 44", 3.0, DARK);

      // Fin filet séparateur
      ln(root, `M${-hw + 36} 30 L${hw - 36} 30`, 1.6, WARM_L);

      // Texte arabe bien lisible « دار العجزة »
      tx(root, "دار العجزة", 0, 96, 48, { ar: true, rtl: true, fill: INK });
    }

    // 2) Grosse croix noire ✗ tracée en direct (strike: 0..1) et pivotable (rot: 0..45°)
    // 0 ROUGE : encre pure #1C1A1C !
    if (strike > 0.005) {
      const s1 = clamp(strike / 0.5, 0, 1);
      const s2 = clamp((strike - 0.5) / 0.5, 0, 1);
      const k45 = clamp(Math.abs(rot) / 45, 0, 1);
      // À rot=0° sur le panneau : 124 px (cadré net dans l'enseigne sans oblitérer « دار العجزة ») ;
      // en pivotant vers 45° (ou onlyCross), s'allonge exactement à 152 px (= croisillons '+' 304×304 de tasseVapeur)
      const curR = onlyCross ? crossR : lerp(124, crossR, k45);
      const a1 = rad(-45);
      const a2 = rad(45);
      const d1 = `M${f(-Math.cos(a1) * curR)} ${f(-Math.sin(a1) * curR)} L${f(Math.cos(a1) * curR)} ${f(Math.sin(a1) * curR)}`;
      const d2 = `M${f(-Math.cos(a2) * curR)} ${f(-Math.sin(a2) * curR)} L${f(Math.cos(a2) * curR)} ${f(Math.sin(a2) * curR)}`;

      const cyOff = onlyCross ? 0 : lerp(-14, 0, k45);
      const xg = el("g", { transform: `translate(0 ${f(cyOff)}) rotate(${f(rot)})` }, root);
      const CX = C.sub(xg);
      const sw = lerp(13.5, 10.5, k45);
      const haloOp = onlyCross ? 0 : clamp(1 - k45 * 1.4, 0, 1);

      // Fin halo blanc derrière la croix sur le panneau pour détacher les traits sans couper l'arabe
      if (haloOp > 0.02) {
        if (s1 > 0.01) {
          const h1 = ln(xg, d1, sw + 4.5, WHITE, { opacity: f(haloOp * 0.72) });
          revealNode(h1, s1);
        }
        if (s2 > 0.01) {
          const h2 = ln(xg, d2, sw + 4.5, WHITE, { opacity: f(haloOp * 0.72) });
          revealNode(h2, s2);
        }
      }

      // 1re barre de la croix noire
      if (s1 > 0.01) {
        const b1 = U.stroke(CX, "x1", d1, { sw, stroke: INK, r: 1.1, single: true });
        revealNode(b1, s1);
        const b1b = U.stroke(CX, "x1b", d1, { sw: sw * 0.42, stroke: DARK, r: 1.4, single: true });
        revealNode(b1b, s1);
      }
      // 2e barre de la croix noire
      if (s2 > 0.01) {
        const b2 = U.stroke(CX, "x2", d2, { sw, stroke: INK, r: 1.1, single: true });
        revealNode(b2, s2);
        const b2b = U.stroke(CX, "x2b", d2, { sw: sw * 0.42, stroke: DARK, r: 1.4, single: true });
        revealNode(b2b, s2);
      }
    }

    const scalePt = (pt) => [f(pt[0] * sc), f(pt[1] * sc)];
    return {
      center: scalePt([0, 0]),
      crossCenter: scalePt([0, 0]),
      crossR: f(crossR * sc),
      postBase: scalePt([0, hh + 82]),
      w: f(W * sc),
      h: f((onlyCross ? crossR * 2 : H + 82) * sc),
    };
  };
  D.panneauRefus.essais = [
    { strike: 0, rot: 0 },
    { strike: 1, rot: 0 },
    { strike: 1, rot: 45, onlyCross: true },
  ];

  /* ═══════════════════════════════════════════════════════════════════════════
   * 4 · D.tasseVapeur(g, o = {})  —  scène b5 (+ raccords b4->b5 et b5->b6)
   * Fenêtre à croisillons '+' en (0, -180) [alignée sur (540,780) quand tasse en (540,960)],
   * grande tasse chaude sur soucoupe, petite cuillère animée (clink), 3 volutes (steam)
   * + morph central vers tube de stéthoscope (morph: 0..1).
   * ═══════════════════════════════════════════════════════════════════════════ */
  D.tasseVapeur = (g, o = {}) => {
    o = Object.assign(
      {
        windowP: 1,
        steam: 0.4,
        clink: 0,
        morph: 0,
        scale: 1,
        seed: 5401,
      },
      o
    );

    const winP = clamp(o.windowP, 0, 1);
    const steam = o.steam == null ? 0.4 : o.steam;
    const clink = clamp(o.clink, 0, 1);
    const morph = clamp(o.morph, 0, 1);
    const sc = o.scale || 1;

    const root = sc === 1 ? g : el("g", { transform: `scale(${f(sc)})` }, g);
    const C = U.ctx(root, o.seed, false, 1);

    // 1) Fenêtre à croisillons '+' derrière la tasse — centre exact (0, -180), croisillons 304×304
    const winCY = -180;
    const winW = 312, winH = 312;
    const winOp = clamp(1 - morph * 1.15, 0, 1);
    if (winP > 0.01 && winOp > 0.02) {
      const wg = el("g", { transform: `translate(0 ${winCY})`, opacity: f(winOp) }, root);
      const CW = C.sub(wg);
      const fw = winW / 2, fh = winH / 2;

      // Fond vitré lumineux + rayons diagonaux doux (apparaît dès winP > 0.35)
      const glassOp = clamp((winP - 0.3) / 0.7, 0, 1);
      if (glassOp > 0.02) {
        const gClip = addClip(wg, "rect", { x: -fw + 8, y: -fh + 8, width: winW - 16, height: winH - 16, rx: 4 });
        el("rect", { x: -fw, y: -fh, width: winW, height: winH, fill: CREAM, opacity: f(glassOp * 0.9) }, gClip);
        // Rayons de matinée très doux en jaune pâle #FEF4CF
        el("path", { d: "M-160 -160 L-50 -160 L-160 -30 Z M15 -160 L125 -160 L-120 140 L-160 140 L-160 75 Z", fill: YEL_L, opacity: f(glassOp * 0.65) }, gClip);
        // Fines diagonales reflet verre
        ln(gClip, "M-126 -112 L-82 -146 M62 -92 L126 -142 M-118 82 L-64 38", 2.4, WHITE, { opacity: f(glassOp * 0.9) });
      }

      // Cadre rectangulaire de la fenêtre qui se trace autour des croisillons '+'
      const frameP = clamp(winP, 0, 1);
      const outD = U.rrect(-fw, -fh, winW, winH, 6);
      const inD = U.rrect(-fw + 12, -fh + 12, winW - 24, winH - 24, 3);
      if (frameP > 0.15) {
        shadow(wg, outD, 7, 8, clamp((frameP - 0.15) / 0.6, 0, 1) * 0.55);
      }
      const fOut = U.stroke(CW, "wfout", outD, { sw: 4.0, stroke: INK, r: 0.75 });
      revealNode(fOut, frameP);
      const fIn = U.stroke(CW, "wfin", inD, { sw: 2.0, stroke: MUTED, r: 0.55, single: true });
      revealNode(fIn, clamp((frameP - 0.2) / 0.8, 0, 1));

      // Croisillons droits '+' (exactement 304×304 = raccord pivot 45° de panneauRefus !)
      const mSpan = 152;
      U.stroke(CW, "mulV", `M0 ${-mSpan} L0 ${mSpan}`, { sw: 9.5, stroke: INK, r: 0.65, single: true });
      U.stroke(CW, "mulH", `M${-mSpan} 0 L${mSpan} 0`, { sw: 9.5, stroke: INK, r: 0.65, single: true });
      ln(wg, `M-1.5 ${-mSpan + 6} L-1.5 ${mSpan - 6} M${-mSpan + 6} -1.5 L${mSpan - 6} -1.5`, 2.0, WARM_M, { opacity: 0.55 });

      // Appui de fenêtre sobre en bas
      if (frameP > 0.55) {
        const sillOp = clamp((frameP - 0.55) / 0.45, 0, 1);
        const sillD = U.rrect(-fw - 20, fh - 4, winW + 40, 20, 5);
        const sg = el("g", { opacity: f(sillOp) }, wg);
        shadow(sg, sillD, 5, 6, 0.7);
        U.shape(C.sub(sg), "wsill", sillD, MAT.warmL, { sw: 3.1, r: 0.65 });
      }
    }

    // 2) Grande tasse chaude sur soucoupe (s'atténue doucement seulement tout à la fin du morph)
    const cupOp = clamp(1 - morph * 0.78, 0.22, 1);
    const cupG = el("g", { opacity: f(cupOp) }, root);
    const CC = C.sub(cupG);

    // Soucoupe ovale large (centrée (0, 134))
    el("ellipse", { cx: 8, cy: 146, rx: 176, ry: 40, fill: SH, opacity: 0.82 }, cupG);
    const saucD = ell(0, 134, 178, 42);
    U.shape(CC, "sauc", saucD, MAT.white, { sw: 3.6, r: 0.75 });
    // Ombres courbes du creux de soucoupe
    el("path", { d: "M-158 134 A158 34 0 0 0 158 134 A158 26 0 0 1 -158 134 Z", fill: WARM_XL }, cupG);
    el("ellipse", { cx: 0, cy: 132, rx: 94, ry: 21, fill: WARM_XL, stroke: WARM_M, "stroke-width": 1.8 }, cupG);
    ln(cupG, "M-126 116 A148 32 0 0 1 -36 104", 2.4, WHITE, { opacity: 0.9 });

    // Petite cuillère animée (clink: 0..1) émergeant du côté gauche de la tasse
    const clinkAng = clink > 0.005 ? Math.sin(clink * Math.PI * 3) * 9 * (1 - clink * 0.25) : 0;
    const spg = el("g", { transform: `translate(-78 -22) rotate(${f(-34 + clinkAng)})` }, cupG);
    const spoonD =
      "M-12 -106 C-16 -124 16 -124 12 -106 C9 -92 5 -76 4 -10 L4 22 L-4 22 L-4 -10 C-5 -76 -9 -92 -12 -106 Z";
    shadow(spg, spoonD, 4, 5, 0.6);
    U.shape(C.sub(spg), "spoon", spoonD, MAT.warmL, { sw: 2.6, r: 0.55 });
    ln(spg, "M-3 -102 L-1 -20", 1.8, WHITE, { opacity: 0.8 });

    // Anse ergonomique en C côté droit
    const hOut = "M108 10 C172 -4 186 78 132 106 C116 114 98 112 94 102 L98 84 C112 88 126 84 134 72 C152 48 140 24 108 32 Z";
    shadow(cupG, hOut, 7, 8, 0.72);
    U.shape(CC, "handle", hOut, MAT.white, { sw: 3.5, r: 0.7 });
    ln(cupG, "M124 22 C148 24 156 54 136 80", 2.0, WARM_M);

    // Corps généreux de la tasse en porcelaine (y = -18..134)
    const bodyD = "M-116 -18 C-116 68 -86 124 -52 132 Q0 142 52 132 C86 124 116 68 116 -18 Z";
    shadow(cupG, bodyD, 8, 8, 0.52);
    U.shape(CC, "cup", bodyD, MAT.white, { sw: 3.8, r: 0.75 });

    // Décorations intérieures clippées sur le corps de la tasse (bande jaune + ombrage droit)
    const cupClip = addClip(cupG, "path", { d: bodyD });
    // Bande jaune surligneur signature #F8CE4E autour de la tasse
    const bandD = "M-120 26 Q0 50 120 26 L120 50 Q0 74 -120 50 Z";
    U.shape(C.sub(cupClip), "cband", bandD, MAT.yellow, { sw: 2.3, r: 0.6 });
    // Ombrage cylindrique hachuré sur le flanc droit
    const shCres = "M44 -20 C60 44 46 108 14 142 L124 142 L124 -20 Z";
    const shN = U.shape(C.sub(cupClip), "cshade", shCres, MAT.warmXL, { noStroke: true, r: 0.65, gap: 6.5 });
    shN.setAttribute("opacity", "0.62");
    // Reflet brillant porcelaine sur le flanc gauche
    el("path", { d: "M-86 14 C-86 58 -72 94 -54 112 L-42 106 C-58 88 -70 54 -70 16 Z", fill: WHITE, opacity: 0.85 }, cupClip);

    // Rebord supérieur et surface de thé chaud (teinte dorée/miel dans la palette jaune-encre)
    const rimD = ell(0, -18, 116, 28);
    U.shape(CC, "rim", rimD, MAT.white, { sw: 3.6, r: 0.65 });
    const teaD = ell(0, -14, 102, 21);
    U.shape(CC, "tea", teaD, { base: "#E8CB74", hatch: "#C89B32", gap: 7, fw: 1.1 }, { sw: 2.2, stroke: DARK, r: 0.55 });
    // Ondes légères sur la surface du thé
    ln(cupG, "M-52 -15 Q0 -6 48 -15", 1.8, WHITE, { opacity: 0.75 });
    ln(cupG, "M-26 -8 Q6 -3 32 -9", 1.4, WHITE, { opacity: 0.6 });

    // Éclats sonores du tintement de cuillère (clink: 0..1) — dégagés en espace libre à gauche de la cuillère
    if (clink > 0.08 && clink < 0.96) {
      const cp = Math.sin(clink * Math.PI);
      const kx = -114, ky = -64;
      sparkle(cupG, kx, ky, 15 * cp + 6, { col: YEL, sw: 2.0, op: cp });
      [-165, -132, -98].forEach((aDeg, idx) => {
        const a = rad(aDeg);
        const r0 = 20 + clink * 10, r1 = r0 + (idx === 1 ? 24 : 17) * cp;
        ln(cupG, `M${f(kx + Math.cos(a) * r0)} ${f(ky + Math.sin(a) * r0)} L${f(kx + Math.cos(a) * r1)} ${f(ky + Math.sin(a) * r1)}`, 3.0, INK, { opacity: f(cp) });
      });
    }

    // 3) 3 volutes de vapeur ondulantes (steam) + morph volute centrale -> tube stéthoscope (morph)
    const phase = steam * Math.PI * 2;
    const makeWave = (x0, y0, height, amp, phOff, driftX) => {
      const pts = [];
      const steps = 26;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const env = Math.sin(u * Math.PI);
        const x = x0 + driftX * u + Math.sin(u * Math.PI * 2.4 - phase + phOff) * amp * (0.35 + 0.65 * env);
        const y = y0 - height * u;
        pts.push([x, y]);
      }
      return pts;
    };

    const sideOp = clamp(1 - morph * 1.5, 0, 1);
    if (sideOp > 0.02) {
      // Volute gauche
      const vL = makeWave(-62, -46, 178, 16, 1.1, -12);
      ln(root, poly(vL, false), 4.2, WARM_M, { opacity: f(0.75 * sideOp) });
      ln(root, poly(vL, false), 1.8, WHITE, { opacity: f(0.55 * sideOp) });
      // Volute droite
      const vR = makeWave(64, -44, 196, 17, 2.5, 16);
      ln(root, poly(vR, false), 4.2, WARM_M, { opacity: f(0.75 * sideOp) });
      ln(root, poly(vR, false), 1.8, WHITE, { opacity: f(0.55 * sideOp) });
    }

    // Volute centrale : s'épaissit en tube de stéthoscope #1C1A1C quand morph: 0 -> 1
    const cAmp = lerp(19, 32, morph);
    const cH = lerp(262, 305, morph);
    const cDrift = lerp(14, 24, morph);
    const vC = makeWave(0, -44, cH, cAmp, 0, cDrift);
    const vCD = poly(vC, false);
    const mainSW = lerp(5.2, 13.5, morph);
    const mainCol = morph < 0.2 ? MUTED : morph < 0.55 ? DARK : INK;

    // Légère ombre sous le tube quand morphé
    if (morph > 0.25) {
      ln(root, vCD, mainSW + 1, SH, { transform: "translate(5 6)", opacity: f((morph - 0.25) * 0.9) });
    }
    ln(root, vCD, mainSW, mainCol, { opacity: f(lerp(0.84, 1, morph)) });
    // Reflet tubulaire interne qui apparaît pendant le morph
    ln(root, vCD, lerp(2.0, 2.8, morph), morph > 0.4 ? WARM_M : WHITE, {
      opacity: f(lerp(0.5, 0.65, morph)),
      transform: "translate(-1.5 -1)",
    });

    // Pavillon naissant au pied du tube lors du morph b5 -> b6
    if (morph > 0.35) {
      const mp = clamp((morph - 0.35) / 0.65, 0, 1);
      const endPt = vC[0];
      const pr = 26 * mp;
      const mg = el("g", { transform: `translate(${f(endPt[0])} ${f(endPt[1])})`, opacity: f(mp) }, root);
      el("circle", { cx: 3, cy: 4, r: f(pr), fill: SH }, mg);
      el("circle", { cx: 0, cy: 0, r: f(pr), fill: WARM_L, stroke: INK, "stroke-width": 3.4 }, mg);
      el("circle", { cx: 0, cy: 0, r: f(pr * 0.62), fill: WHITE, stroke: INK, "stroke-width": 2.0 }, mg);
      if (mp > 0.45) sparkle(mg, pr * 0.88, -pr * 0.88, 14 * mp, { col: YEL, sw: 1.8 });
    }

    const topPt = vC[vC.length - 1];
    const scalePt = (pt) => [f(pt[0] * sc), f(pt[1] * sc)];
    return {
      windowCenter: scalePt([0, winCY]),
      cupCenter: scalePt([0, 52]),
      rimCenter: scalePt([0, -18]),
      spoonTip: scalePt([-94, -28]),
      steamStart: scalePt([0, -44]),
      steamTop: scalePt(topPt),
      saucerBase: scalePt([0, 176]),
      w: f(360 * sc),
      h: f(525 * sc),
    };
  };
  D.tasseVapeur.essais = [
    { windowP: 1, steam: 0.25, clink: 0, morph: 0 },
    { windowP: 1, steam: 0.62, clink: 0.5, morph: 0 },
    { windowP: 0.3, steam: 0.88, clink: 0, morph: 0.88 },
  ];

  /* ═══════════════════════════════════════════════════════════════════════════
   * 5 · D.stethoscopeHero(g, o = {})  —  scènes b6, b7a
   * Stéthoscope médical au trait : lyre, tubulure souple qui se trace (draw: 0..1),
   * pavillon rond métallique + éclat jaune (glint: 0..1), élargissement en loupe
   * (expand: 0..1 -> r = 265), mode autonome (wear: false) ou drapé MED (wear: true,
   * pavillon centré EXACTEMENT en (0, 0)).
   * ═══════════════════════════════════════════════════════════════════════════ */
  D.stethoscopeHero = (g, o = {}) => {
    o = Object.assign(
      {
        draw: 1,
        glint: 0.8,
        expand: 0,
        wear: false,
        scale: 1,
        seed: 5501,
      },
      o
    );

    const draw = clamp(o.draw, 0, 1);
    const glint = clamp(o.glint, 0, 1);
    const expand = clamp(o.expand, 0, 1);
    const wear = !!o.wear;
    const sc = o.scale || 1;

    const root = sc === 1 ? g : el("g", { transform: `scale(${f(sc)})` }, g);
    const C = U.ctx(root, o.seed, false, 1);

    const bodyOp = clamp(1 - expand * 1.65, 0, 1);
    let earL, earR, yJunc, basePav, baseR;

    if (wear) {
      // ── MODE WEAR : drapé sur les épaules de MED, pavillon centré en (0, 0) ! ──
      // Col de MED en y ≈ -56.. -44 ; épaules ±38 ; pavillon à la poitrine en (0, 0) (world 620, 915)
      basePav = [0, 0];
      baseR = 19;
      earL = [24, 14];
      earR = [44, 9];
      yJunc = [29, -24];

      if (bodyOp > 0.02 && draw > 0.01) {
        const wg = el("g", { opacity: f(bodyOp) }, root);
        // Tubulure qui passe derrière le cou et retombe de chaque côté des revers
        const drapeSegs = [
          [[28, -28], [32, -52], [18, -66], [0, -68]],
          [[0, -68], [-22, -70], [-36, -54], [-34, -26]],
          [[-34, -26], [-32, -4], [-18, 6], [0, 0]],
        ];
        const drapePts = sampleCubics(drapeSegs, 18);
        const sub = subPolyline(drapePts, clamp(draw / 0.85, 0, 1));
        if (sub.d) {
          ln(wg, sub.d, 8.2, SH, { transform: "translate(3 4)", opacity: 0.75 });
          ln(wg, sub.d, 8.0, INK);
          ln(wg, sub.d, 3.8, DARK);
          ln(wg, sub.d, 1.5, WARM_M, { transform: "translate(-1 -1)", opacity: 0.65 });
        }
        // Petites branches binaurales + embouts pendant côté droit du revers
        if (draw > 0.25) {
          const ep = clamp((draw - 0.25) / 0.5, 0, 1);
          const l1 = ln(wg, "M28 -26 C22 -14 21 -2 24 12", 4.0, WARM_M);
          const l2 = ln(wg, "M28 -26 C38 -16 44 -4 44 7", 4.0, WARM_M);
          revealNode(l1, ep);
          revealNode(l2, ep);
          ln(wg, "M28 -26 C22 -14 21 -2 24 12", 2.0, INK, { opacity: f(ep) });
          ln(wg, "M28 -26 C38 -16 44 -4 44 7", 2.0, INK, { opacity: f(ep) });
          // Embouts noirs
          if (ep > 0.75) {
            el("circle", { cx: 24, cy: 14, r: 5.5, fill: INK }, wg);
            el("circle", { cx: 44, cy: 9, r: 5.5, fill: INK }, wg);
            el("rect", { x: 24, y: -32, width: 8, height: 11, rx: 3, fill: WARM_L, stroke: INK, "stroke-width": 1.8 }, wg);
          }
        }
      }
    } else {
      // ── MODE AUTONOME HÉROS : grande illustration centrée (~420 × 450 px) ──
      basePav = [94, 48];
      baseR = 46;
      earL = [-54, -198];
      earR = [54, -198];
      yJunc = [-6, -34];

      if (bodyOp > 0.02 && draw > 0.01) {
        const bg = el("g", { opacity: f(bodyOp) }, root);
        const CB = C.sub(bg);

        // A) Lyre binaurale métallique (se trace sur draw: 0..0.38)
        const lyreP = clamp(draw / 0.38, 0, 1);
        if (lyreP > 0.01) {
          const leftArmD = "M-54 -198 C-84 -196 -102 -164 -92 -118 C-82 -74 -44 -52 -6 -34";
          const rightArmD = "M54 -198 C84 -196 102 -164 92 -118 C82 -74 44 -52 -6 -34";

          // Ombres portées de la lyre
          revealNode(ln(bg, leftArmD, 11, SH, { transform: "translate(6 8)", opacity: 0.75 }), lyreP);
          revealNode(ln(bg, rightArmD, 11, SH, { transform: "translate(6 8)", opacity: 0.75 }), lyreP);
          // Tubes acier brossé (contour encre + intérieur gris clair + reflet blanc)
          revealNode(ln(bg, leftArmD, 11.5, INK), lyreP);
          revealNode(ln(bg, rightArmD, 11.5, INK), lyreP);
          revealNode(ln(bg, leftArmD, 6.2, WARM_L), lyreP);
          revealNode(ln(bg, rightArmD, 6.2, WARM_L), lyreP);
          revealNode(ln(bg, leftArmD, 2.0, WHITE, { transform: "translate(-1.5 -1)", opacity: 0.85 }), lyreP);
          revealNode(ln(bg, rightArmD, 2.0, WHITE, { transform: "translate(-1.5 -1)", opacity: 0.85 }), lyreP);

          // Ressort à lame incurvé entre les branches de la lyre
          if (lyreP > 0.5) {
            const spP = clamp((lyreP - 0.5) / 0.5, 0, 1);
            const springD = "M-84 -102 Q-46 -80 -6 -88 Q34 -80 84 -102";
            revealNode(ln(bg, springD, 5.2, INK), spP);
            revealNode(ln(bg, springD, 2.2, WARM_L), spP);
          }

          // Embouts auriculaires ergonomiques (olives)
          const tipOp = clamp(lyreP * 3, 0, 1);
          [
            { x: -54, y: -198, rot: -16 },
            { x: 54, y: -198, rot: 16 },
          ].forEach((tp, idx) => {
            const tg = el("g", { transform: `translate(${tp.x} ${tp.y}) rotate(${tp.rot})`, opacity: f(tipOp) }, bg);
            const td = ell(0, 0, 15, 11);
            shadow(tg, td, 3, 4, 0.7);
            U.shape(C.sub(tg), "ear" + idx, td, MAT.charcoal, { sw: 2.8, r: 0.5 });
            ln(tg, "M-6 -4 Q0 -7 6 -4", 1.8, WARM_L, { opacity: 0.75 });
          });

          // Manchon de jonction en Y
          if (lyreP > 0.75) {
            const jOp = clamp((lyreP - 0.75) / 0.25, 0, 1);
            const jg = el("g", { opacity: f(jOp) }, bg);
            const jd = U.rrect(-18, -46, 24, 34, 8);
            shadow(jg, jd, 4, 5, 0.7);
            U.shape(C.sub(jg), "yjunc", jd, MAT.warmL, { sw: 3.0, r: 0.55 });
            ln(jg, "M-13 -34 L1 -34 M-13 -24 L1 -24", 1.6, MUTED);
          }
        }

        // B) Tubulure souple en boucle élégante (se trace sur draw: 0.30..0.88)
        const tubeP = clamp((draw - 0.28) / 0.6, 0, 1);
        if (tubeP > 0.005) {
          const tubeSegs = [
            [[-6, -14], [-8, 56], [-132, 42], [-140, 120]],
            [[-140, 120], [-148, 198], [-32, 224], [56, 200]],
            [[56, 200], [150, 174], [182, 102], [156, 56]],
            [[156, 56], [150, 48], [146, 48], [136, 48]],
          ];
          const tubePts = sampleCubics(tubeSegs, 22);
          const sub = subPolyline(tubePts, tubeP);
          if (sub.d) {
            // Ombre portée du tuyau souple
            ln(bg, sub.d, 16.5, SH, { transform: "translate(8 11)", opacity: 0.78 });
            // Corps tubulaire noir/charcoal à double couche éditoriale
            ln(bg, sub.d, 16.5, INK);
            ln(bg, sub.d, 10.2, DARK);
            // Reflet de courbe le long du caoutchouc
            ln(bg, sub.d, 2.6, WARM_M, { transform: "translate(-2.2 -2)", opacity: 0.75 });
          }
        }
      }
    }

    // C) Pavillon rond métallique (s'élargit jusqu'à la loupe r = 265 quand expand: 0..1)
    const pavDraw = clamp((draw - (wear ? 0.65 : 0.78)) / (wear ? 0.35 : 0.22), 0, 1);
    const pavP = expand > 0.01 ? 1 : pavDraw;
    const curCenter = lerp2(basePav, [0, 0], expand);
    const curR = lerp(baseR, 265, expand);
    const cx = curCenter[0], cy = curCenter[1];

    if (pavP > 0.02) {
      const popS = pavP < 0.7 ? lerp(0.3, 1.1, pavP / 0.7) : lerp(1.1, 1.0, (pavP - 0.7) / 0.3);
      const pg = el(
        "g",
        {
          transform: `translate(${f(cx)} ${f(cy)}) scale(${f(popS)})`,
          opacity: f(clamp(pavP * 3, 0, 1)),
        },
        root
      );
      const CP = C.sub(pg);
      const rOut = curR;
      const rBezel = curR * lerp(0.84, 0.92, expand);
      const rDiaph = curR * lerp(0.68, 0.92, expand);

      // Ombre portée
      el("circle", { cx: f(lerp(5, 10, expand)), cy: f(lerp(7, 14, expand)), r: f(rOut), fill: SH, opacity: 0.8 }, pg);

      // Tige d'attache latérale sur le pavillon (s'efface pendant expand)
      if (!wear && expand < 0.45) {
        const stemOp = clamp(1 - expand / 0.45, 0, 1);
        const stemD = U.rrect(rOut - 8, -10, 26, 20, 5);
        U.shape(CP, "pstem", stemD, MAT.warmL, { sw: 2.8, r: 0.55 }).setAttribute("opacity", f(stemOp));
      }

      // Anneau extérieur (bague anti-froid sombre -> anneau de loupe gris/jaune)
      const ringFill = expand > 0.5 ? "#E4E1D9" : DARK;
      const ringD = `${circ(0, 0, rOut)} ${circ(0, 0, rBezel)}`;
      el("path", { d: ringD, fill: ringFill, "fill-rule": "evenodd" }, pg);

      // Couronne métallique intermédiaire
      if (expand < 0.85) {
        const bD = `${circ(0, 0, rBezel)} ${circ(0, 0, rDiaph)}`;
        el("path", { d: bD, fill: WARM_L, "fill-rule": "evenodd", opacity: f(1 - expand) }, pg);
      }

      // Membrane acoustique intérieure (devient transparente en lentille quand expand -> 1)
      const memOp = clamp(1 - expand * 1.2, 0, 1);
      if (memOp > 0.02) {
        el("circle", { cx: 0, cy: 0, r: f(rDiaph), fill: CREAM, opacity: f(memOp) }, pg);
        // Sillons concentriques usinés + pastille centrale
        el("circle", { cx: 0, cy: 0, r: f(rDiaph * 0.64), fill: "none", stroke: WARM_L, "stroke-width": 1.6, opacity: f(memOp) }, pg);
        el("circle", { cx: 0, cy: 0, r: f(Math.max(3, rDiaph * 0.2)), fill: WARM_L, stroke: INK, "stroke-width": 1.8, opacity: f(memOp) }, pg);
      }

      // Reflet verre qui apparaît quand expand monte vers la loupe
      if (expand > 0.25) {
        const gOp = clamp((expand - 0.25) / 0.6, 0, 1) * 0.72;
        const rr = rDiaph * 0.86;
        ln(pg, `M${f(-rr * 0.74)} ${f(-rr * 0.56)} A${f(rr)} ${f(rr)} 0 0 1 ${f(-rr * 0.24)} ${f(-rr * 0.88)}`, f(lerp(5, 16, expand)), WHITE, { opacity: f(gOp) });
      }

      // Touche jaune métallique sur le bord du pavillon
      const arcR = (rOut + rBezel) * 0.5;
      ln(pg, `M${f(arcR * 0.42)} ${f(-arcR * 0.9)} A${f(arcR)} ${f(arcR)} 0 0 1 ${f(arcR * 0.9)} ${f(-arcR * 0.42)}`, f(lerp(wear ? 2.6 : 5.2, 7.5, expand)), YEL, { opacity: 0.95 });

      // Contours rough.js nets
      U.stroke(CP, "pout", circ(0, 0, rOut), { sw: lerp(wear ? 2.6 : 3.8, 4.8, expand), stroke: INK, r: 0.75 });
      U.stroke(CP, "pin", circ(0, 0, rDiaph), { sw: lerp(wear ? 1.8 : 2.5, 3.2, expand), stroke: INK, r: 0.55 });

      // Éclat jaune métallique (glint: 0..1)
      if (glint > 0.02) {
        const gl = Math.sin(clamp(glint, 0, 1) * Math.PI * 0.85 + 0.15);
        // Balayage de reflet diagonal sur la membrane
        if (memOp > 0.1) {
          const shClip = addClip(pg, "circle", { cx: 0, cy: 0, r: f(rDiaph - 1) });
          const shift = lerp(-rDiaph * 1.4, rDiaph * 1.4, glint);
          ln(shClip, `M${f(shift - rDiaph)} ${f(rDiaph)} L${f(shift + rDiaph)} ${f(-rDiaph)}`, f(rDiaph * 0.44), YEL_L, { opacity: f(0.85 * gl * memOp) });
        }
        // Étoile d'éclat jaune au coin haut-droit du pavillon
        const sx = rOut * 0.78, sy = -rOut * 0.78;
        const sr = lerp(wear ? 10.5 : 20, 22, expand) * (0.55 + 0.55 * gl);
        sparkle(pg, sx, sy, sr, { col: YEL, sw: wear ? 1.6 : 2.2, op: clamp(glint * 2, 0, 1) });
        if (!wear || expand > 0.3) {
          sparkle(pg, sx + sr * 1.15, sy - sr * 0.55, sr * 0.42, { col: YEL, sw: 1.4, op: clamp(glint * 1.8, 0, 1) });
        }
      }
    }

    const scalePt = (pt) => [f(pt[0] * sc), f(pt[1] * sc)];
    return {
      chestpiece: scalePt(curCenter),
      earL: scalePt(earL),
      earR: scalePt(earR),
      yJunction: scalePt(yJunc),
      r: f(curR * sc),
      w: f((wear ? Math.max(104, curR * 2) : Math.max(360, curR * 2)) * sc),
      h: f((wear ? Math.max(110, curR * 2) : Math.max(430, curR * 2)) * sc),
    };
  };
  D.stethoscopeHero.essais = [
    { draw: 1, glint: 0.82, expand: 0, wear: false },
    { draw: 1, glint: 0.75, expand: 0, wear: true },
    { draw: 1, glint: 0.55, expand: 0.72, wear: false },
  ];

  /* ═══════════════════════════════════════════════════════════════════════════
   * 6 · D.porteCombine(g, o = {})  —  scène b8 (+ bridge b8 -> b7)
   * mode: "door"  -> belle porte bois au trait épurée + poignée + 3 arcs toc-toc (knock: 0..1)
   * mode: "phone" -> combiné filaire classique sur socle décroché d'un geste sec
   *                  (lift: 0..1, 0 vibreur / 0 smartphone) + cordon spiralé noir (cord: 0..1)
   * ═══════════════════════════════════════════════════════════════════════════ */
  D.porteCombine = (g, o = {}) => {
    o = Object.assign(
      {
        mode: "door",
        knock: 0.6,
        lift: 0,
        cord: 0,
        scale: 1,
        seed: 5601,
      },
      o
    );

    const mode = o.mode === "phone" ? "phone" : "door";
    const sc = o.scale || 1;
    const root = sc === 1 ? g : el("g", { transform: `scale(${f(sc)})` }, g);
    const C = U.ctx(root, o.seed, false, 1);

    if (mode === "door") {
      const knock = clamp(o.knock, 0, 1);
      const W = 276, H = 436, hw = W / 2, hh = H / 2;

      // Seuil / ligne de sol sobre
      ln(root, `M${-hw - 36} ${hh} L${hw + 36} ${hh}`, 3.0, INK);
      ln(root, `M${-hw - 16} ${hh + 10} L${hw + 16} ${hh + 10}`, 1.8, WARM_L);

      // Ombre portée du bâti de porte
      const frameD = U.rrect(-hw, -hh, W, H, 6);
      shadow(root, frameD, 10, 11, 0.82);

      // Chambranle / bâti bois gris chaud
      U.shape(C, "dframe", frameD, MAT.warmL, { sw: 3.8, r: 0.75 });
      // Onglets discrets aux coins supérieurs du chambranle
      ln(root, `M${-hw + 2} ${-hh + 2} L${-hw + 22} ${-hh + 22} M${hw - 2} ${-hh + 2} L${hw - 22} ${-hh + 22}`, 1.8, MUTED);

      // Vantail de porte en bois clair épuré
      const lw = W - 44, lh = H - 22, lx0 = -lw / 2, ly0 = -hh + 22;
      const leafD = `M${lx0} ${ly0} L${lx0 + lw} ${ly0} L${lx0 + lw} ${hh} L${lx0} ${hh} Z`;
      U.shape(C, "leaf", leafD, MAT.cream, { sw: 3.3, r: 0.7 });

      // Veines de bois très sobres (traits verticaux fins)
      [-86, -42, 48, 88].forEach((vx, idx) => {
        ln(root, `M${vx} ${ly0 + 14} L${vx + (idx % 2 ? 1.5 : -1.5)} ${hh - 14}`, 1.2, WARM_L, { opacity: 0.65 });
      });

      // 2 panneaux moulurés classiques (haut & bas)
      const panels = [
        { x: -84, y: ly0 + 26, w: 168, h: 158, k: "pTop" },
        { x: -84, y: ly0 + 216, w: 168, h: 158, k: "pBot" },
      ];
      panels.forEach((pn) => {
        const pd = U.rrect(pn.x, pn.y, pn.w, pn.h, 5);
        U.shape(C, pn.k, pd, MAT.warmXL, { sw: 2.5, r: 0.6 });
        // Double moulure intérieure + léger biseau
        el("rect", { x: pn.x + 11, y: pn.y + 11, width: pn.w - 22, height: pn.h - 22, rx: 3, fill: CREAM, stroke: WARM_M, "stroke-width": 1.6 }, root);
        ln(root, `M${pn.x + 12} ${pn.y + pn.h - 12} L${pn.x + 12} ${pn.y + 12} L${pn.x + pn.w - 12} ${pn.y + 12}`, 1.8, SH);
      });

      // 2 gonds métalliques sobres côté gauche
      [ly0 + 62, hh - 74].forEach((gy, idx) => {
        U.shape(C, "hinge" + idx, U.rrect(lx0 - 6, gy - 14, 11, 28, 3), MAT.warmD, { sw: 2.2, r: 0.45 });
      });

      // Plaque de propreté & béquille (poignée de porte) en accent laiton jaune #F8CE4E
      const hx = 84, hy = 8;
      const plateD = U.rrect(hx - 11, hy - 22, 22, 58, 8);
      shadow(root, plateD, 3, 4, 0.7);
      U.shape(C, "hplate", plateD, MAT.yellow, { sw: 2.4, r: 0.5 });
      // Trou de serrure
      el("circle", { cx: hx, cy: hy + 18, r: 3.4, fill: INK }, root);
      el("path", { d: `M${hx - 2} ${hy + 20} L${hx + 2} ${hy + 20} L${hx + 3} ${hy + 29} L${hx - 3} ${hy + 29} Z`, fill: INK }, root);
      // Poignée levier horizontale (vers la gauche)
      const leverD = `M${hx + 4} ${hy - 7} L${hx - 40} ${hy - 7} Q${hx - 48} ${hy - 7} ${hx - 48} ${hy} Q${hx - 48} ${hy + 7} ${hx - 40} ${hy + 7} L${hx + 4} ${hy + 7} Q${hx + 10} ${hy} ${hx + 4} ${hy - 7} Z`;
      shadow(root, leverD, 3, 5, 0.75);
      U.shape(C, "lever", leverD, MAT.yellow, { sw: 2.7, r: 0.55 });
      ln(root, `M${hx - 38} ${hy - 2.5} L${hx - 4} ${hy - 2.5}`, 1.8, WHITE, { opacity: 0.85 });

      // 3 arcs concentriques de toc-toc animés autour du point de frappe (+22, -74)
      const kx = 22, ky = -74;
      if (knock > 0.02) {
        const kg = el("g", { transform: `translate(${kx} ${ky})` }, root);
        // Point d'impact toc-toc (éclat jaune + contour encre bien lisible)
        const hitOp = knock < 0.18 ? knock / 0.18 : knock < 0.78 ? 1 : clamp((1 - knock) / 0.22, 0, 1);
        if (hitOp > 0.04) {
          sparkle(kg, 0, 0, 17 + 6 * Math.sin(knock * Math.PI), { col: YEL, sw: 2.4, op: hitOp });
        }
        // 3 arcs concentriques symétriques (haut-droite & haut-gauche) qui rayonnent en cascade
        const arcs = [
          { delay: 0.0, r0: 28, r1: 42, sw: 5.2, col: INK },
          { delay: 0.15, r0: 50, r1: 72, sw: 4.8, col: YEL },
          { delay: 0.30, r0: 76, r1: 102, sw: 4.2, col: INK },
        ];
        arcs.forEach((ar, idx) => {
          const ap = clamp((knock - ar.delay) / (1 - ar.delay), 0, 1);
          if (ap <= 0.02) return;
          const op = ap < 0.15 ? ap / 0.15 : ap < 0.78 ? 0.96 : clamp((1 - ap) / 0.22, 0, 1) * 0.96;
          const rr = lerp(ar.r0, ar.r1, ap);
          // Arc droit (-64° à +32°)
          const dR = `M${f(Math.cos(rad(-64)) * rr)} ${f(Math.sin(rad(-64)) * rr)} A${f(rr)} ${f(rr)} 0 0 1 ${f(Math.cos(rad(32)) * rr)} ${f(Math.sin(rad(32)) * rr)}`;
          // Arc gauche (-158° à -104°)
          const dL = `M${f(Math.cos(rad(-158)) * rr)} ${f(Math.sin(rad(-158)) * rr)} A${f(rr)} ${f(rr)} 0 0 1 ${f(Math.cos(rad(-104)) * rr)} ${f(Math.sin(rad(-104)) * rr)}`;
          if (idx === 1) {
            // Contour encre sous l'arc jaune central pour un contraste franc sur la porte claire
            ln(kg, dR, ar.sw + 4.0, INK, { opacity: f(op) });
            ln(kg, dL, ar.sw + 4.0, INK, { opacity: f(op) });
          }
          ln(kg, dR, ar.sw, ar.col, { opacity: f(op) });
          ln(kg, dL, ar.sw, ar.col, { opacity: f(op) });
        });
      }

      const scalePt = (pt) => [f(pt[0] * sc), f(pt[1] * sc)];
      return {
        mode: "door",
        doorCenter: scalePt([0, 0]),
        knockCenter: scalePt([kx, ky]),
        handle: scalePt([hx - 20, hy]),
        w: f(340 * sc),
        h: f(450 * sc),
      };
    }

    // ── MODE "phone" : combiné filaire classique sur socle (0 vibreur / 0 smartphone) ──
    const lift = clamp(o.lift, 0, 1);
    const cord = clamp(o.cord, 0, 1);

    // Position du combiné (geste sec vers le haut-droit quand lift: 0 -> 1)
    const easeLift = 1 - Math.pow(1 - lift, 3);
    const hx = lerp(0, 16, easeLift);
    const hy = lerp(8, -118, easeLift);
    const hRot = lerp(0, -17, easeLift);

    // Point d'attache du cordon sur le combiné (embout gauche)
    const handLocalCord = [-116, 26];
    const rA = rad(hRot);
    const cordHandPt = [
      hx + handLocalCord[0] * Math.cos(rA) - handLocalCord[1] * Math.sin(rA),
      hy + handLocalCord[0] * Math.sin(rA) + handLocalCord[1] * Math.cos(rA),
    ];
    const cordBasePt = [-116, 108];

    // 1) Cordon spiralé noir (reste relié au socle et au combiné, puis se tend vers le cadre Vertrag quand cord: 0 -> 1)
    const cordG = el("g", null, root);
    const railX = -168;
    const cordTargetPt = lerp2(cordHandPt, [railX, -184], cord);
    const cordStartPt = lerp2(cordBasePt, [railX, 184], cord);
    const cordPts = [];
    const cSteps = 72;
    const coils = 7.5;
    const coilAmp = lerp(19, 0, clamp(cord * 1.15, 0, 1));
    for (let i = 0; i <= cSteps; i++) {
      const u = i / cSteps;
      // Courbe guide souple en chaînette qui se tend en ligne droite quand cord -> 1
      const sag = lerp(58 + lift * 22, 0, cord);
      const midX = (cordStartPt[0] + cordTargetPt[0]) * 0.5 - lerp(44, 0, cord);
      const midY = (cordStartPt[1] + cordTargetPt[1]) * 0.5 + sag;
      const inv = 1 - u;
      const gx = inv * inv * cordStartPt[0] + 2 * inv * u * midX + u * u * cordTargetPt[0];
      const gy = inv * inv * cordStartPt[1] + 2 * inv * u * midY + u * u * cordTargetPt[1];
      // Boucles hélicoïdales caractéristiques d'un vrai combiné filaire
      const env = Math.sin(u * Math.PI);
      const ang = u * Math.PI * 2 * coils;
      const sx = gx + Math.cos(ang) * coilAmp * env;
      const sy = gy + Math.sin(ang) * coilAmp * 0.58 * env;
      cordPts.push([sx, sy]);
    }
    const cordD = poly(cordPts, false);
    ln(cordG, cordD, 5.4, SH, { transform: "translate(4 6)", opacity: 0.7 });
    ln(cordG, cordD, 5.2, INK);
    ln(cordG, cordD, 1.5, WARM_M, { transform: "translate(-1 -1)", opacity: 0.45 });

    // 2) Socle de téléphone fixe classique (y = 22..166) — reste bien contrasté jusqu'à la fin du bridge cord > 0.85
    const baseOp = cord <= 0.85 ? 1 : clamp(1 - (cord - 0.85) / 0.15 * 0.65, 0.35, 1);

    // Si cord > 0.25 : liaison nette prise -> rail + retour d'angle haut annonçant le cadre vertical du Vertrag (b8 -> b7)
    if (cord > 0.25) {
      const rp = clamp((cord - 0.25) / 0.75, 0, 1);
      if (cord < 0.92) {
        ln(cordG, `M${f(cordBasePt[0])} ${f(cordBasePt[1])} L${f(cordStartPt[0])} ${f(cordBasePt[1])}`, 4.6, INK, { opacity: f(baseOp) });
      }
      const topTurn = `M${f(cordTargetPt[0])} ${f(cordTargetPt[1])} L${f(cordTargetPt[0] + 158 * rp)} ${f(cordTargetPt[1])}`;
      ln(cordG, topTurn, 5.2, INK);
    }

    const bg = el("g", { opacity: f(baseOp) }, root);
    const CB = C.sub(bg);

    // Ombre au sol du socle
    el("ellipse", { cx: 8, cy: 170, rx: 146, ry: 22, fill: SH, opacity: 0.85 }, bg);

    // Fourches du berceau + boutons poussoirs de raccroché qui remontent au décrochage (lift)
    const plungerLift = 11 * easeLift;
    [-46, 46].forEach((px, idx) => {
      U.shape(CB, "plg" + idx, U.rrect(px - 8, 22 - plungerLift, 16, 18 + plungerLift, 4), MAT.yellow, { sw: 2.3, r: 0.45 });
    });
    [-76, 76].forEach((fx, idx) => {
      const forkD = `M${fx - 16} 46 L${fx - 18} 18 Q${fx} 10 ${fx + 18} 18 L${fx + 16} 46 Z`;
      U.shape(CB, "fork" + idx, forkD, MAT.warmM, { sw: 3.0, r: 0.55 });
    });

    // Corps trapézoïdal incliné du poste filaire
    const bodyD = "M-104 38 L104 38 L138 148 Q140 164 122 164 L-122 164 Q-140 164 -138 148 Z";
    shadow(bg, bodyD, 8, 9, 0.72);
    U.shape(CB, "pbody", bodyD, MAT.warmL, { sw: 3.8, r: 0.75 });

    // Face frontale inclinée en retrait (clavier mécanique 3×4 classique)
    const faceD = "M-86 58 L86 58 L102 142 L-102 142 Z";
    U.shape(CB, "pface", faceD, MAT.cream, { sw: 2.4, r: 0.55 });
    // 12 touches mécaniques nettes (3×4) + 1 touche jaune d'accent (sans écran smartphone !)
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const kx = (col - 1) * 44;
        const ky = 72 + row * 18;
        const isAcc = row === 3 && col === 2;
        el(
          "rect",
          {
            x: f(kx - 14),
            y: f(ky - 6),
            width: 28,
            height: 12,
            rx: 3,
            fill: isAcc ? YEL : WARM_XL,
            stroke: INK,
            "stroke-width": 1.8,
          },
          bg
        );
      }
    }
    // Tranche basse du socle (pieds caoutchouc)
    ln(bg, "M-126 154 L126 154", 2.2, MUTED);
    el("rect", { x: -112, y: 162, width: 32, height: 7, rx: 3, fill: DARK }, bg);
    el("rect", { x: 80, y: 162, width: 32, height: 7, rx: 3, fill: DARK }, bg);

    // 3) Combiné filaire classique (ergonomique, encre/charcoal) — se soulève d'un geste sec
    const hg = el("g", { transform: `translate(${f(hx)} ${f(hy)}) rotate(${f(hRot)})`, opacity: f(baseOp) }, root);
    const CH = C.sub(hg);

    const handsetD =
      "M-142 18 C-146 -12 -118 -34 -74 -36 L74 -36 C118 -34 146 -12 142 18 " +
      "C138 38 112 42 94 34 C82 28 76 14 70 2 L-70 2 C-76 14 -82 28 -94 34 " +
      "C-112 42 -138 38 -142 18 Z";
    shadow(hg, handsetD, lerp(5, 11, easeLift), lerp(7, 18, easeLift), lerp(0.75, 0.45, easeLift));
    U.shape(CH, "handset", handsetD, MAT.charcoal, { sw: 3.8, r: 0.72 });

    // Reflet courbé sur le dos du combiné pour modelé pro
    ln(hg, "M-112 -10 C-94 -24 -56 -26 56 -26 C94 -26 114 -16 122 -4", 3.4, WARM_L, { opacity: 0.78 });
    // Écouteur & micro (grilles acoustiques discrètes dessous)
    el("ellipse", { cx: -112, cy: 20, rx: 18, ry: 8, fill: INK, opacity: 0.55 }, hg);
    el("ellipse", { cx: 112, cy: 20, rx: 18, ry: 8, fill: INK, opacity: 0.55 }, hg);

    // 2 petits traits secs de décrochage au-dessus du berceau (strictement geste mécanique, 0 onde de sonnerie !)
    if (lift > 0.25 && lift < 0.92 && cord < 0.2) {
      const mp = Math.sin(((lift - 0.25) / 0.67) * Math.PI);
      ln(root, "M-96 -26 L-96 -48 M96 -44 L96 -66", 3.4, YEL, { opacity: f(mp) });
      ln(root, "M-96 -26 L-96 -48 M96 -44 L96 -66", 1.6, INK, { opacity: f(mp * 0.75) });
    }

    const scalePt = (pt) => [f(pt[0] * sc), f(pt[1] * sc)];
    return {
      mode: "phone",
      base: scalePt([0, 102]),
      handset: scalePt([hx, hy]),
      cordStart: scalePt(cordStartPt),
      cordEnd: scalePt(cordTargetPt),
      w: f(340 * sc),
      h: f(360 * sc),
    };
  };
  D.porteCombine.essais = [
    { mode: "door", knock: 0.65 },
    { mode: "phone", lift: 0, cord: 0 },
    { mode: "phone", lift: 0.95, cord: 0.78 },
  ];

  /* ═══════════════════════════════════════════════════════════════════════════
   * 7 · D.contratPlume(g, o = {})  —  scène b7 (+ bridge b7 -> b9)
   * Grand document notarié plein cadre (w = 520, h = 680) : en-tête sobre
   * « Notar · Vertrag » + « 22.01.2016 » + croix cabinet médical en encre #1C1A1C
   * et jaune #F8CE4E (0 rouge, 0 vert), lignes de texte stylisées, plume
   * calligraphique qui trace une signature cursive en direct (sign: 0..1),
   * sceau de cire jaune #F8CE4E avec ruban en bas-droite (seal: 0..1).
   * ═══════════════════════════════════════════════════════════════════════════ */
  D.contratPlume = (g, o = {}) => {
    o = Object.assign(
      {
        unroll: 1,
        sign: 1,
        seal: 1,
        scale: 1,
        seed: 5701,
      },
      o
    );

    const unroll = clamp(o.unroll, 0, 1);
    const sign = clamp(o.sign, 0, 1);
    const seal = clamp(o.seal, 0, 1);
    const sc = o.scale || 1;

    const root = sc === 1 ? g : el("g", { transform: `scale(${f(sc)})` }, g);
    const C = U.ctx(root, o.seed, false, 1);

    const W = 520, H = 680, hw = W / 2, hh = H / 2;
    const revH = Math.max(48, H * unroll);
    const botY = -hh + revH;
    const sealPos = [152, 218]; // centre exact du sceau (retourné dans les ancres pour match-cut b7 -> b9)

    // 1) Ombre portée + seconde feuille empilée dessous + parchemin principal (clippé sur unroll)
    if (unroll > 0.02) {
      const shD = U.rrect(-hw, -hh, W, revH, 8);
      shadow(root, shD, 12, 14, 0.8);

      // Seconde page légèrement décalée dessous (visible une fois bien déroulé)
      if (unroll > 0.6) {
        const backOp = clamp((unroll - 0.6) / 0.4, 0, 1);
        const bg2 = el("g", { transform: "translate(10 8) rotate(1.1)", opacity: f(backOp) }, root);
        U.shape(C.sub(bg2), "pback", U.rrect(-hw, -hh, W, H, 7), MAT.warmXL, { sw: 2.4, stroke: MUTED, r: 0.65 });
      }

      const sheetClip = addClip(root, "rect", { x: -hw - 10, y: -hh - 10, width: W + 20, height: f(revH + 14) });
      const CS = C.sub(sheetClip);

      // Feuille notariale crème principale
      const docD = U.rrect(-hw, -hh, W, H, 7);
      U.shape(CS, "doc", docD, MAT.cream, { sw: 4.0, r: 0.78 });

      // Double filet notarial intérieur + coins d'angle sobres
      el("rect", { x: -hw + 20, y: -hh + 20, width: W - 40, height: H - 40, rx: 3, fill: "none", stroke: INK, "stroke-width": 1.8 }, sheetClip);
      el("rect", { x: -hw + 26, y: -hh + 26, width: W - 52, height: H - 52, rx: 2, fill: "none", stroke: WARM_L, "stroke-width": 1.2 }, sheetClip);
      [[-hw + 26, -hh + 26], [hw - 26, -hh + 26], [-hw + 26, hh - 26], [hw - 26, hh - 26]].forEach(([cx, cy]) => {
        el("circle", { cx, cy, r: 3.4, fill: INK }, sheetClip);
      });

      // Bandeau d'en-tête notarial (y = -312 .. -202)
      el("rect", { x: -hw + 28, y: -hh + 28, width: W - 56, height: 108, fill: WARM_XL, opacity: 0.72 }, sheetClip);
      ln(sheetClip, `M${-hw + 28} ${-hh + 136} L${hw - 28} ${-hh + 136}`, 2.4, INK);
      ln(sheetClip, `M${-hw + 28} ${-hh + 142} L${hw - 28} ${-hh + 142}`, 1.1, WARM_M);

      // Petite croix de cabinet médical en ENCRE #1C1A1C et JAUNE #F8CE4E (0 ROUGE, 0 VERT !)
      const mx = -182, my = -258;
      const mbD = circ(mx, my, 32);
      shadow(sheetClip, mbD, 3, 4, 0.65);
      U.shape(CS, "medc", mbD, MAT.yellow, { sw: 2.8, stroke: INK, r: 0.6 });
      el("circle", { cx: mx, cy: my, r: 24, fill: WHITE, stroke: INK, "stroke-width": 1.8 }, sheetClip);
      // Croix médicale sobre en encre pure #1C1A1C + point central jaune #F8CE4E
      el("rect", { x: mx - 5.5, y: my - 15, width: 11, height: 30, rx: 2, fill: INK }, sheetClip);
      el("rect", { x: mx - 15, y: my - 5.5, width: 30, height: 11, rx: 2, fill: INK }, sheetClip);
      el("circle", { cx: mx, cy: my, r: 3.2, fill: YEL }, sheetClip);

      // Titre « Notar · Vertrag » + surligneur jaune discret + date « 22.01.2016 »
      el("rect", { x: -102, y: -294, width: 288, height: 36, rx: 9, fill: YEL, opacity: 0.42, transform: "rotate(-0.8 42 -276)" }, sheetClip);
      tx(sheetClip, "Notar · Vertrag", 38, -264, 40, { fill: INK });
      tx(sheetClip, "22.01.2016", 38, -226, 23, { mono: true, fill: MUTED, weight: 700, ls: 1.5 });

      // Clauses stylisées (§ 1, § 2 surligné, § 3) — lecture immédiate sans micro-fouillis
      const drawClause = (secLabel, yTop, widths, highlightRow) => {
        // Pastille § sobre
        tx(sheetClip, secLabel, -200, yTop + 6, 22, { fill: INK });
        widths.forEach((len, idx) => {
          const yy = yTop + idx * 24;
          if (idx === highlightRow) {
            el("rect", { x: -168, y: yy - 12, width: len + 10, height: 22, rx: 6, fill: YEL, opacity: 0.45 }, sheetClip);
          }
          // Trait d'écriture calligraphique stylisé déterministe
          const segs = Math.max(4, Math.round(len / 36));
          let d = `M-162 ${f(yy)}`;
          for (let k = 1; k <= segs; k++) {
            const px = -162 + (len * k) / segs;
            const mx2 = -162 + (len * (k - 0.5)) / segs;
            const dy = (hs(o.seed + yTop + idx * 31 + k * 17) - 0.5) * 4.5;
            d += ` Q${f(mx2)} ${f(yy + dy)} ${f(px)} ${f(yy + (hs(o.seed + idx * 13 + k * 7) - 0.5) * 1.6)}`;
          }
          ln(sheetClip, d, idx === highlightRow ? 3.4 : 2.8, idx === highlightRow ? INK : MUTED, { opacity: idx === highlightRow ? 0.92 : 0.78 });
        });
      };

      drawClause("§ 1", -158, [348, 326, 245], -1);
      drawClause("§ 2", -52, [352, 336, 286], 1);
      drawClause("§ 3", 54, [338, 224], -1);

      // Séparateur zone signature / sceau
      ln(sheetClip, `M${-hw + 44} 130 L${hw - 44} 130`, 1.6, WARM_L, { "stroke-dasharray": "8 6" });

      // Ligne de signature bas-gauche
      ln(sheetClip, "M-212 246 L52 246", 2.1, DARK, { "stroke-dasharray": "5 4" });
      tx(sheetClip, "×", -202, 238, 22, { fill: MUTED });
      tx(sheetClip, "Unterschrift", -80, 272, 18, { fill: MUTED, weight: 400 });
    }

    // Rouleau de parchemin au bord inférieur pendant unroll < 0.98
    if (unroll < 0.98) {
      const rOp = clamp((1 - unroll) * 4, 0, 1);
      const rg = el("g", { opacity: f(rOp) }, root);
      const rollD = U.rrect(-hw - 8, botY - 14, W + 16, 30, 15);
      shadow(rg, rollD, 6, 8, 0.75);
      U.shape(C.sub(rg), "roll", rollD, MAT.warmXL, { sw: 3.2, r: 0.65 });
      ln(rg, `M${-hw + 6} ${f(botY - 3)} L${hw - 6} ${f(botY - 3)}`, 2.0, WHITE, { opacity: 0.8 });
    }

    // 2) Vraie signature cursive tracée en direct + plume calligraphique qui suit la pointe (sign: 0..1)
    const sigSegs = [
      // Grande initiale bouclée
      [[-184, 236], [-174, 178], [-146, 168], [-152, 206]],
      [[-152, 206], [-158, 238], [-134, 240], [-116, 212]],
      // Corps cursif fluide
      [[-116, 212], [-102, 192], [-96, 234], [-78, 216]],
      [[-78, 216], [-62, 196], [-56, 232], [-34, 206]],
      // Grande boucle montante finale + paraphe
      [[-34, 206], [-12, 174], [10, 176], [-4, 214]],
      [[-4, 214], [-14, 238], [22, 234], [48, 216]],
      // Paraphe souligné léger
      [[48, 216], [12, 224], [-64, 256], [36, 254]],
    ];
    const sigPts = sampleCubics(sigSegs, 16);
    const sigSub = subPolyline(sigPts, sign);
    let penTip = sigPts[0];

    if (unroll > 0.78 && sign > 0.005) {
      if (sigSub.d) {
        ln(root, sigSub.d, 4.0, INK);
        ln(root, sigSub.d, 1.8, DARK, { transform: "translate(0.8 0.8)", opacity: 0.5 });
      }
      penTip = sigSub.pt;

      // Plume calligraphique (pointe collée exactement sur penTip pendant le tracé, puis se relève franchement au-dessus de la signature pour dégager totalement le sceau jaune)
      const liftEnd = Math.max(clamp((sign - 0.92) / 0.08, 0, 1), clamp(seal * 2.5, 0, 1));
      const px = penTip[0] - liftEnd * 14;
      const py = penTip[1] - liftEnd * 74;
      const penTilt = -44 + Math.sin(sign * Math.PI * 10) * 4.5 * (1 - liftEnd) - liftEnd * 24;
      const penG = el("g", { transform: `translate(${f(px)} ${f(py)}) rotate(${f(penTilt)})` }, root);
      const CP = C.sub(penG);

      // Ombre portée de la plume (s'écarte légèrement quand elle se lève)
      const pShD = "M0 0 L28 -18 L188 -24 L204 -10 L188 4 L28 10 Z";
      shadow(penG, pShD, 8 + liftEnd * 12, 14 + liftEnd * 14, 0.42);

      // Bec calligraphique doré (#F8CE4E) pointant exactement en (0, 0)
      const nibD = "M0 0 L28 -12 L44 -9 L44 9 L28 12 Z";
      U.shape(CP, "nib", nibD, MAT.yellow, { sw: 2.4, r: 0.5 });
      // Fente et œil du bec de plume
      ln(penG, "M2 0 L24 0", 1.8, INK);
      el("circle", { cx: 24, cy: 0, r: 2.8, fill: INK }, penG);
      // Petite goutte d'encre au bout du bec
      el("circle", { cx: 1.5, cy: 0, r: 2.2, fill: INK }, penG);

      // Bague de prise métallique
      U.shape(CP, "pgrip", U.rrect(42, -11, 20, 22, 4), MAT.warmL, { sw: 2.4, r: 0.45 });
      // Corps fuselé noir/charcoal du stylo-plume
      const barrelD = "M60 -12 L176 -15 Q206 -14 214 0 Q206 14 176 15 L60 12 Z";
      U.shape(CP, "pbar", barrelD, MAT.charcoal, { sw: 3.1, r: 0.6 });
      // Bague dorée décorative sur le corps
      U.shape(CP, "pring", U.rrect(116, -14, 13, 28, 2), MAT.yellow, { sw: 2.2, r: 0.45 });
      // Agrafe / reflet longitudinal blanc sur le corps
      ln(penG, "M70 -6 L172 -8", 2.6, WARM_L, { opacity: 0.8 });
    }

    // 3) Sceau de cire jaune #F8CE4E avec rubans crantés en bas-droite (seal: 0..1)
    if (unroll > 0.78 && seal > 0.01) {
      const sScale = seal < 0.65 ? lerp(1.42, 0.95, seal / 0.65) : lerp(0.95, 1.0, (seal - 0.65) / 0.35);
      const sg = el(
        "g",
        {
          transform: `translate(${sealPos[0]} ${sealPos[1]}) scale(${f(sScale)})`,
          opacity: f(clamp(seal * 3.5, 0, 1)),
        },
        root
      );
      const CSe = C.sub(sg);

      // Deux rubans crantés jaunes pendant sous le sceau
      [
        { ang: -19, len: 102, k: "rbL" },
        { ang: 16, len: 112, k: "rbR" },
      ].forEach((rb) => {
        const rg = el("g", { transform: `rotate(${rb.ang})` }, sg);
        const rd = `M-16 8 L16 8 L19 ${rb.len} L0 ${rb.len - 20} L-19 ${rb.len} Z`;
        shadow(rg, rd, 5, 7, 0.68);
        U.shape(C.sub(rg), rb.k, rd, MAT.yellow, { sw: 2.6, r: 0.6 });
        ln(rg, `M-7 16 L-8 ${rb.len - 18} M7 16 L8 ${rb.len - 18}`, 1.3, YEL_D, { "stroke-dasharray": "5 4" });
      });

      // Galette de cire festonnée (22 pétales organiques autour de r = 52)
      const wPts = [];
      const nPet = 22;
      for (let i = 0; i < nPet * 2; i++) {
        const a = (i * Math.PI) / nPet;
        const rr = i % 2 === 0 ? 53 + (hs(o.seed + i * 7) - 0.5) * 3 : 46.5;
        wPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
      }
      const waxD = poly(wPts, true);
      shadow(sg, waxD, 6, 8, 0.78);
      U.shape(CSe, "wax", waxD, MAT.yellow, { sw: 3.0, r: 0.55 });

      // Double anneau gaufré + symbole notarial § + reflet crème
      el("circle", { cx: 0, cy: 0, r: 37, fill: YEL, stroke: INK, "stroke-width": 2.6 }, sg);
      el("circle", { cx: 0, cy: 0, r: 30, fill: "none", stroke: "#8F6710", "stroke-width": 1.4, "stroke-dasharray": "4 3" }, sg);
      tx(sg, "§", 0, 14, 42, { fill: INK });
      ln(sg, "M-23 -20 A31 31 0 0 1 15 -27", 3.0, "#FFF9D8", { opacity: 0.92 });

      // Petits éclats au moment de la frappe du sceau
      if (seal > 0.14 && seal < 0.86) {
        const ep = (seal - 0.14) / 0.72;
        [-152, -104, -46, 8, 128].forEach((aDeg) => {
          const a = rad(aDeg);
          const r0 = 58 + ep * 12, r1 = r0 + 16 * (1 - ep * 0.45);
          ln(sg, `M${f(Math.cos(a) * r0)} ${f(Math.sin(a) * r0)} L${f(Math.cos(a) * r1)} ${f(Math.sin(a) * r1)}`, 3.2, INK, { opacity: f(1 - ep) });
        });
      }
    }

    const scalePt = (pt) => [f(pt[0] * sc), f(pt[1] * sc)];
    return {
      center: scalePt([0, 0]),
      seal: scalePt(sealPos),
      sealR: f(52 * sc),
      signatureStart: scalePt(sigPts[0]),
      signatureEnd: scalePt(sigPts[sigPts.length - 1]),
      penTip: scalePt(penTip),
      header: scalePt([0, -258]),
      w: f(W * sc),
      h: f(H * sc),
    };
  };
  D.contratPlume.essais = [
    { unroll: 0.56, sign: 0, seal: 0 },
    { unroll: 1, sign: 0.58, seal: 0 },
    { unroll: 1, sign: 1, seal: 1 },
  ];
})();
