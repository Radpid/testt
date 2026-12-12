/* scenes-4.js — PARTIE 4 d'AKTE 10 v5 « الأرض للطبيب » (Scènes 15 à 20 : b16–b21 + 5 match-cuts + flash Sc. 21).
 * Référence : plan-v5-refonte.md § 1, § 2.1, § 3.1, § 3.2 (b16..b21).
 * 100 % vectoriel rough.js/SVG + photo originale intacte (X.portraitMedallion) :
 * - ZÉRO PNG 3D IA, ZÉRO Nano Banana, ZÉRO rouge/rose, blush: false partout.
 * - Max 2–3 éléments par scène ; 1 seul X.tag centré (540, 390) masqué à T(nextBeat) - 0.08.
 * - Zone de sécurité Instagram Reels : X ∈ [110, 900], Y ∈ [285, 1310].
 * - BEK strictement en tenue civile (casual) — JAMAIS scrubs ; PF1/AZU en scrubs uniquement en b21.
 * - b17 : zéro clé, zéro frais de justice ; b18 : verdict non définitif (cadre pointillé).
 * - #brand fondu à 0 dès b21 : déjà géré de façon déterministe par story.js (aucun conflit).
 * - Garde t < 0 dans tous les callbacks c.sk (redraw(-1) au build) ; aucun cue tout-chiffres.
 */
(window.EP_PARTS = window.EP_PARTS || []).push(function (X) {
  "use strict";
  const {
    st, T, E, prog, lerp, clamp, el, U, MAT, INK, PP, D, M, AK,
    P, PE, blinkAt, rnd, pp, ph, breathe, aides: A,
  } = X;

  const YEL = A.YEL || "#F8CE4E";
  const YEL_H = "#DAA824";
  const YEL_SOFT = "#FDF4CE";
  const PAPER = A.PAPER || "#F7F7F1";
  const CREAM = "#FCFCF9";
  const WHITE = "#FFFFFF";
  const SHADOW = "#D8D5CE";
  const WARM = "#CFCBC4";
  const LIGHT = "#EFEFE8";
  const GREY = "#6B686B";
  const DARK = "#3A3A37";

  const GAVEL_SCALE = 0.68;
  const BENCH_Y = 872;
  const HAMMER_IN_AT = T("b17") + 0.14, HAMMER_IN_DUR = 0.30; // fondu/levée douce du marteau T("b17")+0.14 → T("b17")+0.44
  const DIPLOMA_GLIDE_SCALE = 0.80;
  const DIPLOMA_SPLIT_SCALE = 0.96;

  // Fenêtres exactes des 5 transitions/bridges (brEnd = T(nextBeat) + inDur, FREEZE[i] < brStart)
  const T_B16_REVEAL = T("b16") + 0.26; // brEnd de b15 -> b16 (T("b16") - 0.14 + 0.40)
  const BR16_AT = T("b17") - 0.14,  BR16_DUR = 0.38,  BR16_END = T("b17") + 0.24;
  const BR18_AT = T("b19") - 0.095, BR18_DUR = 0.315, BR18_END = T("b19") + 0.22;
  const BR19_AT = T("b20") - 0.12,  BR19_DUR = 0.44,  BR19_END = T("b20") + 0.32;
  const BR20_AT = T("b21") - 0.14,  BR20_DUR = 0.50,  BR20_END = T("b21") + 0.36;

  let localUid = 0;

  const f = (v) => Math.round(v * 10) / 10;
  const safeT = (t, fb) => (typeof t === "number" && Number.isFinite(t) && t >= 0 ? t : fb);
  const mixPair = (a, b, p) => {
    const k = clamp(p, 0, 1);
    return [rnd(lerp(a[0], b[0], k), 10), rnd(lerp(a[1], b[1], k), 10)];
  };

  function ln(g, d, sw, stroke, extra) {
    return el("path", Object.assign({
      d, fill: "none", stroke: stroke || INK,
      "stroke-width": sw != null ? sw : 2.6,
      "stroke-linecap": "round", "stroke-linejoin": "round",
    }, extra), g);
  }

  // Pupitre épuré de la juge OLG Hamm (Sc. 16 · b17, Y = BENCH_Y = 872, X ∈ [365, 715] dégagé de BEK et INS)
  function drawJudgeBench(g, seed) {
    const C = U.ctx(g, seed || 5172, false, 1);
    const barD = U.rrect(365, BENCH_Y, 350, 34, 8);
    el("path", { d: barD, fill: SHADOW, transform: "translate(5 7)" }, g);
    U.shape(C, "benchBar", barD, { base: "#EAE5DA", hatch: "#B8B1A2", gap: 6.2, fw: 1.15 }, { sw: 3.0, r: 0.65 });
    ln(g, `M379 ${BENCH_Y + 8} L701 ${BENCH_Y + 8}`, 2.0, WHITE, { opacity: 0.72 });
    ln(g, `M384 ${BENCH_Y + 24} L696 ${BENCH_Y + 24}`, 1.6, "#8C8984", { opacity: 0.75 });
  }

  // Dessine D.marteauTampon (mode "gavel") en modulant doucement l'opacité/levée du marteau indépendamment du socle bois
  function drawGavelSoft(g, opts, hammerOp) {
    const sc = opts.scale == null ? 1 : opts.scale;
    D.marteauTampon(g, Object.assign({ mode: "gavel", seed: 6111 }, opts));
    const hop = clamp(hammerOp == null ? 1 : hammerOp, 0, 1);
    if (hop < 0.999) {
      const root = sc === 1 ? g : g.firstChild;
      const gavG = root && root.lastChild;
      if (gavG && gavG.tagName === "g") {
        if (hop <= 0.01) {
          gavG.setAttribute("display", "none");
        } else {
          gavG.setAttribute("opacity", f(hop));
          const curTr = gavG.getAttribute("transform") || "";
          gavG.setAttribute("transform", `translate(0 ${f(-22 * (1 - hop))}) ${curTr}`);
        }
      }
    }
  }

  // Fins traits de glisse derrière la mini-parcelle (Sc. 16 · b17)
  function drawSlideTrails(g, x0, xCur, y, alpha) {
    const dist = xCur - x0;
    if (dist < 16 || alpha <= 0.02) return;
    const grp = el("g", { opacity: rnd(alpha, 20) }, g);
    [[-28, 0.88], [0, 1.0], [26, 0.74]].forEach(([dy, k], i) => {
      const len = Math.min(165, dist * k);
      const sx = xCur - 92 - i * 6;
      const ex = Math.max(x0 - 52, sx - len);
      if (sx - ex < 12) return;
      ln(grp, `M${f(ex)} ${f(y + dy)} L${f(sx)} ${f(y + dy)}`, i === 1 ? 2.8 : 2.0, i === 1 ? INK : GREY, {
        "stroke-dasharray": i % 2 === 0 ? "16 9" : "26 10",
      });
    });
  }

  // Énorme « ? » jaune #F8CE4E / encre en pointillés animés (Sc. 17 · b18, ancré en (0, 0))
  function drawDashedQuestion(g, p, dashOff, seed) {
    const cp = clamp(p, 0, 1);
    if (cp <= 0.01) return;
    const sc = lerp(0.45, 1, E.back(cp));
    const grp = el("g", { transform: `scale(${f(sc)})`, opacity: f(clamp(cp * 4, 0, 1)) }, g);
    const hookD = "M-58 -52 C-58 -124, 62 -124, 62 -52 C62 -4, 6 4, 4 42";

    // Halo doux + ombre portée
    el("circle", { cx: 0, cy: -18, r: 108, fill: YEL, opacity: 0.16 }, grp);
    ln(grp, hookD, 42, SHADOW, { transform: "translate(7 9)" });
    el("circle", { cx: 11, cy: 101, r: 24, fill: SHADOW }, grp);

    // Corps épais jaune #F8CE4E du crochet + reflet blanc
    ln(grp, hookD, 40, YEL);
    ln(grp, "M-46 -64 C-44 -106, 36 -110, 46 -66", 7.5, YEL_SOFT, { opacity: 0.9 });

    // Double contour encre en pointillés animés sur le crochet
    ln(grp, hookD, 42, INK, {
      "stroke-dasharray": "15 11",
      "stroke-dashoffset": f(-dashOff),
    });
    ln(grp, hookD, 31, YEL);
    ln(grp, hookD, 5.2, INK, {
      "stroke-dasharray": "14 9",
      "stroke-dashoffset": f(dashOff * 0.9),
    });

    // Point rond jaune cerclé d'encre en pointillés
    el("circle", { cx: 4, cy: 92, r: 24, fill: YEL }, grp);
    el("circle", {
      cx: 4, cy: 92, r: 24, fill: "none", stroke: INK, "stroke-width": 4.4,
      "stroke-dasharray": "11 7", "stroke-dashoffset": f(-dashOff),
    }, grp);
    el("circle", { cx: -3, cy: 85, r: 6.5, fill: YEL_SOFT, opacity: 0.85 }, grp);

    // Éclats cinétiques autour du point d'interrogation au claquage
    if (cp > 0.15 && cp < 0.94 && AK.drawInkSparks) {
      AK.drawInkSparks(grp, 0, -10, clamp((cp - 0.15) / 0.79, 0.08, 0.96), {
        count: 10, maxR: 132, yellow: true, seed: seed || 5181, sw: 4.0,
      });
    }
  }

  // Morph géométrique « ? » pointillé → anse métallique + corps jaune du cadenas (bridge b18 → b19)
  function drawQuestionToPadlockMorph(g, p, dashOff, seed) {
    const u = E.inOut(clamp(p, 0, 1));
    const weld = clamp(p / 0.52, 0, 1);
    const padFade = clamp((p - 0.62) / 0.34, 0, 1);
    const morphOp = clamp(1 - (p - 0.72) / 0.24, 0, 1);

    // 1. Forme morphée (disparaît proprement quand le vrai cadenas rough.js prend le relais à p ≥ 0.72)
    if (morphOp > 0.01) {
      const mg = el("g", { opacity: f(morphOp) }, g);

      // Courbe supérieure du « ? » → anse métallique en U du cadenas ouvert (y ≈ -240..-86, x ≈ ±78)
      const lx0 = lerp(-58, -78, u), ly0 = lerp(-52, -84, u);
      const topY = lerp(-124, -278, u);
      const rx0 = lerp(62, 78, u), ry0 = lerp(-52, -138, u);
      const tailX = lerp(4, 78, u), tailY = lerp(42, -138, u);
      const arcD = `M${f(lx0)} ${f(ly0)} C${f(lx0)} ${f(topY)}, ${f(rx0)} ${f(topY)}, ${f(rx0)} ${f(ry0)} L${f(tailX)} ${f(tailY)}`;

      const swFill = lerp(34, 32, u);
      const shCol = u < 0.45 ? YEL : "#B9B5AE";
      const dashGap = lerp(10, 0.01, weld);
      const dashAttr = dashGap > 0.25 ? { "stroke-dasharray": `15 ${f(dashGap)}`, "stroke-dashoffset": f(-dashOff) } : {};

      ln(mg, arcD, swFill + 8, SHADOW, { transform: "translate(6 8)" });
      ln(mg, arcD, swFill + 6, INK, dashAttr);
      ln(mg, arcD, swFill - 2, shCol);
      ln(mg, `M${f(lx0 + 10)} ${f(lerp(-68, -172, u))} C${f(lx0 + 14)} ${f(topY + 18)}, ${f(rx0 - 24)} ${f(topY + 16)}, ${f(rx0 - 18)} ${f(lerp(-70, -182, u))}`, 5.5, WHITE, { opacity: 0.78 });

      // Point rond du « ? » → corps rectangulaire jaune du cadenas (332 × 238 centré en (0, +25))
      const bw = lerp(48, 332, u);
      const bh = lerp(48, 238, u);
      const bx = lerp(4, 0, u) - bw / 2;
      const by = lerp(92, 25, u) - bh / 2;
      const br = lerp(24, 26, u);
      const bodyD = U.rrect(bx, by, bw, bh, br);
      el("path", { d: bodyD, fill: SHADOW, transform: "translate(8 10)" }, mg);
      el("path", {
        d: bodyD, fill: YEL, stroke: INK, "stroke-width": f(lerp(4.2, 3.8, u)),
        "stroke-dasharray": dashGap > 0.25 ? `12 ${f(dashGap)}` : null,
        "stroke-dashoffset": dashGap > 0.25 ? f(-dashOff) : null,
      }, mg);
    }

    // 2. Cadenas vectoriel exact de b19 (ouvert locked: 0) en fondu final pour raccord pixel-parfait à brEnd
    if (padFade > 0.01) {
      const pg = el("g", { opacity: f(padFade) }, g);
      D.cadenasSanctions(pg, { mode: "padlock", locked: 0, gift: padFade, scale: 1, seed: seed || 6141 });
    }
  }

  // Médaillon-buste vectoriel rond (Persona.head + col/épaules tenue + étiquette) pour Sc. 20 · b21
  function buildBustMedallion(c, cfg) {
    const r = cfg.r || 84;
    const clipId = "b21_bust_" + (++localUid);
    const cp = el("clipPath", { id: clipId }, c.stage.defs);
    el("circle", { cx: 0, cy: 0, r: r - 2 }, cp);

    const wrap = el("g", { transform: `translate(${f(cfg.x)} ${f(cfg.y)})` });
    const rootNode = c.node(wrap);
    rootNode._pv = [cfg.x, cfg.y];

    // 1. Ombre + anneau extérieur accent jaune/blanc + fond papier du cercle
    const C0 = U.ctx(wrap, cfg.seed, false, 1);
    el("circle", { cx: 5, cy: 7, r: r + 5, fill: SHADOW }, wrap);
    el("circle", { cx: 0, cy: 0, r: r + 5, fill: cfg.yellow ? YEL : LIGHT, stroke: INK, "stroke-width": 2.4 }, wrap);
    el("circle", { cx: 0, cy: 0, r: r - 1, fill: CREAM }, wrap);

    // 2. Intérieur clippé : col/épaules de la tenue (blouse coat ou tunique scrubs) + tête Persona.head
    const clipG = el("g", { "clip-path": `url(#${clipId})` }, wrap);
    const bustG = el("g", {}, clipG);
    const CB = U.ctx(bustG, cfg.seed + 5, false, 1);
    if (cfg.outfitKind === "coat") {
      // Blouse médicale blanche + revers + sous-tunique grise + stéthoscope discret (0 badge Dr, 0 rouge)
      U.shape(CB, "coatB", "M-72 94 C-70 50, -40 34, 0 34 C40 34, 70 50, 72 94 Z", MAT.white, { sw: 2.6, r: 0.65 });
      U.shape(CB, "coatV", "M-18 34 L0 74 L18 34 Z", MAT.grey, { sw: 2.0, r: 0.55 });
      U.shape(CB, "lapL", "M-19 34 L-33 56 L-2 74 Z", MAT.white, { sw: 2.2, r: 0.55 });
      U.shape(CB, "lapR", "M19 34 L33 56 L2 74 Z", MAT.white, { sw: 2.2, r: 0.55 });
      ln(bustG, "M-23 36 C-30 56, -24 72, -20 82 M23 36 C30 56, 25 68, 21 76", 3.4, DARK);
      el("circle", { cx: -20, cy: 82, r: 6.5, fill: WARM, stroke: INK, "stroke-width": 2.0 }, bustG);
    } else {
      // Tunique soignant (scrubs gris hachuré, col en V net)
      U.shape(CB, "scrB", "M-72 94 C-70 48, -40 34, 0 34 C40 34, 70 48, 72 94 Z", MAT.grey, { sw: 2.6, r: 0.65 });
      U.shape(CB, "scrV", "M-18 34 L0 60 L18 34 Z", MAT.white, { sw: 2.1, r: 0.55 });
      ln(bustG, "M-20 34 L0 62 L20 34", 2.4, INK);
      ln(bustG, "M22 68 L44 68 L44 86 L22 86 Z", 1.8, DARK, { opacity: 0.72 });
    }

    // Tête Persona.head vivante (blush: false forcé, talk: 0, clignement & regard animés)
    c.sk((g, p) => PE.head(g, p), (t) => {
      const tt = safeT(t, cfg.t0);
      const bl = rnd(blinkAt(tt, cfg.blinkSeed), 10);
      const lk = cfg.lookFn(tt);
      const tilt = cfg.baseTilt + Math.sin(tt * 2.2 + cfg.idx * 1.3) * 2.2;
      return Object.assign({}, cfg.cast, {
        view: tt >= cfg.tKhl ? "front" : cfg.view,
        facing: cfg.facing,
        neck: true,
        expr: tt >= cfg.tKhl ? "calm" : "neutral",
        blush: false,
        talk: 0,
        look2: [rnd(lk[0], 20), rnd(lk[1], 20)],
        headTilt: rnd(tilt, 10),
        blink: bl,
      });
    }, 0, -10, 0.78, 0, clipG);

    // 3. Anneau d'encre rough.js + reflet blanc incurvé en haut-gauche
    const rS = r.toFixed(1);
    U.shape(C0, "mRing", `M${-rS} 0 A${rS} ${rS} 0 1 1 ${rS} 0 A${rS} ${rS} 0 1 1 ${-rS} 0`, {}, { sw: 3.4, r: 0.55 });
    ln(wrap, `M${f(-r * 0.64)} ${f(-r * 0.68)} A${f(r * 0.93)} ${f(r * 0.93)} 0 0 1 ${f(r * 0.24)} ${f(-r * 0.90)}`, 2.6, WHITE, { opacity: 0.88 });

    // 4. Étiquette nette dessous (y_local = r + 30)
    const bw = cfg.badgeW, bh = 38, bhw = bw / 2, bhh = bh / 2;
    const pillG = el("g", { transform: `translate(0 ${r + 30})` }, wrap);
    const CP = U.ctx(pillG, cfg.seed + 19, false, 1);
    const pillD = U.rrect(-bhw, -bhh, bw, bh, 11);
    el("path", { d: pillD, fill: SHADOW, transform: "translate(3 4)" }, pillG);
    U.shape(CP, "mPill", pillD, cfg.yellow ? MAT.yellow : MAT.white, { sw: 2.6, r: 0.55 });
    const ar = /[\u0600-\u06FF]/.test(cfg.label);
    U.text(pillG, cfg.label, 0, ar ? 8 : 7, ar ? 24 : 20, ar
      ? { rtl: true, font: "'Plex Arabic', sans-serif", weight: 700, fill: INK }
      : { font: "Kalam, sans-serif", weight: 700, fill: INK });

    // Micro-éclats au pop exact du mot
    c.sk((g, p) => {
      if (p.sp > 0.01 && p.sp < 0.99 && AK.drawInkSparks) {
        AK.drawInkSparks(g, cfg.x, cfg.y, p.sp, {
          count: 8, maxR: r + 26, yellow: cfg.yellow, seed: cfg.seed + 31, sw: 3.2,
        });
      }
    }, (t) => ({ sp: rnd(prog(safeT(t, cfg.t0), cfg.at + 0.04, 0.34), 20) }), 0, 0, 1);

    // Pop élastique au mot exact + respiration douce + micro-pulse sur يورث / تعليق
    rootNode.on((t, s) => {
      const tt = safeT(t, cfg.t0);
      const p = prog(tt, cfg.at, 0.30);
      if (p <= 0) { s.o = 0; return; }
      const sq = AK.squashPop ? AK.squashPop(tt, cfg.at + 0.16, 0.32, 0.075) : { sx: 1, sy: 1 };
      const pulse = AK.beatPulse ? AK.beatPulse(tt, [cfg.tYrt + cfg.idx * 0.05, cfg.tTlq], 0.038, 0.28) : 1;
      s.px = cfg.x;
      s.py = cfg.y;
      s.o *= clamp(p * 4.5, 0, 1);
      s.y += (p < 1 ? lerp(46, 0, E.back(p)) : 0) + Math.sin(tt * 2.3 + cfg.idx * 1.4) * 3.2;
      s.s *= lerp(0.45, 1, E.back(p)) * pulse;
      s.sx *= sq.sx;
      s.sy *= sq.sy;
    });

    return rootNode;
  }

  // Flèche courbe jaune/encre tracée au trait vers la zone commentaires (Sc. 20 · b21, c.hud, X ≤ 870, Y ≤ 1280)
  function drawCommentArrow(g, p) {
    const cp = clamp(p, 0, 1);
    if (cp <= 0.02) return;
    const u = E.out(cp);
    const p0 = [748, 1244], pc = [824, 1244], p1 = [862, 1274];
    const q0 = [lerp(p0[0], pc[0], u), lerp(p0[1], pc[1], u)];
    const q1 = [lerp(pc[0], p1[0], u), lerp(pc[1], p1[1], u)];
    const pt = [lerp(q0[0], q1[0], u), lerp(q0[1], q1[1], u)];
    const d = `M${f(p0[0])} ${f(p0[1])} Q${f(q0[0])} ${f(q0[1])} ${f(pt[0])} ${f(pt[1])}`;
    ln(g, d, 11.5, YEL, { opacity: 0.92 });
    ln(g, d, 4.8, INK);
    if (u > 0.54) {
      const ang = Math.atan2(pt[1] - q0[1], pt[0] - q0[0]);
      const h = 16 * clamp((u - 0.54) / 0.38, 0, 1);
      const a1 = [pt[0] - Math.cos(ang - 0.56) * h, pt[1] - Math.sin(ang - 0.56) * h];
      const a2 = [pt[0] - Math.cos(ang + 0.56) * h, pt[1] - Math.sin(ang + 0.56) * h];
      const hd = `M${f(a1[0])} ${f(a1[1])} L${f(pt[0])} ${f(pt[1])} L${f(a2[0])} ${f(a2[1])}`;
      ln(g, hd, 9.5, YEL, { opacity: 0.9 });
      ln(g, hd, 4.8, INK);
    }
  }

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 15 · [OBJET HERO] — Grundgesetz · Art. 14 (b16)
   * « والمريض عندو الحق يختار لمن يخلي الأملاك من بعد الموت، وهذا حق كيحميه الدستور. »
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc16 = st.scene({ from: "b16", in: "fade", inDur: 0.26, build(c) {
    const k = X.use(c), m = M.of(c);
    const t0 = T("b16");
    const tHaq = T("b16@الحق");
    const tYkht = T("b16@يختار");
    const tAmlk = T("b16@الأملاك");
    const tHda = T("b16@وهذا");
    const tDst = T("b16@الدستور");

    k.bg();

    c.camera([
      { at: "b16", s: 0.96, cx: 540, cy: 904 },
      { at: "b16+0.01", s: 1.032, cx: 540, cy: 894, d: 3.80, ease: "lin" },
      { at: "b16@الدستور", s: 1.046, cx: 540, cy: 892, d: 0.42 },
    ]);
    c.kick("b16@الحق", 0.026, 0.42);
    c.kick("b16@الدستور", 0.048, 0.45);

    // 1. Rayons jaunes tournants + poussières lumineuses ascendantes (m.rays / m.dust)
    const raysNode = m.rays(540, 820, { n: 14, R: 620, col: YEL, op: 0.24, speed: 12.5, at: "b16+0.12" });
    raysNode.on((t, s) => {
      const tt = safeT(t, t0);
      const boost = 1 + 0.45 * E.out(prog(tt, tDst - 0.06, 0.36));
      s.o *= clamp(boost, 0, 1.45);
    });
    m.dust({ x: 260, y: 490, w: 560, h: 480 }, 20, {
      seed: 616, col: "#FFF6CC", stroke: YEL_H, r: 4.2, speed: 30, cone: true, op: 0.85,
    });

    // Éclat constitutionnel fort à tDst (الدستور) autour du sommet du faisceau
    c.sk((g, p) => {
      if (p.glow > 0.02 && AK.drawYellowGlow) {
        AK.drawYellowGlow(g, { x: 540, y: 710, rx: 145 + 34 * p.peak, ry: 92 + 22 * p.peak, opacity: p.glow });
      }
      if (p.sw > 0.01 && p.sw < 0.99 && AK.drawShockwave) {
        AK.drawShockwave(g, 540, 682, p.sw, { maxR: 158, yellow: true, rings: 2, ryRatio: 0.72, sw: 5.2 });
      }
      if (p.g1 > 0.01 && p.g1 < 0.99 && AK.drawGlint) AK.drawGlint(g, 476, 650, 24, p.g1, { yellow: true });
      if (p.g2 > 0.01 && p.g2 < 0.99 && AK.drawGlint) AK.drawGlint(g, 608, 656, 28, p.g2, { yellow: true });
      if (p.g3 > 0.01 && p.g3 < 0.99 && AK.drawGlint) AK.drawGlint(g, 540, 628, 32, p.g3, { yellow: true });
    }, (t) => {
      const tt = safeT(t, t0);
      const peak = E.out(prog(tt, tDst - 0.06, 0.36));
      return {
        glow: rnd(0.28 + 0.52 * peak + 0.08 * Math.sin(tt * 3.8), 20),
        peak: rnd(peak, 20),
        sw: rnd(prog(tt, tDst, 0.44), 20),
        g1: rnd(prog(tt, tYkht + 0.10, 0.44), 20),
        g2: rnd(prog(tt, tHda + 0.08, 0.42), 20),
        g3: rnd(prog(tt, tDst, 0.40), 20),
      };
    }, 0, 0, 1);

    // 2. Objet héros central : D.livreGrundgesetz ouvert en (540, 880), révélé à T_B16_REVEAL, masqué à BR16_AT
    const bookNode = c.sk((g, p) => {
      D.livreGrundgesetz(g, { open: p.open, glow: p.glow, foldBlock: 0, scale: 1.04, seed: 6131 });
    }, (t) => {
      const tt = safeT(t, T_B16_REVEAL);
      const settle = lerp(0.97, 1.0, E.out(prog(tt, T_B16_REVEAL, 0.24)));
      const midLift = 0.28 * E.inOut(prog(tt, tHaq, 1.8));
      const dstPeak = 0.22 * E.out(prog(tt, tDst - 0.06, 0.36));
      const shimmer = 0.04 * Math.sin(tt * 3.4);
      return {
        open: rnd(settle, 40),
        glow: rnd(clamp(0.50 + midLift + dstPeak + shimmer, 0.45, 1), 25),
      };
    }, 540, 880, 1);
    bookNode._pv = [540, 880];
    bookNode.on((t, s) => {
      const tt = safeT(t, t0);
      if (tt < T_B16_REVEAL || tt >= BR16_AT) { s.o = 0; return; }
      // Amortit le flottement vers 0 juste avant BR16_AT pour un raccord exact avec st.bridge
      const settleOut = 1 - E.inOut(prog(tt, BR16_AT - 0.22, 0.22));
      const pulse = AK.beatPulse ? AK.beatPulse(tt, [tHaq, tAmlk, tDst], 0.032, 0.30) : 1;
      s.px = 540;
      s.py = 880;
      s.y += Math.sin(tt * 2.6) * 6.5 * settleOut;
      s.s *= pulse;
    });

    // 3. Repère HUD unique centré (540, 390) · masqué à T("b17") - 0.08
    const tag = X.tag(c, "الدستور · Art. 14", "حرية المريض", {
      yellow: true, size: 42, w: 388, nextBeat: "b17", seed: 5160,
    });
    tag.on((t, s) => {
      const tt = safeT(t, t0);
      s.px = 540;
      s.py = 390;
      s.s *= AK.beatPulse ? AK.beatPulse(tt, [tHaq, tDst], 0.042, 0.28) : 1;
    });
    A.glint(c, 540, 390, 388, 62, tDst, { yellow: true, dur: 0.36 });
  } });

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 16 · [DUO / ACTION] — OLG Hamm · 2026 : marteau + glissement parcelle (b17)
   * « وهكذا فـ2026، محكمة Hamm حكمات على السيدة تسلم الأرض لـInsolvenzverwalter. »
   * Zéro clé, zéro frais de justice, BEK strictement casual (jamais scrubs).
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc17 = st.scene({ from: "b17", in: "fade", inDur: 0.24, build(c) {
    const k = X.use(c);
    const t0 = T("b17");
    const tHkm = T("b17@حكمات");
    const tSyd = T("b17@السيدة");
    const tTsl = T("b17@تسلم");
    const tIns = T("b17@Insolvenzverwalter");
    const tLiftAt = BR16_END + 0.10; // T("b17") + 0.34 (après raccord bridge)
    const tSlideEnd = tIns + 0.51;
    const tZoomAt = T("b18") - 0.18;
    const tZoomDur = Math.max(0.14, T("b18") - tZoomAt); // 0.18 s -> atteint (275, 815, 2.25) à T("b18")

    k.bg();

    // Caméra : cadrage épuré + micro-kick au verdict + zoom-in sec final sur la tête exacte de BEK (275, 815)
    c.camera([
      { at: "b17", s: 0.982, cx: 540, cy: 908 },
      { at: "b17+0.01", s: 1.016, cx: 540, cy: 902, d: 1.75, ease: "lin" },
      { at: "b17@حكمات", s: 1.034, cx: 540, cy: 900, d: 0.36 },
      { at: "b17@تسلم", s: 1.0, cx: 540, cy: 905, d: 0.62 },
      { at: tZoomAt, s: 2.25, cx: 275, cy: 815, d: tZoomDur, ease: "inOut" },
    ]);
    c.kick("b17@حكمات", 0.055, 0.40);
    c.kick("b17@تسلم", 0.025, 0.34);
    c.shake(tHkm, 11, 0.32);

    // 1. Haut-centre : buste JOLG coupé proprement au-dessus du pupitre Y = 872 (tête centrée en (540, 647))
    const jolgClip = c.clipped(280, BENCH_Y - 410, 520, 410);
    const jolgNode = pp(540, 1010, 1.0, (t) => {
      const tt = safeT(t, t0);
      const bl = rnd(blinkAt(tt, 11), 10);
      const gv = AK.poseGavelArm ? AK.poseGavelArm(tt, { tImpact: tHkm, facing: 1, view: "front" }) : { armL: [-12, 16], armR: [18, -22], torsoLean: 0, headTilt: 0 };
      const nod = AK.poseNod ? AK.poseNod(tt, { tStart: tHkm + 0.08, count: 1, period: 0.34, amp: 5.0 }) : { headTilt: 0, dy: 0 };
      const expr = tt >= tHkm - 0.05 && tt < tHkm + 0.42 ? "angry" : "focused";
      const look2 = tt < tSyd ? [0.06, 0.32] : tt < tTsl ? [-0.62, 0.44] : [0.64, 0.38];
      return Object.assign({}, P.JOLG, PP.stand, {
        view: "front",
        facing: 1,
        expr,
        blush: false,
        talk: 0,
        look2,
        armL: gv.armL,
        armR: gv.armR,
        torsoLean: rnd(gv.torsoLean || 0, 10),
        headTilt: rnd((gv.headTilt || 0) + (nod.headTilt || 0), 10),
        blink: bl,
      });
    }, jolgClip);
    jolgNode.on((t, s) => {
      const tt = safeT(t, t0);
      const sq = AK.squashPop ? AK.squashPop(tt, tHkm, 0.28, 0.05) : { sx: 1, sy: 1 };
      s.px = 540;
      s.py = BENCH_Y;
      s.sx *= sq.sx;
      s.sy *= sq.sy;
    }).on(breathe(0.6));

    // Pupitre sobre sous JOLG + D.marteauTampon({ mode: "gavel" }) ancré pile sur (540, BENCH_Y = 872)
    c.sk((g) => drawJudgeBench(g, 5172), () => ({}), 0, 0, 1);

    const gavelNode = c.sk((g, p) => {
      drawGavelSoft(g, { angle: p.ang, impact: p.imp, scale: GAVEL_SCALE, seed: 6111 }, p.hop);
    }, (t) => {
      const tt = safeT(t, BR16_END);
      // Apparition/levée douce du marteau sur HAMMER_IN_AT → HAMMER_IN_AT + HAMMER_IN_DUR (0 pop à BR16_END), puis -12° → -44° → 0° à tHkm
      const hop = E.out(prog(tt, HAMMER_IN_AT, HAMMER_IN_DUR));
      let ang = -12;
      if (tt < tHkm - 0.16) {
        ang = lerp(-12, -44, E.inOut(prog(tt, tLiftAt, Math.max(0.25, tHkm - 0.16 - tLiftAt))));
      } else if (tt < tHkm) {
        ang = lerp(-44, 0, E.in(prog(tt, tHkm - 0.16, 0.16)));
      } else if (tt < tHkm + 0.28) {
        const u = tt - tHkm;
        ang = -Math.max(0, Math.exp(-11 * u) * Math.sin(u * 26)) * 12;
      } else {
        ang = 0;
      }
      const impP = prog(tt, tHkm, 0.56);
      const imp = impP > 0 && impP < 1 ? impP : 0;
      return { ang: rnd(ang, 10), imp: rnd(imp, 25), hop: rnd(hop, 25) };
    }, 540, BENCH_Y, 1);
    gavelNode._pv = [540, BENCH_Y];
    gavelNode.on((t, s) => {
      const tt = safeT(t, t0);
      if (tt < BR16_END) { s.o = 0; return; }
      const sq = AK.squashPop ? AK.squashPop(tt, tHkm, 0.26, 0.08) : { sx: 1, sy: 1 };
      s.px = 540;
      s.py = BENCH_Y;
      s.sx *= sq.sx;
      s.sy *= sq.sy;
    });

    // 2. En bas : simple ligne de sol + BEK (casual, gauche (275, 1160)) & INS (suit, droite (788, 1160) dégagé du marteau)
    c.sk((g) => {
      ln(g, "M165 1162 L878 1162", 5.5, SHADOW, { transform: "translate(0 3)" });
      ln(g, "M165 1162 L878 1162", 3.0, INK);
    }, () => ({}), 0, 0, 1);
    k.ground(275, 1160, 138);
    k.ground(788, 1160, 138);

    // BEK (STRICTEMENT casual — JAMAIS scrubs ; tête exacte en world (275, 815) pour zoom b17 → b18)
    const bekNode = pp(275, 1160, 0.95, (t) => {
      const tt = safeT(t, t0);
      const bl = rnd(blinkAt(tt, 9), 10);
      const kDown = E.inOut(prog(tt, tHkm, 0.42));
      const kPreZoom = E.inOut(prog(tt, tZoomAt - 0.14, 0.18));
      const tilt = lerp(lerp(5, 11, kDown), 3, kPreZoom);
      const look2 = tt < tHkm ? [0.68, -0.45] : tt < tTsl ? [0.76, 0.18] : tt < tZoomAt - 0.12 ? [0.90, 0.34] : [0.42, 0.12];
      return Object.assign({}, P.BEK, PP.stand, {
        view: "three-quarter",
        facing: 1,
        expr: "worried",
        blush: false,
        talk: 0,
        look2,
        armL: mixPair([-10, 14], [-14, -76], kDown * (1 - kPreZoom * 0.4)),
        armR: mixPair([12, -14], [16, 78], kDown * (1 - kPreZoom * 0.4)),
        armLen: [0.88, 0.88],
        torsoLean: rnd(lerp(1, 4.5, kDown), 10),
        headTilt: rnd(tilt, 10),
        blink: bl,
      });
    });
    bekNode.on((t, s) => {
      const tt = safeT(t, t0);
      const sq = AK.squashPop ? AK.squashPop(tt, tHkm, 0.28, 0.055) : { sx: 1, sy: 1 };
      s.px = 275;
      s.py = 1160;
      s.sx *= sq.sx;
      s.sy *= sq.sy;
    }).on(breathe(1.2));

    // INS (suit, droite (788, 1160) — décalé pour dégager totalement la tête du manche de marteau à -44° ; IG < 895)
    const insNode = pp(788, 1160, 0.94, (t) => {
      const tt = safeT(t, t0);
      const bl = rnd(blinkAt(tt, 14), 10);
      const kReach = E.inOut(prog(tt, tTsl, 0.52));
      const nod = AK.poseNod ? AK.poseNod(tt, { tStart: tSlideEnd - 0.06, count: 1, period: 0.36, amp: 5.5 }) : { headTilt: 0, dy: 0 };
      return Object.assign({}, P.INS, PP.stand, {
        view: "three-quarter",
        facing: -1,
        expr: "focused",
        blush: false,
        talk: 0,
        look2: tt < tTsl ? [0.68, -0.42] : [0.88, 0.24],
        armL: [-10, 12],
        armR: mixPair([14, 14], [42, 24], kReach),
        armLen: [0.88, 0.88],
        torsoLean: rnd(lerp(1, 6.5, kReach), 10),
        headTilt: rnd(nod.headTilt || 0, 10),
        blink: bl,
      });
    });
    insNode.on((t, s) => {
      const tt = safeT(t, t0);
      const nod = AK.poseNod ? AK.poseNod(tt, { tStart: tSlideEnd - 0.06, count: 1, period: 0.36, amp: 5.5 }) : { dy: 0 };
      s.px = 788;
      s.py = 1160;
      s.y += nod.dy || 0;
    }).on(breathe(2.1));

    // 3. Mini-parcelle verte D.parcelleHero qui glisse de (365, 1085) vers (675, 1085) sur tTsl → tSlideEnd
    const slideDur = Math.max(0.55, tSlideEnd - tTsl);
    const parcelXAt = (tt) => lerp(365, 675, E.inOut(prog(tt, tTsl, slideDur)));

    c.sk((g, p) => {
      drawSlideTrails(g, 365, p.x, 1094, p.a);
    }, (t) => {
      const tt = safeT(t, t0);
      const sp = prog(tt, tTsl, slideDur);
      const alpha = sp <= 0 ? 0 : (sp < 0.88 ? 0.85 : lerp(0.85, 0.12, (sp - 0.88) / 0.12));
      return { x: rnd(parcelXAt(tt), 10), a: rnd(alpha, 20) };
    }, 0, 0, 1);

    const parcelNode = c.sk((g) => {
      D.parcelleHero(g, { trace: 1, fill: 1, stones: 4, size: 0.44, seed: 5171 });
    }, () => ({}), 0, 1085, 1);
    parcelNode._pv = [0, 1085];
    parcelNode.on((t, s) => {
      const tt = safeT(t, t0);
      const sp = prog(tt, tTsl, slideDur);
      const rock = sp > 0 && sp < 1 ? Math.sin(sp * Math.PI * 3) * 1.8 : 0;
      const hop = tt >= tHkm && tt < tHkm + 0.24 ? -Math.sin(prog(tt, tHkm, 0.24) * Math.PI) * 11 : 0;
      const pulse = AK.beatPulse ? AK.beatPulse(tt, [tHkm, tTsl, tIns], 0.048, 0.28) : 1;
      s.px = 0;
      s.py = 1085;
      s.x += parcelXAt(tt);
      s.y += hop + Math.sin(tt * 2.5) * 1.5;
      s.r += rock;
      s.s *= pulse;
    });

    // Petit éclat à l'arrivée de la parcelle devant INS
    c.sk((g, p) => {
      if (p.gl > 0.01 && p.gl < 0.99 && AK.drawGlint) AK.drawGlint(g, 675, 1042, 24, p.gl, { yellow: true });
    }, (t) => ({ gl: rnd(prog(safeT(t, t0), tSlideEnd - 0.04, 0.38), 20) }), 0, 0, 1);

    // 4. Repère HUD unique centré (540, 390) · masqué à T("b18") - 0.08
    const tag = X.tag(c, "OLG Hamm · 2026", "تسليم الأرض", {
      yellow: true, size: 40, w: 396, nextBeat: "b18", seed: 5170,
    });
    tag.on((t, s) => {
      const tt = safeT(t, t0);
      s.px = 540;
      s.py = 390;
      s.s *= AK.beatPulse ? AK.beatPulse(tt, [tHkm, tTsl], 0.045, 0.28) : 1;
    });
    A.glint(c, 540, 390, 396, 60, tHkm, { yellow: true, dur: 0.36 });
  } });

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 17 · [GROS PLAN VISAGE] — Flash thriller non définitif (b18)
   * « هاد الحكم ماشي نهائي، »
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc18 = st.scene({ from: "b18", in: "zoomIn", inOrigin: [540, 940], inDur: 0.22, build(c) {
    const k = X.use(c);
    const t0 = T("b18");
    const tMsh = T("b18@ماشي");
    const tNha = T("b18@نهائي");

    k.bg();

    // Caméra alignée (540, 910) -> écran (540, 940) pour raccord exact avec le zoom BEK de b17
    c.camera([
      { at: "b18", s: 1.0, cx: 540, cy: 910 },
      { at: "b18@ماشي", s: 1.032, cx: 540, cy: 906, d: 0.36 },
    ]);
    c.kick("b18@ماشي", 0.045, 0.34);
    c.shake(tMsh, 8, 0.24);

    // 1. Très gros plan visage BEK (casual, scale 2.45, blush: false) : (540, 910) → (455, 865) sur t0+0.22 → t0+0.55
    const bekHead = ph(0, 0, 2.45, (t) => {
      const tt = safeT(t, t0);
      const bl = rnd(blinkAt(tt, 7), 10);
      const shockOn = tt >= tMsh - 0.02;
      const liftEye = E.out(prog(tt, t0 + 0.25, 0.34));
      const look2 = shockOn
        ? [0.88, -0.22]
        : [rnd(lerp(0.28, 0.72, liftEye), 20), rnd(lerp(0.32, -0.18, liftEye), 20)];
      const tilt = shockOn
        ? lerp(-4, 4.5, E.out(prog(tt, tMsh, 0.24)))
        : lerp(4, -4, liftEye);
      return Object.assign({}, P.BEK, {
        view: "three-quarter",
        facing: 1,
        neck: true,
        expr: shockOn ? "shock" : "worried",
        blush: false,
        talk: 0,
        look2,
        headTilt: rnd(tilt, 10),
        blink: shockOn ? 0 : bl,
      });
    });
    bekHead.on((t, s) => {
      const tt = safeT(t, t0);
      const shift = E.inOut(prog(tt, t0 + 0.22, 0.33)); // t0+0.22 → t0+0.55
      const sq = AK.squashPop ? AK.squashPop(tt, tMsh, 0.26, 0.045) : { sx: 1, sy: 1 };
      const px = lerp(540, 455, shift);
      const py = lerp(910, 865, shift);
      s.px = px;
      s.py = py;
      s.x += px;
      s.y += py + Math.sin(tt * 3.1) * 2.2;
      s.sx *= sq.sx;
      s.sy *= sq.sy;
    });

    // 2. Énorme « ? » jaune #F8CE4E / encre en pointillés animés en (745, 765), claque à tMsh, masqué à BR18_AT
    const qNode = c.sk((g, p) => {
      drawDashedQuestion(g, p.p, p.off, 5181);
    }, (t) => {
      const tt = safeT(t, tMsh);
      return {
        p: rnd(prog(tt, tMsh, 0.38), 30),
        off: rnd((tt - t0) * 52, 4),
      };
    }, 745, 765, 1);
    qNode._pv = [745, 765];
    qNode.on((t, s) => {
      const tt = safeT(t, t0);
      if (tt < tMsh || tt >= BR18_AT) { s.o = 0; return; }
      const settleOut = 1 - E.inOut(prog(tt, BR18_AT - 0.12, 0.12));
      const pulse = AK.beatPulse ? AK.beatPulse(tt, [tMsh, tNha], 0.065, 0.24) : 1;
      s.px = 745;
      s.py = 765;
      s.r += Math.sin(tt * 6.0) * 3.0 * settleOut;
      s.s *= pulse;
    });

    // 3. Repère HUD unique pointillé (dashed: true, size: 44 — 0 frôlement overlapscan)
    const tag = X.tag(c, "نهائي؟", "غير مؤكد", {
      dashed: true, yellow: true, size: 44, subSize: 28, w: 280, nextBeat: "b19", seed: 5180,
    });
    tag.on((t, s) => {
      const tt = safeT(t, t0);
      s.px = 540;
      s.py = 390;
      s.s *= AK.beatPulse ? AK.beatPulse(tt, [tMsh, tNha], 0.055, 0.24) : 1;
    });
    A.glint(c, 540, 390, 280, 64, tNha, { yellow: true, dur: 0.26 });
  } });

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 18 · [OBJET HERO] — Cadenas géant § 32 BO-Ä (b19)
   * « وما كيعنيش أن الطبيب عندو الحق يقبل هدايا ولا ميراث من عند المرضى ديالو. »
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc19 = st.scene({ from: "b19", in: "fade", inDur: 0.22, build(c) {
    const k = X.use(c), m = M.of(c);
    const t0 = T("b19");
    const tHaq = T("b19@الحق");
    const tHdy = T("b19@هدايا");
    const tMrt = T("b19@ميراث");
    const tMrd = T("b19@المرضى");

    k.bg();

    c.camera([
      { at: "b19", s: 0.96, cx: 540, cy: 908 },
      { at: "b19+0.01", s: 1.022, cx: 540, cy: 902, d: 1.66, ease: "lin" },
      { at: "b19@هدايا", s: 1.055, cx: 540, cy: 898, d: 1.72, ease: "lin" },
    ]);
    c.kick("b19@هدايا", 0.052, 0.36);
    c.kick("b19@ميراث", 0.028, 0.30);
    c.shake(tHdy, 10, 0.30);

    // 1. Rayons jaunes tournants + poussières + onde de choc au claquage du cadenas (tHdy)
    m.rays(540, 880, { n: 14, R: 620, col: YEL, op: 0.21, speed: 12.5 });
    m.dust({ x: 220, y: 500, w: 640, h: 660 }, 18, {
      seed: 619, col: "#FFF6CC", stroke: YEL_H, r: 4.2, speed: 30, op: 0.82,
    });
    c.sk((g, p) => {
      if (p.glow > 0.02 && AK.drawYellowGlow) {
        AK.drawYellowGlow(g, { x: 540, y: 890, rx: 195 + 25 * p.lk, ry: 175 + 18 * p.lk, opacity: p.glow });
      }
      if (p.sw > 0.01 && p.sw < 0.99 && AK.drawShockwave) {
        AK.drawShockwave(g, 540, 792, p.sw, { maxR: 165, yellow: true, rings: 2, ryRatio: 0.72, sw: 5.5 });
      }
      if (p.g1 > 0.01 && p.g1 < 0.99 && AK.drawGlint) AK.drawGlint(g, 620, 774, 28, p.g1, { yellow: true });
      if (p.g2 > 0.01 && p.g2 < 0.99 && AK.drawGlint) AK.drawGlint(g, 540, 912, 26, p.g2, { yellow: true });
    }, (t) => {
      const tt = safeT(t, t0);
      const lk = E.out(prog(tt, tHdy, 0.25));
      return {
        glow: rnd(0.24 + 0.34 * lk + 0.06 * Math.sin(tt * 3.4), 20),
        lk: rnd(lk, 20),
        sw: rnd(prog(tt, tHdy, 0.44), 20),
        g1: rnd(prog(tt, tHdy + 0.02, 0.38), 20),
        g2: rnd(prog(tt, tMrt + 0.04, 0.38), 20),
      };
    }, 0, 0, 1);

    // 2. Énorme D.cadenasSanctions({ mode: "padlock", scale: 1.06 }) centré (540, 880)
    //    Révélé à BR18_END, se verrouille net à tHdy (هدايا), masqué à BR19_AT
    const padNode = c.sk((g, p) => {
      D.cadenasSanctions(g, { mode: "padlock", locked: p.locked, gift: p.gift, scale: 1.06, seed: 6141 });
    }, (t) => {
      const tt = safeT(t, BR18_END);
      const locked = E.in(prog(tt, tHdy - 0.10, 0.14)); // claque et se verrouille net sur tHdy
      return {
        locked: rnd(locked, 30),
        gift: 1,
      };
    }, 540, 880, 1);
    padNode._pv = [540, 880];
    padNode.on((t, s) => {
      const tt = safeT(t, t0);
      if (tt < BR18_END || tt >= BR19_AT) { s.o = 0; return; }
      const unlocked = 1 - E.out(prog(tt, tHdy - 0.08, 0.16));
      const settleOut = 1 - E.inOut(prog(tt, BR19_AT - 0.18, 0.18));
      const sq = AK.squashPop ? AK.squashPop(tt, tHdy, 0.30, 0.085) : { sx: 1, sy: 1 };
      const pulse = AK.beatPulse ? AK.beatPulse(tt, [tHaq, tHdy, tMrt, tMrd], 0.036, 0.28) : 1;
      s.px = 540;
      s.py = 880;
      s.r += Math.sin(tt * 2.8) * 2.4 * unlocked * settleOut;
      s.y += Math.sin(tt * 2.5) * 5.5 * settleOut;
      s.sx *= sq.sx * pulse;
      s.sy *= sq.sy * pulse;
    });

    // 3. Repère HUD unique centré (540, 390) · masqué à T("b20") - 0.08
    const tag = X.tag(c, "§ 32 BO-Ä", "ممنوع على الطبيب", {
      yellow: true, size: 42, w: 320, nextBeat: "b20", seed: 5190,
    });
    tag.on((t, s) => {
      const tt = safeT(t, t0);
      s.px = 540;
      s.py = 390;
      s.s *= AK.beatPulse ? AK.beatPulse(tt, [tHdy, tMrt], 0.048, 0.28) : 1;
    });
    A.glint(c, 540, 390, 320, 62, tHdy, { yellow: true, dur: 0.36 });
  } });

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 19 · [SPLIT / CONTRASTE] — Sanctions NRW : ≤ 100.000 € | Approbation (b20)
   * « حيت فـNRW، الطبيب اللي كيخالف هاد القواعد يقدر يتعرض لغرامة حتى لـ100 ألف أورو،
   *   فالحالات الخطيرة، يقدر يخسر حتى الـApprobation ديالو. »
   * Mouvement continu dès BR19_END → tCash (m.rays, m.dust, dérive caméra, déploiement volets, flottement).
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc20 = st.scene({ from: "b20", in: "splitOpen", splitAxis: "x", splitAt: 540, inDur: 0.32, build(c) {
    const k = X.use(c), m = M.of(c);
    const t0 = T("b20");
    const tGrm = T("b20@لغرامة");
    const tCash = tGrm + 0.56;          // « لـ100 » = T("b20@لغرامة") + 0.56 (jamais de cue tout-chiffres !)
    const tEur = T("b20@أورو");
    const tKht = T("b20@الخطيرة");
    const tApp = T("b20@Approbation");
    const tCrack = tApp - 0.20;         // fissure zigzag T("b20@Approbation") - 0.20 → tApp
    const tGlideAt = T("b21") - 0.63;   // glissement diplôme (728,860) -> (540,665) sur tGlideAt → BR20_AT
    const tGlideDur = BR20_AT - tGlideAt; // 0.49 s

    k.bg();

    // Dérive caméra continue (s: 0.96 → 1.04) pour garantir mouvement.mjs ≥ 15 % dès BR19_END → tCash
    c.camera([
      { at: "b20", s: 0.96, cx: 540, cy: 905 },
      { at: "b20+0.01", s: 1.004, cx: 534, cy: 900, d: 2.30, ease: "lin" },
      { at: "b20@لغرامة", s: 1.026, cx: 530, cy: 896, d: 1.15 },
      { at: "b20@الخطيرة", s: 1.038, cx: 546, cy: 894, d: 1.05 },
      { at: tGlideAt, s: 1.005, cx: 540, cy: 882, d: tGlideDur },
    ]);
    c.kick(tCash, 0.036, 0.36);
    c.kick("b20@أورو", 0.032, 0.34);
    c.kick(tCrack, 0.056, 0.38);
    c.shake(tCrack, 13, 0.36);

    // 1. Mouvement de fond continu : rayons tournants + poussières + micro-formes + 2 volets split
    const rays20 = m.rays(540, 860, { n: 14, R: 660, col: YEL, op: 0.20, speed: 14.5 });
    rays20.on((t, s) => {
      const tt = safeT(t, t0);
      s.o *= 1 - E.inOut(prog(tt, tGlideAt, 0.32));
    });
    m.dust({ x: 145, y: 490, w: 760, h: 720 }, 22, {
      seed: 620, col: "#FFF6CC", stroke: YEL_H, r: 4.4, speed: 34, op: 0.84,
    });
    m.shapes({
      seed: 621, pts: [[172, 548], [862, 548], [172, 1172], [862, 1172]], op: 0.56,
    });

    // Volets split subtils + axe vertical central X = 540 animé en continu
    const splitBg = c.sk((g, p) => {
      const dep = E.out(p.dep);
      const fadeOut = 1 - E.inOut(p.out);
      if (fadeOut <= 0.01) return;
      const grp = el("g", { opacity: f(fadeOut) }, g);
      const wL = lerp(40, 368, dep);
      const wR = lerp(40, 344, dep);
      // Panneau gauche (amende) et panneau droit (Approbation) strictement dans X ∈ [156, 892]
      el("rect", {
        x: f(532 - wL), y: 530, width: f(wL), height: 632, rx: 18,
        fill: CREAM, stroke: WARM, "stroke-width": 2.2, opacity: 0.84,
      }, grp);
      el("rect", {
        x: 548, y: 530, width: f(wR), height: 632, rx: 18,
        fill: "#FFFBF0", stroke: YEL_H, "stroke-width": 2.2, opacity: 0.84,
      }, grp);
      // Axe vertical central X = 540 (prolongement direct de la fente de serrure b19 → b20)
      ln(grp, "M540 482 L540 1236", 8.5, YEL, { opacity: 0.72 });
      ln(grp, "M540 482 L540 1236", 3.4, INK, {
        "stroke-dasharray": "18 10",
        "stroke-dashoffset": f(-p.off),
      });
    }, (t) => {
      const tt = safeT(t, t0);
      return {
        dep: rnd(prog(tt, t0 + 0.08, 1.35), 25),
        out: rnd(prog(tt, tGlideAt, 0.34), 25),
        off: rnd((tt - t0) * 44, 4),
      };
    }, 0, 0, 1);
    void splitBg;

    // 2. Volet gauche (318, 860) : D.cadenasSanctions({ mode: "cash" }) — cascade sur tCash → tCash + 0.84
    const cashNode = c.sk((g, p) => {
      D.cadenasSanctions(g, { mode: "cash", stack: p.stack, scale: 0.88, seed: 6142 });
    }, (t) => {
      const tt = safeT(t, t0);
      // Mise en place nette dès BR19_END → tCash (2 premiers billets + pastille solides), puis cascade 0.34 → 1 sur tCash → tCash + 0.84
      const pre = lerp(0.18, 0.34, E.inOut(prog(tt, BR19_END, tCash - BR19_END)));
      const main = lerp(0.34, 1.0, E.out(prog(tt, tCash, 0.84)));
      return { stack: rnd(tt < tCash ? pre : main, 30) };
    }, 318, 860, 1);
    cashNode._pv = [318, 860];
    cashNode.on((t, s) => {
      const tt = safeT(t, t0);
      const ent = E.out(prog(tt, t0 + 0.12, 0.55));
      const fadeOut = 1 - E.inOut(prog(tt, tGlideAt, 0.34));
      const pulse = AK.beatPulse ? AK.beatPulse(tt, [tGrm, tCash, tEur], 0.048, 0.28) : 1;
      s.px = 318;
      s.py = 860;
      s.o *= clamp(ent * 3, 0, 1) * fadeOut;
      s.x += lerp(-36, 0, ent);
      s.y += Math.sin(tt * 2.6 + 0.4) * 7.5;
      s.r += Math.sin(tt * 1.9) * 2.0;
      s.s *= pulse;
    });

    // 3. Volet droit (728, 860) : D.cadenasSanctions({ mode: "diploma" })
    //    Fissure zigzag tCrack → tApp, puis glisse vers (540, 665) sur tGlideAt → BR20_AT (masqué à BR20_AT)
    const dipNode = c.sk((g, p) => {
      D.cadenasSanctions(g, { mode: "diploma", crack: p.crack, split: 0, scale: 0.85, seed: 6141 });
    }, (t) => {
      const tt = safeT(t, t0);
      return { crack: rnd(prog(tt, tCrack, 0.20), 30) };
    }, 0, 0, 1);
    dipNode.on((t, s) => {
      const tt = safeT(t, t0);
      if (tt >= BR20_AT) { s.o = 0; return; }
      const ent = E.out(prog(tt, t0 + 0.18, 0.58));
      const gl = E.inOut(prog(tt, tGlideAt, tGlideDur));
      const settle = 1 - gl;
      const cx = lerp(728, 540, gl);
      const cy = lerp(860, 665, gl);
      const kScale = lerp(1.0, DIPLOMA_GLIDE_SCALE / 0.85, gl);
      const sq = AK.squashPop ? AK.squashPop(tt, tCrack, 0.28, 0.065) : { sx: 1, sy: 1 };
      const pulse = AK.beatPulse ? AK.beatPulse(tt, [tKht, tApp], 0.042, 0.28) : 1;
      s.px = cx;
      s.py = cy;
      s.o *= clamp(ent * 3, 0, 1);
      s.x += cx + lerp(36, 0, ent) * settle;
      s.y += cy + Math.sin(tt * 2.4 + 1.9) * 7.5 * settle;
      s.r += Math.sin(tt * 1.8 + 1.1) * 2.2 * settle;
      s.s *= kScale * pulse;
      s.sx *= sq.sx;
      s.sy *= sq.sy;
    });

    // Étincelles & onde de choc sur la pile de billets (tEur) et sur la fissure du diplôme (tCrack)
    c.sk((g, p) => {
      if (p.gCash > 0.01 && p.gCash < 0.99 && AK.drawGlint) AK.drawGlint(g, 318, 760, 26, p.gCash, { yellow: true });
      if (p.sw > 0.01 && p.sw < 0.99 && AK.drawShockwave) {
        AK.drawShockwave(g, 728, 860, p.sw, { maxR: 145, yellow: true, rings: 2, ryRatio: 0.78, sw: 5.2 });
      }
      if (p.sp > 0.01 && p.sp < 0.99 && AK.drawInkSparks) {
        AK.drawInkSparks(g, 728, 860, p.sp, { count: 10, maxR: 112, yellow: true, seed: 623, sw: 3.8 });
      }
    }, (t) => {
      const tt = safeT(t, t0);
      return {
        gCash: rnd(prog(tt, tEur, 0.40), 20),
        sw: rnd(prog(tt, tCrack, 0.44), 20),
        sp: rnd(prog(tt, tCrack, 0.36), 20),
      };
    }, 0, 0, 1);

    // 4. Repère HUD unique centré (540, 390) · masqué à T("b21") - 0.08
    const tag = X.tag(c, "NRW · العقوبات", "≤ 100.000 € · Approbation", {
      yellow: true, size: 42, w: 384, nextBeat: "b21", seed: 5200,
    });
    tag.on((t, s) => {
      const tt = safeT(t, t0);
      s.px = 540;
      s.py = 390;
      s.s *= AK.beatPulse ? AK.beatPulse(tt, [tCash, tEur, tCrack, tApp], 0.044, 0.28) : 1;
    });
    A.glint(c, 540, 390, 384, 62, tEur, { yellow: true, dur: 0.36 });
    A.glint(c, 540, 390, 384, 62, tApp, { yellow: true, dur: 0.36 });
  } });

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 20 · [GROS PLAN VISAGE] — Question finale + photo originale intacte + 3 bustes (b21)
   * « شنو الرأي ديالك؟ طبيب، l'infirmier، ولا l'aide-soignant…
   *   واش عندو الحق أنه يورث من المريض ديالو؟ خلي ليا الرأي ديالك فشي تعليق. »
   * Note : #brand est déjà fondu à 0 dès T("b21") (et restauré si t < T("b21")) par story.js.
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc21 = st.scene({
    from: "b21",
    in: "iris",
    inOrigin: (t, sc) => {
      const pt = sc.worldToScreen(540, 665, t);
      return [pt.x, pt.y];
    },
    inDur: 0.36,
    build(c) {
      const k = X.use(c), m = M.of(c);
      const t0 = T("b21");
      const tDylk = T("b21@ديالك");
      const tMed = T("b21@طبيب");
      const tInf = T("b21@infirmier");
      const tAzu = T("b21@soignant");
      const tYrt = T("b21@يورث");
      const tKhl = T("b21@خلي");
      const tArr = t0 + 5.99;               // T("b21") + 5.99 (synchro glint_chime / فشي تعليق)
      const tTlq = T("b21@تعليق");

      k.bg();

      c.camera([
        { at: "b21", s: 0.99, cx: 540, cy: 915 },
        { at: "b21@واش", s: 1.005, cx: 540, cy: 912, d: 1.40 },
        { at: "b21@تعليق", s: 1.015, cx: 540, cy: 910, d: 0.45 },
      ]);
      c.kick("b21@ديالك", 0.022, 0.36);
      c.kick("b21@يورث", 0.026, 0.36);
      c.kick("b21@تعليق", 0.028, 0.34);

      // 1. Rayons jaunes doux & poussières dorées derrière le médaillon original
      m.rays(540, 665, { n: 14, R: 460, col: YEL, op: 0.15, speed: 5.5 });
      m.dust({ x: 185, y: 465, w: 710, h: 660 }, 14, {
        seed: 622, col: "#FFF6CC", stroke: YEL_H, r: 3.4, speed: 14, op: 0.72,
      });

      // 2. Haut-centre (540, 665, r = 148) : photo originale intacte de Yassine (0 Nano Banana !)
      const portrait = X.portraitMedallion(c, 540, 665, 148, {
        traceAt: "b21+0.20",
        sparkleAt: ["b21+0.41", "b21+5.99"],
        badge: "@dr.aguilo",
        online: true,
        float: 5,
        seed: 891,
      });
      portrait.on((t, s) => {
        const tt = safeT(t, t0);
        s.px = 540;
        s.py = 665;
        s.s *= AK.beatPulse ? AK.beatPulse(tt, [tDylk, tYrt, tTlq], 0.036, 0.28) : 1;
      });

      // 3. Dessous (Y = 1045, world X = 245 / 502 / 758 — strictement dans [110, 900] sous st.view 1.10×) :
      //    3 médaillons-bustes vectoriels poppant au mot exact (tMed / tInf / tAzu)
      const trio = [
        {
          idx: 0, cast: P.MEDG, outfitKind: "coat",
          x: 245, y: 1045, r: 84, label: "طبيب", badgeW: 136, yellow: true,
          at: tMed, view: "three-quarter", facing: 1, baseTilt: 3.2,
          blinkSeed: 6, seed: 5211, t0, tYrt, tKhl, tTlq,
          lookFn: (tt) => (tt < tKhl ? [0.66, -0.42] : [0.10, -0.05]),
        },
        {
          idx: 1, cast: P.PF1, outfitKind: "scrubs",
          x: 502, y: 1045, r: 84, label: "l'infirmier", badgeW: 160, yellow: false,
          at: tInf, view: "front", facing: 1, baseTilt: -2.8,
          blinkSeed: 11, seed: 5212, t0, tYrt, tKhl, tTlq,
          lookFn: (tt) => (tt < tKhl ? [0.16, -0.48] : [0.0, -0.04]),
        },
        {
          idx: 2, cast: P.AZU, outfitKind: "scrubs",
          x: 758, y: 1045, r: 84, label: "l'aide-soignant", badgeW: 188, yellow: true,
          at: tAzu, view: "three-quarter", facing: -1, baseTilt: -3.2,
          blinkSeed: 15, seed: 5213, t0, tYrt, tKhl, tTlq,
          lookFn: (tt) => (tt < tKhl ? [0.66, -0.42] : [0.10, -0.05]),
        },
      ];
      trio.forEach((cfg) => buildBustMedallion(c, cfg));

      // 4. Flèche courbe jaune tracée au trait à tArr vers la zone commentaires (c.hud, X ≤ 870, Y ≤ 1280)
      const commentArr = c.sk((g, p) => drawCommentArrow(g, p.p), (t) => ({
        p: rnd(prog(safeT(t, t0), tArr, 0.34), 28),
      }), 0, 0, 1, 0, c.hud);
      commentArr.on((t, s) => {
        const tt = safeT(t, t0);
        if (tt < tArr) { s.o = 0; return; }
        const u = Math.max(0, tt - (tArr + 0.34));
        const nudge = u > 0 ? 2.6 * Math.sin(u * 7.5) : 0;
        s.px = 810;
        s.py = 1258;
        s.x += nudge;
        s.y += nudge * 0.45;
      });

      // 5. Repère HUD unique centré (540, 390) · masqué à X.SUM_AT - 0.08
      const tag = X.tag(c, "شنو الرأي ديالك؟", null, {
        yellow: true, size: 46, w: 416, hideAt: T(X.SUM_AT) - 0.08, seed: 5210,
      });
      tag.on((t, s) => {
        const tt = safeT(t, t0);
        s.px = 540;
        s.py = 390;
        s.s *= AK.beatPulse ? AK.beatPulse(tt, [tDylk, tYrt, tKhl], 0.044, 0.28) : 1;
      });
      A.glint(c, 540, 390, 416, 66, tDylk, { yellow: true, dur: 0.38 });
      A.glint(c, 540, 390, 416, 66, tKhl, { yellow: true, dur: 0.36 });
    },
  });

  /* ═════════════════════════════════════════════════════════════════════════════════════════════
   * RELAIS / MATCH-CUTS (st.bridge · brEnd = T(nextBeat) + inDur exact) + FLASH FINAL Sc. 21
   * ═════════════════════════════════════════════════════════════════════════════════════════════ */

  // 1. Relais b16 → b17 (BR16_AT → BR16_END) : livre Grundgesetz se referme → fondu croisé p∈[0.58,1] vers socle marteauTampon (540, 872) + levée douce du marteau (HAMMER_IN_AT → HAMMER_IN_AT + HAMMER_IN_DUR)
  st.bridge({
    at: BR16_AT,
    dur: BR16_DUR,
    draw(g, p, t) {
      const q = E.inOut(p);
      const p0 = sc16.worldToScreen(540, 880, t);
      const p1 = sc17.worldToScreen(540, BENCH_Y, t);
      const cx = lerp(p0.x, p1.x, q);
      const cy = lerp(p0.y, p1.y, q);
      const sc = lerp(p0.s * 1.04, p1.s * GAVEL_SCALE, q);
      const xf = E.inOut(clamp((p - 0.58) / 0.42, 0, 1));
      const bookOp = 1 - xf;

      if (bookOp > 0.01) {
        const bWrap = el("g", {
          transform: `translate(${f(cx)} ${f(cy)}) scale(${sc.toFixed(4)})`,
          opacity: f(bookOp),
        }, g);
        D.livreGrundgesetz(bWrap, {
          open: 1 - q,
          glow: (1 - p) * 0.5,
          foldBlock: q,
          scale: 1,
          seed: 6131,
        });
      }

      if (xf > 0.01) {
        const hamOp = E.out(prog(t, HAMMER_IN_AT, HAMMER_IN_DUR));
        const gWrap = el("g", {
          transform: `translate(${f(cx)} ${f(cy)}) scale(${sc.toFixed(4)})`,
          opacity: f(xf),
        }, g);
        drawGavelSoft(gWrap, { angle: -12, impact: 0, scale: 1, seed: 6111 }, hamOp);
      }
    },
  });

  // 2. Relais b17 → b18 : géré par le zoom caméra continu (cx: 275, cy: 815, s: 1.0 → 2.25) + zoomIn b18.

  // 3. Relais b18 → b19 (BR18_AT → BR18_END) : « ? » pointillé → anse métallique + corps jaune du cadenas
  st.bridge({
    at: BR18_AT,
    dur: BR18_DUR,
    draw(g, p, t) {
      const q = E.inOut(p);
      const p0 = sc18.worldToScreen(745, 765, t);
      const p1 = sc19.worldToScreen(540, 880, t);
      const cx = lerp(p0.x, p1.x, q);
      const cy = lerp(p0.y, p1.y, q);
      const sc = lerp(p0.s * 1.0, p1.s * 1.06, q);
      const wrap = el("g", { transform: `translate(${f(cx)} ${f(cy)}) scale(${sc.toFixed(4)})` }, g);
      drawQuestionToPadlockMorph(wrap, p, (t - BR18_AT) * 52, 6141);
    },
  });

  // 4. Relais b19 → b20 (BR19_AT → BR19_END) : fente verticale de la serrure → axe vertical splitOpen X = 540
  st.bridge({
    at: BR19_AT,
    dur: BR19_DUR,
    draw(g, p, t) {
      const padPt = sc19.worldToScreen(540, 880, t);
      const keyPt = sc19.worldToScreen(540, 880 + 30 * 1.06, t);
      const topPt = sc20.worldToScreen(540, 482, t);
      const botPt = sc20.worldToScreen(540, 1236, t);

      // Effacement doux du cadenas sur le premier quart pendant que la fente s'étire
      const padOp = clamp(1 - p / 0.28, 0, 1);
      if (padOp > 0.01) {
        const pg = el("g", {
          transform: `translate(${f(padPt.x)} ${f(padPt.y)}) scale(${(padPt.s * 1.06).toFixed(4)})`,
          opacity: f(padOp),
        }, g);
        D.cadenasSanctions(pg, { mode: "padlock", locked: 1, gift: 1, scale: 1, seed: 6141 });
      }

      // Étirement vertical de la fente lumineuse en axe complet Y 460..1260 sur X = 540
      const stretch = E.inOut(clamp(p / 0.56, 0, 1));
      const railFade = clamp(1 - (p - 0.78) / 0.22, 0, 1);
      const xAxis = lerp(keyPt.x, 540, stretch);
      const yTop = lerp(keyPt.y - 16 * padPt.s, topPt.y, stretch);
      const yBot = lerp(keyPt.y + 72 * padPt.s, botPt.y, stretch);

      const rg = el("g", { opacity: f(railFade) }, g);
      ln(rg, `M${f(xAxis)} ${f(yTop)} L${f(xAxis)} ${f(yBot)}`, lerp(14, 9.5, stretch), YEL, { opacity: 0.85 });
      ln(rg, `M${f(xAxis)} ${f(yTop)} L${f(xAxis)} ${f(yBot)}`, lerp(5.6, 3.6, stretch), INK);
      if (stretch < 0.7) {
        el("circle", {
          cx: f(xAxis), cy: f(keyPt.y), r: f(lerp(18, 4, stretch / 0.7)),
          fill: INK, opacity: f(1 - stretch / 0.7),
        }, rg);
      }
    },
  });

  // 5. Relais b20 → b21 (BR20_AT → BR20_END) : diplôme fissuré centré sur (540, 665) s'écarte pendant l'iris b21
  st.bridge({
    at: BR20_AT,
    dur: BR20_DUR,
    draw(g, p, t) {
      const p20 = sc20.worldToScreen(540, 665, t);
      const p21 = sc21.worldToScreen(540, 665, t);
      const align = E.inOut(clamp(p / 0.28, 0, 1)); // centré pile sur b21 dès T("b21")
      const cx = lerp(p20.x, p21.x, align);
      const cy = lerp(p20.y, p21.y, align);
      const sc = lerp(p20.s * DIPLOMA_GLIDE_SCALE, p21.s * DIPLOMA_SPLIT_SCALE, E.out(p));

      // Anneau iris jaune accompagnant l'ouverture sur la photo originale de Yassine
      const irisP = clamp((p - 0.28) / 0.72, 0, 1);
      if (irisP > 0.01 && irisP < 0.96) {
        const ir = lerp(38, 440, E.out(irisP));
        el("circle", {
          cx: f(p21.x), cy: f(p21.y), r: f(ir),
          fill: "none", stroke: YEL, "stroke-width": f(lerp(16, 4, irisP)),
          opacity: f(0.88 * (1 - irisP)),
        }, g);
      }

      // Les 2 moitiés fissurées du diplôme s'écartent gauche/droite puis s'effacent proprement aux bords
      const dipOp = clamp(1 - (p - 0.76) / 0.24, 0, 1);
      if (dipOp > 0.01) {
        const wrap = el("g", {
          transform: `translate(${f(cx)} ${f(cy)}) scale(${sc.toFixed(4)})`,
          opacity: f(dipOp),
        }, g);
        D.cadenasSanctions(wrap, {
          mode: "diploma",
          crack: 1,
          split: E.out(p),
          scale: 1,
          seed: 6141,
        });
      }
    },
  });

  // Note : le flash blanc vers l'affiche finale 5×4 (Sc. 21, st.summary) est déjà posé dans story.js.
});
