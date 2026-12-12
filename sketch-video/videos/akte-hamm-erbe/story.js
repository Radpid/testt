/* AKTE 10 — « الأرض للطبيب » (v5 · 100 % vectoriel rough.js/SVG + photo originale intacte · 20 beats)
 * Socle de la série, distribution CAST / X.P (blush: false forcé partout), HUD épuré (X.tag / X.H),
 * aides partagées (X.aides dont portraitMedallion) et affiche-résumé finale 5×4 (Scène 21).
 * Référence : plan-v5-refonte.md — il fait foi.
 * Décors : decor.js, decor-5.js, decor-6.js (window.EpDecor) ; anim : anim-extra.js (window.AK10Anim) ;
 * scènes : scenes-1.js … scenes-4.js (window.EP_PARTS).
 * Zones Instagram : contenu clé X ∈ [110, 900], Y ∈ [285, 1310] ; colonne boutons droite (X > 915) et sous-titres (Y ≥ 1340) libres.
 * Palette stricte : encre #1C1A1C, papier #F7F7F1, jaune #F8CE4E, vert sauge #4A7C59 ≤ 5 % parcelle/ferme uniquement ; ZÉRO ROUGE / ROSE.
 */
(function () {
  "use strict";
  const AKTE_NO = "10", AKTE_NEXT = "11", TITRE = "الأرض للطبيب";
  const QUESTION = "واش عندو الحق يورث من المريض ديالو؟ خلي ليا الرأي ديالك فشي تعليق";
  const QUESTION_LIGNES = ["واش عندو الحق يورث من المريض ديالو؟", "خلي ليا الرأي ديالك فشي تعليق"];
  const SC = SketchCast, K = Cast, W = 1080, U = SC.util, MAT = SC.MAT, INK = SC.INK;
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, a, p) => {
    const n = document.createElementNS(NS, tag);
    for (const k in a || {}) if (a[k] != null) n.setAttribute(k, a[k]);
    if (p) p.appendChild(n);
    return n;
  };
  const isLatin = (s) => /[A-Za-z0-9]/.test(s) && !/[\u0600-\u06FF]/.test(s);
  const BEAT_IDS = window.BEATS.map((b) => b[0]);
  const LAST = BEAT_IDS[BEAT_IDS.length - 1];
  const HAS_INTRO = BEAT_IDS.includes("i1") && BEAT_IDS.includes("i3");
  const AFTER_INTRO = HAS_INTRO ? (BEAT_IDS[BEAT_IDS.indexOf("i3") + 1] || BEAT_IDS[0]) : BEAT_IDS[0];

  window.SV_BUILD = (sv) => {
    const st = Stage.create(sv, { view: { s: 1.06, oy: -20, breathe: 0.04 } });
    const T = (x) => st.T(x), E = Stage.E, prog = Stage.prog, lerp = Stage.lerp, clamp = Stage.clamp;

    /* ───────── SOCLE : kit (rubans, pastilles allemand + arabe détaché, cartes, titres, marcheur) ───────── */
    function kit(c) {
      const k = {
        bg() { SketchUI.dots(c); },
        ground(x, y, w) { return c.sk((g, p) => SC.ground(g, p), () => ({ w, seed: Math.round(x) }), x, y, 1); },
        person(x, y, s, fn, parent) { return c.sk((g, p) => SC.person(g, p), fn, x, y, s, 0, parent); },
        baby(x, y, s, fn, parent) { return c.sk((g, p) => SC.baby(g, p), fn, x, y, s, 0, parent); },
        prop(kind, x, y, s, fn, rot = 0, parent) { return c.sk((g, p) => SC[kind](g, p), fn, x, y, s, rot, parent); },
        cast(kind, o, parent) { const g = el("g"); K[kind](g, o); return c.node(g, parent); },
        // ruban titre (blanc + surligneur jaune) ou jaune
        ribbon(text, x, y, o = {}) {
          const size = o.size || 76, lat = isLatin(text);
          const w = o.w || Math.max(260, text.length * size * (lat ? 0.5 : 0.42) + 150);
          return c.sk((g, p) => SC.ribbon(g, p), () => ({
            text, w, h: size * 1.45, size, style: o.style || "white", rot: o.rot != null ? o.rot : -2,
            font: lat ? "Kalam, sans-serif" : "Lalezar, Kalam, sans-serif", rtl: !lat, seed: o.seed || 61,
          }), x, y, 1, 0, o.parent);
        },
        // bandeau surligneur jaune derrière un texte
        marker(x, y, w, h, rot = -1.5) { const g = el("g", { transform: `translate(${x} ${y})` }); SC.marker(g, { w, h, rot }); return c.node(g); },
        // pastille grise hachurée + traduction arabe détachée dessous (bande papier opaque dans c.hud)
        chip(de, ar, x, y, size = 44, o = {}) {
          const g = el("g", { transform: `translate(${x} ${y})` });
          const w = o.w || Math.max(120, de.length * size * 0.52 + 60), h = size * 1.5;
          const C = SC.util.ctx(g, o.seed || Math.round(x + y), false, 1);
          el("path", { d: SC.util.rrect(-w / 2, -h / 2, w, h, 14), fill: "#CDCDC6", transform: "translate(6 7)" }, g);
          SC.util.shape(C, "chip", SC.util.rrect(-w / 2, -h / 2, w, h, 14), o.yellow ? SC.MAT.yellow : SC.MAT.grey, { sw: 2.8 });
          const arab = /[\u0600-\u06FF]/.test(de);
          SC.util.text(g, de, 0, size * 0.36, size, arab ? { rtl: true, font: "'Plex Arabic', Kalam, sans-serif", weight: 700 } : {});
          let tx = null, band = null;
          if (ar) {
            const gs = Math.max(26, Math.round(size * 0.82));
            tx = SC.util.text(g, ar, 0, h / 2 + 7 + 13 + gs * 0.95, gs, { font: "'Plex Arabic', sans-serif", weight: 700, fill: "#2E2C28", rtl: true });
            tx.setAttribute("stroke", "#F7F7F1"); tx.setAttribute("stroke-width", "7"); tx.setAttribute("stroke-linejoin", "round"); tx.setAttribute("paint-order", "stroke");
            if (o.parent && o.parent === c.hud && o.band !== false) { band = el("rect", { fill: "#F7F7F1", opacity: 0.92, rx: 8, width: 0, height: 0 }); g.insertBefore(band, tx); }
          }
          const n = c.node(g, o.parent);
          if (band) {
            let done = false;
            n.add(() => {
              if (done || (document.fonts && document.fonts.status !== "loaded")) return;
              let b = null; try { b = tx.getBBox(); } catch (e) { return; }
              if (!b || b.width < 2) return;
              band.setAttribute("x", (b.x - 10).toFixed(1)); band.setAttribute("y", (b.y - 1).toFixed(1));
              band.setAttribute("width", (b.width + 20).toFixed(1)); band.setAttribute("height", (b.height + 4).toFixed(1));
              done = true;
            });
          }
          return n;
        },
        // carte (rectangle à main levée + ombre)
        card(x, y, w, h, o = {}) {
          const g = el("g"); const C = SC.util.ctx(g, o.seed || Math.round(x * 3 + y), false, 1);
          el("path", { d: SC.util.rrect(x, y, w, h, 18), fill: "#D2D2CB", transform: "translate(7 9)" }, g);
          SC.util.shape(C, "card", SC.util.rrect(x, y, w, h, 18), o.yellow ? SC.MAT.yellow : SC.MAT.white, { sw: 3 });
          return c.node(g, o.parent);
        },
        title(text, x, y, size = 96, o = {}) {
          const lat = isLatin(text);
          return c.text(text, x, y, size, lat ? "de" : "ttl", o.anchor || "middle", o.parent);
        },
        ar(text, x, y, size = 34, cls = "ar strong", parent) {
          return c.text(text, x, y, Math.max(40, Math.round(size * 1.3)), cls === "ar" ? "ar strong" : cls, "middle", parent);
        },
        // personnage qui marche de x0 à x1 (cycle de marche), puis pose finale
        walker(o) {
          const a = T(o.at), d = o.dur || 1.6;
          const n = k.person(0, 0, o.s, (t) => {
            const p = prog(t, a, d), moving = p > 0 && p < 1;
            const base = Object.assign({ outfit: o.outfit, seed: o.seed || 3, facing: o.x1 >= o.x0 ? 1 : -1, expr: o.expr || "neutral" }, o.extra || {});
            if (moving) return Object.assign(base, SC.Pose[o.run ? "run" : "walk"](((t - a) * (o.run ? 1.8 : 1.25)) % 1));
            const after = o.after ? o.after(t) : null;
            return Object.assign(base, p >= 1 ? (after || SC.Pose.stand) : (o.before || SC.Pose.stand), p >= 1 && o.endFacing ? { facing: o.endFacing } : {});
          }, o.parent);
          n.add((t, s) => { const p = clamp((t - a) / d, 0, 1); s.x += lerp(o.x0, o.x1, p); s.y += o.y; });
          return n;
        },
        // bulle de dialogue / pensée (style trait)
        bubble(o) { const g = el("g"); K.bubble(g, o); return c.node(g); },
      };
      return k;
    }

    /* ───────── SOCLE : carte de l'Allemagne (Berlin en repère) + contour NRW + épingle jaune ───────── */
    const DE = [[8.6, 54.9], [9.4, 54.8], [10.0, 54.5], [10.9, 54.05], [11.6, 54.15], [12.3, 54.3], [13.0, 54.45], [13.6, 54.6], [14.2, 53.9],
      [14.4, 53.3], [14.6, 52.6], [14.7, 51.8], [15.0, 51.1], [14.3, 50.9], [13.5, 50.6], [12.6, 50.4], [12.1, 50.3], [12.5, 49.8], [13.0, 49.3],
      [13.8, 48.8], [13.4, 48.3], [13.0, 47.6], [12.2, 47.6], [11.3, 47.4], [10.5, 47.5], [9.7, 47.6], [8.6, 47.6], [7.6, 47.6], [7.6, 48.1],
      [8.2, 48.97], [7.0, 49.1], [6.4, 49.5], [6.1, 50.1], [6.0, 50.8], [6.1, 51.2], [5.9, 51.8], [6.8, 52.1], [7.0, 52.6], [7.2, 53.2],
      [7.0, 53.6], [8.0, 53.7], [8.5, 53.5], [8.9, 53.9], [8.8, 54.3]];
    const NRW = [[5.95, 51.8], [6.75, 52.15], [7.7, 52.45], [8.9, 52.45], [9.42, 51.85], [9.1, 51.45], [8.4, 50.9], [7.6, 50.7], [6.5, 50.4], [6.05, 50.8], [6.15, 51.25]];

    const geoAt = (MX, MY, KM) => (lon, lat) => [MX + (lon - 10.5) * 0.626 * KM, MY - (lat - 51.2) * KM];
    const drawDE = (c, MX, MY, KM, fade, o) => {
      o = o || {};
      const geo = geoAt(MX, MY, KM), map = el("g"), C = U.ctx(map, 4242, false, 1);
      el("path", { d: "M" + DE.map((p) => geo(...p).map((v) => (v + 6).toFixed(1)).join(" ")).join(" L") + " Z", fill: "#D2D2CB" }, map);
      U.shape(C, "de", "M" + DE.map((p) => geo(...p).map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z", MAT.grey, { sw: KM < 40 ? 2.6 : 3.1 });
      if (o.nrw) {
        U.shape(C, "nrw", "M" + NRW.map((p) => geo(...p).map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z", MAT.mid, { sw: 1.8, r: 0.55 });
      }
      const [lx, ly] = geo(13.4, 52.52);
      const tiny = KM < 32;
      el("circle", { cx: lx.toFixed(1), cy: ly.toFixed(1), r: tiny ? 3.8 : (KM < 40 ? 5 : 6.5), fill: INK }, map);
      U.text(map, "Berlin", tiny ? lx + 1 : lx, tiny ? ly + 13 : ly - (KM < 40 ? 11 : 15), tiny ? 10.5 : (KM < 40 ? 17 : 21), { fill: "#55524B" });
      const n = c.node(map, o.parent);
      if (fade != null) n.fade(fade, 0.3);
      return geo;
    };
    const pinAt = (c, x, y, at, s = 1, parent) => {
      const pin = el("g", { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})${s !== 1 ? ` scale(${s})` : ""}` });
      const P = U.ctx(pin, 77, false, 1);
      el("ellipse", { cx: 0, cy: 2, rx: 14, ry: 5, fill: "rgba(28,26,28,.25)" }, pin);
      U.shape(P, "pin", "M0 0 C-6 -14 -24 -30 -24 -48 A24 24 0 1 1 24 -48 C24 -30 6 -14 0 0 Z", MAT.yellow, { sw: 3 });
      el("circle", { cx: 0, cy: -48, r: 9, fill: "#FFFFFF", stroke: INK, "stroke-width": 3 }, pin);
      return c.node(pin, parent).slide(at, 0, -140 * s, 0.38, "back").wobble(st.T(at) + 0.38, 0.45, 6);
    };

    /* ───────── SOCLE : aides Persona (blush: false forcé partout = 0 rose) + motion design ───────── */
    const PE = Object.assign({}, Persona, {
      person(g, p) { return Persona.person(g, Object.assign({}, p, { blush: false })); },
      head(g, p) { return Persona.head(g, Object.assign({}, p, { blush: false })); },
      couple(g, o) {
        const c = Object.assign({}, o);
        if (c.A) c.A = Object.assign({}, c.A, { blush: false });
        if (c.B) c.B = Object.assign({}, c.B, { blush: false });
        return Persona.couple(g, c);
      },
    });
    const PP = Persona.Pose, M = Motion;
    const D = window.EpDecor = window.EpDecor || {};
    const blinkAt = (t, k) => { const q = (t + (k || 0) * 0.77) % 3.4; return q < 0.07 ? q / 0.07 : q < 0.14 ? (0.14 - q) / 0.07 : 0; };
    const talkAt = (t, a, b) => (t >= a && t < b ? (Math.floor(t / 0.11) % 3 === 0 ? 0.15 : 0.75) : 0);
    const rnd = (v, k = 20) => Math.round(v * k) / k;
    let c_ = null;
    const noBlush = (fn) => (t) => Object.assign({}, typeof fn === "function" ? fn(t) : fn, { blush: false });
    const pp = (x, y, s, fn, parent) => c_.sk((g, p) => PE.person(g, p), noBlush(fn), x, y, s, 0, parent);
    const pe = pp;
    const ph = (x, y, s, fn, rot, parent) => c_.sk((g, p) => PE.head(g, p), noBlush(fn), x, y, s, rot || 0, parent);
    const breathe = (k) => (t, s) => { s.y += Math.sin(t * 2.6 + (k || 0)) * 2; };
    const rl = (o, sc, pt) => [rnd((pt[0] - o[0]) / sc, 2), rnd((pt[1] - o[1]) / sc, 2)];
    const walkTo = (base, t, a, d, facing) => Object.assign({}, base,
      prog(t, a, d) > 0 && prog(t, a, d) < 1 ? PP.walk(rnd((((t - a) * 1.7) % 1 + 1) % 1, 16)) : PP.stand,
      prog(t, a, d) > 0 && prog(t, a, d) < 1 ? { view: "side", facing } : {},
      { blush: false });

    /* ───────── DISTRIBUTION AKTE 10 v5 (plan-v5-refonte.md § 1.4) — CAST / X.P ─────────
     * Histoire unique (Hausarzt & 2,3 ha) ; zéro collision AKTE 02–09 ; aucun badge « Dr » ; blush: false partout.
     * RÈGLE VÉRITÉ : BEK est TOUJOURS en tenue civile (casual) — JAMAIS scrubs ni blouse !
     * PF1 & AZU en scrubs UNIQUEMENT en b21. */
    const CAST = {
      MED:  { look: "man",      hair: "shortcurly", hairTone: "grey",  beard: "short",     glasses: true,  outfit: "coat",    blush: false, seed: 1001 },
      PAT1: { look: "oldman",   hair: "crown",      hairTone: "blond", beard: "none",      glasses: false, outfit: "sweater", blush: false, seed: 1002 },
      BEK:  { look: "oldwoman", hair: "longwave",   hairTone: "brown", beard: "none",      glasses: true,  outfit: "casual",  blush: false, seed: 1003 },
      FIL:  { look: "woman",    hair: "shortcurly", hairTone: "blond", beard: "none",      glasses: false, outfit: "sweater", blush: false, seed: 1004 },
      INS:  { look: "man",      hair: "bald",       hairTone: "blond", beard: "none",      glasses: true,  outfit: "suit",    blush: false, seed: 1005 },
      NOT:  { look: "oldman",   hair: "short",      hairTone: "brown", beard: "moustache", glasses: true,  outfit: "suit",    blush: false, seed: 1006 },
      JBGH: { look: "woman",    hair: "short",      hairTone: "blond", beard: "none",      glasses: true,  outfit: "robe",    blush: false, seed: 1007 },
      JOLG: { look: "oldwoman", hair: "bun",        hairTone: "brown", beard: "none",      glasses: false, outfit: "robe",    blush: false, seed: 1008 },
      JLGB: { look: "man",      hair: "crown",      hairTone: "grey",  beard: "short",     glasses: false, outfit: "robe",    blush: false, seed: 1012 },
      MEDG: { look: "woman",    hair: "short",      hairTone: "grey",  beard: "none",      glasses: false, outfit: "coat",    blush: false, seed: 1014 },
      // UNIQUEMENT pour la question d'opinion finale b21 (« طبيب، l'infirmier، ولا l'aide-soignant… »)
      PF1:  { look: "woman",    hair: "longwave",   hairTone: "dark",  beard: "none",      glasses: false, outfit: "scrubs",  blush: false, seed: 1009 },
      AZU:  { look: "man",      hair: "short",      hairTone: "dark",  beard: "none",      glasses: false, outfit: "scrubs",  blush: false, seed: 1015 },
    };

    /* ───────── CONSTANTES DE STYLE & CAMÉRA DE BASE (plan-v5-refonte.md § 1.4) ───────── */
    const BASE = { s: 1.0, cx: 540, cy: 910 };
    const SUM_AT = LAST + "@end+0.22";
    const INK_ = "#1C1A1C", YEL_ = "#F8CE4E", PAPER_ = "#F7F7F1";
    const CADASTRE_ = D.CADASTRE || { base: "#EBF2EC", hatch: "#4A7C59", gap: 6.5, fw: 1.35 };
    const ONGLET_TITRES = {
      hook:    "الأرض للطبيب",
      faits:   "الوقائع",
      justice: "القضاء",
      regel:   "القاعدة · § 32 BO-Ä",
    };

    /* ───────── HUD ÉPURÉ AKTE 10 v3 (storyboard.md § 1.3 — règle 10.12.2026) — X.hud ─────────
     * 1 seul repère court actif à la fois par scène, centré (540, 390), visible ≥ 1,05 s.
     * H.onglet / H.mention restent strictement opt-in (n'affichent rien automatiquement). */
    const hud = {
      onglet(c, mode, sub, o) {
        if (!mode && !(o && o.titre)) return c.group(c.hud);
        o = o || {};
        const key = String(mode || "hook");
        const titre = o.titre || ONGLET_TITRES[key] || key;
        const m = o.m || M.of(c);
        const n = c.sk((g, p) => window.EpDecor.ongletDossier(g, p), () => ({
          mode: key, titre, sub: sub != null ? sub : "", yellow: key === "regel" || !!o.yellow, seed: o.seed || 301,
        }), o.x != null ? o.x : 104, o.y != null ? o.y : 276, 1, 0, c.hud);
        if (o.at != null) m.build(n, o.at, "drop", { dist: 38, dur: 0.32 });
        return n;
      },
      pastille(c, de, ar, at, until, o) {
        o = o || {};
        const s = String(de || "");
        const sz = o.size || (s.length > 58 ? 22 : s.length > 45 ? 24 : 34);
        const x = o.x != null ? o.x : 540, y = o.y != null ? o.y : 390;
        const n = kit(c).chip(s, ar, x, y, sz, {
          parent: c.hud, yellow: !!o.yellow, w: o.w, band: o.band, seed: o.seed,
        });
        if (o.instant) {
          if (at != null && at !== 0) n.show(at);
        } else {
          n.pop(at != null ? at : 0, o.dur || 0.28);
        }
        if (until != null) n.hide(until, o.hideDur || 0.14);
        return n;
      },
      mention(c, de, ar, o) {
        if (!de && !ar) return c.group(c.hud);
        o = o || {};
        const n = c.sk((g, p) => window.EpDecor.mentionSource(g, p), () => ({
          de: de || "", ar: ar || "", w: o.w || null, seed: o.seed || 401,
        }), o.x != null ? o.x : 104, o.y != null ? o.y : 1378, 1, 0, c.hud);
        if (o.at != null) n.fade(o.at, o.dur || 0.25);
        if (o.until != null) n.hide(o.until, 0.15);
        return n;
      },
    };

    /* ───────── AIDES PARTAGÉES AKTE 10 (storyboard.md § 2.4) — X.aides ───────── */
    let uid = 0;
    const halo = (n, w) => {
      const t = n.textEl || n;
      t.setAttribute("stroke", PAPER_); t.setAttribute("stroke-width", w || 7);
      t.setAttribute("stroke-linejoin", "round"); t.setAttribute("paint-order", "stroke");
      return n;
    };
    const resolveT = (a) => (typeof a === "number" ? a : T(a));

    function pliDossier(c, at, dir = 1) {
      const t0 = resolveT(at), dur = 0.36, d = dir >= 0 ? 1 : -1;
      const n = c.sk((g, p) => window.EpDecor.pliDossier(g, p), () => ({ dir: d }), 0, 960, 1, 0, c.hud);
      n.on((t, s) => {
        const p = prog(t, t0, dur);
        if (p <= 0 || p >= 1) { s.o = 0; return; }
        const q = E.inOut(p);
        // suit le bord oblique du swipe / swipeR dans le calque révélé
        s.x += d > 0 ? lerp(-420, 1340, q) : lerp(1500, -260, q);
      });
      return n;
    }

    function frappeTampon(c, m, node, at, x, y, amp = 10) {
      node.slam(at, 0.28, amp);
      const t0 = resolveT(at) + 0.24, dur = 0.24;
      const parent = node && node.g && node.g.parentNode ? node.g.parentNode : c.cam;
      const ecl = c.sk((g, p) => window.EpDecor.eclats(g, p), (t) => ({
        p: rnd(prog(t, t0, dur), 20), r: 82,
      }), x, y, 1, 0, parent);
      ecl.on((t, s) => { if (t < t0 || t >= t0 + dur) s.o = 0; });
      return { node, eclats: ecl };
    }

    function marchePieds(base, t, x0, x1, a, d, facing, afterPose) {
      const t0 = resolveT(a), dur = d || 1;
      const p = prog(t, t0, dur), moving = p > 0 && p < 1;
      const walkDir = facing != null ? facing : (x1 >= x0 ? 1 : -1);
      if (moving) {
        const ph = rnd((((t - t0) * 1.15) % 1 + 1) % 1, 16);
        return Object.assign({}, base, PP.walk(ph), { view: "side", facing: walkDir, talk: 0 });
      }
      if (p <= 0) {
        return Object.assign({}, base, PP.stand, { facing: walkDir, talk: 0 });
      }
      const fin = typeof afterPose === "function" ? afterPose(t) : (afterPose || PP.stand);
      return Object.assign({}, base, { facing: walkDir, talk: 0 }, fin);
    }
    marchePieds.x = (x0, x1, a, d, t) => lerp(x0, x1, prog(t, resolveT(a), d || 1));

    function medaillon(c, who, x, y, r = 58, fn, parent) {
      const clipId = "medClip_" + (++uid);
      const cp = el("clipPath", { id: clipId }, c.stage.defs);
      el("circle", { cx: 0, cy: 0, r: Math.max(8, r - 2) }, cp);

      const wrap = el("g", { transform: `translate(${x} ${y})` });
      const rootNode = c.node(wrap, parent);
      const getP = (t) => (typeof fn === "function" ? (fn(t) || {}) : (fn || {}));
      const hasMed = () => typeof window.EpDecor.medaillonCast === "function";

      // 1. Fond du médaillon + ombre + halo jaune optionnel
      c.sk((g, p) => {
        if (hasMed()) return window.EpDecor.medaillonCast(g, p);
        el("circle", { cx: 5, cy: 6, r: r + (p.jaune ? 7 : 2), fill: "#D2D2CB" }, g);
        if (p.jaune) el("circle", { cx: 0, cy: 0, r: r + 7, fill: YEL_, stroke: INK_, "stroke-width": 2.2 }, g);
        el("circle", { cx: 0, cy: 0, r, fill: "#FFFFFF" }, g);
      }, (t) => { const p = getP(t); return { r, jaune: !!p.jaune, label: p.label || "", part: "back", seed: (who && who.seed) || 3131 }; }, 0, 0, 1, 0, wrap);

      // 2. Tête Persona.head découpée dans le médaillon (talk: 0, blush: false, clignement vivant)
      const clipG = el("g", { "clip-path": `url(#${clipId})` }, wrap);
      const headScale = +(r / 76).toFixed(3);
      c.sk((g, p) => PE.head(g, p), (t) => {
        const extra = getP(t);
        return Object.assign({}, who, {
          view: "front", neck: true, talk: 0,
          blink: rnd(blinkAt(t, ((who && who.seed) || 1) % 13), 10),
        }, extra, { blush: false });
      }, 0, Math.round(r * 0.08), headScale, 0, clipG);

      // 3. Anneau d'encre au-dessus + étiquette éventuelle dessous
      c.sk((g, p) => {
        if (hasMed()) return window.EpDecor.medaillonCast(g, p);
        el("circle", { cx: 0, cy: 0, r, fill: "none", stroke: INK_, "stroke-width": 3.2 }, g);
      }, (t) => { const p = getP(t); return { r, jaune: !!p.jaune, label: p.label || "", part: "ring", seed: (who && who.seed) || 3131 }; }, 0, 0, 1, 0, wrap);

      return rootNode;
    }

    function photoIntro(c, x, y, r = 180, parent) {
      return portraitMedallion(c, x, y, r, { badge: false, igBadge: true, online: false, parent, seed: 88 });
    }

    // Onglet discret d'acte notarié en haut-gauche (c.hud, 165, 305) avec 2 feuillets qui voltigent sur 0,45 s
    function folioFlip(c, at, anFrom, anTo, o) {
      o = o || {};
      const t0 = resolveT(at), dur = o.dur || 0.45;
      const x = o.x != null ? o.x : 165, y = o.y != null ? o.y : 305;
      const w = o.w || 134, h = o.h || 42, hw = w / 2, hh = h / 2;
      const n = c.sk((g, p) => {
        const fp = p.fp;
        // 2 petits feuillets blancs au trait qui s'envolent
        if (fp > 0.02 && fp < 0.98) {
          [-1, 1].forEach((s, i) => {
            const lp = clamp((fp - i * 0.1) / 0.9, 0, 1);
            const fx = s * (16 + 44 * E.out(lp)) + i * 18;
            const fy = -12 - 28 * Math.sin(lp * Math.PI) + lp * 22;
            const rot = s * (18 + 52 * lp);
            const fg = el("g", { transform: `translate(${fx.toFixed(1)} ${fy.toFixed(1)}) rotate(${rot.toFixed(1)})`, opacity: (1 - lp).toFixed(2) }, g);
            el("rect", { x: -11, y: -14, width: 22, height: 28, rx: 2, fill: "#FFFFFF", stroke: INK_, "stroke-width": 1.6 }, fg);
            el("line", { x1: -6, y1: -5, x2: 6, y2: -5, stroke: "#B5B2B5", "stroke-width": 1.3 }, fg);
            el("line", { x1: -6, y1: 2, x2: 4, y2: 2, stroke: "#B5B2B5", "stroke-width": 1.3 }, fg);
          });
        }
        const sy = fp > 0 && fp < 1 ? Math.max(0.14, Math.abs(Math.cos(fp * Math.PI))) : 1;
        const tab = el("g", { transform: `scale(1 ${sy.toFixed(3)})` }, g);
        el("path", { d: U.rrect(-hw, -hh, w, h, 8), fill: "#D2D2CB", transform: "translate(3 4)" }, tab);
        el("path", { d: U.rrect(-hw, -hh, w, h, 8), fill: fp >= 0.5 ? YEL_ : "#F7F7F1", stroke: INK_, "stroke-width": 2.4 }, tab);
        U.text(tab, fp < 0.5 ? String(anFrom || "") : String(anTo || ""), 0, 8, 21, { font: "'AKTE Mono', Kalam, monospace", fill: INK_ });
      }, (t) => ({ fp: rnd(prog(t, t0, dur), 20) }), x, y, 1, 0, c.hud);
      n.on((t, s) => {
        s.o *= t >= t0 ? clamp((t - t0) * 10, 0, 1) : 0;
        if (o.until != null) s.o *= 1 - prog(t, resolveT(o.until), 0.16);
      });
      return n;
    }

    const nextBeatTime = (c) => {
      const id = c && c.def && c.def.from;
      const idx = typeof id === "string" ? BEAT_IDS.indexOf(id) : -1;
      if (idx >= 0 && idx < BEAT_IDS.length - 1) return T(BEAT_IDS[idx + 1]);
      if (idx === BEAT_IDS.length - 1) return T(SUM_AT);
      return null;
    };

    // Repère écran unique centré (540, 390) — c.hud (option strikeAt, countFrom/countTo/countAt/countFmt/countTarget, dashed)
    function hudTag(c, main, sub, at, hideAt, o) {
      if (at && typeof at === "object") return tag(c, main, sub, at);
      o = o || {};
      const x = o.x != null ? o.x : 540, y = o.y != null ? o.y : 390;
      const str = String(main || "");
      const lat = isLatin(str);
      const size = o.size || (str.length > 16 ? 34 : str.length > 10 ? 40 : 48);
      const w = o.w || Math.max(152, str.length * size * (lat ? 0.56 : 0.48) + 68);
      const h = Math.round(size * 1.44);
      const a0 = at != null ? resolveT(at) : 0;

      const g = el("g", { transform: `translate(${x} ${y})` });
      const C = U.ctx(g, o.seed || Math.round(x + y + str.length * 13), false, 1);
      const d = U.rrect(-w / 2, -h / 2, w, h, 14);
      el("path", { d, fill: "#D2D2CB", transform: "translate(5 7)" }, g);
      if (o.dashed) {
        el("path", { d, fill: o.yellow ? YEL_ : "#F1F0EA", stroke: INK_, "stroke-width": 3.0, "stroke-dasharray": "11 7" }, g);
      } else if (o.white) {
        U.shape(C, "ht", d, MAT.white, { sw: 3.1, r: 0.65 });
      } else {
        U.shape(C, "ht", d, o.yellow ? MAT.yellow : MAT.grey, { sw: 3.0, r: 0.7 });
      }
      const arab = /[\u0600-\u06FF]/.test(str);
      const mainTx = U.text(g, str, 0, Math.round(size * 0.35), size, arab
        ? { rtl: true, font: "Lalezar, 'Plex Arabic', sans-serif", weight: 400, fill: INK_ }
        : { font: "Kalam, sans-serif", weight: 700, fill: INK_ });

      let subTx = null, band = null;
      if (sub) {
        const gs = o.subSize || Math.max(26, Math.round(Math.min(34, size * 0.72)));
        const subAr = /[\u0600-\u06FF]/.test(sub);
        subTx = U.text(g, sub, 0, h / 2 + 12 + gs * 0.92, gs, subAr
          ? { font: "'Plex Arabic', sans-serif", weight: 700, fill: "#1C1A1C", rtl: true }
          : { font: "Kalam, sans-serif", weight: 700, fill: "#2E2C28" });
        subTx.setAttribute("stroke", PAPER_);
        subTx.setAttribute("stroke-width", "7");
        subTx.setAttribute("stroke-linejoin", "round");
        subTx.setAttribute("paint-order", "stroke");
        band = el("rect", { fill: PAPER_, opacity: 0.92, rx: 8, width: 0, height: 0 });
        g.insertBefore(band, subTx);
      }

      // Double trait noir ✗ optionnel (zéro rouge)
      let st1 = null, st2 = null, stLen = Math.hypot(w - 28, h - 18);
      if (o.strikeAt != null) {
        st1 = el("line", { x1: -w / 2 + 14, y1: -h / 2 + 9, x2: w / 2 - 14, y2: h / 2 - 9, stroke: INK_, "stroke-width": 7, "stroke-linecap": "round", "stroke-dasharray": stLen.toFixed(1), "stroke-dashoffset": stLen.toFixed(1) }, g);
        st2 = el("line", { x1: w / 2 - 14, y1: -h / 2 + 9, x2: -w / 2 + 14, y2: h / 2 - 9, stroke: INK_, "stroke-width": 7, "stroke-linecap": "round", "stroke-dasharray": stLen.toFixed(1), "stroke-dashoffset": stLen.toFixed(1) }, g);
      }

      const n = c.node(g, c.hud);
      n.textEl = mainTx;
      n.subEl = subTx;
      if (band && subTx) {
        let lastSub = null;
        n.add(() => {
          if (document.fonts && document.fonts.status !== "loaded") return;
          const curSub = subTx.textContent;
          if (curSub === lastSub) return;
          let b = null; try { b = subTx.getBBox(); } catch (e) { return; }
          if (!b || b.width < 2) return;
          band.setAttribute("x", (b.x - 10).toFixed(1));
          band.setAttribute("y", (b.y - 2).toFixed(1));
          band.setAttribute("width", (b.width + 20).toFixed(1));
          band.setAttribute("height", (b.height + 5).toFixed(1));
          lastSub = curSub;
        });
      }
      if (o.countFrom != null && o.countTo != null) {
        const cAt = o.countAt != null ? resolveT(o.countAt) : a0;
        const cDur = o.countDur || 0.65;
        const targetEl = o.countTarget === "sub" && subTx ? subTx : mainTx;
        const fmt = typeof o.countFmt === "function" ? o.countFmt : (v) => (o.prefix || "") + Math.round(v) + (o.suffix || "");
        n.add((t) => {
          const v = lerp(o.countFrom, o.countTo, E.out(prog(t, cAt, cDur)));
          const txt = fmt(v);
          if (targetEl.textContent !== txt) targetEl.textContent = txt;
        });
      }
      if (st1 && st2) {
        const sa = resolveT(o.strikeAt);
        n.add((t) => {
          const p1 = E.out(prog(t, sa, 0.16)), p2 = E.out(prog(t, sa + 0.1, 0.16));
          st1.setAttribute("stroke-dashoffset", (stLen * (1 - p1)).toFixed(1));
          st2.setAttribute("stroke-dashoffset", (stLen * (1 - p2)).toFixed(1));
        });
      }
      if (o.slam) n.slam(a0, o.dur || 0.24, o.shake || 0);
      else if (o.instant) { if (a0 > 0) n.show(a0); }
      else n.pop(a0, o.dur || 0.26);
      if (hideAt != null) n.hide(resolveT(hideAt), o.hideDur != null ? o.hideDur : 0.08);
      return n;
    }

    // Helper v5 : gère automatiquement show(beat + inDur * 0.65) et hide(nextBeat - 0.08, 0.08) -> 0 double HUD en transition
    function tag(c, top, sub, opts) {
      const o = Object.assign({}, opts || {});
      const showAt = o.at != null ? resolveT(o.at) : (c.start + (c.inDur || 0) * 0.65);
      let hideAt = null;
      if (!o.keep) {
        if (o.hideAt != null) hideAt = resolveT(o.hideAt);
        else if (o.until != null) hideAt = resolveT(o.until);
        else if (o.nextBeat != null) hideAt = resolveT(o.nextBeat) - 0.08;
        else {
          const nxt = nextBeatTime(c);
          if (nxt != null) hideAt = nxt - 0.08;
        }
      }
      if (o.hideDur == null) o.hideDur = 0.08;
      return hudTag(c, top, sub, showAt, hideAt, o);
    }

    // 4 bornes cadastrales jaunes tombant en cascade 1-2-3-4 (openDashed = true pour Sc. 19 non définitif)
    function bornes4(c, pts, at, step = 0.09, openDashed = false, o) {
      o = o || {};
      const list = Array.isArray(pts) && pts.length === 4 ? pts : [[360, 760], [680, 760], [700, 910], [340, 910]];
      const t0 = resolveT(at), s = o.scale != null ? o.scale : 0.72;
      const cx = (list[0][0] + list[1][0] + list[2][0] + list[3][0]) / 4;
      const cy = (list[0][1] + list[1][1] + list[2][1] + list[3][1]) / 4;
      const pNode = o.parent && o.parent.g ? o.parent.g : (o.parent || c.cam);
      return c.sk((g, stP) => {
        const spread = openDashed ? stP.sp : 0;
        const cur = list.map(([px, py]) => {
          const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy) || 1;
          return [px + (dx / d) * spread, py + (dy / d) * spread];
        });
        for (let i = 0; i < 4; i++) {
          const a = cur[i], b = cur[(i + 1) % 4];
          const lp = stP.ps[i];
          if (lp <= 0.1) continue;
          if (openDashed) {
            // Segment ouvert au milieu (jamais de boucle fermée définitive en Sc. 19)
            const a1 = [lerp(a[0], b[0], 0.14), lerp(a[1], b[1], 0.14)];
            const a2 = [lerp(a[0], b[0], 0.40), lerp(a[1], b[1], 0.40)];
            const b1 = [lerp(a[0], b[0], 0.60), lerp(a[1], b[1], 0.60)];
            const b2 = [lerp(a[0], b[0], 0.86), lerp(a[1], b[1], 0.86)];
            const dStr = `M${a1[0].toFixed(1)} ${a1[1].toFixed(1)} L${a2[0].toFixed(1)} ${a2[1].toFixed(1)} M${b1[0].toFixed(1)} ${b1[1].toFixed(1)} L${b2[0].toFixed(1)} ${b2[1].toFixed(1)}`;
            el("path", { d: dStr, fill: "none", stroke: INK_, "stroke-width": 2.6, "stroke-dasharray": "9 7", "stroke-dashoffset": stP.off, "stroke-linecap": "round" }, g);
          } else {
            const q = E.out(clamp((lp - 0.35) / 0.65, 0, 1));
            el("line", { x1: a[0].toFixed(1), y1: a[1].toFixed(1), x2: lerp(a[0], b[0], q).toFixed(1), y2: lerp(a[1], b[1], q).toFixed(1), stroke: YEL_, "stroke-width": 5, "stroke-linecap": "round", opacity: 0.78 }, g);
            el("line", { x1: a[0].toFixed(1), y1: a[1].toFixed(1), x2: lerp(a[0], b[0], q).toFixed(1), y2: lerp(a[1], b[1], q).toFixed(1), stroke: INK_, "stroke-width": 2, "stroke-dasharray": "7 5" }, g);
          }
        }
        cur.forEach(([px, py], i) => {
          const bp = stP.ps[i];
          if (bp <= 0.01) return;
          if (window.AK10Anim && typeof window.AK10Anim.drawBoundaryStone === "function") {
            window.AK10Anim.drawBoundaryStone(g, px, py, s, { p: bp, lit: !!o.lit, num: i + 1, seed: 31 + i * 7 });
          } else {
            el("rect", { x: (px - 10 * s).toFixed(1), y: (py - 22 * s).toFixed(1), width: (20 * s).toFixed(1), height: (22 * s).toFixed(1), fill: YEL_, stroke: INK_, "stroke-width": 2 }, g);
          }
        });
      }, (t) => ({
        ps: [0, 1, 2, 3].map((i) => rnd(prog(t, t0 + i * step, 0.32), 20)),
        sp: openDashed ? rnd(5 + 5 * Math.sin(t * 2.4), 10) : 0,
        off: openDashed ? Math.round(t * 18) : 0,
      }), 0, 0, 1, 0, pNode);
    }

    // 3 micro-nuages de poussière à l'encre au sol sous une foulée (0,38 s)
    function stepDust(c, x, y, at, o) {
      o = o || {};
      const t0 = resolveT(at), sc = o.scale != null ? o.scale : 1, dur = o.dur || 0.38;
      if (window.AK10Anim && typeof window.AK10Anim.attachStepDust === "function") {
        return window.AK10Anim.attachStepDust(c, [t0], () => x, y, sc, { dur, dir: o.dir || 1, parent: o.parent, seed: o.seed || Math.round(x + y) });
      }
      return c.group(o.parent);
    }

    // Reflet diagonal blanc-jaune rapide traversant le rectangle centré (x, y, w, h)
    function glint(c, x, y, w, h, at, o) {
      o = o || {};
      const t0 = resolveT(at), dur = o.dur || 0.38;
      const clipId = "glClip_" + (++uid);
      const cp = el("clipPath", { id: clipId }, c.stage.defs);
      el("rect", { x: (x - w / 2).toFixed(1), y: (y - h / 2).toFixed(1), width: w.toFixed(1), height: h.toFixed(1), rx: o.rx || 12 }, cp);
      const wrap = el("g", { "clip-path": `url(#${clipId})` });
      const bw = Math.max(24, w * 0.22);
      const bar = el("polygon", {
        points: `${-bw * 0.7},${-h} ${bw * 0.3},${-h} ${bw * 0.9},${h} ${-bw * 0.1},${h}`,
        fill: o.yellow ? "#FFF5BF" : "#FFFFFF",
        opacity: 0.36,
      }, wrap);
      const pNode = o.parent && o.parent.g ? o.parent.g : c.hud;
      const n = c.node(wrap, pNode);
      n.on((t, s) => {
        const p = prog(t, t0, dur);
        if (p <= 0 || p >= 1) { s.o = 0; return; }
        const gx = lerp(x - w * 0.75, x + w * 0.75, E.inOut(p));
        bar.setAttribute("transform", `translate(${gx.toFixed(1)} ${y.toFixed(1)})`);
      });
      return n;
    }

    // Mini-carte compacte d'Allemagne (Berlin + contour NRW + épingles tribunaux jaunes + arc animé)
    function miniCarte(c, pins, arcFromTo, at, o) {
      o = o || {};
      const w = o.w || 210, h = Math.round(w * 1.12);
      const cx = o.x != null ? o.x : 215, cy = o.y != null ? o.y : 545;
      const x = Math.round(cx - w / 2), y = Math.round(cy - h / 2);
      const t0 = resolveT(at);
      const arcOpt = {};
      if (typeof arcFromTo === "string") arcOpt.trajet = arcFromTo;
      else if (Array.isArray(arcFromTo) && arcFromTo.length === 2) { arcOpt.from = arcFromTo[0]; arcOpt.to = arcFromTo[1]; }
      const mc = lieux.carteCadastre(c, o.m || M.of(c), Object.assign({
        compact: true, x, y, w, h,
        MX: cx + 4, MY: cy + 12, KM: Math.round(w * 0.125),
        region: "DE · Gerichte",
        at: t0,
        arc: arcOpt.from || arcOpt.trajet ? (t) => E.inOut(prog(t, t0 + 0.18, 0.55)) : 0,
      }, arcOpt));
      const LABELS = { bielefeld: "Bielefeld", hamm: "Hamm", karlsruhe: "Karlsruhe" };
      (pins || []).forEach((item, i) => {
        const city = typeof item === "string" ? item : item.city;
        const pAt = typeof item === "object" && item.at != null ? resolveT(item.at) : (t0 + 0.25 + i * 0.35);
        const lbl = typeof item === "object" && item.label != null ? item.label : (LABELS[city] || city);
        const lOff = typeof item === "object" && item.labelPos ? item.labelPos : null;
        mc.pin(city, pAt, lbl, lOff, { scale: 0.52, R: 44, size: 13.5, yellow: i === (pins.length - 1) });
      });
      if (o.until != null) mc.group.hide(resolveT(o.until), 0.22);
      return mc;
    }

    // Médaillon portrait rond avec photo originale intacte de Yassine (0 % IA — style AKTE 04/07 : anneau jaune, contours encre, reflet, point en ligne, étincelles, @dr.aguilo)
    function portraitMedallion(c, x, y, r = 148, opts = {}) {
      const o = opts || {};
      const seed = o.seed != null ? o.seed : 881;
      const bw = o.ringWidth != null ? o.ringWidth : Math.max(8, Math.round(r * 0.135));
      const ro = r + bw;
      const rMid = r + bw / 2;
      const traceAt = o.traceAt != null ? resolveT(o.traceAt) : null;
      const traceDur = o.traceDur != null ? o.traceDur : 0.55;
      const online = o.online !== false;
      const badge = o.badge === false ? null : (typeof o.badge === "string" ? o.badge : "@dr.aguilo");
      const igBadge = !!o.igBadge;
      const floatAmp = o.float === true ? 3 : (typeof o.float === "number" ? o.float : 0);
      const sparkleDur = o.sparkleDur != null ? o.sparkleDur : 0.52;
      const sparkles = (Array.isArray(o.sparkleAt) ? o.sparkleAt : (o.sparkleAt != null ? [o.sparkleAt] : []))
        .map((s) => resolveT(s))
        .filter((v) => Number.isFinite(v));

      const clipId = "pmClip_" + seed + "_" + (++uid);
      const cp = el("clipPath", { id: clipId }, c.stage.defs);
      el("circle", { cx: 0, cy: 0, r: r.toFixed(2) }, cp);

      const pNode = o.parent && o.parent.g ? o.parent.g : (o.parent || c.cam);
      const wrap = el("g", { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` });
      const C = U.ctx(wrap, seed, false, 1);

      // 0. Halo lumineux jaune doux (pulsation sur sparkleAt)
      const glowEl = el("circle", { cx: 0, cy: 0, r: (ro + Math.max(8, r * 0.1)).toFixed(1), fill: YEL_, opacity: "0" }, wrap);

      // 1. Ombre douce #D2D2CB + disque blanc socle (fidèle à akte-koeln-transfusion L139-140)
      const shDx = Math.max(4, r * 0.048), shDy = Math.max(5, r * 0.062);
      el("circle", { cx: shDx.toFixed(1), cy: shDy.toFixed(1), r: ro.toFixed(1), fill: "#D2D2CB" }, wrap);
      el("circle", { cx: 0, cy: 0, r: ro.toFixed(1), fill: "#FFFFFF" }, wrap);

      // 2. Anneau extérieur jaune MAT.yellow (#F8CE4E) — tracé en direct si traceAt est défini, sinon plein hachuré MAT.yellow
      let ringEl = null;
      if (traceAt != null) {
        ringEl = el("circle", {
          cx: 0, cy: 0, r: rMid.toFixed(2), fill: "none",
          stroke: YEL_, "stroke-width": (bw + 1).toFixed(1),
          pathLength: 100, "stroke-dasharray": "0 101", transform: "rotate(-90)",
        }, wrap);
      } else {
        const rOutS = ro.toFixed(1);
        U.shape(C, "ring", `M${-rOutS} 0 A${rOutS} ${rOutS} 0 1 1 ${rOutS} 0 A${rOutS} ${rOutS} 0 1 1 ${-rOutS} 0`, MAT.yellow, { sw: Math.max(2.2, Math.min(3.8, r * 0.025)) });
      }

      // 3. Photo originale intacte découpée dans le cercle (0 % retouche IA) + fallback vectoriel
      const clipG = el("g", { "clip-path": `url(#${clipId})` }, wrap);
      el("circle", { cx: 0, cy: 0, r: r.toFixed(1), fill: "#FAF9F5" }, clipG);
      const fb = el("g", { display: "none" }, clipG);
      if (typeof D.portraitFallback === "function") D.portraitFallback(fb, { r, seed });
      const img = el("image", {
        href: "assets/portrait.png",
        x: (-r - 1).toFixed(2),
        y: (-r - 1).toFixed(2),
        width: (2 * r + 2).toFixed(2),
        height: (2 * r + 2).toFixed(2),
        preserveAspectRatio: "xMidYMid slice",
      }, clipG);
      img.addEventListener("load", () => fb.setAttribute("display", "none"));
      img.addEventListener("error", () => { img.setAttribute("display", "none"); fb.removeAttribute("display"); });

      // 4. Contours encre rough.js ring1 / ring2 + reflet blanc incurvé
      const r1 = +(r + 0.8).toFixed(1), r2 = +(ro + 0.8).toFixed(1);
      const sw1 = Math.max(2.8, Math.min(5.2, r * 0.032));
      const sw2 = Math.max(2.0, Math.min(3.5, r * 0.022));
      U.shape(C, "ring1", `M${-r1} 0 A${r1} ${r1} 0 1 1 ${r1} 0 A${r1} ${r1} 0 1 1 ${-r1} 0`, {}, { sw: sw1 });
      U.stroke(C, "ring2", `M${-r2} 0 A${r2} ${r2} 0 1 1 ${r2} 0 A${r2} ${r2} 0 1 1 ${-r2} 0`, { sw: sw2 });
      U.stroke(C, "dash",
        `M${(-rMid * 0.64).toFixed(1)} ${(-rMid * 0.77).toFixed(1)} C ${(-rMid * 0.30).toFixed(1)} ${(-rMid * 1.03).toFixed(1)}, ${(rMid * 0.30).toFixed(1)} ${(-rMid * 1.03).toFixed(1)}, ${(rMid * 0.64).toFixed(1)} ${(-rMid * 0.77).toFixed(1)}`,
        { sw: Math.max(1.8, Math.min(3.2, r * 0.022)), stroke: "#FFFFFF" });

      // 5. Optionnelle icône Instagram dessinée accrochée à l'anneau (comme AKTE 04/07)
      if (igBadge) {
        const igS = Math.max(0.45, Math.min(1, r / 175));
        const igX = (ro * 0.68).toFixed(1), igY = (ro * 0.68).toFixed(1);
        const ig = el("g", { transform: `translate(${igX} ${igY}) scale(${igS.toFixed(3)})` }, wrap);
        const I = U.ctx(ig, seed + 1, false, 1);
        el("path", { d: U.rrect(-42, -42, 84, 84, 24), fill: "#D2D2CB", transform: "translate(5 6)" }, ig);
        U.shape(I, "sq", U.rrect(-42, -42, 84, 84, 24), MAT.white, { sw: 4 });
        U.shape(I, "c", "M-17 0 A17 17 0 1 1 17 0 A17 17 0 1 1 -17 0", MAT.yellow, { sw: 4 });
        el("circle", { cx: 22, cy: -22, r: 5.5, fill: INK }, ig);
      }

      // 6. Point jaune « en ligne » pulsant (fidèle à akte-siegburg-whatsapp L231-232)
      let dotG = null;
      if (online) {
        const dx = (ro * (igBadge ? 0.86 : 0.78)).toFixed(1);
        const dy = (ro * (igBadge ? 0.42 : 0.56)).toFixed(1);
        const dr = Math.max(5.5, Math.min(11, r * 0.068));
        const dotWrap = el("g", { transform: `translate(${dx} ${dy})` }, wrap);
        dotG = el("g", {}, dotWrap);
        el("circle", { cx: 0, cy: 0, r: dr.toFixed(1), fill: YEL_, stroke: INK_, "stroke-width": Math.max(2.0, r * 0.017).toFixed(1) }, dotG);
      }

      // 7. Calque étincelle jaune 4 branches sur sparkleAt
      const spG = el("g", { "pointer-events": "none" }, wrap);

      // 8. Pastille @dr.aguilo optionnelle en dessous (badge !== false)
      if (badge) {
        const bStr = String(badge);
        const arab = /[\u0600-\u06FF]/.test(bStr);
        const fs = Math.max(18, Math.min(28, Math.round(r * 0.19)));
        const ph = Math.round(fs * 1.62);
        const iconW = arab ? 0 : Math.round(fs * 1.05);
        const pw = Math.max(Math.round(r * 1.25), Math.round(bStr.length * fs * 0.56 + iconW + 34));
        const pillY = Math.round(ro + Math.max(18, ph * 0.62));
        const pillG = el("g", { transform: `translate(0 ${pillY})` }, wrap);
        const dPill = U.rrect(-pw / 2, -ph / 2, pw, ph, Math.round(ph / 2));
        el("path", { d: dPill, fill: "#D2D2CB", transform: "translate(3 4)" }, pillG);
        const CP = U.ctx(pillG, seed + 17, false, 1);
        U.shape(CP, "pmBadge", dPill, MAT.white, { sw: 2.8, stroke: INK_, r: 0.45 });
        if (!arab) {
          const ix = -pw / 2 + Math.round(ph * 0.54);
          const igIco = el("g", { transform: `translate(${ix} 0)` }, pillG);
          const isz = Math.round(fs * 0.46);
          el("rect", { x: -isz, y: -isz, width: isz * 2, height: isz * 2, rx: Math.round(isz * 0.45), fill: YEL_, stroke: INK_, "stroke-width": 2.2 }, igIco);
          el("circle", { cx: 0, cy: 0, r: (isz * 0.42).toFixed(1), fill: "#FFFFFF", stroke: INK_, "stroke-width": 2.0 }, igIco);
          el("circle", { cx: (isz * 0.54).toFixed(1), cy: (-isz * 0.54).toFixed(1), r: 1.8, fill: INK_ }, igIco);
          const tw = Math.max(40, pw - iconW - 44);
          el("rect", { x: (-tw / 2 + iconW * 0.42).toFixed(1), y: Math.round(fs * 0.08), width: tw.toFixed(1), height: Math.round(fs * 0.34), rx: 4, fill: YEL_, opacity: "0.78" }, pillG);
        }
        U.text(pillG, bStr, arab ? 0 : Math.round(iconW * 0.42), Math.round(fs * 0.33), fs, arab
          ? { rtl: true, font: "'Plex Arabic', sans-serif", weight: 700, fill: INK_ }
          : { font: "Kalam, sans-serif", weight: 700, fill: INK_ });
      }

      const drawStar = (parentG, sx, sy, rad, rotDeg, op) => {
        const ir = rad * 0.26;
        const d = `M0 ${(-rad).toFixed(1)} Q${(ir * 0.35).toFixed(1)} ${(-ir * 0.35).toFixed(1)} ${rad.toFixed(1)} 0 Q${(ir * 0.35).toFixed(1)} ${(ir * 0.35).toFixed(1)} 0 ${rad.toFixed(1)} Q${(-ir * 0.35).toFixed(1)} ${(ir * 0.35).toFixed(1)} ${(-rad).toFixed(1)} 0 Q${(-ir * 0.35).toFixed(1)} ${(-ir * 0.35).toFixed(1)} 0 ${(-rad).toFixed(1)} Z`;
        const sg = el("g", { transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${rotDeg.toFixed(1)})`, opacity: op.toFixed(3) }, parentG);
        el("path", { d, fill: YEL_, stroke: INK_, "stroke-width": Math.max(1.8, rad * 0.09).toFixed(1), "stroke-linejoin": "round" }, sg);
        el("circle", { cx: 0, cy: 0, r: Math.max(2, rad * 0.16).toFixed(1), fill: "#FFFFFF" }, sg);
      };

      const node = c.node(wrap, pNode);
      node._pv = [x, y];
      let lastDash = "", lastDot = "", lastSpKey = "", lastGlow = "";

      const update = (t, s) => {
        const tt = typeof t === "number" && t >= 0 ? t : 0;
        if (s && floatAmp) s.y += floatAmp * Math.sin((tt / 3) * Math.PI * 2);
        if (ringEl) {
          const p = E.inOut(prog(tt, traceAt, traceDur));
          const dash = p >= 0.999 ? "101 0" : `${(100 * p).toFixed(1)} 101`;
          if (dash !== lastDash) { ringEl.setAttribute("stroke-dasharray", dash); lastDash = dash; }
        }
        if (dotG) {
          const ds = (1 + 0.22 * (0.5 + 0.5 * Math.sin((tt / 1.2) * Math.PI * 2))).toFixed(3);
          if (ds !== lastDot) { dotG.setAttribute("transform", `scale(${ds})`); lastDot = ds; }
        }
        let spEnv = 0, spQ = 0;
        for (let i = 0; i < sparkles.length; i++) {
          const q = prog(tt, sparkles[i], sparkleDur);
          if (q > 0 && q < 1) {
            const env = Math.sin(q * Math.PI);
            if (env > spEnv) { spEnv = env; spQ = q; }
          }
        }
        const glowOp = (spEnv * 0.28).toFixed(3);
        if (glowOp !== lastGlow) { glowEl.setAttribute("opacity", glowOp); lastGlow = glowOp; }
        const spKey = spEnv > 0.01 ? `${Math.round(spQ * 40)}` : "0";
        if (spKey !== lastSpKey) {
          lastSpKey = spKey;
          while (spG.firstChild) spG.removeChild(spG.firstChild);
          if (spEnv > 0.01) {
            const rad1 = Math.max(14, r * 0.22) * (0.35 + 0.85 * spEnv);
            drawStar(spG, ro * 0.72, -ro * 0.72, rad1, -18 + 36 * spQ, Math.min(1, spEnv * 1.25));
            const rad2 = rad1 * 0.52;
            drawStar(spG, -ro * 0.84, -ro * 0.44, rad2, 12 - 28 * spQ, Math.min(1, spEnv * 1.1));
          }
        }
      };

      node.add((t, s) => update(t, s));
      update(-1, null);
      return node;
    }

    const aides = {
      BASE, INK: INK_, YEL: YEL_, PAPER: PAPER_, CADASTRE: CADASTRE_,
      halo, pliDossier, frappeTampon, marchePieds, medaillon, photoIntro, portraitMedallion,
      folioFlip, hudTag, tag, bornes4, stepDust, glint, miniCarte,
    };
    hud.tag = hudTag;

    /* ───────── MISES EN PLACE FIXES (storyboard.md § 4) — X.lieux ───────── */
    const bd = (m, n, at, dt, kind, opt) => (at == null ? n : m.build(n, resolveT(at) + dt, kind, opt));

    const lieux = {
      tableArchives(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const ED = window.EpDecor;
        const bg = c.sk((g, p) => ED.tableArchives(g, p), (t) => ({
          tools: o.tools !== false, grid: o.grid !== false, lamp: o.lamp !== false,
          lampSwing: rnd(2.2 * Math.sin(t * 1.65), 10), seed: o.seed || 2541,
        }), 0, 0, 1);
        bd(m, bg, o.at, 0, "rise", { dist: 70, dur: 0.28 });
        return { m, k, bg, tableY: 742, centre: [535, 920] };
      },

      courFerme(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const ED = window.EpDecor;
        const decor = m.obj(ED.courFerme, 0, 0, 1, { close: !!o.close, porch: !!o.porch, seed: o.seed || 2561 });
        const n1 = m.obj(ED.nuage, 0, 495, 0.9, { seed: 2041 });
        const n2 = m.obj(ED.nuage, 0, 555, 0.72, { seed: 2042 });
        m.drift(n1, 130, 880, 20, 0.14);
        m.drift(n2, 130, 880, 14, 0.62);
        return { m, k, decor, nuages: [n1, n2], solY: 1265 };
      },

      cuisineFerme(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const ED = window.EpDecor;
        const room = c.sk((g, p) => ED.cuisineFerme(g, p), (t) => ({
          part: "room", sway: rnd(4.5 * Math.sin(t * 1.9), 10), seed: o.seed || 2581,
        }), 0, 0, 1);
        const dust = m.dust({ x: 375, y: 740, w: 300, h: 310 }, 11, { seed: 61, col: "#FFF6CC", stroke: "#E2BE48", op: 0.72, speed: 11 });
        const actors = c.group();
        const table = o.table === false ? null : m.obj(ED.cuisineFerme, 0, 0, 1, { part: "table", seed: o.seed || 2581 });
        return { m, k, room, dust, actors, table, tableY: 1036, tableCenter: [505, 1005], solY: 1235 };
      },

      cabinetMedical(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const ED = window.EpDecor;
        const nightFn = typeof o.night === "function" ? o.night : () => (o.night != null ? o.night : null);
        const room = c.sk((g, p) => ED.cabinetMedical(g, p), (t) => {
          const nv = nightFn(t);
          return { part: "room", night: nv == null ? null : rnd(nv, 20), lampSwing: rnd(1.8 * Math.sin(t * 1.55), 10), seed: o.seed || 2601 };
        }, 0, 0, 1);
        const actors = c.group();
        const desk = o.desk === false ? null : m.obj(ED.cabinetMedical, 0, 0, 1, { part: "desk", seed: o.seed || 2601 });
        return { m, k, room, actors, desk, deskY: 1054, deskCenter: [490, 1000], solY: 1225 };
      },

      // Sc. 12 — Chambre calme de ferme (vue de face) : bedBack → D.lyingFarmer → actors (BEK) → bedFront
      chambreFerme(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const ED = window.EpDecor;
        const freezeAt = o.freezeAt != null ? resolveT(o.freezeAt) : T("b11@end") + 0.42;
        const tStart = o.from != null ? resolveT(o.from) : T("b11");
        const liveFn = typeof o.live === "function" ? o.live : (t) => 1 - E.inOut(prog(t, freezeAt - 0.45, 0.45));
        const bedX = o.bedX != null ? o.bedX : 505, bedY = o.bedY != null ? o.bedY : 1192;

        const room = c.sk((g, p) => ED.chambreFerme(g, p), (t) => {
          const lv = liveFn(t);
          const tt = Math.min(t, freezeAt);
          const dt = Math.max(0, tt - tStart);
          const span = Math.max(0.2, freezeAt - tStart);
          return {
            withBed: false,
            live: rnd(lv, 25),
            lampOn: t < freezeAt,
            clockSec: rnd(12 + dt * (0.65 + 0.35 * lv), 16),
            pendDeg: rnd(13 * Math.sin(tt * 3.8) * lv, 10),
            leafP: rnd(clamp(0.08 + (dt / span) * 0.64, 0, 1), 40),
            curtainSway: rnd(5.5 * Math.sin(tt * 1.7), 10),
            seed: o.seed || 2521,
          };
        }, 0, 0, 1);
        const bedBack = m.obj(ED.lyingFarmer, bedX, bedY, o.bedS || 1, { layer: "bedBack", seed: 2501 });
        const farmer = c.sk((g, p) => ED.lyingFarmer(g, p), (t) => {
          const lv = liveFn(t);
          const tt = Math.min(t, freezeAt);
          return { layer: "farmer", breath: rnd((0.5 + 0.5 * Math.sin(tt * 2.3)) * lv, 25), seed: 2501 };
        }, bedX, bedY, o.bedS || 1);
        const actors = c.group();
        const bedFront = m.obj(ED.lyingFarmer, bedX, bedY, o.bedS || 1, { layer: "bedFront", seed: 2501 });
        return { m, k, room, bedBack, farmer, actors, bedFront, bedPos: [bedX, bedY], live: liveFn, solY: 1135 };
      },

      couloirSombre(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const ED = window.EpDecor;
        const joltAt = o.joltAt != null ? resolveT(o.joltAt) : null;
        const room = c.sk((g, p) => ED.couloirSombre(g, p), (t) => {
          let tilt = 1.4 * Math.sin(t * 1.8);
          if (joltAt != null && t >= joltAt) {
            const u = t - joltAt;
            tilt += 14 * Math.exp(-3.4 * u) * Math.sin(u * 21);
          }
          return { part: "room", lampTilt: rnd(tilt, 10), archiveTable: false, seed: o.seed || 2621 };
        }, 0, 0, 1);
        const actors = c.group();
        const table = o.archiveTable ? m.obj(ED.couloirSombre, 0, 0, 1, { part: "table", archiveTable: true, seed: o.seed || 2621 }) : null;
        return { m, k, room, actors, table, tableY: 1086, solY: 1275 };
      },

      salleAudience(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const ED = window.EpDecor;
        const opts = { arches: o.arches !== false, daisY: o.daisY || 960, tableY: o.tableY || 1090, showTable: o.showTable !== false, seed: o.seed || 2641 };
        const room = m.obj(ED.salleAudience, 0, 0, 1, Object.assign({}, opts, { part: "room" }));
        const dust = m.dust({ x: 250, y: 460, w: 460, h: 480 }, 10, { seed: 73, op: 0.58, speed: 9 });
        const judgeLayer = c.group();
        const dais = o.showDais === false ? null : m.obj(ED.salleAudience, 0, 0, 1, Object.assign({}, opts, { part: "dais" }));
        const actors = c.group();
        const table = opts.showTable ? m.obj(ED.salleAudience, 0, 0, 1, Object.assign({}, opts, { part: "table" })) : null;
        return { m, k, room, dust, judgeLayer, dais, actors, table, daisY: opts.daisY, tableY: opts.tableY, solY: 1265 };
      },

      hemicycle(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const ED = window.EpDecor;
        const colAt = o.colsAt != null ? resolveT(o.colsAt) : null;
        const bg = c.sk((g, p) => ED.hemicycle(g, p), (t) => ({
          cols: colAt == null ? 1 : rnd(prog(t, colAt, 0.52), 20),
          bookLit: colAt == null ? 1 : rnd(E.out(prog(t, colAt + 0.14, 0.35)), 20),
          seed: o.seed || 2661,
        }), 0, 0, 1);
        const dust = m.dust({ x: 500, y: 440, w: 340, h: 520 }, 12, { seed: 83, col: "#FFF6CC", op: 0.65, speed: 12 });
        return { m, k, bg, dust, lectern: [675, 1020], scalesPos: [675, 755], solY: 1255 };
      },

      murRegle(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const ED = window.EpDecor;
        const mode = o.mode || "desk";
        const bg = m.obj(ED.murRegle, 0, 0, 1, { mode, seed: o.seed || 2681 });
        return { m, k, bg, deskY: 1126, plinthL: [278, 942], plinthR: [756, 942], solY: 1275 };
      },

      // Mises en place héritées compatibles Affaire 1
      table(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const shapes = m.shapes({ seed: o.seed || 11, pts: [[165, 435], [885, 445], [140, 355], [855, 360]], op: 0.55 });
        const table = typeof o.xPli === "function"
          ? c.sk((g, p) => window.EpDecor.tableEnquete(g, p), (t) => ({ mode: o.mode || "dual", xPli: rnd(o.xPli(t), 2), split: o.split != null ? o.split : 1, seed: o.seed || 601 }), 0, 0, 1)
          : m.obj(window.EpDecor.tableEnquete, 0, 0, 1, { mode: o.mode || "dual", xPli: o.xPli, split: o.split != null ? o.split : 1, seed: o.seed || 601 });
        return { m, k, shapes, table, out: table.out };
      },

      ferme(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        const ED = window.EpDecor, crep = !!o.crepuscule;
        k.bg();
        const n1 = m.obj(ED.nuage, 0, 520, 1, { s: 0.95, crepuscule: crep, seed: 2041 });
        const n2 = m.obj(ED.nuage, 0, 575, 1, { s: 0.78, crepuscule: crep, seed: 2042 });
        m.drift(n1, 120, 900, crep ? 12 : 22, 0.15);
        m.drift(n2, 120, 900, crep ? 9 : 16, 0.62);
        const fx = o.x != null ? o.x : 540, fy = o.y != null ? o.y : 1275, fs = o.s != null ? o.s : 1;
        const ferme = c.sk((g, p) => ED.fermeNRW(g, p), (t) => ({ crepuscule: crep, t: crep ? 0 : rnd(t, 8), seed: o.seed || 2011 }), fx, fy, fs);
        bd(m, ferme, o.at, 0.04, "rise", { dist: 140, dur: 0.45 });
        const ax = o.arbreX != null ? o.arbreX : 175;
        const arbre = m.obj(ED.arbreCampagne, ax, fy, o.arbreS || 1, { crepuscule: crep, seed: 2021 });
        bd(m, arbre, o.at, 0.10, "growY", { pivot: [ax, fy], dur: 0.45 });
        m.sway(arbre, 2.4, 3.8, [ax, fy]);
        return { m, k, nuages: [n1, n2], ferme, arbre, solY: fy };
      },

      cabinet(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        const ED = window.EpDecor;
        k.bg();
        const piece = m.obj(ED.pieceCabinet, 0, 0, 1, { clair: !!o.clair, seed: 2051 });
        if (o.fondOnly) return { m, k, piece, solY: 1265 };
        const fenetre = c.sk((g, p) => ED.fenetreCabinet(g, p), (t) => ({ store: o.store != null ? o.store : 0.36, nuage: rnd((t * 0.04) % 1, 50), ray: true, seed: 2061 }), 220, 660, 1);
        bd(m, fenetre, o.at, 0.04, "grow", { pivot: [220, 660], dur: 0.38 });
        const dust = m.dust({ x: 155, y: 580, w: 190, h: 360 }, 10, { seed: 21, op: 0.65, speed: 12 });
        const armoire = m.obj(ED.armoireMed, 790, 860, 1, { seed: 2071 });
        bd(m, armoire, o.at, 0.08, "right", { dist: 140, dur: 0.42 });
        const lampe = m.obj(ED.lampeCabinet, 515, 495, 1, { cone: true, seed: 2081 });
        bd(m, lampe, o.at, 0.06, "drop", { dist: 120, dur: 0.4 });
        m.sway(lampe, 1.8, 4.2, [515, 495]);
        const actors = c.group();
        const bureau = m.obj(ED.bureauCabinet, 505, 1135, 1, { seed: 2091 });
        bd(m, bureau, o.at, 0.14, "rise", { dist: 120, dur: 0.42 });
        return { m, k, piece, fenetre, dust, armoire, lampe, actors, bureau, solY: 1265 };
      },

      carteCadastre(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        const ED = window.EpDecor;
        const compact = !!o.compact;
        const x = o.x != null ? o.x : 125, y = o.y != null ? o.y : 535;
        const w = o.w || (compact ? 270 : 340), h = o.h || (compact ? 270 : 385);
        const MX = o.MX != null ? o.MX : (compact ? x + 135 : x + 175);
        const MY = o.MY != null ? o.MY : (compact ? y + 148 : y + 208);
        const KM = o.KM != null ? o.KM : (compact ? 28 : 42);

        const grp = c.group();
        const cadre = c.sk((g, p) => ED.cadreCarte(g, p), (t) => ({
          w, h, region: o.region != null ? o.region : "NRW / Westfalen-Lippe",
          nord: rnd(5 * Math.sin(t * 1.4), 4), arc: 0, badges: null, seed: o.seed || 2161,
        }), x, y, 1, 0, grp.g);
        const geo = drawDE(c, MX, MY, KM, null, { nrw: true, parent: grp.g });
        const pts = {
          bielefeld: geo(8.53, 52.02),
          hamm:      geo(7.82, 51.68),
          karlsruhe: geo(8.40, 49.01),
          berlin:    geo(13.40, 52.52),
        };
        let arcNode = null;
        const resolveCity = (v) => (typeof v === "string" ? pts[v] : v);
        let pA = resolveCity(o.from), pB = resolveCity(o.to);
        if (!pA && o.trajet) {
          if (o.trajet === "bielefeld-hamm") { pA = pts.bielefeld; pB = pts.hamm; }
          else if (o.trajet === "hamm-karlsruhe") { pA = pts.hamm; pB = pts.karlsruhe; }
          else if (o.trajet === "karlsruhe-hamm") { pA = pts.karlsruhe; pB = pts.hamm; }
        }
        if (pA && pB) {
          const mx = (pA[0] + pB[0]) / 2, my = (pA[1] + pB[1]) / 2;
          const dx = pB[0] - pA[0], dy = pB[1] - pA[1], dist = Math.hypot(dx, dy) || 1;
          const bow = Math.min(44, Math.max(18, dist * 0.38));
          const ctrl = [mx - (dy / dist) * bow, my + (dx / dist) * bow];
          const arcFn = typeof o.arc === "function" ? o.arc : () => (o.arc != null ? o.arc : 1);
          arcNode = c.sk((g, p) => {
            const u = clamp(p.u, 0, 1); if (u < 0.02) return;
            const q0 = [lerp(pA[0], ctrl[0], u), lerp(pA[1], ctrl[1], u)];
            const q1 = [lerp(ctrl[0], pB[0], u), lerp(ctrl[1], pB[1], u)];
            const pt = [lerp(q0[0], q1[0], u), lerp(q0[1], q1[1], u)];
            const dStr = `M${pA[0].toFixed(1)} ${pA[1].toFixed(1)} Q${q0[0].toFixed(1)} ${q0[1].toFixed(1)} ${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`;
            el("path", { d: dStr, fill: "none", stroke: YEL_, "stroke-width": 6, "stroke-linecap": "round", opacity: 0.8 }, g);
            el("path", { d: dStr, fill: "none", stroke: INK_, "stroke-width": 2.3, "stroke-dasharray": "6 5", "stroke-linecap": "round" }, g);
            const ang = Math.atan2(pt[1] - q0[1], pt[0] - q0[0]);
            const a1 = [pt[0] - Math.cos(ang - 0.52) * 10, pt[1] - Math.sin(ang - 0.52) * 10];
            const a2 = [pt[0] - Math.cos(ang + 0.52) * 10, pt[1] - Math.sin(ang + 0.52) * 10];
            el("path", { d: `M${a1[0].toFixed(1)} ${a1[1].toFixed(1)} L${pt[0].toFixed(1)} ${pt[1].toFixed(1)} L${a2[0].toFixed(1)} ${a2[1].toFixed(1)} Z`, fill: INK_ }, g);
          }, (t) => ({ u: rnd(arcFn(t), 20) }), 0, 0, 1, 0, grp.g);
        }
        const pin = (city, at, label, labelPos, opt) => {
          opt = opt || {};
          const pt = resolveCity(city); if (!pt) return null;
          const [px, py] = pt;
          const pNode = pinAt(c, px, py, at, opt.scale || 0.68, grp.g);
          const rip = m.ripple(px, py, resolveT(at) + 0.32, { R: opt.R || 64, sw: 4, col: YEL_ });
          let tag = null;
          if (label) {
            const lx = labelPos ? labelPos[0] : px + 50, ly = labelPos ? labelPos[1] : py - 24;
            const tg = el("g", {});
            el("line", { x1: lx, y1: ly, x2: px, y2: py, stroke: INK_, "stroke-width": 1.5, "stroke-dasharray": "4 3" }, tg);
            window.EpDecor.outils.badgeMini(tg, lx, ly, label, { size: opt.size || 15, yellow: !!opt.yellow, w: opt.w });
            tag = c.node(tg, grp.g).pop(resolveT(at) + 0.18, 0.28);
          }
          return { pin: pNode, ripple: rip, tag, pt };
        };
        if (o.at != null) m.build(grp, o.at, o.build || "left", { dist: 140, dur: 0.38 });
        return { m, k, group: grp, cadre, geo, pts, arc: arcNode, pin };
      },

      escalier(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        const ED = window.EpDecor;
        const mode = o.mode || "complet";
        const isEstrade = mode === "palier" || mode === "bgh" || mode === "olg";
        const ex = o.x != null ? o.x : (isEstrade ? 510 : 480);
        const ey = o.y != null ? o.y : (isEstrade ? 1185 : 1295);
        const rubFn = typeof o.ruban === "function" ? o.ruban : () => (o.ruban != null ? o.ruban : (mode === "olg" ? "aucun" : "entier"));
        const cpFn = typeof o.coupe === "function" ? o.coupe : () => (o.coupe || 0);
        const esc = c.sk((g, p) => ED.escalierInstances(g, p), (t) => ({
          mode, ruban: rubFn(t), coupe: rnd(cpFn(t), 20), p3Pale: !!o.p3Pale,
          titre: o.titre || null, sub: o.sub || null, seed: o.seed || 2171,
        }), ex, ey, o.s || 1);
        bd(m, esc, o.at, 0.06, "rise", { dist: 150, dur: 0.45 });
        return { m, k, escalier: esc, out: esc.out };
      },

      deuxPortes(c, m, o) {
        o = o || {}; c_ = c; m = m || M.of(c); const k = kit(c);
        k.bg();
        const wall = el("g"); const C = U.ctx(wall, 8081, false, 1);
        U.shape(C, "wall", "M125 510 L855 510 L855 1265 L125 1265 Z", { base: "#FAF9F3" }, { sw: 2.2, stroke: "#B9B9B0", r: 0.55 });
        el("line", { x1: 490, y1: 525, x2: 490, y2: 1250, stroke: "#DFDED5", "stroke-width": 2, "stroke-dasharray": "8 8" }, wall);
        U.shape(C, "plinth", "M118 1252 L862 1252 L862 1272 L118 1272 Z", (PE.MAT && PE.MAT.light) || MAT.grey, { sw: 2.4, r: 0.6 });
        el("path", { d: "M118 1272 L862 1272 L882 1345 L98 1345 Z", fill: "#EFEFE8", opacity: 0.7 }, wall);
        const mur = c.node(wall);
        const dust = m.dust({ x: 205, y: 635, w: 200, h: 430 }, 12, { seed: 51, col: "#FFF6CC", stroke: "#E2BE48", op: 0.72, speed: 12 });
        return { m, k, mur, dust, gauche: [305, 860], droite: [675, 860], plintheY: 1265 };
      },
    };

    /* ───────── INSTANTS DE CAPTURE 5×4 (100 % relatifs à T(...), strictement < brStart suivant) ───────── */
    const FREEZE = [
      T("b1") + 4.78,            // 0  · Sc. 1  (b1)  — parcelle 2,3 ha + 4 bornes (< br1Start)
      T("b3") + 2.99,            // 1  · Sc. 2  (b3)  — PAT1 devant ferme épurée (< zoom b3→b4)
      T("b4") + 3.30,            // 2  · Sc. 3  (b4)  — gros plan PAT1 + panneau دار العجزة ✗ (< br3Start)
      T("b5@الأملاك") + 0.52,     // 3  · Sc. 4  (b5)  — BEK agrandie + tasse + sceau + mini ferme/parcelle (< br5Start)
      T("b6") + 3.61,            // 4  · Sc. 5  (b6)  — PAT1 ↔ MED stéthoscope (< br6Start)
      T("b7a") + 4.42,           // 5  · Sc. 6  (b7a) — loupe cadastrale 2,3 ha + flèche jaune (< br7aStart)
      T("b8") + 2.72,            // 6  · Sc. 7  (b8)  — split porte / combiné filaire (< br8Start)
      T("b7") + 3.32,            // 7  · Sc. 8  (b7)  — Vertrag + plume + sceau cire jaune (< br7Start)
      T("b9") + 1.53,            // 8  · Sc. 9  (b9)  — gros plan PAT1 + sablier (< br9Start)
      T("b11@end") + 1.35,       // 9  · Sc. 10 (b11) — horloge figée en gris, silence 15.01.2018 (< cut b12)
      T("b12@faillite") + 0.17,  // 10 · Sc. 11 (b12) — gros plan MED choc + mallette factures (< br12Start)
      T("b13") + 5.50,           // 11 · Sc. 12 (b13) — INS + BEK casual + mini-parcelle (< zoom b13→b14)
      T("b14") + 3.68,           // 12 · Sc. 13 (b14) — gros plan BEK soulagée + 2 tampons 2024 (< br14Start)
      T("b15") + 2.67,           // 13 · Sc. 14 (b15) — balance BGH basculée MED ✗ | PAT1 ✓ (< br15Start)
      T("b16") + 3.96,           // 14 · Sc. 15 (b16) — Grundgesetz Art. 14 ouvert + faisceau (< br16Start)
      T("b17") + 3.84,           // 15 · Sc. 16 (b17) — JOLG marteau + parcelle BEK → INS (< zoom b17→b18)
      T("b18") + 0.93,           // 16 · Sc. 17 (b18) — gros plan BEK + grand ? pointillé (< br18Start)
      T("b19") + 2.77,           // 17 · Sc. 18 (b19) — cadenas jaune § 32 BO-Ä verrouillé (< br19Start)
      T("b20") + 5.48,           // 18 · Sc. 19 (b20) — split NRW ≤ 100.000 € | Approbation fissuré (< glisse b20→b21)
      T("b21") + 5.67,           // 19 · Sc. 20 (b21) — photo originale @dr.aguilo + 3 bustes (< SUM_AT)
    ];

    /* ───────── EXPOSITION DU SOCLE X AUX SCÈNES (scenes-1.js … scenes-4.js) ───────── */
    const AK = window.AK10Anim || {};
    const X = {
      sv, st, T, E, prog, lerp, clamp, el, isLatin, SC, K, U, MAT, INK, W, NS, PE, PP, D, M, AK,
      kit, drawDE, geoAt, pinAt, blinkAt, talkAt, rnd, pp, pe, ph, breathe, rl, walkTo,
      CAST, P: CAST, BASE, BEAT_IDS, LAST, AFTER_INTRO, SUM_AT, FREEZE,
      AKTE_NO, AKTE_NEXT, TITRE, QUESTION, QUESTION_LIGNES,
      hud, H: hud, tag, portraitMedallion, aides, lieux,
      use(c) { c_ = c; return kit(c); },
    };
    (window.EP_PARTS || []).forEach((part) => part(X));

    /* ───────── SOCLE : HUD — barre de progression + logo @dr.aguilo (masqué en intro si présente, dès b21 & sur l'affiche) ───────── */
    {
      const progEl = document.getElementById("prog"), bar = progEl.firstElementChild, total = T(LAST + "@end"), endT = total + 0.22;
      const brand = document.getElementById("brand");
      const brandHideAt = T(LAST); // b21 porte déjà la pilule @dr.aguilo sous portraitMedallion
      const introStart = HAS_INTRO ? T("i1") - 0.1 : null;
      const introEnd = HAS_INTRO ? T(AFTER_INTRO) - 0.1 : null;
      sv.hooks.push((t) => {
        const tc = Math.max(0, t);
        progEl.style.opacity = tc > 0.2 && tc < endT ? "1" : "0";
        bar.style.width = (100 * clamp(tc / total, 0, 1)).toFixed(2) + "%";
        const intro = HAS_INTRO && tc >= introStart && tc < introEnd;
        const brandOp = intro ? 0 : (tc < 0.25 ? tc / 0.25 : tc < brandHideAt ? 1 : Math.max(0, 1 - (tc - brandHideAt) / 0.22));
        brand.style.opacity = clamp(brandOp, 0, 1).toFixed(3);
      });
    }

    /* ───────── SCÈNE 21 : AFFICHE-RÉSUMÉ 5×4 (20 vignettes vectorielles) + QUESTION & PORTRAIT ORIGINAL + TEASER AKTE 11 ─────────
     * Géométrie : cols: 5, side: 92, gap: 8, top: 344, crop: [280, 1260]
     * → cw = 163.2 px, k = 0.1511, ch = 148.1 px → bas 4e ligne = 344 + 4×148.1 + 3×8 = 960.4 px ≤ 961 < 980 px.
     * Durée totale (runtime.js L392 + stage.js L410) : max(T(LAST+"@end") + SV_CONFIG.hold, audioDuration) + finish(0.3) ≈ 93.124 s.
     * Carte question : X 115..885 (< 915), Y 1045..1295 (< 1630). Portrait r=55 à (192, 1170), texte centré cx=560. */
    st.flash(SUM_AT, 0.30, 0.68);

    st.summary({
      at: SUM_AT, in: "cut", dezoomAt: LAST + "@end+0.30",
      cols: 5, crop: [280, 1260], top: 344, gap: 8, side: 92, dezoomDur: 1.50, freezeAt: FREEZE,
      below(c, cells) {
        SketchUI.dots(c);
        const k = kit(c);
        // En-tête zone sûre (X 92..988, Y 252..330)
        k.ribbon(TITRE + " · AKTE " + AKTE_NO, 395, 292, { size: 30, w: 460 });
        k.chip("AKTE " + AKTE_NEXT + " · قريبا", null, 855, 292, 19, { yellow: true });
        cells.forEach((cell) => {
          const g = el("g");
          el("path", { d: SC.util.rrect(cell.x, cell.y, cell.w, cell.h, 11), fill: "#D2D2CB", transform: "translate(4 6)" }, g);
          el("path", { d: SC.util.rrect(cell.x, cell.y, cell.w, cell.h, 11), fill: "#F7F7F1" }, g);
          c.node(g);
        });
      },
      above(c, cells) {
        const k = kit(c);
        const cardAt = LAST + "@end+1.72";
        const arrAt = LAST + "@end+2.36";
        // Carte d'appel à commenter (X 115..885, Y 1045..1295) + scotch jaune en haut
        const card = k.card(115, 1045, 770, 250, { seed: 990 });
        card.pop(cardAt, 0.32);
        const tape = el("g", { transform: "translate(500 1045) rotate(-2.2)" });
        el("rect", { x: -78, y: -15, width: 156, height: 30, rx: 4, fill: YEL_, stroke: INK_, "stroke-width": 2.4, opacity: 0.94 }, tape);
        c.node(tape).pop(cardAt + "+0.04", 0.26);

        // Médaillon photo originale intacte de l'auteur à gauche de la carte (anneau X 129..255, zéro chevauchement texte)
        const sumPortrait = portraitMedallion(c, 192, 1170, 55, {
          traceAt: cardAt + "+0.06",
          traceDur: 0.45,
          sparkleAt: [LAST + "@end+2.15"],
          badge: false,
          online: true,
          seed: 887,
        });
        sumPortrait.pop(cardAt + "+0.04", 0.30);

        // Question alignée sur la voix finale b21 (centrée cx=560, marge ≥ 39 px portrait gauche et flèche droite)
        c.text(QUESTION_LIGNES[0], 560, 1142, 39, "ttl", "middle").wipe(cardAt + "+0.08", 0.38, "rtl");
        const hl = el("rect", { x: 326, y: 1184, width: 468, height: 42, rx: 8, fill: YEL_, opacity: 0.72 });
        c.node(hl).wipe(cardAt + "+0.20", 0.34, "rtl");
        c.text(QUESTION_LIGNES[1], 560, 1216, 34, "ar strong", "middle").wipe(cardAt + "+0.22", 0.36, "rtl");

        // Flèche courbe jaune/encre vers le bouton commentaire Instagram (X 875,1185 → 924,1234, aucun texte hors X 885)
        const arrT = T(arrAt);
        const arrD = "M875 1185 C 902 1186, 916 1204, 924 1234 M906 1221 L924 1234 L931 1213";
        c.put(`<path d="${arrD}" stroke="#F8CE4E" stroke-width="10.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="${arrD}" stroke="#1C1A1C" stroke-width="5.0" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)
          .wipe(arrAt, 0.34)
          .on((t, s) => { if (t > arrT + 0.34) s.x += 4.5 * Math.sin((t - arrT - 0.34) * 4.6); });

        cells.forEach((cell) => {
          const g = el("g"); const C = SC.util.ctx(g, 950 + cell.i, false, 1);
          SC.util.shape(C, "o", SC.util.rrect(cell.x, cell.y, cell.w, cell.h, 11), {}, { sw: 2.5 });
          SC.util.shape(C, "b", SC.util.rrect(cell.x + cell.w - 34, cell.y + 5, 29, 29, 14), SC.MAT.yellow, { sw: 2.0 });
          SC.util.text(g, String(cell.i + 1), cell.x + cell.w - 19.5, cell.y + 25, 16.5, {});
          c.node(g);
        });
      },
    });

    st.finish(0.3);
  };
})();
