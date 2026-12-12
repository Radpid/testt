/* scenes-3.js — PARTIE 3 · AKTE 10 v5 « الأرض للطبيب » (Scènes 9 à 14 : b9, b11, b12, b13, b14, b15)
 * Refonte 100 % dessin au trait (rough.js + SVG pur) — 0 image externe, 0 rouge/rose, blush: false partout.
 * Synchronisation 100 % relative à T("bN") / T("bN@mot") / T("bN@end") (zéro seconde absolue codée en dur).
 * Alternance cinématographique stricte + 6 relais/transitions :
 *   - Sc. 9  (b9)  [GROS PLAN VISAGE]  : PAT1 calme/grave + D.sablierTemps → relais b9→b11 (sablier → pivot horloge)
 *   - Sc. 10 (b11) [OBJET HERO]        : D.horlogeFigee r=250 pure, 5 crans puis gel gris à T("b11@end")+0.42 + silence → rupture sèche b11→b12
 *   - Sc. 11 (b12) [GROS PLAN VISAGE]  : MED choc+sueur + D.malletteFaillite crache 6 factures € → relais b12→b13 (mallette → main INS)
 *   - Sc. 12 (b13) [DUO / ACTION]      : INS + 3 créanciers vs BEK (casual) + mini D.parcelleHero → zoom-in continu sur tête BEK
 *   - Sc. 13 (b14) [GROS PLAN VISAGE]  : BEK refus → soulagement + 2 tampons LG Bielefeld ✓ / OLG Hamm ✓ + cadeau barré ✗ → relais b14→b15
 *   - Sc. 14 (b15) [SPLIT / CONTRASTE] : D.balanceBGH ruban tranché + bascule -14° → +24° → relais b15→b16 (colonne → reliure Grundgesetz)
 * Pur déterministe en t (0 hasard / horloge système), garde t < 0 dans chaque c.sk, zone IG X ∈ [110..900], Y ∈ [285..1310].
 */
(window.EP_PARTS = window.EP_PARTS || []).push(function (X) {
  "use strict";
  const {
    st, T, E, prog, lerp, clamp, el, U, MAT, INK, PP, D, M, AK,
    P, blinkAt, rnd, pp, ph, tag, aides: A,
  } = X;

  const f = (v) => Math.round(v * 10) / 10;
  const safeT = (t) => (Number.isFinite(t) && t >= 0 ? t : 0);
  const findScene = (fromId) => st.scenes.find((s) => s.def && s.def.from === fromId);

  // Palette stricte v5 (0 rouge, 0 rose)
  const YEL = "#F8CE4E";
  const YEL_H = "#DAA824";
  const YEL_SOFT = "#FDF4CE";
  const PAPER = "#F7F7F1";
  const WHITE = "#FFFFFF";
  const DARK = "#3A3A37";
  const CHAR = "#555350";
  const MUTED = "#6B686B";
  const MID = "#8C8984";
  const WARM = "#CFCBC4";
  const SOFT_GREY = "#E6E4DD";
  const LIGHT = "#EFEFE8";
  const SH = "#D8D5CE";

  // Compteur déterministe local pour clipPath
  let clipUid = 0;
  const mkClip = (c, x, y, w, h, parent) => {
    const id = "s3clip_" + (++clipUid);
    const cp = el("clipPath", { id }, c.stage.defs);
    el("rect", { x: f(x), y: f(y), width: f(w), height: f(h) }, cp);
    return el("g", { "clip-path": `url(#${id})` }, parent || c.cam);
  };

  const ln = (g, d, sw, col, extra) => el("path", Object.assign({
    d, fill: "none", stroke: col || INK,
    "stroke-width": sw != null ? sw : 2.4,
    "stroke-linecap": "round", "stroke-linejoin": "round",
  }, extra), g);

  // Onde de choc + éclats d'encre & jaune déterministes (0 rouge)
  const impactBurst = (c, at, x, y, o = {}, parent) => {
    const a = typeof at === "number" ? at : T(at);
    const dur = o.dur || 0.40;
    const pNode = parent && parent.g ? parent.g : (parent || c.cam);
    const n = c.sk((g, stP) => {
      if (stP.p <= 0.005 || stP.p >= 0.995) return;
      if (AK.drawShockwave) {
        AK.drawShockwave(g, 0, 0, stP.p, {
          maxR: o.maxR || 120,
          yellow: o.yellow !== false,
          rings: o.rings || 2,
          ryRatio: o.ryRatio != null ? o.ryRatio : 1,
          sw: o.sw || 4.8,
        });
      }
      if (AK.drawInkSparks) {
        AK.drawInkSparks(g, 0, 0, stP.p, {
          count: o.count != null ? o.count : 9,
          maxR: o.sparkR || Math.round((o.maxR || 120) * 0.85),
          yellow: o.yellow !== false,
          seed: o.seed || 41,
          sw: o.sparkSw || 3.4,
        });
      }
    }, (t) => {
      if (t < 0 || t < a || t >= a + dur) return { p: 0 };
      return { p: rnd(prog(t, a, dur), 24) };
    }, x, y, 1, 0, pNode);
    n.on((t, s) => { if (t < a || t >= a + dur) s.o = 0; });
    return n;
  };

  // Ligne de sol épurée dessinée à la main (b13)
  const drawCleanGround = (c, y, x0 = 130, x1 = 870, seed = 6301) => {
    const g = el("g");
    const C = U.ctx(g, seed, false, 1);
    el("ellipse", { cx: f((x0 + x1) / 2), cy: f(y + 10), rx: f((x1 - x0) * 0.46), ry: 12, fill: LIGHT, opacity: 0.9 }, g);
    U.stroke(C, "gndMain", `M${f(x0)} ${f(y)} Q${f((x0 + x1) / 2)} ${f(y - 3)} ${f(x1)} ${f(y)}`, { sw: 3.0, stroke: INK, r: 0.65 });
    U.stroke(C, "gndSub", `M${f(x0 + 60)} ${f(y + 12)} L${f(x1 - 70)} ${f(y + 12)}`, { sw: 1.5, stroke: WARM, r: 0.45 });
    return c.node(g);
  };

  // Silhouette grise sobre de créancier anonyme en costume (b13, 0 visage, 0 rouge)
  const drawCreditorSil = (g, o = {}) => {
    const sc = o.s != null ? o.s : 1;
    const nod = o.nod || 0;
    const root = el("g", { transform: `scale(${sc.toFixed(3)})`, opacity: o.op != null ? o.op : 0.48 }, g);
    const C = U.ctx(root, o.seed || 6341, false, 1);
    const bodyD = "M-34 0 L-31 -112 Q-30 -136 -13 -142 L0 -135 L13 -142 Q30 -136 31 -112 L34 0 Z";
    U.shape(C, "cb", bodyD, MAT.mid, { sw: 2.2, stroke: CHAR, r: 0.5 });
    ln(root, "M-12 -141 L-4 -98 L0 -110 L4 -98 L12 -141", 1.7, CHAR);
    el("polygon", { points: "-3.5,-135 3.5,-135 5,-88 0,-77 -5,-88", fill: CHAR, opacity: 0.7 }, root);
    const hg = el("g", { transform: `translate(0 -144) rotate(${f(nod)})` }, root);
    el("rect", { x: -8, y: -11, width: 16, height: 16, rx: 5, fill: MID, stroke: CHAR, "stroke-width": 1.6 }, hg);
    U.shape(C.sub(hg), "ch", "M-24 -40 A24 29 0 1 1 24 -40 A24 29 0 1 1 -24 -40 Z", MAT.grey, { sw: 2.2, stroke: CHAR, r: 0.45 });
  };

  // Icône vectorielle pure : petit paquet cadeau barré d'une croix noire ✗ (b14, 0 texte, 0 rouge)
  const drawCrossedGift = (g, o = {}) => {
    const crossP = clamp(o.cross != null ? o.cross : 1, 0, 1);
    const C = U.ctx(g, o.seed || 6411, false, 1);
    // Ombre au sol
    el("ellipse", { cx: 4, cy: 46, rx: 56, ry: 9, fill: SH, opacity: 0.8 }, g);
    // Boîte + couvercle (blanc/gris chaud/ruban anthracite, 0 rouge/rose)
    const boxD = U.rrect(-46, -22, 92, 62, 7);
    const lidD = U.rrect(-52, -38, 104, 20, 6);
    el("path", { d: boxD, fill: SH, transform: "translate(5 6)" }, g);
    U.shape(C, "gb", boxD, MAT.white, { sw: 2.8, r: 0.65 });
    U.shape(C, "gl", lidD, MAT.light || { base: LIGHT, hatch: WARM, gap: 6.5, fw: 1.0 }, { sw: 2.8, r: 0.65 });
    // Rubans + nœud papillon sobre
    el("rect", { x: -9, y: -38, width: 18, height: 78, fill: CHAR, stroke: INK, "stroke-width": 1.8 }, g);
    el("rect", { x: -46, y: 4, width: 92, height: 14, fill: CHAR, stroke: INK, "stroke-width": 1.8 }, g);
    U.shape(C, "bL", "M-2 -38 C-28 -64 -42 -44 -18 -36 Z", MAT.mid, { sw: 2.3, r: 0.55 });
    U.shape(C, "bR", "M2 -38 C28 -64 42 -44 18 -36 Z", MAT.mid, { sw: 2.3, r: 0.55 });
    el("circle", { cx: 0, cy: -38, r: 6.8, fill: YEL, stroke: INK, "stroke-width": 2.0 }, g);
    // Grande croix noire ✗ tracée en 2 traits avec halo papier
    if (crossP > 0.01) {
      const p1 = E.out(clamp(crossP * 2, 0, 1));
      const p2 = E.out(clamp((crossP - 0.45) / 0.55, 0, 1));
      const d1 = `M-58 -48 L${f(lerp(-58, 58, p1))} ${f(lerp(-48, 46, p1))}`;
      ln(g, d1, 11.5, PAPER, { opacity: 0.9 });
      ln(g, d1, 6.6, INK);
      if (p2 > 0.01) {
        const d2 = `M58 -48 L${f(lerp(58, -58, p2))} ${f(lerp(-48, 46, p2))}`;
        ln(g, d2, 11.5, PAPER, { opacity: 0.9 });
        ln(g, d2, 6.6, INK);
      }
    }
  };

  // Fenêtres 100 % relatives à T("bN") des relais/transitions (brEnd = T(nextBeat) + inDur)
  const T_B9 = T("b9");
  const T_B11 = T("b11");
  const T_B11_END = T("b11@end");
  const T_B11_STOP = T_B11_END + 0.42; // tac_final : arrêt net caméra + gel gris
  const T_B12 = T("b12");
  const T_B13 = T("b13");
  const T_B14 = T("b14");
  const T_B15 = T("b15");
  const T_B16 = T("b16");

  const BR7_END  = T_B9 + 0.26;                       // brEnd du relais b7 → b9 (inDur sc9 = 0.26)
  const BR9_AT   = T_B11 - 0.12, BR9_DUR  = 0.46, BR9_END  = BR9_AT + BR9_DUR;   // T("b11") + 0.34
  const BR12_AT  = T_B13 - 0.10, BR12_DUR = 0.34, BR12_END = BR12_AT + BR12_DUR; // T("b13") + 0.24
  const BR14_AT  = T_B15 - 0.12, BR14_DUR = 0.44, BR14_END = BR14_AT + BR14_DUR; // T("b15") + 0.32
  const BR15_AT  = T_B16 - 0.14, BR15_DUR = 0.40, BR15_END = BR15_AT + BR15_DUR; // T("b16") + 0.26

  // Horloge b11 : 5 crans mécaniques relatifs à T("b11") (+0.07, +0.59, +1.11, +1.63, +2.11) + tac_final figé net à T_B11_STOP
  const CLOCK_TICKS = [
    { at: T_B11 + 0.07, dur: 0.22 },
    { at: T_B11 + 0.59, dur: 0.24 },
    { at: T_B11 + 1.11, dur: 0.26 },
    { at: T_B11 + 1.63, dur: 0.28 },
    { at: T_B11 + 2.11, dur: 0.34 },
    { at: T_B11_STOP - 0.10, dur: 0.11 }, // arrive pile sur 12h (tick = 6) à tac_final, gelé dès T_B11_STOP + 0.01
  ];
  const clockTickAt = (t) => {
    const tt = safeT(t);
    let val = 0;
    for (let i = 0; i < CLOCK_TICKS.length; i++) {
      const tk = CLOCK_TICKS[i];
      if (tt < tk.at) break;
      const u = clamp((tt - tk.at) / tk.dur, 0, 1);
      val = u >= 1 ? i + 1 : i + u * 0.52;
    }
    return clamp(val, 0, 6);
  };

  /* ═══════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 9 · b9 (nextBeat: b11) — [GROS PLAN VISAGE]
   * Très gros plan PAT1 calme et grave (scale 2.15, (375, 850), paupières abaissées sur T("b9@وقتما") + 0.82 s)
   * + D.sablierTemps à droite (715, 860, scale 0.92, révélé à T("b9")+0.26, sand 0.25→0.96, pulse heartbeat_low).
   * ═══════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc9 = st.scene({ from: "b9", in: "fade", inDur: 0.26, build(c) {
    const k = X.use(c);
    k.bg();

    const t0 = T_B9;
    const tWaq = T("b9@وقتما");     // heartbeat_low
    const tWaqEnd = tWaq + 0.82;    // fin fermeture paupières / double battement
    const tReveal = BR7_END;        // brEnd du relais b7 → b9 (T("b9") + 0.26)
    const tBrOut = BR9_AT;          // brStart du relais b9 → b11 (T("b11") - 0.12)

    // Lente dérive caméra grave & solennelle (sablier strictement X_écran ≤ 885 < 900)
    c.camera([
      { at: "b9", s: 0.96, cx: 540, cy: 910 },
      { at: "b9", s: 0.995, cx: 536, cy: 906, d: Math.max(1.2, T_B11 - t0), ease: "inOut" },
    ]);

    // 1. Discret halo papier/ombre derrière PAT1 (ancre le portrait sans surcharge)
    const headHalo = el("g");
    el("ellipse", { cx: 375, cy: 862, rx: 162, ry: 174, fill: LIGHT, opacity: 0.72 }, headHalo);
    el("ellipse", { cx: 375, cy: 862, rx: 146, ry: 158, fill: "none", stroke: WARM, "stroke-width": 2.2, "stroke-dasharray": "9 8", opacity: 0.75 }, headHalo);
    c.node(headHalo);

    // 2. Très gros plan PAT1 (scale 2.15, (375, 850), blush: false) — paupières qui s'abaissent doucement
    const patHead = ph(375, 850, 2.15, (t) => {
      if (t < 0) {
        return Object.assign({}, P.PAT1, {
          view: "three-quarter", facing: 1, neck: true, expr: "calm",
          blink: 0.08, talk: 0, headTilt: 0, look2: [0.55, 0.05], blush: false,
        });
      }
      const tt = safeT(t);
      const closeP = E.inOut(prog(tt, tWaq, 0.82));
      const blinkVal = lerp(0.08, 0.95, closeP);
      const tiltVal = lerp(-1.2, 6.4, closeP) + Math.sin(tt * 1.9) * 0.7 * (1 - 0.65 * closeP);
      return Object.assign({}, P.PAT1, {
        view: "three-quarter",
        facing: 1,
        neck: true,
        expr: closeP > 0.35 ? "sad" : "calm",
        blush: false,
        talk: 0,
        blink: rnd(blinkVal, 20),
        headTilt: rnd(tiltVal, 10),
        look2: [rnd(lerp(0.56, 0.22, closeP), 12), rnd(lerp(0.06, 0.52, closeP), 12)],
      });
    });
    patHead.on((t, s) => {
      const tt = safeT(t);
      const calm = 1 - 0.65 * E.out(prog(tt, tWaq, 0.9));
      s.y += Math.sin(tt * 2.1) * 2.4 * calm;
    });

    // 3. D.sablierTemps à droite (715, 860, scale 0.92), révélé à tReveal, masqué à tBrOut
    const hourglass = c.sk((g, p) => {
      if (p.off) return;
      D.sablierTemps(g, {
        sand: p.sand,
        pulse: p.pulse,
        lastDrop: p.lastDrop,
        scale: 0.92,
        seed: 6081,
      });
    }, (t) => {
      if (t < 0) return { off: true };
      const tt = safeT(t);
      const sand = lerp(0.25, 0.96, prog(tt, tReveal, tBrOut - tReveal));
      // Souffle pulse synchronisé sur heartbeat_low (double battement feutré tWaq → tWaqEnd)
      let pulse = 0.14;
      if (tt >= tWaq && tt <= tWaqEnd) {
        const u = tt - tWaq;
        const b1 = Math.sin(clamp(u / 0.30, 0, 1) * Math.PI);
        const b2 = Math.sin(clamp((u - 0.32) / 0.44, 0, 1) * Math.PI) * 0.85;
        pulse = 0.16 + 0.82 * Math.max(b1, b2);
      }
      const lastDrop = prog(tt, tWaqEnd, Math.max(0.05, tBrOut - tWaqEnd)) * 0.28;
      return {
        off: false,
        sand: rnd(sand, 40),
        pulse: rnd(pulse, 25),
        lastDrop: rnd(lastDrop, 25),
      };
    }, 715, 860, 1);
    hourglass.on((t, s) => {
      if (t < tReveal || t >= tBrOut) { s.o = 0; return; }
      s.y += Math.sin(safeT(t) * 2.2 + 0.8) * 2.0;
    });

    // 4. HUD unique centré (540, 390), auto-masqué à T("b11") - 0.08
    tag(c, "بعد الوفاة", "وثيقة موثقة", { nextBeat: "b11", seed: 1091 });
  } });

  /* ═══════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 10 · b11 (nextBeat: b12) — [OBJET HERO]
   * 1 seul objet pur : énorme D.horlogeFigee r=250 centrée (540, 820), révélée à T("b11")+0.34.
   * 5 crans mécaniques puis gel net à T("b11@end")+0.42 (tac_final) ; gray 0→1 sur T("b11@end")→tStop ;
   * immobilité totale en gris pur sur tout le silence numérique T("b11@end")+0.45→T("b12")-0.05.
   * ═══════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc11 = st.scene({ from: "b11", in: "fade", inDur: 0.34, view: false, build(c) {
    const k = X.use(c);
    k.bg();

    const t0 = T_B11;
    const tEnd = T_B11_END;
    const tStop = T_B11_STOP;     // T("b11@end") + 0.42 (tac_final)
    const tReveal = BR9_END;      // brEnd du relais b9 → b11 (T("b11") + 0.34)

    // Très lente poussée linéaire qui s'arrête net à tStop (view: false => ≥ 5 % sur k=0.3/0.7 et 0.00 % sur tout le silence)
    c.camera([
      { at: "b11", s: 1.015, cx: 540, cy: 929.4 },
      { at: "b11", s: 1.105, cx: 540, cy: 928.3, d: Math.max(0.8, tStop - t0), ease: "lin" },
    ]);

    // Voile de désaturation froide subtil sur le papier à points pendant tEnd → tStop (fidèle aussi dans 5×4)
    const coolWash = el("rect", { x: -1200, y: -1200, width: 3480, height: 4320, fill: WARM, opacity: 0 });
    const washNode = c.node(coolWash);
    washNode.on((t) => {
      const g = E.inOut(prog(safeT(t), tEnd, tStop - tEnd));
      coolWash.setAttribute("opacity", (0.16 * g).toFixed(3));
    });

    // Micro-ondes silencieuses sur le contour du cadran à chaque cran mécanique (éteintes net à tStop + 0.02)
    c.sk((g, p) => {
      if (p.u <= 0.01 || p.u >= 0.99) return;
      const r = 252 + 24 * E.out(p.u);
      const col = p.gray > 0.5 ? MID : YEL_H;
      el("circle", {
        cx: 0, cy: 0, r: f(r), fill: "none", stroke: col,
        "stroke-width": f(3.0 * (1 - p.u)),
        opacity: (0.45 * (1 - p.u)).toFixed(3),
      }, g);
    }, (t) => {
      if (t < 0 || t < tReveal || t >= tStop + 0.02) return { u: 0, gray: 0 };
      let bestU = 0;
      for (let i = 1; i < CLOCK_TICKS.length - 1; i++) {
        const u = prog(t, CLOCK_TICKS[i].at, 0.34);
        if (u > 0 && u < 1) bestU = u;
      }
      return { u: rnd(bestU, 20), gray: rnd(prog(t, tEnd, tStop - tEnd), 12) };
    }, 540, 820, 1);

    // Objet héros unique : énorme D.horlogeFigee r = 250 centrée (540, 820)
    const clock = c.sk((g, p) => {
      if (p.off) return;
      D.horlogeFigee(g, {
        r: 250,
        tick: p.tick,
        gray: p.gray,
        shatter: 0,
        scale: 1,
        seed: 6091,
      });
    }, (t) => {
      if (t < 0) return { off: true };
      const tt = safeT(t);
      const tickVal = clockTickAt(tt);
      const grayVal = E.inOut(prog(tt, tEnd, tStop - tEnd));
      return {
        off: false,
        tick: rnd(tickVal, 50),
        gray: rnd(grayVal, 30),
      };
    }, 540, 820, 1);
    clock.on((t, s) => {
      if (t < tReveal) s.o = 0;
    });

    // HUD unique : 15.01.2018 / وفاة الفلاح — sobre gris/blanc (yellow: false), passe en teinte froide dès tStop
    const b11Tag = tag(c, "15.01.2018", "وفاة الفلاح", {
      white: true, yellow: false, nextBeat: "b12", seed: 1111,
    });
    b11Tag.on((t) => {
      const g = E.inOut(prog(safeT(t), tEnd, tStop - tEnd));
      b11Tag.g.style.filter = g > 0.01 ? `grayscale(${g.toFixed(3)}) brightness(${lerp(1, 0.96, g).toFixed(3)})` : "";
    });
  } });

  // Relais b9 → b11 (T("b11")-0.12 → T("b11")+0.34, lent & solennel, 0 flash) : sablier glisse au centre, dernier grain → pivot d'horloge r=250
  st.bridge({
    at: BR9_AT,
    dur: BR9_DUR,
    draw(g, p, t) {
      const pA = sc9.worldToScreen(715, 860, t);
      const pB = sc11.worldToScreen(540, 820, t);
      const q = E.inOut(p);
      const cx = lerp(pA.x, pB.x, clamp(q * 1.18, 0, 1));
      const cy = lerp(pA.y, pB.y, clamp(q * 1.18, 0, 1));

      // Phase 1 : sablier qui glisse vers (540, 820), dernier grain tombe pile au pivot central (0, 0)
      const hgOp = p < 0.36 ? 1 : clamp(1 - (p - 0.36) / 0.34, 0, 1);
      if (hgOp > 0.01) {
        const hgScale = lerp(0.92 * pA.s, 0.74 * pB.s, q);
        const hgG = el("g", {
          transform: `translate(${f(cx)} ${f(cy)}) scale(${hgScale.toFixed(4)})`,
          opacity: hgOp.toFixed(3),
        }, g);
        D.sablierTemps(hgG, {
          sand: lerp(0.96, 1.0, clamp(p * 2.2, 0, 1)),
          pulse: lerp(0.18, 0.42, Math.sin(clamp(p * 1.8, 0, 1) * Math.PI)),
          lastDrop: lerp(0.28, 1.0, E.out(clamp(p / 0.48, 0, 1))),
          scale: 1,
          seed: 6081,
        });
      }

      // Phase 2 : depuis le pivot exact où tombe le dernier grain, ouverture lente du cercle d'horloge r = 250 px
      if (p > 0.30) {
        const u = clamp((p - 0.30) / 0.70, 0, 1);
        const eu = E.inOut(u);
        const targetR = 250 * pB.s;
        // Anneau d'ouverture solennel (trace le cercle depuis le grain central)
        if (u < 0.78) {
          const ringR = lerp(12, targetR, eu);
          const ringOp = clamp(1 - (u - 0.35) / 0.43, 0, 0.9);
          el("circle", {
            cx: f(pB.x), cy: f(pB.y), r: f(ringR),
            fill: "none", stroke: INK, "stroke-width": f(lerp(2.6, 4.4, eu)),
            opacity: ringOp.toFixed(3),
          }, g);
          el("circle", {
            cx: f(pB.x), cy: f(pB.y), r: f(Math.max(4, ringR - 12 * pB.s)),
            fill: "none", stroke: YEL, "stroke-width": f(lerp(2.2, 7.0, eu)),
            opacity: (ringOp * 0.85).toFixed(3),
          }, g);
        }
        // Révélation progressive de D.horlogeFigee alignée pixel pour pixel à p = 1 (t = BR9_END)
        const ckOp = E.out(clamp((u - 0.14) / 0.56, 0, 1));
        if (ckOp > 0.01) {
          const ckScale = lerp(0.24, 1.0, E.out(u)) * pB.s;
          const ckG = el("g", {
            transform: `translate(${f(pB.x)} ${f(pB.y)}) scale(${ckScale.toFixed(4)})`,
            opacity: ckOp.toFixed(3),
          }, g);
          D.horlogeFigee(ckG, {
            r: 250,
            tick: clockTickAt(t),
            gray: 0,
            shatter: 0,
            scale: 1,
            seed: 6091,
          });
        }
      }
    },
  });

  // SEULE RUPTURE SÈCHE VOLONTAIRE b11 → b12 : micro-flash jaune + éclatement de l'horloge en rayons jaunes !
  st.flash(T_B12, 0.12, 0.72, YEL);
  st.bridge({
    at: T_B12,
    dur: 0.16,
    draw(g, p, t) {
      const pt = sc11.worldToScreen(540, 820, t);
      const op = p < 0.40 ? 1 : clamp(1 - (p - 0.40) / 0.60, 0, 1);
      const sc = pt.s * (1 + 0.12 * E.out(p));
      const sg = el("g", {
        transform: `translate(${f(pt.x)} ${f(pt.y)}) scale(${sc.toFixed(4)})`,
        opacity: op.toFixed(3),
      }, g);
      D.horlogeFigee(sg, {
        r: 250,
        tick: 6,
        gray: 0,
        shatter: clamp(0.14 + 0.86 * p, 0, 1),
        scale: 1,
        seed: 6091,
      });
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 11 · b12 (nextBeat: b13) — [GROS PLAN VISAGE]
   * Retour électrique de la couleur : halo jaune doux + très gros plan MED (scale 2.50, (540, 775)).
   * Dès T("b12@ومفاجأة") : MED → shock + sweat + secousse + D.malletteFaillite fermée (540, 1135, scale 0.88).
   * À T("b12@faillite") (fahhh_shock #1) : fermoir claque (clasp: 1), mallette s'ouvre (open: 1, burst: 1) → 6 factures € !
   * ═══════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc12 = st.scene({ from: "b12", in: "cut", inDur: 0, build(c) {
    const k = X.use(c);
    k.bg();
    const m = M.of(c);

    const t0 = T_B12;
    const tTwist = T("b12@ومفاجأة");
    const tDoc = T("b12@الطبيب");
    const tFail = T("b12@faillite");
    const tBrOut = BR12_AT;         // brStart b12 → b13 (T("b13") - 0.10)

    // Caméra décalée cy=950 pour garder la mallette (540, 1135) strictement Y_écran ≤ 1280 (< 1310)
    c.camera([
      { at: "b12", s: 0.96, cx: 540, cy: 950 },
      { at: "b12@ومفاجأة", s: 0.99, cx: 540, cy: 950, d: 0.24, ease: "out" },
      { at: "b12@الطبيب", s: 1.005, cx: 540, cy: 946, d: 0.62, ease: "inOut" },
    ]);
    c.shake(tTwist, 11, 0.30);
    c.kick(tTwist, 0.05, 0.34);
    c.shake(tFail, 14, 0.30);
    c.kick(tFail, 0.06, 0.32);

    // 1. Halo jaune électrique + rayons tournants subtils (retour de la couleur + mouvement continu)
    const rays = m.rays(540, 775, { n: 14, R: 620, col: YEL, op: 0.14, speed: 9 });
    rays.on((t, s) => {
      const kBoost = E.out(prog(safeT(t), tTwist, 0.22));
      s.o *= lerp(0.55, 1.0, kBoost);
    });
    c.sk((g, p) => {
      if (p.op <= 0.01) return;
      if (AK.drawYellowGlow) {
        AK.drawYellowGlow(g, { x: 0, y: 0, rx: p.rx, ry: p.ry, opacity: p.op });
      } else {
        el("ellipse", { cx: 0, cy: 0, rx: f(p.rx), ry: f(p.ry), fill: YEL, opacity: f(p.op * 0.4) }, g);
      }
    }, (t) => {
      if (t < 0) return { rx: 220, ry: 200, op: 0.45 };
      const tt = safeT(t);
      const k1 = E.out(prog(tt, tTwist, 0.22));
      const k2 = E.out(prog(tt, tFail, 0.16));
      const bp = AK.beatPulse ? AK.beatPulse(tt, [tTwist, tDoc, tFail], 0.09, 0.26) : 1;
      return {
        rx: rnd(lerp(220, 295, k1) * lerp(1, 1.12, k2) * bp, 4),
        ry: rnd(lerp(205, 270, k1) * lerp(1, 1.12, k2) * bp, 4),
        op: rnd(lerp(0.42, 0.85, k1) + 0.12 * k2, 20),
      };
    }, 540, 775, 1);

    // 2. Très gros plan MED (Persona.head(P.MED), scale 2.50, (540, 775), blush: false)
    const medHead = ph(540, 775, 2.50, (t) => {
      if (t < 0) {
        return Object.assign({}, P.MED, {
          view: "front", facing: 1, neck: true, expr: "worried",
          sweat: false, blush: false, talk: 0, headTilt: 0, look2: [0.25, 0.12], blink: 0,
        });
      }
      const tt = safeT(t);
      if (tt < tTwist) {
        const pre = prog(tt, t0, Math.max(0.2, tTwist - t0));
        return Object.assign({}, P.MED, {
          view: "front",
          facing: 1,
          neck: true,
          expr: pre > 0.4 ? "worried" : "neutral",
          sweat: false,
          blush: false,
          talk: 0,
          headTilt: rnd(Math.sin(tt * 4.2) * 2.4, 10),
          look2: [rnd(lerp(0.32, 0.0, pre), 10), rnd(lerp(0.10, 0.45, pre), 10)],
          blink: rnd(blinkAt(tt, 3), 10),
        });
      }
      const u1 = tt - tTwist;
      const u2 = Math.max(0, tt - tFail);
      const jolt1 = Math.exp(-u1 * 8.5) * Math.sin(u1 * 34) * 7.5;
      const jolt2 = tt >= tFail ? Math.exp(-u2 * 9.0) * Math.sin(u2 * 38) * 9.0 : 0;
      const shiver = Math.sin(tt * 22) * 1.6;
      return Object.assign({}, P.MED, {
        view: "front",
        facing: 1,
        neck: true,
        expr: "shock",
        sweat: true,
        blush: false,
        talk: 0,
        headTilt: rnd(-2.2 + jolt1 + jolt2 + shiver, 10),
        look2: [rnd(Math.sin(tt * 9) * 0.18, 10), 0.48],
        blink: 0,
      });
    });
    medHead.on((t, s) => {
      const tt = safeT(t);
      if (tt >= tTwist) {
        const u1 = tt - tTwist;
        const hop1 = -16 * Math.exp(-u1 * 9) * Math.sin(Math.min(u1, 0.24) / 0.24 * Math.PI);
        const u2 = Math.max(0, tt - tFail);
        const hop2 = tt >= tFail ? -20 * Math.exp(-u2 * 10) * Math.sin(Math.min(u2, 0.20) / 0.20 * Math.PI) : 0;
        s.y += hop1 + hop2 + Math.sin(tt * 5.2) * 2.2;
      } else {
        s.y += Math.sin(tt * 3.1) * 2.0;
      }
    });

    // Petites gouttes de sueur graphiques animées autour du front dès tTwist (blanc + encre, 0 bleu/rose)
    c.sk((g, p) => {
      if (p.op <= 0.02) return;
      [[-158, -86, -34, -22], [156, -74, 32, -18], [-146, -12, -30, 14]].forEach(([ox, oy, vx, vy], i) => {
        const cyc = ((p.u * 1.55 + i * 0.31) % 1 + 1) % 1;
        const dx = ox + vx * E.out(cyc);
        const dy = oy + vy * E.out(cyc) + cyc * cyc * 18;
        const al = Math.sin(cyc * Math.PI) * p.op;
        if (al < 0.05) return;
        const ang = (Math.atan2(vy, vx) * 180) / Math.PI - 90;
        el("path", {
          d: "M0 -7.5 C4.5 -1 4.5 5 0 7 C-4.5 5 -4.5 -1 0 -7.5 Z",
          fill: WHITE, stroke: INK, "stroke-width": 1.8,
          transform: `translate(${f(dx)} ${f(dy)}) rotate(${f(ang)})`,
          opacity: al.toFixed(2),
        }, g);
      });
    }, (t) => {
      if (t < 0 || t < tTwist) return { u: 0, op: 0 };
      return { u: rnd(t - tTwist, 20), op: rnd(E.out(prog(t, tTwist, 0.14)), 16) };
    }, 540, 775, 1);

    // 3. D.malletteFaillite en (540, 1135), scale 0.88 : pop fermée à tTwist, s'ouvre + crache 6 factures € à tFail !
    const brief = c.sk((g, p) => {
      if (p.off) return;
      D.malletteFaillite(g, {
        open: p.open,
        burst: p.burst,
        clasp: p.clasp,
        scale: 0.88,
        seed: 6101,
      });
    }, (t) => {
      if (t < 0 || t < tTwist - 0.02) return { off: true };
      const tt = safeT(t);
      // Anticipation de pression sur le fermoir (tDoc+0.12 → tFail) puis ouverture brutale à tFail (faillite)
      const preClasp = prog(tt, tDoc + 0.12, Math.max(0.15, tFail - tDoc - 0.12)) * 0.24;
      const clasp = tt < tFail ? preClasp : lerp(0.24, 1.0, E.out(prog(tt, tFail, 0.08)));
      const open = tt < tFail ? 0 : E.out(prog(tt, tFail, 0.13));
      const burst = tt < tFail ? 0 : E.out(prog(tt, tFail + 0.02, 0.15));
      return {
        off: false,
        clasp: rnd(clasp, 30),
        open: rnd(open, 30),
        burst: rnd(burst, 30),
      };
    }, 540, 1135, 1);
    brief.on((t, s) => {
      if (t < tTwist || t >= tBrOut) { s.o = 0; return; }
      const pIn = prog(t, tTwist, 0.24);
      s.o *= clamp(pIn * 4.5, 0, 1);
      s.s *= lerp(0.55, 1.0, E.back(pIn));
      if (t >= tTwist + 0.28 && t < tFail) {
        // Tremblement de tension croissante avant l'éclatement (mouvement continu garanti avant tFail)
        const ramp = prog(t, tTwist + 0.28, tFail - tTwist - 0.28);
        s.r += Math.sin(t * 34) * (1.2 + 3.2 * ramp);
        s.y += -Math.abs(Math.sin(t * 17)) * 4.5 * ramp;
      } else if (t >= tFail) {
        const u = t - tFail;
        s.r += 6.5 * Math.exp(-u * 8) * Math.sin(u * 38);
        s.y += -14 * Math.exp(-u * 10) * Math.sin(Math.min(u, 0.20) / 0.20 * Math.PI);
      }
    });

    // Onde de choc + éclats d'encre & jaune sur le claquement de la mallette à tFail
    impactBurst(c, tFail, 540, 1020, { maxR: 165, count: 12, yellow: true, dur: 0.34, seed: 129 });

    // 4. HUD unique : 27.12.2019 / إفلاس الطبيب (slam: true, yellow: true)
    const tag12 = tag(c, "27.12.2019", "إفلاس الطبيب", {
      at: t0 + 0.08, dur: 0.18, slam: true, yellow: true, nextBeat: "b13", seed: 1121,
    });
    tag12.pulse(tFail, 0.28, 0.10);
    A.glint(c, 540, 390, 270, 72, tFail + 0.03);
  } });

  /* ═══════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 12 · b13 (nextBeat: b14) — [DUO / ACTION]
   * Fond nu + simple ligne de sol : INS (suit) en (220, 1180) reçoit la mallette (scale 0.42) à T("b13")+0.24,
   * avance d'un pas sec vers (410, 1180) (tWalk0→tWalk1) face à BEK (casual) à droite (715, 1180, tête (715, 817)).
   * Derrière INS (X 145, 215, 285) : 3 silhouettes grises créanciers en cascade (+0.00, +0.10, +0.20 sur tDebt).
   * Entre eux (555, 1015) : mini D.parcelleHero({ size: 0.45 }) + stampMark: 1 à T("b13@بالأرض").
   * Relais b13 → b14 : sur T("b14")-0.22 → T("b14"), c.camera plonge sur la tête exacte de BEK (715, 817, s: 1.0 → 2.15).
   * ═══════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc13 = st.scene({ from: "b13", in: "fade", inDur: 0.24, build(c) {
    const k = X.use(c);
    k.bg();
    const m = M.of(c);

    const t0 = T_B13;
    const tBriefIn = BR12_END;      // brEnd du relais b12 → b13 (T("b13") + 0.24)
    const tWalk0 = T("b13@دخل");
    const walkDur = 0.83;
    const tWalk1 = tWalk0 + walkDur;
    const tStepBack = tWalk1 + 0.50;
    const tShk1 = tWalk1 + 0.60;
    const tDebt = T("b13@الديون");  // cascade +0.00, +0.10, +0.20
    const tAsk = T("b13@وطالب");
    const tClaim = T("b13@بالأرض");
    const tPay = T("b13@يخلص");
    const tZoomOut = T_B14 - 0.22;  // zoom caméra b13 → b14 : T("b14") - 0.22 → T("b14")
    const tLock = T_B14 - 0.62;     // verrouillage tête BEK 0.36 s avant zoom-in (raccord exact (715, 817))

    // Caméra vivante (cadrage X ∈ [115..885] créanciers + duo) puis plongée exacte sur tête BEK (715, 817, s → 2.15) sur T("b14")-0.22 → T("b14")
    c.camera([
      { at: "b13", s: 0.95, cx: 515, cy: 910 },
      { at: tWalk0, s: 0.985, cx: 525, cy: 908, d: 1.05, ease: "inOut" },
      { at: tWalk1 + 0.10, s: 1.045, cx: 548, cy: 904, d: 1.45, ease: "inOut" },
      { at: tDebt, s: 0.96, cx: 498, cy: 910, d: 0.65, ease: "out" },
      { at: tClaim, s: 0.97, cx: 505, cy: 910, d: 0.48, ease: "out" },
      { at: tZoomOut, s: 2.15, cx: 715, cy: 817, d: 0.22, ease: "inOut" },
    ]);
    c.shake(tClaim, 7, 0.24);
    c.kick(tClaim, 0.04, 0.30);

    // Simple ligne de sol épurée (0 pièce encombrée) + fines poussières d'ambiance
    drawCleanGround(c, 1180, 128, 820, 6301);
    m.dust({ x: 140, y: 520, w: 720, h: 610 }, 12, { seed: 639, col: WARM, stroke: MID, op: 0.45, speed: 18 });

    // 1. 3 silhouettes grises anonymes des créanciers derrière INS (X 145, 215, 285 — cascade sur tDebt)
    const credSpecs = [
      { x: 145, y: 1172, s: 0.72, dt: 0.00, seed: 6341 },
      { x: 215, y: 1166, s: 0.78, dt: 0.10, seed: 6343 },
      { x: 285, y: 1172, s: 0.74, dt: 0.20, seed: 6347 },
    ];
    credSpecs.forEach((cr, idx) => {
      const a = tDebt + cr.dt;
      const sil = c.sk((g, p) => {
        if (p.off) return;
        drawCreditorSil(g, { s: cr.s, op: 0.48, nod: p.nod, seed: cr.seed });
      }, (t) => {
        if (t < 0 || t < a) return { off: true };
        const nd = AK.poseNod ? AK.poseNod(safeT(t), { tStart: tPay, count: 3, period: 0.34, amp: 8.5 }) : { headTilt: 0 };
        return { off: false, nod: rnd(nd.headTilt || 0, 10) };
      }, cr.x, cr.y, 1);
      sil.on((t, s) => {
        if (t < a) { s.o = 0; return; }
        const p = prog(t, a, 0.26);
        s.o *= clamp(p * 3.5, 0, 1);
        s.y += (1 - E.back(p)) * 68;
        if (p >= 1) s.y += Math.sin(t * 2.5 + idx * 0.7) * 1.6;
      });
    });

    // 2. INS (X.P.INS, suit, blush: false) — campé en (220, 1180) dès t0, marche nette vers (410, 1180) sur tWalk0→tWalk1
    const insWalkCfg = {
      x0: 220, x1: 410, t0: tWalk0, dur: walkDur, scale: 1.0,
      facing: 1, expr: "focused", armCarry: "suitcase",
      headBob: true, standView: "three-quarter",
      endExpr: "focused", endFacing: 1, talk: 0,
    };
    const insXAt = (ts) => (AK.walkState
      ? AK.walkState(ts, insWalkCfg).xAt(ts)
      : lerp(220, 410, E.inOut(prog(ts, tWalk0, walkDur))));
    if (AK.attachStepDust) {
      AK.attachStepDust(c, [tWalk0 + 0.16, tWalk0 + 0.46, tWalk0 + 0.76], insXAt, 1180, 0.96, { dir: 1, seed: 6351 });
    }

    const ins = pp(0, 1180, 1.0, (t) => {
      if (t < 0) {
        return Object.assign({}, P.INS, PP.stand, {
          view: "three-quarter", facing: 1, expr: "focused", blush: false, talk: 0,
        });
      }
      const tt = safeT(t);
      const ws = AK.walkState ? AK.walkState(tt, insWalkCfg) : { moving: false, pose: PP.stand };
      if (ws.moving) {
        return Object.assign({}, P.INS, ws.pose, {
          expr: "focused", blush: false, talk: 0, look2: [0.75, 0.05],
          blink: rnd(blinkAt(tt, 2), 10),
        });
      }
      if (tt < tWalk0) {
        return Object.assign({}, P.INS, PP.stand, {
          view: "three-quarter", facing: 1, expr: "focused", blush: false, talk: 0,
          look2: [0.75, 0.05],
          blink: rnd(blinkAt(tt, 2), 10),
        });
      }
      // Après la marche : discours ferme animé (tWalk1 → tAsk) puis pointage direct sur la parcelle (tAsk → T("b14"))
      if (tt < tAsk) {
        const tg = AK.talkGesture
          ? AK.talkGesture(tt, { t0: tWalk1, t1: tAsk, seed: 37, energy: 0.92, facing: 1, mute: true })
          : {};
        const nd = AK.poseNod ? AK.poseNod(tt, { tStart: tDebt, count: 2, period: 0.36, amp: 5.5 }) : { headTilt: 0 };
        return Object.assign({}, P.INS, PP.stand, tg, {
          view: "three-quarter", facing: 1, expr: "focused", blush: false, talk: 0,
          torsoLean: rnd((tg.torsoLean || 0) + 3.2 * Math.sin((tt - tWalk1) * 3.1), 10),
          headTilt: rnd((tg.headTilt || 0) + (nd.headTilt || 0), 10),
          look2: [0.80, 0.05],
          blink: rnd(blinkAt(tt, 2), 10),
        });
      }
      const pt = AK.posePoint
        ? AK.posePoint(tt, { t0: tAsk, dir: 1, dur: 2.6, intensity: 0.95, view: "three-quarter", facing: 1 })
        : {};
      const nd2 = AK.poseNod ? AK.poseNod(tt, { tStart: tClaim, count: 2, period: 0.34, amp: 6.2 }) : { headTilt: 0 };
      return Object.assign({}, P.INS, PP.stand, pt, {
        view: "three-quarter", facing: 1, expr: "focused", blush: false, talk: 0,
        headTilt: rnd((pt.headTilt || 0) + (nd2.headTilt || 0), 10),
        look2: [0.85, 0.14],
        blink: rnd(blinkAt(tt, 2), 10),
      });
    });
    ins.on((t, s) => {
      const tt = safeT(t);
      s.x += insXAt(tt);
      if (tt >= tWalk1) s.y += Math.sin(tt * 2.6) * 1.8;
    });

    // Mallette fermée D.malletteFaillite({ open: 0, scale: 0.42 }) reçue en (265, 1065) à tBriefIn (BR12_END), suit la main d'INS puis se pose à ses pieds
    const briefIns = c.sk((g, p) => {
      if (p.off) return;
      D.malletteFaillite(g, { open: 0, burst: 0, clasp: 0, scale: 0.42, seed: 6101 });
    }, (t) => (t < 0 ? { off: true } : { off: false }), 0, 0, 1);
    briefIns.on((t, s) => {
      if (t < tBriefIn) { s.o = 0; return; }
      const tt = safeT(t);
      const ix = insXAt(tt);
      // Pendant la réception & marche (tBriefIn → tWalk1) : en main à (ix + 45, 1065) ; puis posée proprement à gauche d'INS (348, 1126)
      const setP = E.inOut(prog(tt, tWalk1 + 0.06, 0.36));
      const bx = lerp(ix + 45, 348, setP);
      const by = lerp(1065, 1126, setP);
      const walkBob = tt >= tWalk0 && tt < tWalk1 ? Math.abs(Math.sin((tt - tWalk0) * 9.5)) * -7 : 0;
      s.x += bx;
      s.y += by + walkBob;
      s.r += tt >= tWalk0 && tt < tWalk1 ? Math.sin((tt - tWalk0) * 9.5) * 6 : 0;
    });

    // 3. BEK (X.P.BEK, casual, blush: false) à droite (715, 1180, scale 1.0 → tête exacte en world (715, 817))
    const bek = pp(715, 1180, 1.0, (t) => {
      if (t < 0) {
        return Object.assign({}, P.BEK, PP.stand, {
          outfit: "casual", view: "front", facing: -1, expr: "worried", blush: false, talk: 0,
        });
      }
      const tt = safeT(t);
      // Stabilise parfaitement à 0 avant le zoom-in (tZoomOut → T_B14) pour raccord tête exact (715, 817)
      const lock = 1 - E.inOut(prog(tt, tLock, 0.36));
      const shk1 = AK.poseShakeHead ? AK.poseShakeHead(tt, { tStart: tShk1, count: 1, period: 0.44, amp: 5.5 }) : { headTilt: 0, lookX: 0 };
      const shk2 = AK.poseShakeHead ? AK.poseShakeHead(tt, { tStart: tClaim + 0.14, count: 2, period: 0.42, amp: 5.5 }) : { headTilt: 0, lookX: 0 };
      const tense = E.out(prog(tt, tWalk0 + 0.3, 0.55));
      return Object.assign({}, P.BEK, PP.stand, {
        outfit: "casual",
        view: tt > tLock + 0.05 ? "front" : "three-quarter",
        facing: -1,
        expr: tt >= tClaim ? "worried" : (tense > 0.4 ? "worried" : "neutral"),
        blush: false,
        talk: 0,
        torsoLean: rnd(-2.8 * tense * lock, 10),
        headTilt: rnd(((shk1.headTilt || 0) + (shk2.headTilt || 0)) * lock, 10),
        look2: [rnd(lerp(0.65, 0.0, 1 - lock) + ((shk1.lookX || 0) + (shk2.lookX || 0)) * 0.25 * lock, 10), rnd(0.08 * lock, 10)],
        armL: [rnd(lerp(-8, -26, tense * lock), 10), rnd(lerp(10, 56, tense * lock), 10)],
        armR: [rnd(lerp(8, 22, tense * lock), 10), rnd(lerp(-10, -48, tense * lock), 10)],
        blink: tt > tLock + 0.10 ? 0 : rnd(blinkAt(tt, 7), 10),
      });
    });
    bek.on((t, s) => {
      const tt = safeT(t);
      const lock = 1 - E.inOut(prog(tt, tLock, 0.36));
      // Micro-pas de recul défensif (700 → 715) sur tStepBack + 0.70 s, posée pile à 715 ensuite
      const stepBack = E.out(prog(tt, tStepBack, 0.70));
      s.x += lerp(-15, 0, stepBack);
      s.y += Math.sin(tt * 2.4 + 1.2) * 1.8 * lock;
    });

    // 4. Mini-parcelle D.parcelleHero({ size: 0.45 }) entre eux en (555, 1015), stampMark: 1 à tClaim (بالأرض)
    const miniParc = c.sk((g, p) => {
      if (p.off) return;
      D.parcelleHero(g, {
        trace: p.trace,
        fill: p.fill,
        stones: 4,
        loupe: false,
        fold: 0,
        lift: p.lift,
        stampMark: p.stamp,
        size: 0.45,
        seed: 5131,
      });
    }, (t) => {
      if (t < 0 || t < tAsk - 0.02) return { off: true };
      const tt = safeT(t);
      const trace = E.out(prog(tt, tAsk, 0.34));
      const fill = E.out(prog(tt, tAsk + 0.10, 0.32));
      const stamp = E.out(prog(tt, tClaim, 0.24));
      const lift = 0.08 + 0.07 * Math.sin(tt * 3.0);
      return {
        off: false,
        trace: rnd(trace, 25),
        fill: rnd(fill, 25),
        stamp: rnd(stamp, 25),
        lift: rnd(lift, 20),
      };
    }, 555, 1015, 1);
    miniParc.on((t, s) => {
      if (t < tAsk) { s.o = 0; return; }
      const pIn = prog(t, tAsk, 0.28);
      s.o *= clamp(pIn * 4, 0, 1);
      s.s *= lerp(0.58, 1.0, E.back(pIn));
      if (t >= tClaim) {
        const sq = AK.squashPop ? AK.squashPop(t, tClaim, 0.32, 0.14) : { sx: 1, sy: 1 };
        s.sx *= sq.sx;
        s.sy *= sq.sy;
      }
    });
    const claimRip = m.ripple(555, 1015, tClaim, { n: 2, R: 112, col: YEL, sw: 5.0, dur: 0.65, gap: 0.14 });
    void claimRip;
    impactBurst(c, tClaim, 555, 1015, { maxR: 118, count: 10, yellow: true, seed: 637 });

    // 5. HUD unique centré (540, 390)
    tag(c, "Insolvenzverwalter", "كيطالب بالأرض", { nextBeat: "b14", seed: 1131 });
  } });

  // Relais b12 → b13 (T("b13")-0.10 → T("b13")+0.24) : mallette referme le rabat (open 1→0), réduit (0.88→0.42), glisse vers la main d'INS (265, 1065)
  st.bridge({
    at: BR12_AT,
    dur: BR12_DUR,
    draw(g, p, t) {
      const pA = sc12.worldToScreen(540, 1135, t);
      const pB = sc13.worldToScreen(265, 1065, t);
      const q = E.inOut(p);
      const cx = lerp(pA.x, pB.x, q);
      const cy = lerp(pA.y, pB.y, q);
      const curScale = lerp(0.88 * pA.s, 0.42 * pB.s, q);
      const burst = clamp(1 - p * 3.8, 0, 1);
      const open = clamp(1 - E.out(clamp(p / 0.56, 0, 1)), 0, 1);
      const clasp = clamp(1 - E.out(clamp((p - 0.22) / 0.48, 0, 1)), 0, 1);

      const mg = el("g", {
        transform: `translate(${f(cx)} ${f(cy)}) scale(${curScale.toFixed(4)})`,
      }, g);
      D.malletteFaillite(mg, {
        open,
        burst,
        clasp,
        scale: 1,
        seed: 6101,
      });
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 13 · b14 (nextBeat: b15) — [GROS PLAN VISAGE]
   * Entrée zoomIn [540, 940] (raccord exact b13) : très gros plan BEK (casual, scale 2.30, (540, 910)→(540, 865)).
   * Secousse de refus ferme à tRef (رفضات) → visage éclairé (smile) à tStamp1 (ربحات/محاكم).
   * 2 tampons vectoriels D.marteauTampon (LG Bielefeld ✓ (295, 620), OLG Hamm ✓ (740, 620, w=292), bornes IG ≤ 882).
   * À tBan (ممنوع) : icône visuelle pure cadeau barré ✗ (540, 1145, 0 texte, 0 rouge).
   * ═══════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc14 = st.scene({ from: "b14", in: "zoomIn", inOrigin: [540, 940], inDur: 0.26, build(c) {
    const k = X.use(c);
    k.bg();

    const t0 = T_B14;
    const tRef = T("b14@رفضات");
    const tSmile = T("b14@وربحات");
    const tStamp1 = T("b14@محاكم");  // LG Bielefeld ✓
    const tStamp2 = tStamp1 + 0.42;   // OLG Hamm ✓ (synchro فـ2024،, sans cue numérique)
    const tBan = T("b14@ممنوع");      // cadeau barré ✗
    const tBrOut = BR14_AT;           // brStart b14 → b15 (T("b15") - 0.12)

    // Caméra alignée (540, 910) → screen (540, 940) à l'entrée pour raccord exact avec zoom b13
    c.camera([
      { at: "b14", s: 1.0, cx: 540, cy: 910 },
      { at: tStamp1, s: 1.015, cx: 540, cy: 906, d: 1.50, ease: "inOut" },
      { at: tBan, s: 1.0, cx: 540, cy: 912, d: 1.15, ease: "inOut" },
    ]);
    c.shake(tRef, 7, 0.22);
    c.shake(tStamp1, 9, 0.24);
    c.kick(tStamp1, 0.04, 0.28);
    c.shake(tStamp2, 8, 0.22);
    c.kick(tStamp2, 0.035, 0.26);
    c.shake(tBan, 6, 0.20);

    // 1. Halo jaune de soulagement qui s'illumine derrière BEK dès tStamp1
    c.sk((g, p) => {
      if (p.op <= 0.01) return;
      if (AK.drawYellowGlow) {
        AK.drawYellowGlow(g, { x: 0, y: 0, rx: p.r, ry: p.r * 0.94, opacity: p.op });
      } else {
        el("circle", { cx: 0, cy: 0, r: f(p.r), fill: YEL, opacity: f(p.op * 0.38) }, g);
      }
    }, (t) => {
      if (t < 0 || t < tSmile) return { r: 160, op: 0 };
      const k1 = E.out(prog(safeT(t), tStamp1, 0.36));
      const pulse = 1 + 0.04 * Math.sin(safeT(t) * 3.4);
      return { r: rnd(lerp(165, 245, k1) * pulse, 4), op: rnd(0.58 * k1, 20) };
    }, 540, 865, 1);

    // 2. Très gros plan BEK (Persona.head(P.BEK), casual, scale 2.30, blush: false) — (540, 910) → recalé (540, 865) sur t0+0.26 → +0.43 s
    const bekHead = ph(540, 910, 2.30, (t) => {
      if (t < 0) {
        return Object.assign({}, P.BEK, {
          outfit: "casual", view: "front", facing: -1, neck: true, expr: "worried",
          blush: false, talk: 0, headTilt: 0, look2: [0, 0], blink: 0,
        });
      }
      const tt = safeT(t);
      const shk = AK.poseShakeHead ? AK.poseShakeHead(tt, { tStart: tRef, count: 2, period: 0.32, amp: 12.0 }) : { headTilt: 0, lookX: 0 };
      const nod = AK.poseNod ? AK.poseNod(tt, { tStart: tStamp1 + 0.08, count: 2, period: 0.38, amp: 6.5 }) : { headTilt: 0 };
      const nod2 = AK.poseNod ? AK.poseNod(tt, { tStart: tBan + 0.10, count: 1, period: 0.42, amp: 5.0 }) : { headTilt: 0 };
      let expr = "worried";
      if (tt >= tRef && tt < tSmile) expr = "angry";
      else if (tt >= tSmile && tt < tStamp1) expr = "neutral";
      else if (tt >= tStamp1 && tt < tBan) expr = "bigsmile";
      else if (tt >= tBan) expr = "smile";
      const lookX = tt < tSmile
        ? (shk.lookX || 0) * 0.55
        : (tt >= tStamp1 && tt < tStamp2 ? 0.35 : (tt >= tStamp2 && tt < tBan ? -0.35 : 0));
      const lookY = tt >= tBan ? 0.36 : (tt >= tStamp1 ? -0.18 : 0.04);
      return Object.assign({}, P.BEK, {
        outfit: "casual",
        view: "front",
        facing: -1,
        neck: true,
        expr,
        blush: false,
        talk: 0,
        headTilt: rnd((shk.headTilt || 0) + (nod.headTilt || 0) + (nod2.headTilt || 0), 10),
        look2: [rnd(lookX, 10), rnd(lookY, 10)],
        blink: tt < t0 + 0.33 ? 0 : rnd(blinkAt(tt, 4), 10),
      });
    });
    bekHead.on((t, s) => {
      const tt = safeT(t);
      const recal = E.inOut(prog(tt, t0 + 0.26, 0.43)); // t0+0.26 → t0+0.69 : 910 → 865
      s.y += lerp(0, -45, recal) + Math.sin(tt * 2.5) * 2.0 * recal;
    });

    // 3. Deux tampons vectoriels D.marteauTampon (mode: "stamp", scale: 0.70, calibrés IG ≤ 882 px écran)
    const stamp1 = c.sk((g, p) => {
      if (p.off) return;
      D.marteauTampon(g, {
        mode: "stamp",
        label: "LG Bielefeld ✓",
        stampP: p.sp,
        rot: -5,
        w: 310,
        scale: 0.70,
        seed: 6111,
      });
    }, (t) => {
      if (t < 0 || t < tStamp1) return { off: true };
      return { off: false, sp: rnd(prog(t, tStamp1, 0.30), 30) };
    }, 295, 620, 1);
    stamp1.on((t, s) => { if (t < tStamp1 || t >= tBrOut) s.o = 0; });
    impactBurst(c, tStamp1 + 0.08, 295, 620, { maxR: 112, count: 9, yellow: true, seed: 641 });

    const stamp2 = c.sk((g, p) => {
      if (p.off) return;
      D.marteauTampon(g, {
        mode: "stamp",
        label: "OLG Hamm ✓",
        stampP: p.sp,
        rot: 5,
        w: 292,
        scale: 0.70,
        seed: 6113,
      });
    }, (t) => {
      if (t < 0 || t < tStamp2) return { off: true };
      return { off: false, sp: rnd(prog(t, tStamp2, 0.30), 30) };
    }, 740, 620, 1);
    stamp2.on((t, s) => { if (t < tStamp2 || t >= tBrOut) s.o = 0; });
    impactBurst(c, tStamp2 + 0.08, 740, 620, { maxR: 108, count: 9, yellow: true, seed: 643 });

    // 4. À tBan (ممنوع) : icône visuelle pure petit paquet cadeau barré ✗ (540, 1145, 0 texte, 0 rouge)
    const giftIcon = c.sk((g, p) => {
      if (p.off) return;
      drawCrossedGift(g, { cross: p.cross, seed: 6411 });
    }, (t) => {
      if (t < 0 || t < tBan) return { off: true };
      const cross = prog(t, tBan + 0.10, 0.34);
      return { off: false, cross: rnd(cross, 30) };
    }, 540, 1145, 1);
    giftIcon.on((t, s) => {
      if (t < tBan) { s.o = 0; return; }
      const p = prog(t, tBan, 0.24);
      s.o *= clamp(p * 4, 0, 1);
      s.s *= lerp(0.52, 1.0, E.back(p));
    });

    // 5. HUD unique centré (540, 390)
    tag(c, "2024 · محكمتين", "ربحات السيدة", { nextBeat: "b15", seed: 1141 });
  } });

  /* ═══════════════════════════════════════════════════════════════════════════════════════════════
   * SCÈNE 14 · b15 (nextBeat: b16) — [SPLIT / CONTRASTE]
   * Entrée splitOpen (splitAxis: "x", splitAt: 540, inDur: 0.32).
   * Fond split subtil (gauche grisé X < 540 | droite halo jaune #F8CE4E X > 540 dès tFlip).
   * D.balanceBGH centrée (540, 880, scale 1.05) : tilt -14°, figée à tFreezeBeam, ruban tranché (snip 0→1) à tSnip,
   * bascule brutale (tilt -14° → +24°, litRight 0→1) à tFlip (الموازين, fahhh_shock #2 + micro-kick caméra).
   * ═══════════════════════════════════════════════════════════════════════════════════════════════ */
  const sc15 = st.scene({ from: "b15", in: "splitOpen", splitAxis: "x", splitAt: 540, inDur: 0.32, build(c) {
    const k = X.use(c);
    k.bg();
    const m = M.of(c);

    const t0 = T_B15;
    const tFreezeBeam = T("b15@الـBGH");
    const tSnip = T("b15@قلبات");
    const tFlip = T("b15@الموازين");  // fahhh_shock #2 + sub_drop_pure + glint_chime
    const tMed = T("b15@الطبيب");
    const tPat = T("b15@المريض");
    const tBrOut = BR15_AT;           // brStart b15 → b16 (T("b16") - 0.14)

    // Caméra centrée strictement sur cx = 540 (alignée avec splitAt: 540) et s ≤ 0.99 pour garantir X_écran ≤ 897 < 900
    c.camera([
      { at: "b15", s: 0.95, cx: 540, cy: 910 },
      { at: tFlip, s: 0.99, cx: 540, cy: 908, d: 0.42, ease: "out" },
      { at: tMed, s: 0.975, cx: 540, cy: 910, d: 0.75, ease: "inOut" },
    ]);
    c.kick(tFlip, 0.055, 0.34);
    c.shake(tFlip, 10, 0.26);

    // 1. Fond split subtil : volet gauche grisé (X < 540) | volet droit halo jaune #F8CE4E dès tFlip (X > 540)
    const leftWash = el("rect", { x: -600, y: -600, width: 1140, height: 3120, fill: SOFT_GREY, opacity: 0.48 });
    const leftNode = c.node(leftWash);
    leftNode.on((t) => {
      const kLit = E.out(prog(safeT(t), tFlip, 0.26));
      leftWash.setAttribute("opacity", lerp(0.45, 0.74, kLit).toFixed(3));
    });

    const rightClip = mkClip(c, 540, -600, 1140, 3120);
    const rightWash = el("rect", { x: 540, y: -600, width: 1140, height: 3120, fill: YEL, opacity: 0 }, rightClip);
    const rightNode = c.node(rightWash, rightClip);
    rightNode.on((t) => {
      const kLit = E.out(prog(safeT(t), tFlip, 0.26));
      const pPat = AK.beatPulse ? AK.beatPulse(safeT(t), [tFlip, tPat], 0.14, 0.30) : 1;
      rightWash.setAttribute("opacity", clamp(0.18 * kLit * pPat, 0, 0.28).toFixed(3));
    });

    // Rayons jaunes doux & poussières lumineuses dans le volet droit dès la bascule (mouvement continu garanti)
    const raysR = m.rays(750, 815, { n: 12, R: 460, col: YEL, op: 0.22, speed: 11 });
    rightClip.appendChild(raysR.g);
    raysR.on((t, s) => { s.o *= E.out(prog(safeT(t), tFlip, 0.30)); });

    const dustR = m.dust({ x: 560, y: 540, w: 330, h: 580 }, 11, {
      seed: 651, col: YEL_SOFT, stroke: YEL_H, op: 0.72, speed: 16,
    });
    rightClip.appendChild(dustR.g);
    dustR.on((t, s) => { s.o *= E.out(prog(safeT(t), tFlip, 0.28)); });

    // Axe vertical central X = 540 (relie visuellement le splitOpen à la colonne de la balance)
    const splitAxisG = el("g");
    ln(splitAxisG, "M540 470 L540 1230", 5.5, YEL, { opacity: 0.42 });
    ln(splitAxisG, "M540 470 L540 1230", 2.0, INK, { "stroke-dasharray": "10 8", opacity: 0.52 });
    c.node(splitAxisG);

    // 2. D.balanceBGH centrée (540, 880), scale 1.05 — cachée à tBrOut pour relais b15 → b16
    const bal = c.sk((g, p) => {
      if (p.off) return;
      D.balanceBGH(g, {
        tilt: p.tilt,
        snip: p.snip,
        litRight: p.litRight,
        scale: 1.05,
        seed: 6121,
      });
    }, (t) => {
      if (t < 0) return { off: true };
      const tt = safeT(t);
      let tiltVal = -14;
      if (tt < tFreezeBeam) {
        tiltVal = -14 + Math.sin((tt - t0) * 4.6) * 2.2;
      } else if (tt < tFlip) {
        // Figée tendue à -14° à tFreezeBeam, léger frémissement au tranchage du ruban (tSnip)
        const quiver = tt >= tSnip ? Math.sin((tt - tSnip) * 44) * 1.4 : 0;
        tiltVal = -14 + quiver;
      } else {
        const u = prog(tt, tFlip, 0.32);
        if (u < 1) {
          tiltVal = lerp(-14, 24, E.back(u));
        } else {
          // Micro-oscillation vivante après bascule + petit sursaut sur المريض
          const sway = Math.sin((tt - tFlip - 0.32) * 3.8) * 1.4;
          tiltVal = clamp(24 - Math.abs(sway) * 0.6 + sway * 0.4, -24, 24);
        }
      }
      const snipVal = tt < tSnip ? 0 : E.out(prog(tt, tSnip, 0.24));
      const litRight = tt < tFlip ? 0.08 : lerp(0.08, 1.0, E.out(prog(tt, tFlip, 0.26)));
      return {
        off: false,
        tilt: rnd(clamp(tiltVal, -24, 24), 20),
        snip: rnd(snipVal, 30),
        litRight: rnd(litRight, 30),
      };
    }, 540, 880, 1);
    bal.on((t, s) => {
      if (t >= tBrOut) { s.o = 0; return; }
      if (t >= tFlip) {
        const bp = AK.beatPulse ? AK.beatPulse(safeT(t), [tFlip, tMed, tPat], 0.035, 0.28) : 1;
        s.s *= bp;
      }
    });

    // Éclats sur le ruban tranché (tSnip) et sur le plateau droit illuminé (tFlip)
    impactBurst(c, tSnip, 540, 926, { maxR: 84, count: 7, yellow: true, dur: 0.28, seed: 653 });
    impactBurst(c, tFlip, 736, 738, { maxR: 132, count: 10, yellow: true, dur: 0.38, seed: 655 });

    // 3. HUD unique : 2025 · BGH / قلبات الموازين
    const tag15 = tag(c, "2025 · BGH", "قلبات الموازين", {
      yellow: true, nextBeat: "b16", seed: 1151,
    });
    tag15.pulse(tFlip, 0.30, 0.09);
    A.glint(c, 540, 390, 260, 72, tFlip + 0.14);
  } });

  // Relais b14 → b15 (T("b15")-0.12 → T("b15")+0.32) : barre horizontale relie les 2 tampons (295, 620)–(740, 620) autour du pivot (540, 620) et tire l'axe X = 540 vers le bas pour splitOpen
  st.bridge({
    at: BR14_AT,
    dur: BR14_DUR,
    draw(g, p, t) {
      const pL = sc14.worldToScreen(295, 620, t);
      const pR = sc14.worldToScreen(740, 620, t);
      const pPiv14 = sc14.worldToScreen(540, 620, t);
      const pPiv15 = sc15.worldToScreen(540, 880 - 162 * 1.05, t); // pivot haut du fléau de balanceBGH
      const q = E.inOut(p);

      // 1. Les 2 tampons de b14 s'estompent en se rattachant au fléau horizontal
      const stOp = clamp(1 - E.out(clamp(p / 0.52, 0, 1)), 0, 1);
      if (stOp > 0.01) {
        const sc14St = 0.70 * pL.s * lerp(1.0, 0.82, q);
        const sLG = el("g", { transform: `translate(${f(pL.x)} ${f(pL.y)}) scale(${sc14St.toFixed(4)})`, opacity: stOp.toFixed(3) }, g);
        D.marteauTampon(sLG, { mode: "stamp", label: "LG Bielefeld ✓", stampP: 1, rot: lerp(-5, 0, q), w: 310, scale: 1, seed: 6111 });
        const sRG = el("g", { transform: `translate(${f(pR.x)} ${f(pR.y)}) scale(${sc14St.toFixed(4)})`, opacity: stOp.toFixed(3) }, g);
        D.marteauTampon(sRG, { mode: "stamp", label: "OLG Hamm ✓", stampP: 1, rot: lerp(5, 0, q), w: 292, scale: 1, seed: 6113 });
      }

      // 2. Barre horizontale dessinée depuis le pivot (540, 620) vers les 2 tampons, glissant vers le pivot balanceBGH
      const beamSpan = E.out(clamp(p / 0.36, 0, 1));
      const beamFade = p < 0.68 ? 1 : clamp(1 - (p - 0.68) / 0.32, 0, 1);
      const pivX = lerp(pPiv14.x, pPiv15.x, q);
      const pivY = lerp(pPiv14.y, pPiv15.y, q);
      const halfW = lerp(Math.abs(pR.x - pL.x) * 0.5, 206 * 1.05 * pPiv15.s, q) * beamSpan;
      if (beamFade > 0.01 && halfW > 4) {
        const bg = el("g", { opacity: beamFade.toFixed(3) }, g);
        ln(bg, `M${f(pivX - halfW)} ${f(pivY)} L${f(pivX + halfW)} ${f(pivY)}`, 9.5, YEL, { opacity: 0.85 });
        ln(bg, `M${f(pivX - halfW)} ${f(pivY)} L${f(pivX + halfW)} ${f(pivY)}`, 4.8, INK);
        el("circle", { cx: f(pivX - halfW), cy: f(pivY), r: 8.5, fill: YEL, stroke: INK, "stroke-width": 2.4 }, bg);
        el("circle", { cx: f(pivX + halfW), cy: f(pivY), r: 8.5, fill: YEL, stroke: INK, "stroke-width": 2.4 }, bg);
        el("circle", { cx: f(pivX), cy: f(pivY), r: 15, fill: YEL, stroke: INK, "stroke-width": 3.0 }, bg);
        el("circle", { cx: f(pivX), cy: f(pivY), r: 5.5, fill: INK }, bg);
      }

      // 3. Axe vertical X = 540 tiré vers le bas pour ouvrir b15 en splitOpen
      const axisP = E.out(clamp((p - 0.14) / 0.62, 0, 1));
      const axisOp = p < 0.76 ? 1 : clamp(1 - (p - 0.76) / 0.24, 0, 1);
      if (axisP > 0.01 && axisOp > 0.01) {
        const yBot = lerp(pivY, 1245, axisP);
        const ag = el("g", { opacity: axisOp.toFixed(3) }, g);
        ln(ag, `M540 ${f(pivY)} L540 ${f(yBot)}`, 11.0, YEL, { opacity: 0.75 });
        ln(ag, `M540 ${f(pivY)} L540 ${f(yBot)}`, 4.2, INK);
        el("circle", { cx: 540, cy: f(yBot), r: 7.5, fill: YEL, stroke: INK, "stroke-width": 2.4 }, ag);
      }
    },
  });

  // Relais b15 → b16 (T("b16")-0.14 → T("b16")+0.26) : la colonne centrale (540, 880) devient la reliure de D.livreGrundgesetz qui s'ouvre en éventail
  st.bridge({
    at: BR15_AT,
    dur: BR15_DUR,
    draw(g, p, t) {
      const scNext = findScene("b16");
      const pA = sc15.worldToScreen(540, 880, t);
      const pB = scNext ? scNext.worldToScreen(540, 880, t) : { x: pA.x, y: pA.y, s: 1.06 };
      const q = E.inOut(p);
      const cx = lerp(pA.x, pB.x, q);
      const cy = lerp(pA.y, pB.y, q);

      // Phase 1 : balanceBGH s'efface brièvement en laissant sa colonne verticale centrale devenir la reliure
      const balOp = clamp(1 - E.out(clamp(p / 0.36, 0, 1)), 0, 1);
      if (balOp > 0.01) {
        const bg = el("g", {
          transform: `translate(${f(cx)} ${f(cy)}) scale(${(1.05 * pA.s).toFixed(4)})`,
          opacity: balOp.toFixed(3),
        }, g);
        D.balanceBGH(bg, { tilt: 24, snip: 1, litRight: 1, scale: 1, seed: 6121 });
      }

      // Phase 2 : D.livreGrundgesetz s'ouvre en éventail depuis la reliure centrale vers scNext.worldToScreen(540, 880, t)
      const bkP = clamp((p - 0.10) / 0.90, 0, 1);
      if (bkP > 0.01) {
        const bkOp = E.out(clamp(bkP / 0.24, 0, 1));
        const bkScale = lerp(1.00 * pA.s, 1.04 * pB.s, q);
        const bkG = el("g", {
          transform: `translate(${f(cx)} ${f(cy)}) scale(${bkScale.toFixed(4)})`,
          opacity: bkOp.toFixed(3),
        }, g);
        D.livreGrundgesetz(bkG, {
          open: E.inOut(bkP),
          glow: clamp((bkP - 0.30) / 0.70, 0, 1) * 0.5,
          foldBlock: 0,
          scale: 1,
          seed: 6131,
        });
      }
    },
  });
});
