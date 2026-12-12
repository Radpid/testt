/* anim-extra.js — Boîte à outils d'animation Persona & micro-détails rythmiques SVG pour AKTE 10.
 * Global : window.AK10Anim
 *
 * Architecture : 100 % SVG DOM (compatible Stage.Scene / c.sk((g, p) => …) / rough.svg / Playwright seek(t)).
 * Déterminisme strict : fonctions pures de t — zéro Math.random(), zéro Date.now(), zéro état mutable inter-frames.
 * Palette stricte : encre #1C1A1C, gris chaud #6B686B / #CFCBC4, papier #F7F7F1, jaune surligneur #F8CE4E,
 *                   vert sauge #4A7C59 (+ #EBF2EC) uniquement végétation / parcelle. ZÉRO ROUGE.
 *
 * Conventions Persona vérifiées (serie/lib/persona.js) :
 *   - Clés rig : torsoLean (jamais bodyLean/tilt), headTilt (°), look2: [dx, dy] (jamais lookX seul),
 *                armL/armR [épaule°, coudeRel°], legL/legR [hanche°, genouRel°], armLen [kBras, kAvantBras],
 *                lift (décalage vertical vers le haut, unités locales), view ("front"|"three-quarter"|"side"),
 *                bodyView, facing (1|-1), expr (pas de "happy" — utiliser "smile"|"bigsmile"|"calm"),
 *                blink (0..1), talk (0..1), tears (0..1), sweat (bool), blush (bool).
 *   - Pas de Persona.Pose.sit (uniquement sitEdge / sitEdge34).
 *   - Angles : 0° = membre pendant vers le bas, positif = vers +x (l'avant en repère local facing = 1).
 *   - Cycle walk(ph) : déplacement exact du pied d'appui = 292.4 unités locales par cycle (contacts à ph = 0.25 et 0.75).
 *
 * Note section B : le moteur sketch-video dessine dans des groupes SVG <g> (pas de <canvas>).
 *   Les helpers avec rough.svg acceptent tous indifféremment (g, …) ou (rc, g, …) pour tolérer un passage rc éventuel.
 */
(function (global) {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const TAU = Math.PI * 2;

  const PALETTE = Object.freeze({
    INK: "#1C1A1C",
    DARK: "#3A3A37",
    MUTED: "#55524B",
    GREY: "#6B686B",
    GREY_MID: "#9A9690",
    GREY_LIGHT: "#CFCBC4",
    SHADOW: "#D2D2CB",
    PAPER_SHADE: "#EFEFE8",
    PAPER: "#F7F7F1",
    CREAM: "#FFF7D6",
    WHITE: "#FFFFFF",
    YELLOW: "#F8CE4E",
    YELLOW_DEEP: "#D9A322",
    GREEN: "#4A7C59",
    GREEN_SOFT: "#EBF2EC",
  });

  const INK = PALETTE.INK;
  const GREY = PALETTE.GREY;
  const GREY_LIGHT = PALETTE.GREY_LIGHT;
  const SHADOW = PALETTE.SHADOW;
  const PAPER = PALETTE.PAPER;
  const CREAM = PALETTE.CREAM;
  const WHITE = PALETTE.WHITE;
  const YEL = PALETTE.YELLOW;
  const YEL_DEEP = PALETTE.YELLOW_DEEP;
  const GREEN = PALETTE.GREEN;
  const GREEN_SOFT = PALETTE.GREEN_SOFT;

  const DE_FONT = "Kalam, 'Comic Sans MS', cursive";
  const AR_FONT = "'Plex Arabic', sans-serif";
  const MONO_FONT = "'AKTE Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace";

  // Distance horizontale parcourue par le pied planté sur un cycle complet de Persona.Pose.walk(ph)
  // Vérifiée analytiquement sur rig() (TH=80, SH=76, hipW=5) : ph 0.25→0.75 = 79.5 - (-66.7) = 146.2 par pas.
  const STRIDE_LOCAL = 292.4;

  const STAND_FALLBACK = Object.freeze({
    view: "front",
    armL: [-8, 10],
    armR: [8, -10],
    legL: [-1, 0],
    legR: [1, 0],
    torsoLean: 0,
    headTilt: 0,
    lift: 0,
  });

  // ───────────────────────── utilitaires mathématiques purs
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const r1 = (v) => Math.round(v * 10) / 10;
  const r2 = (v) => Math.round(v * 100) / 100;
  const r3 = (v) => Math.round(v * 1000) / 1000;
  const r4 = (v) => Math.round(v * 10000) / 10000;
  const posMod = (v, m) => ((v % m) + m) % m;
  const prog = (t, a, d) => (d <= 0 ? (t >= a ? 1 : 0) : clamp((t - a) / d, 0, 1));
  const easeOut = (p) => 1 - Math.pow(1 - clamp(p, 0, 1), 3);
  const easeIn = (p) => { const c = clamp(p, 0, 1); return c * c * c; };
  const easeInOut = (p) => { const c = clamp(p, 0, 1); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
  const smooth = (p) => { const c = clamp(p, 0, 1); return c * c * (3 - 2 * c); };
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return x - Math.floor(x); };
  const pair = (a, b) => [r1(a), r1(b)];
  const lerpPair = (a, b, k) => [r1(lerp(a[0], b[0], k)), r1(lerp(a[1], b[1], k))];
  const freezeT = (t, freezeAt) => (freezeAt != null && t > freezeAt ? freezeAt : t);
  const hasArabic = (s) => /[\u0600-\u06FF]/.test(String(s || ""));

  function formatGermanNumber(val, decimals) {
    const neg = val < 0;
    const dec = Math.max(0, decimals | 0);
    const fixed = Math.abs(val).toFixed(dec);
    const parts = fixed.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (neg ? "-" : "") + (dec > 0 ? parts[0] + "," + parts[1] : parts[0]);
  }

  // Profil de vitesse trapézoïdal C¹ (accélération douce 10 %, croisière, décélération douce 22 %)
  // + inverse analytique exact pour trouver les impacts de pas sans dérive numérique.
  const W_ACC = 0.10;
  const W_DEC = 0.22;
  const W_V = 1 / (1 - 0.5 * W_ACC - 0.5 * W_DEC);
  const W_U1 = 0.5 * W_V * W_ACC;
  const W_U2 = 1 - 0.5 * W_V * W_DEC;

  function walkEase(p) {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    if (p < W_ACC) return (0.5 * W_V * p * p) / W_ACC;
    if (p <= 1 - W_DEC) return W_U1 + W_V * (p - W_ACC);
    const q = 1 - p;
    return 1 - (0.5 * W_V * q * q) / W_DEC;
  }

  function invWalkEase(u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    if (u < W_U1) return Math.sqrt((2 * W_ACC * u) / W_V);
    if (u <= W_U2) return W_ACC + (u - W_U1) / W_V;
    return 1 - Math.sqrt((2 * W_DEC * (1 - u)) / W_V);
  }

  function rawWalkPose(ph) {
    const PE = global.Persona;
    if (PE && PE.Pose && typeof PE.Pose.walk === "function") {
      return PE.Pose.walk(ph);
    }
    const th = ph * TAU;
    const s = Math.sin(th);
    const c = Math.cos(th);
    const knee = (cc) => -(7 + 52 * Math.pow(Math.max(0, cc), 1.2));
    return {
      view: "side",
      torsoLean: 4,
      headTilt: -2 + 1.5 * Math.sin(th * 2),
      lift: 0,
      legR: [28 * s + 4, knee(c)],
      legL: [-28 * s + 4, knee(-c)],
      armR: [-26 * s + 2, 16 + 10 * Math.max(0, -s)],
      armL: [26 * s + 2, 16 + 10 * Math.max(0, s)],
    };
  }

  function standBase() {
    const st = global.Persona && global.Persona.Pose && global.Persona.Pose.stand;
    const s = st || STAND_FALLBACK;
    return {
      view: s.view,
      armL: s.armL.slice(),
      armR: s.armR.slice(),
      legL: s.legL.slice(),
      legR: s.legR.slice(),
      torsoLean: s.torsoLean || 0,
      headTilt: s.headTilt || 0,
      lift: s.lift || 0,
    };
  }

  // Enveloppe syllabique multi-fréquences avec micro-pauses naturelles (0..0.92)
  function syllabicTalk(t, seed) {
    const s = (seed || 1) * 1.731;
    const phrase = 0.5 + 0.5 * Math.sin(t * 2.15 + s) * 0.72 + 0.28 * Math.sin(t * 0.93 + s * 2.1);
    const gate = smooth((phrase - 0.24) / 0.28);
    if (gate <= 0.01) return 0;
    const syl =
      0.46 +
      0.32 * Math.sin(t * 16.4 + s * 1.3) +
      0.20 * Math.sin(t * 27.1 + s * 2.7) +
      0.14 * Math.cos(t * 9.8 + s * 0.6);
    const amp = clamp(syl, 0, 1) * gate;
    return amp < 0.08 ? 0 : r2(clamp(amp * 0.92, 0, 0.92));
  }

  // Clamp les angles de bras en vue front / three-quarter pour interdire tout croisement en X
  function clampFrontArm(shoulder, elbowRel, isRight) {
    if (isRight) {
      const a1 = clamp(shoulder, 6, 48);
      const total = clamp(a1 + elbowRel, -10, 138);
      return pair(a1, total - a1);
    }
    const a1 = clamp(shoulder, -48, -6);
    const total = clamp(a1 + elbowRel, -138, 10);
    return pair(a1, total - a1);
  }

  // ───────────────────────── utilitaires SVG DOM + rough.svg
  const isNode = (x) => !!(x && typeof x.appendChild === "function" && typeof x.setAttribute === "function");

  function unwrapTarget(args) {
    if (isNode(args[0])) return { g: args[0], off: 1 };
    if (isNode(args[1])) return { g: args[1], off: 2 };
    return { g: null, off: 0 };
  }

  function el(tag, attrs, parent) {
    const n = global.document.createElementNS(NS, tag);
    if (attrs) {
      for (const k in attrs) {
        if (attrs[k] != null) n.setAttribute(k, String(attrs[k]));
      }
    }
    if (parent) parent.appendChild(n);
    return n;
  }

  function ln(g, d, sw, stroke, extra) {
    return el("path", Object.assign({
      d,
      fill: "none",
      stroke: stroke || INK,
      "stroke-width": sw != null ? sw : 2.2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }, extra), g);
  }

  function rrectPath(x, y, w, h, r) {
    const U = global.SketchCast && global.SketchCast.util;
    if (U && typeof U.rrect === "function") return U.rrect(x, y, w, h, r);
    const rr = Math.min(r || 0, w / 2, h / 2);
    const x1 = x + w, y1 = y + h;
    return `M${r1(x + rr)} ${r1(y)} L${r1(x1 - rr)} ${r1(y)} Q${r1(x1)} ${r1(y)} ${r1(x1)} ${r1(y + rr)} L${r1(x1)} ${r1(y1 - rr)} Q${r1(x1)} ${r1(y1)} ${r1(x1 - rr)} ${r1(y1)} L${r1(x + rr)} ${r1(y1)} Q${r1(x)} ${r1(y1)} ${r1(x)} ${r1(y1 - rr)} L${r1(x)} ${r1(y + rr)} Q${r1(x)} ${r1(y)} ${r1(x + rr)} ${r1(y)} Z`;
  }

  function circPath(cx, cy, r) {
    return `M${r1(cx - r)} ${r1(cy)} A${r1(r)} ${r1(r)} 0 1 1 ${r1(cx + r)} ${r1(cy)} A${r1(r)} ${r1(r)} 0 1 1 ${r1(cx - r)} ${r1(cy)} Z`;
  }

  function roughShape(g, key, d, mat, opts, seed) {
    const SC = global.SketchCast;
    const U = SC && SC.util;
    const o = opts || {};
    if (U && typeof U.ctx === "function" && typeof U.shape === "function" && global.rough) {
      const C = U.ctx(g, seed || 1, false, o.lw || 1);
      return U.shape(C, key, d, mat || { base: WHITE }, o);
    }
    return el("path", {
      d,
      fill: (mat && mat.base) || "none",
      stroke: o.noStroke ? "none" : (o.stroke || INK),
      "stroke-width": o.sw != null ? o.sw : 2.6,
      "stroke-linejoin": "round",
    }, g);
  }

  function svgText(g, str, x, y, size, o) {
    o = o || {};
    const s = String(str == null ? "" : str);
    const ar = o.ar != null ? o.ar : hasArabic(s);
    const attrs = {
      x: r1(x),
      y: r1(y),
      "font-family": o.font || (o.mono ? MONO_FONT : ar ? AR_FONT : DE_FONT),
      "font-weight": o.weight != null ? o.weight : 700,
      "font-size": r1(size || 24),
      fill: o.fill || INK,
      "text-anchor": o.anchor || "middle",
    };
    if (o.ls != null) attrs["letter-spacing"] = o.ls;
    if (o.rtl != null ? o.rtl : ar) attrs.direction = "rtl";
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

  // ═══════════════════════════════════════════════════════════════════════════
  // A. CHORÉGRAPHIES PERSONA
  // ═══════════════════════════════════════════════════════════════════════════

  function applyArmCarry(pose, armCarry) {
    if (!armCarry) return pose;
    if (typeof armCarry === "object") {
      if (armCarry.armL) pose.armL = armCarry.armL.slice();
      if (armCarry.armR) pose.armR = armCarry.armR.slice();
      if (armCarry.armLBack != null) pose.armLBack = armCarry.armLBack;
      if (armCarry.armRBack != null) pose.armRBack = armCarry.armRBack;
      return pose;
    }
    if (armCarry === "bag" || armCarry === "suitcase") {
      pose.armR = [5, 7];
      pose.armL = [r1(pose.armL[0] * 0.65), r1(pose.armL[1])];
    } else if (armCarry === "tray") {
      pose.armL = [22, 62];
      pose.armR = [28, 56];
      pose.armLBack = false;
    } else if (armCarry === "folder" || armCarry === "paper" || armCarry === "dossier") {
      pose.armR = [18, 68];
      pose.armL = [r1(pose.armL[0] * 0.55), r1(pose.armL[1])];
    } else if (armCarry === "phone") {
      pose.armR = [54, 140];
      pose.armL = [r1(pose.armL[0] * 0.6), r1(pose.armL[1])];
    }
    return pose;
  }

  /**
   * Synchronise Persona.Pose.walk avec la distance parcourue (aucun glissement de pied).
   * Retourne { x, dy, phase, moving, pose, stepEvents, xAt }.
   */
  function walkState(t, opts) {
    const o = opts || {};
    const x0 = o.x0 != null ? o.x0 : 0;
    const x1 = o.x1 != null ? o.x1 : x0;
    const t0 = o.t0 != null ? o.t0 : 0;
    const dur = Math.max(0, o.dur != null ? o.dur : 1);
    const scale = Math.max(0.1, o.scale != null ? o.scale : 1);
    const dir = o.facing != null ? (o.facing === -1 ? -1 : 1) : (x1 >= x0 ? 1 : -1);
    const expr = o.expr || "neutral";
    const armCarry = o.armCarry || null;
    const headBob = o.headBob !== false;
    const standView = o.standView || "front";
    const talk = o.talk != null ? o.talk : 0;

    const totalDist = Math.abs(x1 - x0);
    const stridePx = STRIDE_LOCAL * scale;
    const totalCycles = totalDist / stridePx;

    const xAt = (tt) => {
      if (dur <= 0 || totalDist < 0.01) return tt >= t0 ? x1 : x0;
      return lerp(x0, x1, walkEase(prog(tt, t0, dur)));
    };

    const stepEvents = [];
    if (dur > 0 && totalCycles > 0.25) {
      for (let ph = 0.25; ph < totalCycles - 0.04; ph += 0.5) {
        const u = ph / totalCycles;
        stepEvents.push(r3(t0 + invWalkEase(u) * dur));
      }
    }

    const p = prog(t, t0, dur);
    if (dur <= 0 || totalDist < 0.5 || p <= 0) {
      const pose = Object.assign(standBase(), { view: standView, facing: dir, expr, talk });
      return { x: r1(x0), dy: 0, phase: 0, moving: false, pose, stepEvents, xAt };
    }
    if (p >= 1) {
      const pose = Object.assign(standBase(), {
        view: standView,
        facing: o.endFacing != null ? (o.endFacing === -1 ? -1 : 1) : dir,
        expr: o.endExpr != null ? o.endExpr : expr,
        talk,
      });
      return { x: r1(x1), dy: 0, phase: r3(totalCycles), moving: false, pose, stepEvents, xAt };
    }

    const u = walkEase(p);
    const x = lerp(x0, x1, u);
    const phase = (totalDist * u) / stridePx;
    const phWrapped = posMod(phase, 1);
    const wk = rawWalkPose(phWrapped);

    // Transition douce départ (8 %) et arrivée (14 %) vers une posture neutre de profil
    const envIn = smooth(p / 0.08);
    const envOut = smooth((1 - p) / 0.14);
    const blend = Math.min(envIn, envOut);
    const sideRest = {
      armL: [-5, 14],
      armR: [5, 14],
      legL: [-2, 0],
      legR: [2, -2],
      torsoLean: 1,
      headTilt: 0,
    };

    const pose = {
      view: "side",
      facing: dir,
      expr,
      talk,
      lift: 0,
      torsoLean: r1(lerp(sideRest.torsoLean, wk.torsoLean || 0, blend)),
      headTilt: r1(lerp(sideRest.headTilt, headBob ? (wk.headTilt || 0) : 0, blend)),
      legL: lerpPair(sideRest.legL, wk.legL, blend),
      legR: lerpPair(sideRest.legR, wk.legR, blend),
      armL: lerpPair(sideRest.armL, wk.armL, blend),
      armR: lerpPair(sideRest.armR, wk.armR, blend),
    };
    applyArmCarry(pose, armCarry);

    // Persona.rig() élève déjà la hanche au passage ; léger rebond additionnel ancré au sol
    const dy = headBob ? r1(-3.4 * scale * Math.pow(Math.cos(phase * TAU), 2) * blend) : 0;
    return { x: r1(x), dy, phase: r3(phase), moving: true, pose, stepEvents, xAt };
  }

  /**
   * Attache des nuages de poussière à l'encre sur la scène Stage à chaque timestamp de stepEvents (dissipés en 0.38 s).
   */
  function attachStepDust(c, stepEvents, xFn, yGround, scale, opts) {
    if (!c || typeof c.node !== "function" || !Array.isArray(stepEvents)) return null;
    const sc = scale != null ? scale : 1;
    const o = opts || {};
    const dur = o.dur != null ? o.dur : 0.38;
    const seed = o.seed != null ? o.seed : 91;
    const parent = o.parent ? (o.parent.g || o.parent) : c.cam;
    const getX = typeof xFn === "function" ? xFn : () => (Number(xFn) || 0);

    const root = el("g", { class: "ak10-step-dust" });
    const items = stepEvents.map((ev, idx) => {
      const ts = typeof ev === "number" ? ev : (ev && ev.t != null ? ev.t : 0);
      const sx = getX(ts);
      const dir = o.dir || (typeof xFn === "function" ? (getX(ts + 0.04) >= getX(ts - 0.04) ? 1 : -1) : 1);
      // Légère avance vers le talon d'impact (foot front ≈ +44 local, poussière projetée vers l'arrière)
      const baseX = sx + dir * 24 * sc;
      const g = el("g", { display: "none" }, root);
      const puffs = [];
      for (let i = 0; i < 3; i++) {
        const puff = el("circle", {
          r: r1((5 + i * 2.1) * sc),
          fill: i === 1 ? PAPER : GREY_LIGHT,
          stroke: INK,
          "stroke-width": r1(1.6 * Math.max(0.7, sc)),
        }, g);
        const h1 = hash(seed + idx * 17 + i * 5);
        const h2 = hash(seed + idx * 23 + i * 11);
        puffs.push({ el: puff, vx: -dir * (14 + i * 11 + h1 * 10) * sc, vy: -(6 + h2 * 13) * sc, r0: (3.2 + i * 1.4) * sc, r1: (7.5 + i * 2.8) * sc });
      }
      const tick = ln(g, `M0 0 L${r1(-dir * 12 * sc)} ${r1(-3 * sc)}`, r1(1.7 * Math.max(0.7, sc)), GREY);
      return { ts, baseX, dir, g, puffs, tick };
    });

    const node = c.node(root, parent);
    c.tick((t) => {
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const p = (t - it.ts) / dur;
        if (p <= 0 || p >= 1) {
          it.g.setAttribute("display", "none");
          continue;
        }
        const e = easeOut(p);
        const op = p < 0.16 ? p / 0.16 : 1 - (p - 0.16) / 0.84;
        it.g.removeAttribute("display");
        it.g.setAttribute("opacity", r3(clamp(op * 0.82, 0, 1)));
        for (let j = 0; j < it.puffs.length; j++) {
          const pf = it.puffs[j];
          pf.el.setAttribute("cx", r1(it.baseX + pf.vx * e));
          pf.el.setAttribute("cy", r1(yGround - 2 * sc + pf.vy * e));
          pf.el.setAttribute("r", r1(lerp(pf.r0, pf.r1, e)));
        }
        it.tick.setAttribute("transform", `translate(${r1(it.baseX - it.dir * (10 + 18 * e) * sc)} ${r1(yGround - (4 + 6 * e) * sc)})`);
      }
    });
    return node;
  }

  /**
   * Gestuelle organique continue de parole : talk syllabique, headTilt léger, coudes asymétriques sans croiser le torse.
   */
  function talkGesture(t, opts) {
    const o = opts || {};
    const t0 = o.t0 != null ? o.t0 : 0;
    const t1 = o.t1 != null ? o.t1 : 999;
    const seed = o.seed != null ? o.seed : 1;
    const energy = clamp(o.energy != null ? o.energy : 1, 0, 1.8);
    const baseL = o.baseL || [-10, 14];
    const baseR = o.baseR || [10, -14];
    const facing = o.facing === -1 ? -1 : 1;
    const isSide = o.view === "side";

    if (t <= t0 || t >= t1) {
      return {
        armL: pair(baseL[0], baseL[1]),
        armR: pair(baseR[0], baseR[1]),
        headTilt: 0,
        torsoLean: 0,
        talk: 0,
        facing,
      };
    }

    const env = Math.min(smooth((t - t0) / 0.12), smooth((t1 - t) / 0.14));
    const u = t - t0;
    const s = seed * 2.137;
    const wR = 0.5 + 0.5 * Math.sin(u * 2.9 + s) * 0.7 + 0.3 * Math.sin(u * 4.7 + s * 1.6);
    const wL = 0.5 + 0.5 * Math.sin(u * 2.15 + s + 1.9) * 0.65 + 0.35 * Math.cos(u * 3.8 + s * 0.7);
    const pulse = Math.sin(u * 5.4 + s * 0.9);
    const amp = energy * env;

    let armL, armR;
    if (isSide) {
      const rSh = clamp(baseR[0] + (16 * wR + 6 * pulse) * amp, -12, 58);
      const rEl = clamp(baseR[1] + (36 * wR + 12 * Math.cos(u * 4.9 + s)) * amp, 10, 96);
      const lSh = clamp(baseL[0] + (10 * wL - 4 * pulse) * amp, -14, 48);
      const lEl = clamp(baseL[1] + (24 * wL + 8 * Math.sin(u * 3.7 + s)) * amp, 8, 86);
      armL = pair(lSh, lEl);
      armR = pair(rSh, rEl);
    } else {
      // Bras droit (dominant) s'ouvre vers +x ; bras gauche répond en asymétrie vers -x (zéro croisement en X)
      const rSh = baseR[0] + (15 * wR + 5 * pulse) * amp;
      const rEl = baseR[1] + (50 * wR + 14 * Math.sin(u * 5.1 + s + 0.5)) * amp;
      const lSh = baseL[0] - (10 * wL + 3.5 * Math.cos(u * 3.6 + s)) * amp;
      const lEl = baseL[1] - (36 * wL + 10 * Math.cos(u * 4.2 + s + 1.1)) * amp;
      armL = clampFrontArm(lSh, lEl, false);
      armR = clampFrontArm(rSh, rEl, true);
    }

    const headTilt = r1((3.6 * Math.sin(u * 2.4 + s * 0.8) + 1.4 * Math.sin(u * 5.2 + s)) * amp);
    const torsoLean = r1((1.5 * Math.sin(u * 1.7 + s * 0.4) + 0.6 * wR) * amp);
    const talk = o.mute ? 0 : r2(syllabicTalk(u, seed) * env);

    return { armL, armR, headTilt, torsoLean, talk, facing };
  }

  /**
   * Pose d'écriture/signature : buste légèrement penché + oscillation fine de l'avant-bras synchronisée à p.
   */
  function poseSign(t, opts) {
    const o = opts || {};
    const t0 = o.t0 != null ? o.t0 : 0;
    const dur = Math.max(0.1, o.dur != null ? o.dur : 1.5);
    const facing = o.facing === -1 ? -1 : 1;
    const view = o.view || "side";
    const isSide = view === "side";

    const p = prog(t, t0, dur);
    const enter = smooth(prog(t, t0 - 0.16, 0.22));
    const exit = o.hold ? 1 : 1 - smooth(prog(t, t0 + dur + 0.08, 0.26));
    const k = enter * exit;
    const active = p > 0 && p < 1 ? Math.sin(Math.min(1, p * 8) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - p) * 8) * Math.PI * 0.5) : 0;
    const u = t - t0;

    const strokeX = (p - 0.5) * 14 + Math.sin(u * 19.5) * 4.2 * active;
    const strokeY = Math.cos(u * 29.0) * 6.5 * active + Math.sin(u * 11.2) * 3.5 * active;

    const rest = standBase();
    const tgtL = isSide ? [30, 50] : [-12, 16];
    const tgtR = isSide ? [40 + strokeX * 0.65, 48 + strokeY] : [20 + strokeX * 0.5, 48 + strokeY];

    return {
      view,
      facing,
      expr: k > 0.35 ? "focused" : "neutral",
      torsoLean: r1(lerp(0, isSide ? 10 : 7, k)),
      headTilt: r1(lerp(0, isSide ? 13 : 10, k) + Math.sin(u * 6.5) * 1.1 * active),
      look2: [r2(lerp(0, 0.55, k)), r2(lerp(0, 0.72, k))],
      armL: lerpPair(rest.armL, tgtL, k),
      armR: lerpPair(rest.armR, tgtR, k),
      armLBack: isSide ? true : undefined,
      talk: 0,
    };
  }

  /**
   * Main levée proprement à hauteur de l'oreille pour tenir le téléphone + léger hochement / parole optionnelle.
   */
  function posePhone(t, opts) {
    const o = opts || {};
    const t0 = o.t0 != null ? o.t0 : 0;
    const side = o.side === "L" ? "L" : "R";
    const talkOn = o.talkOn !== false;
    const seed = o.seed != null ? o.seed : 1;
    const view = o.view || "three-quarter";
    const isSide = view === "side";

    const k = easeOut(prog(t, t0, 0.24));
    const u = Math.max(0, t - t0);
    const s = seed * 1.91;
    const nod = (Math.sin(u * 2.6 + s) * 2.4 + Math.sin(u * 4.8 + s * 0.7) * 0.9) * k;
    const rest = standBase();

    let armL, armR, tiltTarget;
    if (isSide) {
      const idleL = [-6 + Math.sin(u * 1.9 + s) * (talkOn ? 7 : 2), 16 + (talkOn ? 14 * (0.5 + 0.5 * Math.sin(u * 2.8 + s)) : 0)];
      const holdR = [54 + Math.sin(u * 2.1 + s) * 2, 138 + Math.cos(u * 2.6 + s) * 2.5];
      armL = lerpPair(rest.armL, idleL, k);
      armR = lerpPair(rest.armR, holdR, k);
      tiltTarget = 4;
    } else if (side === "R") {
      const idleL = clampFrontArm(-10 - (talkOn ? 8 * (0.5 + 0.5 * Math.sin(u * 2.5 + s)) : 1), 14 - (talkOn ? 24 * (0.5 + 0.5 * Math.sin(u * 3.4 + s)) : 2), false);
      const holdR = [62 + Math.sin(u * 2.1 + s) * 1.8, 136 + Math.cos(u * 2.7 + s) * 2.2];
      armL = lerpPair(rest.armL, idleL, k);
      armR = lerpPair(rest.armR, holdR, k);
      tiltTarget = 5.5;
    } else {
      const holdL = [-62 - Math.sin(u * 2.1 + s) * 1.8, -136 - Math.cos(u * 2.7 + s) * 2.2];
      const idleR = clampFrontArm(10 + (talkOn ? 8 * (0.5 + 0.5 * Math.sin(u * 2.5 + s)) : 1), -14 + (talkOn ? 24 * (0.5 + 0.5 * Math.sin(u * 3.4 + s)) : 2), true);
      armL = lerpPair(rest.armL, holdL, k);
      armR = lerpPair(rest.armR, idleR, k);
      tiltTarget = -5.5;
    }

    return {
      view,
      torsoLean: r1((side === "L" && !isSide ? -1.2 : 1.2) * k),
      headTilt: r1(tiltTarget * k + nod),
      armL,
      armR,
      talk: talkOn && k > 0.65 ? syllabicTalk(u, seed) : 0,
    };
  }

  /**
   * Bras avancés à hauteur de poitrine portant un plateau / tasse de thé avec balancement souple.
   */
  function poseServe(t, opts) {
    const o = opts || {};
    const t0 = o.t0 != null ? o.t0 : 0;
    const sway = o.sway != null ? o.sway : 1;
    const view = o.view || "side";
    const isSide = view === "side";
    const facing = o.facing === -1 ? -1 : 1;

    const k = easeOut(prog(t, t0, 0.28));
    const u = Math.max(0, t - t0);
    const wave = Math.sin(u * 2.3) * sway * k;
    const wave2 = Math.cos(u * 2.3) * sway * k;
    const rest = standBase();

    const tgtL = isSide ? [22 + wave * 2.4, 65 - wave * 2.2] : [-15 - wave * 1.8, -46 + wave * 2.0];
    const tgtR = isSide ? [28 + wave * 2.4, 59 - wave * 2.2] : [15 + wave * 1.8, 46 - wave * 2.0];

    return {
      view,
      facing,
      torsoLean: r1((isSide ? 3 : 1.5) * k + wave * 0.8),
      headTilt: r1((-1.2) * k + wave2 * 1.4),
      lift: r1(Math.max(0, wave2) * 1.6),
      armL: lerpPair(rest.armL, tgtL, k),
      armR: lerpPair(rest.armR, tgtR, k),
      armLBack: isSide ? false : undefined,
    };
  }

  /**
   * Anticipation courte + geste naturel de bras qui désigne une cible + retour souple (zéro croisement en X).
   */
  function posePoint(t, opts) {
    const o = opts || {};
    const t0 = o.t0 != null ? o.t0 : 0;
    const dir = o.dir === -1 ? -1 : 1;
    const dur = Math.max(0.35, o.dur != null ? o.dur : 1.2);
    const intensity = clamp(o.intensity != null ? o.intensity : 1, 0.25, 1.35);
    const view = o.view || "three-quarter";
    const isSide = view === "side";
    const rest = standBase();

    const u = t - t0;
    if (u <= 0 || u >= dur) {
      const out = { armL: rest.armL, armR: rest.armR, torsoLean: 0, headTilt: 0, look2: [0, 0] };
      if (o.facing != null) out.facing = o.facing === -1 ? -1 : 1;
      return out;
    }

    const tAnt = Math.min(0.10, dur * 0.14);
    const tExt = Math.min(0.18, dur * 0.22);
    const tRet = Math.min(0.32, dur * 0.28);
    const holdEnd = Math.max(tAnt + tExt, dur - tRet);

    let ext = 0;
    if (u < tAnt) {
      ext = -0.18 * Math.sin((u / tAnt) * Math.PI);
    } else if (u < tAnt + tExt) {
      const q = easeOut((u - tAnt) / tExt);
      ext = q + 0.08 * Math.sin(q * Math.PI);
    } else if (u < holdEnd) {
      ext = 1 + 0.05 * Math.sin((u - tAnt - tExt) * 6.8);
    } else {
      ext = 1 - easeInOut((u - holdEnd) / Math.max(0.05, dur - holdEnd));
    }

    const useRight = isSide || dir === 1;
    const sgn = useRight ? 1 : -1;
    const targetSh = sgn * (10 + 70 * ext * intensity);
    const targetEl = sgn * (-8 + 26 * clamp(ext, -0.2, 1.15) * intensity);
    const otherSh = -sgn * (8 + 5 * Math.max(0, ext));
    const otherEl = sgn * (10 + 4 * Math.max(0, ext));

    const out = {
      view,
      torsoLean: r1(sgn * 3.2 * Math.max(0, ext) * intensity),
      headTilt: r1(-sgn * 1.8 * Math.max(0, ext)),
      look2: [r2(clamp(sgn * 0.88 * Math.max(0, ext), -1, 1)), r2(-0.08 * Math.max(0, ext))],
      armR: useRight ? pair(targetSh, targetEl) : pair(otherSh, otherEl),
      armL: useRight ? pair(otherSh, otherEl) : pair(targetSh, targetEl),
    };
    if (o.facing != null) out.facing = o.facing === -1 ? -1 : 1;
    return out;
  }

  /**
   * Réaction de choc : anticipation 0.06 s + rebond élastique.
   * compact=true replie coudes/poings près des épaules (|x| <= 82 unités locales, hors colonne IG X > 915).
   */
  function poseShock(t, opts) {
    const o = opts || {};
    const tHit = o.tHit != null ? o.tHit : 0;
    const hold = o.hold !== false;
    const compact = o.compact !== false;
    const view = o.view || "three-quarter";
    const rest = standBase();
    const u = t - tHit;

    // Anticipation brève (0.06 s avant l'impact)
    if (u < -0.06) {
      return { view, expr: o.beforeExpr || "neutral", torsoLean: 0, headTilt: 0, lift: 0, sweat: false, armL: rest.armL, armR: rest.armR };
    }
    if (u < 0) {
      const a = Math.sin(((u + 0.06) / 0.06) * Math.PI * 0.5);
      return {
        view,
        expr: o.beforeExpr || "worried",
        torsoLean: r1(2.2 * a),
        headTilt: r1(2.5 * a),
        lift: 0,
        sweat: false,
        armL: lerpPair(rest.armL, [-10, 18], a),
        armR: lerpPair(rest.armR, [10, -18], a),
      };
    }

    const attack = easeOut(clamp(u / 0.09, 0, 1));
    const decay = hold ? 1 : 1 - smooth(prog(t, tHit + (o.holdDur || 0.85), 0.35));
    const bounce = Math.exp(-9.5 * u) * Math.sin(u * 27);
    const k = clamp(attack * decay, 0, 1);

    const shMag = compact ? 10 : 31;
    const elMag = compact ? 158 : 122;
    const sh = shMag + bounce * (compact ? 1.8 : 6);
    const elA = elMag + bounce * (compact ? 4.5 : 11);
    const foldArc = compact ? Math.sin(k * Math.PI) : 0;

    return {
      view,
      expr: k > 0.25 ? "shock" : (o.beforeExpr || "worried"),
      sweat: k > 0.35,
      torsoLean: r1((-1.6 - bounce * 1.5) * k),
      headTilt: r1((-5.5 - bounce * 3.5) * k),
      lift: r1(Math.max(0, Math.exp(-11 * u) * Math.sin(Math.min(u, 0.26) / 0.26 * Math.PI) * 11)),
      armL: lerpPair(rest.armL, [-sh, -elA], k),
      armR: lerpPair(rest.armR, [sh, elA], k),
      armLen: compact ? [r2(1 - 0.16 * k - 0.16 * foldArc), r2(1 - 0.12 * k - 0.56 * foldArc)] : [1, 1],
      talk: 0,
    };
  }

  /**
   * Pleurs sobres : tremblement d'épaules, tête baissée, larmes progressives 0 -> 0.9,
   * blush: false (zéro teinte rosée/rouge), mains sous les joues/menton SANS masquer les yeux.
   */
  function poseCry(t, opts) {
    const o = opts || {};
    const tStart = o.tStart != null ? o.tStart : 0;
    const compact = o.compact !== false;
    const view = o.view || "front";
    const rest = standBase();
    const u = t - tStart;

    if (u <= 0) {
      return { view, expr: "sad", tears: 0, blush: false, torsoLean: 0, headTilt: 2, armL: rest.armL, armR: rest.armR, armLen: [1, 1], talk: 0 };
    }

    const k = easeOut(clamp(u / 0.45, 0, 1));
    const sobEnv = 0.55 + 0.45 * Math.sin(u * 3.4);
    const shiver = Math.sin(u * 26.5) * 1.9 * sobEnv * k;
    const heave = Math.sin(u * 6.8) * 1.8 * k;
    const tearsBase = 0.9 * easeOut(clamp(u / 1.55, 0, 1));
    const tears = r2(clamp(tearsBase + (u > 1.55 ? 0.05 * Math.sin(u * 4.2) : 0), 0, 0.95));

    const shMag = compact ? 18 : 26;
    const elMag = compact ? 156 : 144;
    // Raccourci doux des bras pour placer les mains à y ≈ -308 (50 u sous eyeY ≈ -358, zéro masque sur les yeux)
    const foldArc = compact ? Math.sin(k * Math.PI) : 0;
    const armLen = [
      r2(lerp(1, compact ? 0.58 : 0.68, k) * (1 - 0.20 * foldArc)),
      r2(lerp(1, compact ? 0.76 : 0.82, k) * (1 - 0.58 * foldArc)),
    ];

    return {
      view,
      expr: u > 0.28 ? "cry" : "sad",
      blush: false,
      tears,
      torsoLean: r1(2.2 * k + heave * 0.45),
      headTilt: r1(8.5 * k + heave * 0.9),
      look2: [0, r2(0.65 * k)],
      armL: lerpPair(rest.armL, [-shMag - shiver * 0.7, -elMag + shiver * 1.4], k),
      armR: lerpPair(rest.armR, [shMag + shiver * 0.7, elMag - shiver * 1.4], k),
      armLen,
      talk: 0,
    };
  }

  /**
   * Hochement d'acquiescement → { headTilt, dy }.
   */
  function poseNod(t, opts) {
    const o = opts || {};
    const tStart = o.tStart != null ? o.tStart : 0;
    const count = Math.max(1, o.count != null ? o.count : 2);
    const period = Math.max(0.12, o.period != null ? o.period : 0.38);
    const amp = o.amp != null ? o.amp : 8;
    const total = count * period;
    const u = t - tStart;
    if (u <= 0 || u >= total) return { headTilt: 0, dy: 0 };

    const cyc = u / period;
    const frac = cyc - Math.floor(cyc);
    const taper = 1 - 0.18 * (Math.floor(cyc) / count);
    const tilt = amp * taper * Math.pow(Math.sin(Math.PI * frac), 1.5);
    return { headTilt: r1(tilt), dy: r1(tilt * 0.36) };
  }

  /**
   * Hochement de refus → { headTilt, lookX, look2: [lookX, 0], dx }.
   */
  function poseShakeHead(t, opts) {
    const o = opts || {};
    const tStart = o.tStart != null ? o.tStart : 0;
    const count = Math.max(1, o.count != null ? o.count : 2);
    const period = Math.max(0.12, o.period != null ? o.period : 0.34);
    const amp = o.amp != null ? o.amp : 7;
    const total = count * period;
    const u = t - tStart;
    if (u <= 0 || u >= total) return { headTilt: 0, lookX: 0, look2: [0, 0], dx: 0 };

    const p = u / total;
    const env = Math.sin(Math.PI * p);
    const wave = Math.sin((u / period) * TAU) * env;
    const lookX = r2(clamp(wave * 0.85, -0.85, 0.85));
    return { headTilt: r1(wave * amp), lookX, look2: [lookX, 0], dx: r1(wave * (amp * 0.45)) };
  }

  /**
   * Coup de marteau de juge : anticipation (tImpact - 0.34 → -0.06), abat sec à tImpact, léger rebond amorti.
   */
  function poseGavelArm(t, opts) {
    const o = opts || {};
    const tImpact = o.tImpact != null ? o.tImpact : 0;
    const facing = o.facing === -1 ? -1 : 1;
    const view = o.view || "front";
    const isSide = view === "side";
    const u = t - tImpact;

    const restArm = isSide ? [28, 56] : [26, 48];
    const upArm = isSide ? [126, 44] : [134, 34];
    const hitArm = isSide ? [62, 18] : [52, 16];
    const idleL = isSide ? [-8, 14] : [-8, 10];

    let armR, lean, tilt, gavelDeg;
    if (u < -0.34) {
      armR = restArm.slice();
      lean = 0;
      tilt = 0;
      gavelDeg = -18;
    } else if (u < -0.06) {
      const q = easeOut((u + 0.34) / 0.28);
      armR = lerpPair(restArm, upArm, q);
      lean = lerp(0, -4.2, q);
      tilt = lerp(0, -5, q);
      gavelDeg = lerp(-18, -74, q);
    } else if (u < 0) {
      const q = easeIn((u + 0.06) / 0.06);
      armR = lerpPair(upArm, hitArm, q);
      lean = lerp(-4.2, 6, q);
      tilt = lerp(-5, 5, q);
      gavelDeg = lerp(-74, 18, q);
    } else {
      const reb = Math.exp(-10.5 * u) * Math.sin(u * 29);
      const bounceUp = Math.max(0, reb) * 20 + Math.min(0, reb) * 5;
      const settle = smooth(prog(u, 0.38, 0.36));
      const baseSh = lerp(hitArm[0], hitArm[0] - 8, settle);
      const baseEl = lerp(hitArm[1], hitArm[1] + 10, settle);
      armR = pair(baseSh + bounceUp, baseEl + bounceUp * 0.4);
      lean = lerp(6, 2.5, settle) - reb * 1.8;
      tilt = lerp(5, 2, settle) - reb * 2.2;
      gavelDeg = 18 - bounceUp * 1.6;
    }

    return {
      view,
      facing,
      armL: idleL,
      armR,
      torsoLean: r1(lean),
      headTilt: r1(tilt),
      gavelDeg: r1(gavelDeg),
      impacted: u >= 0,
    };
  }

  /**
   * Squash & stretch à conservation exacte de volume (sx * sy === 1).
   */
  function squashPop(t, t0, dur, amp) {
    const d = dur != null ? dur : 0.34;
    const a = amp != null ? amp : 0.14;
    const p = prog(t, t0, d);
    if (p <= 0 || p >= 1 || d <= 0) return { sx: 1, sy: 1 };
    // Normalisé sur le pic premier cycle (p ≈ 0.14 → valeur brute ≈ 0.431)
    const raw = Math.exp(-4.0 * p) * Math.sin(p * Math.PI * 2.5) * (1 - p);
    const k = clamp(1 + a * (raw / 0.431), 0.55, 1.65);
    return { sx: r4(k), sy: r4(1 / k) };
  }

  /**
   * Facteur 1 + boost qui frappe net sur chaque timestamp du tableau cues.
   */
  function beatPulse(t, cues, amp, decay) {
    if (!Array.isArray(cues) || !cues.length) return 1;
    const a = amp != null ? amp : 0.08;
    const dec = Math.max(0.02, decay != null ? decay : 0.28);
    const tau = dec * 0.42;
    const cutoff = dec * 3.6;
    let sum = 0;
    for (let i = 0; i < cues.length; i++) {
      const dt = t - cues[i];
      if (dt >= 0 && dt < cutoff) {
        sum += a * Math.exp(-dt / tau);
      }
    }
    return r4(1 + Math.min(a * 1.45, sum));
  }

  /**
   * Oscillation verticale subtile calée sur le tempo musical (centrée sur 0).
   */
  function microBounce(t, bpm, amp, phase) {
    const b = bpm != null ? bpm : 108;
    const a = amp != null ? amp : 1.8;
    const w = (t * (b / 60) + (phase || 0)) * TAU;
    return r2(a * (0.82 * Math.sin(w) - 0.18 * Math.cos(2 * w)));
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // B. MICRO-DÉTAILS RYTHMIQUES À L'ENCRE (SVG DOM)
  // ═══════════════════════════════════════════════════════════════════════════

  /**
   * 3 volutes de vapeur sinusoïdales douces montant au-dessus de (x, y).
   */
  function drawSteamWisps(g, x, y, t, opts) {
    if (!isNode(g)) return;
    const o = opts || {};
    const tt = freezeT(t, o.freezeAt);
    const count = o.count != null ? o.count : 3;
    const h = o.h != null ? o.h : 58;
    const spread = o.spread != null ? o.spread : 16;
    const amp = o.amp != null ? o.amp : 7;
    const speed = o.speed != null ? o.speed : 1.4;
    const col = o.col || GREY;
    const sw = o.sw != null ? o.sw : 2.3;
    const baseOp = o.opacity != null ? o.opacity : 0.56;

    const grp = el("g", {}, g);
    for (let i = 0; i < count; i++) {
      const cycle = posMod(tt * speed * 0.45 + i / count, 1);
      const ox = x + (i - (count - 1) / 2) * spread;
      const y0 = y - cycle * h * 0.34;
      const len = h * (0.62 + 0.24 * Math.sin(cycle * Math.PI));
      const sway = Math.sin(tt * speed * 2.1 + i * 2.05) * amp;
      const d =
        `M${r1(ox)} ${r1(y0)} ` +
        `C${r1(ox - sway)} ${r1(y0 - len * 0.34)} ${r1(ox + sway)} ${r1(y0 - len * 0.68)} ${r1(ox - sway * 0.45)} ${r1(y0 - len)}`;
      const op = baseOp * Math.sin(cycle * Math.PI);
      if (op > 0.02) ln(grp, d, sw, col, { opacity: r3(op) });
    }
    return grp;
  }

  /**
   * Petits oiseaux en V à ailes battantes traversant horizontalement [x0, x0 + w].
   */
  function drawBirds(g, x0, y0, w, t, count, freezeAt) {
    if (!isNode(g) || w <= 0) return;
    const n = count != null ? count : 3;
    const tt = freezeT(t, freezeAt);
    const grp = el("g", {}, g);
    for (let i = 0; i < n; i++) {
      const h1 = hash(301 + i * 13);
      const h2 = hash(409 + i * 19);
      const speed = 28 + h1 * 18;
      const u = posMod((h2 * w + tt * speed), w);
      const edgeOp = clamp(Math.min(u, w - u) / Math.min(64, w * 0.18), 0, 1);
      if (edgeOp <= 0.02) continue;
      const bx = x0 + u;
      const by = y0 + (i - (n - 1) / 2) * 19 + Math.sin(tt * (1.8 + h1) + i * 2.2) * 6;
      const span = 10 + (1 - h2 * 0.35) * 6;
      const flap = Math.sin(tt * (6.6 + h1 * 2.2) + i * 1.9) * span * 0.56;
      const d = `M${r1(bx - span)} ${r1(by - flap)} Q${r1(bx - span * 0.42)} ${r1(by - flap * 0.72 - 3.5)} ${r1(bx)} ${r1(by)} Q${r1(bx + span * 0.42)} ${r1(by - flap * 0.72 - 3.5)} ${r1(bx + span)} ${r1(by - flap)}`;
      ln(grp, d, r1(2.0 + (1 - h2) * 0.6), INK, { opacity: r3(edgeOp * 0.85) });
    }
    return grp;
  }

  /**
   * Touffes d'herbe / épis ondulant en vague de vent le long de la ligne y sur largeur w.
   */
  function drawSwayingGrass(g, x, y, w, h, t, opts) {
    if (!isNode(g)) return;
    const o = opts || {};
    const green = o.green !== false;
    const count = o.count != null ? o.count : 18;
    const seed = o.seed != null ? o.seed : 1;
    const tt = freezeT(t, o.freezeAt);
    const wind = o.wind != null ? o.wind : 1;
    const sw = o.sw != null ? o.sw : 2.1;

    const grp = el("g", {}, g);
    for (let i = 0; i < count; i++) {
      const h1 = hash(seed * 31 + i * 7);
      const h2 = hash(seed * 47 + i * 13);
      const nx = count > 1 ? i / (count - 1) : 0.5;
      const bx = x + nx * w + (h1 - 0.5) * (w / Math.max(4, count)) * 0.65;
      const bh = h * (0.55 + h2 * 0.52);
      const lean0 = (h1 - 0.5) * bh * 0.36;
      const sway = (Math.sin(tt * 2.4 - nx * 4.4 + h1 * 1.6) * 0.72 + Math.sin(tt * 4.3 - nx * 7.1) * 0.28) * bh * 0.34 * wind;
      const tx = bx + lean0 + sway;
      const ty = y - bh;
      const col = green ? (i % 3 === 0 ? "#3B6649" : GREEN) : (i % 3 === 0 ? INK : GREY);
      ln(grp, `M${r1(bx)} ${r1(y)} Q${r1(bx + (lean0 + sway) * 0.38)} ${r1(y - bh * 0.54)} ${r1(tx)} ${r1(ty)}`, r1(sw * (0.8 + h2 * 0.35)), col);
      // Petit épi discret sur un brin sur quatre
      if (i % 4 === 1) {
        el("ellipse", {
          cx: r1(tx),
          cy: r1(ty - 1.5),
          rx: 2.3,
          ry: 4.6,
          fill: green ? GREEN_SOFT : PAPER,
          stroke: col,
          "stroke-width": 1.3,
          transform: `rotate(${r1((lean0 + sway) * 1.3)} ${r1(tx)} ${r1(ty - 1.5)})`,
        }, grp);
      }
    }
    return grp;
  }

  /**
   * Petites feuilles à l'encre dérivant doucement dans le rectangle (x, y, w, h) et figées à freezeAt.
   */
  function drawFallingLeaves(g, x, y, w, h, t, opts) {
    if (!isNode(g) || h <= 0) return;
    const o = opts || {};
    const count = o.count != null ? o.count : 7;
    const seed = o.seed != null ? o.seed : 1;
    const tt = freezeT(t, o.freezeAt);
    const speed = o.speed != null ? o.speed : 34;

    const grp = el("g", {}, g);
    for (let i = 0; i < count; i++) {
      const h1 = hash(seed * 53 + i * 11);
      const h2 = hash(seed * 71 + i * 17);
      const h3 = hash(seed * 89 + i * 23);
      const vy = speed * (0.72 + h2 * 0.58);
      const v = posMod(h1 * h + tt * vy, h);
      const ky = v / h;
      const op = clamp(Math.sin(ky * Math.PI) * 2.2, 0, 1) * 0.88;
      if (op <= 0.02) continue;
      const lx = x + h3 * w + Math.sin(tt * (1.7 + h1 * 1.1) + i * 2.1) * (20 + h2 * 16);
      const ly = y + v;
      const rot = Math.sin(tt * (2.2 + h3) + i * 1.7) * 42 + h2 * 50;
      const sz = 6.5 + h1 * 4.5;
      const fillCol = o.yellow && i % 3 === 0 ? YEL : (o.green ? GREEN_SOFT : (i % 2 === 0 ? PAPER : GREY_LIGHT));
      const strokeCol = o.green ? GREEN : INK;
      const lg = el("g", { transform: `translate(${r1(lx)} ${r1(ly)}) rotate(${r1(rot)})`, opacity: r3(op) }, grp);
      el("path", {
        d: `M${r1(-sz)} 0 Q0 ${r1(-sz * 0.62)} ${r1(sz)} 0 Q0 ${r1(sz * 0.62)} ${r1(-sz)} 0 Z`,
        fill: fillCol,
        stroke: strokeCol,
        "stroke-width": 1.6,
        "stroke-linejoin": "round",
      }, lg);
      ln(lg, `M${r1(-sz * 0.78)} 0 L${r1(sz * 0.72)} 0`, 1.1, strokeCol);
    }
    return grp;
  }

  /**
   * Horloge murale au trait (accepte (g, x, y, r, t, opts) ou (rc, g, x, y, r, t, opts)).
   */
  function drawClock() {
    const tgt = unwrapTarget(arguments);
    if (!tgt.g) return;
    const x = arguments[tgt.off];
    const y = arguments[tgt.off + 1];
    const r = arguments[tgt.off + 2] || 56;
    const t = arguments[tgt.off + 3] || 0;
    const o = arguments[tgt.off + 4] || {};
    const speed = o.speed != null ? o.speed : 1;
    const startHour = o.startHour != null ? o.startHour : 10;
    const startMin = o.startMin != null ? o.startMin : 10;
    const seed = o.seed != null ? o.seed : 11;
    const frozen = o.freezeAt != null && t >= o.freezeAt;
    const tt = freezeT(t, o.freezeAt);

    const grp = el("g", { transform: `translate(${r1(x)} ${r1(y)})` }, tgt.g);
    el("circle", { cx: 4, cy: 5, r: r1(r + 2), fill: SHADOW }, grp);
    roughShape(grp, "rim", circPath(0, 0, r), { base: GREY_LIGHT, hatch: "#8F8B84", gap: 5.5, fw: 1.2 }, { sw: 2.8, r: 0.75 }, seed);
    roughShape(grp, "face", circPath(0, 0, Math.max(8, r - 8)), { base: WHITE }, { sw: 2.2, r: 0.6 }, seed + 1);

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      const major = i % 3 === 0;
      const r1i = r - 12;
      const r2i = r - (major ? 22 : 17);
      ln(grp, `M${r1(Math.sin(a) * r1i)} ${r1(-Math.cos(a) * r1i)} L${r1(Math.sin(a) * r2i)} ${r1(-Math.cos(a) * r2i)}`, major ? 2.6 : 1.5, INK);
    }

    const totalSec = startHour * 3600 + startMin * 60 + tt * speed;
    const minAng = (totalSec / 3600) * TAU;
    const hourAng = (totalSec / 43200) * TAU;

    // Arc de mouvement jaune discret en mode time-lapse
    if (!frozen && Math.abs(speed) >= 20) {
      const rArc = r * 0.56;
      const a0 = minAng - (speed > 0 ? 1.05 : -1.05);
      const sweep = speed > 0 ? 1 : 0;
      ln(grp, `M${r1(Math.sin(a0) * rArc)} ${r1(-Math.cos(a0) * rArc)} A${r1(rArc)} ${r1(rArc)} 0 0 ${sweep} ${r1(Math.sin(minAng) * rArc)} ${r1(-Math.cos(minAng) * rArc)}`, 5, YEL, { opacity: 0.52 });
    }

    ln(grp, `M0 0 L${r1(Math.sin(hourAng) * (r * 0.46))} ${r1(-Math.cos(hourAng) * (r * 0.46))}`, 4.2, INK);
    ln(grp, `M0 0 L${r1(Math.sin(minAng) * (r * 0.66))} ${r1(-Math.cos(minAng) * (r * 0.66))}`, 2.8, INK);

    if (Math.abs(speed) < 20) {
      // Saut sec tic-tac à chaque seconde (figé net à freezeAt)
      const secStep = Math.floor(totalSec);
      const frac = totalSec - secStep;
      const tickOff = frozen ? 0 : Math.min(1, frac * 11) + Math.exp(-frac * 28) * Math.sin(frac * 55) * 0.08;
      const secAng = ((secStep + (frac < 0.09 ? tickOff : 1)) / 60) * TAU;
      ln(grp, `M${r1(-Math.sin(secAng) * r * 0.16)} ${r1(Math.cos(secAng) * r * 0.16)} L${r1(Math.sin(secAng) * (r * 0.72))} ${r1(-Math.cos(secAng) * (r * 0.72))}`, 1.6, GREY);
    }

    el("circle", { cx: 0, cy: 0, r: 4.4, fill: o.yellowPin === false ? INK : YEL, stroke: INK, "stroke-width": 1.8 }, grp);
    return grp;
  }

  /**
   * Bloc éphéméride à anneaux ancré au centre (x, y) avec bascule de feuille flipProg ∈ [0, 1].
   * Accepte (g, x, y, w, h, opts) ou (rc, g, x, y, w, h, opts).
   */
  function drawCalendarFlip() {
    const tgt = unwrapTarget(arguments);
    if (!tgt.g) return;
    const x = arguments[tgt.off];
    const y = arguments[tgt.off + 1];
    const w = arguments[tgt.off + 2] || 132;
    const h = arguments[tgt.off + 3] || 140;
    const o = arguments[tgt.off + 4] || {};
    const topText = o.topText != null ? o.topText : "";
    const mainText = o.mainText != null ? o.mainText : "";
    const nextMain = o.nextMainText != null ? o.nextMainText : mainText;
    const fp = clamp(o.flipProg != null ? o.flipProg : 0, 0, 1);
    const yellow = !!o.yellow;
    const seed = o.seed != null ? o.seed : 21;

    const hw = w / 2, hh = h / 2;
    const headH = Math.round(h * 0.30);
    const bodyY = -hh + headH;
    const bodyH = h - headH;
    const grp = el("g", { transform: `translate(${r1(x)} ${r1(y)})` }, tgt.g);

    // Ombre + épaisseur de la liasse
    el("path", { d: rrectPath(-hw, -hh, w, h, 12), fill: SHADOW, transform: "translate(6 7)" }, grp);
    ln(grp, `M${r1(-hw + 8)} ${r1(hh + 3.5)} L${r1(hw - 8)} ${r1(hh + 3.5)}`, 1.8, GREY);
    roughShape(grp, "cal", rrectPath(-hw, -hh, w, h, 12), { base: WHITE }, { sw: 2.8, r: 0.65 }, seed);

    // Feuille de dessous (révélée durant le flip)
    const numSize = Math.round(bodyH * (String(mainText).length > 3 ? 0.38 : 0.56));
    svgText(grp, fp > 0.02 ? nextMain : mainText, 0, bodyY + bodyH * 0.67, numSize, { fill: INK });

    // Bandeau supérieur (mois / année)
    el("path", {
      d: `M${r1(-hw + 2)} ${r1(bodyY)} L${r1(-hw + 2)} ${r1(-hh + 11)} Q${r1(-hw + 2)} ${r1(-hh + 2)} ${r1(-hw + 11)} ${r1(-hh + 2)} L${r1(hw - 11)} ${r1(-hh + 2)} Q${r1(hw - 2)} ${r1(-hh + 2)} ${r1(hw - 2)} ${r1(-hh + 11)} L${r1(hw - 2)} ${r1(bodyY)} Z`,
      fill: yellow ? YEL : INK,
    }, grp);
    ln(grp, `M${r1(-hw + 1)} ${r1(bodyY)} L${r1(hw - 1)} ${r1(bodyY)}`, 2.4, INK);
    svgText(grp, topText, 0, -hh + headH * 0.70, Math.round(headH * 0.48), { fill: yellow ? INK : WHITE, ls: 0.6 });

    // Feuille qui se décolle et bascule vers le haut autour de y = bodyY
    if (fp > 0.01 && fp < 0.99) {
      const shH = bodyH * (1 - fp) * 0.45;
      el("rect", { x: r1(-hw + 3), y: r1(bodyY + 1), width: r1(w - 6), height: r1(shH), fill: INK, opacity: r3(0.14 * Math.sin(fp * Math.PI)) }, grp);
      const sy = Math.cos(easeInOut(fp) * Math.PI);
      const skew = Math.sin(fp * Math.PI) * 6;
      const flap = el("g", { transform: `translate(0 ${r1(bodyY)}) skewX(${r1(-skew)}) scale(1 ${r3(sy)})` }, grp);
      el("path", {
        d: rrectPath(-hw + 1, 0, w - 2, bodyH - 1, 8),
        fill: sy >= 0 ? PAPER : PALETTE.PAPER_SHADE,
        stroke: INK,
        "stroke-width": 2.3,
      }, flap);
      if (sy > 0.14) {
        svgText(flap, mainText, 0, bodyH * 0.67, numSize, { fill: INK });
      } else if (sy < -0.14) {
        ln(flap, `M${r1(-hw + 18)} ${r1(bodyH * 0.42)} L${r1(hw - 18)} ${r1(bodyH * 0.42)}`, 1.6, GREY_LIGHT);
      }
    }

    // Deux anneaux métalliques en tête
    [-w * 0.27, w * 0.27].forEach((rx) => {
      el("circle", { cx: r1(rx), cy: r1(-hh + 8), r: 4.2, fill: WHITE, stroke: INK, "stroke-width": 1.8 }, grp);
      el("path", {
        d: `M${r1(rx)} ${r1(-hh + 6)} L${r1(rx)} ${r1(-hh - 10)}`,
        stroke: GREY,
        "stroke-width": 5.2,
        "stroke-linecap": "round",
      }, grp);
      ln(grp, `M${r1(rx)} ${r1(-hh + 6)} L${r1(rx)} ${r1(-hh - 10)}`, 2.1, INK);
    });
    return grp;
  }

  // Segments de Bézier cubiques normalisés [0..1] × [0..1] pour un paraphe cursif crédible
  const SIG_SEGS = [
    [[0.02, 0.68], [0.07, 0.22], [0.16, 0.08], [0.19, 0.28]],
    [[0.19, 0.28], [0.22, 0.50], [0.10, 0.72], [0.22, 0.66]],
    [[0.22, 0.66], [0.30, 0.61], [0.31, 0.36], [0.36, 0.44]],
    [[0.36, 0.44], [0.40, 0.52], [0.39, 0.68], [0.46, 0.56]],
    [[0.46, 0.56], [0.51, 0.46], [0.53, 0.24], [0.57, 0.34]],
    [[0.57, 0.34], [0.60, 0.44], [0.56, 0.70], [0.64, 0.58]],
    [[0.64, 0.58], [0.70, 0.49], [0.73, 0.40], [0.78, 0.52]],
    [[0.78, 0.52], [0.82, 0.62], [0.89, 0.42], [0.96, 0.46]],
    [[0.96, 0.46], [0.84, 0.72], [0.46, 0.86], [0.16, 0.86]],
    [[0.16, 0.86], [0.38, 0.80], [0.68, 0.76], [0.94, 0.78]],
  ];

  const SIG_PTS = (function buildSigTable() {
    const out = [];
    const perSeg = 10;
    const bz = (p0, p1, p2, p3, t) => {
      const u = 1 - t;
      return [
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
      ];
    };
    for (let s = 0; s < SIG_SEGS.length; s++) {
      const seg = SIG_SEGS[s];
      for (let i = s === 0 ? 0 : 1; i <= perSeg; i++) {
        out.push(bz(seg[0], seg[1], seg[2], seg[3], i / perSeg));
      }
    }
    return out;
  })();

  /**
   * Paraphe cursif tracé progressivement de p = 0 à p = 1 dans (x, y, w, h).
   * Retourne { nx, ny, angle, drawing }.
   */
  function drawLiveSignature(g, x, y, w, h, p, opts) {
    const o = opts || {};
    const cp = clamp(p || 0, 0, 1);
    const ptAt = (idx) => [x + SIG_PTS[idx][0] * w, y + SIG_PTS[idx][1] * h];

    if (cp <= 0.001) {
      const p0 = ptAt(0);
      if (isNode(g) && o.baseline) ln(g, `M${r1(x)} ${r1(y + h * 0.88)} L${r1(x + w)} ${r1(y + h * 0.88)}`, 1.4, GREY_LIGHT);
      return { nx: r1(p0[0]), ny: r1(p0[1]), angle: -36, drawing: false };
    }

    const pos = cp * (SIG_PTS.length - 1);
    const last = Math.floor(pos);
    const frac = pos - last;
    const pA = ptAt(last);
    const pB = ptAt(Math.min(SIG_PTS.length - 1, last + 1));
    const nx = lerp(pA[0], pB[0], frac);
    const ny = lerp(pA[1], pB[1], frac);
    const drawing = cp > 0.005 && cp < 0.995;
    const angle = r1(-36 + Math.sin(cp * 38) * (drawing ? 4.5 : 0));

    if (isNode(g)) {
      const grp = el("g", {}, g);
      if (o.baseline) ln(grp, `M${r1(x)} ${r1(y + h * 0.88)} L${r1(x + w)} ${r1(y + h * 0.88)}`, 1.4, GREY_LIGHT);
      let d = `M${r1(ptAt(0)[0])} ${r1(ptAt(0)[1])}`;
      for (let i = 1; i <= last; i++) {
        const q = ptAt(i);
        d += ` L${r1(q[0])} ${r1(q[1])}`;
      }
      if (frac > 0.001) d += ` L${r1(nx)} ${r1(ny)}`;
      ln(grp, d, o.lw != null ? o.lw : 3.2, o.ink || INK);

      if (drawing && o.sparks !== false) {
        const k = Math.floor(cp * 42);
        for (let i = 0; i < 2; i++) {
          const ang = -0.6 - hash(k * 13 + i * 7) * 2.1;
          const dist = 5 + posMod(cp * 42 + i * 0.45, 1) * 9;
          el("circle", {
            cx: r1(nx + Math.cos(ang) * dist),
            cy: r1(ny + Math.sin(ang) * dist),
            r: r1(1.3 + (1 - i) * 0.5),
            fill: i === 0 ? INK : YEL,
          }, grp);
        }
      }
    }
    return { nx: r1(nx), ny: r1(ny), angle, drawing };
  }

  /**
   * Plume inclinée dont la pointe exacte est calée sur (nx, ny).
   */
  function drawFountainPen(g, nx, ny, angle, active) {
    if (!isNode(g)) return;
    const ang = angle != null ? angle : -36;
    const isAct = active !== false;
    const liftX = isAct ? 0 : 4;
    const liftY = isAct ? 0 : -5;
    const grp = el("g", {
      transform: `translate(${r1(nx + liftX)} ${r1(ny + liftY)}) rotate(${r1(ang)})`,
      opacity: isAct ? 1 : 0.82,
    }, g);
    // Bec de plume pointant exactement sur (0, 0)
    el("path", {
      d: "M0 0 L15 -6 L24 -4.5 L24 4.5 L15 6 Z",
      fill: YEL,
      stroke: INK,
      "stroke-width": 1.8,
      "stroke-linejoin": "round",
    }, grp);
    ln(grp, "M0 0 L14 0", 1.2, INK);
    el("circle", { cx: 14.5, cy: 0, r: 1.5, fill: INK }, grp);
    // Bague + corps encre
    el("rect", { x: 23, y: -5.4, width: 6, height: 10.8, rx: 1.5, fill: GREY_LIGHT, stroke: INK, "stroke-width": 1.6 }, grp);
    el("path", {
      d: "M29 -5.6 L82 -7.2 Q88 -7.2 88 0 Q88 7.2 82 7.2 L29 5.6 Z",
      fill: INK,
      stroke: INK,
      "stroke-width": 1.8,
    }, grp);
    el("rect", { x: 64, y: -6.8, width: 5, height: 13.6, fill: YEL }, grp);
    ln(grp, "M36 -3 L60 -3.6", 1.4, GREY_LIGHT, { opacity: 0.7 });
    if (isAct) {
      el("circle", { cx: 0, cy: 0, r: 2.1, fill: INK }, grp);
    }
    return grp;
  }

  /**
   * Arcs de sonnerie / vibration rythmiques autour de (x, y). side: 1 (droite), -1 (gauche), 0 (deux côtés).
   */
  function drawSoundWaves(g, x, y, t, opts) {
    if (!isNode(g)) return;
    const o = opts || {};
    const side = o.side != null ? o.side : 1;
    const count = o.count != null ? o.count : 3;
    const yellow = o.yellow !== false;
    const r0 = o.r0 != null ? o.r0 : 18;
    const gap = o.gap != null ? o.gap : 13;
    const halfSpan = ((o.span != null ? o.span : 64) * Math.PI) / 360;
    const speed = o.speed != null ? o.speed : 2.1;
    const sw = o.sw != null ? o.sw : 3.4;
    const tt = freezeT(t, o.freezeAt);

    const dirs = side === 0 ? [-1, 1] : [side < 0 ? -1 : 1];
    const grp = el("g", {}, g);
    dirs.forEach((d) => {
      const base = d > 0 ? 0 : Math.PI;
      for (let i = 0; i < count; i++) {
        const phase = posMod(tt * speed * 0.55 + i / count, 1);
        const rr = r0 + phase * gap * count;
        const op = Math.sin(phase * Math.PI);
        if (op <= 0.03) continue;
        const a1 = base - halfSpan;
        const a2 = base + halfSpan;
        const path = `M${r1(x + Math.cos(a1) * rr)} ${r1(y + Math.sin(a1) * rr)} A${r1(rr)} ${r1(rr)} 0 0 1 ${r1(x + Math.cos(a2) * rr)} ${r1(y + Math.sin(a2) * rr)}`;
        if (yellow) ln(grp, path, r1(sw + 1.8 * (1 - phase)), YEL, { opacity: r3(op * 0.92) });
        ln(grp, path, r1((yellow ? sw * 0.48 : sw) * (1.05 - 0.35 * phase)), INK, { opacity: r3(op * 0.88) });
      }
    });
    return grp;
  }

  /**
   * Croissant de lune jaune #F8CE4E + petites étoiles scintillantes.
   */
  function drawNightSkyIcons(g, x, y, t, opts) {
    if (!isNode(g)) return;
    const o = opts || {};
    const tt = freezeT(t, o.freezeAt);
    const sc = o.scale != null ? o.scale : 1;
    const tilt = Math.sin(tt * 1.15) * 3.8;

    const grp = el("g", { transform: `translate(${r1(x)} ${r1(y)}) scale(${r3(sc)})` }, g);
    el("circle", { cx: -2, cy: 0, r: 30, fill: YEL, opacity: r3(0.2 + 0.06 * Math.sin(tt * 2.0)) }, grp);
    const moon = el("g", { transform: `rotate(${r1(-14 + tilt)})` }, grp);
    el("path", {
      d: "M6 -20 A21 21 0 1 0 19 14 A15.5 15.5 0 1 1 6 -20 Z",
      fill: YEL,
      stroke: INK,
      "stroke-width": 2.4,
      "stroke-linejoin": "round",
    }, moon);

    const stars = [[-36, -18, 7.5, 0.2], [32, -22, 6.2, 1.8], [38, 10, 5.2, 3.1], [-28, 22, 4.8, 4.4]];
    stars.forEach(([sx, sy, sr, ph]) => {
      const k = 0.58 + 0.48 * (0.5 + 0.5 * Math.sin(tt * 3.1 + ph));
      const r = sr * k;
      const ri = r * 0.28;
      const d = `M${r1(sx)} ${r1(sy - r)} Q${r1(sx + ri)} ${r1(sy - ri)} ${r1(sx + r)} ${r1(sy)} Q${r1(sx + ri)} ${r1(sy + ri)} ${r1(sx)} ${r1(sy + r)} Q${r1(sx - ri)} ${r1(sy + ri)} ${r1(sx - r)} ${r1(sy)} Q${r1(sx - ri)} ${r1(sy - ri)} ${r1(sx)} ${r1(sy - r)} Z`;
      el("path", { d, fill: k > 0.85 ? YEL : WHITE, stroke: INK, "stroke-width": 1.3 }, grp);
    });
    [[20, -34, 1.0], [-42, 4, 2.5], [18, 28, 3.9]].forEach(([dx, dy, ph]) => {
      el("circle", { cx: dx, cy: dy, r: r1(1.6 + 0.9 * (0.5 + 0.5 * Math.sin(tt * 2.6 + ph))), fill: INK, opacity: 0.72 }, grp);
    });
    return grp;
  }

  /**
   * Borne cadastrale isométrique (Grenzstein) à coiffe jaune #F8CE4E avec chute et mini-onde au sol.
   * Accepte (g, x, y, s, opts) ou (rc, g, x, y, s, opts).
   */
  function drawBoundaryStone() {
    const tgt = unwrapTarget(arguments);
    if (!tgt.g) return;
    const x = arguments[tgt.off];
    const y = arguments[tgt.off + 1];
    const s = arguments[tgt.off + 2] != null ? arguments[tgt.off + 2] : 1;
    const o = arguments[tgt.off + 3] || {};
    const p = clamp(o.p != null ? o.p : 1, 0, 1);
    const lit = !!o.lit;
    const num = o.num;
    const seed = o.seed != null ? o.seed : 31;
    if (p <= 0.001) return;

    const grp = el("g", { transform: `translate(${r1(x)} ${r1(y)}) scale(${r3(s)})`, opacity: r3(clamp(p * 5, 0, 1)) }, tgt.g);
    const land = 0.66;
    const dropY = p < land ? -78 * (1 - easeIn(p / land)) : 0;
    const post = p >= land ? (p - land) / (1 - land) : 0;
    const sq = p >= land ? Math.exp(-5.5 * post) * Math.sin(post * Math.PI * 2) * 0.16 : 0;
    const sx = 1 + sq;
    const sy = 1 / sx;

    // Mini-onde au sol dès l'impact
    if (post > 0.01 && post < 0.99) {
      const rr = 18 + easeOut(post) * 38;
      el("ellipse", {
        cx: 0, cy: 2, rx: r1(rr), ry: r1(rr * 0.36),
        fill: "none", stroke: YEL, "stroke-width": r1(4.2 * (1 - post)), opacity: r3(1 - post),
      }, grp);
      el("ellipse", {
        cx: 0, cy: 2, rx: r1(rr * 0.78), ry: r1(rr * 0.28),
        fill: "none", stroke: INK, "stroke-width": r1(1.8 * (1 - post)), opacity: r3((1 - post) * 0.8),
      }, grp);
    }

    if (lit) {
      el("ellipse", { cx: 0, cy: -18, rx: 36, ry: 28, fill: YEL, opacity: 0.34 }, grp);
    }
    const shK = p < land ? lerp(0.45, 1, p / land) : 1;
    el("ellipse", { cx: 3, cy: 3, rx: r1(24 * shK), ry: r1(8.5 * shK), fill: "rgba(28,26,28,0.18)" }, grp);

    const body = el("g", { transform: `translate(0 ${r1(dropY)}) scale(${r3(sx)} ${r3(sy)})` }, grp);
    // Face gauche (claire)
    roughShape(body, "bL", "M-19 -34 L0 -26 L0 5 L-19 -3 Z", { base: PAPER }, { sw: 2.3, r: 0.5 }, seed);
    // Face droite (ombrée)
    roughShape(body, "bR", "M0 -26 L19 -34 L19 -3 L0 5 Z", { base: GREY_LIGHT, hatch: "#96928B", gap: 5.5, fw: 1.0 }, { sw: 2.3, r: 0.5 }, seed + 1);
    // Coiffe jaune biseautée
    roughShape(body, "bT", "M0 -42 L19 -34 L0 -26 L-19 -34 Z", { base: YEL }, { sw: 2.4, r: 0.5 }, seed + 2);
    // Croix d'arpentage gravée sur la coiffe
    ln(body, "M-7 -34 L7 -34 M0 -37.2 L0 -30.8", 1.7, INK);

    if (num != null && num !== "") {
      svgText(body, String(num), -9.5, -8, 12.5, { fill: INK, mono: true });
    }
    return grp;
  }

  /**
   * Double onde concentrique encre / jaune pour impacts (tampon, marteau, verdict).
   */
  function drawShockwave(g, x, y, p, opts) {
    if (!isNode(g)) return;
    const cp = clamp(p || 0, 0, 1);
    if (cp <= 0.001 || cp >= 0.999) return;
    const o = opts || {};
    const maxR = o.maxR != null ? o.maxR : 130;
    const yellow = o.yellow !== false;
    const rings = Math.max(1, o.rings != null ? o.rings : 2);
    const ryRatio = o.ryRatio != null ? o.ryRatio : 1;
    const sw = o.sw != null ? o.sw : 6;

    const grp = el("g", {}, g);
    for (let i = 0; i < rings; i++) {
      const lp = clamp((cp - i * 0.14) / (1 - i * 0.14), 0, 1);
      if (lp <= 0.001 || lp >= 0.999) continue;
      const rr = lerp(10, maxR * (1 - i * 0.14), easeOut(lp));
      const op = Math.pow(1 - lp, 1.25);
      const isYel = yellow && i % 2 === 0;
      el("ellipse", {
        cx: r1(x),
        cy: r1(y),
        rx: r1(rr),
        ry: r1(rr * ryRatio),
        fill: "none",
        stroke: isYel ? YEL : INK,
        "stroke-width": r1(Math.max(1, (isYel ? sw : sw * 0.56) * (1 - lp * 0.65))),
        "stroke-dasharray": !isYel && rings >= 2 ? "14 9" : null,
        opacity: r3(op),
      }, grp);
    }
    return grp;
  }

  /**
   * Traits radiaux dynamiques façon impact BD / éditorial.
   */
  function drawInkSparks(g, x, y, p, opts) {
    if (!isNode(g)) return;
    const cp = clamp(p || 0, 0, 1);
    if (cp <= 0.001 || cp >= 0.999) return;
    const o = opts || {};
    const count = o.count != null ? o.count : 10;
    const maxR = o.maxR != null ? o.maxR : 95;
    const yellow = o.yellow !== false;
    const seed = o.seed != null ? o.seed : 41;
    const sw = o.sw != null ? o.sw : 4;

    const eHead = easeOut(cp);
    const eTail = easeIn(cp);
    const op = clamp(1 - Math.pow(cp, 2), 0, 1);
    const grp = el("g", { opacity: r3(op) }, g);

    for (let i = 0; i < count; i++) {
      const h1 = hash(seed * 19 + i * 7);
      const h2 = hash(seed * 37 + i * 13);
      const ang = (i / count) * TAU + (h1 - 0.5) * (TAU / count) * 0.42;
      const reach = maxR * (0.68 + h2 * 0.42);
      const rIn = reach * (0.18 + 0.82 * eTail);
      const rOut = reach * (0.24 + 0.76 * eHead);
      if (rOut - rIn < 1) continue;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const col = yellow && i % 2 === 1 ? YEL : INK;
      ln(grp, `M${r1(x + ca * rIn)} ${r1(y + sa * rIn)} L${r1(x + ca * rOut)} ${r1(y + sa * rOut)}`, r1(sw * (0.75 + h1 * 0.45) * (1 - cp * 0.45)), col);
      if (i % 4 === 0 && cp < 0.82) {
        const rd = rOut + 6 + 6 * eHead;
        el("circle", { cx: r1(x + ca * rd), cy: r1(y + sa * rd), r: r1(2.2 * (1 - cp * 0.6)), fill: INK }, grp);
      }
    }
    return grp;
  }

  /**
   * Faisceau lumineux crème/jaune ultra-subtil + poussières flottantes dans (x, y, w, h).
   */
  function drawSunbeamDust(g, x, y, w, h, t, opts) {
    if (!isNode(g)) return;
    const o = opts || {};
    const count = o.count != null ? o.count : 14;
    const seed = o.seed != null ? o.seed : 51;
    const tt = freezeT(t, o.freezeAt);
    const slant = o.slant != null ? o.slant : 0.28;
    const baseOp = o.opacity != null ? o.opacity : 0.18;
    const shift = h * slant;

    const grp = el("g", {}, g);
    // Double trapèze doux sans filtre SVG coûteux
    el("polygon", {
      points: `${r1(x)},${r1(y)} ${r1(x + w)},${r1(y)} ${r1(x + w + shift)},${r1(y + h)} ${r1(x + shift * 0.55)},${r1(y + h)}`,
      fill: CREAM,
      opacity: r3(baseOp),
    }, grp);
    el("polygon", {
      points: `${r1(x + w * 0.18)},${r1(y)} ${r1(x + w * 0.72)},${r1(y)} ${r1(x + w * 0.72 + shift * 0.88)},${r1(y + h)} ${r1(x + w * 0.18 + shift * 0.62)},${r1(y + h)}`,
      fill: YEL,
      opacity: r3(baseOp * 0.42),
    }, grp);

    for (let i = 0; i < count; i++) {
      const h1 = hash(seed * 13 + i * 5);
      const h2 = hash(seed * 29 + i * 11);
      const h3 = hash(seed * 43 + i * 17);
      const v = posMod(h2 * h - tt * (9 + h3 * 11), h);
      const ky = v / h;
      const left = x + shift * 0.55 * ky;
      const right = x + w + shift * ky;
      const px = lerp(left, right, h1) + Math.sin(tt * (0.8 + h3) + i * 1.9) * 8;
      const py = y + v;
      const twinkle = 0.45 + 0.55 * Math.sin(tt * (2.1 + h1 * 1.5) + i * 2.3);
      const op = Math.sin(ky * Math.PI) * twinkle * 0.78;
      if (op <= 0.02) continue;
      el("circle", {
        cx: r1(px),
        cy: r1(py),
        r: r1(1.8 + h3 * 2.4),
        fill: i % 3 === 0 ? YEL : WHITE,
        stroke: i % 3 === 0 ? YEL_DEEP : GREY_LIGHT,
        "stroke-width": 0.7,
        opacity: r3(op),
      }, grp);
    }
    return grp;
  }

  /**
   * Étoile 4 branches vive qui éclôt puis se résorbe sur p ∈ [0, 1].
   */
  function drawGlint(g, x, y, s, p, opts) {
    if (!isNode(g)) return;
    const cp = clamp(p || 0, 0, 1);
    if (cp <= 0.001 || cp >= 0.999) return;
    const o = opts || {};
    const yellow = o.yellow !== false;
    const scale = cp < 0.34 ? easeOut(cp / 0.34) * 1.08 : (1 - easeIn((cp - 0.34) / 0.66)) * 1.08;
    const r = (s != null ? s : 24) * Math.max(0.01, scale);
    const ri = r * 0.24;
    const rot = (o.rot || 0) + cp * 24;

    const d = `M0 ${r1(-r)} Q${r1(ri)} ${r1(-ri)} ${r1(r)} 0 Q${r1(ri)} ${r1(ri)} 0 ${r1(r)} Q${r1(-ri)} ${r1(ri)} ${r1(-r)} 0 Q${r1(-ri)} ${r1(-ri)} 0 ${r1(-r)} Z`;
    return el("path", {
      d,
      fill: yellow ? YEL : WHITE,
      stroke: o.stroke === false ? "none" : INK,
      "stroke-width": r1(Math.max(1.3, r * 0.09)),
      "stroke-linejoin": "round",
      transform: `translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)})`,
      opacity: r3(clamp(scale * 1.1, 0, 1)),
    }, g);
  }

  /**
   * Feuilles volantes qui jaillissent en arc depuis (x, y) à partir de t0.
   */
  function drawFlyingPapers(g, x, y, t, t0, opts) {
    if (!isNode(g)) return;
    const o = opts || {};
    const dur = o.dur != null ? o.dur : 1.35;
    const u = t - (t0 != null ? t0 : 0);
    if (u <= 0 || u >= dur) return;
    const count = o.count != null ? o.count : 6;
    const spread = o.spread != null ? o.spread : 150;
    const height = o.height != null ? o.height : 125;
    const seed = o.seed != null ? o.seed : 61;
    const p = u / dur;

    const grp = el("g", {}, g);
    for (let i = 0; i < count; i++) {
      const h1 = hash(seed * 17 + i * 9);
      const h2 = hash(seed * 31 + i * 15);
      const h3 = hash(seed * 59 + i * 21);
      const lp = clamp((p - h3 * 0.14) / (1 - h3 * 0.14), 0, 1);
      if (lp <= 0.001 || lp >= 0.999) continue;

      const lane = count > 1 ? (i / (count - 1)) * 2 - 1 : 0;
      const vx = (lane * 0.85 + (h1 - 0.5) * 0.5) * spread;
      const peak = height * (0.68 + h2 * 0.55);
      const px = x + vx * easeOut(lp) + Math.sin(lp * 9.5 + i * 1.8) * 14 * lp;
      const py = y - 4 * peak * lp * (1 - lp) + lp * lp * 54;
      const rot = (lane >= 0 ? 1 : -1) * (25 + lp * (115 + h1 * 80)) + Math.sin(lp * 8 + i) * 16;
      const pw = 28 + h2 * 10;
      const ph = pw * 1.28;
      const op = lp < 0.12 ? lp / 0.12 : lp > 0.72 ? (1 - lp) / 0.28 : 1;

      const pg = el("g", { transform: `translate(${r1(px)} ${r1(py)}) rotate(${r1(rot)})`, opacity: r3(clamp(op, 0, 1)) }, grp);
      el("rect", { x: r1(-pw / 2 + 2.5), y: r1(-ph / 2 + 3), width: r1(pw), height: r1(ph), rx: 2, fill: SHADOW }, pg);
      el("rect", { x: r1(-pw / 2), y: r1(-ph / 2), width: r1(pw), height: r1(ph), rx: 2, fill: WHITE, stroke: INK, "stroke-width": 1.9 }, pg);
      if (i % 3 === 0) {
        el("rect", { x: r1(-pw * 0.34), y: r1(-ph * 0.32), width: r1(pw * 0.68), height: 4.5, fill: YEL }, pg);
      }
      for (let l = 0; l < 3; l++) {
        const ly = -ph * 0.12 + l * (ph * 0.2);
        ln(pg, `M${r1(-pw * 0.32)} ${r1(ly)} L${r1(pw * (l === 2 ? 0.12 : 0.32))} ${r1(ly)}`, 1.4, GREY_LIGHT);
      }
    }
    return grp;
  }

  /**
   * Petite flamme de bougie jaune douce ancrée sur la mèche (x, y) qui vacille puis s'éteint
   * en mince filet de fumée grise à extinguishAt (zéro rouge).
   */
  function drawCandleFlame(g, x, y, t, extinguishAt, opts) {
    if (!isNode(g)) return;
    const o = opts || {};
    const sc = o.scale != null ? o.scale : 1;
    const offDt = extinguishAt != null ? t - extinguishAt : -1;
    const grp = el("g", { transform: `translate(${r1(x)} ${r1(y)}) scale(${r3(sc)})` }, g);

    if (offDt < 0.14) {
      const snuff = offDt > 0 ? 1 - easeIn(offDt / 0.14) : 1;
      const sway = (Math.sin(t * 7.2) * 3.0 + Math.sin(t * 13.4) * 1.4) * snuff;
      const stretch = 1 + 0.08 * Math.sin(t * 9.8);
      const hF = 38 * stretch * snuff;
      const wF = 12.5 * (0.45 + 0.55 * snuff);
      el("ellipse", { cx: r1(sway * 0.25), cy: r1(-hF * 0.52), rx: r1(44 * snuff), ry: r1(40 * snuff), fill: YEL, opacity: r3(0.16 * snuff) }, grp);
      el("ellipse", { cx: r1(sway * 0.25), cy: r1(-hF * 0.52), rx: r1(24 * snuff), ry: r1(22 * snuff), fill: YEL, opacity: r3(0.26 * snuff) }, grp);
      el("path", {
        d: `M0 0 C${r1(-wF)} ${r1(-hF * 0.32)} ${r1(-wF * 0.46 + sway)} ${r1(-hF * 0.72)} ${r1(sway)} ${r1(-hF)} C${r1(wF * 0.46 + sway)} ${r1(-hF * 0.72)} ${r1(wF)} ${r1(-hF * 0.32)} 0 0 Z`,
        fill: YEL,
        stroke: INK,
        "stroke-width": 2.0,
        "stroke-linejoin": "round",
      }, grp);
      if (snuff > 0.25) {
        el("path", {
          d: `M0 -3 C${r1(-wF * 0.42)} ${r1(-hF * 0.24)} ${r1(-wF * 0.18 + sway * 0.45)} ${r1(-hF * 0.48)} ${r1(sway * 0.45)} ${r1(-hF * 0.58)} C${r1(wF * 0.18 + sway * 0.45)} ${r1(-hF * 0.48)} ${r1(wF * 0.42)} ${r1(-hF * 0.24)} 0 -3 Z`,
          fill: WHITE,
        }, grp);
      }
    }

    if (offDt >= 0) {
      const smokeDur = o.smokeDur != null ? o.smokeDur : 2.8;
      const sp = clamp(offDt / smokeDur, 0, 1);
      if (sp < 0.99) {
        const rise = 78 * easeOut(sp);
        const yBase = -2 - sp * 16;
        const w1 = Math.sin(offDt * 3.1) * (9 + sp * 10);
        const w2 = Math.cos(offDt * 2.4 + 0.9) * (12 + sp * 12);
        const op = (sp < 0.08 ? sp / 0.08 : 1 - (sp - 0.08) / 0.92) * 0.62;
        ln(grp, `M0 ${r1(yBase)} C${r1(w1)} ${r1(yBase - rise * 0.36)} ${r1(-w2)} ${r1(yBase - rise * 0.72)} ${r1(w1 * 0.6)} ${r1(yBase - rise)}`, r1(2.2 + sp * 1.4), GREY, { opacity: r3(op) });
      }
      if (offDt < 0.24) {
        el("circle", { cx: 0, cy: -1, r: r1(2.8 * (1 - offDt / 0.24)), fill: YEL, opacity: r3(1 - offDt / 0.24) }, grp);
      }
    }
    return grp;
  }

  /**
   * Halo ovale doux jaune (identique à scenes-1.js). Accepte (g, o) ou (rc, g, o).
   */
  function drawYellowGlow() {
    const tgt = unwrapTarget(arguments);
    if (!tgt.g) return;
    const o = arguments[tgt.off] || {};
    const cx = r1(o.x || 0);
    const cy = r1(o.y || 0);
    const rx = o.rx || 145;
    const ry = o.ry || 96;
    const k = o.opacity != null ? o.opacity : 1;
    el("ellipse", { cx, cy, rx: r1(rx), ry: r1(ry), fill: YEL, opacity: r3(0.42 * k) }, tgt.g);
    el("ellipse", { cx, cy, rx: r1(rx * 0.72), ry: r1(ry * 0.72), fill: YEL, opacity: r3(0.32 * k) }, tgt.g);
  }

  /**
   * Pastille propre jaune ou blanche au trait (identique à scenes-1.js). Accepte (g, o) ou (rc, g, o).
   */
  function drawCleanTag() {
    const tgt = unwrapTarget(arguments);
    if (!tgt.g) return;
    const o = arguments[tgt.off] || {};
    const w = o.w || 210;
    const h = o.h || 54;
    const hw = w / 2, hh = h / 2;
    const size = o.size || 29;
    const seed = o.seed || 731;
    const grp = (o.x || o.y) ? el("g", { transform: `translate(${r1(o.x || 0)} ${r1(o.y || 0)})` }, tgt.g) : tgt.g;
    const d = rrectPath(-hw, -hh, w, h, 12);
    el("path", { d, fill: SHADOW, transform: "translate(4 5)" }, grp);
    const SC = global.SketchCast;
    const mat = o.yellow
      ? (SC && SC.MAT && SC.MAT.yellow) || { base: YEL, hatch: YEL_DEEP, gap: 5, fw: 1.3 }
      : (SC && SC.MAT && SC.MAT.white) || { base: WHITE };
    roughShape(grp, "tag", d, mat, { sw: 2.8, r: 0.75 }, seed);
    svgText(grp, o.text != null ? o.text : "", 0, Math.round(size * 0.34), size, { fill: INK, ls: 0.4 });
    return grp;
  }

  /**
   * Tampon rectangulaire double bord net (ZÉRO ROUGE : encre #1C1A1C + fond jaune #F8CE4E ou papier #F7F7F1).
   * Accepte (g, o) ou (rc, g, o).
   */
  function drawStampBadge() {
    const tgt = unwrapTarget(arguments);
    if (!tgt.g) return;
    const o = arguments[tgt.off] || {};
    const text = o.text != null ? o.text : "";
    const w = o.w != null ? o.w : 220;
    const h = o.h != null ? o.h : 64;
    const size = o.size != null ? o.size : 34;
    const rot = o.rot != null ? o.rot : -8;
    const yellow = o.yellow !== false;
    const seed = o.seed != null ? o.seed : 71;
    const hw = w / 2, hh = h / 2;

    const grp = el("g", { transform: `translate(${r1(o.x || 0)} ${r1(o.y || 0)}) rotate(${r1(rot)})` }, tgt.g);
    const outer = rrectPath(-hw, -hh, w, h, 8);
    el("path", { d: outer, fill: SHADOW, transform: "translate(4 5)" }, grp);
    roughShape(grp, "stOut", outer, { base: yellow ? YEL : PAPER }, { sw: 3.4, r: 0.65 }, seed);
    el("path", { d: rrectPath(-hw + 6, -hh + 6, w - 12, h - 12, 4), fill: "none", stroke: INK, "stroke-width": 1.6 }, grp);
    [[-hw + 12, -hh + 12], [hw - 12, -hh + 12], [-hw + 12, hh - 12], [hw - 12, hh - 12]].forEach(([dx, dy]) => {
      el("circle", { cx: r1(dx), cy: r1(dy), r: 1.7, fill: INK }, grp);
    });
    svgText(grp, text, 0, Math.round(size * 0.34), size, { fill: INK, ls: hasArabic(text) ? null : 1.0 });
    return grp;
  }

  /**
   * Compteur chiffré fluide au format allemand (ex. « ~250.000 € »).
   */
  function drawCounterRoll(g, x, y, p, opts) {
    if (!isNode(g)) return "";
    const o = opts || {};
    const from = o.from != null ? o.from : 0;
    const to = o.to != null ? o.to : 250000;
    const prefix = o.prefix != null ? o.prefix : "~";
    const suffix = o.suffix != null ? o.suffix : " €";
    const size = o.size != null ? o.size : 44;
    const decimals = o.decimals != null ? o.decimals : 0;
    const k = o.ease === false ? clamp(p || 0, 0, 1) : easeOut(p || 0);
    const val = decimals > 0 ? lerp(from, to, k) : Math.round(lerp(from, to, k));
    const label = prefix + formatGermanNumber(val, decimals) + suffix;

    const grp = el("g", {}, g);
    if (o.yellowBg) {
      const bw = o.w || Math.max(120, label.length * size * 0.56 + 44);
      const bh = o.h || Math.round(size * 1.48);
      const bx = o.anchor === "start" ? x : o.anchor === "end" ? x - bw : x - bw / 2;
      const by = y - bh / 2;
      const d = rrectPath(bx, by, bw, bh, 12);
      el("path", { d, fill: SHADOW, transform: "translate(4 5)" }, grp);
      roughShape(grp, "cntBg", d, { base: YEL, hatch: YEL_DEEP, gap: 5.5, fw: 1.2 }, { sw: 2.8, r: 0.65 }, o.seed || 81);
    }
    svgText(grp, label, x, y + Math.round(size * 0.34), size, {
      fill: o.fill || INK,
      anchor: o.anchor || "middle",
      mono: !!o.mono,
      halo: !o.yellowBg && o.halo !== false ? 6 : 0,
    });
    return label;
  }

  global.AK10Anim = {
    PALETTE,
    STRIDE_LOCAL,
    // A. Chorégraphies Persona
    walkState,
    attachStepDust,
    talkGesture,
    poseSign,
    posePhone,
    poseServe,
    posePoint,
    poseShock,
    poseCry,
    poseNod,
    poseShakeHead,
    poseGavelArm,
    squashPop,
    beatPulse,
    microBounce,
    // B. Micro-détails rythmiques SVG
    drawSteamWisps,
    drawBirds,
    drawSwayingGrass,
    drawFallingLeaves,
    drawClock,
    drawCalendarFlip,
    drawLiveSignature,
    drawFountainPen,
    drawSoundWaves,
    drawNightSkyIcons,
    drawBoundaryStone,
    drawShockwave,
    drawInkSparks,
    drawSunbeamDust,
    drawGlint,
    drawFlyingPapers,
    drawCandleFlame,
    drawYellowGlow,
    drawCleanTag,
    drawStampBadge,
    drawCounterRoll,
  };
})(window);
