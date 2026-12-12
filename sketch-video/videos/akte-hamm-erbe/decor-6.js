/* decor-6.js — AKTE 10 « الأرض للطبيب » (Refonte v5) : Objets vectoriels héros #8–#14 (100 % code rough.js + SVG)
 * Autonome (indépendant de l'ordre de chargement de decor.js dans tools/essai_decor.mjs).
 * Palette stricte : papier #F7F7F1, encre #1C1A1C, gris chauds #EFEFE8 / #CFCBC4 / #6B686B / #555350,
 * ombres portées #D8D5CE, jaune surligneur #F8CE4E. ZÉRO rouge, ZÉRO rose, ZÉRO vert, ZÉRO PNG.
 * 100 % déterministe (seeds fixes rough.js, zéro Math.random()).
 *
 * ── INVENTAIRE decor-6.js (7 fonctions héros sur window.EpDecor) ─────────────────────────────────
 *  8. D.sablierTemps(g, o)      (300 × 440, ancrage pivot/centre (0, 0))   b9
 *  9. D.horlogeFigee(g, o)      (500 × 500, r=250, ancrage pivot (0, 0))   b11
 * 10. D.malletteFaillite(g, o)  (420 × 340, ancrage centre corps (0, 0))   b12, b13
 * 11. D.marteauTampon(g, o)     (gavel 430×340 socle (0,0) | stamp 340×126) b14, b17, b19, cover
 * 12. D.balanceBGH(g, o)        (590 × 510, ancrage axe centre (0, 0))     b15
 * 13. D.livreGrundgesetz(g, o)  (560 × 470 | bloc 250×68, ancrage (0, 0))  b16
 * 14. D.cadenasSanctions(g, o)  (padlock 340×485 | cash 330×355 | diploma 310×410) b19, b20
 */
(function () {
  "use strict";
  const SC = window.SketchCast, U = SC.util, NS = "http://www.w3.org/2000/svg";
  const D = window.EpDecor = window.EpDecor || {};

  // ── Palette stricte (ZÉRO rouge, ZÉRO rose, ZÉRO vert) ──
  const INK = "#1C1A1C";
  const DARK = "#3A3A37";
  const CHAR = "#555350";
  const MUTED = "#6B686B";
  const MID = "#8C8984";
  const WARM = "#CFCBC4";
  const LIGHT = "#EFEFE8";
  const SH = "#D8D5CE";
  const PAPER = "#F7F7F1";
  const CREAM = "#FCFCF9";
  const WHITE = "#FFFFFF";
  const YEL = "#F8CE4E";
  const YEL_H = "#DAA824";
  const YEL_DEEP = "#A67E16";
  const YEL_SOFT = "#FDF4CE";
  const YEL_PALE = "#FFF9E2";

  const MAT = {
    white:   { base: WHITE },
    cream:   { base: CREAM },
    paper:   { base: PAPER },
    light:   { base: LIGHT,     hatch: "#C5C2BA", gap: 6.8, fw: 1.05 },
    warm:    { base: "#E6E3DC", hatch: "#B5B1AA", gap: 6.0, fw: 1.15 },
    grey:    { base: "#DCDBD5", hatch: "#9E9B95", gap: 5.5, fw: 1.25 },
    mid:     { base: WARM,      hatch: "#7A7773", gap: 5.0, fw: 1.35 },
    slate:   { base: "#7A7779", hatch: "#454346", gap: 4.8, fw: 1.4 },
    brief:   { base: "#5C5A5C", hatch: "#2F2E30", gap: 4.6, fw: 1.5 },
    dark:    { base: "#4A4848", hatch: INK,       gap: 4.2, fw: 1.55 },
    wood:    { base: "#EAE5DA", hatch: "#B8B1A2", gap: 6.2, fw: 1.15 },
    woodMid: { base: "#DDD7C8", hatch: "#9E9787", gap: 5.4, fw: 1.25 },
    woodD:   { base: "#C7C0B0", hatch: "#827B6D", gap: 4.8, fw: 1.35 },
    yellow:  { base: YEL,       hatch: YEL_H,     gap: 5.2, fw: 1.3 },
    brass:   { base: YEL,       hatch: "#C8981E", gap: 4.6, fw: 1.35 },
    yelSoft: { base: YEL_SOFT,  hatch: "#EBD37A", gap: 6.8, fw: 1.05 },
  };

  // ── Utilitaires déterministes locaux ──
  let _uid = 0;
  const f = (n) => Math.round(n * 10) / 10;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const easeOut = (t) => { t = clamp(t, 0, 1); return 1 - (1 - t) * (1 - t); };
  const rad = (deg) => (deg * Math.PI) / 180;
  const hs = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const hasArabic = (s) => /[\u0600-\u06FF]/.test(String(s || ""));

  const DE_FONT = "Kalam, 'Comic Sans MS', cursive";
  const AR_FONT = "'Plex Arabic', sans-serif";
  const MONO_FONT = "'AKTE Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace";

  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function ln(g, d, sw, col, extra) {
    return el("path", Object.assign({
      d, fill: "none", stroke: col || INK,
      "stroke-width": sw == null ? 2.4 : sw,
      "stroke-linecap": "round", "stroke-linejoin": "round",
    }, extra), g);
  }

  function shadow(g, d, dx, dy, col, op) {
    return el("path", {
      d, fill: col || SH,
      transform: `translate(${dx == null ? 7 : f(dx)} ${dy == null ? 9 : f(dy)})`,
      opacity: op,
    }, g);
  }

  function circ(cx, cy, r) {
    return `M${f(cx - r)} ${f(cy)} A${f(r)} ${f(r)} 0 1 1 ${f(cx + r)} ${f(cy)} A${f(r)} ${f(r)} 0 1 1 ${f(cx - r)} ${f(cy)} Z`;
  }

  function poly(pts) {
    return "M" + pts.map((p) => f(p[0]) + " " + f(p[1])).join(" L");
  }

  function hexRgb(h) {
    const s = h.replace("#", "");
    return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
  }

  function mixHex(hA, hB, t) {
    const k = clamp(t, 0, 1);
    if (k <= 0.001) return hA;
    if (k >= 0.999) return hB;
    const a = hexRgb(hA), b = hexRgb(hB);
    const toH = (v) => Math.round(v).toString(16).padStart(2, "0");
    return "#" + toH(lerp(a[0], b[0], k)) + toH(lerp(a[1], b[1], k)) + toH(lerp(a[2], b[2], k));
  }

  function tx(g, str, x, y, size, o = {}) {
    const s = String(str == null ? "" : str);
    const ar = o.ar != null ? o.ar : hasArabic(s);
    const font = o.font || (o.mono ? MONO_FONT : ar ? AR_FONT : DE_FONT);
    const attrs = {
      x: f(x), y: f(y),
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
      attrs.stroke = o.haloCol || PAPER;
      attrs["stroke-width"] = typeof o.halo === "number" ? o.halo : 6;
      attrs["stroke-linejoin"] = "round";
      attrs["paint-order"] = "stroke";
    }
    const n = el("text", attrs, g);
    n.textContent = s;
    return n;
  }

  function gribouillis(g, x, y, w, n = 4, gap = 12, o = {}) {
    const col = o.col || "#9A9893", sw = o.sw || 2.1, seed = o.seed || 31;
    for (let i = 0; i < n; i++) {
      const yy = y + i * gap;
      const frac = i === n - 1 && n > 1 ? 0.56 + 0.24 * hs(seed + i * 7) : 0.80 + 0.18 * hs(seed + i * 11);
      const len = w * frac;
      const segs = Math.max(3, Math.round(len / 28));
      let d = `M${f(x)} ${f(yy)}`;
      for (let k = 1; k <= segs; k++) {
        const px = x + (len * k) / segs;
        const mx = x + (len * (k - 0.5)) / segs;
        const dy = (hs(seed + i * 29 + k * 13) - 0.5) * 3.0;
        d += ` Q${f(mx)} ${f(yy + dy)} ${f(px)} ${f(yy + (hs(seed + i * 19 + k * 7) - 0.5) * 1.4)}`;
      }
      ln(g, d, sw, col, { opacity: o.op });
    }
  }

  function eclats(g, cx, cy, r, p, o = {}) {
    p = clamp(p, 0, 1);
    if (p <= 0.01) return;
    const col = o.col || INK, seed = o.seed || 91, n = o.n || 8;
    const op = p < 0.18 ? p / 0.18 : clamp(1 - (p - 0.18) / 0.82, 0, 1);
    const eg = el("g", { transform: `translate(${f(cx)} ${f(cy)})`, opacity: f(op) }, g);
    const startDeg = o.startDeg != null ? o.startDeg : -165;
    const spanDeg = o.spanDeg != null ? o.spanDeg : 330;
    for (let i = 0; i < n; i++) {
      const deg = startDeg + (spanDeg * i) / Math.max(1, n - 1) + (hs(seed + i * 13) - 0.5) * 14;
      const a = rad(deg);
      const jit = 0.86 + 0.28 * hs(seed + i * 23);
      const len = (i % 2 === 0 ? 28 : 19) * (1 - 0.3 * p) * (o.lenK || 1);
      const r0 = r * (0.28 + 0.65 * easeOut(p)) * jit;
      const r1 = r0 + len;
      const c = o.altCol && i % 2 === 1 ? o.altCol : col;
      ln(eg, `M${f(Math.cos(a) * r0)} ${f(Math.sin(a) * r0)} L${f(Math.cos(a) * r1)} ${f(Math.sin(a) * r1)}`, i % 2 === 0 ? 3.8 : 2.8, c);
      if (i % 2 === 0) {
        const rd = r1 + 9 + 8 * p;
        el("circle", { cx: f(Math.cos(a + 0.07) * rd), cy: f(Math.sin(a + 0.07) * rd), r: f(3.2 * (1 - 0.35 * p)), fill: o.altCol || col }, eg);
      }
    }
  }

  function wrapScale(g, scale) {
    const sc = scale == null ? 1 : scale;
    const root = sc === 1 ? g : el("g", { transform: `scale(${f(sc)})` }, g);
    const pt = (x, y) => [f(x * sc), f(y * sc)];
    return { root, sc, pt };
  }

  function ensureDefs(g) {
    const svg = g.ownerSVGElement;
    if (!svg) return el("defs", null, g);
    let d = svg.querySelector("defs");
    if (!d) d = el("defs", null, svg);
    return d;
  }

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * 8 · D.sablierTemps(g, o = {}) — Grand sablier élégant verre & bois/encre (scène b9)
   *     Gabarit : 300 × 440 px, ancré au col / centre (0, 0).
   *     o.sand (0..1) : écoulement du sable jaune #F8CE4E du cône haut vers le cône bas
   *     o.pulse (0..1) : souffle lumineux jaune doux (synchro heartbeat_low)
   *     o.lastDrop (0..1) : dernier grain qui tombe pile au centre (0, 0) (match-cut → horloge b11)
   *     o.scale (1), o.seed (6081)
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  D.sablierTemps = (g, o = {}) => {
    o = Object.assign({ sand: 0.42, pulse: 0.25, lastDrop: 0, scale: 1, seed: 6081 }, o || {});
    const { root, sc, pt } = wrapScale(g, o.scale);
    const C = U.ctx(root, o.seed, false, 1);
    const sand = clamp(o.sand, 0, 1);
    const pulse = clamp(o.pulse, 0, 1);
    const lastDrop = clamp(o.lastDrop, 0, 1);

    // ── Souffle lumineux jaune doux derrière le verre (o.pulse) ──
    if (pulse > 0.02) {
      const rGlow = 128 + 38 * pulse;
      el("circle", { cx: 0, cy: 0, r: f(rGlow), fill: YEL, opacity: f(0.11 + 0.16 * pulse) }, root);
      el("circle", { cx: 0, cy: 0, r: f(rGlow * 0.72), fill: YEL_SOFT, opacity: f(0.22 + 0.26 * pulse) }, root);
      el("circle", {
        cx: 0, cy: 0, r: f(rGlow + 10),
        fill: "none", stroke: YEL, "stroke-width": f(2.2 + 1.4 * pulse),
        "stroke-dasharray": "10 9", opacity: f(0.32 + 0.45 * pulse),
      }, root);
    }

    // ── Ombre portée ancrée au sol ──
    el("ellipse", { cx: 8, cy: 214, rx: 138, ry: 16, fill: SH, opacity: 0.85 }, root);

    // ── Profils des ampoules de verre (y = -176 .. +176, col en y = 0) ──
    // Ampoule haute : largeur max ±92 à y = -120, col ±11 à y = 0
    const topGlassD =
      "M-90 -176 L90 -176 " +
      "C94 -120 88 -66 44 -28 C20 -10 11 -5 11 0 " +
      "L-11 0 C-11 -5 -20 -10 -44 -28 C-88 -66 -94 -120 -90 -176 Z";
    const botGlassD =
      "M-11 0 L11 0 " +
      "C11 5 20 10 44 28 C88 66 94 120 90 176 " +
      "L-90 176 C-94 120 -88 66 -44 28 C-20 10 -11 5 -11 0 Z";
    const fullGlassD =
      "M-90 -176 L90 -176 " +
      "C94 -120 88 -66 44 -28 C20 -10 11 -5 11 0 C11 5 20 10 44 28 C88 66 94 120 90 176 " +
      "L-90 176 C-94 120 -88 66 -44 28 C-20 10 -11 5 -11 0 C-11 -5 -20 -10 -44 -28 C-88 -66 -94 -120 -90 -176 Z";

    // Légère ombre portée derrière le verre
    shadow(root, fullGlassD, 8, 9, SH, 0.58);
    // Fond verre blanc-crème pur
    el("path", { d: fullGlassD, fill: CREAM, stroke: "none" }, root);
    // Ombre intérieure douce sur le flanc droit du verre
    el("path", {
      d: "M72 -174 L88 -174 C92 -118 86 -65 43 -27 C19 -9 10 -4 10 0 C10 4 19 9 43 27 C86 65 92 118 88 174 L72 174 C76 118 70 68 32 32 C12 14 4 6 4 0 C4 -6 12 -14 32 -32 C70 -68 76 -118 72 -174 Z",
      fill: LIGHT, opacity: 0.78,
    }, root);

    // ── ClipPaths uniques pour contenir le sable jaune strictement dans les cônes ──
    const defs = ensureDefs(root);
    const cidTop = `d6_sbt_${o.seed}_${++_uid}`;
    const cidBot = `d6_sbb_${o.seed}_${++_uid}`;
    const cpTop = el("clipPath", { id: cidTop }, defs);
    el("path", { d: topGlassD }, cpTop);
    const cpBot = el("clipPath", { id: cidBot }, defs);
    el("path", { d: botGlassD }, cpBot);

    // ── Sable dans le cône HAUT (se vide de sand = 0 à 1) ──
    const topRem = clamp(1 - sand, 0, 1);
    if (topRem > 0.015) {
      const topG = el("g", { "clip-path": `url(#${cidTop})` }, root);
      const ySurf = lerp(-12, -148, Math.pow(topRem, 0.66));
      const funnelDip = 10 + 8 * clamp(1 - topRem, 0, 1);
      const topSandD = `M-98 ${f(ySurf)} Q0 ${f(ySurf + funnelDip)} 98 ${f(ySurf)} L98 4 L-98 4 Z`;
      U.shape(C.sub(topG), "sandTop", topSandD, MAT.yellow, { sw: 1.8, stroke: YEL_DEEP, r: 0.55 });
      // Reflet crème sur la surface creusée du sable
      ln(topG, `M-68 ${f(ySurf + 2)} Q0 ${f(ySurf + funnelDip + 2)} 68 ${f(ySurf + 2)}`, 2.2, YEL_PALE, { opacity: 0.85 });
    }

    // ── Sable dans le cône BAS (s'accumule en monticule conique) ──
    const botFill = clamp(sand, 0, 1);
    const moundPeakY = lerp(174, 42, Math.pow(botFill, 0.68));
    const moundEdgeY = lerp(178, 108, Math.pow(botFill, 0.82));
    if (botFill > 0.015) {
      const botG = el("g", { "clip-path": `url(#${cidBot})` }, root);
      const botSandD =
        `M-98 ${f(moundEdgeY)} ` +
        `Q-42 ${f(lerp(moundEdgeY, moundPeakY, 0.62))} 0 ${f(moundPeakY)} ` +
        `Q42 ${f(lerp(moundEdgeY, moundPeakY, 0.62))} 98 ${f(moundEdgeY)} ` +
        `L98 182 L-98 182 Z`;
      U.shape(C.sub(botG), "sandBot", botSandD, MAT.yellow, { sw: 1.9, stroke: YEL_DEEP, r: 0.55 });
      // Arête lumineuse gauche du tas de sable
      ln(botG, `M-58 ${f(lerp(moundEdgeY, moundPeakY, 0.42))} Q-20 ${f(lerp(moundEdgeY, moundPeakY, 0.82))} -2 ${f(moundPeakY + 3)}`, 2.4, YEL_PALE, { opacity: 0.88 });
      // Micro-grains décoratifs en surface
      for (let i = 0; i < 7; i++) {
        const gx = -56 + i * 19 + (hs(o.seed + i * 11) - 0.5) * 6;
        const gy = lerp(moundPeakY + 18, 166, hs(o.seed + i * 29));
        if (gy > moundPeakY + 10) {
          el("circle", { cx: f(gx), cy: f(gy), r: 1.7, fill: YEL_DEEP, opacity: 0.72 }, botG);
        }
      }
    }

    // ── Filet de sable en chute (s'amincit puis s'interrompt lors du lastDrop) ──
    const streamOp = sand < 0.96 ? clamp(1 - lastDrop * 1.4, 0, 1) : 0;
    if (streamOp > 0.04) {
      const sg = el("g", { opacity: f(streamOp) }, root);
      ln(sg, `M0 -3 L0 ${f(moundPeakY + 2)}`, 4.4, YEL);
      ln(sg, `M0 -2 L0 ${f(moundPeakY)}`, 1.6, YEL_DEEP, { "stroke-dasharray": "5 6", "stroke-dashoffset": f(-sand * 70) });
      // 3 micro-grains détachés autour du filet
      for (let i = 0; i < 3; i++) {
        const t = ((sand * 3.5 + i * 0.33) % 1);
        const gy = lerp(10, Math.max(24, moundPeakY - 6), t);
        const gx = (i - 1) * 3.8 * Math.sin(t * Math.PI);
        el("circle", { cx: f(gx), cy: f(gy), r: 2.1, fill: YEL, stroke: YEL_DEEP, "stroke-width": 0.9 }, sg);
      }
    }

    // ── Contour rough.js du verre + reflets lumineux ──
    U.stroke(C, "glass", fullGlassD, { sw: 3.3, r: 0.65 });
    // Reflets spéculaires courbes sur le flanc gauche (haut & bas)
    ln(root, "M-72 -156 C-76 -114 -70 -72 -44 -42", 4.6, WHITE, { opacity: 0.92 });
    ln(root, "M-58 -154 C-61 -124 -56 -96 -42 -72", 2.0, WHITE, { opacity: 0.78 });
    ln(root, "M-44 42 C-70 72 -76 114 -72 156", 4.4, WHITE, { opacity: 0.9 });
    // Petite bague encre/laiton au col du verre
    ln(root, "M-13 -3 L13 -3 M-13 3 L13 3", 1.8, MID, { opacity: 0.75 });

    // ── Monture architecturale bois & encre : 2 tiges latérales + chapiteau + socle ──
    [-116, 116].forEach((rx, idx) => {
      const rodD = U.rrect(rx - 7, -182, 14, 364, 4);
      shadow(root, rodD, 4, 5, SH, 0.7);
      U.shape(C, "rod" + idx, rodD, MAT.woodMid, { sw: 2.5, r: 0.6 });
      // Bagues tournées en laiton jaune en haut, au centre (y=0) et en bas
      [-164, 0, 164].forEach((by, bi) => {
        U.shape(C, `col_${idx}_${bi}`, U.rrect(rx - 11, by - 7, 22, 14, 5), bi === 1 ? MAT.brass : MAT.woodD, { sw: 2.1, r: 0.5 });
      });
    });

    // Chapiteau haut (y = -214..-176)
    const capOuter = U.rrect(-146, -214, 292, 24, 9);
    const capInner = U.rrect(-130, -192, 260, 17, 5);
    shadow(root, capOuter, 6, 7);
    U.shape(C, "capIn", capInner, MAT.woodMid, { sw: 2.6, r: 0.65 });
    U.shape(C, "capOut", capOuter, MAT.wood, { sw: 3.1, r: 0.7 });
    // Fine baguette laiton jaune sous le chapiteau
    el("rect", { x: -124, y: -182, width: 248, height: 5, rx: 2, fill: YEL, stroke: INK, "stroke-width": 1.4 }, root);
    ln(root, "M-132 -206 L132 -206", 2.0, WHITE, { opacity: 0.8 });

    // Socle bas (y = +176..+214)
    const baseInner = U.rrect(-130, 175, 260, 17, 5);
    const baseOuter = U.rrect(-146, 190, 292, 24, 9);
    shadow(root, baseOuter, 6, 7);
    U.shape(C, "baseIn", baseInner, MAT.woodMid, { sw: 2.6, r: 0.65 });
    U.shape(C, "baseOut", baseOuter, MAT.wood, { sw: 3.1, r: 0.7 });
    el("rect", { x: -124, y: 177, width: 248, height: 5, rx: 2, fill: YEL, stroke: INK, "stroke-width": 1.4 }, root);
    ln(root, "M-132 198 L132 198", 2.0, WHITE, { opacity: 0.75 });

    // ── DERNIER GRAIN tombant pile au centre (0, 0) (match-cut vers pivot horloge b11) ──
    if (lastDrop > 0.01) {
      const ed = ease(lastDrop);
      const gy = lerp(-34, 0, ed);
      const gr = lerp(6.5, 11.5, ed);
      // Halo pivot concentrique dès qu'il approche (0, 0)
      if (lastDrop > 0.45) {
        const hp = clamp((lastDrop - 0.45) / 0.55, 0, 1);
        el("circle", { cx: 0, cy: 0, r: f(14 + 24 * hp), fill: YEL, opacity: f(0.28 * hp) }, root);
        el("circle", { cx: 0, cy: 0, r: f(16 + 16 * hp), fill: "none", stroke: INK, "stroke-width": 2.2, opacity: f(0.55 * hp) }, root);
      }
      // Grain doré en forme de goutte puis sphère centrée en (0, 0)
      const tail = (1 - ed) * 10;
      const dropD = tail > 1.2
        ? `M0 ${f(gy - gr - tail)} Q${f(gr * 0.9)} ${f(gy - gr * 0.2)} ${f(gr)} ${f(gy)} A${f(gr)} ${f(gr)} 0 1 1 ${f(-gr)} ${f(gy)} Q${f(-gr * 0.9)} ${f(gy - gr * 0.2)} 0 ${f(gy - gr - tail)} Z`
        : circ(0, gy, gr);
      el("path", { d: dropD, fill: YEL, stroke: INK, "stroke-width": 2.6, "stroke-linejoin": "round" }, root);
      el("circle", { cx: f(-gr * 0.28), cy: f(gy - gr * 0.28), r: f(gr * 0.26), fill: WHITE }, root);
    }

    return {
      centre: pt(0, 0),
      pivot: pt(0, 0),
      haut: pt(0, -214),
      bas: pt(0, 214),
      w: f(292 * sc),
      h: f(428 * sc),
    };
  };
  D.sablierTemps.essais = [
    { sand: 0.22, pulse: 0.2, lastDrop: 0 },
    { sand: 0.72, pulse: 0.85, lastDrop: 0 },
    { sand: 0.98, pulse: 0.35, lastDrop: 1 },
  ];

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * 9 · D.horlogeFigee(g, o = {}) — Énorme horloge murale r = 250 px (scène b11)
   *     STRICTEMENT 0 hôpital, 0 ECG, 0 texte sous le cadran.
   *     o.r (250), o.tick (0..6 crans mécaniques avec micro-rebond), o.angle (deg optionnel)
   *     o.gray (0..1) : vide progressivement toute teinte jaune en gris froid pur (#EFEFE8/#8C8984/#555350)
   *     o.shatter (0..1) : éclats radiaux pour la rupture sèche b11 → b12
   *     o.scale (1), o.seed (6091)
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  D.horlogeFigee = (g, o = {}) => {
    o = Object.assign({ r: 250, tick: 0, angle: null, gray: 0, shatter: 0, scale: 1, seed: 6091 }, o || {});
    const { root, sc, pt } = wrapScale(g, o.scale);
    const R = o.r || 250;
    const kR = R / 250;
    const dialG = kR === 1 ? root : el("g", { transform: `scale(${f(kR)})` }, root);
    const C = U.ctx(dialG, o.seed, false, 1);

    const gray = clamp(o.gray, 0, 1);
    const sh = clamp(o.shatter, 0, 1);
    const tick = clamp(o.tick || 0, 0, 6);

    // Palette qui se vide de toute teinte jaune vers gris froid pur selon o.gray
    const colYel     = mixHex(YEL,      "#8C8984", gray);
    const colYelHat  = mixHex(YEL_H,    "#6B686B", gray);
    const colYelSoft = mixHex(YEL_SOFT, LIGHT,     gray);
    const colFace    = mixHex(CREAM,    LIGHT,     gray);
    const colBezel   = mixHex("#E7E5DE","#CFCBC4", gray);
    const colBezelH  = mixHex("#B8B4AA","#8C8984", gray);
    const colStroke  = mixHex(INK,      "#2E2D2C", gray);
    const colMinor   = mixHex(MUTED,    "#8C8984", gray);
    const colHands   = mixHex(INK,      CHAR,      gray);

    // Angle de l'aiguille mécanique (crans 0..6 : -90° → 0° à 12h, 15°/cran + micro-rebond amorti)
    let secDeg;
    if (o.angle != null) {
      secDeg = o.angle;
    } else {
      const step = Math.floor(tick);
      const frac = tick - step;
      let stepPos = step;
      if (step < 6 && frac > 0.001) {
        if (frac < 0.16) stepPos = step + easeOut(frac / 0.16) * 1.18;
        else if (frac < 0.34) stepPos = step + 1.18 - ease((frac - 0.16) / 0.18) * 0.25;
        else if (frac < 0.50) stepPos = step + 0.93 + ease((frac - 0.34) / 0.16) * 0.07;
        else stepPos = step + 1;
      }
      secDeg = -90 + stepPos * 15;
    }
    const minDeg = 122 + tick * 1.5; // 4h04..4h06 (laisse le demi-cadran haut 100 % dégagé)
    const hrDeg = -132 + tick * 0.2; // ~7h36

    // ── Ombre portée ronde ──
    el("circle", { cx: 11, cy: 14, r: 250, fill: SH, opacity: f(0.88 * (1 - sh * 0.65)) }, dialG);

    // ── Boîtier circulaire r = 250 + lunette intérieure r = 224 ──
    const outerD = circ(0, 0, 250);
    const innerD = circ(0, 0, 224);
    U.shape(C, "bezel", outerD, { base: colBezel, hatch: colBezelH, gap: 6.2, fw: 1.25 }, { sw: 4.0, stroke: colStroke, r: 0.75 });
    // Fin liseré d'accent jaune (se grise à 100 % quand gray → 1)
    el("circle", { cx: 0, cy: 0, r: 235, fill: "none", stroke: colYel, "stroke-width": 7.5, opacity: f(0.92 - 0.32 * gray) }, dialG);
    el("circle", { cx: 0, cy: 0, r: 224, fill: colFace, stroke: colStroke, "stroke-width": 3.0 }, dialG);
    // Léger anneau de profondeur interne du cadran
    el("circle", { cx: 0, cy: 0, r: 215, fill: "none", stroke: mixHex("#E3E1DA", "#D4D2CC", gray), "stroke-width": 5 }, dialG);
    // Halo discret au centre (jaune doux à gray=0, gris neutre à gray=1)
    el("circle", { cx: 0, cy: 0, r: 108, fill: colYelSoft, opacity: f(0.45 * (1 - gray * 0.65)) }, dialG);

    // ── 60 fines graduations de minutes + 12 index architecturaux gras ──
    for (let i = 0; i < 60; i++) {
      const a = rad(i * 6 - 90);
      const isMajor = i % 5 === 0;
      const isQuad = i % 15 === 0;
      if (!isMajor) {
        const r1 = 207, r2 = 198;
        ln(dialG, `M${f(Math.cos(a) * r1)} ${f(Math.sin(a) * r1)} L${f(Math.cos(a) * r2)} ${f(Math.sin(a) * r2)}`, 1.8, colMinor, { opacity: 0.85 });
      } else if (i === 0) {
        // Double bâton emblématique à 12h (souligné jaune → gris)
        [-8, 8].forEach((ox) => {
          el("rect", { x: ox - 4.5, y: -209, width: 9, height: 34, rx: 3, fill: colYel, stroke: colStroke, "stroke-width": 2.2 }, dialG);
        });
      } else if (isQuad) {
        // Index 3h, 6h, 9h épais et contrastés
        const bg = el("g", { transform: `rotate(${i * 6})` }, dialG);
        el("rect", { x: -5.5, y: -209, width: 11, height: 30, rx: 3, fill: colYel, stroke: colStroke, "stroke-width": 2.2 }, bg);
      } else {
        // 8 index horaires intermédiaires
        const r1 = 207, r2 = 183;
        ln(dialG, `M${f(Math.cos(a) * r1)} ${f(Math.sin(a) * r1)} L${f(Math.cos(a) * r2)} ${f(Math.sin(a) * r2)}`, 5.4, colStroke);
      }
    }

    // ── Reflets de verre courbes en haut-gauche ──
    ln(dialG, "M-164 -116 A198 198 0 0 1 -78 -182", 6.5, WHITE, { opacity: f(0.86 - 0.35 * gray) });
    ln(dialG, "M-178 -86 A198 198 0 0 1 -168 -104", 5.2, WHITE, { opacity: f(0.75 - 0.35 * gray) });

    // ── Aiguille des heures (épaisse, sobre) ──
    const hrG = el("g", { transform: `rotate(${f(hrDeg)})` }, dialG);
    el("path", { d: "M-8 26 L-6 -112 L0 -126 L6 -112 L8 26 Z", fill: SH, transform: "translate(4 5)" }, hrG);
    el("path", { d: "M-8 26 L-6 -112 L0 -126 L6 -112 L8 26 Z", fill: colHands, stroke: colStroke, "stroke-width": 2.4, "stroke-linejoin": "round" }, hrG);
    ln(hrG, "M0 -24 L0 -100", 2.2, LIGHT, { opacity: 0.7 });

    // ── Aiguille des minutes (élancée) ──
    const minG = el("g", { transform: `rotate(${f(minDeg)})` }, dialG);
    el("path", { d: "M-6 30 L-4.5 -158 L0 -174 L4.5 -158 L6 30 Z", fill: SH, transform: "translate(4 5)" }, minG);
    el("path", { d: "M-6 30 L-4.5 -158 L0 -174 L4.5 -158 L6 30 Z", fill: colHands, stroke: colStroke, "stroke-width": 2.2, "stroke-linejoin": "round" }, minG);
    ln(minG, "M0 -26 L0 -144", 1.8, WHITE, { opacity: 0.72 });

    // ── Aiguille mécanique des secondes (jaune vif → gris froid pur, avec pointe & contrepoids) ──
    const secG = el("g", { transform: `rotate(${f(secDeg)})` }, dialG);
    ln(secG, "M3 56 L3 -162", 4.6, SH);
    ln(secG, "M0 54 L0 -160", 4.6, colStroke);
    ln(secG, "M0 44 L0 -152", 2.4, colYel);
    // Pointe fléchée s'arrêtant net devant l'index 12h (zéro chevauchement à tick = 6) & contrepoids rond
    el("path", { d: "M0 -173 L8.5 -148 L0 -154 L-8.5 -148 Z", fill: colYel, stroke: colStroke, "stroke-width": 2.2, "stroke-linejoin": "round" }, secG);
    el("circle", { cx: 0, cy: 48, r: 9.5, fill: colYel, stroke: colStroke, "stroke-width": 2.4 }, secG);

    // ── Pivot central ancré en (0, 0) (raccord direct depuis le dernier grain du sablier b9) ──
    el("circle", { cx: 0, cy: 0, r: 17, fill: colStroke }, dialG);
    el("circle", { cx: 0, cy: 0, r: 11.5, fill: colYel, stroke: colStroke, "stroke-width": 2.2 }, dialG);
    el("circle", { cx: -3, cy: -3, r: 3.4, fill: WHITE, opacity: 0.9 }, dialG);

    // Voile de désaturation froide supplémentaire à gray > 0.3
    if (gray > 0.3) {
      el("circle", { cx: 0, cy: 0, r: 223, fill: "#8C8984", opacity: f((gray - 0.3) * 0.14) }, dialG);
    }

    // ── Rupture sèche b11 → b12 (o.shatter 0..1) : fissures radiales + brèches cadran + éclats jaunes/encre ──
    if (sh > 0.01) {
      const es = easeOut(sh);
      const crackAngles = [-155, -108, -58, -14, 34, 82, 134, 174];
      crackAngles.forEach((deg, i) => {
        const a = rad(deg);
        const len = 252 * clamp(sh * 1.45, 0, 1);
        const m1 = len * 0.42, m2 = len * 0.74;
        const j1 = (hs(o.seed + i * 17) - 0.5) * 18;
        const j2 = (hs(o.seed + i * 31) - 0.5) * 22;
        const nx = -Math.sin(a), ny = Math.cos(a);
        const p1 = [Math.cos(a) * m1 + nx * j1, Math.sin(a) * m1 + ny * j1];
        const p2 = [Math.cos(a) * m2 + nx * j2, Math.sin(a) * m2 + ny * j2];
        const p3 = [Math.cos(a) * len, Math.sin(a) * len];
        // Brèche de rupture qui entaille nettement la lunette circulaire à la sortie de la fissure
        if (sh > 0.22) {
          const gw = 10 + 14 * es;
          const rIn = 216, rOut = 258;
          const bPts = [
            [Math.cos(a) * rIn, Math.sin(a) * rIn],
            [Math.cos(a) * rOut - nx * gw, Math.sin(a) * rOut - ny * gw],
            [Math.cos(a) * rOut + nx * gw, Math.sin(a) * rOut + ny * gw],
          ];
          el("path", { d: poly(bPts) + " Z", fill: PAPER }, dialG);
          ln(dialG, `M${f(bPts[1][0])} ${f(bPts[1][1])} L${f(bPts[0][0])} ${f(bPts[0][1])} L${f(bPts[2][0])} ${f(bPts[2][1])}`, 2.6, INK);
        }
        ln(dialG, `M0 0 L${f(p1[0])} ${f(p1[1])} L${f(p2[0])} ${f(p2[1])} L${f(p3[0])} ${f(p3[1])}`, 3.4, INK);
        // Éclats triangulaires projetés vers l'extérieur (jaune vif + gris cadran)
        if (sh > 0.16) {
          const dist = 246 + 96 * es * (0.72 + 0.44 * hs(o.seed + i * 7));
          const sx = Math.cos(a) * dist, sy = Math.sin(a) * dist;
          const sz = 22 + 16 * (i % 2);
          const rotS = deg + 42 * es * (i % 2 ? 1 : -1);
          const shardG = el("g", { transform: `translate(${f(sx)} ${f(sy)}) rotate(${f(rotS)})` }, dialG);
          const sd = `M${f(-sz)} ${f(-sz * 0.45)} L${f(sz * 0.95)} ${f(-sz * 0.16)} L${f(sz * 0.22)} ${f(sz * 0.78)} Z`;
          shadow(shardG, sd, 3, 4, SH, 0.7);
          el("path", { d: sd, fill: i % 2 === 0 ? YEL : WARM, stroke: INK, "stroke-width": 2.7, "stroke-linejoin": "round" }, shardG);
        }
      });
      // Rayons d'onde de choc jaune électrique autour du cadran
      eclats(dialG, 0, 0, 260, clamp(sh * 0.72, 0.1, 0.72), { col: INK, altCol: YEL, n: 12, seed: o.seed + 55, lenK: 1.55 });
      if (sh > 0.25) {
        U.shape(C, "shCore", circ(0, 0, 22 + 24 * es), { base: YEL, hatch: colYelHat, gap: 5, fw: 1.2 }, { sw: 2.8, r: 0.9 });
      }
    }

    return {
      centre: pt(0, 0),
      pivot: pt(0, 0),
      haut: pt(0, -R),
      bas: pt(0, R),
      r: f(R * sc),
      w: f(2 * R * sc),
      h: f(2 * R * sc),
    };
  };
  D.horlogeFigee.essais = [
    { tick: 1.15, gray: 0, shatter: 0 },
    { tick: 6, gray: 1, shatter: 0 },
    { tick: 6, gray: 0.35, shatter: 0.78 },
  ];

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * 10 · D.malletteFaillite(g, o = {}) — Mallette d'affaires / dette + 6 factures € (scènes b12, b13)
   *     Gabarit fermée : 420 × 310 px (avec poignée y = -175), ancrée au centre du corps (0, 0).
   *     o.open (0..1) : rabat supérieur articulé
   *     o.burst (0..1) : projection en éventail de 6 factures € hachurées depuis l'intérieur
   *     o.clasp (0..1) : fermoir rond central (0 = verrouillé, 1 = claqué/ouvert)
   *     o.scale (1) : utilisable fermée dans la main d'INS en b13 (ex. scale: 0.42)
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  D.malletteFaillite = (g, o = {}) => {
    o = Object.assign({ open: 0, burst: 0, clasp: 0, scale: 1, seed: 6101 }, o || {});
    const { root, sc, pt } = wrapScale(g, o.scale);
    const C = U.ctx(root, o.seed, false, 1);

    const open = clamp(o.open, 0, 1);
    const burst = clamp(o.burst, 0, 1);
    const clasp = clamp(o.clasp, 0, 1);
    const eo = ease(open);

    const W = 416, H = 264, hw = W / 2, hh = H / 2;

    // ── Poignée supérieure en cuir/encre + attaches laiton jaune (se range derrière le rabat ouvert) ──
    const hLift = eo > 0.35 ? lerp(0, 128, (eo - 0.35) / 0.65) : 0;
    const hG = el("g", { transform: `translate(0 ${f(-hLift)})` }, root);
    const handleOut = "M-66 -128 C-66 -178 -44 -190 0 -190 C44 -190 66 -178 66 -128 L46 -128 C46 -160 32 -168 0 -168 C-32 -168 -46 -160 -46 -128 Z";
    shadow(hG, handleOut, 5, 7);
    U.shape(C.sub(hG), "handle", handleOut, MAT.dark, { sw: 3.1, r: 0.7 });
    ln(hG, "M-36 -180 Q0 -184 36 -180", 2.2, "#949294", { opacity: 0.75 });
    [-56, 56].forEach((mx, i) => {
      U.shape(C.sub(hG), "mnt" + i, U.rrect(mx - 14, -140, 28, 18, 5), MAT.brass, { sw: 2.3, r: 0.55 });
    });

    // ── Rabat ouvert derrière les factures (quand open > 0.35) ──
    if (eo > 0.35) {
      const topLift = lerp(10, 136, (eo - 0.35) / 0.65);
      const backLidD =
        `M${-hw + 8} ${-hh + 6} L${-hw - 12} ${f(-hh - topLift)} ` +
        `Q0 ${f(-hh - topLift - 14)} ${hw + 12} ${f(-hh - topLift)} ` +
        `L${hw - 8} ${-hh + 6} Z`;
      shadow(root, backLidD, 7, 8);
      U.shape(C, "lidBack", backLidD, MAT.brief, { sw: 3.2, r: 0.75 });
      const innerLidD =
        `M${-hw + 22} ${-hh + 4} L${-hw + 8} ${f(-hh - topLift + 16)} ` +
        `L${hw - 8} ${f(-hh - topLift + 16)} L${hw - 22} ${-hh + 4} Z`;
      U.shape(C, "lidLin", innerLidD, MAT.warm, { sw: 2.0, r: 0.6 });
    }

    // ── Cavité intérieure sombre + intercalaires accordéon quand la mallette s'ouvre ──
    if (eo > 0.05) {
      const cavH = 38 * eo;
      const cavD = `M${-hw + 10} ${f(-hh + 8)} L${-hw + 20} ${f(-hh - cavH)} L${hw - 20} ${f(-hh - cavH)} L${hw - 10} ${f(-hh + 8)} Z`;
      el("path", { d: cavD, fill: "#262426", stroke: INK, "stroke-width": 2.8, "stroke-linejoin": "round" }, root);
      el("path", { d: `M${-hw + 36} ${f(-hh + 4)} L${-hw + 42} ${f(-hh - cavH * 0.72)} L${hw - 42} ${f(-hh - cavH * 0.72)} L${hw - 36} ${f(-hh + 4)} Z`, fill: LIGHT, stroke: INK, "stroke-width": 1.6 }, root);
      el("path", { d: `M${-hw + 52} ${f(-hh + 4)} L${-hw + 56} ${f(-hh - cavH * 0.44)} L${hw - 56} ${f(-hh - cavH * 0.44)} L${hw - 52} ${f(-hh + 4)} Z`, fill: WARM, stroke: INK, "stroke-width": 1.5 }, root);
    }

    // ── 6 FACTURES € HACHURÉES jaillissant en éventail depuis l'intérieur (o.burst 0..1) ──
    if (burst > 0.02) {
      const bills = [
        { ang: -50, dx: -178, dy: -168, yellow: true,  w: 114, h: 148, delay: 0.00 },
        { ang: -28, dx: -102, dy: -228, yellow: false, w: 120, h: 154, delay: 0.05 },
        { ang: -9,  dx: -32,  dy: -258, yellow: true,  w: 124, h: 158, delay: 0.10 },
        { ang: 11,  dx: 40,   dy: -254, yellow: false, w: 122, h: 156, delay: 0.07 },
        { ang: 30,  dx: 110,  dy: -222, yellow: true,  w: 118, h: 152, delay: 0.03 },
        { ang: 52,  dx: 184,  dy: -162, yellow: false, w: 114, h: 146, delay: 0.08 },
      ];
      bills.forEach((b, idx) => {
        const bp = clamp((burst - b.delay) / (1 - b.delay), 0, 1);
        if (bp <= 0.01) return;
        const eb = easeOut(bp);
        const bx = lerp(0, b.dx, eb);
        const by = lerp(-108, b.dy, eb);
        const rot = lerp(b.ang * 0.25, b.ang, eb);
        const bsc = lerp(0.58, 1.0, eb);
        const bg = el("g", {
          transform: `translate(${f(bx)} ${f(by)}) rotate(${f(rot)}) scale(${f(bsc)})`,
          opacity: f(clamp(bp * 8, 0, 1)),
        }, root);
        const bw = b.w, bh = b.h, bhw = bw / 2, bhh = bh / 2;
        const docD =
          `M${-bhw} ${-bhh} L${bhw - 18} ${-bhh} L${bhw} ${-bhh + 18} ` +
          `L${bhw} ${bhh} L${-bhw} ${bhh} Z`;
        shadow(bg, docD, 5, 6, "rgba(28,26,28,0.16)");
        U.shape(C.sub(bg), "bill" + idx, docD, b.yellow ? MAT.yelSoft : MAT.light, { sw: 2.6, r: 0.65 });
        el("path", { d: `M${bhw - 18} ${-bhh} L${bhw - 18} ${-bhh + 18} L${bhw} ${-bhh + 18} Z`, fill: WARM, stroke: INK, "stroke-width": 1.6 }, bg);
        el("rect", {
          x: -bhw + 10, y: -bhh + 14, width: bw - 32, height: 34, rx: 5,
          fill: b.yellow ? YEL : WHITE, stroke: INK, "stroke-width": 1.9,
        }, bg);
        tx(bg, "€", -6, -bhh + 40, 29, { fill: INK });
        gribouillis(bg, -bhw + 14, -bhh + 62, bw - 28, 3, 15, { seed: o.seed + idx * 17, col: CHAR, sw: 2.2 });
        ln(bg, `M${-bhw + 14} ${bhh - 26} L${bhw - 14} ${bhh - 26}`, 2.4, INK);
        el("rect", { x: 2, y: bhh - 20, width: bhw - 16, height: 10, rx: 2, fill: b.yellow ? YEL : WARM }, bg);
      });
      if (burst > 0.3) {
        eclats(root, 0, -210, 210, clamp((burst - 0.3) / 0.7 * 0.65, 0.15, 0.65), {
          col: INK, altCol: YEL_H, n: 9, startDeg: -165, spanDeg: 150, seed: o.seed + 77, lenK: 1.25,
        });
      }
    }

    // ── Corps principal de la mallette (toujours au premier plan devant le bas des factures) ──
    const bodyD = U.rrect(-hw, -hh, W, H, 16);
    shadow(root, bodyD, 9, 11);
    U.shape(C, "body", bodyD, MAT.brief, { sw: 3.4, r: 0.75 });

    el("path", {
      d: U.rrect(-hw + 12, -hh + 12, W - 24, H - 24, 10),
      fill: "none", stroke: "#B5B2B5", "stroke-width": 1.7, "stroke-dasharray": "7 6", opacity: 0.78,
    }, root);

    [-124, 124].forEach((sx, i) => {
      U.shape(C, "strap" + i, U.rrect(sx - 13, -hh + 2, 26, H - 4, 4), MAT.dark, { sw: 2.2, r: 0.55 });
      U.shape(C, "buck" + i, U.rrect(sx - 16, 26, 32, 24, 4), MAT.brass, { sw: 2.2, r: 0.5 });
      el("rect", { x: sx - 9, y: 32, width: 18, height: 12, rx: 2, fill: "#3B393B", stroke: INK, "stroke-width": 1.4 }, root);
    });

    const cornerPts = [
      { d: `M${-hw} ${-hh + 44} L${-hw} ${-hh + 16} Q${-hw} ${-hh} ${-hw + 16} ${-hh} L${-hw + 44} ${-hh} L${-hw + 44} ${-hh + 16} Q${-hw + 16} ${-hh + 16} ${-hw + 16} ${-hh + 44} Z`, rv: [-hw + 12, -hh + 12] },
      { d: `M${hw - 44} ${-hh} L${hw - 16} ${-hh} Q${hw} ${-hh} ${hw} ${-hh + 16} L${hw} ${-hh + 44} L${hw - 16} ${-hh + 44} Q${hw - 16} ${-hh + 16} ${hw - 44} ${-hh + 16} Z`, rv: [hw - 12, -hh + 12] },
      { d: `M${-hw} ${hh - 44} L${-hw} ${hh - 16} Q${-hw} ${hh} ${-hw + 16} ${hh} L${-hw + 44} ${hh} L${-hw + 44} ${hh - 16} Q${-hw + 16} ${hh - 16} ${-hw + 16} ${hh - 44} Z`, rv: [-hw + 12, hh - 12] },
      { d: `M${hw - 44} ${hh} L${hw - 16} ${hh} Q${hw} ${hh} ${hw} ${hh - 16} L${hw} ${hh - 44} L${hw - 16} ${hh - 44} Q${hw - 16} ${hh - 16} ${hw - 44} ${hh - 16} Z`, rv: [hw - 12, hh - 12] },
    ];
    cornerPts.forEach((cn, i) => {
      U.shape(C, "cor" + i, cn.d, MAT.mid, { sw: 2.3, r: 0.55 });
      el("circle", { cx: f(cn.rv[0]), cy: f(cn.rv[1]), r: 3.3, fill: YEL, stroke: INK, "stroke-width": 1.3 }, root);
    });

    // ── Rabat avant rabattu (se replie vers le haut quand open passe de 0 → 0.45) ──
    if (eo < 0.48) {
      const flapFrac = 1 - eo / 0.48;
      const flapBot = lerp(-hh + 26, -14, flapFrac);
      const flapD =
        `M${-hw - 2} ${-hh + 14} Q${-hw - 2} ${-hh - 2} ${-hw + 16} ${-hh - 2} ` +
        `L${hw - 16} ${-hh - 2} Q${hw + 2} ${-hh - 2} ${hw + 2} ${-hh + 14} ` +
        `L${hw + 2} ${f(flapBot - 14)} Q${hw + 2} ${f(flapBot)} ${hw - 22} ${f(flapBot)} ` +
        `L${-hw + 22} ${f(flapBot)} Q${-hw - 2} ${f(flapBot)} ${-hw - 2} ${f(flapBot - 14)} Z`;
      shadow(root, flapD, 0, 8, "rgba(28,26,28,0.24)");
      U.shape(C, "flapFront", flapD, MAT.slate, { sw: 3.1, r: 0.7 });
      ln(root, `M${-hw + 18} ${f(flapBot - 10)} L${hw - 18} ${f(flapBot - 10)}`, 1.7, "#D6D4D6", { "stroke-dasharray": "7 6", opacity: 0.85 });
      ln(root, `M${-hw + 32} ${-hh + 8} L${hw - 32} ${-hh + 8}`, 2.5, "#B6B4B6", { opacity: 0.72 });
    }

    // ── Fermoir rond central articulé (solidement ancré sur la façade de la mallette) ──
    const claspY = eo < 0.48 ? lerp(-hh + 28, -16, 1 - eo / 0.48) : -hh + 28;
    const claspG = el("g", { transform: `translate(0 ${f(claspY)})` }, root);
    U.shape(C.sub(claspG), "cBase", U.rrect(-34, -22, 68, 46, 12), MAT.mid, { sw: 2.4, r: 0.55 });
    const popY = -clasp * 8;
    const popRot = clasp * 20;
    const lockG = el("g", { transform: `translate(0 ${f(popY)}) rotate(${f(popRot)})` }, claspG);
    shadow(lockG, circ(0, 0, 22), 3, 4, "rgba(28,26,28,0.25)");
    U.shape(C.sub(lockG), "cRound", circ(0, 0, 22), MAT.yellow, { sw: 2.8, r: 0.6 });
    el("circle", { cx: 0, cy: 0, r: 14.5, fill: "none", stroke: YEL_DEEP, "stroke-width": 1.6 }, lockG);
    el("rect", { x: -3.5, y: -8, width: 7, height: 16, rx: 3, fill: INK }, lockG);
    ln(lockG, "M-12 -10 A16 16 0 0 1 8 -14", 2.2, WHITE, { opacity: 0.88 });
    if (clasp > 0.25 && clasp < 0.98) {
      eclats(claspG, 0, -6, 36, clamp((clasp - 0.25) / 0.73 * 0.65, 0.15, 0.65), { col: INK, altCol: YEL_H, n: 6, seed: o.seed + 33, lenK: 0.6 });
    }

    return {
      centre: pt(0, 0),
      poignee: pt(0, -178),
      fermoir: pt(0, claspY),
      ouverture: pt(0, -hh),
      w: f(W * sc),
      h: f((H + 62) * sc),
    };
  };
  D.malletteFaillite.essais = [
    { open: 0, burst: 0, clasp: 0 },
    { open: 0.42, burst: 0.25, clasp: 0.75 },
    { open: 1, burst: 1, clasp: 1 },
  ];

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * 11 · D.marteauTampon(g, o = {}) — Marteau de juge + socle OU Tampon judiciaire (b14, b17, b19, cover)
   *     mode: "gavel" :
   *       Socle bois épais ancré en (0, 0) (raccord exact depuis D.livreGrundgesetz foldBlock=1 !),
   *       o.angle (-48..0 deg : -48 levé prêt à frapper, 0 impact net sur le socle),
   *       o.impact (0..1 : éclats cinétiques + onde de choc jaune à l'impact).
   *     mode: "stamp" :
   *       Empreinte judiciaire encadrée rectangulaire propre (o.label, ex. "LG Bielefeld ✓", "OLG Hamm ✓"),
   *       o.stampP (0..1 : claquage + éclats encre/jaune, ZÉRO rouge), o.rot (-6 deg).
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  D.marteauTampon = (g, o = {}) => {
    o = Object.assign({
      mode: "gavel",
      angle: -32,
      impact: 0,
      label: "LG Bielefeld ✓",
      sub: "",
      stampP: 1,
      rot: -6,
      w: null,
      h: null,
      scale: 1,
      seed: 6111,
    }, o || {});
    const { root, sc, pt } = wrapScale(g, o.scale);
    const C = U.ctx(root, o.seed, false, 1);

    if (o.mode === "stamp") {
      const p = clamp(o.stampP, 0, 1);
      const label = String(o.label || "OLG Hamm ✓");
      const hasCheck = label.includes("✓");
      const textCore = hasCheck ? label.replace("✓", "").trim() : label;
      const W = o.w || clamp(Math.round(textCore.length * 20 + (hasCheck ? 112 : 68)), 310, 390);
      const H = o.h || (o.sub ? 142 : 122);
      const hw = W / 2, hh = H / 2;

      if (p <= 0.01) {
        return { centre: pt(0, 0), haut: pt(0, -hh), bas: pt(0, hh), w: f(W * sc), h: f(H * sc) };
      }

      // Courbe de claquage nerveux (overshoot 1.36 → 0.95 → 1.0)
      let stScale = 1;
      if (p < 0.35) stScale = lerp(1.42, 0.94, easeOut(p / 0.35));
      else if (p < 0.58) stScale = lerp(0.94, 1.03, ease((p - 0.35) / 0.23));
      else stScale = lerp(1.03, 1.0, ease((p - 0.58) / 0.42));
      const stOp = clamp(p * 3.2, 0, 1);

      const sg = el("g", {
        transform: `rotate(${f(o.rot)}) scale(${f(stScale)})`,
        opacity: f(stOp),
      }, root);
      const CS = C.sub(sg);

      // Fond papier léger + ombre portée discrète
      shadow(sg, U.rrect(-hw, -hh, W, H, 14), 6, 8, SH, 0.85);
      el("path", { d: U.rrect(-hw + 2, -hh + 2, W - 4, H - 4, 12), fill: WHITE, opacity: 0.96 }, sg);

      // Bande surligneur jaune vif derrière le libellé (0 rouge)
      el("path", {
        d: U.rrect(-hw + 18, -hh + 20, W - (hasCheck ? 86 : 36), o.sub ? 56 : H - 40, 10),
        fill: YEL, opacity: 0.92, transform: "rotate(-0.8)",
      }, sg);

      // Double cadre judiciaire encre noire rough.js (épais extérieur + filet intérieur)
      U.shape(CS, "stOut", U.rrect(-hw, -hh, W, H, 13), {}, { sw: 6.0, stroke: INK, r: 0.95 });
      U.shape(CS, "stIn", U.rrect(-hw + 9, -hh + 9, W - 18, H - 18, 8), {}, { sw: 2.2, stroke: INK, r: 0.65 });

      // 4 petits points d'angle d'empreinte officielle
      [[-hw + 20, -hh + 20], [hw - 20, -hh + 20], [-hw + 20, hh - 20], [hw - 20, hh - 20]].forEach(([px, py]) => {
        el("circle", { cx: f(px), cy: f(py), r: 2.8, fill: INK }, sg);
      });

      // Micro-usures d'encre de tampon pour réalisme éditorial
      for (let i = 0; i < 8; i++) {
        const ux = -hw + 22 + hs(o.seed + i * 19) * (W - 44);
        const uy = i % 2 === 0 ? -hh + (hs(o.seed + i * 7) - 0.5) * 4 : hh + (hs(o.seed + i * 11) - 0.5) * 4;
        el("rect", { x: f(ux), y: f(uy - 2), width: f(4 + hs(o.seed + i) * 6), height: 3.6, fill: PAPER, opacity: 0.72 }, sg);
      }

      // Libellé principal calibré + pastille coche ✓ jaune/encre si présent
      const txAreaW = hasCheck ? W - 102 : W - 44;
      const txCenterX = hasCheck ? -28 : 0;
      const fs = clamp(Math.floor(txAreaW / Math.max(1, textCore.length * 0.56)), 23, 35);
      const ty = o.sub ? -10 : fs * 0.34;
      tx(sg, textCore, txCenterX, ty, fs, { fill: INK, ls: 0.5 });

      if (o.sub) {
        ln(sg, `M${f(-hw + 26)} 14 L${f(hasCheck ? hw - 76 : hw - 26)} 14`, 1.8, CHAR, { opacity: 0.7 });
        tx(sg, o.sub, txCenterX, 40, 19, { fill: CHAR, mono: true });
      }

      if (hasCheck) {
        const cx = hw - 46, cy = 0;
        U.shape(CS, "chkBg", circ(cx, cy, 27), MAT.yellow, { sw: 3.0, r: 0.6 });
        ln(sg, `M${f(cx - 12)} ${f(cy + 1)} L${f(cx - 3)} ${f(cy + 11)} L${f(cx + 14)} ${f(cy - 11)}`, 5.4, INK);
      }

      // Éclats cinétiques d'impact au moment du claquage (stampP 0.22..0.94)
      if (p > 0.22 && p < 0.94) {
        const ep = clamp((p - 0.22) / 0.72 * 0.68, 0.12, 0.68);
        eclats(root, 0, 0, Math.max(hw, hh) * 0.96, ep, { col: INK, altCol: YEL_H, n: 10, seed: o.seed + 41, lenK: 1.15 });
      }

      return {
        centre: pt(0, 0),
        haut: pt(0, -hh),
        bas: pt(0, hh),
        w: f(W * sc),
        h: f(H * sc),
      };
    }

    // ── MODE "gavel" : Socle en bois épais ancré en (0, 0) + marteau de juge animé ──
    const ang = clamp(o.angle, -60, 10);
    const imp = clamp(o.impact, 0, 1);

    // 1. Socle en bois épais centré EXACTEMENT en (0, 0) (252 × 68 px — match-cut livre b16 → b17)
    const bw = 252, bh = 68, bhw = bw / 2, bhh = bh / 2;
    const baseShadowD = U.rrect(-bhw, -bhh, bw, bh, 11);
    shadow(root, baseShadowD, 8, 10);
    // Base inférieure du socle (étage large)
    const baseBotD = U.rrect(-bhw, -4, bw, 38, 9);
    U.shape(C, "blkBot", baseBotD, MAT.woodD, { sw: 3.2, r: 0.7 });
    // Corps supérieur chanfreiné du socle
    const baseTopD = `M${-bhw + 14} -34 L${bhw - 14} -34 L${bhw - 4} -2 L${-bhw + 4} -2 Z`;
    U.shape(C, "blkTop", baseTopD, MAT.wood, { sw: 3.0, r: 0.65 });
    // Plaque supérieure de frappe + liseré laiton jaune
    el("rect", { x: -bhw + 22, y: -32, width: bw - 44, height: 8, rx: 3, fill: YEL, stroke: INK, "stroke-width": 1.8 }, root);
    ln(root, `M${-bhw + 18} 10 L${bhw - 18} 10`, 1.8, "#827B6D");
    ln(root, `M${-bhw + 26} 21 L${bhw - 26} 21`, 1.4, "#9E9787");
    // Reflet clair sur l'arête gauche du socle
    ln(root, `M${-bhw + 16} -20 L${-bhw + 10} -6`, 2.4, WHITE, { opacity: 0.75 });

    // 2. Onde de choc & éclats cinétiques à l'impact sur le socle (0, -34)
    if (imp > 0.01) {
      const ei = easeOut(imp);
      const waveOp = imp < 0.25 ? imp / 0.25 : clamp(1 - (imp - 0.25) / 0.85, 0.12, 1);
      el("ellipse", {
        cx: 0, cy: -34, rx: f(28 + 114 * ei), ry: f(8 + 26 * ei),
        fill: YEL, opacity: f(0.42 * waveOp),
      }, root);
      el("ellipse", {
        cx: 0, cy: -34, rx: f(34 + 124 * ei), ry: f(10 + 28 * ei),
        fill: "none", stroke: INK, "stroke-width": f(3.4 * (1 - 0.35 * ei)),
        "stroke-dasharray": "12 8", opacity: f(0.92 * waveOp),
      }, root);
      eclats(root, 0, -38, 134, clamp(imp * 0.68, 0.14, 0.68), {
        col: INK, altCol: YEL_H, n: 10, startDeg: -172, spanDeg: 164, seed: o.seed + 88, lenK: 1.48,
      });
    }

    // 3. Trajectoire de mouvement courbe quand le marteau est levé (ang < -12)
    if (ang < -12 && imp < 0.15) {
      const swOp = clamp((-ang - 12) / 36, 0.2, 0.75);
      ln(root, "M-78 -118 Q-58 -196 18 -238", 2.4, MID, { "stroke-dasharray": "9 8", opacity: f(swOp) });
      ln(root, "M-60 -106 Q-42 -172 22 -210", 1.8, YEL_H, { "stroke-dasharray": "6 8", opacity: f(swOp * 0.85) });
    }

    // 4. Marteau de juge articulé autour du pivot de manche (192, -88)
    //    À angle = 0° → la tête frappe à plat sur le haut du socle (0, -34).
    //    À angle = -48° → svgRot = +48° → la tête se lève haut vers le haut-droit/centre !
    const pivX = 192, pivY = -88;
    const svgRot = -ang;
    const gavG = el("g", { transform: `translate(${pivX} ${pivY}) rotate(${f(svgRot)})` }, root);
    const CG = C.sub(gavG);

    // Manche tourné (du pivot (0, 0) jusqu'à la tête en (-192, 0), + pommeau à (+52, 0))
    const handleD =
      "M-192 -11 L-36 -13 Q8 -16 42 -18 Q58 -18 58 0 Q58 18 42 18 Q8 16 -36 13 L-192 11 Z";
    shadow(gavG, handleD, 5, 7, "rgba(28,26,28,0.16)");
    U.shape(CG, "gHandle", handleD, MAT.woodMid, { sw: 3.1, r: 0.7 });
    // Anneaux décoratifs du manche + bague laiton au col
    U.shape(CG, "gCollar", U.rrect(-140, -16, 20, 32, 4), MAT.brass, { sw: 2.3, r: 0.55 });
    U.shape(CG, "gPommel", U.rrect(20, -19, 14, 38, 4), MAT.brass, { sw: 2.2, r: 0.55 });
    ln(gavG, "M-112 -6 L14 -8", 2.4, WHITE, { opacity: 0.78 });
    ln(gavG, "M-108 6 L12 8", 1.6, "#827B6D", { opacity: 0.7 });

    // Tête cylindrique massive centrée en (-192, 0) : hauteur 108 px (-54..+54 → touche y = -34 à ang=0 !)
    const hx = -192;
    const headBodyD = U.rrect(hx - 48, -54, 96, 108, 12);
    shadow(gavG, headBodyD, 6, 8, "rgba(28,26,28,0.20)");
    U.shape(CG, "gHead", headBodyD, MAT.woodD, { sw: 3.5, r: 0.7 });

    // Deux embouts / coiffes de frappe évasés (haut et bas de la tête)
    const capTopD = U.rrect(hx - 56, -58, 112, 18, 7);
    const capBotD = U.rrect(hx - 56, 40, 112, 18, 7);
    U.shape(CG, "gCapT", capTopD, MAT.wood, { sw: 3.0, r: 0.65 });
    U.shape(CG, "gCapB", capBotD, MAT.wood, { sw: 3.0, r: 0.65 });

    // Deux bagues dorées brillantes ceinturant la tête
    U.shape(CG, "gBandT", U.rrect(hx - 50, -34, 100, 14, 3), MAT.yellow, { sw: 2.3, r: 0.55 });
    U.shape(CG, "gBandB", U.rrect(hx - 50, 20, 100, 14, 3), MAT.yellow, { sw: 2.3, r: 0.55 });

    // Reflet spéculaire vertical sur le flanc gauche de la tête cylindrique
    ln(gavG, `M${hx - 32} -44 L${hx - 32} 42`, 4.0, WHITE, { opacity: 0.82 });
    // Ombre cylindrique sur le flanc droit
    el("rect", { x: hx + 28, y: -40, width: 16, height: 80, rx: 3, fill: INK, opacity: 0.14 }, gavG);

    return {
      centre: pt(0, 0),
      socle: pt(0, 0),
      impact: pt(0, -34),
      poignee: pt(pivX, pivY),
      w: f(440 * sc),
      h: f(340 * sc),
    };
  };
  D.marteauTampon.essais = [
    { mode: "gavel", angle: -46, impact: 0 },
    { mode: "gavel", angle: 0, impact: 0.68 },
    { mode: "stamp", label: "LG Bielefeld ✓", stampP: 0.72, rot: -6 },
    { mode: "stamp", label: "OLG Hamm ✓", stampP: 1, rot: 5 },
  ];

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * 12 · D.balanceBGH(g, o = {}) — Grande balance de justice centrée (0, 0) (scène b15)
   *     Colonne verticale X = 0 (axe split puis reliure du livre b15 → b16).
   *     o.tilt (-24..+24 deg) : -24 gauche haute / +24 gauche (MED ✗) plonge et droite (PAT1 ✓) monte !
   *     o.litRight (0..1) : illumine plateau droit PAT1 ✓ en jaune #F8CE4E et grise plateau gauche MED ✗ si > 0.5
   *     o.snip (0..1) : ruban d'interdiction traversant l'axe se tranche en 2 morceaux
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  D.balanceBGH = (g, o = {}) => {
    o = Object.assign({ tilt: 0, snip: 0, litRight: 0.85, scale: 1, seed: 6121 }, o || {});
    const { root, sc, pt } = wrapScale(g, o.scale);
    const C = U.ctx(root, o.seed, false, 1);

    const tilt = clamp(o.tilt, -24, 24);
    const snip = clamp(o.snip, 0, 1);
    const litR = clamp(o.litRight, 0, 1);
    const greyL = clamp((litR - 0.35) / 0.65, 0, 1); // gauche grisée quand litRight > 0.5

    // Géométrie du fléau : pivot en (0, -162), demi-bras L = 206
    // tilt > 0 => gauche PLONGE (y augmente), droite MONTE (y diminue)
    const pivY = -162, armL = 206, chainH = 136;
    const a = rad(tilt);
    const lHook = [-armL * Math.cos(a), pivY + armL * Math.sin(a)];
    const rHook = [armL * Math.cos(a), pivY - armL * Math.sin(a)];
    const lPan = [lHook[0], lHook[1] + chainH];
    const rPan = [rHook[0], rHook[1] + chainH];

    // ── Halo lumineux jaune derrière le plateau droit PAT1 ✓ ──
    if (litR > 0.05) {
      el("circle", { cx: f(rPan[0]), cy: f(rPan[1] - 42), r: f(92 + 24 * litR), fill: YEL, opacity: f(0.14 + 0.16 * litR) }, root);
      el("circle", { cx: f(rPan[0]), cy: f(rPan[1] - 42), r: f(68 + 14 * litR), fill: YEL_SOFT, opacity: f(0.28 + 0.25 * litR) }, root);
      // 8 rayons délicats autour du plateau illuminé
      for (let i = 0; i < 8; i++) {
        const ra = rad(i * 45 + 22);
        const r1 = 84, r2 = 104 + 14 * litR;
        ln(root,
          `M${f(rPan[0] + Math.cos(ra) * r1)} ${f(rPan[1] - 42 + Math.sin(ra) * r1)} L${f(rPan[0] + Math.cos(ra) * r2)} ${f(rPan[1] - 42 + Math.sin(ra) * r2)}`,
          2.6, YEL_H, { opacity: f(0.68 * litR) });
      }
    }

    // ── Colonne verticale centrale X = 0 (axe split + raccord reliure b15 → b16) ──
    // Socle architecturé en gradins (y = +194..+246)
    const socD1 = U.rrect(-108, 222, 216, 24, 7);
    const socD2 = U.rrect(-76, 198, 152, 26, 6);
    shadow(root, socD1, 7, 8);
    U.shape(C, "bSoc1", socD1, MAT.mid, { sw: 3.1, r: 0.7 });
    U.shape(C, "bSoc2", socD2, MAT.warm, { sw: 2.8, r: 0.65 });
    // Fût cannelé de la colonne (y = -196..+200)
    const colD = "M-15 -184 L15 -184 L20 200 L-20 200 Z";
    shadow(root, colD, 7, 8, SH, 0.75);
    U.shape(C, "bCol", colD, MAT.warm, { sw: 3.2, r: 0.65 });
    // Cannelure centrale marquée (préfigure la reliure du Grundgesetz)
    ln(root, "M0 -180 L0 198", 2.4, CHAR, { opacity: 0.65 });
    ln(root, "M-8 -166 L-10 190", 1.5, WHITE, { opacity: 0.85 });
    // Collerettes décoratives sur la colonne
    [-128, 182].forEach((cy, i) => {
      U.shape(C, "bRing" + i, U.rrect(-25, cy - 8, 50, 16, 6), i === 0 ? MAT.brass : MAT.mid, { sw: 2.3, r: 0.55 });
    });
    // Couronnement supérieur au-dessus du pivot (y = -236..-184)
    U.shape(C, "bFinial", "M0 -238 L16 -204 L-16 -204 Z", MAT.yellow, { sw: 2.6, r: 0.6 });
    U.shape(C, "bCrown", U.rrect(-24, -206, 48, 22, 8), MAT.mid, { sw: 2.6, r: 0.6 });

    // ── Fléau mobile articulé autour de (0, -162) ──
    const beamG = el("g", { transform: `translate(0 ${pivY}) rotate(${f(-tilt)})` }, root);
    const CB = C.sub(beamG);
    const beamD =
      `M${-armL} -6 Q-110 -18 0 -16 Q110 -18 ${armL} -6 ` +
      `L${armL} 6 Q110 14 0 12 Q-110 14 ${-armL} 6 Z`;
    shadow(beamG, beamD, 4, 6, "rgba(28,26,28,0.14)");
    U.shape(CB, "beam", beamD, MAT.dark, { sw: 3.0, r: 0.65 });
    ln(beamG, `M${-armL + 16} -3 Q0 -11 ${armL - 16} -3`, 2.0, "#9E9B95", { opacity: 0.8 });
    // Anneaux d'extrémité laiton jaune
    [-armL, armL].forEach((ex, i) => {
      el("circle", { cx: ex, cy: 0, r: 10.5, fill: YEL, stroke: INK, "stroke-width": 2.4 }, beamG);
      el("circle", { cx: ex, cy: 0, r: 4, fill: WHITE, stroke: INK, "stroke-width": 1.3 }, beamG);
      void i;
    });

    // Pivot central du fléau (par-dessus)
    U.shape(C, "bPivot", circ(0, pivY, 18), MAT.brass, { sw: 2.8, r: 0.55 });
    el("circle", { cx: 0, cy: pivY, r: 7, fill: INK }, root);
    el("circle", { cx: -2.5, cy: pivY - 2.5, r: 2.4, fill: WHITE }, root);

    // ── Utilitaire plateau suspendu (TOUJOURS HORIZONTAL malgré o.tilt !) ──
    const drawPan = (hook, pan, key, isRight) => {
      // 3 câbles / chaînes de suspension partant exactement du crochet vers le bord horizontal du plateau
      const pw = 166, phw = pw / 2;
      [-phw + 12, 0, phw - 12].forEach((dx, ci) => {
        ln(root, `M${f(hook[0])} ${f(hook[1] + 9)} L${f(pan[0] + dx)} ${f(pan[1])}`, ci === 1 ? 1.8 : 2.3, isRight ? INK : mixHex(INK, MID, greyL * 0.65));
      });
      // Bassin horizontal du plateau
      const panG = el("g", { transform: `translate(${f(pan[0])} ${f(pan[1])})` }, root);
      const CP = C.sub(panG);
      const bowlD = `M${-phw} 0 L${phw} 0 C${phw - 10} 26 ${phw * 0.55} 36 0 36 C${-phw * 0.55} 36 ${-phw + 10} 26 ${-phw} 0 Z`;
      shadow(panG, bowlD, 5, 7, SH, 0.75);
      const panMat = isRight
        ? (litR > 0.35 ? MAT.yellow : MAT.warm)
        : (greyL > 0.4 ? MAT.light : MAT.warm);
      U.shape(CP, "bowl_" + key, bowlD, panMat, { sw: 2.9, stroke: isRight ? INK : mixHex(INK, CHAR, greyL * 0.6), r: 0.65 });
      // Bord supérieur horizontal net
      U.shape(CP, "rim_" + key, U.rrect(-phw - 6, -7, pw + 12, 11, 5), isRight && litR > 0.35 ? MAT.brass : MAT.mid, { sw: 2.4, r: 0.55 });
      return panG;
    };

    // ── PLATEAU GAUCHE : Stéthoscope barré ✗ (طبيب), grisé quand litRight > 0.5 ──
    const panLG = drawPan(lHook, lPan, "L", false);
    const medInk = mixHex(INK, "#66635E", greyL * 0.72);
    const medBg = mixHex(WHITE, LIGHT, greyL);
    const medOp = lerp(1, 0.86, greyL);
    const medG = el("g", { transform: "translate(0 -58)", opacity: f(medOp) }, panLG);
    // Médaillon rond posé sur le plateau gauche
    shadow(medG, circ(0, 0, 52), 4, 5, SH, 0.65);
    U.shape(C.sub(medG), "medDisc", circ(0, 0, 52), { base: medBg, hatch: greyL > 0.45 ? "#D2D0C9" : null, gap: 7, fw: 1.0 }, { sw: 2.9, stroke: medInk, r: 0.65 });
    // Icône stéthoscope dessinée au trait
    ln(medG, "M-20 -26 C-26 -8 -18 10 0 12 C18 10 26 -8 20 -26", 4.4, medInk);
    el("circle", { cx: -20, cy: -28, r: 4.2, fill: medInk }, medG);
    el("circle", { cx: 20, cy: -28, r: 4.2, fill: medInk }, medG);
    ln(medG, "M0 12 C0 32 24 34 26 14 C27 4 22 -2 18 -2", 4.2, medInk);
    el("circle", { cx: 18, cy: -2, r: 10, fill: WARM, stroke: medInk, "stroke-width": 2.6 }, medG);
    el("circle", { cx: 18, cy: -2, r: 4, fill: WHITE, stroke: medInk, "stroke-width": 1.4 }, medG);
    // Grande croix d'interdiction ✗ encre noire (ZÉRO rouge !)
    ln(medG, "M-32 -30 L32 30 M32 -30 L-32 30", 8.5, PAPER, { opacity: 0.88 });
    ln(medG, "M-30 -28 L30 28 M30 -28 L-30 28", 5.2, mixHex(INK, CHAR, greyL * 0.65));
    // Pastille texte arabe « طبيب » sous le plateau gauche
    U.shape(C.sub(panLG), "lblL", U.rrect(-58, 46, 116, 38, 10), greyL > 0.45 ? MAT.light : MAT.white, { sw: 2.3, stroke: medInk, r: 0.6 });
    tx(panLG, "طبيب", 0, 72, 23, { fill: medInk });

    // ── PLATEAU DROIT : Liberté du patient ✓ (مريض), illuminé jaune #F8CE4E selon litRight ──
    const panRG = drawPan(rHook, rPan, "R", true);
    const patG = el("g", { transform: "translate(0 -58)" }, panRG);
    const patFill = mixHex(WHITE, YEL, litR);
    const patHatch = litR > 0.25 ? mixHex(WARM, YEL_H, litR) : null;
    shadow(patG, circ(0, 0, 54), 4, 5, SH, 0.72);
    U.shape(C.sub(patG), "patDisc", circ(0, 0, 54), { base: patFill, hatch: patHatch, gap: 5.8, fw: 1.2 }, { sw: 3.1, stroke: INK, r: 0.65 });
    // Silhouette claire et lumineuse du patient libre (buste + bras ouverts / sérénité)
    el("circle", { cx: -6, cy: -18, r: 14, fill: WHITE, stroke: INK, "stroke-width": 2.8 }, patG);
    el("path", {
      d: "M-32 24 C-30 4 -18 -2 -6 -2 C6 -2 18 4 20 24 Z",
      fill: WHITE, stroke: INK, "stroke-width": 2.8, "stroke-linejoin": "round",
    }, patG);
    // Badge coche ✓ franc en haut-droit du médaillon
    el("circle", { cx: 34, cy: -30, r: 18, fill: INK }, patG);
    el("circle", { cx: 34, cy: -30, r: 14.5, fill: mixHex(LIGHT, YEL, litR) }, patG);
    ln(patG, "M27 -30 L32 -24 L42 -36", 4.0, INK);
    // Pastille texte arabe « مريض » sous le plateau droit
    const lblRMat = litR > 0.35 ? MAT.yellow : MAT.white;
    U.shape(C.sub(panRG), "lblR", U.rrect(-58, 46, 116, 38, 10), lblRMat, { sw: 2.5, r: 0.6 });
    tx(panRG, "مريض", 0, 72, 23, { fill: INK });

    // ── RUBAN D'INTERDICTION traversant l'axe central, tranché en deux (o.snip 0..1) ──
    // Calibré dans l'espace central (x ∈ [-112..+112]) pour ne JAMAIS toucher les plateaux ni les pastilles à tilt = ±24° !
    const ribY = 44;
    const drawRibbonHalf = (side, sepX, dropY, rotDeg, op) => {
      const rg = el("g", {
        transform: `translate(${f(side * sepX)} ${f(ribY + dropY)}) rotate(${f(side * rotDeg)})`,
        opacity: f(op),
      }, root);
      const len = 104;
      const d = side < 0
        ? `M${-len} -14 L0 -14 L-7 -4 L2 4 L-6 14 L${-len} 14 L${-len + 13} 0 Z`
        : `M0 -14 L${len} -14 L${len - 13} 0 L${len} 14 L-6 14 L2 4 L-7 -4 Z`;
      shadow(rg, d, 4, 5, "rgba(28,26,28,0.16)");
      U.shape(C.sub(rg), "rib" + (side < 0 ? "L" : "R"), d, MAT.dark, { sw: 2.4, r: 0.55 });
      for (let k = 0; k < 4; k++) {
        const bx = side < 0 ? -len + 24 + k * 21 : 16 + k * 21;
        ln(rg, `M${f(bx - 5)} 10 L${f(bx + 5)} -10`, 4.0, LIGHT, { opacity: 0.85 });
      }
    };

    if (snip <= 0.02) {
      const fullRibD = `M-112 ${ribY - 14} L112 ${ribY - 14} L100 ${ribY} L112 ${ribY + 14} L-112 ${ribY + 14} L-100 ${ribY} Z`;
      shadow(root, fullRibD, 4, 6, "rgba(28,26,28,0.18)");
      U.shape(C, "ribFull", fullRibD, MAT.dark, { sw: 2.6, r: 0.6 });
      for (let x = -86; x <= 86; x += 22) {
        ln(root, `M${x - 5} ${ribY + 10} L${x + 5} ${ribY - 10}`, 4.2, LIGHT, { opacity: 0.88 });
      }
      el("circle", { cx: 0, cy: ribY, r: 16.5, fill: WHITE, stroke: INK, "stroke-width": 2.6 }, root);
      ln(root, `M-6.5 ${ribY - 6.5} L6.5 ${ribY + 6.5} M6.5 ${ribY - 6.5} L-6.5 ${ribY + 6.5}`, 3.5, INK);
    } else {
      const es = easeOut(snip);
      const sepX = 16 + 18 * es;
      const dropY = 14 + 58 * es;
      const rotDeg = 18 + 38 * es; // les pointes extérieures retombent vers le bas le long du piédestal (dégagement total !)
      const op = clamp(1 - (snip - 0.68) * 1.4, 0.45, 1);
      drawRibbonHalf(-1, sepX, dropY, rotDeg, op);
      drawRibbonHalf(1, sepX, dropY, rotDeg, op);
      if (snip < 0.85) {
        const cutOp = clamp(1 - snip / 0.85, 0, 1);
        ln(root, `M-18 ${f(ribY - 32)} L18 ${f(ribY + 32)}`, 3.6, YEL, { opacity: f(cutOp) });
        eclats(root, 0, ribY, 44, clamp(snip * 0.9, 0.12, 0.72), { col: INK, altCol: YEL_H, n: 6, seed: o.seed + 61, lenK: 0.75 });
      }
    }

    return {
      centre: pt(0, 0),
      axe: pt(0, 0),
      pivot: pt(0, pivY),
      plateauG: pt(lPan[0], lPan[1]),
      plateauD: pt(rPan[0], rPan[1]),
      ruban: pt(0, ribY),
      base: pt(0, 246),
      w: f(590 * sc),
      h: f(490 * sc),
    };
  };
  D.balanceBGH.essais = [
    { tilt: -22, snip: 0, litRight: 0.12 },
    { tilt: 2, snip: 0.45, litRight: 0.55 },
    { tilt: 24, snip: 1, litRight: 1 },
  ];

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * 13 · D.livreGrundgesetz(g, o = {}) — Code constitutionnel ouvert plein cadre (scène b16)
   *     Centré en (0, 0) : reliure verticale X = 0, pages qui s'ouvrent en éventail (o.open 0..1),
   *     titré sobrement « Grundgesetz » et « Art. 14 », faisceau lumineux jaune ascendant (o.glow 0..1)
   *     entourant une petite icône de testament libre, et o.foldBlock (0..1) refermant le livre en
   *     bloc rectangulaire épais (252 × 68 en (0, 0)) pour match-cut vers le socle du marteau b16 → b17.
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  D.livreGrundgesetz = (g, o = {}) => {
    o = Object.assign({ open: 1, glow: 0.85, foldBlock: 0, scale: 1, seed: 6131 }, o || {});
    const { root, sc, pt } = wrapScale(g, o.scale);
    const C = U.ctx(root, o.seed, false, 1);

    const open = clamp(o.open, 0, 1);
    const glow = clamp(o.glow, 0, 1);
    const fb = clamp(o.foldBlock, 0, 1);

    // ── Mode refermé en bloc rectangulaire épais (foldBlock → 1 : match-cut socle marteau) ──
    if (fb > 0.02) {
      const efb = ease(fb);
      // Transition géométrique fluide depuis le livre ouvert (540×250) vers le bloc épais (252×68)
      const curW = lerp(540, 252, efb);
      const curH = lerp(240, 68, efb);
      const hw = curW / 2, hh = curH / 2;

      // Faisceau qui s'éteint rapidement dès début de fermeture
      const gFade = glow * clamp(1 - fb * 2.8, 0, 1);
      if (gFade > 0.02) {
        el("path", { d: `M-55 -20 L-165 -240 L165 -240 L55 -20 Z`, fill: YEL, opacity: f(0.22 * gFade) }, root);
      }

      const blkD = U.rrect(-hw, -hh, curW, curH, lerp(12, 10, efb));
      shadow(root, blkD, 8, 10);

      // Tranche / pages empilées formant l'épaisseur du bloc
      const bodyMat = fb > 0.55 ? MAT.woodD : MAT.dark;
      U.shape(C, "fbBot", U.rrect(-hw, -hh + curH * 0.42, curW, curH * 0.58, 9), bodyMat, { sw: 3.2, r: 0.7 });
      // Plat supérieur du livre refermé → table de frappe du socle
      const topInset = lerp(6, 14, efb);
      const topD = `M${f(-hw + topInset)} ${f(-hh)} L${f(hw - topInset)} ${f(-hh)} L${f(hw - 4)} ${f(-hh + curH * 0.48)} L${f(-hw + 4)} ${f(-hh + curH * 0.48)} Z`;
      U.shape(C, "fbTop", topD, fb > 0.55 ? MAT.wood : MAT.warm, { sw: 3.0, r: 0.65 });

      // Bandeau doré / liseré de couverture qui devient le filet laiton du socle
      el("rect", {
        x: f(-hw + topInset + 8), y: f(-hh + 2),
        width: f(curW - 2 * (topInset + 8)), height: f(lerp(12, 8, efb)),
        rx: 3, fill: YEL, stroke: INK, "stroke-width": 1.8,
      }, root);

      // Lignes horizontales de tranches de pages (deviennent les veines du bois)
      const nLines = fb > 0.6 ? 2 : 3;
      for (let i = 0; i < nLines; i++) {
        const ly = -hh + curH * (0.58 + i * 0.16);
        ln(root, `M${f(-hw + 18)} ${f(ly)} L${f(hw - 18)} ${f(ly)}`, 1.7, "#827B6D", { opacity: 0.82 });
      }
      // Titre sobre qui s'efface en fondu à mesure que le livre devient le socle brut
      if (fb < 0.62) {
        tx(root, "Grundgesetz · Art. 14", 0, f(-hh + curH * 0.30), f(lerp(24, 15, efb)), {
          fill: INK, op: clamp(1 - fb / 0.62, 0, 1),
        });
      }

      return {
        centre: pt(0, 0),
        reliure: pt(0, 0),
        faisceau: pt(0, -180),
        bloc: pt(0, 0),
        w: f(curW * sc),
        h: f(curH * sc),
      };
    }

    // ── État ouvert / déploiement en éventail (o.open 0..1) ──
    const eo = ease(open);
    const halfSpread = lerp(24, 268, eo); // demi-largeur de la couverture ouverte
    const topY = -92, botY = 148;
    const archH = 22 * eo; // cambrure naturelle des pages ouvertes

    // ── Faisceau lumineux jaune ascendant + icône testament libre (o.glow 0..1) ──
    const gVis = glow * clamp((open - 0.35) / 0.65, 0, 1);
    if (gVis > 0.02) {
      const eg = easeOut(gVis);
      const beamTopY = lerp(-85, -285, eg);
      // Faisceau large doux + cœur lumineux
      el("path", {
        d: `M-58 -52 L${f(-215 * eg)} ${f(beamTopY)} L${f(215 * eg)} ${f(beamTopY)} L58 -52 Z`,
        fill: YEL, opacity: f(0.18 * eg),
      }, root);
      el("path", {
        d: `M-28 -52 L${f(-122 * eg)} ${f(beamTopY + 8)} L${f(122 * eg)} ${f(beamTopY + 8)} L28 -52 Z`,
        fill: YEL_SOFT, opacity: f(0.46 * eg),
      }, root);
      // 7 rayons fins ascendants
      [-3, -2, -1, 0, 1, 2, 3].forEach((k) => {
        const bx1 = k * 14, bx2 = k * 64 * eg;
        ln(root, `M${f(bx1)} -56 L${f(bx2)} ${f(beamTopY + Math.abs(k) * 14)}`, k === 0 ? 2.4 : 1.7, YEL_H, {
          opacity: f((0.55 - Math.abs(k) * 0.09) * eg), "stroke-dasharray": k % 2 === 0 ? null : "9 7",
        });
      });
      // Poussières lumineuses déterministes flottant dans le faisceau
      for (let i = 0; i < 8; i++) {
        const px = (hs(o.seed + i * 17) - 0.5) * 260 * eg;
        const py = lerp(-96, beamTopY + 24, hs(o.seed + i * 29));
        el("circle", { cx: f(px), cy: f(py), r: f(2.4 + 2.2 * hs(o.seed + i * 7)), fill: YEL, opacity: f(0.75 * eg) }, root);
      }

      // Petite icône de testament libre flottant au cœur du faisceau (0, -196)
      const icY = lerp(-128, -196, eg);
      const icG = el("g", {
        transform: `translate(0 ${f(icY)}) scale(${f(0.55 + 0.45 * eg)})`,
        opacity: f(eg),
      }, root);
      // Halo rond doré derrière l'icône
      el("circle", { cx: 0, cy: 0, r: 52, fill: WHITE, opacity: 0.9, stroke: YEL, "stroke-width": 3.2 }, icG);
      // Mini-feuille de testament avec sceau & plume libre
      const scrD = U.rrect(-26, -32, 52, 64, 5);
      shadow(icG, scrD, 3, 4, SH, 0.7);
      U.shape(C.sub(icG), "miniWill", scrD, MAT.white, { sw: 2.4, r: 0.6 });
      gribouillis(icG, -17, -18, 34, 3, 10, { seed: o.seed + 5, col: CHAR, sw: 1.8 });
      // Paraphe libre + mini coche dorée
      ln(icG, "M-16 14 Q-6 7 2 15 T16 12", 2.1, INK);
      el("circle", { cx: 18, cy: 18, r: 12, fill: YEL, stroke: INK, "stroke-width": 2.0 }, icG);
      ln(icG, "M13 18 L17 22 L24 14", 2.6, INK);
      // Petite plume diagonale libre à droite
      el("path", { d: "M12 -22 Q34 -42 42 -40 Q38 -20 18 -10 Z", fill: YEL_SOFT, stroke: INK, "stroke-width": 2.0, "stroke-linejoin": "round" }, icG);
      ln(icG, "M8 -6 L38 -36", 1.8, INK);
    }

    // ── Couverture rigide sombre + ombre portée ──
    const covL = -halfSpread - 12, covR = halfSpread + 12;
    const coverD = U.rrect(covL, topY + 6, covR - covL, botY - topY + 14, 10);
    shadow(root, coverD, 9, 12);
    U.shape(C, "bkCov", coverD, MAT.dark, { sw: 3.3, r: 0.75 });

    // Coins métalliques laiton jaune sur la reliure rigide
    if (eo > 0.25) {
      [covL, covR - 22].forEach((cx, i) => {
        el("rect", { x: f(cx + 2), y: topY + 8, width: 20, height: 14, rx: 3, fill: YEL, stroke: INK, "stroke-width": 1.6 }, root);
        el("rect", { x: f(cx + 2), y: botY + 4, width: 20, height: 14, rx: 3, fill: YEL, stroke: INK, "stroke-width": 1.6 }, root);
        void i;
      });
    }

    // ── Signet ruban jaune dépassant sous la reliure centrale (x = 0) ──
    const ribLen = 24 + 28 * clamp(eo * 1.2, 0, 1);
    const bmD = `M-11 ${botY + 8} L11 ${botY + 8} L11 ${f(botY + 14 + ribLen)} L0 ${f(botY + 3 + ribLen)} L-11 ${f(botY + 14 + ribLen)} Z`;
    shadow(root, bmD, 4, 5, SH, 0.75);
    U.shape(C, "bkMark", bmD, MAT.yellow, { sw: 2.3, r: 0.55 });

    // ── Épaisseur des blocs de pages (3 couches étagées) ──
    const pW = Math.max(10, halfSpread - 6);
    if (eo > 0.08) {
      for (let layer = 2; layer >= 1; layer--) {
        const dx = layer * 6 * eo, dy = layer * 6;
        const pageStackL =
          `M0 ${f(topY + 14 + dy)} Q${f(-pW * 0.45)} ${f(topY - archH * 0.5 + dy)} ${f(-pW - dx)} ${f(topY + 6 + dy)} ` +
          `L${f(-pW - dx)} ${f(botY - 2 + dy)} Q${f(-pW * 0.45)} ${f(botY - archH * 0.6 + dy)} 0 ${f(botY + 6 + dy)} Z`;
        const pageStackR =
          `M0 ${f(topY + 14 + dy)} Q${f(pW * 0.45)} ${f(topY - archH * 0.5 + dy)} ${f(pW + dx)} ${f(topY + 6 + dy)} ` +
          `L${f(pW + dx)} ${f(botY - 2 + dy)} Q${f(pW * 0.45)} ${f(botY - archH * 0.6 + dy)} 0 ${f(botY + 6 + dy)} Z`;
        el("path", { d: pageStackL, fill: layer === 2 ? WARM : LIGHT, stroke: INK, "stroke-width": 1.8, "stroke-linejoin": "round" }, root);
        el("path", { d: pageStackR, fill: layer === 2 ? WARM : LIGHT, stroke: INK, "stroke-width": 1.8, "stroke-linejoin": "round" }, root);
      }

      // ── Pages supérieures ouvertes (gauche & droite) ──
      const pageLD =
        `M0 ${f(topY + 14)} Q${f(-pW * 0.45)} ${f(topY - archH)} ${f(-pW)} ${f(topY + 4)} ` +
        `L${f(-pW)} ${f(botY - 6)} Q${f(-pW * 0.45)} ${f(botY - archH - 4)} 0 ${f(botY + 4)} Z`;
      const pageRD =
        `M0 ${f(topY + 14)} Q${f(pW * 0.45)} ${f(topY - archH)} ${f(pW)} ${f(topY + 4)} ` +
        `L${f(pW)} ${f(botY - 6)} Q${f(pW * 0.45)} ${f(botY - archH - 4)} 0 ${f(botY + 4)} Z`;
      U.shape(C, "pageL", pageLD, MAT.white, { sw: 3.0, r: 0.7 });
      U.shape(C, "pageR", pageRD, MAT.white, { sw: 3.0, r: 0.7 });

      // Pages intermédiaires en éventail lors de l'ouverture (open 0.1..0.85)
      if (eo < 0.88) {
        const fanK = Math.sin(eo * Math.PI);
        const liftTop = 24 * fanK * clamp(eo * 2.2, 0.25, 1);
        [-1, 1].forEach((side, si) => {
          const fx = side * pW * 0.62;
          const fanD =
            `M0 ${f(topY + 14)} Q${f(fx * 0.5)} ${f(topY - liftTop)} ${f(fx)} ${f(topY + 2 - liftTop * 0.45)} ` +
            `L${f(fx)} ${f(botY - 12 - liftTop * 0.35)} Q${f(fx * 0.5)} ${f(botY - 16 - liftTop * 0.4)} 0 ${f(botY + 4)} Z`;
          el("path", { d: fanD, fill: CREAM, stroke: INK, "stroke-width": 2.0, opacity: f(0.88 * fanK) }, root);
          void si;
        });
      }

      // Ombre de gouttière centrale (profondeur de la reliure)
      el("path", { d: `M-18 ${topY + 10} L0 ${topY + 15} L0 ${botY + 4} L-18 ${botY - 1} Z`, fill: INK, opacity: 0.08 }, root);
      el("path", { d: `M0 ${topY + 15} L18 ${topY + 10} L18 ${botY - 1} L0 ${botY + 4} Z`, fill: INK, opacity: 0.05 }, root);

      // ── Contenu éditorial sobre des deux pages (apparaît dès open > 0.45) ──
      const txOp = clamp((open - 0.42) / 0.45, 0, 1);
      if (txOp > 0.02) {
        const contentG = el("g", { opacity: f(txOp) }, root);
        const cxL = -pW * 0.52, cxR = pW * 0.52;

        // PAGE GAUCHE : « Grundgesetz » + ornement § + lignes de code
        el("circle", { cx: f(cxL), cy: -42, r: 21, fill: LIGHT, stroke: INK, "stroke-width": 2.0 }, contentG);
        tx(contentG, "§", cxL, -33, 26, { fill: INK });
        tx(contentG, "Grundgesetz", cxL, 12, 31, { fill: INK });
        ln(contentG, `M${f(cxL - 78)} 26 L${f(cxL + 78)} 26`, 2.2, INK);
        ln(contentG, `M${f(cxL - 44)} 33 L${f(cxL + 44)} 33`, 1.4, MID);
        gribouillis(contentG, cxL - 86, 54, 172, 4, 17, { seed: o.seed + 13, col: "#8C8984", sw: 2.2 });

        // PAGE DROITE : « Art. 14 » surligné jaune vif + cadre fin + clauses
        el("rect", {
          x: f(cxR - 92), y: -56, width: 184, height: 64, rx: 10,
          fill: YEL, stroke: INK, "stroke-width": 2.4, transform: `rotate(-1.2 ${f(cxR)} -24)`,
        }, contentG);
        tx(contentG, "Art. 14", cxR, -12, 42, { fill: INK });
        ln(contentG, `M${f(cxR - 78)} 26 L${f(cxR + 78)} 26`, 2.2, INK);
        gribouillis(contentG, cxR - 86, 48, 172, 4, 17, { seed: o.seed + 29, col: CHAR, sw: 2.3 });
        // Petit trait de soulignement jaune sur la première clause
        ln(contentG, `M${f(cxR - 86)} 54 L${f(cxR + 54)} 54`, 5.5, YEL, { opacity: 0.55 });
      }
    }

    // ── Reliure verticale centrale marquée X = 0 (prolonge l'axe de la balance b15 → b16) ──
    U.shape(C, "bkSpine", U.rrect(-10, topY + 6, 20, botY - topY + 12, 5), MAT.dark, { sw: 2.6, r: 0.55 });
    ln(root, `M0 ${topY + 12} L0 ${botY + 12}`, 2.0, YEL, { opacity: 0.85 });

    return {
      centre: pt(0, 0),
      reliure: pt(0, 0),
      faisceau: pt(0, -196),
      bloc: pt(0, 28),
      w: f((covR - covL) * sc),
      h: f(470 * sc),
    };
  };
  D.livreGrundgesetz.essais = [
    { open: 0.22, glow: 0, foldBlock: 0 },
    { open: 1, glow: 1, foldBlock: 0 },
    { open: 1, glow: 0, foldBlock: 1 },
  ];

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * 14 · D.cadenasSanctions(g, o = {}) — Sanctions NRW (scènes b19, b20)
   *     mode: "padlock" :
   *       Énorme cadenas jaune #F8CE4E centré (0, 0), gravé « § 32 BO-Ä »,
   *       anse métallique verrouillable (o.locked 0..1), fente de serrure centrale marquée (0, 30)
   *       pour le split b19 → b20, et petit paquet-cadeau barré ✗ dessous (o.gift 0..1, 0 rouge).
   *     mode: "cash" :
   *       Pile dynamique de billets jaunes/encre en cascade (o.stack 0..1) + pastille « ≤ 100.000 € ».
   *     mode: "diploma" :
   *       Grand diplôme officiel « Approbation » + sceau jaune qui se fissure en zigzag de haut en bas
   *       (o.crack 0..1) et dont les 2 moitiés s'écartent gauche/droite (o.split 0..1) (match-cut b20 → b21).
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  D.cadenasSanctions = (g, o = {}) => {
    o = Object.assign({
      mode: "padlock",
      locked: 1,
      gift: 0.9,
      stack: 1,
      crack: 0,
      split: 0,
      scale: 1,
      seed: 6141,
    }, o || {});
    const { root, sc, pt } = wrapScale(g, o.scale);
    const C = U.ctx(root, o.seed, false, 1);

    // ───────────────────────── MODE 1 : "padlock" (scène b19) ─────────────────────────
    if (o.mode === "padlock") {
      const locked = clamp(o.locked, 0, 1);
      const gift = clamp(o.gift, 0, 1);
      const elock = ease(locked);

      // 1. Anse métallique épaisse en U (branche gauche longue coulissant dans le corps, branche droite libérée à locked = 0)
      const liftY = (1 - elock) * 52;
      const shG = el("g", { transform: `translate(0 ${f(-liftY)})` }, root);
      const shackleD =
        "M-96 -32 L-96 -144 A96 96 0 0 1 96 -144 L96 -86 " +
        "L60 -86 L60 -144 A60 60 0 0 0 -60 -144 L-60 -32 Z";
      shadow(shG, shackleD, 7, 9);
      U.shape(C.sub(shG), "shackle", shackleD, MAT.mid, { sw: 3.5, r: 0.7 });
      // Reflet métallique blanc le long de la courbe supérieure gauche de l'anse
      ln(shG, "M-78 -142 A78 78 0 0 1 26 -216", 5.2, WHITE, { opacity: 0.85 });
      // Encoche de verrouillage sur la branche droite (visible quand ouvert)
      if (locked < 0.82) {
        el("rect", { x: 56, y: -112, width: 12, height: 14, rx: 2, fill: CHAR, stroke: INK, "stroke-width": 1.6 }, shG);
      }

      // 2. Énorme corps du cadenas jaune #F8CE4E (332 × 238, y = -94..+144)
      const bw = 332, bh = 238, bhw = bw / 2;
      const bodyD = U.rrect(-bhw, -94, bw, bh, 26);
      shadow(root, bodyD, 10, 12);
      U.shape(C, "padBody", bodyD, MAT.yellow, { sw: 3.8, r: 0.75 });

      // Collerettes d'entrée de l'anse au sommet du corps
      [-78, 78].forEach((cx, i) => {
        U.shape(C, "sock" + i, U.rrect(cx - 26, -100, 52, 14, 5), MAT.dark, { sw: 2.4, r: 0.55 });
      });

      // Cadre chanfreiné intérieur + 4 rivets d'angle + reflet lumineux haut-gauche
      U.stroke(C, "padIn", U.rrect(-bhw + 14, -80, bw - 28, bh - 28, 18), { sw: 2.0, stroke: YEL_DEEP, r: 0.65 });
      ln(root, `M${-bhw + 26} -84 L${bhw - 26} -84`, 3.6, YEL_PALE, { opacity: 0.9 });
      [[-bhw + 28, -66], [bhw - 28, -66], [-bhw + 28, 118], [bhw - 28, 118]].forEach(([rx, ry]) => {
        el("circle", { cx: rx, cy: ry, r: 5.2, fill: YEL_SOFT, stroke: INK, "stroke-width": 1.9 }, root);
      });

      // Cartouche gravé « § 32 BO-Ä » sur la moitié haute
      const plqD = U.rrect(-128, -64, 256, 54, 11);
      el("path", { d: plqD, fill: YEL_PALE, opacity: 0.9, stroke: INK, "stroke-width": 2.4 }, root);
      tx(root, "§ 32 BO-Ä", 0, -24, 37, { fill: INK, ls: 0.8 });

      // 3. Fente de serrure centrale bien marquée en (0, +30) (match-cut split b19 → b20)
      const ky = 30;
      el("circle", { cx: 0, cy: ky, r: 30, fill: YEL_H, opacity: 0.45, stroke: INK, "stroke-width": 2.0 }, root);
      const keyD =
        `M-19 ${ky - 6} A21 21 0 1 1 19 ${ky - 6} ` +
        `C16 ${ky + 6} 11 ${ky + 12} 11 ${ky + 18} L16 ${ky + 74} Q0 ${ky + 80} -16 ${ky + 74} ` +
        `L-11 ${ky + 18} C-11 ${ky + 12} -16 ${ky + 6} -19 ${ky - 6} Z`;
      el("path", { d: keyD, fill: INK, stroke: INK, "stroke-width": 2.6, "stroke-linejoin": "round" }, root);
      // Fin liseré lumineux vertical dans la fente (annonce l'axe de split)
      ln(root, `M0 ${ky + 4} L0 ${ky + 66}`, 2.4, YEL, { opacity: 0.82 });
      el("circle", { cx: -5, cy: ky - 7, r: 3.6, fill: WHITE, opacity: 0.55 }, root);

      // Éclats mécaniques quand l'anse claque en verrouillage
      if (locked > 0.72 && locked < 0.99) {
        eclats(root, 78, -94, 46, clamp((locked - 0.72) / 0.27, 0.1, 0.9), { col: INK, altCol: YEL, n: 6, seed: o.seed + 19, lenK: 0.7 });
      }

      // 4. Petit paquet-cadeau barré ✗ dessous en (0, +210) (ZÉRO rouge !)
      if (gift > 0.02) {
        const eg = easeOut(gift);
        const gBox = el("g", {
          transform: `translate(0 210) scale(${f(0.55 + 0.45 * eg)})`,
          opacity: f(clamp(gift * 2, 0, 1)),
        }, root);
        const CG = C.sub(gBox);
        // Boîte + couvercle (gris chaud / blanc / ruban encre — ZÉRO rouge, ZÉRO rose)
        const boxD = U.rrect(-46, -26, 92, 66, 7);
        const lidD = U.rrect(-52, -42, 104, 20, 6);
        shadow(gBox, boxD, 5, 6);
        U.shape(CG, "gBox", boxD, MAT.white, { sw: 2.7, r: 0.65 });
        U.shape(CG, "gLid", lidD, MAT.light, { sw: 2.7, r: 0.65 });
        // Ruban vertical et horizontal gris foncé + nœud papillon
        el("rect", { x: -9, y: -42, width: 18, height: 82, fill: CHAR, stroke: INK, "stroke-width": 1.8 }, gBox);
        el("rect", { x: -46, y: 2, width: 92, height: 14, fill: CHAR, stroke: INK, "stroke-width": 1.8 }, gBox);
        U.shape(CG, "bowL", "M-2 -42 C-28 -68 -42 -48 -18 -40 Z", MAT.mid, { sw: 2.3, r: 0.6 });
        U.shape(CG, "bowR", "M2 -42 C28 -68 42 -48 18 -40 Z", MAT.mid, { sw: 2.3, r: 0.6 });
        el("circle", { cx: 0, cy: -42, r: 7, fill: WARM, stroke: INK, "stroke-width": 2.0 }, gBox);
        // Grosse croix ✗ noire franche avec halo papier (0 rouge)
        ln(gBox, "M-58 -48 L58 46 M58 -48 L-58 46", 10.5, PAPER, { opacity: 0.88 });
        ln(gBox, "M-54 -44 L54 42 M54 -44 L-54 42", 6.2, INK);
      }

      return {
        centre: pt(0, 0),
        serrure: pt(0, ky),
        anse: pt(0, -168),
        cadeau: pt(0, 210),
        w: f(342 * sc),
        h: f(485 * sc),
      };
    }

    // ───────────────────────── MODE 2 : "cash" (scène b20 volet gauche) ─────────────────────────
    if (o.mode === "cash") {
      const st = clamp(o.stack, 0, 1);

      // Ombre portée au sol sous la pile
      el("ellipse", { cx: 6, cy: 92, rx: 138, ry: 22, fill: SH, opacity: 0.88 }, root);

      // 7 billets jaunes/encre s'empilant en cascade dynamique (ZÉRO vert, ZÉRO rouge !)
      const nBills = 7;
      for (let i = 0; i < nBills; i++) {
        const t0 = i * 0.11;
        const bp = clamp((st - t0) / (1 - t0 * 0.72), 0, 1);
        if (bp <= 0.01) continue;
        const eb = easeOut(bp);
        const baseY = 66 - i * 24;
        const dropY = baseY - (1 - eb) * 145;
        const rot = ((i % 2 === 0 ? -1 : 1) * (4.5 - i * 0.35)) + (1 - eb) * (i % 2 === 0 ? -14 : 14);
        const dx = (hs(o.seed + i * 19) - 0.5) * 26;
        const isTop = i >= nBills - 2;
        const isYel = i % 2 === 0 || i === nBills - 1;

        const bg = el("g", {
          transform: `translate(${f(dx)} ${f(dropY)}) rotate(${f(rot)})`,
          opacity: f(clamp(bp * 2.6, 0, 1)),
        }, root);
        const CB = C.sub(bg);
        const bw = 248, bh = 116, bhw = bw / 2, bhh = bh / 2;

        // Tranche d'épaisseur 3D sous chaque billet
        el("path", { d: U.rrect(-bhw, -bhh + 8, bw, bh, 9), fill: WARM, stroke: INK, "stroke-width": 2.2 }, bg);
        const billD = U.rrect(-bhw, -bhh, bw, bh, 9);
        shadow(bg, billD, 4, 6, "rgba(28,26,28,0.12)");
        U.shape(CB, "cash_" + i, billD, isYel ? MAT.yelSoft : MAT.white, { sw: 2.8, r: 0.65 });

        // Double cadre guilloché de billet
        el("rect", { x: -bhw + 11, y: -bhh + 10, width: bw - 22, height: bh - 20, rx: 5, fill: "none", stroke: isYel ? YEL_DEEP : MID, "stroke-width": 1.6 }, bg);
        // Bande centrale jaune de sécurité
        el("rect", { x: -34, y: -bhh + 3, width: 68, height: bh - 6, fill: YEL, opacity: isYel ? 0.82 : 0.45 }, bg);
        ln(bg, `M-34 ${-bhh + 3} L-34 ${bhh - 3} M34 ${-bhh + 3} L34 ${bhh - 3}`, 1.6, INK, { "stroke-dasharray": "5 4" });

        // Utilitaire glyphe € vectoriel (<path> pur : 0 collision overlapscan sur billets empilés)
        const drawEuro = (px, py, r, sw, col) => {
          const cD = `M${f(px + r * 0.72)} ${f(py - r * 0.66)} C${f(px + r * 0.2)} ${f(py - r * 1.08)} ${f(px - r * 0.86)} ${f(py - r * 0.82)} ${f(px - r * 0.86)} ${f(py)} C${f(px - r * 0.86)} ${f(py + r * 0.82)} ${f(px + r * 0.2)} ${f(py + r * 1.08)} ${f(px + r * 0.72)} ${f(py + r * 0.66)}`;
          ln(bg, cD, sw, col);
          ln(bg, `M${f(px - r * 1.06)} ${f(py - r * 0.24)} L${f(px + r * 0.44)} ${f(py - r * 0.24)}`, sw * 0.82, col);
          ln(bg, `M${f(px - r * 1.06)} ${f(py + r * 0.24)} L${f(px + r * 0.30)} ${f(py + r * 0.24)}`, sw * 0.82, col);
        };

        // Médaillon central € vectoriel
        el("circle", { cx: 0, cy: 0, r: 30, fill: WHITE, stroke: INK, "stroke-width": 2.4 }, bg);
        el("circle", { cx: 0, cy: 0, r: 23, fill: "none", stroke: YEL_DEEP, "stroke-width": 1.3, "stroke-dasharray": "3 3" }, bg);
        drawEuro(1.5, 0, 14.5, 4.0, INK);

        // Repères de coin € vectoriels sobres
        drawEuro(-bhw + 28, -bhh + 26, 7.2, 2.3, CHAR);
        drawEuro(bhw - 26, bhh - 24, 7.2, 2.3, CHAR);
        // Fines hachures décoratives latérales
        ln(bg, `M${-bhw + 22} 22 L-48 22 M${-bhw + 22} 32 L-54 32`, 1.7, MID);
        ln(bg, `M48 -26 L${bhw - 22} -26 M54 -16 L${bhw - 22} -16`, 1.7, MID);

        // Traits de mouvement sur les 2 billets du haut
        if (isTop && st > 0.4) {
          ln(bg, `M${-bhw - 14} -14 Q${-bhw - 22} 0 ${-bhw - 12} 16`, 2.2, MID, { opacity: 0.72 });
          ln(bg, `M${bhw + 14} -16 Q${bhw + 22} 0 ${bhw + 12} 14`, 2.2, MID, { opacity: 0.72 });
        }
      }

      // Étincelles discrètes au sommet de la pile
      if (st > 0.65) {
        eclats(root, 0, -108, 92, clamp((st - 0.65) / 0.35, 0.12, 0.75), {
          col: INK, altCol: YEL, n: 6, startDeg: -158, spanDeg: 136, seed: o.seed + 44, lenK: 0.72,
        });
      }

      // Pastille nette « ≤ 100.000 € » ancrée au premier plan bas (y = +134)
      const pPop = easeOut(clamp(st * 1.35, 0, 1));
      if (pPop > 0.02) {
        const pg = el("g", { transform: `translate(0 134) rotate(-2) scale(${f(0.6 + 0.4 * pPop)})`, opacity: f(pPop) }, root);
        const pillD = U.rrect(-146, -34, 292, 68, 16);
        shadow(pg, pillD, 6, 8);
        U.shape(C.sub(pg), "cashPill", pillD, MAT.yellow, { sw: 3.4, r: 0.7 });
        el("path", { d: U.rrect(-138, -26, 276, 52, 11), fill: "none", stroke: INK, "stroke-width": 1.6 }, pg);
        tx(pg, "≤ 100.000 €", 0, 12, 37, { fill: INK, ls: 0.6 });
      }

      return {
        centre: pt(0, 0),
        pile: pt(0, -18),
        pastille: pt(0, 134),
        w: f(320 * sc),
        h: f(360 * sc),
      };
    }

    // ───────────────────────── MODE 3 : "diploma" (scène b20 volet droit → b21) ─────────────────────────
    const crack = clamp(o.crack, 0, 1);
    const split = clamp(o.split, 0, 1);
    const W = 308, H = 406, hw = W / 2, hh = H / 2;

    // Ligne de fissure zigzag de haut en bas (traversant le titre et le sceau jaune)
    const zig = [
      [4, -hh - 2],
      [-14, -150],
      [16, -96],
      [-18, -36],
      [14, 18],
      [-16, 76],
      [12, 134],
      [-8, hh + 2],
    ];

    // Dessin complet du diplôme dans un conteneur (half = null | "L" | "R" pour éviter tout doublon overlapscan sous clipPath)
    const drawDiplomaBody = (targetG, seedOffset, half) => {
      const CD = U.ctx(targetG, o.seed + seedOffset, false, 1);
      const docD = U.rrect(-hw, -hh, W, H, 10);
      shadow(targetG, docD, 8, 10);
      U.shape(CD, "dipPaper", docD, MAT.white, { sw: 3.4, r: 0.72 });

      // Double bordure officielle de diplôme + 4 fleurons d'angle
      el("rect", { x: -hw + 14, y: -hh + 14, width: W - 28, height: H - 28, rx: 5, fill: "none", stroke: INK, "stroke-width": 2.4 }, targetG);
      el("rect", { x: -hw + 21, y: -hh + 21, width: W - 42, height: H - 42, rx: 3, fill: "none", stroke: MID, "stroke-width": 1.3 }, targetG);
      [[-hw + 21, -hh + 21], [hw - 21, -hh + 21], [-hw + 21, hh - 21], [hw - 21, hh - 21]].forEach(([cx, cy]) => {
        el("circle", { cx, cy, r: 4.2, fill: YEL, stroke: INK, "stroke-width": 1.6 }, targetG);
      });

      // Emblème officiel sobre en haut (encre/gris — ZÉRO rouge, ZÉRO vert)
      el("circle", { cx: 0, cy: -hh + 54, r: 21, fill: LIGHT, stroke: INK, "stroke-width": 2.3 }, targetG);
      el("circle", { cx: 0, cy: -hh + 54, r: 15, fill: "none", stroke: MID, "stroke-width": 1.2 }, targetG);
      ln(targetG, `M0 ${-hh + 42} L0 ${-hh + 66} M-10 ${-hh + 54} L10 ${-hh + 54}`, 3.8, INK);

      // En-tête officiel + titre majeur « Approbation » (espacement vertical généreux, 0 collision overlapscan)
      el("rect", { x: -hw + 32, y: -hh + 116, width: W - 64, height: 46, rx: 7, fill: YEL_SOFT, opacity: 0.9 }, targetG);
      if (half === "L") {
        tx(targetG, "URK", -4, -hh + 94, 14, { anchor: "end", fill: MUTED, mono: true, ls: 2.5 });
        tx(targetG, "Appro", -3, -hh + 150, 35, { anchor: "end", fill: INK });
        tx(targetG, "als Arzt", -6, -hh + 208, 17, { anchor: "end", fill: CHAR, weight: 700 });
      } else if (half === "R") {
        tx(targetG, "UNDE", 4, -hh + 94, 14, { anchor: "start", fill: MUTED, mono: true, ls: 2.5 });
        tx(targetG, "bation", 3, -hh + 150, 35, { anchor: "start", fill: INK });
        tx(targetG, "/ Ärztin", 6, -hh + 208, 17, { anchor: "start", fill: CHAR, weight: 700 });
      } else {
        tx(targetG, "URKUNDE", 0, -hh + 94, 14, { fill: MUTED, mono: true, ls: 2.5 });
        tx(targetG, "Approbation", 0, -hh + 150, 35, { fill: INK });
        tx(targetG, "als Arzt / Ärztin", 0, -hh + 208, 17, { fill: CHAR, weight: 700 });
      }
      ln(targetG, `M${-hw + 44} ${-hh + 174} L${hw - 44} ${-hh + 174}`, 2.0, INK);

      // Lignes calligraphiées d'acte officiel
      gribouillis(targetG, -hw + 38, -hh + 230, W - 76, 3, 16, { seed: o.seed + 17, col: "#928F89", sw: 2.2 });

      // Grand sceau officiel jaune cranté + 2 rubans en bas centre (y = +116)
      const sy = 116;
      const tailL = `M-18 ${sy + 14} L-34 ${sy + 68} L-16 ${sy + 54} L-4 ${sy + 68} L-4 ${sy + 14} Z`;
      const tailR = `M4 ${sy + 14} L4 ${sy + 68} L16 ${sy + 54} L34 ${sy + 68} L18 ${sy + 14} Z`;
      U.shape(CD, "dipTL", tailL, MAT.yellow, { sw: 2.2, r: 0.55 });
      U.shape(CD, "dipTR", tailR, MAT.yellow, { sw: 2.2, r: 0.55 });

      const scPts = [], sn = 18;
      for (let i = 0; i < sn * 2; i++) {
        const a = (i * Math.PI) / sn, rr = i % 2 === 0 ? 37 : 31.5;
        scPts.push([Math.cos(a) * rr, sy + Math.sin(a) * rr]);
      }
      shadow(targetG, poly(scPts) + " Z", 4, 5, "rgba(28,26,28,0.18)");
      U.shape(CD, "dipSeal", poly(scPts) + " Z", MAT.brass, { sw: 2.6, r: 0.55 });
      el("circle", { cx: 0, cy: sy, r: 24, fill: YEL, stroke: INK, "stroke-width": 2.2 }, targetG);
      el("circle", { cx: 0, cy: sy, r: 18, fill: "none", stroke: YEL_DEEP, "stroke-width": 1.3, "stroke-dasharray": "3 2.5" }, targetG);
      // Paragraphe § vectoriel gravé dans le sceau (0 doublon <text> sous split)
      ln(targetG, `M5.5 ${sy - 8.5} C5 ${sy - 13} -5.5 ${sy - 13} -5.5 ${sy - 8} C-5.5 ${sy - 3.5} 6 ${sy - 2.5} 6 ${sy + 2} C6 ${sy + 5.5} 1 ${sy + 6.5} -2.5 ${sy + 4.5}`, 2.5, INK);
      ln(targetG, `M-5.5 ${sy + 8.5} C-5 ${sy + 13} 5.5 ${sy + 13} 5.5 ${sy + 8} C5.5 ${sy + 3.5} -6 ${sy + 2.5} -6 ${sy - 2} C-6 ${sy - 5.5} -1 ${sy - 6.5} 2.5 ${sy - 4.5}`, 2.5, INK);
    };

    const sepX = 124 * ease(split);
    const sepRot = 9.5 * ease(split);
    const sepY = 10 * ease(split);

    if (split <= 0.01) {
      // Diplôme entier + fissure zigzag progressive de haut en bas (o.crack 0..1)
      drawDiplomaBody(root, 0, null);

      if (crack > 0.01) {
        // Interpolation exacte le long de la polyligne zigzag
        const segLens = [];
        let totalLen = 0;
        for (let i = 0; i < zig.length - 1; i++) {
          const L = Math.hypot(zig[i + 1][0] - zig[i][0], zig[i + 1][1] - zig[i][1]);
          segLens.push(L);
          totalLen += L;
        }
        let remain = totalLen * ease(crack);
        const subPts = [zig[0]];
        for (let i = 0; i < segLens.length; i++) {
          if (remain >= segLens[i]) {
            subPts.push(zig[i + 1]);
            remain -= segLens[i];
          } else {
            const t = remain / Math.max(0.001, segLens[i]);
            subPts.push([lerp(zig[i][0], zig[i + 1][0], t), lerp(zig[i][1], zig[i + 1][1], t)]);
            break;
          }
        }
        const crackD = poly(subPts);
        // Déchirure papier claire + trait d'encre profond + micro-branches latérales
        ln(root, crackD, 6.4, PAPER, { opacity: 0.94 });
        ln(root, crackD, 3.8, INK);
        if (crack > 0.35) {
          ln(root, "M16 -96 L46 -80 L62 -66", 2.1, INK);
          ln(root, "M-18 -36 L-52 -24", 2.1, INK);
        }
        if (crack > 0.68) {
          ln(root, "M14 18 L48 34", 2.1, INK);
          ln(root, "M-16 76 L-48 92 L-64 106", 2.0, INK);
        }
        // Éclats cinétiques à la pointe active de la fissure
        const tip = subPts[subPts.length - 1];
        if (crack > 0.15 && crack < 0.98) {
          eclats(root, tip[0], tip[1], 44, clamp(crack * 0.72, 0.15, 0.72), { col: INK, altCol: YEL_H, n: 6, seed: o.seed + 92, lenK: 0.65 });
        }
      }
    } else {
      // Deux moitiés physiques écartées vers gauche / droite grâce à 2 clipPaths zigzag exacts !
      const defs = ensureDefs(root);
      const pad = 40;
      const cidL = `d6_dipL_${o.seed}_${++_uid}`;
      const cidR = `d6_dipR_${o.seed}_${++_uid}`;
      const cpL = el("clipPath", { id: cidL }, defs);
      el("path", { d: poly([[-hw - pad, -hh - pad], [zig[0][0], -hh - pad], ...zig, [zig[zig.length - 1][0], hh + pad], [-hw - pad, hh + pad]]) + " Z" }, cpL);
      const cpR = el("clipPath", { id: cidR }, defs);
      el("path", { d: poly([[hw + pad, -hh - pad], [zig[0][0], -hh - pad], ...zig, [zig[zig.length - 1][0], hh + pad], [hw + pad, hh + pad]]) + " Z" }, cpR);

      const zigD = poly(zig);

      // Moitié GAUCHE
      const gL = el("g", { transform: `translate(${f(-sepX)} ${f(sepY)}) rotate(${f(-sepRot)})` }, root);
      const gLClip = el("g", { "clip-path": `url(#${cidL})` }, gL);
      drawDiplomaBody(gLClip, 10, "L");
      ln(gL, zigD, 3.6, INK);
      ln(gL, zigD, 1.5, WARM, { transform: "translate(-2.5 0)" });

      // Moitié DROITE
      const gR = el("g", { transform: `translate(${f(sepX)} ${f(sepY)}) rotate(${f(sepRot)})` }, root);
      const gRClip = el("g", { "clip-path": `url(#${cidR})` }, gR);
      drawDiplomaBody(gRClip, 10, "R");
      ln(gR, zigD, 3.6, INK);
      ln(gR, zigD, 1.5, WARM, { transform: "translate(2.5 0)" });

      // Micro-éclats + 4 petits confettis de papier/sceau déchirés au centre de l'ouverture
      if (split > 0.1) {
        if (split < 0.92) {
          eclats(root, 0, 0, 62 + 40 * split, clamp(split * 0.72, 0.15, 0.72), { col: INK, altCol: YEL_H, n: 8, seed: o.seed + 109, lenK: 0.78 });
        }
        const flecks = [
          [-26 * split, -88, -24, 10, WHITE],
          [22 * split, -34, 32, 9, YEL],
          [-18 * split, 42, -38, 11, WHITE],
          [28 * split, 118, 22, 10, YEL],
        ];
        flecks.forEach(([fx, fy, rot, sz, col]) => {
          const fg = el("g", { transform: `translate(${f(fx)} ${f(fy)}) rotate(${rot})`, opacity: f(clamp(split * 2, 0, 0.92)) }, root);
          el("path", { d: `M${-sz} ${-sz * 0.4} L${sz} ${-sz * 0.2} L${sz * 0.3} ${sz * 0.7} Z`, fill: col, stroke: INK, "stroke-width": 1.8, "stroke-linejoin": "round" }, fg);
        });
      }
    }

    return {
      centre: pt(0, 0),
      sceau: pt(0, 116),
      fissure: pt(0, 0),
      moitieG: pt(-sepX, sepY),
      moitieD: pt(sepX, sepY),
      w: f((W + 2 * sepX) * sc),
      h: f(H * sc),
    };
  };
  D.cadenasSanctions.essais = [
    { mode: "padlock", locked: 0, gift: 0.9 },
    { mode: "padlock", locked: 1, gift: 1 },
    { mode: "cash", stack: 1 },
    { mode: "diploma", crack: 1, split: 0 },
    { mode: "diploma", crack: 1, split: 0.85 },
  ];
})();
