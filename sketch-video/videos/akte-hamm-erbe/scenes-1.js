/* scenes-1.js — AKTE 10 v5 (« الأرض للطبيب » · 100 % vectoriel rough.js/SVG)
 * Acte I partie 1 : 3 scènes (b1, b3, b4) + 3 relais/match-cuts (b1→b3, b3→b4, b4→b5).
 *   - Sc. 1 · b1 [OBJET HERO]       : Quadrillage cadastral + D.parcelleHero (540, 860) animée dès t = 0,
 *                                     hachures vert sauge, 4 bornes jaunes en cascade, X.tag ~250.000 € / 2,3 هكتار.
 *   - Relais b1 → b3 (st.bridge)    : Morph polygone parcelleHero (fold: 0 → 1) → pignon exact fermeEpuree (540, 760).
 *   - Sc. 2 · b3 [DUO / ACTION]     : D.fermeEpuree déployée sous le pignon + PAT1 marche jusqu'en (500, 1140)
 *                                     + 2 silhouettes familiales pointillées (755, 1135) qui s'évaporent + X.tag ~80 عام.
 *   - Relais b3 → b4 (camera zoom)  : Zoom-in continu sur la tête exacte de PAT1 (500, 759) → centre écran (540, 940).
 *   - Sc. 3 · b4 [GROS PLAN VISAGE] : Persona.head(PAT1) scale 2.35 (regard détourné, secousse « non » ±11°,
 *                                     apaisement calm → smile) + D.panneauRefus (745, 670) barré ✗ + X.tag دار العجزة ✗.
 *   - Relais b4 → b5 (st.bridge)    : Croix ✗ (panneauRefus onlyCross) glisse (745, 670) → (540, 780) dans b5,
 *                                     pivote 45° (✗ → +) tout en traçant le cadre rectangulaire de fenêtre autour.
 *
 * Garde-fous stricts :
 *   - 0 image matricielle externe, 0 rouge/rose, blush: false partout.
 *   - 100 % déterministe en t, garde t < 0 dans chaque callback c.sk / node.on.
 *   - Jamais de cue tout-chiffres dans T("...").
 *   - Zone sûre Instagram : X ∈ [110, 900], Y ∈ [285, 1310] ; 1 seul X.tag centré (540, 390).
 */
(window.EP_PARTS = window.EP_PARTS || []).push(function (X) {
  "use strict";
  const {
    st, T, E, prog, lerp, clamp, el, U, INK, PP, D, M, AK,
    P, pe, ph, blinkAt, rnd, tag, aides: A,
  } = X;

  const YEL = A.YEL || "#F8CE4E";
  const MUTED = "#6B686B";
  const WARM_L = "#CFCBC4";
  const WARM_XL = "#EFEFE8";
  const CREAM = "#FBFBF6";

  const safeT = (t) => (Number.isFinite(t) && t >= 0 ? t : 0);
  const f1 = (v) => (Math.round(v * 10) / 10).toFixed(1);
  const lerpPair = (a, b, k) => [rnd(lerp(a[0], b[0], k), 2), rnd(lerp(a[1], b[1], k), 2)];

  // Formatage montant allemand déterministe pour le compteur 0 → 250.000 €
  function fmtEuroK(v) {
    const k = clamp(Math.round(v / 5000) * 5, 0, 250);
    return k <= 0 ? "~0 €" : `~${k}.000 €`;
  }

  // Dessine une silhouette familiale pointillée épurée (épouse ou enfant) qui s'esquisse puis s'évapore
  function drawDottedSilhouette(g, opts) {
    const kind = opts.kind || "spouse";
    const x = opts.x || 0;
    const y = opts.y || 0;
    const drawP = clamp(opts.drawP || 0, 0, 1);
    const evapP = clamp(opts.evapP || 0, 0, 1);
    const dashOff = opts.dashOff || 0;
    if (drawP <= 0.01 || evapP >= 0.99) return;

    const vis = clamp(drawP * 1.4, 0, 1) * (1 - E.in(evapP));
    if (vis <= 0.015) return;

    const riseY = -34 * E.out(evapP);
    const sc = 1 + 0.055 * evapP;
    const root = el("g", {
      transform: `translate(${f1(x)} ${f1(y + riseY)}) scale(${sc.toFixed(3)})`,
      opacity: vis.toFixed(3),
    }, g);

    const isChild = kind === "child";
    const dash = isChild ? "7 6" : "8 6";
    const sw = isChild ? 2.8 : 3.1;
    const strokeReveal = E.out(drawP);

    const dottedPath = (d, extra) => {
      const attrs = Object.assign({
        d,
        fill: "none",
        stroke: MUTED,
        "stroke-width": sw,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-dasharray": strokeReveal < 0.99 ? "1000" : dash,
        "stroke-dashoffset": strokeReveal < 0.99 ? f1(1000 * (1 - strokeReveal)) : f1(dashOff),
      }, extra || {});
      if (strokeReveal < 0.99) attrs.pathLength = "1000";
      return el("path", attrs, root);
    };

    // Ombre sol pointillée très légère
    el("ellipse", {
      cx: 0,
      cy: 3,
      rx: isChild ? 24 : 34,
      ry: isChild ? 5.5 : 7,
      fill: "none",
      stroke: WARM_L,
      "stroke-width": 1.8,
      "stroke-dasharray": "5 5",
      opacity: (0.75 * (1 - evapP)).toFixed(2),
    }, root);

    if (!isChild) {
      // Silhouette conjointe (épouse) — hauteur ~292 px, ancrée sol (0, 0)
      const fillOp = (0.36 * clamp((drawP - 0.25) / 0.75, 0, 1) * (1 - evapP)).toFixed(2);
      const bodyD =
        "M-16 -212 C-34 -204 -42 -184 -44 -148 L-48 -98 C-48 -90 -36 -86 -26 -86 " +
        "L-20 -4 L-6 -4 L-4 -84 L6 -84 L8 -4 L22 -4 L28 -86 " +
        "C38 -86 48 -90 46 -100 L42 -148 C40 -184 32 -204 16 -212 Z";
      el("path", { d: bodyD, fill: WARM_XL, opacity: fillOp }, root);
      el("circle", { cx: 0, cy: -244, r: 27, fill: WARM_XL, opacity: fillOp }, root);
      el("circle", { cx: 23, cy: -259, r: 10.5, fill: WARM_XL, opacity: fillOp }, root);

      // Contours pointillés au trait
      dottedPath(bodyD);
      dottedPath("M-27 -244 A27 27 0 1 1 27 -244 A27 27 0 1 1 -27 -244 Z");
      dottedPath("M14 -264 A10.5 10.5 0 1 1 32 -252");
      // Pli de manche discret
      dottedPath("M-30 -184 Q-36 -148 -34 -116 M30 -184 Q36 -148 34 -116", { "stroke-width": 2.0, opacity: "0.7" });
    } else {
      // Silhouette enfant — hauteur ~192 px, ancrée sol (0, 0), petite main tendue vers la gauche
      const fillOp = (0.36 * clamp((drawP - 0.25) / 0.75, 0, 1) * (1 - evapP)).toFixed(2);
      const bodyD =
        "M-12 -136 C-26 -130 -32 -116 -34 -92 L-44 -76 L-36 -66 L-24 -78 " +
        "L-22 -56 L-16 -4 L-4 -4 L-2 -54 L4 -54 L6 -4 L18 -4 L22 -56 " +
        "L28 -68 C32 -88 30 -114 24 -128 C20 -134 16 -136 12 -136 Z";
      el("path", { d: bodyD, fill: WARM_XL, opacity: fillOp }, root);
      el("circle", { cx: 0, cy: -162, r: 21, fill: WARM_XL, opacity: fillOp }, root);

      dottedPath(bodyD);
      dottedPath("M-21 -162 A21 21 0 1 1 21 -162 A21 21 0 1 1 -21 -162 Z");
      // Petite mèche enfantine en haut
      dottedPath("M-4 -183 Q4 -193 12 -184", { "stroke-width": 2.2 });
    }

    // Petits grains d'encre qui s'envolent lors de l'évaporation
    if (evapP > 0.05) {
      const specks = isChild
        ? [[-18, -145, -14, -46], [12, -168, 16, -54], [-8, -88, -10, -40], [20, -102, 22, -48]]
        : [[-28, -220, -18, -52], [24, -242, 20, -60], [-18, -138, -14, -44], [30, -155, 24, -50], [2, -268, 4, -64]];
      specks.forEach(([sx, sy, dx, dy], idx) => {
        const sp = clamp((evapP - idx * 0.06) / 0.82, 0, 1);
        if (sp <= 0.01 || sp >= 0.99) return;
        const px = sx + dx * E.out(sp);
        const py = sy + dy * E.out(sp);
        const r = lerp(3.4, 1.2, sp);
        el("circle", {
          cx: f1(px),
          cy: f1(py),
          r: r.toFixed(1),
          fill: MUTED,
          opacity: ((1 - sp) * 0.72).toFixed(2),
        }, root);
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════════════════════
   * CONSTANTES PARTAGÉES DES RELAIS (b1 → b3 et b4 → b5)
   * ═══════════════════════════════════════════════════════════════════════════════ */
  const PARC_SIZE = 0.91;   // 685 × 0.91 = 623 px → reste strictement dans X ∈ [110, 900] sous st.view
  const FERME_SCALE = 1.0;  // pignon exact (0,-200)..(±240,0) ancré en (540, 760)
  const SIGN_SCALE = 0.82;  // panneauRefus en (745, 670), bord droit ≤ 892 écran (< 900)

  const tB3 = T("b3");
  const br1Start = 5.52;           // > FREEZE[0] (4.95)
  const br1End = tB3 + 0.24;       // = T("b3") + inDur (5.895 s ≈ 5.90 s)

  const tB5 = T("b5");
  const br3Start = 13.46;          // > FREEZE[2] (12.60)
  const br3Dur = 0.38;             // brEnd = 13.84 s ≈ T("b5") + 0.24

  // Courbe de flottement déterministe de la parcelle en b1 (réutilisée à l'identique par le bridge b1 → b3)
  function parcLiftAt(tt, tFill) {
    const earlyFloat = 0.11 * (0.5 + 0.5 * Math.sin(tt * 3.4));
    const fillLift = 0.38 * E.out(prog(tt, tFill, 0.80)) * (0.78 + 0.22 * Math.sin(tt * 3.1));
    return clamp(earlyFloat + fillLift, 0, 0.65);
  }

  let tFillRef = 3.42;

  /* ═══════════════════════════════════════════════════════════════════════════════
   * SCÈNE 1 — b1 [OBJET HERO] : LA PARCELLE 2,3 HA · ~250.000 € (0,00 → 5,66 s)
   * « مريض خلى للطبيب ديالو أرض دايرة 250 ألف أورو تقريبا، 2,3 هكتار. »
   * ═══════════════════════════════════════════════════════════════════════════════ */
  const sc1 = st.scene({
    from: 0,
    in: "cut",
    inDur: 0,
    build(c) {
      X.use(c);
      const m = M.of(c);

      const tEarth = T("b1@أرض");                 // 1.772 s
      const t250 = T("b1@دايرة") + 0.48;          // 2.528 s (jamais "b1@250" !)
      const tK = T("b1@ألف");                     // 3.164 s
      const tFill = T("b1@أورو") - 0.02;          // 3.420 s
      const tApprox = T("b1@تقريبا");             // 3.664 s
      const tGlint = tApprox + 0.53;              // 4.194 s (sur « 2,3 »)
      const tHa = T("b1@هكتار");                  // 5.030 s
      const tStones = tHa - 0.27;                 // 4.760 s (4 pops en cascade, 4/4 visibles dès FREEZE[0] = 4.95)
      tFillRef = tFill;

      // Poussée caméra franche dès t = 0.00 s (0.89 → 1.01 sur 0–2.30 s) puis dérive douce jusqu'à b3
      c.camera([
        { at: 0, s: 0.89, cx: 540, cy: 916 },
        { at: 0.01, s: 1.01, cx: 540, cy: 908, d: 2.30, ease: "out" },
        { at: 2.32, s: 1.035, cx: 540, cy: 910, d: Math.max(0.8, tB3 - 2.32), ease: "inOut" },
      ]);
      c.kick(tEarth, 0.036, 0.36);
      c.kick(t250, 0.044, 0.42);
      c.kick(tHa, 0.036, 0.38);

      // Fond papier à points + rayons jaunes vifs tournants + poussières dorées actives dès t = 0
      SketchUI.dots(c);
      const rays = m.rays(540, 860, { n: 12, R: 485, col: YEL, op: 0.23, speed: 16 });
      rays.on((t, s) => {
        const tt = safeT(t);
        const boost = 1 + 0.22 * E.out(prog(tt, t250, 0.45));
        s.o *= boost * (tt < br1Start ? 1 : clamp(1 - (tt - br1Start) / 0.18, 0, 1));
      });

      // Halo cadastral jaune respirant dès t = 0 (vivant sur 0–2.40 s, masqué au relais 5.52 s)
      c.sk(
        (g, p) => {
          if (p.op <= 0.015) return;
          AK.drawYellowGlow(g, { x: 540, y: 860, rx: p.rx, ry: p.ry, opacity: p.op });
        },
        (t) => {
          const tt = safeT(t);
          if (tt >= br1Start) return { rx: 1, ry: 1, op: 0 };
          const wave = 0.5 + 0.5 * Math.sin(tt * 4.4);
          const surge = E.out(prog(tt, tEarth, 0.40));
          return {
            rx: rnd(175 + wave * 68 + surge * 45, 8),
            ry: rnd(125 + wave * 48 + surge * 32, 8),
            op: rnd(0.26 + wave * 0.22 + surge * 0.12, 25),
          };
        },
        0,
        0,
        1
      );

      m.dust({ x: 170, y: 495, w: 720, h: 640 }, 16, {
        seed: 101,
        col: "#F8CE4E",
        stroke: "#C99B1D",
        r: 3.8,
        op: 0.68,
        speed: 26,
      });

      // Élément 1 (Hero) : D.parcelleHero centrée (540, 860), tracé vif + déploiement continu dès t = 0.00 s
      const parcelle = c.sk(
        (g, p) => D.parcelleHero(g, p),
        (t) => {
          const tt = safeT(t);
          // 0.00–1.77 s : tracé 0.14 → 0.62 ; 1.77–2.35 s : accélération 0.62 → 1.0
          const tr1 = lerp(0.14, 0.62, prog(tt, 0, tEarth));
          const tr2 = lerp(0.62, 1.0, E.out(prog(tt, tEarth, Math.max(0.25, 2.35 - tEarth))));
          const trace = tt < tEarth ? tr1 : tr2;

          // Hachures vert sauge #4A7C59 à 3.42 s
          const fill = E.out(prog(tt, tFill, 0.78));

          // 4 bornes cadastrales jaunes en cascade à 4.76 s (4/4 visibles dès FREEZE[0] = 4.95)
          const stones = [0, 1, 2, 3].map((i) => rnd(E.out(prog(tt, tStones + i * 0.04, 0.18)), 20));

          const lift = parcLiftAt(tt, tFill);
          return {
            trace: rnd(trace, 30),
            fill: rnd(fill, 30),
            stones,
            loupe: false,
            fold: 0,
            lift: rnd(lift, 25),
            size: PARC_SIZE,
            seed: 5101,
          };
        },
        540,
        860,
        1
      );
      parcelle.on((t, s) => {
        const tt = safeT(t);
        if (tt >= br1Start) { s.o = 0; return; }
        const intro = E.out(prog(tt, 0, 1.78));
        const settle = 1 - E.inOut(prog(tt, br1Start - 0.35, 0.30));
        const sq = AK.squashPop(tt, tEarth, 0.32, 0.07);
        const bp = AK.beatPulse(tt, [t250, tFill, tHa], 0.036, 0.28);
        const breath = 1 + 0.014 * Math.sin(tt * 3.4) * settle;
        s.px = 540; s.py = 860;
        s.y += lerp(32, 0, intro);
        s.sx *= lerp(0.90, 1.0, intro) * sq.sx * bp * breath;
        s.sy *= lerp(0.90, 1.0, intro) * sq.sy * bp * breath;
      });

      // Éclats cinétiques & ondes douces sur 1.77 s, 2.53 s, 3.42 s et 5.03 s (masqués au relais 5.52 s)
      c.sk(
        (g, p) => {
          AK.drawShockwave(g, 540, 860, p.pe, { maxR: 215, ryRatio: 0.62, yellow: true, rings: 2, sw: 5 });
          AK.drawShockwave(g, 540, 860, p.p1, { maxR: 225, ryRatio: 0.62, yellow: true, rings: 2, sw: 5 });
          AK.drawShockwave(g, 540, 860, p.p2, { maxR: 245, ryRatio: 0.60, yellow: true, rings: 2, sw: 5.2 });
          AK.drawInkSparks(g, 540, 855, p.se, { count: 8, maxR: 185, yellow: true, seed: 13 });
          AK.drawInkSparks(g, 540, 855, p.s1, { count: 8, maxR: 185, yellow: true, seed: 14 });
          AK.drawInkSparks(g, 540, 855, p.s2, { count: 10, maxR: 205, yellow: true, seed: 15 });
        },
        (t) => {
          const tt = safeT(t);
          if (tt >= br1Start) return { pe: 0, p1: 0, p2: 0, se: 0, s1: 0, s2: 0 };
          return {
            pe: rnd(prog(tt, tEarth, 0.46), 20),
            p1: rnd(prog(tt, t250, 0.48), 20),
            p2: rnd(prog(tt, tHa, 0.44), 20),
            se: rnd(prog(tt, tEarth, 0.36), 20),
            s1: rnd(prog(tt, tFill, 0.38), 20),
            s2: rnd(prog(tt, tHa, 0.38), 20),
          };
        },
        0,
        0,
        1
      );

      // Repère HUD unique centré (540, 390) : ~250.000 € (slam + compteur 0 → 250.000 € à 2.53 s) / 2,3 هكتار
      const tagPrice = tag(c, "~250.000 €", "2,3 هكتار", {
        at: t250,
        nextBeat: "b3",
        yellow: true,
        slam: true,
        dur: 0.22,
        size: 52,
        w: 378,
        countFrom: 0,
        countTo: 250000,
        countAt: t250,
        countDur: 0.62,
        countFmt: fmtEuroK,
        seed: 101,
      });
      tagPrice.on((t, s) => {
        const tt = safeT(t);
        s.px = 540; s.py = 390;
        s.s *= AK.beatPulse(tt, [tK, tGlint, tHa], 0.048, 0.26);
      });
      A.glint(c, 540, 390, 366, 76, tGlint, { dur: 0.40, yellow: true });
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════════════
   * SCÈNE 2 — b3 [DUO / ACTION] : LA FERME ÉPURÉE & PAT1 SEUL (5,66 → 9,30 s)
   * « واحد الفلاح متقاعد تقريبا فالعمر ديالو 80 عام، ما مزوجش، ما عندوش ولاد. »
   * ═══════════════════════════════════════════════════════════════════════════════ */
  const sc2 = st.scene({
    from: "b3",
    in: "fade",
    inDur: 0.24,
    build(c) {
      X.use(c);
      const m = M.of(c);

      const t0 = T("b3");                       // 5.655 s
      const tFarm = T("b3@الفلاح");             // 5.827 s
      const t80 = T("b3@ديالو") + 0.22;         // 7.559 s (jamais "b3@80" !)
      const tAge = T("b3@عام");                 // 7.870 s
      const tSingle = T("b3@مزوجش");            // 8.198 s
      const tKids = T("b3@ولاد");               // 8.956 s

      // Caméra posée puis zoom-in exact sur la tête de PAT1 (500, 759) sur 9.10–9.30 s → écran (540, 940)
      c.camera([
        { at: t0, s: 1.00, cx: 540, cy: 910 },
        { at: t0 + 0.02, s: 1.02, cx: 534, cy: 904, d: Math.max(0.5, 9.06 - t0), ease: "inOut" },
        { at: 9.10, s: 2.25, cx: 500, cy: 759, d: 0.20, ease: "in" },
      ]);
      c.kick(tAge, 0.024, 0.34);

      // Fond quasi nu : papier à points + simple ligne de sol premier plan + poussières légères
      SketchUI.dots(c);
      const fgGround = el("g");
      const cg = U.ctx(fgGround, 5231, false, 1);
      U.stroke(cg, "g1", "M165 1142 L865 1142", { sw: 2.4, stroke: WARM_L, r: 0.7, single: true });
      el("line", { x1: 230, y1: 1152, x2: 345, y2: 1152, stroke: WARM_L, "stroke-width": 1.6, "stroke-linecap": "round" }, fgGround);
      el("line", { x1: 660, y1: 1152, x2: 795, y2: 1152, stroke: WARM_L, "stroke-width": 1.6, "stroke-linecap": "round" }, fgGround);
      c.node(fgGround).fade(t0 + 0.14, 0.30);

      m.dust({ x: 180, y: 520, w: 680, h: 560 }, 8, {
        seed: 404,
        col: "#FFF6CC",
        stroke: "#E2BE48",
        op: 0.45,
        speed: 12,
      });

      // Élément 1 : D.fermeEpuree centrée (540, 760), révélée à br1End (5.90 s) et déployée sur 5.90–6.55 s
      const ferme = c.sk(
        (g, p) => D.fermeEpuree(g, p),
        (t) => {
          const tt = safeT(t);
          const unfold = E.out(prog(tt, br1End, Math.max(0.25, 6.55 - br1End)));
          const smoke = ((Math.max(0, tt - br1End) * 0.30) % 1 + 1) % 1;
          const wind = 3.6 * Math.sin(tt * 2.2);
          return {
            p: rnd(unfold, 30),
            smoke: rnd(smoke, 25),
            wind: rnd(wind, 10),
            scale: FERME_SCALE,
            seed: 5201,
          };
        },
        540,
        760,
        1
      );
      ferme.on((t, s) => {
        if (safeT(t) < br1End) s.o = 0;
      });

      // Élément 2 : 2 silhouettes familiales pointillées à droite (755, 1135) — s'esquissent puis s'évaporent sur 8.20 / 8.96 s
      c.sk(
        (g, p) => {
          drawDottedSilhouette(g, {
            kind: "spouse",
            x: 708,
            y: 1135,
            drawP: p.d1,
            evapP: p.e1,
            dashOff: p.off,
          });
          drawDottedSilhouette(g, {
            kind: "child",
            x: 796,
            y: 1135,
            drawP: p.d2,
            evapP: p.e2,
            dashOff: -p.off,
          });
        },
        (t) => {
          const tt = safeT(t);
          // Épouse : esquisse 7.82 → 8.20 s (« ما مزوجش »), lisible à FREEZE[1] = 8.65, évaporation 8.56 → 9.08 s
          const d1 = prog(tt, tSingle - 0.38, 0.38);
          const e1 = prog(tt, tSingle + 0.36, 0.52);
          // Enfant : esquisse 8.22 → 8.60 s, lisible à FREEZE[1] = 8.65, évaporation 8.90 → 9.26 s (« ولاد »)
          const d2 = prog(tt, tSingle + 0.02, 0.38);
          const e2 = prog(tt, tKids - 0.06, 0.34);
          return {
            d1: rnd(d1, 25),
            e1: rnd(e1, 25),
            d2: rnd(d2, 25),
            e2: rnd(e2, 25),
            off: Math.round(tt * 14),
          };
        },
        0,
        0,
        1
      );

      // Élément 3 : PAT1 (X.P.PAT1, X.pe, scale 1.05, blush: false) entre de gauche et marche jusqu'en (500, 1140) sur 5.83–7.40 s
      const walkDur = Math.max(0.5, 7.40 - tFarm);
      const patWalkCfg = {
        x0: 215,
        x1: 500,
        t0: tFarm,
        dur: walkDur,
        scale: 1.05,
        facing: 1,
        expr: "calm",
        headBob: true,
        standView: "front",
        endFacing: 1,
        endExpr: "calm",
        talk: 0,
      };
      const patMeta = AK.walkState(tFarm, patWalkCfg);
      AK.attachStepDust(c, patMeta.stepEvents, patMeta.xAt, 1140, 0.92, { dur: 0.38, dir: 1, seed: 411 });

      const pat = pe(0, 1140, 1.05, (t) => {
        const tt = safeT(t);
        const ws = AK.walkState(tt, patWalkCfg);
        const bl = rnd(blinkAt(tt, 3), 10);
        if (ws.moving) {
          return Object.assign({}, P.PAT1, ws.pose, {
            look2: [0.80, -0.08],
            blush: false,
            talk: 0,
            blink: bl,
          });
        }
        // Après 7.40 s : pose vivante de face en (500, 1140), tête monde en (500, 759)
        const loneK = E.out(prog(tt, tSingle - 0.14, 0.38));
        const kidsK = E.out(prog(tt, tKids - 0.12, 0.26));
        const zoomSettle = E.inOut(prog(tt, 8.98, 0.16)); // redresse la tête pile en (500, 759) pour le zoom-in b4
        const nod = AK.poseNod(tt, { tStart: tAge - 0.06, count: 1, period: 0.40, amp: 4.5 });
        const sway = Math.sin(tt * 2.3) * (1 - zoomSettle);
        const lookRight = loneK * (1 - zoomSettle);
        const expr = tt >= 8.96 ? "worried" : (tt >= tSingle - 0.05 ? "sad" : "calm");

        return Object.assign({}, P.PAT1, PP.stand, {
          view: "front",
          facing: 1,
          expr,
          blush: false,
          torsoLean: rnd((1.6 * loneK + sway * 0.4) * (1 - zoomSettle), 10),
          headTilt: rnd((nod.headTilt + 3.2 * loneK + 1.8 * kidsK + sway * 0.5) * (1 - zoomSettle), 10),
          armL: lerpPair([-8, 10], [-11, 16], loneK * (1 - zoomSettle * 0.5)),
          armR: lerpPair([8, -10], [11, -16], loneK * (1 - zoomSettle * 0.5)),
          look2: [
            rnd(lerp(0.05, 0.72, lookRight), 20),
            rnd(lerp(0.0, 0.18, Math.max(lookRight * 0.6, kidsK * 0.5)), 20),
          ],
          talk: 0,
          blink: bl,
        });
      });
      pat.on((t, s) => {
        const tt = safeT(t);
        const ws = AK.walkState(tt, patWalkCfg);
        const fadeIn = E.out(prog(tt, t0 + 0.08, 0.18));
        const zoomSettle = E.inOut(prog(tt, 8.98, 0.16));
        s.o *= fadeIn;
        s.x += ws.x;
        s.y += ws.dy + (ws.moving ? 0 : Math.sin(tt * 2.5) * 1.9 * (1 - zoomSettle));
      });

      // Repère HUD unique centré (540, 390) : ~80 عام (compteur 60 → 80 à 7.56 s) / فلاح متقاعد
      const tagAge = tag(c, "~80 عام", "فلاح متقاعد", {
        nextBeat: "b4",
        yellow: true,
        size: 48,
        w: 306,
        countFrom: 60,
        countTo: 80,
        countAt: t80,
        countDur: 0.36,
        countFmt: (v) => `~${Math.round(v)} عام`,
        seed: 401,
      });
      tagAge.on((t, s) => {
        const tt = safeT(t);
        s.px = 540; s.py = 390;
        s.s *= AK.beatPulse(tt, [t80, tAge], 0.048, 0.26);
      });
      A.glint(c, 540, 390, 294, 70, t80 + 0.08, { dur: 0.36, yellow: true });
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════════════
   * RELAIS b1 → b3 (st.bridge · at: 5.52, brEnd = T("b3") + 0.24 ≈ 5.90 s)
   * Morph polygone exact : parcelleHero replie ses 4 coins en pignon triangulaire
   * (fold: 0 → 1) tout en glissant vers la position écran du pignon fermeEpuree (540, 760).
   * ═══════════════════════════════════════════════════════════════════════════════ */
  st.bridge({
    at: br1Start,
    dur: br1End - br1Start,
    draw(g, p, t) {
      const q = E.inOut(p);
      const p0 = sc1.worldToScreen(540, 860, t);
      const p1 = sc2.worldToScreen(540, 760, t);
      const s0 = p0.s * PARC_SIZE;
      const s1 = p1.s * FERME_SCALE;
      // À fold = 1, le pignon de parcelleHero a ses avant-toits à y = -100 local et sommet à y = -300 :
      // aligner son origine sur (p1.x, p1.y + 100 * s1) superpose exactement les 3 sommets sur fermeEpuree !
      const bx = lerp(p0.x, p1.x, q);
      const by = lerp(p0.y, p1.y + 100 * s1, q);
      const bs = lerp(s0, s1, q);

      const pg = el("g", {
        transform: `translate(${f1(bx)} ${f1(by)}) scale(${bs.toFixed(4)})`,
      }, g);
      D.parcelleHero(pg, {
        trace: 1,
        fill: 1,
        stones: 4,
        loupe: false,
        fold: rnd(q, 40),
        lift: rnd(parcLiftAt(br1Start, tFillRef), 25),
        size: 1,
        seed: 5101,
      });

      // Fin de morph (q > 0.80) : fondu exact du pignon fermeEpuree (p = 0) pour un relais sans saut
      if (q > 0.80) {
        const gOp = clamp((q - 0.80) / 0.20, 0, 1);
        const fg = el("g", {
          transform: `translate(${f1(bx)} ${f1(by - 100 * bs)}) scale(${bs.toFixed(4)})`,
          opacity: gOp.toFixed(3),
        }, g);
        D.fermeEpuree(fg, { p: 0, smoke: 0, wind: 0, scale: 1, seed: 5201 });
      }
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════════════
   * SCÈNE 3 — b4 [GROS PLAN VISAGE] : REFUS DE LA MAISON DE RETRAITE (9,30 → 13,60 s)
   * « ما عندوش مع عائلتو، ورافض الفكرة ديال أنه يمشي دار العجزة، بغى يبقى فالفيرما ديالو. »
   * ═══════════════════════════════════════════════════════════════════════════════ */
  const sc3 = st.scene({
    from: "b4",
    in: "zoomIn",
    inOrigin: [540, 940],
    inDur: 0.26,
    build(c) {
      X.use(c);
      const m = M.of(c);

      const t0 = T("b4");                       // 9.300 s
      const tFam = T("b4@عائلتو");              // 9.843 s
      const tRef = T("b4@ورافض");               // 10.394 s
      const tHeim = T("b4@العجزة");             // 11.827 s
      const tWant = T("b4@بغى");                // 12.316 s
      const tFarm = T("b4@فالفيرما");           // 12.734 s

      // Caméra raccord exact à l'entrée (540, 910) → (540, 940) écran, puis léger recul/décalage
      // pour cadrer PAT1 à gauche (445, 850) et panneauRefus à droite (745, 670) strictement dans X ≤ 900
      c.camera([
        { at: t0, s: 1.00, cx: 540, cy: 910 },
        { at: 9.56, s: 0.96, cx: 564, cy: 898, d: 0.54, ease: "inOut" },
        { at: 10.12, s: 0.975, cx: 562, cy: 894, d: Math.max(0.8, tB5 - 10.12), ease: "inOut" },
      ]);
      c.kick(tRef, 0.036, 0.34);
      c.kick(tFarm, 0.026, 0.34);

      // Fond papier à points + lueur dorée chaleureuse à l'apaisement (12.32 s) + poussières douces
      SketchUI.dots(c);
      c.sk(
        (g, p) => {
          if (p.op <= 0.015) return;
          AK.drawYellowGlow(g, { x: 445, y: 850, rx: p.rx, ry: p.ry, opacity: p.op });
        },
        (t) => {
          const tt = safeT(t);
          const k = E.out(prog(tt, tWant, 0.44));
          const pulse = 0.5 + 0.5 * Math.sin(Math.max(0, tt - tWant) * 5.2);
          return {
            rx: rnd(210 + pulse * 20, 8),
            ry: rnd(205 + pulse * 18, 8),
            op: rnd(k * (0.34 + pulse * 0.14), 25),
          };
        },
        0,
        0,
        1
      );
      m.dust({ x: 185, y: 510, w: 690, h: 590 }, 8, {
        seed: 441,
        col: "#FFF6CC",
        stroke: "#E2BE48",
        op: 0.46,
        speed: 13,
      });

      // Élément 1 : Très gros plan Persona.head(PAT1) scale 2.35, blush: false
      // Initialisé en (540, 910) [raccord exact b3] → glisse vers (445, 850) sur 9.56–10.10 s
      const patHead = ph(0, 0, 2.35, (t) => {
        const tt = safeT(t);
        const bl = rnd(blinkAt(tt, 6), 10);

        // Regard qui se détourne à gauche sur « عائلتو » (9.84 s)
        const awayK = E.inOut(prog(tt, tFam, 0.24)) * (1 - E.inOut(prog(tt, tRef, 0.16)));

        // Secousse nette de tête « non » (-11° ↔ +11°) à 10.39 s + rappel sec sur « العجزة » (11.83 s)
        const sh1 = AK.poseShakeHead(tt, { tStart: tRef, count: 3, period: 0.36, amp: 11 });
        const sh2 = AK.poseShakeHead(tt, { tStart: tHeim, count: 1, period: 0.34, amp: 8 });

        // Apaisement (calm → smile) dès 12.32 s (« بغى يبقى فالفيرما »)
        const calmK = E.out(prog(tt, tWant, 0.35));
        const nod = AK.poseNod(tt, { tStart: tFarm, count: 1, period: 0.44, amp: 5.5 });

        let expr = "worried";
        if (tt >= tFarm) expr = "smile";
        else if (tt >= tWant) expr = "calm";
        else if (tt >= tRef && tt < tRef + 1.15) expr = "angry";
        else if (tt >= tHeim && tt < tWant) expr = "angry";
        else if (tt >= tFam && tt < tRef) expr = "sad";

        const shakeActive = tt >= tRef && tt < tWant;
        const lookX = shakeActive
          ? clamp(sh1.lookX + sh2.lookX + 0.35 * (1 - Math.abs(sh1.lookX)), -0.9, 0.9)
          : lerp(lerp(0.05, -0.82, awayK), 0.10, calmK);
        const lookY = shakeActive
          ? -0.10
          : lerp(lerp(0.05, 0.16, awayK), -0.05, calmK);

        const headTilt =
          -4.0 * awayK +
          sh1.headTilt +
          sh2.headTilt +
          nod.headTilt +
          1.2 * Math.sin(tt * 2.2) * (1 - (shakeActive ? 0.8 : 0));

        return Object.assign({}, P.PAT1, {
          view: "front",
          facing: 1,
          neck: true,
          expr,
          blush: false,
          headTilt: rnd(headTilt, 10),
          look2: [rnd(lookX, 20), rnd(lookY, 20)],
          talk: 0,
          blink: bl,
        });
      });
      patHead.on((t, s) => {
        const tt = safeT(t);
        const slideK = E.inOut(prog(tt, 9.56, 0.54));
        const sh1 = AK.poseShakeHead(tt, { tStart: tRef, count: 3, period: 0.36, amp: 11 });
        const sh2 = AK.poseShakeHead(tt, { tStart: tHeim, count: 1, period: 0.34, amp: 8 });
        const nod = AK.poseNod(tt, { tStart: tFarm, count: 1, period: 0.44, amp: 5.5 });
        const breatheY = Math.sin(tt * 2.4) * 3.0 * slideK;
        s.x += lerp(540, 445, slideK) + (sh1.dx + sh2.dx) * 1.35;
        s.y += lerp(910, 850, slideK) + nod.dy * 1.4 + breatheY;
      });

      // Élément 2 : D.panneauRefus (« دار العجزة ») à droite (745, 670), scale 0.82, barré ✗ en direct à 10.39 s
      const signInAt = tFam + 0.12; // 9.96 s — planté net juste avant la croix ✗ à 10.39 s
      const panneau = c.sk(
        (g, p) => D.panneauRefus(g, p),
        (t) => {
          const tt = safeT(t);
          const strike = E.out(prog(tt, tRef, 0.42));
          return {
            strike: rnd(strike, 30),
            rot: 0,
            onlyCross: false,
            scale: SIGN_SCALE,
            seed: 5301,
          };
        },
        745,
        670,
        1
      );
      panneau.pop(signInAt, 0.28);
      panneau.on((t, s) => {
        const tt = safeT(t);
        if (tt >= br3Start) { s.o = 0; return; }
        // Micro-secousse à la frappe de la croix noire ✗ (10.39 s)
        const u = tt - tRef;
        const jolt = u > 0 && u < 0.48 ? Math.exp(-8 * u) * Math.sin(u * 38) : 0;
        s.px = 745; s.py = 670;
        s.r += jolt * 4.8;
        s.x += jolt * 5.0;
        s.s *= AK.beatPulse(tt, [tRef, tHeim], 0.042, 0.26);
      });

      // Éclats d'encre au tracé de la croix ✗ sur panneauRefus (0 rouge)
      c.sk(
        (g, p) => {
          AK.drawInkSparks(g, 745, 658, p.s1, { count: 8, maxR: 132, yellow: false, seed: 418 });
          AK.drawGlint(g, 560, 740, 26, p.g1, { yellow: true });
        },
        (t) => {
          const tt = safeT(t);
          if (tt >= br3Start) return { s1: 0, g1: 0 };
          return {
            s1: rnd(prog(tt, tRef + 0.14, 0.36), 20),
            g1: rnd(prog(tt, tFarm + 0.06, 0.46), 20),
          };
        },
        0,
        0,
        1
      );

      // Repère HUD unique centré (540, 390) : دار العجزة ✗ / بغى الفيرما
      const tagHeim = tag(c, "دار العجزة ✗", "بغى الفيرما", {
        nextBeat: "b5",
        yellow: true,
        size: 46,
        w: 348,
        seed: 404,
      });
      tagHeim.on((t, s) => {
        const tt = safeT(t);
        s.px = 540; s.py = 390;
        s.s *= AK.beatPulse(tt, [tRef, tFarm], 0.046, 0.26);
      });
      A.glint(c, 540, 390, 336, 70, tFarm + 0.02, { dur: 0.36, yellow: true });
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════════════
   * RELAIS b4 → b5 (st.bridge · at: 13.46, dur: 0.38 → brEnd = 13.84 s = T("b5") + 0.24)
   * La croix noire ✗ (D.panneauRefus onlyCross) glisse de (745, 670) dans b4 vers (540, 780)
   * dans b5 en pivotant de 45° (✗ → +) tout en traçant le cadre rectangulaire de fenêtre autour.
   * ═══════════════════════════════════════════════════════════════════════════════ */
  st.bridge({
    at: br3Start,
    dur: br3Dur,
    draw(g, p, t) {
      const q = E.inOut(p);
      // Lookup paresseux de la scène b5 (construite dans scenes-2.js)
      const scNext = st.scenes.find((s) => s.def && s.def.from === "b5");
      // Centre exact de la croix sur panneauRefus (offset -14 * SIGN_SCALE) et ratio de rayon 124 / 152
      const p0 = sc3.worldToScreen(745, 670 - 14 * SIGN_SCALE, t);
      const p1 = scNext ? scNext.worldToScreen(540, 780, t) : { x: 540, y: 780, s: 1.06 };
      const s0 = p0.s * SIGN_SCALE * (124 / 152);
      const s1 = p1.s * 1.03;

      const bx = lerp(p0.x, p1.x, q);
      const by = lerp(p0.y, p1.y, q);
      const bs = lerp(s0, s1, q);

      const wg = el("g", {
        transform: `translate(${f1(bx)} ${f1(by)}) scale(${bs.toFixed(4)})`,
      }, g);

      // Cadre rectangulaire de fenêtre (312 × 312, identique à D.tasseVapeur) qui se trace autour des croisillons
      const frameP = E.out(clamp((p - 0.16) / 0.84, 0, 1));
      if (frameP > 0.01) {
        const fw = 156, fh = 156;
        // Fond vitré matinal doux qui s'éclaire à la fin du morph
        const glassOp = clamp((p - 0.52) / 0.48, 0, 1) * 0.78;
        if (glassOp > 0.02) {
          el("rect", {
            x: -fw + 8,
            y: -fh + 8,
            width: 296,
            height: 296,
            rx: 4,
            fill: CREAM,
            opacity: glassOp.toFixed(2),
          }, wg);
        }
        const outD = U.rrect(-fw, -fh, 312, 312, 6);
        el("path", {
          d: outD,
          fill: "none",
          stroke: INK,
          "stroke-width": 4.2,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          pathLength: "1000",
          "stroke-dasharray": "1000",
          "stroke-dashoffset": f1(1000 * (1 - frameP)),
        }, wg);
        const inP = clamp((frameP - 0.22) / 0.78, 0, 1);
        if (inP > 0.01) {
          const inD = U.rrect(-fw + 12, -fh + 12, 288, 288, 3);
          el("path", {
            d: inD,
            fill: "none",
            stroke: MUTED,
            "stroke-width": 2.0,
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            pathLength: "1000",
            "stroke-dasharray": "1000",
            "stroke-dashoffset": f1(1000 * (1 - inP)),
          }, wg);
        }
        // Appui de fenêtre qui apparaît juste avant le relais vers tasseVapeur
        const sillOp = clamp((p - 0.68) / 0.32, 0, 1);
        if (sillOp > 0.02) {
          el("path", {
            d: U.rrect(-fw - 20, fh - 4, 352, 20, 5),
            fill: WARM_L,
            stroke: INK,
            "stroke-width": 3.0,
            opacity: sillOp.toFixed(2),
          }, wg);
        }
      }

      // Croix noire ✗ qui pivote de 45° en croisillons droits '+'
      D.panneauRefus(wg, {
        strike: 1,
        rot: rnd(45 * q, 10),
        onlyCross: true,
        scale: 1,
        seed: 5301,
      });
    },
  });
});
