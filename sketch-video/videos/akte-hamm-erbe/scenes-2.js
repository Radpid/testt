/* scenes-2.js — PARTIE 2 d'AKTE 10 v5 « الأرض للطبيب » (100 % vectoriel rough.js + SVG pur)
 * 5 scènes en alternance stricte + 5 relais/match-cuts géométriques (b5 → b6 → b7a → b8 → b7 → b9), 100 % relatifs à T(...) :
 *   - Sc. 4 · b5  [OBJET HERO]       : Partie 1 D.tasseVapeur + fenêtre '+' + médaillon BEK (casual) 1985 ;
 *                                      Partie 2 tasse glissée (315, 1020) + BEK agrandie (575, 735) + halo doré + sceau héritière (765, 845) + mini ferme/parcelle (595, 1095)
 *       Relais b5→b6 (T("b6")-0.14 → T("b6")+0.26) : tasse (315, 1020) scale 0.70 → volute centrale → stéthoscope sur MED (620, 982)
 *   - Sc. 5 · b6  [DUO / ACTION]     : sol épuré, MED (coat, 0 badge) + D.stethoscopeHero(wear) ↔ PAT1 marche + poignée de main
 *       Relais b6→b7a (T("b7a")-0.12 → T("b7a")+0.34) : pavillon rond (620, 982) → loupe r=265 (540, 840) synchronisé iris b7a
 *   - Sc. 6 · b7a [OBJET HERO]       : D.parcelleHero({ loupe: true }) 2,3 ha + flèche-arc jaune PAT1 → MED
 *       Relais b7a→b8 (T("b8")-0.12 → T("b8")+0.30) : flèche-arc se redresse en rail vertical X=540 pour splitOpen b8
 *   - Sc. 7 · b8  [SPLIT / CONTRASTE]: axe X=540, gauche porte toc-toc | droite combiné filaire sec
 *       Relais b8→b7 (T("b7")-0.14 → T("b7")+0.24) : cordon noir tendu → tracé contour rectangulaire exact du Vertrag (520×680)
 *   - Sc. 8 · b7  [OBJET HERO]       : D.contratPlume (unroll → signature plume live → sceau cire jaune)
 *       Relais b7→b9 (T("b9")-0.12 → T("b9")+0.26) : sceau cire jaune se pince en 2 cônes sablier → (715, 860) dans b9
 *
 * Règles v5 : 0 image raster, 0 rouge/rose (blush: false partout), vert sauge #4A7C59 uniquement dans parcelleHero,
 * BEK strictement casual, 1 seul X.tag actif à la fois en (540, 390), zone IG X ∈ [110, 900], Y ∈ [285, 1310],
 * 100 % déterministe avec garde t < 0 dans tous les callbacks c.sk.
 */
(window.EP_PARTS = window.EP_PARTS || []).push(function (X) {
  "use strict";
  const {
    st, T, E, prog, lerp, clamp, el, U, MAT, INK, PE, PP, D, M, AK,
    P, BASE, blinkAt, rnd, pp, ph, breathe, aides: A,
  } = X;

  const YEL = "#F8CE4E";
  const YEL_D = "#D8A420";
  const YEL_L = "#FEF4CF";
  const CREAM = "#FBFBF6";
  const WHITE = "#FFFFFF";
  const DARK = "#3A383A";
  const MUTED = "#6B686B";
  const WARM_M = "#9B9790";
  const WARM_L = "#CFCBC4";
  const WARM_XL = "#EFEFE8";
  const SH = "#D8D5CE";

  // Repères 100 % relatifs à T(...) pour les 5 relais de scenes-2.js (brEnd === T(nextBeat) + inDur)
  const BR5_START = T("b6") - 0.14;
  const BR5_DUR = 0.40;
  const BR5_END = BR5_START + BR5_DUR;     // T("b6") + 0.26

  const BR6_START = T("b7a") - 0.12;
  const BR6_DUR = 0.46;
  const BR6_END = BR6_START + BR6_DUR;     // T("b7a") + 0.34

  const BR7A_START = T("b8") - 0.12;
  const BR7A_DUR = 0.42;
  const BR7A_END = BR7A_START + BR7A_DUR;  // T("b8") + 0.30

  const BR8_START = T("b7") - 0.14;
  const BR8_DUR = 0.38;
  const BR8_END = BR8_START + BR8_DUR;     // T("b7") + 0.24

  const BR7_START = T("b9") - 0.12;
  const BR7_DUR = 0.38;
  const BR7_END = BR7_START + BR7_DUR;     // T("b9") + 0.26

  // Position & phase vapeur de la tasse à la fin de b5 (raccord exact b5 → b6)
  const CUP2_X = 315;
  const CUP2_Y = 1020;
  const CUP2_SCALE = 0.70;
  const b5SteamAt = (tt) => ((Math.max(0, tt - T("b5")) * 0.54) % 10);

  const f = (v) => Math.round(v * 10) / 10;
  const safeT = (t) => (Number.isFinite(t) && t >= 0 ? t : 0);
  const qt = (t, hz = 24) => rnd(safeT(t), hz);
  const sCurve = (p) => {
    const u = clamp(p, 0, 1);
    return u * u * (3 - 2 * u);
  };
  const lerp2 = (a, b, k) => [rnd(lerp(a[0], b[0], k), 10), rnd(lerp(a[1], b[1], k), 10)];
  const fmtThousands = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const findScene = (id) => st.scenes.find((s) => s.def && s.def.from === id) || null;

  let _clipUid = 200;
  const ln = (g, d, sw, stroke, extra) => el("path", Object.assign({
    d,
    fill: "none",
    stroke: stroke || INK,
    "stroke-width": sw != null ? sw : 2.6,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  }, extra), g);

  const circD = (cx, cy, r) =>
    `M${f(cx - r)} ${f(cy)} A${f(r)} ${f(r)} 0 1 1 ${f(cx + r)} ${f(cy)} A${f(r)} ${f(r)} 0 1 1 ${f(cx - r)} ${f(cy)} Z`;

  function polyD(pts, close) {
    if (!pts || !pts.length) return "";
    return "M" + pts.map((pt) => `${f(pt[0])} ${f(pt[1])}`).join(" L") + (close ? " Z" : "");
  }

  function evalQuad(p0, p1, p2, u) {
    const inv = 1 - u;
    return [
      inv * inv * p0[0] + 2 * inv * u * p1[0] + u * u * p2[0],
      inv * inv * p0[1] + 2 * inv * u * p1[1] + u * u * p2[1],
    ];
  }

  function evalCubic(p0, p1, p2, p3, u) {
    const inv = 1 - u;
    return [
      inv * inv * inv * p0[0] + 3 * inv * inv * u * p1[0] + 3 * inv * u * u * p2[0] + u * u * u * p3[0],
      inv * inv * inv * p0[1] + 3 * inv * inv * u * p1[1] + 3 * inv * u * u * p2[1] + u * u * u * p3[1],
    ];
  }

  function sampleQuadRange(p0, p1, p2, u0, u1, steps = 28) {
    const pts = [];
    const a = clamp(u0, 0, 1);
    const b = clamp(u1, 0, 1);
    if (b <= a + 0.001) return pts;
    for (let i = 0; i <= steps; i++) {
      pts.push(evalQuad(p0, p1, p2, lerp(a, b, i / steps)));
    }
    return pts;
  }

  function drawSparkle(g, cx, cy, r, o = {}) {
    if (r <= 1) return;
    const col = o.col || YEL;
    const sw = o.sw != null ? o.sw : 2.1;
    const ri = r * 0.28;
    const d =
      `M${f(cx)} ${f(cy - r)} Q${f(cx + ri * 0.4)} ${f(cy - ri * 0.4)} ${f(cx + r)} ${f(cy)} ` +
      `Q${f(cx + ri * 0.4)} ${f(cy + ri * 0.4)} ${f(cx)} ${f(cy + r)} ` +
      `Q${f(cx - ri * 0.4)} ${f(cy + ri * 0.4)} ${f(cx - r)} ${f(cy)} ` +
      `Q${f(cx - ri * 0.4)} ${f(cy - ri * 0.4)} ${f(cx)} ${f(cy - r)} Z`;
    el("path", { d, fill: col, stroke: INK, "stroke-width": sw, "stroke-linejoin": "round", opacity: o.op }, g);
    if (r >= 10) el("circle", { cx: f(cx), cy: f(cy), r: f(r * 0.17), fill: WHITE, opacity: o.op }, g);
  }

  // Sceau/acte d'héritière unique 100 % vectoriel (parchemin roulé + ruban doré + sceau #F8CE4E + couronne/étoile, 0 texte, 0 rouge)
  // Emprise compacte dx ∈ [-68, +68], dy ∈ [-78, +84] → centré en (765, 845), reste strictement X ≤ 880 < 900 sous 1.10×.
  function drawHeirScrollSeal(g, o = {}) {
    const scrollP = clamp(o.scrollP != null ? o.scrollP : 1, 0, 1);
    const sealP = clamp(o.sealP != null ? o.sealP : 0, 0, 1);
    const sway = o.sway || 0;
    const spPulse = o.spPulse || 0;
    if (scrollP <= 0.01) return;

    const scPop = scrollP < 0.72 ? lerp(0.32, 1.07, E.out(scrollP / 0.72)) : lerp(1.07, 1.0, (scrollP - 0.72) / 0.28);
    const root = el("g", {
      transform: `rotate(${f(-5.5 + sway * 0.9)}) scale(${scPop.toFixed(3)})`,
      opacity: f(clamp(scrollP * 3.2, 0, 1)),
    }, g);
    const C = U.ctx(root, o.seed || 5471, false, 1);

    // 1) Parchemin roulé crème + deux cylindres haut & bas + traits d'écriture abstraits (0 texte)
    const bodyD = U.rrect(-46, -54, 92, 106, 7);
    el("path", { d: bodyD, fill: SH, transform: "translate(5 7)", opacity: 0.78 }, root);
    U.shape(C, "hbody", bodyD, MAT.white, { sw: 3.1, stroke: INK, r: 0.65 });
    el("rect", { x: -37, y: -44, width: 74, height: 86, rx: 3, fill: CREAM, stroke: WARM_L, "stroke-width": 1.6 }, root);

    // Lignes stylisées de testament (purs tracés vectoriels, zéro <text>)
    ln(root, "M-24 -30 Q-6 -33 20 -29", 3.0, INK, { opacity: 0.85 });
    ln(root, "M-24 -17 Q2 -19 24 -16", 2.3, MUTED, { opacity: 0.75 });
    ln(root, "M-24 -5 Q-2 -7 18 -4", 2.3, MUTED, { opacity: 0.72 });
    ln(root, "M-24 19 Q-10 17 4 19", 2.2, MUTED, { opacity: 0.65 });

    // Rouleau supérieur & inférieur du parchemin
    const topRollD = U.rrect(-55, -66, 110, 18, 9);
    const botRollD = U.rrect(-55, 44, 110, 18, 9);
    el("path", { d: topRollD, fill: SH, transform: "translate(4 5)", opacity: 0.65 }, root);
    el("path", { d: botRollD, fill: SH, transform: "translate(4 5)", opacity: 0.65 }, root);
    U.shape(C, "htop", topRollD, { base: WARM_XL, hatch: WARM_L, gap: 6.5, fw: 1.0 }, { sw: 2.8, stroke: INK, r: 0.55 });
    U.shape(C, "hbot", botRollD, { base: WARM_XL, hatch: WARM_L, gap: 6.5, fw: 1.0 }, { sw: 2.8, stroke: INK, r: 0.55 });
    ln(root, "M-44 -60 L44 -60 M-44 50 L44 50", 1.9, WHITE, { opacity: 0.85 });
    // Spirales d'enroulement aux extrémités des rouleaux
    el("circle", { cx: -48, cy: -57, r: 4.0, fill: WARM_L, stroke: INK, "stroke-width": 1.6 }, root);
    el("circle", { cx: 48, cy: -57, r: 4.0, fill: WARM_L, stroke: INK, "stroke-width": 1.6 }, root);
    el("circle", { cx: -48, cy: 53, r: 4.0, fill: WARM_L, stroke: INK, "stroke-width": 1.6 }, root);
    el("circle", { cx: 48, cy: 53, r: 4.0, fill: WARM_L, stroke: INK, "stroke-width": 1.6 }, root);

    // Ruban doré horizontal ceinturant le parchemin
    const sashD = U.rrect(-49, -1, 98, 15, 4);
    U.shape(C, "hsash", sashD, MAT.yellow, { sw: 2.4, stroke: INK, r: 0.5 });
    ln(root, "M-44 3.5 L44 3.5", 1.6, "#FFF7D6", { opacity: 0.85 });

    // 2) Sceau doré #F8CE4E + rubans crantés + couronne/étoile minimaliste (frappé sur b5@الوحيدة)
    if (sealP > 0.01) {
      const slPop = sealP < 0.62 ? lerp(1.48, 0.93, E.out(sealP / 0.62)) : lerp(0.93, 1.0, (sealP - 0.62) / 0.38);
      const sx = 12, sy = 18;
      const sg = el("g", {
        transform: `translate(${sx} ${sy}) scale(${slPop.toFixed(3)})`,
        opacity: f(clamp(sealP * 3.5, 0, 1)),
      }, root);
      const CS = C.sub(sg);

      // Deux rubans crantés dorés pendant sous le sceau
      [
        { ang: -17 + sway * 1.4, len: 56, k: "hrbL" },
        { ang: 16 - sway * 1.1, len: 62, k: "hrbR" },
      ].forEach((rb) => {
        const rg = el("g", { transform: `rotate(${f(rb.ang)})` }, sg);
        const rd = `M-10 6 L10 6 L12 ${rb.len} L0 ${rb.len - 12} L-12 ${rb.len} Z`;
        el("path", { d: rd, fill: SH, transform: "translate(3 4)", opacity: 0.65 }, rg);
        U.shape(C.sub(rg), rb.k, rd, MAT.yellow, { sw: 2.3, stroke: INK, r: 0.55 });
        ln(rg, `M-4 14 L-5 ${rb.len - 13} M4 14 L5 ${rb.len - 13}`, 1.2, YEL_D, { "stroke-dasharray": "4 3" });
      });

      // Galette de cire dorée festonnée (16 pétales autour de r = 32)
      const wPts = [];
      const nPet = 16;
      for (let i = 0; i < nPet * 2; i++) {
        const a = (i * Math.PI) / nPet;
        const rr = i % 2 === 0 ? 33.5 : 29.2;
        wPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
      }
      const waxD = polyD(wPts, true);
      el("path", { d: waxD, fill: SH, transform: "translate(4 5)", opacity: 0.78 }, sg);
      U.shape(CS, "hwax", waxD, MAT.yellow, { sw: 2.8, stroke: INK, r: 0.5 });

      // Double anneau intérieur gaufré + reflet crème
      el("circle", { cx: 0, cy: 0, r: 24, fill: YEL, stroke: INK, "stroke-width": 2.2 }, sg);
      el("circle", { cx: 0, cy: 0, r: 19.5, fill: "none", stroke: "#8F6710", "stroke-width": 1.3, "stroke-dasharray": "3.5 2.5" }, sg);
      ln(sg, "M-15 -13 A20 20 0 0 1 10 -17", 2.4, "#FFF9D8", { opacity: 0.9 });

      // Icône minimaliste couronne 3 pointes + petite étoile au centre (0 texte !)
      const crownD = "M-11.5 9 L-13.5 -3.5 L-5.5 2.5 L0 -8.5 L5.5 2.5 L13.5 -3.5 L11.5 9 Z";
      el("path", { d: crownD, fill: WHITE, stroke: INK, "stroke-width": 2.2, "stroke-linejoin": "round" }, sg);
      ln(sg, "M-11 11.5 L11 11.5", 2.3, INK);
      el("circle", { cx: -13.5, cy: -5.5, r: 2.1, fill: INK }, sg);
      el("circle", { cx: 0, cy: -10.8, r: 2.3, fill: INK }, sg);
      el("circle", { cx: 13.5, cy: -5.5, r: 2.1, fill: INK }, sg);
      drawSparkle(sg, 0, 3.2, 4.6, { col: YEL, sw: 1.2 });

      // Onde dorée + éclats d'encre au moment exact de la frappe (b5@الوحيدة)
      if (sealP > 0.08 && sealP < 0.92) {
        const ep = (sealP - 0.08) / 0.84;
        const env = Math.sin(ep * Math.PI);
        el("circle", {
          cx: 0,
          cy: 0,
          r: f(36 + ep * 38),
          fill: "none",
          stroke: YEL,
          "stroke-width": f(4.4 * (1 - ep * 0.55)),
          opacity: f(env * 0.95),
        }, sg);
        if (AK.drawInkSparks) {
          AK.drawInkSparks(sg, 0, 0, ep, { count: 7, maxR: 62, yellow: true, seed: 5491, sw: 2.8 });
        }
      }
    }

    // Étincelle dorée vivante au coin supérieur droit du parchemin
    const spR = 8 + 4.5 * spPulse;
    drawSparkle(root, 46, -48, spR, { col: YEL, sw: 1.7, op: 0.72 + 0.28 * spPulse });
  }

  // Mini-icône vectorielle ferme ouest-allemande (rappel visuel exact de b3, traits nets à 1×, 0 texte, 0 rouge/rose)
  function drawMiniFarm(g, o = {}) {
    const smoke = o.smoke || 0;
    const C = U.ctx(g, o.seed || 5498, false, 1);

    // Cheminée + 2 petites volutes douces
    const chimD = "M18 -58 L30 -58 L30 -34 L18 -42 Z";
    U.shape(C, "mfch", chimD, { base: WARM_L, hatch: WARM_M, gap: 5, fw: 1.0 }, { sw: 2.2, stroke: INK, r: 0.5 });
    for (let i = 0; i < 2; i++) {
      const ph = (smoke + i * 0.5) % 1;
      const sx = 24 + ph * 16 + Math.sin(ph * Math.PI * 2 + i) * 3;
      const sy = -64 - ph * 22;
      const sr = lerp(4.2, 8.2, ph);
      const sop = ph < 0.2 ? ph / 0.2 : clamp((1 - ph) / 0.8, 0, 1);
      el("circle", { cx: f(sx), cy: f(sy), r: f(sr), fill: WARM_XL, stroke: WARM_M, "stroke-width": 1.6, opacity: f(sop * 0.85) }, g);
    }

    // Corps de ferme crème + ombre portée
    const wallD = "M-40 -32 L40 -32 L40 0 L-40 0 Z";
    el("path", { d: wallD, fill: SH, transform: "translate(4 5)", opacity: 0.75 }, g);
    U.shape(C, "mfw", wallD, MAT.white, { sw: 2.8, stroke: INK, r: 0.6 });

    // Grande porte de grange cintrée (Deelentor) + imposte jaune
    const doorD = "M-13 0 L-13 -16 A13 11 0 0 1 13 -16 L13 0 Z";
    U.shape(C, "mfd", doorD, { base: WARM_L, hatch: MUTED, gap: 5.5, fw: 1.0 }, { sw: 2.2, stroke: INK, r: 0.5 });
    el("path", { d: "M-9 -16 A9 7 0 0 1 9 -16 Z", fill: YEL, stroke: INK, "stroke-width": 1.4 }, g);
    ln(g, "M0 -23 L0 0", 1.8, INK);

    // 2 petites fenêtres symétriques
    [-27, 27].forEach((wx) => {
      el("rect", { x: wx - 6, y: -22, width: 12, height: 12, rx: 1.5, fill: YEL_L, stroke: INK, "stroke-width": 1.8 }, g);
      ln(g, `M${wx} -22 L${wx} -10 M${wx - 6} -16 L${wx + 6} -16`, 1.2, INK);
    });

    // Pignon triangulaire + charpente + lucarne ronde dorée #F8CE4E
    const gabD = "M0 -68 L48 -30 L-48 -30 Z";
    el("path", { d: gabD, fill: SH, transform: "translate(4 4)", opacity: 0.68 }, g);
    U.shape(C, "mfg", gabD, MAT.white, { sw: 2.9, stroke: INK, r: 0.6 });
    ln(g, "M-28 -44 L28 -44 M0 -66 L0 -44", 1.9, DARK);
    el("circle", { cx: 0, cy: -38, r: 5.8, fill: YEL, stroke: INK, "stroke-width": 1.8 }, g);
    // Rives de toit nettes
    ln(g, "M-50 -28 L0 -70 L50 -28", 4.2, INK);
    ln(g, "M-47 -29 L0 -68 L47 -29", 1.8, WARM_M);
  }

  // Médaillon rond au trait abritant X.ph (blush: false forcé, 0 rose)
  function buildHeadMedallion(c, who, x, y, r, opts) {
    const o = opts || {};
    const clipId = "s2Med_" + (++_clipUid);
    const cp = el("clipPath", { id: clipId }, c.stage.defs);
    el("circle", { cx: 0, cy: 0, r: f(Math.max(8, r - 2)) }, cp);

    const wrap = el("g", { transform: `translate(${f(x)} ${f(y)})` });
    const rootNode = c.node(wrap, o.parent);
    rootNode._pv = [x, y];

    // Fond + anneau jaune discret + ombre douce
    c.sk((g, stP) => {
      const ringW = o.ringW != null ? o.ringW : 7;
      el("circle", { cx: 5, cy: 6, r: f(r + (stP.lit ? ringW : 2)), fill: SH, opacity: 0.85 }, g);
      if (stP.lit) {
        const C = U.ctx(g, o.seed || 2511, false, 1);
        U.shape(C, "mring", circD(0, 0, r + ringW), MAT.yellow, { sw: 2.6, stroke: INK, r: 0.6 });
      }
      el("circle", { cx: 0, cy: 0, r: f(r), fill: CREAM }, g);
    }, (t) => {
      if (t < 0) return { lit: !!o.yellow };
      const lit = typeof o.litFn === "function" ? !!o.litFn(safeT(t)) : !!o.yellow;
      return { lit };
    }, 0, 0, 1, 0, wrap);

    // Portrait Persona.head (X.ph) clippé dans le cercle
    const clipG = el("g", { "clip-path": `url(#${clipId})` }, wrap);
    const headScale = +(r / 74).toFixed(3);
    ph(0, Math.round(r * 0.08), headScale, (t) => {
      const tt = qt(t, 24);
      const extra = typeof o.headFn === "function" ? o.headFn(tt) : (o.headOpts || {});
      return Object.assign({}, who, {
        view: o.view || "three-quarter",
        facing: o.facing != null ? o.facing : 1,
        neck: true,
        talk: 0,
        blink: rnd(blinkAt(tt, ((who && who.seed) || 3) % 13), 10),
      }, extra, { blush: false });
    }, 0, clipG);

    // Anneau encre + reflet verre discret
    c.sk((g) => {
      const C = U.ctx(g, (o.seed || 2511) + 7, false, 1);
      U.stroke(C, "mink", circD(0, 0, r), { sw: o.sw || 3.4, stroke: INK, r: 0.65 });
      ln(g, `M${f(-r * 0.56)} ${f(-r * 0.68)} A${f(r * 0.88)} ${f(r * 0.88)} 0 0 1 ${f(r * 0.24)} ${f(-r * 0.82)}`, 2.6, WHITE, { opacity: 0.82 });
    }, () => ({ ok: 1 }), 0, 0, 1, 0, wrap);

    return { node: rootNode, wrap };
  }

  /* ═══════════════════════════════════════════════════════════════════════════
   * SCÈNE 4 · b5 — [OBJET HERO → FOCUS HÉRITIÈRE UNIQUE]
   * Partie 1 : « ومعاه واحد السيدة فالفيرما من سنة 1985 كتعتاني بيه. »
   *   Grande D.tasseVapeur (540, 969, fenêtre '+' exacte en (540, 780)) + médaillon BEK (casual) + flash 1985 + clink.
   * Partie 2 : « وهاد السيدة هي الوريثة الشرعية الوحيدة ديال كاع الأملاك ديالو. »
   *   Tasse glisse en (315, 1020) scale 0.70, BEK glisse & grandit (575, 735) scale 1.50 avec halo doré + rayons,
   *   sceau/parchemin vectoriel en (765, 845), mini ferme + parcelle 2,3 ha en (595, 1095) reliée par flèche courbe dorée.
   * ═══════════════════════════════════════════════════════════════════════════ */
  const sc5 = st.scene({ from: "b5", in: "fade", inDur: 0.24, build(c) {
    const k = X.use(c);
    const m = M.of(c);
    k.bg();

    const t0 = T("b5");                     // début b5
    const tCupFade = t0 + 0.06;             // entrée douce tasse pendant relais b4 → b5
    const tReveal = t0 + 0.24;              // brEnd exact du relais b4 → b5
    const tSay = T("b5@السيدة");            // apparition médaillon BEK
    const t1985 = T("b5@سنة") + 0.21;       // mot « 1985 » (jamais de cue tout-chiffres !)
    const tClink = T("b5@كتعتاني");         // tintement cuillère
    const tWehad = T("b5@وهاد");            // bascule Partie 2 (« وهاد السيدة… »)
    const tWaritha = T("b5@الوريثة");       // pop parchemin acte héritière
    const tWahida = T("b5@الوحيدة");        // frappe sceau doré couronne/étoile
    const tAmlak = T("b5@الأملاك");         // pop mini ferme + parcelle + flèche dorée
    const br5Start = BR5_START;             // T("b6") - 0.14 (> FREEZE[3])
    const slideDur = 0.62;

    c.camera([
      { at: "b5", s: 0.98, cx: 540, cy: 904 },
      { at: "b5+0.24", s: 1.02, cx: 536, cy: 894, d: Math.max(1.2, tWehad - (t0 + 0.24)), ease: "lin" },
      { at: tWehad, s: 0.955, cx: 542, cy: 892, d: slideDur, ease: "inOut" },
      { at: tWehad + slideDur, s: 0.995, cx: 540, cy: 886, d: Math.max(0.8, br5Start - (tWehad + slideDur)), ease: "lin" },
    ]);
    c.kick(tClink, 0.028, 0.36);
    c.kick(tWahida, 0.026, 0.34);
    c.kick(tAmlak, 0.024, 0.32);

    // 0) Fond vivant : rayons dorés rotatifs (glissent de la fenêtre vers le halo BEK) + halo doré BEK en Partie 2
    c.sk((g, p) => {
      if (p.op <= 0.01) return;

      // Table matinale douce (Partie 1, s'efface en douceur quand la tasse glisse en bas-gauche)
      const tblOp = p.op * (1 - p.sl);
      if (tblOp > 0.02) {
        el("ellipse", { cx: 540, cy: 850, rx: 320, ry: 270, fill: YEL_L, opacity: f(tblOp * 0.42) }, g);
        el("ellipse", { cx: 540, cy: 1135, rx: 240, ry: 32, fill: WARM_XL, opacity: f(tblOp * 0.72) }, g);
        ln(g, "M220 1146 L860 1146", 2.4, WARM_L, { opacity: f(tblOp * 0.85) });
      }

      // Rayons dorés continus (matinée douce en Partie 1 → couronne rayonnante autour de BEK en Partie 2)
      const rx = lerp(540, 575, p.sl);
      const ry = lerp(800, 735, p.sl);
      const rayR = lerp(340, 214, p.sl);
      const rayOp = p.op * lerp(0.16, 0.28, p.sl);
      const rg = el("g", { transform: `translate(${f(rx)} ${f(ry)}) rotate(${f(p.ang)})`, opacity: f(rayOp) }, g);
      const nRays = 12;
      for (let i = 0; i < nRays; i++) {
        const a0 = (i * 360) / nRays;
        const a1 = a0 + (i % 2 === 0 ? 11.5 : 8.5);
        const rLen = i % 2 === 0 ? rayR : rayR * 0.84;
        const rIn = lerp(30, 108, p.sl);
        const rad0 = (a0 * Math.PI) / 180;
        const rad1 = (a1 * Math.PI) / 180;
        const dRay =
          `M${f(Math.cos(rad0) * rIn)} ${f(Math.sin(rad0) * rIn)} ` +
          `L${f(Math.cos(rad0) * rLen)} ${f(Math.sin(rad0) * rLen)} ` +
          `L${f(Math.cos(rad1) * rLen)} ${f(Math.sin(rad1) * rLen)} ` +
          `L${f(Math.cos(rad1) * rIn)} ${f(Math.sin(rad1) * rIn)} Z`;
        el("path", { d: dRay, fill: i % 2 === 0 ? YEL : YEL_L }, rg);
      }

      // Halo doré concentrique derrière le médaillon BEK agrandi en Partie 2 (X ∈ [405, 745], Y ∈ [565, 905])
      if (p.halo > 0.02) {
        const hOp = p.op * p.halo;
        const hx = lerp(735, 575, p.sl);
        const hy = lerp(610, 735, p.sl);
        const pulse = 1 + 0.035 * p.pw;
        el("circle", { cx: f(hx), cy: f(hy), r: f(168 * pulse), fill: YEL_L, opacity: f(hOp * 0.56) }, g);
        el("circle", { cx: f(hx), cy: f(hy), r: f(138 * pulse), fill: YEL, opacity: f(hOp * 0.24) }, g);
        el("circle", {
          cx: f(hx),
          cy: f(hy),
          r: f(146),
          fill: "none",
          stroke: YEL,
          "stroke-width": 3.4,
          "stroke-dasharray": "14 11",
          "stroke-dashoffset": f(-p.dash),
          opacity: f(hOp * 0.82),
        }, g);
        // Deux petites étincelles dorées autour de BEK
        drawSparkle(g, hx - 118, hy - 82, 11 + 4 * p.pw, { col: YEL, sw: 1.7, op: f(hOp * 0.9) });
        drawSparkle(g, hx + 112, hy - 94, 9 + 3.5 * (1 - p.pw), { col: YEL, sw: 1.5, op: f(hOp * 0.85) });
      }
    }, (t) => {
      if (t < 0) return { op: 0, sl: 0, halo: 0, ang: 0, pw: 0, dash: 0 };
      const tt = qt(t, 24);
      const op = E.out(prog(tt, t0, 0.40)) * (1 - prog(tt, br5Start, 0.22));
      const sl = E.inOut(prog(tt, tWehad, slideDur));
      const halo = E.out(prog(tt, tWehad + 0.08, 0.46));
      const ang = ((tt - t0) * 18) % 360;
      const pw = 0.5 + 0.5 * Math.sin((tt - t0) * 4.2);
      const dash = ((tt - t0) * 38) % 250;
      return {
        op: rnd(op, 20),
        sl: rnd(sl, 30),
        halo: rnd(halo, 20),
        ang: rnd(ang, 4),
        pw: rnd(pw, 16),
        dash: rnd(dash, 6),
      };
    }, 0, 0, 1);

    m.dust({ x: 240, y: 560, w: 580, h: 520 }, 14, { seed: 541, col: "#FFF6CC", stroke: "#E2BE48", op: 0.72, speed: 18 });

    // 1) Objet héros : D.tasseVapeur
    // Partie 1 : (540, 969) scale 1.05, fenêtre '+' exacte en (540, 780) verrouillée à tReveal
    // Partie 2 : glisse vers (315, 1020) scale 0.70, fenêtre fondue discrètement, volute centrale vivante pour b5 → b6
    const cup = c.sk((g, p) => {
      D.tasseVapeur(g, p);
      if (p.winFade < 0.99 && p.windowP > 0.01) {
        const wg = g.querySelector('g[transform="translate(0 -180)"]');
        if (wg) wg.setAttribute("opacity", f(p.winFade));
      }
    }, (t) => {
      if (t < 0) return { windowP: 0, winFade: 0, steam: 0, clink: 0, morph: 0, scale: 1.05, seed: 5401 };
      const tt = qt(t, 24);
      const sl = E.inOut(prog(tt, tWehad, slideDur));
      const preBrFade = 1 - prog(tt, br5Start - 0.30, 0.28);
      const winFade = tt < tReveal ? 0 : lerp(1, 0.14, sl) * preBrFade;
      const windowP = winFade > 0.02 ? 1 : 0;
      const steam = rnd(b5SteamAt(tt), 40);
      const clink = rnd(prog(tt, tClink, 0.44), 30);
      const scale = rnd(lerp(1.05, CUP2_SCALE, sl), 30);
      return { windowP, winFade: rnd(winFade, 25), steam, clink, morph: 0, scale, seed: 5401 };
    }, 540, 969, 1);
    cup.on((t, s) => {
      const tt = safeT(t);
      if (tt < tCupFade || tt >= br5Start) { s.o = 0; return; }
      if (tt < tReveal) {
        const ep = E.out(prog(tt, tCupFade, tReveal - tCupFade));
        s.o *= ep;
        s.y += lerp(44, 0, ep);
        return;
      }
      const sl = E.inOut(prog(tt, tWehad, slideDur));
      const settleOut = 1 - prog(tt, br5Start - 0.22, 0.22);
      const env = Math.sin(clamp((tt - tReveal) / (br5Start - tReveal), 0, 1) * Math.PI);
      s.x += lerp(0, CUP2_X - 540, sl);
      s.y += lerp(0, CUP2_Y - 969, sl) + Math.sin((tt - t0) * 2.1) * 1.6 * env * settleOut;
    });

    // 2) Médaillon BEK (X.P.BEK TOUJOURS casual, blush: false) :
    // Partie 1 : (735, 610) scale 1.0 dès b5@السيدة → Partie 2 : glisse en vedette (575, 735) scale 1.50 dès b5@وهاد
    const bekMed = buildHeadMedallion(c, Object.assign({}, P.BEK, { outfit: "casual", blush: false }), 735, 610, 72, {
      yellow: true,
      facing: -1,
      view: "three-quarter",
      seed: 5421,
      headFn: (tt) => {
        const nod1 = AK.poseNod ? AK.poseNod(tt, { tStart: tClink - 0.04, count: 1, period: 0.44, amp: 5.5 }) : { headTilt: 0 };
        const nod2 = AK.poseNod ? AK.poseNod(tt, { tStart: tWaritha, count: 1, period: 0.46, amp: 4.8 }) : { headTilt: 0 };
        const nod3 = AK.poseNod ? AK.poseNod(tt, { tStart: tAmlak, count: 1, period: 0.42, amp: 4.2 }) : { headTilt: 0 };
        const p2 = sCurve(prog(tt, tWehad, 0.55));
        const tilt = Math.sin((tt - t0) * 1.8) * 2.2 + nod1.headTilt + nod2.headTilt + nod3.headTilt;
        return {
          outfit: "casual",
          expr: "smile",
          blush: false,
          headTilt: rnd(tilt, 10),
          look2: [
            rnd(lerp(0.68, 0.28, p2), 20),
            rnd(lerp(lerp(0.08, 0.22, sCurve(prog(tt, tClink - 0.20, 0.35))), 0.04, p2), 20),
          ],
        };
      },
    });
    bekMed.node
      .pop(tSay, 0.34)
      .move(tWehad, 575 - 735, 735 - 610, slideDur, "inOut")
      .scaleTo(tWehad, 1.50, slideDur, "inOut")
      .float(3.2, 3.0, 0.4)
      .hide(br5Start, 0.20);

    // Flash discret « 1985 » ancré sous BEK en Partie 1 (masqué proprement avant le glissement Partie 2)
    const stamp1985 = c.sk((g, p) => {
      if (p.op <= 0.01) return;
      const gg = el("g", { opacity: f(p.op) }, g);
      const pw = 108, ph = 38;
      const d = U.rrect(-pw / 2, -ph / 2, pw, ph, 10);
      el("path", { d, fill: SH, transform: "translate(3 4)" }, gg);
      const C = U.ctx(gg, 5485, false, 1);
      U.shape(C, "y85", d, MAT.yellow, { sw: 2.6, stroke: INK, r: 0.55 });
      U.text(gg, "1985", 0, 10, 24, { font: "'AKTE Mono', Kalam, monospace", weight: 700, fill: INK });
      if (p.fl > 0.02) {
        const flOp = Math.sin(p.fl * Math.PI);
        el("circle", { cx: 0, cy: -78, r: f(76 + p.fl * 26), fill: "none", stroke: YEL, "stroke-width": f(5 * (1 - p.fl * 0.5)), opacity: f(flOp * 0.9) }, gg);
        drawSparkle(gg, 58, -138, 16 * flOp + 4, { col: YEL, sw: 1.8, op: flOp });
        drawSparkle(gg, -62, -26, 11 * flOp + 3, { col: YEL, sw: 1.5, op: flOp });
      }
    }, (t) => {
      if (t < 0) return { op: 0, fl: 0 };
      const tt = qt(t, 24);
      const op = clamp(prog(tt, t1985, 0.22), 0, 1) * (1 - prog(tt, tWehad - 0.14, 0.18));
      const fl = prog(tt, t1985, 0.48);
      return { op: rnd(op, 20), fl: rnd(fl, 24) };
    }, 735, 688, 1);
    stamp1985._pv = [735, 688];
    stamp1985.pop(t1985, 0.26);

    // 3) Partie 2 — Sceau/acte d'héritière unique vectoriel en (765, 845) (zone IG X ≤ 880 < 900 sous 1.10×, 0 texte)
    // Parchemin poppe sur b5@الوريثة, sceau doré couronne/étoile se frappe sur b5@الوحيدة
    const heirScroll = c.sk((g, p) => {
      drawHeirScrollSeal(g, p);
    }, (t) => {
      if (t < 0) return { scrollP: 0, sealP: 0, sway: 0, spPulse: 0, seed: 5471 };
      const tt = qt(t, 24);
      const scrollP = prog(tt, tWaritha, 0.36);
      const sealP = prog(tt, tWahida, 0.30);
      const sway = Math.sin((tt - tWaritha) * 3.1) * 2.2;
      const spPulse = 0.5 + 0.5 * Math.sin((tt - tWaritha) * 5.2);
      return {
        scrollP: rnd(scrollP, 25),
        sealP: rnd(sealP, 25),
        sway: rnd(sway, 10),
        spPulse: rnd(spPulse, 16),
        seed: 5471,
      };
    }, 765, 845, 1);
    heirScroll._pv = [765, 845];
    heirScroll.on((t, s) => {
      const tt = safeT(t);
      if (tt < tWaritha) { s.o = 0; return; }
      s.o *= 1 - E.out(prog(tt, br5Start, 0.18));
      s.y += Math.sin((tt - tWaritha) * 2.8) * 2.4;
    });

    // 4) Partie 2 — Mini-icône ferme + parcelle verte (D.parcelleHero size 0.34, fill 1, stones 4) en (595, 1095) sur b5@الأملاك
    const miniEstate = c.sk((g, p) => {
      if (p.pop <= 0.01) return;
      const sc = p.pop < 0.72 ? lerp(0.28, 1.07, E.out(p.pop / 0.72)) : lerp(1.07, 1.0, (p.pop - 0.72) / 0.28);
      const root = el("g", { transform: `scale(${sc.toFixed(3)})`, opacity: f(clamp(p.pop * 3.5, 0, 1)) }, g);
      // Parcelle cadastrale verte 2,3 ha + 4 bornes jaunes
      D.parcelleHero(root, {
        trace: 1,
        fill: 1,
        stones: 4,
        loupe: false,
        fold: 0,
        lift: p.lift,
        size: 0.34,
        seed: 5495,
      });
      // Mini ferme ouest-allemande posée sur le bord arrière de la parcelle (sans recouvrir « 2,3 ha »)
      const fg = el("g", { transform: "translate(0 -42)" }, root);
      drawMiniFarm(fg, { smoke: p.smoke, seed: 5498 });
    }, (t) => {
      if (t < 0) return { pop: 0, lift: 0, smoke: 0 };
      const tt = qt(t, 24);
      const pop = prog(tt, tAmlak, 0.28);
      const lift = 0.08 + 0.08 * Math.sin((tt - tAmlak) * 3.6);
      const smoke = ((Math.max(0, tt - tAmlak) * 0.55) % 1);
      return { pop: rnd(pop, 25), lift: rnd(clamp(lift, 0, 0.22), 20), smoke: rnd(smoke, 20) };
    }, 595, 1095, 1);
    miniEstate._pv = [595, 1095];
    miniEstate.on((t, s) => {
      const tt = safeT(t);
      if (tt < tAmlak) { s.o = 0; return; }
      s.o *= 1 - E.out(prog(tt, br5Start, 0.16));
      s.y += Math.sin((tt - tAmlak) * 3.0) * 1.8;
    });

    // Flèche courbe dorée reliant la mini ferme+parcelle (595, 1095) au médaillon BEK (575, 735)
    const arrP0 = [524, 1034];
    const arrP1 = [462, 938];
    const arrP2 = [516, 862];
    const miniArrow = c.sk((g, p) => {
      if (p.u <= 0.02) return;
      const pts = sampleQuadRange(arrP0, arrP1, arrP2, 0, p.u, 22);
      if (pts.length < 2) return;
      const dStr = polyD(pts, false);
      const tip = pts[pts.length - 1];
      const prev = pts[Math.max(0, pts.length - 2)];
      const ang = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);

      ln(g, dStr, 22, YEL, { opacity: f(0.28 + 0.14 * p.gl) });
      ln(g, dStr, 15.5, SH, { transform: "translate(4 5)", opacity: 0.7 });
      ln(g, dStr, 15.0, INK);
      ln(g, dStr, 9.6, YEL);
      ln(g, dStr, 2.3, "#FFF7D6", { transform: "translate(-1 -1.5)", opacity: 0.85 });

      const hs = clamp(p.u * 4, 0.35, 1);
      const aL = 22 * hs, aW = 14.5 * hs;
      const tg = el("g", { transform: `translate(${f(tip[0])} ${f(tip[1])}) rotate(${f((ang * 180) / Math.PI)})` }, g);
      const hd = `M${f(aL * 0.45)} 0 L${f(-aL * 0.65)} ${f(-aW)} L${f(-aL * 0.35)} 0 L${f(-aL * 0.65)} ${f(aW)} Z`;
      el("path", { d: hd, fill: SH, transform: "translate(3 4)", opacity: 0.7 }, tg);
      el("path", { d: hd, fill: YEL, stroke: INK, "stroke-width": 3.2, "stroke-linejoin": "round" }, tg);

      if (p.gl > 0.02) {
        drawSparkle(g, arrP2[0] - 18, arrP2[1] + 8, 12 * p.gl + 3, { col: YEL, sw: 1.6, op: f(p.gl) });
      }
    }, (t) => {
      if (t < 0) return { u: 0, gl: 0 };
      const tt = qt(t, 24);
      const u = E.inOut(prog(tt, tAmlak + 0.06, 0.34));
      const gl = Math.sin(clamp(prog(tt, tAmlak + 0.28, 0.46), 0, 1) * Math.PI);
      return { u: rnd(u, 25), gl: rnd(gl, 20) };
    }, 0, 0, 1);
    miniArrow.on((t, s) => {
      const tt = safeT(t);
      if (tt < tAmlak + 0.06) { s.o = 0; return; }
      s.o *= 1 - E.out(prog(tt, br5Start, 0.16));
    });

    // 5) Deux X.tag séquentiels strictement exclusifs en (540, 390) — 0 double HUD !
    // Tag #1 (Partie 1) masqué proprement à T("b5@وهاد") - 0.08 (disparu à 100 % à tWehad)
    X.tag(c, "من 1985", "كتعتاني بيه", { yellow: true, hideAt: tWehad - 0.08, hideDur: 0.08, seed: 505 });
    A.glint(c, 540, 390, 236, 74, t1985, { yellow: true });

    // Tag #2 (Partie 2) affiché à T("b5@وهاد") + 0.04, masqué à T("b6") - 0.08
    X.tag(c, "الوريثة الوحيدة", "كاع الأملاك", { yellow: true, slam: true, at: tWehad + 0.04, nextBeat: "b6", seed: 506 });
    A.glint(c, 540, 390, 356, 68, tWahida, { yellow: true });
  } });

  // Ancrage poitrine exact de D.stethoscopeHero({ wear: true }) sur MED en b6 (dégagé sous barbe/menton)
  const STETH_X = 620;
  const STETH_Y = 982;
  const STETH_SCALE = 0.78;

  /* Relais b5 → b6 (BR5_START = T("b6") - 0.14 → BR5_END = T("b6") + 0.26) :
   * Part exactement de la position écran courante de la tasse (315, 1020, scale 0.70) et enroule sa volute
   * centrale d'encre #1C1A1C jusqu'au stéthoscope de MED en (620, 982), tracé dès p = 0.28. */
  st.bridge({
    at: BR5_START,
    dur: BR5_DUR,
    draw(g, p, t) {
      const sc6 = findScene("b6");
      const pCup = sc5.worldToScreen(CUP2_X, CUP2_Y, t);
      const pSteam0 = sc5.worldToScreen(CUP2_X, CUP2_Y - 44 * CUP2_SCALE, t);
      const pSteamMid = sc5.worldToScreen(CUP2_X + 12 * CUP2_SCALE, CUP2_Y - 195 * CUP2_SCALE, t);
      const pMed = sc6 ? sc6.worldToScreen(STETH_X, STETH_Y, t) : { x: 625, y: 1018, s: 1.04 };
      const sCup = pCup.s;
      const sCupVis = sCup * CUP2_SCALE;
      const sMed = pMed.s;

      // Phase 1 : tasseVapeur (scale 0.70, fenêtre déjà fondue) reste lisible jusqu'à p = 0.68
      const cupOp = p < 0.26 ? 1 : clamp(1 - E.inOut((p - 0.26) / 0.44), 0, 1);
      if (cupOp > 0.01) {
        const cg = el("g", {
          transform: `translate(${f(pCup.x)} ${f(pCup.y)}) scale(${sCup.toFixed(4)})`,
          opacity: f(cupOp),
        }, g);
        const steamBase = b5SteamAt(BR5_START);
        D.tasseVapeur(cg, {
          windowP: 0,
          steam: steamBase + p * 0.22,
          clink: 0,
          morph: clamp(p / 0.65, 0, 1),
          scale: CUP2_SCALE,
          seed: 5401,
        });
      }

      // Trait d'encre continu (tangence C1 fluide) reliant la vapeur centrale de la tasse (315, 1020) à MED (620, 982)
      const q = E.inOut(p);
      const scS = STETH_SCALE * sMed;
      const neckTop = [pMed.x, pMed.y - 68 * scS];
      const shLeft = [pMed.x - 34 * scS, pMed.y - 26 * scS];
      const chestPt = [pMed.x, pMed.y];
      const jPt = [pSteamMid.x + 14 * sCupVis, pSteamMid.y - 52 * sCupVis];
      const jIn = [jPt[0] - 26 * sCupVis, jPt[1] + 54 * sCupVis];
      const jOut = [jPt[0] + 68 * sCupVis, jPt[1] - 140 * sCupVis];

      const segs = [
        [[pSteam0.x, pSteam0.y], [pSteam0.x + 26 * sCupVis, pSteam0.y - 82 * sCupVis], jIn, jPt],
        [jPt, jOut, [neckTop[0] + 68 * sMed, neckTop[1] - 96 * sMed], neckTop],
        [neckTop, [pMed.x - 22 * scS, pMed.y - 70 * scS], [pMed.x - 36 * scS, pMed.y - 54 * scS], shLeft],
        [shLeft, [pMed.x - 32 * scS, pMed.y - 4 * scS], [pMed.x - 18 * scS, pMed.y + 6 * scS], chestPt],
      ];

      const allPts = [];
      segs.forEach((sg, idx) => {
        const steps = 16;
        for (let i = idx === 0 ? 0 : 1; i <= steps; i++) {
          allPts.push(evalCubic(sg[0], sg[1], sg[2], sg[3], i / steps));
        }
      });

      // Courbe pleine : la tête file vite vers MED tandis que la queue ne se rétracte qu'après p = 0.50
      const headU = clamp(0.28 + E.out(p) * 0.72, 0.28, 1);
      const tailU = clamp((p - 0.50) / 0.50, 0, 0.62);
      const i0 = Math.floor(tailU * (allPts.length - 1));
      const i1 = Math.max(i0 + 1, Math.ceil(headU * (allPts.length - 1)));
      const subPts = allPts.slice(i0, i1 + 1);
      const ribbonOp = p < 0.80 ? 1 : clamp((1 - p) / 0.20, 0, 1);
      if (subPts.length >= 2 && ribbonOp > 0.02) {
        const dStr = polyD(subPts, false);
        const sw = lerp(5.4 * sCup, 7.2 * sMed, q);
        ln(g, dStr, sw + 1.4, SH, { transform: "translate(3 4)", opacity: f(ribbonOp * 0.65) });
        ln(g, dStr, sw, INK, { opacity: f(ribbonOp) });
        ln(g, dStr, sw * 0.42, DARK, { opacity: f(ribbonOp) });
        ln(g, dStr, 1.8, WARM_M, { transform: "translate(-1 -1)", opacity: f(ribbonOp * 0.6) });
      }

      // Tracé progressif de D.stethoscopeHero({ wear: true, scale: 0.78 }) dès p = 0.28 sur la poitrine de MED
      if (p > 0.28) {
        const sp = clamp((p - 0.28) / 0.72, 0, 1);
        const sg = el("g", { transform: `translate(${f(pMed.x)} ${f(pMed.y)}) scale(${sMed.toFixed(4)})` }, g);
        D.stethoscopeHero(sg, {
          wear: true,
          draw: E.out(sp),
          glint: clamp((sp - 0.50) / 0.50, 0, 1) * 0.45,
          expand: 0,
          scale: STETH_SCALE,
          seed: 5501,
        });
      }
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════════
   * SCÈNE 5 · b6 — [DUO / ACTION]
   * « وفـ2015 تعرف على واحد الـHausarzt، يعني طبيب عام، وولى كيمشي لعندو. »
   * Simple ligne de sol épurée, MED (coat, 0 badge, stetho: false) + D.stethoscopeHero(wear, 620, 982, 0.78),
   * PAT1 avance 230 → 445 dès b6@وولى pour une poignée de main cordiale.
   * ═══════════════════════════════════════════════════════════════════════════ */
  const sc6 = st.scene({ from: "b6", in: "fade", inDur: 0.26, build(c) {
    const k = X.use(c);
    const m = M.of(c);
    k.bg();

    const t0 = T("b6");
    const tTar = T("b6@تعرف");
    const tHaus = T("b6@Hausarzt");
    const tTab = T("b6@طبيب");
    const tWalk0 = T("b6@وولى");
    const tWalk1 = tWalk0 + 0.78;       // arrivée poignée de main
    const tStethShow = BR5_END;         // brEnd exact de b5 → b6 (T("b6") + 0.26)
    const br6Start = BR6_START;         // T("b7a") - 0.12 (> FREEZE[4])

    c.camera([
      { at: "b6", s: 0.96, cx: 536, cy: 906 },
      { at: "b6@Hausarzt", s: 1.00, cx: 532, cy: 900, d: 1.3, ease: "inOut" },
      { at: tWalk0, s: 1.02, cx: 528, cy: 896, d: 0.85, ease: "inOut" },
    ]);
    c.kick(tHaus, 0.036, 0.40);

    // Sol épuré + ombres portées douces (0 cabinet encombré)
    c.sk((g, p) => {
      el("ellipse", { cx: 620, cy: 1184, rx: 66, ry: 11, fill: SH, opacity: 0.88 }, g);
      el("ellipse", { cx: f(p.patX), cy: 1184, rx: 62, ry: 11, fill: SH, opacity: 0.85 }, g);
      const C = U.ctx(g, 5602, false, 1);
      U.stroke(C, "gline", "M165 1180 L820 1180", { sw: 3.0, stroke: INK, r: 0.65 });
      ln(g, "M205 1192 L355 1192 M545 1192 L765 1192", 1.8, WARM_L);
      // Halo jaune léger derrière la poitrine de MED au moment de Hausarzt
      if (p.glow > 0.02) {
        el("circle", { cx: STETH_X, cy: STETH_Y, r: f(88 + 18 * p.glow), fill: YEL, opacity: f(p.glow * 0.16) }, g);
      }
    }, (t) => {
      if (t < 0) return { patX: 230, glow: 0 };
      const tt = qt(t, 24);
      const ws = AK.walkState(tt, { x0: 230, x1: 445, t0: tWalk0, dur: tWalk1 - tWalk0, scale: 1.03, facing: 1 });
      const glow = Math.sin(clamp(prog(tt, tHaus - 0.05, 0.95), 0, 1) * Math.PI);
      return { patX: rnd(ws.x, 10), glow: rnd(glow, 20) };
    }, 0, 0, 1);

    m.dust({ x: 240, y: 630, w: 540, h: 420 }, 9, { seed: 601, col: "#FFF6CC", stroke: "#E2BE48", op: 0.62, speed: 11 });

    // Respiration amortie à 0 avant br6Start pour un raccord stéthoscope au pixel exact
    const medBobY = (tt) => Math.sin((tt - t0) * 2.3 + 0.5) * 1.6 * (1 - prog(tt, br6Start - 0.16, 0.16));

    // 1) MED (coat, lunettes, 0 badge Dr, stetho: false pour éviter tout doublon avec D.stethoscopeHero) à droite (620, 1180)
    const med = pp(620, 1180, 1.04, (t) => {
      const tt = qt(t, 24);
      const pGreet = sCurve(prog(tt, tTar, 0.34));
      const pShake = sCurve(prog(tt, tWalk1 - 0.24, 0.32));
      const shakeWave = tt >= tWalk1 - 0.04 ? Math.sin((tt - (tWalk1 - 0.04)) * 16) * 5.5 * (1 - prog(tt, br6Start - 0.08, 0.08)) : 0;
      const nod1 = AK.poseNod ? AK.poseNod(tt, { tStart: tHaus + 0.04, count: 1, period: 0.44, amp: 5.0 }) : { headTilt: 0 };
      const nod2 = AK.poseNod ? AK.poseNod(tt, { tStart: tWalk1 - 0.10, count: 1, period: 0.42, amp: 4.5 }) : { headTilt: 0 };

      const pose = Object.assign({}, P.MED, PP.stand, {
        outfit: "coat",
        stetho: false,
        badge: null,
        view: "three-quarter",
        facing: -1,
        expr: "smile",
        blush: false,
        talk: 0,
        torsoLean: rnd(lerp(1.5, 5.2, pShake), 10),
        headTilt: rnd(nod1.headTilt + nod2.headTilt, 10),
        look2: [0.88, rnd(lerp(-0.02, 0.05, pShake), 20)],
        armL: [-10, 14],
        armR: lerp2([12, -10], [42, 26], pGreet),
        blink: rnd(blinkAt(tt, 7), 10),
      });
      if (pShake > 0.02) {
        // Main tendue exactement vers le point de poignée de main monde (534, 955)
        const rx = lerp(-76, -83, pShake);
        const ry = lerp(-210, -216 + shakeWave, pShake);
        pose.reachR = [rnd(rx, 10), rnd(ry, 10)];
        pose.bendR = 1;
      }
      return pose;
    });
    med.on((t, s) => {
      s.y += medBobY(safeT(t));
    });

    // D.stethoscopeHero({ wear: true, scale: 0.78 }) sur la poitrine de MED en (620, 982), révélé à tStethShow, masqué à br6Start
    const steth = c.sk((g, p) => {
      D.stethoscopeHero(g, p);
    }, (t) => {
      if (t < 0) return { wear: true, draw: 1, glint: 0.25, expand: 0, scale: STETH_SCALE, seed: 5501 };
      const tt = qt(t, 24);
      const glBase = 0.22 + 0.10 * Math.sin((tt - t0) * 2.6);
      const glPeak = Math.sin(clamp(prog(tt, tHaus, 0.72), 0, 1) * Math.PI);
      const glint = clamp(glBase + glPeak * 0.78, 0, 1);
      return { wear: true, draw: 1, glint: rnd(glint, 25), expand: 0, scale: STETH_SCALE, seed: 5501 };
    }, STETH_X, STETH_Y, 1);
    steth.on((t, s) => {
      const tt = safeT(t);
      if (tt < tStethShow || tt >= br6Start) { s.o = 0; return; }
      s.y += medBobY(tt);
    });

    // 2) PAT1 avance de la gauche (230 → 445, 1180) sur tWalk0 → tWalk1 pour la poignée de main cordiale
    const patWalkOpts = {
      x0: 230,
      x1: 445,
      t0: tWalk0,
      dur: tWalk1 - tWalk0,
      scale: 1.03,
      facing: 1,
      expr: "smile",
      standView: "three-quarter",
      endFacing: 1,
      endExpr: "smile",
      talk: 0,
    };
    const patRef = AK.walkState(t0, patWalkOpts);
    const patDust = patRef.stepEvents.slice();
    if (!patDust.some((ts) => Math.abs(ts - tWalk0) < 0.16)) patDust.push(tWalk0 + 0.06);
    AK.attachStepDust(c, patDust, patRef.xAt, 1180, 0.94, { dur: 0.36, dir: 1, seed: 615 });

    const pat = pp(0, 1180, 1.03, (t) => {
      const tt = qt(t, 24);
      const ws = AK.walkState(tt, patWalkOpts);
      if (ws.moving) {
        return Object.assign({}, P.PAT1, ws.pose, {
          expr: "smile",
          blush: false,
          talk: 0,
          look2: [0.90, -0.02],
          blink: rnd(blinkAt(tt, 3), 10),
        });
      }
      const arrived = tt >= tWalk1 - 0.02;
      const pShake = arrived ? sCurve(prog(tt, tWalk1 - 0.10, 0.22)) : 0;
      const shakeWave = arrived ? Math.sin((tt - (tWalk1 - 0.04)) * 16) * 5.5 * (1 - prog(tt, br6Start - 0.08, 0.08)) : 0;
      const nod1 = AK.poseNod ? AK.poseNod(tt, { tStart: tHaus + 0.15, count: 1, period: 0.45, amp: 5.0 }) : { headTilt: 0 };
      const nod2 = AK.poseNod ? AK.poseNod(tt, { tStart: tTab + 0.05, count: 1, period: 0.42, amp: 4.5 }) : { headTilt: 0 };
      const pWarm = sCurve(prog(tt, tTar, 0.35));

      const pose = Object.assign({}, P.PAT1, PP.stand, {
        view: "three-quarter",
        facing: 1,
        expr: tt >= tTar ? "smile" : "calm",
        blush: false,
        talk: 0,
        torsoLean: rnd(lerp(2.0, 5.4, pShake), 10),
        headTilt: rnd(nod1.headTilt + nod2.headTilt, 10),
        look2: [0.88, rnd(lerp(-0.04, 0.04, pWarm), 20)],
        armL: [-9, 14],
        armR: lerp2([10, -8], [32, 18], pWarm),
        blink: rnd(blinkAt(tt, 3), 10),
      });
      if (pShake > 0.02) {
        pose.reachR = [rnd(lerp(72, 84.5, pShake), 10), rnd(-218 + shakeWave, 10)];
        pose.bendR = 1;
      }
      return pose;
    });
    pat.on((t, s) => {
      const tt = safeT(t);
      const ws = AK.walkState(tt, patWalkOpts);
      s.x += ws.x;
      s.y += ws.dy + (ws.moving ? 0 : Math.sin((tt - t0) * 2.4 + 1.2) * 1.5);
    });

    // Petit éclat discret à la poignée de main (tWalk1)
    c.sk((g, p) => {
      if (p.q <= 0.02 || p.q >= 0.98) return;
      const env = Math.sin(p.q * Math.PI);
      drawSparkle(g, 533, 940, 14 * env + 3, { col: YEL, sw: 1.8, op: env });
    }, (t) => {
      if (t < 0) return { q: 0 };
      return { q: rnd(prog(safeT(t), tWalk1 - 0.04, 0.36), 24) };
    }, 0, 0, 1);

    // 3) Unique X.tag centré (540, 390) — masqué automatiquement à T("b7a") - 0.08
    X.tag(c, "2015 · Hausarzt", "طبيب عام", { yellow: true, nextBeat: "b7a", seed: 606 });
    A.glint(c, 540, 390, 410, 62, tHaus, { yellow: true });
  } });

  /* Relais b6 → b7a (BR6_START = T("b7a") - 0.12 → BR6_END = T("b7a") + 0.34) :
   * Le pavillon rond du stéthoscope glisse de sc6.worldToScreen(620, 982, t) vers
   * sc7a.worldToScreen(540, 840, t) en élargissant son rayon 15 → 265 px, synchronisé avec l'iris de b7a. */
  st.bridge({
    at: BR6_START,
    dur: BR6_DUR,
    draw(g, p, t) {
      const sc7a = findScene("b7a");
      const pFrom = sc6.worldToScreen(STETH_X, STETH_Y, t);
      const pTo = sc7a ? sc7a.worldToScreen(540, 840, t) : { x: 540, y: 882, s: 0.98 };
      const q = E.inOut(p);

      const cx = lerp(pFrom.x, pTo.x, q);
      const cy = lerp(pFrom.y, pTo.y, q);
      const rOut = lerp(19 * STETH_SCALE * pFrom.s, 265 * pTo.s, q);
      const rIn = rOut * lerp(0.74, 244 / 265, q);

      // Doux effacement final sur les derniers 16 % quand le cadre loupe de b7a est parfaitement aligné dessous
      const op = p < 0.84 ? 1 : clamp((1 - p) / 0.16, 0, 1);
      const grp = el("g", { transform: `translate(${f(cx)} ${f(cy)})`, opacity: f(op) }, g);

      // Tubulure qui s'efface au décollage du pavillon
      if (p < 0.30) {
        const tp = clamp(1 - p / 0.30, 0, 1);
        const tg = el("g", {
          transform: `translate(${f(pFrom.x - cx)} ${f(pFrom.y - cy)}) scale(${(STETH_SCALE * pFrom.s).toFixed(4)})`,
          opacity: f(tp),
        }, grp);
        ln(tg, "M28 -28 C32 -52 18 -66 0 -68 C-22 -70 -36 -54 -34 -26 C-32 -4 -18 6 0 0", 8.0, INK);
      }

      // Ombre extérieure + membrane opaque avant ouverture de l'iris b7a
      el("circle", { cx: f(lerp(4, 10, q)), cy: f(lerp(5, 14, q)), r: f(rOut), fill: "none", stroke: SH, "stroke-width": f(Math.max(4, rOut - rIn)), opacity: 0.65 }, grp);
      const tIris = T("b7a");
      const memOp = clamp(1 - prog(t, tIris - 0.02, 0.12), 0, 1);
      if (memOp > 0.02) {
        el("circle", { cx: 0, cy: 0, r: f(rIn), fill: CREAM, opacity: f(memOp) }, grp);
        el("circle", { cx: 0, cy: 0, r: f(rIn * 0.25), fill: WARM_L, stroke: INK, "stroke-width": 1.8, opacity: f(memOp) }, grp);
      }

      // Anneau extérieur (bague noire → monture métallique de loupe #E4E1D9)
      const ringD = `${circD(0, 0, rOut)} ${circD(0, 0, rIn)}`;
      el("path", { d: ringD, fill: q > 0.45 ? "#E4E1D9" : DARK, "fill-rule": "evenodd" }, grp);

      // Bord jaune signature #F8CE4E sur le quart haut-droit
      const rMid = (rOut + rIn) * 0.5;
      ln(grp, `M${f(rMid * 0.42)} ${f(-rMid * 0.90)} A${f(rMid)} ${f(rMid)} 0 0 1 ${f(rMid * 0.90)} ${f(-rMid * 0.42)}`, f(lerp(3.5, 7.8 * pTo.s, q)), YEL, { opacity: 0.95 });

      // Reflet blanc incurvé dans la lentille
      const rRef = rIn * 0.84;
      ln(grp, `M${f(-rRef * 0.72)} ${f(-rRef * 0.56)} A${f(rRef)} ${f(rRef)} 0 0 1 ${f(-rRef * 0.24)} ${f(-rRef * 0.88)}`, f(lerp(2.6, 13 * pTo.s, q)), WHITE, { opacity: 0.78 });

      // Contours encre nets extérieur & intérieur
      el("circle", { cx: 0, cy: 0, r: f(rOut), fill: "none", stroke: INK, "stroke-width": f(lerp(3.0, 4.8 * pTo.s, q)) }, grp);
      el("circle", { cx: 0, cy: 0, r: f(rIn), fill: "none", stroke: INK, "stroke-width": f(lerp(2.0, 3.2 * pTo.s, q)) }, grp);
      drawSparkle(grp, rOut * 0.72, -rOut * 0.72, lerp(10, 19 * pTo.s, q), { col: YEL, sw: 2.0 });
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════════
   * SCÈNE 6 · b7a — [OBJET HERO]
   * « تطورات العلاقة، وقرر هاد المريض أنه يوهب هاد الطبيب واحد الأرض تقريبا ساوية 250 ألف أورو. »
   * D.parcelleHero({ loupe: true }) (2,3 ha uniquement) + flèche-arc jaune épaisse PAT1 → MED
   * + unique X.tag avec compteur 0 → 250.000 € sur t250.
   * ═══════════════════════════════════════════════════════════════════════════ */
  const sc7a = st.scene({
    from: "b7a",
    in: "iris",
    inOrigin: (t, sc) => { const pt = sc.worldToScreen(540, 840, t); return [pt.x, pt.y]; },
    inDur: 0.34,
    build(c) {
      const k = X.use(c);
      const m = M.of(c);
      k.bg();

      const t0 = T("b7a");
      const tMar = T("b7a@المريض");
      const tYwh = T("b7a@يوهب");
      const tTab = T("b7a@الطبيب");
      const tArd = T("b7a@الأرض");
      const t250 = T("b7a@ساوية") + 0.38; // mot « 250 » (jamais de cue tout-chiffres !)
      const tEur = T("b7a@أورو");
      const br7aStart = BR7A_START;       // T("b8") - 0.12 (> FREEZE[5])

      // Dérive caméra continue dès b7a (s: 0.89 → 0.945 lin puis 0.96 à t250) : 0 fenêtre figée & IG X ∈ [110, 900]
      c.camera([
        { at: "b7a", s: 0.89, cx: 540, cy: 902 },
        { at: "b7a+0.02", s: 0.945, cx: 540, cy: 894, d: 3.7, ease: "lin" },
        { at: t250, s: 0.96, cx: 540, cy: 890, d: 0.85, ease: "out" },
      ]);
      c.kick(tArd, 0.025, 0.34);
      c.kick(t250, 0.044, 0.42);

      // Rayons jaunes dynamiques + poussières lumineuses actifs dès l'ouverture b7a
      m.rays(540, 840, { n: 12, R: 455, col: YEL, op: 0.18, speed: 13 });
      m.dust({ x: 220, y: 560, w: 640, h: 520 }, 16, { seed: 701, col: "#FFF6CC", stroke: "#E2BE48", op: 0.74, speed: 26 });

      // Halo pulsation douce derrière la loupe (mouvement continu sur tout b7a)
      c.sk((g, p) => {
        const rPulse = 278 + 16 * p.w;
        el("circle", { cx: 540, cy: 840, r: f(rPulse), fill: YEL_L, opacity: f(0.28 + 0.16 * p.w) }, g);
        el("circle", {
          cx: 540,
          cy: 840,
          r: f(rPulse + 14),
          fill: "none",
          stroke: YEL,
          "stroke-width": 3.0,
          "stroke-dasharray": "16 14",
          "stroke-dashoffset": f(-p.off),
          opacity: 0.55,
        }, g);
      }, (t) => {
        if (t < 0) return { w: 0, off: 0 };
        const tt = qt(t, 24);
        const w = 0.5 + 0.5 * Math.sin((tt - t0) * 3.8);
        const off = ((tt - t0) * 46) % 300;
        return { w: rnd(w, 20), off: rnd(off, 10) };
      }, 0, 0, 1);

      // 1) Objet héros : D.parcelleHero({ loupe: true }) en (540, 840) — uniquement « 2,3 ha », 0 étiquette prix
      const parcelle = c.sk((g, p) => {
        D.parcelleHero(g, p);
      }, (t) => {
        if (t < 0) return { trace: 0.3, fill: 0, stones: [0, 0, 0, 0], loupe: true, fold: 0, lift: 0, size: 1, seed: 5101 };
        const tt = qt(t, 24);
        const trace = clamp(0.28 + 0.72 * E.out(prog(tt, t0 + 0.08, 2.25)), 0, 1);
        const fill = E.out(prog(tt, tArd, 0.56));
        const stones = [0, 1, 2, 3].map((i) => rnd(E.out(prog(tt, tArd + 0.14 + i * 0.09, 0.28)), 20));
        const lift = 0.10 * (0.5 + 0.5 * Math.sin((tt - t0) * 2.9)) + 0.18 * E.out(prog(tt, t250, 0.35));
        return {
          trace: rnd(trace, 25),
          fill: rnd(fill, 25),
          stones,
          loupe: true,
          fold: 0,
          lift: rnd(clamp(lift, 0, 0.35), 25),
          size: 1,
          seed: 5101,
        };
      }, 540, 840, 1);
      parcelle._pv = [540, 840];
      parcelle.on((t, s) => {
        const tt = safeT(t);
        const bp = AK.beatPulse ? AK.beatPulse(tt, [tArd, t250, tEur], 0.026, 0.28) : 1;
        const alive = prog(tt, t0 + 0.34, 0.30);
        s.s *= bp;
        s.y += Math.sin((tt - t0) * 2.6) * 4.5 * alive;
        s.r += Math.sin((tt - t0) * 1.9) * 1.1 * alive;
      });

      // 2) Flèche-arc jaune épaisse (PAT1 → MED) qui se trace en direct au-dessus de « 2,3 ha » et s'illumine à t250
      const arcP0 = [284, 770];
      const arcP1 = [540, 610];
      const arcP2 = [786, 770];

      const arrowNode = c.sk((g, p) => {
        if (p.u <= 0.01) return;
        const pts = sampleQuadRange(arcP0, arcP1, arcP2, 0, p.u, 32);
        if (pts.length < 2) return;
        const dArc = polyD(pts, false);
        const tip = pts[pts.length - 1];
        const prev = pts[Math.max(0, pts.length - 2)];
        const ang = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);

        // Halo lumineux jaune à t250
        if (p.glow > 0.02) {
          ln(g, dArc, 38 + 10 * p.glow, YEL, { opacity: f(p.glow * 0.36) });
        }
        // Ombre portée + contour encre + âme jaune épaisse + reflet crème
        ln(g, dArc, 25, SH, { transform: "translate(5 7)", opacity: 0.78 });
        ln(g, dArc, 24.5, INK);
        ln(g, dArc, 16.5, YEL);
        ln(g, dArc, 3.6, "#FFF7D6", { transform: "translate(0 -3.2)", opacity: 0.85 });

        // Pointe de flèche épaisse orientée le long de la tangente
        const headS = clamp(p.u * 4, 0.3, 1);
        const aL = 32 * headS, aW = 21 * headS;
        const tipG = el("g", { transform: `translate(${f(tip[0])} ${f(tip[1])}) rotate(${f((ang * 180) / Math.PI)})` }, g);
        const hd = `M${f(aL * 0.45)} 0 L${f(-aL * 0.65)} ${f(-aW)} L${f(-aL * 0.36)} 0 L${f(-aL * 0.65)} ${f(aW)} Z`;
        el("path", { d: hd, fill: SH, transform: "translate(4 6)", opacity: 0.75 }, tipG);
        el("path", { d: hd, fill: YEL, stroke: INK, "stroke-width": 4.2, "stroke-linejoin": "round" }, tipG);

        // Éclats jaunes & ondes sur le flash t250
        if (p.gl > 0.01 && p.gl < 0.99) {
          const env = Math.sin(p.gl * Math.PI);
          drawSparkle(g, 540, 686, 22 * env + 4, { col: YEL, sw: 2.2, op: env });
          drawSparkle(g, 774, 744, 16 * env + 3, { col: YEL, sw: 1.8, op: env });
          if (AK.drawInkSparks) {
            AK.drawInkSparks(g, 540, 690, p.gl, { count: 8, maxR: 120, yellow: true, seed: 754, sw: 3.2 });
          }
        }
      }, (t) => {
        if (t < 0) return { u: 0, glow: 0, gl: 0 };
        const tt = qt(t, 24);
        const u = E.inOut(prog(tt, tYwh, 1.32));
        const glow = clamp(prog(tt, t250, 0.24), 0, 1) * (0.65 + 0.35 * Math.sin((tt - t250) * 7.5));
        const gl = prog(tt, t250, 0.54);
        return { u: rnd(u, 30), glow: rnd(glow, 20), gl: rnd(gl, 24) };
      }, 0, 0, 1);
      arrowNode.on((t, s) => {
        if (safeT(t) >= br7aStart) s.o = 0;
      });

      // Deux mini-médaillons repères aux extrémités de la flèche : PAT1 (gauche) → MED (droite)
      const patEnd = buildHeadMedallion(c, P.PAT1, 246, 792, 34, {
        yellow: false,
        ringW: 5,
        sw: 2.8,
        facing: 1,
        seed: 751,
        litFn: (tt) => tt >= tYwh,
        headFn: () => ({ expr: "smile", look2: [0.8, 0.05], blush: false }),
      });
      patEnd.node.pop(tMar, 0.30).hide(br7aStart, 0.14);

      const medEnd = buildHeadMedallion(c, P.MED, 824, 792, 34, {
        yellow: false,
        ringW: 5,
        sw: 2.8,
        facing: -1,
        seed: 752,
        litFn: (tt) => tt >= t250 - 0.55,
        headFn: (tt) => ({ expr: tt >= t250 ? "bigsmile" : "smile", look2: [0.8, 0.05], blush: false }),
      });
      medEnd.node.pop(tTab, 0.30).hide(br7aStart, 0.14);

      // 3) Unique X.tag centré (540, 390) : compteur 0 → ~250.000 € sur subEl à t250
      const tag7a = X.tag(c, "الأرض للطبيب", "~250.000 €", {
        yellow: true,
        nextBeat: "b8",
        countFrom: 0,
        countTo: 250000,
        countAt: t250,
        countDur: 0.54,
        countTarget: "sub",
        countFmt: (v) => "~" + fmtThousands(v) + " €",
        seed: 707,
      });
      if (tag7a && tag7a.subEl) {
        const subEl = tag7a.subEl;
        const bandEl = subEl.previousSibling && subEl.previousSibling.tagName === "rect" ? subEl.previousSibling : null;
        tag7a.add((t) => {
          const tt = safeT(t);
          const vis = tt >= t250 - 0.06;
          const op = vis ? clamp((tt - (t250 - 0.06)) / 0.12, 0, 1) : 0;
          subEl.setAttribute("visibility", vis ? "visible" : "hidden");
          subEl.setAttribute("opacity", op.toFixed(2));
          if (bandEl) {
            bandEl.setAttribute("visibility", vis ? "visible" : "hidden");
            bandEl.setAttribute("opacity", (op * 0.92).toFixed(2));
          }
        });
      }
      A.glint(c, 540, 390, 316, 74, t250, { yellow: true });
    },
  });

  /* Relais b7a → b8 (BR7A_START = T("b8") - 0.12 → BR7A_END = T("b8") + 0.30) :
   * La flèche jaune se redresse à la verticale en X = 540 (Y 480..1260) et sert de rail brillant
   * pendant l'ouverture splitOpen de b8. */
  st.bridge({
    at: BR7A_START,
    dur: BR7A_DUR,
    draw(g, p, t) {
      const sc8 = findScene("b8");
      const a0 = sc7a.worldToScreen(284, 770, t);
      const a1 = sc7a.worldToScreen(540, 610, t);
      const a2 = sc7a.worldToScreen(786, 770, t);
      const vTop = sc8 ? sc8.worldToScreen(540, 480, t) : { x: 540, y: 505, s: 0.98 };
      const vMid = sc8 ? sc8.worldToScreen(540, 865, t) : { x: 540, y: 895, s: 0.98 };
      const vBot = sc8 ? sc8.worldToScreen(540, 1250, t) : { x: 540, y: 1280, s: 0.98 };

      // Phase 1 (0 → 0.36) : redressement fluide de l'arc en axe vertical exact X = 540
      const straighten = E.inOut(clamp(p / 0.38, 0, 1));
      const p0 = [lerp(a0.x, 540, straighten), lerp(a0.y, vTop.y, straighten)];
      const p1 = [lerp(a1.x, 540, straighten), lerp(a1.y, vMid.y, straighten)];
      const p2 = [lerp(a2.x, 540, straighten), lerp(a2.y, vBot.y, straighten)];

      const dRail = `M${f(p0[0])} ${f(p0[1])} Q${f(p1[0])} ${f(p1[1])} ${f(p2[0])} ${f(p2[1])}`;
      const fadeEnd = p < 0.82 ? 1 : clamp((1 - p) / 0.18, 0, 1);

      // Rail jaune lumineux + âme encre nette
      ln(g, dRail, lerp(34, 24, straighten), YEL, { opacity: f(0.42 * fadeEnd) });
      ln(g, dRail, lerp(22, 13, straighten), INK, { opacity: f(fadeEnd) });
      ln(g, dRail, lerp(15, 7.5, straighten), YEL, { opacity: f(fadeEnd) });
      ln(g, dRail, 2.4, WHITE, { opacity: f(0.85 * fadeEnd) });

      // Pointe de flèche qui s'efface en douceur au début du redressement (raccord sans saut à BR7A_START)
      if (p < 0.28) {
        const hdOp = clamp(1 - p / 0.28, 0, 1);
        const ang = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);
        const sA = a2.s || 1;
        const aL = 32 * sA, aW = 21 * sA;
        const tipG = el("g", {
          transform: `translate(${f(p2[0])} ${f(p2[1])}) rotate(${f((ang * 180) / Math.PI)})`,
          opacity: f(hdOp),
        }, g);
        const hd = `M${f(aL * 0.45)} 0 L${f(-aL * 0.65)} ${f(-aW)} L${f(-aL * 0.36)} 0 L${f(-aL * 0.65)} ${f(aW)} Z`;
        el("path", { d: hd, fill: YEL, stroke: INK, "stroke-width": 4.2, "stroke-linejoin": "round" }, tipG);
      }

      // Éclat vertical glissant le long du rail pendant splitOpen (p > 0.30)
      if (p > 0.28) {
        const sp = clamp((p - 0.28) / 0.72, 0, 1);
        const glintY = lerp(vTop.y + 40, vBot.y - 40, E.inOut(sp));
        drawSparkle(g, 540, glintY, 18 * Math.sin(sp * Math.PI) + 4, { col: YEL, sw: 2.0, op: fadeEnd });
        // Deux petites marques latérales d'ouverture split
        const sep = lerp(10, 56, E.out(sp));
        const opSide = Math.sin(sp * Math.PI) * 0.75;
        ln(g, `M${f(540 - sep)} ${f(vMid.y - 34)} L${f(540 - sep - 14)} ${f(vMid.y)} L${f(540 - sep)} ${f(vMid.y + 34)}`, 4.0, YEL, { opacity: f(opSide) });
        ln(g, `M${f(540 + sep)} ${f(vMid.y - 34)} L${f(540 + sep + 14)} ${f(vMid.y)} L${f(540 + sep)} ${f(vMid.y + 34)}`, 4.0, YEL, { opacity: f(opSide) });
      }
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════════
   * SCÈNE 7 · b8 — [SPLIT / CONTRASTE]
   * « وبالمقابل، الطبيب واعدو بزيارات وب des téléphones، »
   * Axe vertical X=540 | Gauche (315, 860) porte toc-toc | Droite (755, 860) combiné filaire sec.
   * ═══════════════════════════════════════════════════════════════════════════ */
  const sc8 = st.scene({
    from: "b8",
    in: "splitOpen",
    splitAxis: "x",
    splitAt: 540,
    inDur: 0.30,
    build(c) {
      const k = X.use(c);
      const m = M.of(c);
      k.bg();

      const t0 = T("b8");
      const tWaad = T("b8@واعدو");
      const tKnock = T("b8@بزيارات");
      const tLift = T("b8@des");
      const br8Start = BR8_START;         // T("b7") - 0.14 (> FREEZE[6])

      // cx = 540 fixe → world X=540 == screen X=540 (aligné exact sur splitAt: 540), s: 0.92 → 0.96 garde X ∈ [110, 900]
      c.camera([
        { at: "b8", s: 0.92, cx: 540, cy: 904 },
        { at: "b8+0.30", s: 0.96, cx: 540, cy: 898, d: 2.9, ease: "inOut" },
      ]);
      c.kick(tKnock, 0.030, 0.36);
      c.kick(tLift, 0.036, 0.36);

      // Fond split très épuré + axe central vertical jaune/encre en X = 540 (Y 480..1250)
      c.sk((g, p) => {
        // Subtil contraste de fond entre les 2 volets (strictement dans la zone IG X ∈ [110, 900])
        el("rect", { x: 162, y: 485, width: 372, height: 760, rx: 14, fill: WARM_XL, opacity: f(0.28 + 0.16 * p.leftLit) }, g);
        el("rect", { x: 546, y: 485, width: 332, height: 760, rx: 14, fill: YEL_L, opacity: f(0.24 + 0.24 * p.rightLit) }, g);

        // Axe vertical central jaune + encre en X = 540 (Y 480..1250)
        ln(g, "M540 480 L540 1250", 12.5, YEL, { opacity: f(0.88 + 0.12 * p.pulse) });
        ln(g, "M540 480 L540 1250", 4.2, INK);
        // Petits repères losanges aux extrémités de l'axe
        [480, 1250].forEach((yy) => {
          el("path", { d: `M540 ${yy - 9} L549 ${yy} L540 ${yy + 9} L531 ${yy} Z`, fill: YEL, stroke: INK, "stroke-width": 2.4 }, g);
        });
      }, (t) => {
        if (t < 0) return { leftLit: 0, rightLit: 0, pulse: 0 };
        const tt = qt(t, 24);
        const leftLit = E.out(prog(tt, tKnock - 0.05, 0.28));
        const rightLit = E.out(prog(tt, tLift - 0.05, 0.26));
        const pulse = Math.sin(clamp(prog(tt, tWaad, 0.55), 0, 1) * Math.PI);
        return { leftLit: rnd(leftLit, 20), rightLit: rnd(rightLit, 20), pulse: rnd(pulse, 20) };
      }, 0, 0, 1);

      m.dust({ x: 180, y: 560, w: 720, h: 520 }, 8, { seed: 801, col: "#FFF6CC", stroke: "#E2BE48", op: 0.58, speed: 12 });

      // 1) Volet gauche (315, 860) : D.porteCombine({ mode: "door", scale: 0.88 }) + 3 arcs toc-toc sur tKnock
      const door = c.sk((g, p) => {
        D.porteCombine(g, p);
      }, (t) => {
        if (t < 0) return { mode: "door", knock: 0, scale: 0.88, seed: 5601 };
        const tt = qt(t, 24);
        // Double cadence de toc-toc (1re frappe vive sur tKnock, 2e écho propre autour de FREEZE[6])
        let knock = 0;
        if (tt >= tKnock && tt < tKnock + 0.68) {
          knock = prog(tt, tKnock, 0.68);
        } else if (tt >= tKnock + 0.78 && tt < tKnock + 1.46) {
          knock = prog(tt, tKnock + 0.78, 0.68);
        }
        return { mode: "door", knock: rnd(knock, 25), scale: 0.88, seed: 5601 };
      }, 315, 860, 1);
      door.on((t, s) => {
        const tt = safeT(t);
        // Micro-vibration mécanique de la porte au toc-toc
        const k1 = prog(tt, tKnock, 0.26);
        if (k1 > 0 && k1 < 1) s.x += Math.sin(k1 * Math.PI * 6) * 4.5 * (1 - k1);
        s.y += Math.sin((tt - t0) * 2.2) * 2.0;
      });

      // 2) Volet droit (755, 860) : D.porteCombine({ mode: "phone", scale: 0.88 }) — combiné filaire décroché sec sur tLift
      const phone = c.sk((g, p) => {
        D.porteCombine(g, p);
      }, (t) => {
        if (t < 0) return { mode: "phone", lift: 0, cord: 0, scale: 0.88, seed: 5602 };
        const tt = qt(t, 24);
        const lift = E.out(prog(tt, tLift, 0.24));
        return { mode: "phone", lift: rnd(lift, 25), cord: 0, scale: 0.88, seed: 5602 };
      }, 755, 860, 1);
      phone._pv = [755, 860];
      phone.on((t, s) => {
        const tt = safeT(t);
        if (tt >= br8Start) { s.o = 0; return; }
        const sq = AK.squashPop ? AK.squashPop(tt, tLift, 0.30, 0.08) : { sx: 1, sy: 1 };
        s.sx *= sq.sx;
        s.sy *= sq.sy;
        s.y += Math.sin((tt - t0) * 2.2 + 1.3) * 2.0 * (1 - prog(tt, br8Start - 0.14, 0.14));
      });

      // 3) Unique X.tag centré (540, 390) — masqué automatiquement à T("b7") - 0.08
      X.tag(c, "المقابل", "زيارات وتيليفون", { yellow: true, nextBeat: "b7", seed: 808 });
      A.glint(c, 540, 390, 236, 74, tKnock, { yellow: true });
    },
  });

  /* Relais b8 → b7 (BR8_START = T("b7") - 0.14 → BR8_END = T("b7") + 0.24) :
   * Le cordon noir du combiné s'étire en contour rectangulaire tracé en direct (stroke-dashoffset)
   * aux dimensions écran exactes de D.contratPlume en b7 (540, 880, 520×680 * 0.96). */
  st.bridge({
    at: BR8_START,
    dur: BR8_DUR,
    draw(g, p, t) {
      const sc7 = findScene("b7");
      const pPhone = sc8.worldToScreen(755, 860, t);
      const hw = 260 * 0.96;
      const hh = 340 * 0.96;
      const tl = sc7 ? sc7.worldToScreen(540 - hw, 880 - hh, t) : { x: 288, y: 585, s: 1.01 };
      const br = sc7 ? sc7.worldToScreen(540 + hw, 880 + hh, t) : { x: 792, y: 1245, s: 1.01 };
      const rx = tl.x, ry = tl.y, rw = br.x - tl.x, rh = br.y - tl.y;

      // Phase 1 (0 → 0.42) : combiné tend son cordon puis disparaît en douceur
      const phoneOp = clamp(1 - prog(p, 0.12, 0.30), 0, 1);
      if (phoneOp > 0.02) {
        const pg = el("g", {
          transform: `translate(${f(pPhone.x)} ${f(pPhone.y)}) scale(${pPhone.s.toFixed(4)})`,
          opacity: f(phoneOp),
        }, g);
        D.porteCombine(pg, {
          mode: "phone",
          lift: 1,
          cord: E.inOut(clamp(p / 0.36, 0, 1)),
          scale: 0.88,
          seed: 5602,
        });
      }

      // Fil de liaison cordon → coin haut-gauche du contrat qui se rétracte pendant le tracé du cadre
      const cordTopX = pPhone.x - 168 * 0.88 * pPhone.s;
      const cordTopY = pPhone.y - 184 * 0.88 * pPhone.s;
      const leadOp = clamp(1 - prog(p, 0.28, 0.28), 0, 1) * clamp(p / 0.16, 0, 1);
      if (leadOp > 0.02) {
        const mx = lerp(cordTopX, rx, 0.5);
        const my = Math.min(cordTopY, ry) - 36;
        ln(g, `M${f(cordTopX)} ${f(cordTopY)} Q${f(mx)} ${f(my)} ${f(rx)} ${f(ry)}`, 4.8, INK, { opacity: f(leadOp) });
      }

      // Phase 2 (0.14 → 1.0) : tracé en direct (stroke-dashoffset) du rectangle exact 520×680 puis fondu croisé vers contratPlume unroll: 1 (0 saut à BR8_END)
      const rectP = E.inOut(clamp((p - 0.14) / 0.72, 0, 1));
      if (rectP > 0.01) {
        const pCenter = sc7 ? sc7.worldToScreen(540, 880, t) : { x: 540, y: 915, s: 1.01 };
        const docFade = clamp((p - 0.56) / 0.44, 0, 1);
        if (docFade > 0.02) {
          const dg = el("g", {
            transform: `translate(${f(pCenter.x)} ${f(pCenter.y)}) scale(${pCenter.s.toFixed(4)})`,
            opacity: f(docFade),
          }, g);
          D.contratPlume(dg, { unroll: 1, sign: 0, seal: 0, scale: 0.96, seed: 5701 });
        }

        // Contour rectangulaire complet 520×680 tracé en direct via pathLength + stroke-dashoffset
        const outlineOp = clamp(1 - Math.max(0, (p - 0.78) / 0.22), 0, 1);
        if (outlineOp > 0.02) {
          const rectD = `M${f(rx)} ${f(ry)} L${f(rx + rw)} ${f(ry)} L${f(rx + rw)} ${f(ry + rh)} L${f(rx)} ${f(ry + rh)} Z`;
          ln(g, rectD, 5.2, SH, {
            transform: "translate(5 7)",
            pathLength: "1000",
            "stroke-dasharray": "1000",
            "stroke-dashoffset": f(1000 * (1 - rectP)),
            opacity: f(0.55 * outlineOp),
          });
          ln(g, rectD, 4.4, INK, {
            pathLength: "1000",
            "stroke-dasharray": "1000",
            "stroke-dashoffset": f(1000 * (1 - rectP)),
            opacity: f(outlineOp),
          });
        }
        // Reflet jaune sur le coin supérieur droit au passage du trait
        if (rectP > 0.25 && rectP < 0.92) {
          const spOp = Math.sin(((rectP - 0.25) / 0.67) * Math.PI);
          drawSparkle(g, rx + rw, ry, 14 * spOp + 3, { col: YEL, sw: 1.8, op: spOp });
        }
      }
    },
  });

  /* ═══════════════════════════════════════════════════════════════════════════
   * SCÈNE 8 · b7 — [OBJET HERO]
   * « وهادشي كامل كان قدام الـnotaire وبـVertrag، يعني بوثيقة. »
   * D.contratPlume en (540, 880) (scale 0.96) : plein cadre unroll=1 à BR8_END (0 saut b8→b7),
   * plume trace la signature cursive en direct dès b7@Vertrag, sceau cire jaune sur tSeal. 0 rouge, 0 vert.
   * ═══════════════════════════════════════════════════════════════════════════ */
  const sc7 = st.scene({ from: "b7", in: "fade", inDur: 0.24, build(c) {
    const k = X.use(c);
    const m = M.of(c);
    k.bg();

    const t0 = T("b7");
    const tReveal = BR8_END;            // brEnd exact du relais b8 → b7 (T("b7") + 0.24)
    const tNot = T("b7@notaire");
    const tSign0 = T("b7@Vertrag");
    const tSign1 = tSign0 + 0.99;       // fin signature cursive
    const tSeal = tSign0 + 1.16;        // frappe sceau cire jaune
    const br7Start = BR7_START;         // T("b9") - 0.12 (> FREEZE[7])
    const sealWorldX = 540 + 152 * 0.96; // 685.92
    const sealWorldY = 880 + 218 * 0.96; // 1089.28

    c.camera([
      { at: "b7", s: 0.945, cx: 540, cy: 906 },
      { at: "b7+0.24", s: 0.975, cx: 540, cy: 902, d: 2.2, ease: "lin" },
      { at: tSeal, s: 0.992, cx: 540, cy: 900, d: 0.55, ease: "out" },
    ]);
    c.kick(tNot, 0.020, 0.32);
    c.kick(tSeal, 0.040, 0.38);
    c.shake(tSeal, 5.5, 0.22);

    // Subtil rayonnement doré + poussières lumineuses derrière le parchemin notarié
    m.rays(540, 880, { n: 10, R: 470, col: YEL, op: 0.14, speed: 9.5 });
    m.dust({ x: 250, y: 550, w: 580, h: 620 }, 12, { seed: 781, col: "#FFF6CC", stroke: "#E2BE48", op: 0.68, speed: 18 });

    // 1) Objet héros : D.contratPlume centré (540, 880), scale 0.96, unroll=1 dès tReveal (0 saut), fondu doux sur br7Start
    const contrat = c.sk((g, p) => {
      D.contratPlume(g, p);
    }, (t) => {
      if (t < 0) return { unroll: 1, sign: 0, seal: 0, scale: 0.96, seed: 5701 };
      const tt = qt(t, 24);
      const sign = E.inOut(prog(tt, tSign0, tSign1 - tSign0));
      const seal = t >= br7Start ? 0 : prog(tt, tSeal, 0.28);
      return {
        unroll: 1,
        sign: rnd(sign, 30),
        seal: rnd(seal, 25),
        scale: 0.96,
        seed: 5701,
      };
    }, 540, 880, 1);
    contrat.on((t, s) => {
      const tt = safeT(t);
      if (tt < tReveal) { s.o = 0; return; }
      if (tt >= br7Start) {
        // Fondu doux de la vraie feuille signée sur br7Start → br7Start+0.12 derrière le sceau-sablier (zéro cadre blanc vide)
        s.o *= clamp(1 - (tt - br7Start) / 0.12, 0, 1);
        return;
      }
      const env = Math.sin(clamp((tt - tReveal) / (br7Start - tReveal), 0, 1) * Math.PI);
      s.y += Math.sin((tt - t0) * 2.2) * 2.8 * env;
    });

    // Onde d'impact & éclat doré centrés sur le sceau de cire sur tSeal + reflet sur « Notar » sur tNot
    c.sk((g, p) => {
      if (p.gn > 0.01 && p.gn < 0.99) {
        const eN = Math.sin(p.gn * Math.PI);
        drawSparkle(g, 368, 632, 16 * eN + 3, { col: YEL, sw: 1.9, op: eN });
      }
      if (p.q <= 0.01 || p.q >= 0.99) return;
      const env = Math.sin(p.q * Math.PI);
      el("circle", {
        cx: f(sealWorldX),
        cy: f(sealWorldY),
        r: f(52 + p.q * 62),
        fill: "none",
        stroke: YEL,
        "stroke-width": f(5.2 * (1 - p.q * 0.6)),
        opacity: f(env * 0.92),
      }, g);
      drawSparkle(g, sealWorldX + 46, sealWorldY - 46, 17 * env + 3, { col: YEL, sw: 2.0, op: env });
    }, (t) => {
      if (t < 0) return { q: 0, gn: 0 };
      const tt = safeT(t);
      if (tt >= br7Start) return { q: 0, gn: 0 };
      return {
        q: rnd(prog(tt, tSeal, 0.46), 24),
        gn: rnd(prog(tt, tNot, 0.48), 24),
      };
    }, 0, 0, 1);

    // 2) Unique X.tag centré (540, 390) — masqué automatiquement à T("b9") - 0.08
    X.tag(c, "Vertrag · Notar", "22.01.2016", { yellow: true, nextBeat: "b9", seed: 709 });
    A.glint(c, 540, 390, 410, 62, tSeal, { yellow: true });
  } });

  /* Relais b7 → b9 (BR7_START = T("b9") - 0.12 → BR7_END = T("b9") + 0.26) :
   * La vraie feuille D.contratPlume fond en douceur en arrière-plan tandis que le sceau
   * jaune (540 + 152*0.96, 880 + 218*0.96) se pince en deux cônes jaunes/verre vers (715, 860) dans b9. */
  st.bridge({
    at: BR7_START,
    dur: BR7_DUR,
    draw(g, p, t) {
      const sc9 = findScene("b9");
      const sealWX = 540 + 152 * 0.96;
      const sealWY = 880 + 218 * 0.96;
      const pSeal = sc7.worldToScreen(sealWX, sealWY, t);
      const pSab = sc9 ? sc9.worldToScreen(715, 860, t) : { x: 726, y: 892, s: 1.06 };
      const q = E.inOut(p);

      // Glissement fluide du centre sceau → centre sablier (715, 860) de b9
      const cx = lerp(pSeal.x, pSab.x, q);
      const cy = lerp(pSeal.y, pSab.y, q);
      const sStart = pSeal.s * 0.96;
      const sEnd = pSab.s * 0.92;
      const r0 = 52 * sStart;

      // Morph géométrique : disque de cire jaune → deux cônes de sablier exacts (±90, ±176, col ±11)
      const pinch = E.inOut(clamp(p / 0.85, 0, 1));
      const wCap = lerp(r0 * 0.84, 90 * sEnd, pinch);
      const hBulb = lerp(r0, 176 * sEnd, pinch);
      const wNeck = lerp(r0, 11 * sEnd, pinch);
      const cY1 = lerp(r0 * 0.56, 120 * sEnd, pinch);
      const cY2 = lerp(r0 * 0.24, 28 * sEnd, pinch);
      const cX2 = lerp(r0, 44 * sEnd, pinch);

      const glassD =
        `M${f(-wCap)} ${f(-hBulb)} L${f(wCap)} ${f(-hBulb)} ` +
        `C${f(wCap * 1.04)} ${f(-cY1)} ${f(cX2)} ${f(-cY2)} ${f(wNeck)} 0 ` +
        `C${f(cX2)} ${f(cY2)} ${f(wCap * 1.04)} ${f(cY1)} ${f(wCap)} ${f(hBulb)} ` +
        `L${f(-wCap)} ${f(hBulb)} ` +
        `C${f(-wCap * 1.04)} ${f(cY1)} ${f(-cX2)} ${f(cY2)} ${f(-wNeck)} 0 ` +
        `C${f(-cX2)} ${f(-cY2)} ${f(-wCap * 1.04)} ${f(-cY1)} ${f(-wCap)} ${f(-hBulb)} Z`;

      const grp = el("g", { transform: `translate(${f(cx)} ${f(cy)})` }, g);

      // Rubans du sceau qui s'effacent au début du pincement
      if (p < 0.35) {
        const rbOp = clamp(1 - p / 0.35, 0, 1);
        [-19, 16].forEach((ang) => {
          const rg = el("g", { transform: `rotate(${ang}) scale(${sStart.toFixed(3)})`, opacity: f(rbOp) }, grp);
          el("path", { d: "M-15 8 L15 8 L18 96 L0 78 L-18 96 Z", fill: YEL, stroke: INK, "stroke-width": 2.4 }, rg);
        });
      }

      // Ombre + ampoule de verre crème + cœur jaune de cire qui se sépare en sable haut/bas
      el("path", { d: glassD, fill: SH, transform: "translate(6 8)", opacity: 0.65 }, grp);
      el("path", { d: glassD, fill: CREAM, stroke: "none" }, grp);

      // Masse de cire jaune se scindant en sable supérieur (sand = 0.25) + cône inférieur
      const topFillD =
        `M${f(-wCap * 0.90)} ${f(-hBulb * lerp(0.85, 0.70, pinch))} ` +
        `Q0 ${f(-hBulb * lerp(0.85, 0.62, pinch))} ${f(wCap * 0.90)} ${f(-hBulb * lerp(0.85, 0.70, pinch))} ` +
        `C${f(wCap * 0.85)} ${f(-cY2)} ${f(wNeck * 1.1)} ${f(-6 * sEnd)} 0 0 ` +
        `C${f(-wNeck * 1.1)} ${f(-6 * sEnd)} ${f(-wCap * 0.85)} ${f(-cY2)} ${f(-wCap * 0.90)} ${f(-hBulb * lerp(0.85, 0.70, pinch))} Z`;
      const botFillD =
        `M${f(-wCap * 0.86)} ${f(hBulb * 0.98)} ` +
        `Q0 ${f(hBulb * lerp(0.05, 0.68, pinch))} ${f(wCap * 0.86)} ${f(hBulb * 0.98)} Z`;
      el("path", { d: topFillD, fill: YEL, stroke: YEL_D, "stroke-width": 1.6 }, grp);
      el("path", { d: botFillD, fill: YEL, stroke: YEL_D, "stroke-width": 1.6 }, grp);

      // Filet de sable central naissant dès que le col se pince
      if (pinch > 0.35) {
        const stOp = clamp((pinch - 0.35) / 0.65, 0, 1);
        ln(grp, `M0 0 L0 ${f(hBulb * 0.78)}`, 3.6 * sEnd, YEL, { opacity: f(stOp) });
      }

      // Contour encre de l'ampoule + reflets blancs
      el("path", { d: glassD, fill: "none", stroke: INK, "stroke-width": f(3.3 * lerp(sStart, sEnd, pinch)), "stroke-linejoin": "round" }, grp);
      ln(grp, `M${f(-wCap * 0.76)} ${f(-hBulb * 0.84)} C${f(-wCap * 0.80)} ${f(-hBulb * 0.56)} ${f(-wCap * 0.52)} ${f(-hBulb * 0.28)} ${f(-wNeck * 2.2)} ${f(-hBulb * 0.16)}`, 3.8 * sEnd, WHITE, { opacity: 0.88 });

      // Symbole § du sceau qui s'estompe au pincement
      if (p < 0.42) {
        const sOp = clamp(1 - p / 0.42, 0, 1);
        const sTx = U.text(grp, "§", 0, f(14 * sStart), f(40 * sStart), { fill: INK });
        sTx.setAttribute("opacity", f(sOp));
      }

      // Monture bois/laiton exacte de D.sablierTemps qui apparaît sur la seconde moitié (raccord exact à BR7_END)
      if (p > 0.44) {
        const frOp = E.out(clamp((p - 0.44) / 0.56, 0, 1));
        const fg = el("g", { transform: `scale(${sEnd.toFixed(4)})`, opacity: f(frOp) }, grp);
        // 2 tiges latérales bois + bagues centrales laiton
        [-116, 116].forEach((rx) => {
          el("path", { d: U.rrect(rx - 7, -182, 14, 364, 4), fill: "#DDD7C8", stroke: INK, "stroke-width": 2.4 }, fg);
          el("path", { d: U.rrect(rx - 11, -7, 22, 14, 5), fill: YEL, stroke: INK, "stroke-width": 2.0 }, fg);
        });
        // Chapiteau haut & socle bas exacts (-146..+146, ±176..±214)
        el("path", { d: U.rrect(-130, -192, 260, 17, 5), fill: "#DDD7C8", stroke: INK, "stroke-width": 2.5 }, fg);
        el("path", { d: U.rrect(-146, -214, 292, 24, 9), fill: "#EAE5DA", stroke: INK, "stroke-width": 3.0 }, fg);
        el("rect", { x: -124, y: -182, width: 248, height: 5, rx: 2, fill: YEL, stroke: INK, "stroke-width": 1.4 }, fg);
        el("path", { d: U.rrect(-130, 175, 260, 17, 5), fill: "#DDD7C8", stroke: INK, "stroke-width": 2.5 }, fg);
        el("path", { d: U.rrect(-146, 190, 292, 24, 9), fill: "#EAE5DA", stroke: INK, "stroke-width": 3.0 }, fg);
        el("rect", { x: -124, y: 177, width: 248, height: 5, rx: 2, fill: YEL, stroke: INK, "stroke-width": 1.4 }, fg);
      }
    },
  });
});
