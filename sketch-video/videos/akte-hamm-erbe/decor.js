/* decor.js — AKTE 10 « 250 ألف ضد 800 أورو » : décors et objets PROPRES à l'épisode, 1re partie (aucun dessin repris d'un autre épisode).
 * Suite dans decor-2.js (Affaire 1 : ferme, cabinet, faillite, carte, escalier, Parlement) et decor-3.js (Affaire 2 : banque, tribunal du travail,
 * BAG, Pflegeheim, deux portes, carte règle, médaillon). Référence : storyboard.md § 2 — il fait foi.
 * Essai de chaque dessin seul : node tools/essai_decor.mjs videos/akte-hamm-erbe [--only nom1,nom2]
 *   D.nom.essais = [{ … }, { … }] : états clés montrés sur la planche d'essai.
 * Convention : D.nom(g, o) dessine dans g autour de son ancrage (0, 0) ; o = paramètres animés (arrondis) ; renvoie ses ancres (node.out).
 * Palette stricte : encre #1C1A1C, papier #F7F7F1, blanc #FFFFFF, ombre #D2D2CB (6–8 px), hachures grises rough.js, jaune #F8CE4E.
 * Teinte signature UNIQUE (≤ 5 % de l'image) : D.CADASTRE (#4A7C59 / #EBF2EC) EXCLUSIVEMENT dans la parcelle de 2,3 ha (Flurkarte / parcelleVignette).
 * ZÉRO ROUGE dans tout l'épisode (tous les tampons de rejet/sanction sont à l'encre noire #1C1A1C).
 *
 * ── INVENTAIRE COMPLET (storyboard.md § 2 — 46 symboles D.* / 38 lignes) et état ──────────────────────────────────────────────
 * 1. decor.js (15 symboles / 13 lignes) — socle visuel, HUD, Accroche & Intro
 *    1  D.CADASTRE ............... fait (decor.js)   matière verte cadastre { base:"#EBF2EC", hatch:"#4A7C59", gap:6.5, fw:1.35 }
 *    2  D.outils ................. fait (decor.js)   utilitaires partagés { tx, ombre, gribouillis, lignePointille, badgeMini, … }
 *    3  D.ongletDossier .......... fait (decor.js)   onglet chemise cartonnée HUD haut-gauche (332 × 48, ancrage (0,0))
 *    4  D.mentionSource .......... fait (decor.js)   étiquette source/statut HUD bas-gauche (o.w × 40, ancrage (0,0))
 *    5  D.pliDossier ............. fait (decor.js)   transition pliage kraft + ruban jaune (320 × 1980, ancrage centre)
 *    6  D.tableEnquete ........... fait (decor.js)   table d'enquête 3/4 à 2 volets (790 × 840, monde x 115..905, y 485..1325)
 *    7  D.flurkarte .............. fait (decor.js)   objet signature #1 : plan cadastral + parcelle 2,3 ha verte + 4 Grenzsteine
 *    8  D.rubanNotarie ........... fait (decor.js)   objet signature #2 : ruban notarié jaune + sceau gaufré + queues crantées
 *    9  D.recu800 ................ fait (decor.js)   objet signature #4a : bordereau BANK Auszahlung 800 € Darlehen (+ billets)
 *    10 D.tamponEncre ............ fait (decor.js)   tampon juridique ENCRE NOIRE (double cadre arrondi, jamais rouge)
 *    11 D.docMenace .............. fait (decor.js)   documents officiels b3 (Arbeitsvertrag / Approbation + fissure)
 *    12 D.carnetAzu .............. fait (decor.js)   carnet à spirale « Ausbildung · Pflege » tenu par AZU (62 × 80)
 *    13 D.planIntro .............. fait (decor.js)   cadre Intro Yassine : grand plan cadastral déplié + rose des vents (700 × 860)
 *    14 D.portraitFallback ....... fait (decor.js)   médaillon vectoriel de secours (blouse + stéthoscope + « Y ») sous portrait.png
 *    15 D.eclats ................. fait (decor.js)   8 traits d'encre rayonnant autour d'un impact (o.p 0..1)
 * 2. decor-2.js (18 fonctions / 15 lignes — @decor-2) : fermeNRW, arbreCampagne, panneauHeim, nuage, pieceCabinet, fenetreCabinet,
 *    armoireMed, lampeCabinet, bureauCabinet, acteNotarie, listePromesses, testamentSepare, croixDeces, dossierFaillite,
 *    parcelleVignette, cadreCarte, escalierInstances, parlement.
 * 3. decor-3.js (13 fonctions / 10 lignes — @decor-3) : guichetBanque, formulaireAnzeige, comptoirArbG, sceauDefinitif, maisonBAG,
 *    badgeAnciennete, facadeHeim, porteLoi, cadenasJaune, carteRegle, boiteChocolat, objetsRefuses, medaillonCast.
 */
(function () {
  "use strict";
  const SC = SketchCast, U = SC.util, NS = "http://www.w3.org/2000/svg";
  const INK = "#1C1A1C", YEL = "#F8CE4E", SH = "#D2D2CB", PAPER = "#F7F7F1", DARK = "#3A3A37", MUTED = "#55524B", KRAFT = "#ECE9DF";
  const CADASTRE = { base: "#EBF2EC", hatch: "#4A7C59", gap: 6.5, fw: 1.35 };
  const MAT = Object.assign({}, SC.MAT, (window.Persona && Persona.MAT) || {}, {
    wood: { base: "#E9E9E3", hatch: "#ABABA4", gap: 7, fw: 1.1 },
    dark: { base: "#4A4A46", hatch: INK, gap: 4, fw: 1.6 },
    light: { base: "#F0F0EB", hatch: "#BDBDB6", gap: 6.5, fw: 1.1 },
    kraft: { base: KRAFT, hatch: "#CBC6B8", gap: 7.5, fw: 1.1 },
    paleGrey: { base: "#ECECE6", hatch: "#CFCFC7", gap: 8, fw: 1.0 },
    brass: { base: YEL, hatch: "#D9A322", gap: 4.8, fw: 1.3 },
    cadastre: CADASTRE,
  });

  const el = (tag, a, p) => {
    const n = document.createElementNS(NS, tag);
    for (const k in a || {}) if (a[k] != null) n.setAttribute(k, a[k]);
    if (p) p.appendChild(n);
    return n;
  };
  const f = (v) => Math.round(v * 10) / 10;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const hs = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const hasArabic = (s) => /[\u0600-\u06FF]/.test(String(s || ""));
  const ln = (g, d, w, c, extra) => el("path", Object.assign({
    d, fill: "none", stroke: c || INK, "stroke-width": w || 2,
    "stroke-linecap": "round", "stroke-linejoin": "round",
  }, extra), g);
  const circ = (cx, cy, r) => `M${f(cx - r)} ${f(cy)} A${f(r)} ${f(r)} 0 1 1 ${f(cx + r)} ${f(cy)} A${f(r)} ${f(r)} 0 1 1 ${f(cx - r)} ${f(cy)} Z`;
  const poly = (pts) => "M" + pts.map((p) => f(p[0]) + " " + f(p[1])).join(" L");

  /* ── utilitaires partagés (D.outils) réutilisables par decor-2.js et decor-3.js ── */
  const TW_FONT = "'AKTE Mono', 'Liberation Mono', 'DejaVu Sans Mono', monospace";
  const AR_FONT = "'Plex Arabic', sans-serif";
  const TTL_FONT = "Lalezar, 'Plex Arabic', sans-serif";
  const DE_FONT = "Kalam, 'Comic Sans MS', cursive";

  function tx(g, str, x, y, size, o = {}) {
    const s = String(str == null ? "" : str);
    const ar = o.ar != null ? o.ar : hasArabic(s);
    const font = o.font || (o.mono ? TW_FONT : o.ttl ? TTL_FONT : ar ? AR_FONT : DE_FONT);
    const weight = o.weight != null ? o.weight : (o.ttl ? 400 : 700);
    const attrs = {
      x: f(x), y: f(y),
      "font-family": font,
      "font-weight": weight,
      "font-size": f(size || 22),
      fill: o.fill || INK,
      "text-anchor": o.anchor || "middle",
    };
    if (o.ls != null) attrs["letter-spacing"] = o.ls;
    if (o.rtl != null ? o.rtl : ar) attrs.direction = "rtl";
    if (o.transform) attrs.transform = o.transform;
    if (o.cls) attrs.class = o.cls;
    if (o.op != null) attrs.opacity = o.op;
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

  function ombre(g, d, dx = 6, dy = 7, col = SH, op) {
    return el("path", { d, fill: col, transform: `translate(${f(dx)} ${f(dy)})`, opacity: op }, g);
  }

  function gribouillis(g, x, y, w, n = 4, gap = 11, o = {}) {
    const col = o.col || "#9A9A94", sw = o.sw || 2, seed = o.seed || 17;
    for (let i = 0; i < n; i++) {
      const yy = y + i * gap;
      const frac = i === n - 1 && n > 1 ? 0.52 + 0.28 * hs(seed + i * 7) : 0.78 + 0.2 * hs(seed + i * 11);
      const len = w * frac;
      const segs = Math.max(3, Math.round(len / 28));
      let d = `M${f(x)} ${f(yy)}`;
      for (let k = 1; k <= segs; k++) {
        const px = x + (len * k) / segs;
        const mx = x + (len * (k - 0.5)) / segs;
        const dy = (hs(seed + i * 29 + k * 13) - 0.5) * 3.2;
        d += ` Q${f(mx)} ${f(yy + dy)} ${f(px)} ${f(yy + (hs(seed + i * 19 + k * 7) - 0.5) * 1.4)}`;
      }
      ln(g, d, sw, col, { opacity: o.op });
    }
  }

  function lignePointille(g, x1, y1, x2, y2, o) {
    let d, opt;
    if (typeof x1 === "string") { d = x1; opt = y1 || {}; }
    else { d = `M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}`; opt = o || {}; }
    return ln(g, d, opt.sw || 2.4, opt.col || INK, {
      "stroke-dasharray": opt.dash || "9 7",
      "stroke-dashoffset": opt.offset != null ? f(opt.offset) : null,
      opacity: opt.op,
    });
  }

  function badgeMini(g, x, y, label, o = {}) {
    const size = o.size || 17, s = String(label || "");
    const w = o.w || Math.max(76, Math.round(s.length * size * 0.56 + 26));
    const h = o.h || Math.round(size * 1.62);
    const rx = o.r != null ? o.r : 8;
    const bg = el("g", { transform: `translate(${f(x)} ${f(y)}) rotate(${f(o.rot || 0)})` }, g);
    const C = U.ctx(bg, o.seed || Math.round(Math.abs(x * 3 + y) + 41), false, 1);
    const p = U.rrect(-w / 2, -h / 2, w, h, rx);
    if (o.shadow !== false) ombre(bg, p, 4, 5);
    U.shape(C, "bm", p, o.yellow ? MAT.yellow : (o.mat || MAT.white), { sw: o.sw || 2.2, r: 0.7 });
    tx(bg, s, 0, size * 0.34, size, { fill: o.fill || INK, mono: o.mono });
    return { w, h };
  }

  // micro-rose des vents (utilisée dans D.planIntro et réutilisable)
  function boussole(g, cx, cy, r, deg = 0) {
    const bg = el("g", { transform: `translate(${f(cx)} ${f(cy)})` }, g);
    el("circle", { cx: 0, cy: 0, r: f(r), fill: "#FFFFFF", stroke: INK, "stroke-width": 2 }, bg);
    el("circle", { cx: 0, cy: 0, r: f(r * 0.78), fill: "none", stroke: "#B9B9B2", "stroke-width": 1.1, "stroke-dasharray": "3 3" }, bg);
    [[0, -r, 0, -r * 0.62], [0, r, 0, r * 0.62], [-r, 0, -r * 0.62, 0], [r, 0, r * 0.62, 0]].forEach(([a, b, c, d]) => {
      ln(bg, `M${f(a)} ${f(b)} L${f(c)} ${f(d)}`, 1.4, MUTED);
    });
    tx(bg, "N", 0, -r - 6, Math.max(11, Math.round(r * 0.44)), { fill: INK });
    tx(bg, "S", 0, r + Math.max(11, Math.round(r * 0.4)), Math.max(9, Math.round(r * 0.32)), { fill: MUTED });
    const ng = el("g", { transform: `rotate(${f(deg)})` }, bg);
    el("path", { d: `M0 ${f(-r * 0.72)} L${f(r * 0.2)} 0 L0 ${f(-r * 0.14)} L${f(-r * 0.2)} 0 Z`, fill: YEL, stroke: INK, "stroke-width": 1.6, "stroke-linejoin": "round" }, ng);
    el("path", { d: `M0 ${f(r * 0.72)} L${f(r * 0.2)} 0 L0 ${f(r * 0.14)} L${f(-r * 0.2)} 0 Z`, fill: DARK, stroke: INK, "stroke-width": 1.6, "stroke-linejoin": "round" }, ng);
    el("circle", { cx: 0, cy: 0, r: f(r * 0.12), fill: "#FFFFFF", stroke: INK, "stroke-width": 1.4 }, ng);
  }

  const D = window.EpDecor = window.EpDecor || {};
  D.CADASTRE = CADASTRE;
  D.outils = {
    tx, ombre, gribouillis, lignePointille, badgeMini, boussole,
    el, ln, circ, poly, f, clamp, lerp, hs, hasArabic,
    MAT, INK, YEL, SH, PAPER, DARK, MUTED, KRAFT, CADASTRE,
  };

  /* ═════════════════════════ 3 · ONGLET DE DOSSIER HUD (332 × 48, ancrage coin haut-gauche) ═════════════════════════ */
  D.ongletDossier = (g, o = {}) => {
    o = Object.assign({ mode: "fall1", titre: "", sub: "", seed: 301 }, o);
    const W = 332, H = 48, isRegel = o.mode === "regel" || !!o.yellow;
    const defaults = {
      dual: ["FALL 1 vs. FALL 2", "250.000 € / 800 €"],
      fall1: ["FALL 1 · ARZT", "Hamm / Karlsruhe"],
      fall2: ["FALL 2 · PFLEGEKRAFT", "Hamm / BAG"],
      regel: ["REGEL · القاعدة", "Praxisregel"],
    };
    const def = defaults[o.mode] || defaults.fall1;
    const titre = o.titre || def[0];
    const sub = o.sub != null && o.sub !== "" ? o.sub : (o.sub === "" ? "" : def[1]);
    const C = U.ctx(g, o.seed, false, 1);

    // forme d'onglet de chemise cartonnée à chanfrein droit
    const tabD = `M10 0 L${W - 22} 0 Q${W - 10} 0 ${W - 5} 10 L${W} ${H - 6} Q${W} ${H} ${W - 8} ${H} L8 ${H} Q0 ${H} 0 ${H - 8} L0 10 Q0 0 10 0 Z`;
    ombre(g, tabD, 5, 6);
    U.shape(C, "tab", tabD, isRegel ? MAT.yellow : MAT.white, { sw: 2.6, r: 0.75 });

    // liseré de classement à gauche (bande sobre noire ou jaune selon le mode)
    const barCol = isRegel ? INK : (o.mode === "dual" ? YEL : DARK);
    el("path", { d: `M2 9 Q2 2 9 2 L12 2 L12 ${H - 2} L8 ${H - 2} Q2 ${H - 2} 2 ${H - 8} Z`, fill: barCol }, g);
    ln(g, `M12 2 L12 ${H - 2}`, 1.8, INK);

    // œillet métal riveté sur l'onglet
    el("circle", { cx: 28, cy: H / 2, r: 7.5, fill: "#D9D9D2", stroke: INK, "stroke-width": 1.9 }, g);
    el("circle", { cx: 28, cy: H / 2, r: 3.4, fill: PAPER, stroke: INK, "stroke-width": 1.4 }, g);
    ln(g, `M24.2 ${H / 2 - 4} A5.6 5.6 0 0 1 29.8 ${H / 2 - 4.8}`, 1.3, "#FFFFFF");

    // légère ligne de pliure de chemise en bas
    ln(g, `M42 ${H - 4} L${W - 12} ${H - 4}`, 1.1, isRegel ? "#B88A16" : "#C9C9C1", { "stroke-dasharray": "6 5" });

    // textes calibrés dans x = 44 .. 316 (272 px utiles)
    const avail = W - 58;
    const tAr = hasArabic(titre);
    const tSize = clamp(Math.floor(avail / Math.max(1, titre.length * (tAr ? 0.56 : 0.52))), 16, sub ? 21 : 23);
    const tFont = tAr ? "'Plex Arabic', Kalam, sans-serif" : DE_FONT;
    if (sub) {
      tx(g, titre, 44, 21, tSize, { anchor: "start", font: tFont, rtl: false, weight: 700, fill: INK });
      const sAr = hasArabic(sub);
      const sSize = clamp(Math.floor(avail / Math.max(1, sub.length * (sAr ? 0.54 : 0.49))), 12.5, 15.5);
      tx(g, sub, 44, 39, sSize, { anchor: "start", font: sAr ? "'Plex Arabic', Kalam, sans-serif" : DE_FONT, rtl: false, weight: sAr ? 700 : 400, fill: isRegel ? "#2B2616" : MUTED });
    } else {
      tx(g, titre, 44, 31, tSize, { anchor: "start", font: tFont, rtl: false, weight: 700, fill: INK });
    }
    return { bas: [W / 2, H], w: W, h: H };
  };
  D.ongletDossier.essais = [
    { mode: "dual", titre: "FALL 1 vs. FALL 2", sub: "250.000 € / 800 €" },
    { mode: "fall1", titre: "FALL 1 · ARZT", sub: "Art. 14 GG · Gesetzesvorbehalt" },
    { mode: "fall2", titre: "FALL 2 · PFLEGEKRAFT", sub: "LAG Hamm · 20.12.2018" },
    { mode: "regel", titre: "REGEL · القاعدة", sub: "Ärzte · § 32 BO-Ä" },
  ];

  /* ═════════════════════════ 4 · MENTION SOURCE / STATUT HUD (o.w × 40, ancrage coin haut-gauche) ═════════════════════════ */
  D.mentionSource = (g, o = {}) => {
    o = Object.assign({ de: "laut Urteil", ar: "", w: null, seed: 401 }, o);
    let de = String(o.de || "").trim(), ar = String(o.ar || "").trim();
    // tolère une chaîne unique "Rekonstruktion · مشهد تمثيلي" passée dans o.de
    if (!ar && hasArabic(de) && de.includes("·")) {
      const idx = de.lastIndexOf("·");
      const tail = de.slice(idx + 1).trim();
      if (hasArabic(tail)) { ar = tail; de = de.slice(0, idx).trim(); }
    }
    const H = 40;
    const estDe = de.length * 9.8, estAr = ar.length * 10.6;
    const rawW = ar ? Math.round(estDe + estAr + 76) : Math.round(de.length * 9.8 + 44);
    const W = clamp(o.w || rawW, 210, 760);
    const C = U.ctx(g, o.seed, false, 1);

    const d = U.rrect(0, 0, W, H, 10);
    ombre(g, d, 5, 6);
    U.shape(C, "ms", d, MAT.white, { sw: 2.3, r: 0.7 });

    // encoche verticale d'archive à gauche
    el("rect", { x: 8, y: 9, width: 4.5, height: H - 18, rx: 2, fill: YEL, stroke: INK, "stroke-width": 1.1 }, g);

    const padL = 22, padR = 18, inner = W - padL - padR;
    if (de && ar) {
      let sDe = 18, sAr = 19.5;
      const wDeEst = de.length * sDe * 0.50;
      const wArEst = ar.length * sAr * 0.53;
      const ratio = inner / Math.max(1, wDeEst + wArEst + 34);
      if (ratio < 1) { sDe = Math.max(13.5, f(sDe * ratio)); sAr = Math.max(15.5, f(sAr * ratio)); }
      tx(g, de, padL, 26, sDe, { anchor: "start", weight: 400, fill: "#2E2C29", font: DE_FONT });
      const deRight = padL + de.length * sDe * 0.49;
      const arLeft = W - padR - ar.length * sAr * 0.52;
      const midX = clamp((deRight + arLeft) / 2, padL + 40, W - padR - 40);
      el("circle", { cx: f(midX), cy: 20, r: 2.6, fill: MUTED }, g);
      // En SVG avec direction="rtl", text-anchor="start" place le bord DROIT du texte arabe à x = W - padR
      tx(g, ar, W - padR, 26.5, sAr, { anchor: "start", ar: true, rtl: true, weight: 700, fill: INK, font: AR_FONT });
    } else if (de) {
      const sDe = clamp(f(inner / Math.max(1, de.length * 0.49)), 14, 18.5);
      tx(g, de, padL, 26, sDe, { anchor: "start", weight: 400, fill: "#2E2C29", font: DE_FONT });
    } else if (ar) {
      const sAr = clamp(f(inner / Math.max(1, ar.length * 0.54)), 16, 20.5);
      tx(g, ar, W - padR, 26.5, sAr, { anchor: "start", ar: true, rtl: true, weight: 700, fill: INK, font: AR_FONT });
    }
    return { droite: [W, H / 2], w: W, h: H };
  };
  D.mentionSource.essais = [
    { de: "Rekonstruktion", ar: "مشهد تمثيلي" },
    { de: "Keine Rechtsberatung", ar: "ماشي استشارة قانونية" },
    { de: "OLG Hamm 03.02.2026 · Rechtskraft nicht belegt (Stand 12/2026)" },
    { de: "BAG · 17.06.2003 · 2 AZR 62/02 · rechtskräftig (§ 705 ZPO) · laut Urteil" },
  ];

  /* ═════════════════════════ 5 · TRANSITION SIGNATURE : PLI DE DOSSIER (320 × 1980, ancrage centre) ═════════════════════════ */
  D.pliDossier = (g, o = {}) => {
    o = Object.assign({ dir: 1, seed: 501 }, o);
    const H = 1980, hh = H / 2, W = 260, hw = W / 2;
    // inclinaison ~14° (décalage horizontal proportionnel sur la hauteur pour rester dans 320 px de large utile si besoin, ou vrai biais oblique)
    const skew = 190 * (o.dir >= 0 ? 1 : -1);
    const band = (xL, xR) => `M${f(xL + skew)} ${-hh} L${f(xR + skew)} ${-hh} L${f(xR - skew)} ${hh} L${f(xL - skew)} ${hh} Z`;
    const C = U.ctx(g, o.seed, false, 1);

    // large ombre douce portée de la feuille qui se déplie
    const shOff = o.dir >= 0 ? -34 : 34;
    el("path", { d: band(-hw + shOff, hw + shOff), fill: "#B8B5AA", opacity: 0.38 }, g);
    el("path", { d: band(-hw + shOff * 0.45, hw + shOff * 0.45), fill: SH, opacity: 0.72 }, g);

    // panneau principal papier kraft clair (#ECE9DF)
    U.shape(C, "kraft", band(-hw, hw), MAT.kraft, { sw: 3.2, r: 0.9 });

    // reflet papier clair sur l'arête de pliure + pli central en pointillés
    const creaseX = o.dir >= 0 ? -18 : 18;
    ln(g, `M${f(creaseX + skew)} ${-hh + 20} L${f(creaseX - skew)} ${hh - 20}`, 5, "#FAF9F3", { opacity: 0.75 });
    lignePointille(g, creaseX + 12 + skew, -hh + 30, creaseX + 12 - skew, hh - 30, { sw: 1.8, col: "#8D887A", dash: "14 10" });

    // ruban notarié jaune (#F8CE4E, largeur 24 px) le long du bord d'attaque
    const rL = o.dir >= 0 ? hw - 36 : -hw + 12;
    const rR = rL + 24;
    U.shape(C, "rib", band(rL, rR), MAT.yellow, { sw: 2.6, r: 0.65 });
    ln(g, `M${f(rL + 5 + skew)} ${-hh + 10} L${f(rL + 5 - skew)} ${hh - 10}`, 1.2, "#B88A16", { "stroke-dasharray": "10 8" });
    ln(g, `M${f(rR - 5 + skew)} ${-hh + 10} L${f(rR - 5 - skew)} ${hh - 10}`, 1.2, "#B88A16", { "stroke-dasharray": "10 8" });

    // petit sceau de pli central pour signer le mouvement
    const mx = (rL + rR) / 2;
    el("circle", { cx: f(mx + 4), cy: 5, r: 22, fill: "#B8B5AA", opacity: 0.5 }, g);
    U.shape(C, "seal", circ(mx, 0, 21), MAT.brass, { sw: 2.4, r: 0.6 });
    el("circle", { cx: f(mx), cy: 0, r: 13, fill: "none", stroke: INK, "stroke-width": 1.6 }, g);
    tx(g, "§", mx, 8, 22, { fill: INK });

    return { w: 320, h: H };
  };
  D.pliDossier.essais = [{ dir: 1 }, { dir: -1 }];

  /* ═════════════════════════ 6 · TABLE D'ENQUÊTE 3/4 OBLIQUE (790 × 840, monde x 115..905, y 485..1325) ═════════════════════════ */
  D.tableEnquete = (g, o = {}) => {
    o = Object.assign({ mode: "dual", xPli: null, split: 1, seed: 601 }, o);
    const X0 = 115, Y0 = 485, W = 790, H = 840, X1 = X0 + W, Y1 = Y0 + H;
    const isPlein = o.mode === "plein";
    const isDroit = o.mode === "droit";
    const xPli = isPlein ? null : clamp(o.xPli != null ? o.xPli : (isDroit ? 150 : 505), X0 + 28, X1 - 60);
    const C = U.ctx(g, o.seed, false, 1);

    // ombre portée générale de la table / chemise ouverte
    ombre(g, U.rrect(X0, Y0, W, H, 14), 8, 11);

    // tranche 3/4 du plateau de table en bois clair en bas (épaisseur perspective)
    const rimD = `M${X0 + 6} ${Y1 - 24} L${X1 - 6} ${Y1 - 24} L${X1 + 4} ${Y1} Q${X1 + 4} ${Y1 + 4} ${X1 - 6} ${Y1 + 4} L${X0 + 6} ${Y1 + 4} Q${X0 - 4} ${Y1 + 4} ${X0 - 4} ${Y1} Z`;
    U.shape(C, "rim", rimD, MAT.wood, { sw: 2.6, r: 0.7 });
    ln(g, `M${X0 + 18} ${Y1 - 10} L${X1 - 18} ${Y1 - 10}`, 1.2, "#9A9A94");

    // plateau principal (chemise double ouverte ou unifiée)
    const topH = H - 22;
    const baseD = U.rrect(X0, Y0, W, topH, 12);
    // sous-couche cartonnée (épaisseur des feuillets empilés sur les bords gauche & droit)
    el("path", { d: U.rrect(X0 - 4, Y0 + 4, W + 8, topH - 2, 12), fill: KRAFT, stroke: INK, "stroke-width": 2 }, g);
    U.shape(C, "surf", baseD, { base: "#FCFBF6" }, { sw: 2.9, r: 0.75 });

    // quadrillage topographique très pâle #E4E3DB (table d'arpenteur)
    const gridG = el("g", { opacity: 0.85 }, g);
    const step = 44;
    for (let x = X0 + step; x < X1 - 12; x += step) {
      ln(gridG, `M${x} ${Y0 + 14} L${x} ${Y0 + topH - 18}`, 1, "#E4E3DB");
    }
    for (let y = Y0 + step; y < Y0 + topH - 18; y += step) {
      ln(gridG, `M${X0 + 14} ${y} L${X1 - 14} ${y}`, 1, "#E4E3DB");
    }

    // fine bordure technique intérieure + graduations d'arpenteur sur le bord bas
    el("rect", { x: X0 + 12, y: Y0 + 12, width: W - 24, height: topH - 28, rx: 6, fill: "none", stroke: "#D5D4CB", "stroke-width": 1.3 }, g);
    for (let x = X0 + 36; x <= X1 - 36; x += 22) {
      const maj = ((x - X0) % 88) === 0;
      ln(g, `M${x} ${Y0 + topH - 16} L${x} ${Y0 + topH - (maj ? 26 : 21)}`, maj ? 1.5 : 1, "#B8B7AE");
    }

    // si mode 2 volets ou mode "droit" (volet gauche replié en bordure)
    if (!isPlein && xPli != null) {
      if (isDroit) {
        // volet gauche replié en liseré kraft cartonné (x 115..150)
        const flapD = `M${X0 + 2} ${Y0 + 2} L${xPli} ${Y0 + 2} L${xPli} ${Y0 + topH - 2} L${X0 + 2} ${Y0 + topH - 2} Z`;
        U.shape(C, "flap", flapD, MAT.kraft, { sw: 2.2, r: 0.6 });
        ln(g, `M${X0 + 12} ${Y0 + 36} L${X0 + 12} ${Y0 + topH - 36}`, 1.3, "#B4AFA0", { "stroke-dasharray": "6 6" });
      } else {
        // teinte papier légèrement différenciée sur le volet gauche pour marquer l'effet miroir
        el("rect", { x: X0 + 3, y: Y0 + 3, width: xPli - X0 - 3, height: topH - 6, rx: 8, fill: "#F5F4EC", opacity: 0.55 }, g);
      }
      // rainure centrale avec ombre dégradée (3 bandes douces)
      el("rect", { x: xPli - 16, y: Y0 + 4, width: 16, height: topH - 8, fill: INK, opacity: 0.055 }, g);
      el("rect", { x: xPli - 7, y: Y0 + 4, width: 7, height: topH - 8, fill: INK, opacity: 0.09 }, g);
      el("rect", { x: xPli, y: Y0 + 4, width: 10, height: topH - 8, fill: INK, opacity: 0.05 }, g);
      U.stroke(C, "pli", `M${xPli} ${Y0 + 2} L${xPli} ${Y0 + topH - 2}`, { sw: 2.4, stroke: "#6E6D66", r: 0.5 });
      // coutures / agrafes discrètes de la chemise au pli
      [Y0 + 160, Y0 + topH / 2, Y0 + topH - 160].forEach((sy) => {
        el("rect", { x: xPli - 4.5, y: sy - 11, width: 9, height: 22, rx: 3, fill: "#D9D9D2", stroke: INK, "stroke-width": 1.5 }, g);
      });
    }

    // 2 œillets métalliques d'angle en haut + 2 coins de protection en bas
    [[X0 + 28, Y0 + 28], [X1 - 28, Y0 + 28]].forEach(([ex, ey]) => {
      el("circle", { cx: ex + 1.5, cy: ey + 2, r: 8, fill: SH }, g);
      el("circle", { cx: ex, cy: ey, r: 7.5, fill: "#DFDFD8", stroke: INK, "stroke-width": 2 }, g);
      el("circle", { cx: ex, cy: ey, r: 3.3, fill: PAPER, stroke: INK, "stroke-width": 1.3 }, g);
    });
    // coins de protection métalliques discret en bas
    ln(g, `M${X0 + 14} ${Y0 + topH - 42} L${X0 + 14} ${Y0 + topH - 16} L${X0 + 40} ${Y0 + topH - 16}`, 2.6, "#8D8C85");
    ln(g, `M${X1 - 40} ${Y0 + topH - 16} L${X1 - 14} ${Y0 + topH - 16} L${X1 - 14} ${Y0 + topH - 42}`, 2.6, "#8D8C85");

    const pliOut = xPli != null ? xPli : 505;
    const gx = pliOut === 505 ? 305 : Math.round((X0 + pliOut) / 2);
    const dx = pliOut === 505 ? 705 : Math.round((pliOut + X1) / 2);
    return { gauche: [gx, 860], droite: [dx, 860], pli: [pliOut, 860], w: W, h: H };
  };
  D.tableEnquete.essais = [
    { mode: "dual", xPli: 505 },
    { mode: "droit", xPli: 150 },
    { mode: "plein" },
  ];

  /* ═════════════════════════ 7 · OBJET SIGNATURE #1 : FLURKARTE + PARCELLE 2,3 ha VERTE + 4 GRENZSTEINE ═════════════════════════ */
  D.flurkarte = (g, o = {}) => {
    o = Object.assign({
      w: 320, h: 250, ouvert: false, dash: 0, lot2: false,
      prix: "", prixOn: 1, sub: "2 ha 30 a 73 qm", pulseBornes: false, seed: 701,
    }, o);
    const W = o.w, H = o.h, hw = W / 2, hh = H / 2, pad = 11, C = U.ctx(g, o.seed, false, 1);

    // feuille blanche pliée + ombre portée
    const sheetD = U.rrect(-hw, -hh, W, H, 8);
    ombre(g, sheetD, 7, 9);
    U.shape(C, "sheet", sheetD, MAT.white, { sw: 2.9, r: 0.75 });

    // cadre cadastral intérieur + quadrillage très pâle
    el("rect", { x: -hw + pad, y: -hh + pad, width: W - 2 * pad, height: H - 2 * pad, fill: "#FCFCF8", stroke: "#8A8A82", "stroke-width": 1.3 }, g);
    const gStep = Math.max(24, Math.round(W / 11));
    for (let x = -hw + pad + gStep; x < hw - pad; x += gStep) ln(g, `M${f(x)} ${f(-hh + pad)} L${f(x)} ${f(hh - pad)}`, 0.8, "#E6E5DD");
    for (let y = -hh + pad + gStep; y < hh - pad; y += gStep) ln(g, `M${f(-hw + pad)} ${f(y)} L${f(hw - pad)} ${f(y)}`, 0.8, "#E6E5DD");

    // 4 parcelles voisines (hachurées gris très pâle #ECECE6 — ZÉRO vert hors parcelle centrale !)
    const ix0 = -hw + pad + 3, iy0 = -hh + pad + 20, ix1 = hw - pad - 3, iy1 = hh - pad - 18;
    const pShiftX = o.lot2 ? -W * 0.12 : 0;
    // géométrie de la parcelle centrale 2,3 ha (~44 % × 44 % de la carte → ≤ 2,5 % écran même en 440×350 !)
    const pw = o.lot2 ? W * 0.40 : W * 0.46;
    const ph = H * 0.44;
    const pcx = pShiftX, pcy = 2;
    const B = [
      [f(pcx - pw * 0.50), f(pcy - ph * 0.44)],   // haut-gauche
      [f(pcx + pw * 0.46), f(pcy - ph * 0.54)],   // haut-droit
      [f(pcx + pw * 0.54), f(pcy + ph * 0.44)],   // bas-droit
      [f(pcx - pw * 0.44), f(pcy + ph * 0.52)],   // bas-gauche
    ];

    // 4 parcelles adjacentes qui rayonnent jusqu'au cadre cadastral
    const n1 = poly([[ix0, iy0], [B[0][0] + 10, iy0], B[0], [ix0, B[0][1] + 18]]) + " Z";
    const n2 = poly([[B[0][0] + 10, iy0], [ix1, iy0], [ix1, B[1][1] + 12], B[1], B[0]]) + " Z";
    const n3 = poly([B[3], B[2], [ix1, B[2][1] + 8], [ix1, iy1], [B[3][0] - 8, iy1]]) + " Z";
    const n4 = poly([[ix0, B[0][1] + 18], B[0], B[3], [B[3][0] - 8, iy1], [ix0, iy1]]) + " Z";
    [n1, n2, n3, n4].forEach((d, i) => {
      U.shape(C, "nb" + i, d, MAT.paleGrey, { sw: 1.2, stroke: "#B5B5AC", r: 0.45 });
    });
    // micro-numéros de parcelles voisines (purement génériques)
    const numS = Math.max(9.5, Math.round(W * 0.034));
    tx(g, "14", ix0 + 18, iy0 + 18, numS, { fill: "#8E8E86", weight: 400 });
    tx(g, "17", ix1 - 24, iy0 + 18, numS, { fill: "#8E8E86", weight: 400 });
    tx(g, "22", ix0 + 22, iy1 - 8, numS, { fill: "#8E8E86", weight: 400 });

    // Lot 2 adjacent (~3,31 ha en gris neutre, scène 7)
    let lot2Anchor = [f(hw * 0.48), f(10)];
    if (o.lot2) {
      const l2 = [B[1], [ix1 - 4, B[1][1] - 4], [ix1 - 4, B[2][1] + 12], B[2]];
      U.shape(C, "lot2", poly(l2) + " Z", MAT.grey, { sw: 2.1, stroke: "#4A4843", r: 0.65 });
      const lx = f((B[1][0] + ix1 - 4) / 2), ly = f((B[1][1] + B[2][1]) / 2 + 4);
      lot2Anchor = [lx, ly];
      el("rect", { x: f(lx - 42), y: f(ly - 14), width: 84, height: 24, rx: 5, fill: "#FFFFFF", opacity: 0.88, stroke: "#8A8A82", "stroke-width": 1.1 }, g);
      tx(g, "~3,31 ha", lx, ly + 4, Math.max(13, Math.round(W * 0.048)), { fill: DARK });
    } else {
      tx(g, "29", ix1 - 22, iy1 - 8, numS, { fill: "#8E8E86", weight: 400 });
    }

    // ── PARCELLE CENTRALE 2,3 ha en D.CADASTRE (#4A7C59 / #EBF2EC) — SEULE ZONE VERTE ! ──
    const parcelD = poly(B) + " Z";
    U.shape(C, "parcel", parcelD, CADASTRE, { sw: o.ouvert ? 0.1 : 3.0, noStroke: !!o.ouvert, r: 0.7 });

    if (o.ouvert) {
      // Scène 14 : 4 côtés en POINTILLÉS OUVERTS animés (o.dash) — pas de frontière fermée !
      const dOff = -(o.dash || 0);
      for (let i = 0; i < 4; i++) {
        const a = B[i], b = B[(i + 1) % 4];
        // petit retrait aux extrémités autour de chaque Grenzstein pour l'effet « ouvert »
        const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
        const gap = 11 / L;
        lignePointille(g, a[0] + dx * gap, a[1] + dy * gap, b[0] - dx * gap, b[1] - dy * gap, {
          sw: 3.2, col: INK, dash: "10 8", offset: dOff,
        });
      }
    }

    // 4 bornes foncières (Grenzsteine) aux 4 coins de la parcelle
    const bs = W >= 380 ? 15 : 12;
    B.forEach(([bx, by], i) => {
      if (o.pulseBornes) el("circle", { cx: bx, cy: by, r: bs * 0.95, fill: YEL, opacity: 0.45 }, g);
      el("rect", { x: f(bx - bs / 2 + 2), y: f(by - bs / 2 + 2.5), width: bs, height: bs, rx: 2, fill: SH }, g);
      el("rect", { x: f(bx - bs / 2), y: f(by - bs / 2), width: bs, height: bs, rx: 2, fill: "#FFFFFF", stroke: INK, "stroke-width": 2.1 }, g);
      ln(g, `M${f(bx - bs * 0.28)} ${by} L${f(bx + bs * 0.28)} ${by} M${bx} ${f(by - bs * 0.28)} L${bx} ${f(by + bs * 0.28)}`, 1.5, INK);
    });

    // étiquette lisible au centre de la parcelle verte (fond papier doux pour contraste maximal)
    const haSize = clamp(Math.round(W * 0.084), 21, 34);
    const pillW = Math.round(haSize * 3.55), pillH = Math.round(haSize * 1.25);
    el("rect", { x: f(pcx - pillW / 2), y: f(pcy - pillH / 2 - (o.sub ? 8 : 0)), width: pillW, height: pillH, rx: 7, fill: "#FFFFFF", opacity: 0.92, stroke: "#4A7C59", "stroke-width": 1.3 }, g);
    tx(g, "2,3 ha", pcx, pcy + haSize * 0.34 - (o.sub ? 8 : 0), haSize, { fill: INK });
    if (o.sub) {
      const subS = clamp(Math.round(W * 0.037), 11, 15);
      const subW = Math.max(pillW * 1.18, Math.round(o.sub.length * subS * 0.56 + 14));
      el("rect", { x: f(pcx - subW / 2), y: f(pcy + pillH * 0.32), width: f(subW), height: subS + 7, rx: 4, fill: "#FFFFFF", opacity: 0.92 }, g);
      tx(g, o.sub, pcx, pcy + pillH * 0.32 + subS + 1, subS, { fill: DARK, weight: 400 });
    }

    // en-tête de feuille cadastrale + flèche Nord + barre d'échelle
    const hdrS = clamp(Math.round(W * 0.042), 11.5, 16);
    tx(g, "FLURKARTE · Flurstück", -hw + pad + 8, -hh + pad + hdrS + 1, hdrS, { anchor: "start", fill: MUTED, mono: true });
    // mini flèche nord en haut à droite
    const nx = hw - pad - 14, ny = -hh + pad + 14;
    ln(g, `M${nx} ${ny + 7} L${nx} ${ny - 7} M${nx - 4} ${ny - 2} L${nx} ${ny - 7} L${nx + 4} ${ny - 2}`, 1.7, INK);
    tx(g, "N", nx - 11, ny + 4, 10.5, { fill: MUTED });
    // barre d'échelle en bas à gauche
    const sx0 = -hw + pad + 8, sy0 = hh - pad - 6, sl = Math.round(W * 0.16);
    el("rect", { x: sx0, y: sy0 - 4, width: sl / 2, height: 4, fill: INK }, g);
    el("rect", { x: sx0 + sl / 2, y: sy0 - 4, width: sl / 2, height: 4, fill: "#FFFFFF", stroke: INK, "stroke-width": 1 }, g);
    tx(g, "50 m", sx0 + sl + 18, sy0, 10, { fill: MUTED, weight: 400 });

    // pli diagonal discret de carte papier
    ln(g, `M${f(-hw + 14)} ${f(-hh * 0.12)} L${f(hw - 14)} ${f(-hh * 0.04)}`, 1.1, "#D8D7CE", { opacity: 0.7 });

    // bandeau jaune optionnel (~250.000 € ou Vermächtnis ≠ Erbe), centré proprement dans la largeur de la carte
    const pOn = clamp(o.prixOn == null ? 1 : o.prixOn, 0, 1);
    if (o.prix && pOn > 0.02) {
      const pSize = clamp(Math.round(W * 0.072), 18, 28);
      const bw = Math.max(132, Math.min(W - 26, Math.round(o.prix.length * pSize * 0.56 + 34)));
      const bh = Math.round(pSize * 1.56);
      const bx = clamp(pcx, -hw + bw / 2 + 10, hw - bw / 2 - 10);
      const pg = el("g", { transform: `translate(${f(bx)} ${f(hh - 14)}) rotate(-2.2) scale(${f(0.4 + 0.6 * pOn)})`, opacity: f(pOn) }, g);
      const bd = U.rrect(-bw / 2, -bh / 2, bw, bh, 9);
      ombre(pg, bd, 4, 5);
      U.shape(C.sub(pg), "prix", bd, MAT.yellow, { sw: 2.5, r: 0.75 });
      tx(pg, o.prix, 0, pSize * 0.34, pSize, { fill: INK });
    }

    return { parcelle: [pcx, pcy], bornes: B, lot2: lot2Anchor, w: W, h: H };
  };
  D.flurkarte.essais = [
    { w: 290, h: 230, prix: "~250.000 €", sub: "2 ha 30 a 73 qm" },
    { w: 310, h: 210, lot2: true, prix: "Vermächtnis ≠ Erbe", sub: "Bauerwartungsland" },
    { w: 440, h: 350, ouvert: true, dash: 10, prix: "~250.000 €", sub: "2 ha 30 a 73 qm", pulseBornes: true },
    {},
  ];

  /* ═════════════════════════ 8 · OBJET SIGNATURE #2 : RUBAN NOTARIÉ JAUNE + SCEAU (o.len × 26, ancrage sceau) ═════════════════════════ */
  D.rubanNotarie = (g, o = {}) => {
    o = Object.assign({ len: 420, vertical: false, sway: 0, scelle: 1, rot: 0, seed: 801 }, o);
    const L = o.len, hl = L / 2, bw = 26, hbw = bw / 2, sc = clamp(o.scelle, 0, 1);
    const root = o.rot ? el("g", { transform: `rotate(${f(o.rot)})` }, g) : g;
    const C = U.ctx(root, o.seed, false, 1);

    // ruban tendu horizontal ou vertical
    const bandD = o.vertical ? U.rrect(-hbw, -hl, bw, L, 4) : U.rrect(-hl, -hbw, L, bw, 4);
    ombre(root, bandD, 5, 7);
    U.shape(C, "band", bandD, MAT.yellow, { sw: 2.5, r: 0.65 });

    // piqûres dorées fines le long des deux bords du ruban
    if (o.vertical) {
      lignePointille(root, -hbw + 5, -hl + 8, -hbw + 5, hl - 8, { sw: 1.2, col: "#A87D18", dash: "6 5" });
      lignePointille(root, hbw - 5, -hl + 8, hbw - 5, hl - 8, { sw: 1.2, col: "#A87D18", dash: "6 5" });
    } else {
      lignePointille(root, -hl + 8, -hbw + 5, hl - 8, -hbw + 5, { sw: 1.2, col: "#A87D18", dash: "6 5" });
      lignePointille(root, -hl + 8, hbw - 5, hl - 8, hbw - 5, { sw: 1.2, col: "#A87D18", dash: "6 5" });
      ln(root, `M${f(-hl + 10)} ${f(-hbw + 2.5)} L${f(hl - 10)} ${f(-hbw + 2.5)}`, 1.4, "#FFF5C4", { opacity: 0.8 });
    }

    // deux queues crantées pendantes derrière le sceau (oscillent avec o.sway)
    const tails = [
      { ang: -18 + o.sway, len: 82, key: "tL" },
      { ang: 17 + o.sway * 0.82, len: 90, key: "tR" },
    ];
    tails.forEach((tl) => {
      const tg = el("g", { transform: `rotate(${f(tl.ang)})` }, root);
      const td = `M-12 6 L12 6 L14 ${tl.len} L0 ${tl.len - 15} L-14 ${tl.len} Z`;
      ombre(tg, td, 4, 6);
      U.shape(C.sub(tg), tl.key, td, MAT.yellow, { sw: 2.3, r: 0.6 });
      ln(tg, `M-5.5 12 L-6.5 ${tl.len - 15} M5.5 12 L6.5 ${tl.len - 15}`, 1.1, "#A87D18", { "stroke-dasharray": "5 4" });
    });

    // rondelle / sceau de cire gaufrée jaune-encre (r 30)
    if (sc > 0.02) {
      const sg = el("g", { transform: `scale(${f(0.35 + 0.65 * sc)})`, opacity: f(sc) }, root);
      const pts = [], n = 20, ro = 31, ri = 26.8;
      for (let i = 0; i < n * 2; i++) {
        const a = (i * Math.PI) / n, rr = i % 2 === 0 ? ro : ri;
        pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
      }
      const sealD = poly(pts) + " Z";
      ombre(sg, sealD, 5, 6);
      U.shape(C.sub(sg), "seal", sealD, MAT.brass, { sw: 2.4, r: 0.55 });
      el("circle", { cx: 0, cy: 0, r: 21.5, fill: YEL, stroke: INK, "stroke-width": 2.1 }, sg);
      el("circle", { cx: 0, cy: 0, r: 16.5, fill: "none", stroke: "#8A6510", "stroke-width": 1.2, "stroke-dasharray": "3 2.5" }, sg);
      tx(sg, "§", 0, 9, 24, { fill: INK });
      ln(sg, "M-14 -11 A19 19 0 0 1 9 -17", 2.3, "#FFF8D4", { opacity: 0.9 });
    }

    return { sceau: [0, 0], len: L };
  };
  D.rubanNotarie.essais = [
    {},
    { len: 360, sway: 6, scelle: 1 },
    { len: 300, vertical: true, sway: -5, scelle: 0.6 },
  ];

  /* ═════════════════════════ 9 · OBJET SIGNATURE #4a : REÇU BANCAIRE 800 € DARLEHEN (ancrage centre) ═════════════════════════ */
  D.recu800 = (g, o = {}) => {
    o = Object.assign({ w: 280, h: 185, date: "19.02.2018", billets: false, hl: 1, hlSub: 0, seed: 901 }, o);
    const W = o.w, H = o.h, hw = W / 2, hh = H / 2, C = U.ctx(g, o.seed, false, 1);

    // deux billets stylisés dépassant nettement dessous/à droite (neutres gris/papier — ZÉRO vert, ZÉRO rouge !)
    if (o.billets) {
      [
        { x: hw * 0.40, y: hh + 8, rot: 9, mat: MAT.grey, k: "b1" },
        { x: hw * 0.16, y: hh + 17, rot: -4, mat: MAT.light, k: "b2" },
      ].forEach((b) => {
        const bg = el("g", { transform: `translate(${f(b.x)} ${f(b.y)}) rotate(${b.rot})` }, g);
        const bw = Math.round(W * 0.56), bh = Math.round(H * 0.36);
        const bd = U.rrect(-bw / 2, -bh / 2, bw, bh, 5);
        ombre(bg, bd, 5, 6);
        U.shape(C.sub(bg), b.k, bd, b.mat, { sw: 2.3, r: 0.6 });
        el("rect", { x: f(-bw / 2 + 8), y: f(-bh / 2 + 6), width: bw - 16, height: bh - 12, rx: 3, fill: "none", stroke: "#77776F", "stroke-width": 1.3 }, bg);
        el("circle", { cx: 0, cy: 2, r: f(bh * 0.28), fill: "#FFFFFF", stroke: INK, "stroke-width": 1.6 }, bg);
        tx(bg, "€", 0, Math.round(bh * 0.15), Math.round(bh * 0.38), { fill: INK });
        tx(bg, "100", bw / 2 - 24, bh / 2 - 11, 13, { fill: DARK, mono: true });
        tx(bg, "€", -bw / 2 + 18, bh / 2 - 11, 13, { fill: DARK });
      });
    }

    // corps du bordereau avec bord supérieur perforé en dents de scie
    const teeth = 14, tw = W / teeth, th = 7;
    let d = `M${f(-hw)} ${f(-hh + th)}`;
    for (let i = 0; i < teeth; i++) {
      const xA = -hw + i * tw, xM = xA + tw / 2, xB = xA + tw;
      d += ` L${f(xM)} ${f(-hh)} L${f(xB)} ${f(-hh + th)}`;
    }
    d += ` L${f(hw)} ${f(hh - 8)} Q${f(hw)} ${f(hh)} ${f(hw - 8)} ${f(hh)} L${f(-hw + 8)} ${f(hh)} Q${f(-hw)} ${f(hh)} ${f(-hw)} ${f(hh - 8)} Z`;
    ombre(g, d, 7, 8);
    U.shape(C, "slip", d, MAT.white, { sw: 2.8, r: 0.7 });

    // bandeau d'en-tête bancaire
    const hdrH = Math.round(H * 0.21);
    el("rect", { x: f(-hw + 3), y: f(-hh + th + 3), width: W - 6, height: hdrH, fill: "#EFEFE9" }, g);
    ln(g, `M${f(-hw + 4)} ${f(-hh + th + hdrH + 3)} L${f(hw - 4)} ${f(-hh + th + hdrH + 3)}`, 1.6, "#8A8A82", { "stroke-dasharray": "5 4" });

    // micro-icône façade banque à gauche de l'en-tête
    const bx = -hw + 20, by = -hh + th + 3 + hdrH / 2;
    el("path", { d: `M${f(bx - 9.5)} ${f(by - 3)} L${f(bx)} ${f(by - 9.5)} L${f(bx + 9.5)} ${f(by - 3)} Z`, fill: DARK, stroke: INK, "stroke-width": 1.2 }, g);
    [-5.5, 0, 5.5].forEach((dx) => ln(g, `M${f(bx + dx)} ${f(by - 2)} L${f(bx + dx)} ${f(by + 6.5)}`, 1.7, INK));
    ln(g, `M${f(bx - 9.5)} ${f(by + 7.5)} L${f(bx + 9.5)} ${f(by + 7.5)}`, 2, INK);

    const hSize = clamp(Math.round(W * 0.046), 12, 13.5);
    tx(g, "BANK · Auszahlung", -hw + 35, by + 4.8, hSize, { anchor: "start", fill: INK, mono: true });
    if (o.date) {
      tx(g, o.date, hw - 10, by + 4.5, clamp(Math.round(W * 0.039), 10.5, 11.8), { anchor: "end", fill: MUTED, mono: true, weight: 400 });
    }

    // montant principal 800 € + surligneur jaune animé (o.hl)
    const amtY = -2, amtS = clamp(Math.round(W * 0.145), 34, 43);
    const hl = clamp(o.hl == null ? 1 : o.hl, 0, 1);
    if (hl > 0.02) {
      const mw = Math.round(W * 0.56 * hl), mh = Math.round(amtS * 0.88);
      el("rect", {
        x: f(-W * 0.28), y: f(amtY - mh * 0.68), width: f(mw), height: mh, rx: 10,
        fill: YEL, opacity: 0.92, transform: `rotate(-1.8 0 ${amtY})`,
      }, g);
    }
    tx(g, "800 €", 0, amtY + amtS * 0.25, amtS, { fill: INK });

    // ligne « zinsloses Darlehen » (+ surligneur secondaire optionnel o.hlSub)
    const subY = Math.round(H * 0.23), subS = clamp(Math.round(W * 0.068), 16.5, 20.5);
    const hlSub = clamp(o.hlSub || 0, 0, 1);
    if (hlSub > 0.02) {
      const sw2 = Math.round(W * 0.68 * hlSub);
      el("rect", { x: f(-W * 0.34), y: f(subY - subS * 0.82), width: f(sw2), height: Math.round(subS * 1.15), rx: 6, fill: YEL, opacity: 0.68 }, g);
    }
    tx(g, "zinsloses Darlehen", 0, subY, subS, { fill: INK });

    // pied de reçu : micro-ligne Quittung + petits traits code-barres
    const footY = hh - 20;
    ln(g, `M${f(-hw + 16)} ${f(footY - 12)} L${f(hw - 16)} ${f(footY - 12)}`, 1.1, "#D2D2CA");
    tx(g, "Quittung · Bar", -hw + 18, footY + 4, 11.5, { anchor: "start", fill: MUTED, weight: 400 });
    // mini code-barres décoratif en bas à droite
    let cx = hw - 64;
    [2, 1, 3, 1.5, 2, 1, 2.5, 1, 2, 1.5].forEach((bw2, i) => {
      el("rect", { x: f(cx), y: f(footY - 7), width: bw2 * 1.4, height: 12, fill: "#6E6E68" }, g);
      cx += bw2 * 1.4 + (i % 2 ? 2.5 : 1.6);
    });

    return { centre: [0, 0], tampon: [20, 10], w: W, h: H };
  };
  D.recu800.essais = [
    { w: 260, h: 170, date: "", billets: false, hl: 1 },
    { w: 290, h: 195, date: "19.02.2018", billets: true, hl: 1 },
    { w: 280, h: 180, date: "19.02.2018", billets: true, hl: 0.5, hlSub: 1 },
  ];

  /* ═════════════════════════ 10 · TAMPON JURIDIQUE À L'ENCRE NOIRE (JAMAIS ROUGE !) ═════════════════════════ */
  D.tamponEncre = (g, o = {}) => {
    o = Object.assign({ text: "FRISTLOS", sub: "", w: 270, h: 84, size: null, subSize: null, rot: -8, bg: true, seed: 1001 }, o);
    const W = o.w, H = o.h, hw = W / 2, hh = H / 2;
    const rg = el("g", { transform: `rotate(${f(o.rot)})` }, g);
    const C = U.ctx(rg, o.seed, false, 1);

    // léger fond papier semi-opaque pour garder une lisibilité parfaite sur les documents
    if (o.bg !== false) {
      el("path", { d: U.rrect(-hw + 2, -hh + 2, W - 4, H - 4, 10), fill: "#FFFFFF", opacity: 0.88 }, rg);
    }

    // double cadre arrondi à l'encre noire #1C1A1C (ext. 5 px, int. 2 px)
    U.shape(C, "out", U.rrect(-hw, -hh, W, H, 11), {}, { sw: 5.0, stroke: INK, r: 0.9 });
    U.shape(C, "in", U.rrect(-hw + 7, -hh + 7, W - 14, H - 14, 7), {}, { sw: 2.0, stroke: INK, r: 0.65 });

    // texture encre de tampon (fines micro-usures papier sur le cadre + grains d'encre)
    for (let i = 0; i < 9; i++) {
      const gx = -hw + 14 + hs(o.seed + i * 17) * (W - 28);
      const gy = i % 2 === 0 ? -hh + (hs(o.seed + i * 7) - 0.5) * 4 : hh + (hs(o.seed + i * 9) - 0.5) * 4;
      el("rect", { x: f(gx), y: f(gy - 2), width: f(3 + hs(o.seed + i) * 5), height: 3.4, fill: PAPER, opacity: 0.72 }, rg);
    }
    if (H >= 74) {
      [[-hw + 16, -hh + 16], [hw - 16, -hh + 16], [-hw + 16, hh - 16], [hw - 16, hh - 16]].forEach(([px, py]) => {
        el("circle", { cx: f(px), cy: f(py), r: 2.3, fill: INK }, rg);
      });
    }

    const innerW = W - 28;
    const tStr = String(o.text || "");
    const maxS = o.sub ? Math.min(34, H * 0.44) : Math.min(38, H * 0.56);
    const fs = o.size || clamp(Math.floor(innerW / Math.max(1, tStr.length * 0.56)), 17, Math.round(maxS));

    if (o.sub) {
      const sStr = String(o.sub);
      const ss = o.subSize || clamp(Math.floor(innerW / Math.max(1, sStr.length * 0.52)), 12.5, 17.5);
      tx(rg, tStr, 0, -hh + H * 0.45, fs, { fill: INK, ls: tStr.length <= 12 ? 1.8 : 0.4 });
      ln(rg, `M${f(-hw + 22)} ${f(H * 0.08)} L${f(hw - 22)} ${f(H * 0.08)}`, 1.4, DARK, { opacity: 0.65 });
      tx(rg, sStr, 0, hh - Math.max(13, H * 0.17), ss, { fill: DARK, weight: 700 });
    } else {
      tx(rg, tStr, 0, fs * 0.34, fs, { fill: INK, ls: tStr.length <= 12 ? 1.4 : 0.3 });
    }

    return { centre: [0, 0], w: W, h: H };
  };
  D.tamponEncre.essais = [
    { text: "FRISTLOS", sub: "ohne Abmahnung", w: 270, h: 84, rot: -9 },
    { text: "BGH 2025: nicht nichtig", w: 265, h: 66, size: 21, rot: -5 },
    { text: "Insolvenzverfahren", sub: "27.12.2019 · AG Wolfratshausen", w: 295, h: 96, size: 25, subSize: 14, rot: -7 },
    { text: "Widerruf?", w: 210, h: 68, size: 28, rot: -8 },
  ];

  /* ═════════════════════════ 11 · DOCUMENTS OFFICIELS DE b3 (240 × 190, ancrage centre) ═════════════════════════ */
  D.docMenace = (g, o = {}) => {
    o = Object.assign({ kind: "contrat", fissure: 0, seed: 1101 }, o);
    const W = 240, H = 190, hw = W / 2, hh = H / 2, C = U.ctx(g, o.seed, false, 1);
    const isAppr = o.kind === "approbation";

    const docD = U.rrect(-hw, -hh, W, H, 7);
    ombre(g, docD, 7, 8);
    U.shape(C, "doc", docD, MAT.white, { sw: 2.8, r: 0.75 });

    if (isAppr) {
      // diplôme bordé Approbation + sceau gris officiel + rubans courts
      el("rect", { x: -hw + 10, y: -hh + 10, width: W - 20, height: H - 20, rx: 4, fill: "none", stroke: INK, "stroke-width": 2 }, g);
      el("rect", { x: -hw + 15, y: -hh + 15, width: W - 30, height: H - 30, rx: 2, fill: "none", stroke: "#8A8A82", "stroke-width": 1.1 }, g);
      // coins décoratifs du diplôme
      [[-hw + 15, -hh + 15], [hw - 15, -hh + 15], [-hw + 15, hh - 15], [hw - 15, hh - 15]].forEach(([cx, cy]) => {
        el("circle", { cx, cy, r: 3.2, fill: INK }, g);
      });
      // petit emblème médical sobre en haut
      el("circle", { cx: 0, cy: -hh + 36, r: 13, fill: "#EFEFE9", stroke: INK, "stroke-width": 1.8 }, g);
      ln(g, `M0 ${-hh + 28} L0 ${-hh + 44} M-6 ${-hh + 36} L6 ${-hh + 36}`, 2.6, DARK);

      tx(g, "Approbation", 0, -14, 27, { fill: INK });
      tx(g, "als Arzt / Ärztin", 0, 10, 14.5, { fill: MUTED, weight: 400 });
      gribouillis(g, -hw + 28, 28, W - 96, 3, 12, { seed: o.seed + 5, col: "#9A9A94", sw: 1.9 });

      // sceau gris officiel en bas à droite + 2 petits rubans
      const sx = hw - 44, sy = hh - 42;
      el("path", { d: `M${sx - 8} ${sy + 10} L${sx - 15} ${sy + 30} L${sx - 5} ${sy + 24} L${sx} ${sy + 30} L${sx - 1} ${sy + 10} Z`, fill: "#B9B9B2", stroke: INK, "stroke-width": 1.4 }, g);
      el("path", { d: `M${sx + 2} ${sy + 10} L${sx + 7} ${sy + 30} L${sx + 13} ${sy + 24} L${sx + 20} ${sy + 30} L${sx + 10} ${sy + 10} Z`, fill: "#CFCFCA", stroke: INK, "stroke-width": 1.4 }, g);
      U.shape(C, "gseal", circ(sx, sy, 18), MAT.grey, { sw: 2.1, r: 0.6 });
      el("circle", { cx: sx, cy: sy, r: 12, fill: "none", stroke: DARK, "stroke-width": 1.2, "stroke-dasharray": "2.5 2" }, g);
      tx(g, "§", sx, sy + 5.5, 14, { fill: DARK });
    } else {
      // contrat de travail : en-tête grisé, trombone en haut à gauche, clauses et ligne de signature
      el("rect", { x: -hw + 3, y: -hh + 3, width: W - 6, height: 42, rx: 4, fill: "#EFEFE9" }, g);
      ln(g, `M${-hw + 4} ${-hh + 45} L${hw - 4} ${-hh + 45}`, 1.8, INK);
      // trombone stylisé à gauche
      ln(g, `M${-hw + 22} ${-hh - 8} L${-hw + 22} ${-hh + 24} A6 6 0 0 0 ${-hw + 34} ${-hh + 24} L${-hw + 34} ${-hh + 4} A3.5 3.5 0 0 0 ${-hw + 27} ${-hh + 4} L${-hw + 27} ${-hh + 20}`, 2.4, DARK);

      tx(g, "Arbeitsvertrag", 8, -hh + 30, 23, { fill: INK });
      tx(g, "§ 1  Tätigkeit · Pflichten", -hw + 18, -hh + 67, 13.5, { anchor: "start", fill: DARK });
      gribouillis(g, -hw + 18, -hh + 80, W - 36, 4, 13, { seed: o.seed + 11, col: "#9A9A94", sw: 2 });

      // zone signature en bas
      ln(g, `M${-hw + 18} ${hh - 30} L-12 ${hh - 30}`, 1.6, INK);
      ln(g, `M18 ${hh - 30} L${hw - 18} ${hh - 30}`, 1.6, INK);
      // paraphe manuscrit
      ln(g, `M${-hw + 26} ${hh - 36} Q${-hw + 44} ${hh - 48} ${-hw + 56} ${hh - 36} T${-hw + 82} ${hh - 38}`, 2.1, DARK);
      ln(g, `M28 ${hh - 36} Q48 ${hh - 46} 66 ${hh - 35} T98 ${hh - 37}`, 2.1, DARK);
      tx(g, "Arbeitgeber", -hw + 54, hh - 14, 11.5, { fill: MUTED, weight: 400 });
      tx(g, "Unterschrift", hw - 58, hh - 14, 11.5, { fill: MUTED, weight: 400 });
    }

    // fissure animée (o.fissure 0..1)
    const fis = clamp(o.fissure || 0, 0, 1);
    if (fis > 0.02) {
      const pts = [[hw - 22, -hh + 4], [hw - 40, -hh + 34], [hw - 18, -hh + 58], [16, -24], [-14, 16], [-4, 46], [-44, 70], [-hw + 30, hh - 4]];
      const n = Math.max(2, Math.ceil(fis * (pts.length - 1)) + 1);
      const sub = pts.slice(0, n);
      ln(g, poly(sub), 4.6, PAPER, { opacity: 0.8 });
      ln(g, poly(sub), 2.6, INK);
      if (fis > 0.55) {
        ln(g, `M16 -24 L46 -12 L64 4`, 1.8, INK);
        ln(g, `M-14 16 L-48 8`, 1.7, INK);
      }
    }

    return { tampon: [0, 10], w: W, h: H };
  };
  D.docMenace.essais = [
    { kind: "contrat" },
    { kind: "approbation" },
    { kind: "approbation", fissure: 1 },
  ];

  /* ═════════════════════════ 12 · CARNET À SPIRALE AZU (62 × 80, ancrage centre) ═════════════════════════ */
  D.carnetAzu = (g, o = {}) => {
    o = Object.assign({ seed: 1201 }, o);
    const W = 56, H = 78, x0 = -25, y0 = -H / 2, C = U.ctx(g, o.seed, false, 1);

    // ombre + tranche des pages blanches à droite
    ombre(g, U.rrect(x0, y0, W, H, 5), 4, 5);
    el("path", { d: U.rrect(x0 + 4, y0 + 2, W, H - 2, 5), fill: "#FFFFFF", stroke: INK, "stroke-width": 1.8 }, g);

    // couverture grise hachurée
    U.shape(C, "cov", U.rrect(x0, y0, W, H, 5), MAT.grey, { sw: 2.3, r: 0.65 });

    // étiquette blanche collée sur la couverture
    el("rect", { x: x0 + 7, y: y0 + 13, width: W - 11, height: 34, rx: 3, fill: "#FFFFFF", stroke: INK, "stroke-width": 1.6 }, g);
    tx(g, "Ausbildung", x0 + 7 + (W - 11) / 2, y0 + 26.5, 7.8, { fill: INK });
    ln(g, `M${x0 + 12} ${y0 + 31.5} L${x0 + W - 9} ${y0 + 31.5}`, 1, "#B9B9B2");
    tx(g, "Pflege", x0 + 7 + (W - 11) / 2, y0 + 42.5, 8.6, { fill: DARK });

    // marque-page discret jaune dépassant en bas
    el("path", { d: `M${x0 + W - 16} ${y0 + H - 1} L${x0 + W - 8} ${y0 + H - 1} L${x0 + W - 8} ${y0 + H + 9} L${x0 + W - 12} ${y0 + H + 5} L${x0 + W - 16} ${y0 + H + 9} Z`, fill: YEL, stroke: INK, "stroke-width": 1.4 }, g);

    // 6 anneaux de spirale métallique à gauche
    for (let i = 0; i < 6; i++) {
      const sy = y0 + 9 + i * 12;
      el("circle", { cx: x0 + 3, cy: sy, r: 2.1, fill: INK }, g);
      ln(g, `M${x0 - 5} ${sy - 2.5} C${x0 - 8} ${sy} ${x0 - 8} ${sy + 2} ${x0 + 3} ${sy}`, 2.1, DARK);
    }

    return { centre: [0, 0], w: 62, h: 80 };
  };
  D.carnetAzu.essais = [{}];

  /* ═════════════════════════ 13 · CADRE INTRO YASSINE : GRAND PLAN CADASTRAL DÉPLIÉ (700 × 860, ancrage centre) ═════════════════════════ */
  D.planIntro = (g, o = {}) => {
    o = Object.assign({ nord: 0, seed: 1301 }, o);
    const W = 700, H = 860, hw = W / 2, hh = H / 2, C = U.ctx(g, o.seed, false, 1);

    // grande ombre décalée
    ombre(g, U.rrect(-hw, -hh, W, H, 10), 9, 12);
    // feuille dépliée blanc-papier chaud
    U.shape(C, "plan", U.rrect(-hw, -hh, W, H, 10), { base: "#FDFDF9" }, { sw: 3.1, r: 0.75 });

    // grille topographique très pâle (laisse 100 % de contraste au portrait, au ruban et aux boutons)
    const pad = 18;
    el("rect", { x: -hw + pad, y: -hh + pad, width: W - 2 * pad, height: H - 2 * pad, fill: "none", stroke: "#8E8D85", "stroke-width": 1.6 }, g);
    el("rect", { x: -hw + pad + 5, y: -hh + pad + 5, width: W - 2 * (pad + 5), height: H - 2 * (pad + 5), fill: "none", stroke: "#C9C8BF", "stroke-width": 1 }, g);

    const gridG = el("g", { opacity: 0.75 }, g);
    for (let x = -hw + pad + 55; x < hw - pad - 10; x += 55) ln(gridG, `M${x} ${-hh + pad + 6} L${x} ${hh - pad - 6}`, 0.9, "#EAE9E1");
    for (let y = -hh + pad + 55; y < hh - pad - 10; y += 55) ln(gridG, `M${-hw + pad + 6} ${y} L${hw - pad - 6} ${y}`, 0.9, "#EAE9E1");

    // courbes de niveau architecturales très discrètes dans les coins hauts (zéro vert !)
    ln(g, `M${hw - 190} ${-hh + 24} Q${hw - 135} ${-hh + 108} ${hw - 24} ${-hh + 135}`, 1.2, "#DFDED5");
    ln(g, `M${hw - 145} ${-hh + 24} Q${hw - 105} ${-hh + 82} ${hw - 24} ${-hh + 100}`, 1.2, "#DFDED5");
    ln(g, `M${-hw + 24} ${hh - 135} Q${-hw + 95} ${hh - 96} ${-hw + 148} ${hh - 24}`, 1.2, "#DFDED5");

    // plis papier subtils (2 verticaux + 1 horizontal) donnant le relief d'un vrai plan déplié
    [-125, 125].forEach((fx) => {
      el("rect", { x: fx - 3, y: -hh + 6, width: 3, height: H - 12, fill: INK, opacity: 0.045 }, g);
      el("rect", { x: fx, y: -hh + 6, width: 3, height: H - 12, fill: "#FFFFFF", opacity: 0.7 }, g);
      ln(g, `M${fx} ${-hh + 14} L${fx} ${hh - 14}`, 1, "#D2D1C8", { "stroke-dasharray": "10 8" });
    });
    el("rect", { x: -hw + 6, y: 16, width: W - 12, height: 3.5, fill: INK, opacity: 0.045 }, g);
    ln(g, `M${-hw + 14} 19 L${hw - 14} 19`, 1, "#D2D1C8", { "stroke-dasharray": "10 8" });

    // repères d'angle (coins de plan + petits scotchs / punaises d'atelier)
    [[-hw + 22, -hh + 22, -35], [hw - 22, -hh + 22, 35], [-hw + 22, hh - 22, 35], [hw - 22, hh - 22, -35]].forEach(([tx2, ty2, rot]) => {
      el("rect", { x: f(tx2 - 22), y: f(ty2 - 7), width: 44, height: 14, rx: 2, fill: "#E5E2D6", opacity: 0.78, stroke: "#B5B2A6", "stroke-width": 1, transform: `rotate(${rot} ${f(tx2)} ${f(ty2)})` }, g);
    });

    // petite rose des vents en haut-gauche (-268, -345 -> monde (247, 420) proche de (235, 420)) qui oscille avec o.nord
    boussole(g, -268, -342, 32, o.nord || 0);

    // micro-cartouche d'échelle discret sur la marge basse (loin des boutons j'aime/s'abonner)
    const sy = hh - 33;
    ln(g, `M${-hw + 42} ${sy} L${-hw + 142} ${sy}`, 1.8, MUTED);
    [0, 50, 100].forEach((dx) => ln(g, `M${-hw + 42 + dx} ${sy - 5} L${-hw + 42 + dx} ${sy + 5}`, 1.5, MUTED));
    tx(g, "M 1:1000", -hw + 186, sy + 4, 12.5, { fill: MUTED, mono: true, weight: 400 });
    tx(g, "FLURPLAN · AKTE", hw - 44, sy + 4, 12.5, { anchor: "end", fill: MUTED, mono: true, weight: 400 });

    return { photo: [0, -210], ruban: [0, 40], w: W, h: H };
  };
  D.planIntro.essais = [{ nord: 0 }, { nord: 6 }, { nord: -6 }];

  /* ═════════════════════════ 14 · MÉDAILLON PORTRAIT FALLBACK (r 180, sous assets/portrait.png) ═════════════════════════ */
  D.portraitFallback = (g, o = {}) => {
    o = Object.assign({ r: 180, seed: 1401 }, o);
    const R = o.r, k = R / 180;
    const scG = k === 1 ? g : el("g", { transform: `scale(${f(k)})` }, g);
    const C = U.ctx(scG, o.seed, false, 1);

    // fond médaillon papier chaud doux + fin rayonnement discret
    el("circle", { cx: 0, cy: 0, r: 180, fill: "#F2F1E8" }, scG);
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      ln(scG, `M${f(Math.cos(a) * 145)} ${f(Math.sin(a) * 145)} L${f(Math.cos(a) * 172)} ${f(Math.sin(a) * 172)}`, 1.4, "#DFDED4");
    }

    // épaules et buste en blouse blanche ouverte, épousant exactement l'arc du médaillon (r 178)
    const shouldersD = "M-128 124 C-122 94 -82 76 -36 68 L36 68 C82 76 122 94 128 124 A178 178 0 0 1 -128 124 Z";
    U.shape(C, "coat", shouldersD, MAT.white, { sw: 3.2, r: 0.7 });
    // col intérieur gris (scrubs / t-shirt sous la blouse)
    U.shape(C, "inner", "M-34 68 L0 122 L34 68 L28 174 A178 178 0 0 1 -28 174 Z", MAT.grey, { sw: 2.3, r: 0.6 });
    // revers de la blouse blanche
    U.shape(C, "lapL", "M-36 68 L-56 96 L-34 112 L-44 132 L-24 175 L-14 177 L-30 76 Z", MAT.white, { sw: 2.4, r: 0.55 });
    U.shape(C, "lapR", "M36 68 L56 96 L34 112 L44 132 L24 175 L14 177 L30 76 Z", MAT.white, { sw: 2.4, r: 0.55 });

    // stéthoscope autour du cou
    ln(scG, "M-32 68 C-56 94 -62 128 -58 156", 5.2, DARK);
    ln(scG, "M32 68 C58 92 64 122 56 146", 5.2, DARK);
    el("circle", { cx: -58, cy: 138, r: 13.5, fill: "#CFCFCA", stroke: INK, "stroke-width": 2.5 }, scG);
    el("circle", { cx: -58, cy: 138, r: 6, fill: "#FFFFFF", stroke: INK, "stroke-width": 1.5 }, scG);

    // petite pastille jaune « Y » sur le revers droit (JAMAIS « Dr. » !)
    el("circle", { cx: 64, cy: 124, r: 20, fill: SH, transform: "translate(3 4)" }, scG);
    U.shape(C, "badgeY", circ(64, 124, 19.5), MAT.yellow, { sw: 2.4, r: 0.6 });
    tx(scG, "Y", 64, 132.5, 24, { fill: INK });

    // cou
    U.shape(C, "neck", "M-24 24 L-26 76 Q0 92 26 76 L24 24 Z", MAT.white, { sw: 2.8, r: 0.6 });
    // légère ombre sous le menton
    el("path", { d: "M-22 40 Q0 54 22 40 L22 50 Q0 62 -22 50 Z", fill: "#E1E1DA" }, scG);

    // oreilles
    U.shape(C, "earL", circ(-56, -24, 13), MAT.white, { sw: 2.4, r: 0.6 });
    U.shape(C, "earR", circ(56, -24, 13), MAT.white, { sw: 2.4, r: 0.6 });

    // visage chaleureux au trait (proportions harmonieuses Persona)
    const headD = "M0 -106 C38 -106 58 -76 58 -32 C58 14 38 46 0 48 C-38 46 -58 14 -58 -32 C-58 -76 -38 -106 0 -106 Z";
    U.shape(C, "head", headD, MAT.white, { sw: 3.2, r: 0.7 });

    // cheveux courts foncés soignés
    const hairD = "M-60 -26 C-64 -68 -48 -104 -14 -114 C16 -122 52 -106 62 -72 C66 -54 62 -34 58 -24 C54 -48 42 -66 18 -72 C-4 -78 -18 -66 -38 -64 C-52 -62 -56 -42 -60 -26 Z";
    U.shape(C, "hair", hairD, MAT.dark, { sw: 2.8, r: 0.75 });
    ln(scG, "M-22 -96 Q4 -108 32 -92", 2, "#77776F");
    ln(scG, "M-38 -78 Q-12 -88 18 -80", 1.8, "#77776F");

    // sourcils & yeux expressifs avec reflet
    ln(scG, "M-36 -48 Q-23 -55 -10 -48", 3.4, INK);
    ln(scG, "M10 -48 Q23 -55 36 -48", 3.4, INK);
    [-23, 23].forEach((ex) => {
      el("ellipse", { cx: ex, cy: -32, rx: 7.5, ry: 8.5, fill: INK }, scG);
      el("circle", { cx: ex + 2.6, cy: -35, r: 2.6, fill: "#FFFFFF" }, scG);
      el("circle", { cx: ex - 2, cy: -29, r: 1.2, fill: "#FFFFFF" }, scG);
    });
    // nez sobre + sourire amical
    ln(scG, "M-1 -28 Q5 -12 -2 -4 Q2 0 7 -2", 2.3, DARK);
    ln(scG, "M-18 14 Q0 28 19 13", 3.1, INK);
    // légère barbe courte stylisée au menton
    ln(scG, "M-24 32 Q0 42 24 32", 1.6, "#9A9A94", { "stroke-dasharray": "3 4" });

    return { r: R };
  };
  D.portraitFallback.essais = [{}, { r: 140 }];

  /* ═════════════════════════ 15 · ÉCLATS D'ENCRE AUTOUR D'UN IMPACT (r 80, o.p 0..1) ═════════════════════════ */
  D.eclats = (g, o = {}) => {
    o = Object.assign({ p: 0.45, r: 80, col: INK, seed: 1501 }, o);
    const p = clamp(o.p, 0, 1);
    if (p <= 0.001 || p >= 0.999) return { r: o.r };
    const op = p < 0.16 ? p / 0.16 : clamp((1 - p) / 0.84, 0, 1);
    const R = o.r, gg = el("g", { opacity: f(op) }, g);
    const angles = [-164, -122, -74, -26, 16, 62, 112, 154];

    angles.forEach((deg, i) => {
      const a = (deg * Math.PI) / 180;
      const jitter = 0.88 + 0.24 * hs(o.seed + i * 19);
      const len = (i % 2 === 0 ? 18 : 13) * (1 - 0.35 * p);
      const r0 = R * (0.22 + 0.58 * p) * jitter;
      const r1 = r0 + len;
      ln(gg, `M${f(Math.cos(a) * r0)} ${f(Math.sin(a) * r0)} L${f(Math.cos(a) * r1)} ${f(Math.sin(a) * r1)}`, i % 2 === 0 ? 3.4 : 2.7, o.col);
      if (i % 2 === 0) {
        const rd = r1 + 6 + 8 * p;
        el("circle", { cx: f(Math.cos(a + 0.09) * rd), cy: f(Math.sin(a + 0.09) * rd), r: f(2.4 * (1 - 0.4 * p)), fill: o.col }, gg);
      }
    });
    return { r: R };
  };
  D.eclats.essais = [{ p: 0.2 }, { p: 0.5 }, { p: 0.82 }];

  // Compatibilité non-énumérable pour le gabarit scenes-1.js avant Wave 3 (invisible dans Object.keys / essai_decor.mjs)
  Object.defineProperty(D, "exemple", { value: () => ({}), enumerable: false, configurable: true });

  // Si decor-2.js / decor-3.js ont été chargés avant decor.js (tri alphabétique d'essai_decor.mjs) et attendent D.outils / D.CADASTRE
  const later = D._later || [];
  delete D._later;
  later.forEach((fn) => fn());
})();
