/* AKTE 10 · tirage 06. Temps absolu de la piste Audio12.
 * Les raccords et les actions sont calculés sans état au seek.
 */
const cuts = [
  0, 5.55, 9.3, 13.55, 17.41, 21.03, 25.19, 30.34, 33.65, 37.53, 39.76, 44.88,
  47.55, 51.57, 54.16, 58.8, 62.43, 66.86, 69.07, 71.43, 72.7, 76.22, 80.03,
  82.52, 88.97,
];
const farm = (t, p) => land6.farm(t, p);
const plot = (t, x, y, s, turn = sin(t), r = 0) =>
  group(x, y, s, r, land6.plot(t, turn));
function hook(t, cover = false) {
  const u = cover ? 0 : ease(t, 1.35, 0.86),
    v = cover ? 0 : ease(t, 3.8, 0.46);
  const a = out(t, 0, 0.62),
    hit = pulse(t, 2.4, 0.33);
  let faces =
    actor(
      "PAT1",
      t,
      285 + 9 * a - 115 * u,
      891 - 25 * a + 85 * u,
      2.91 - 0.28 * a + 0.46 * u,
      1,
      {
        expr: "calm",
        headTilt: -6 + 10 * a,
        look2: [0.9, -0.2],
        armR: [40, 45],
      },
    ) +
    actor(
      "MED",
      t,
      794 - 37 * a + 106 * u,
      878 - 10 * a + 42 * u,
      2.84 - 0.26 * a + 0.43 * u,
      -1,
      {
        expr: t < 0.77 ? "focused" : "shock",
        look2: [0.92, -0.2 + u],
        headTilt: 6 - 11 * pulse(t, 0.73, 0.6),
        armR: [30, 69],
      },
    );
  return (
    base(Y) +
    group(540, 976, 1, 0, disc(0, 0, 643, D) + disc(0, 0, 552, P)) +
    path(
      "M590 568 L518 891 L569 888 L272 1480 L594 904 L544 903 L628 568Z",
      I,
    ) +
    group(0, 0, 1, 0, faces, 1 - ease(t, 1.58, 0.81)) +
    ticks(cover ? 555 : 558, 737, cover ? 0.65 : 0.7 * spring(t, 0.76), 20) +
    group(
      530,
      1132 - 160 * u + 8 * cos(t * 4),
      (0.85 - 0.14 * a + 0.4 * u + 0.15 * v) * (1 + 0.06 * hit),
      -3 + 4 * sin(t * 2),
      land6.plot(t, -0.69 + 0.99 * sin(0.78 * t)),
    ) +
    group(
      529,
      427,
      1 + 0.033 * (1 - a) + hit * 0.075,
      -4 + 1.6 * a,
      type("≈ 250.000 €", 0, 77, 181, I, 809) +
        strokeLabel(
          cover ? "أرض للطبيب؟" : v > 0.5 ? "2,3 ha" : "أرض للطبيب؟",
          0,
          149,
          v > 0.5 ? 79 : 88,
          v > 0.5 ? 302 : 513,
          1.7,
          P,
          I,
        ),
    ) +
    star(113, 587, 42 + 18 * sin(t * 6), P) +
    star(958, 625, 27 + 19 * cos(t * 8), I)
  );
}
function countryside(t) {
  const walk = lin(t, 0, 1.63),
    stop = ease(t, 1.36, 0.3),
    cut = ease(t, 2.15, 0.42);
  const pose = Persona.mix(
    Persona.Pose.walk(walk * 1.6),
    Persona.Pose.stand,
    stop,
  );
  const man = actor(
    "PAT1",
    t,
    101 + 281 * walk,
    658 + 15 * sin(walk * PI * 6),
    1.85,
    1,
    {
      ...pose,
      view: stop > 0.51 ? "three-quarter" : "side",
      headTilt: -5 + 9 * cut,
      expr: cut > 0.5 ? "sad" : "neutral",
      look2: [0.78, 0.5 * cut],
    },
  );
  return (
    base(P) +
    disc(715, 476, 271, Y) +
    farm(t, 1 - 2 * walk) +
    title("فلاح متقاعد", t, 0, I, 103, 417) +
    cam(363, 649, 1 + 0.38 * cut, 0, man) +
    group(
      735,
      1093,
      spring(t, 1.72),
      -6,
      strokeLabel("≈ 80", 0, 0, 112, 330, 0, Y, I) +
        strokeLabel("عام", 0, 123, 78, 201, 3, I, P),
    )
  );
}
function stay(t) {
  const refuse = ease(t, 0.8, 0.42),
    change = ease(t, 2.71, 0.56);
  return (
    base(P) +
    disc(300, 820, 561, Y) +
    farm(t + 4, -0.54 + change) +
    actor(
      "PAT1",
      t,
      281 + 68 * change,
      778 + 65 * change,
      3.22 - 0.63 * change,
      1,
      {
        expr: change > 0.5 ? "smile" : "worried",
        headTilt: refuse * 8 * sin(t * 15) * (1 - change),
        look2: [0.9, -0.64],
        armR: [20 + 52 * refuse, 36 + 52 * refuse],
      },
    ) +
    group(
      752,
      518 - 68 * change,
      1 + 0.06 * pulse(t, 1.3),
      -5,
      strokeLabel(
        change > 0.5 ? "الفيرما" : "دار العجزة",
        0,
        0,
        85,
        442,
        0,
        P,
        I,
      ) +
        line("M-235 -92 L224 81", 24, Y, out(t, 1.07, 0.2) * (1 - change)) +
        line("M-220 82 L214 -100", 24, Y, out(t, 1.23, 0.23) * (1 - change)),
    )
  );
}
function tea(t) {
  const reach = ease(t, 1.86, 1),
    rise = out(t, 0, 0.54),
    x = 672 - 130 * reach,
    y = 1208 - 78 * reach;
  // Fenêtre ouverte sur la ferme. Les deux mains se rejoignent sur la tasse.
  return (
    base(Y) +
    group(0, 0, 1, 0, farm(8 + t, 0.64 * cos(t * 0.81))) +
    seq(3, (i) => rect(32 + 493 * i, 554, 36, 900, I)) +
    rect(0, 546, 1080, 26, I) +
    actor("PAT1", t, 209, 883, 2.23, 1, {
      expr: reach > 0.55 ? "smile" : "calm",
      bendR: 1,
      reachR: [57 + 64 * reach, -173 - 67 * reach],
      headTilt: -4 + 9 * reach,
    }) +
    actor("BEK", t, 824 + 350 * (1 - rise), 811, 2.45, -1, {
      expr: "smile",
      headTilt: 8 * reach,
      bendR: 1,
      reachR: [(x + 64 - 824) / 2.45, (y - 811) / 2.45 - 363],
      look2: [0.4, 0.7],
    }) +
    path("M-50 1327 L1160 1277 V1560 H-50Z", P, 9) +
    group(
      x + 350 * (1 - rise),
      y,
      1,
      -5 * reach,
      line("M79 -41 C164 -94 163 43 62 37", 22, I) +
        path("M-104 -66 H104 Q94 65 21 70 H-29 Q-92 58 -104 -66Z", Y, 8) +
        path("M-95 -24 Q0 -10 95 -24 L90 4 Q0 12 -90 4Z", P, 4) +
        seq(3, (i) =>
          line(
            `M${-49 + 48 * i} -95 q${30 * sin(t * 4 + i)} -28 0 -54 t0 -63`,
            9,
            P,
          ),
        ),
    ) +
    group(
      527,
      412,
      1,
      -2,
      type("≈ 1985", 0, 64, 158, I) +
        strokeLabel("تعارفو", 0, 169, 80, 463, 2, I, P),
    )
  );
}
function heiress(t) {
  const q = out(t, 0, 0.59),
    r = spring(t, 1.43);
  return (
    backdrop(t) +
    actor("BEK", t, 545 - 170 * r, 868, 3.71 - 0.54 * q, -1, {
      expr: t < 1.38 ? "smile" : "focused",
      view: "front",
      headTilt: 7 - 8 * q,
      look2: [-0.64 * r, 0.23 * r],
      armL: [-35, -76],
    }) +
    group(815, 1090, r * 0.476, 11 - 4 * sin(t * 2), sheet(t, 1, "§")) +
    title("الوريثة الوحيدة", t, 0.08, I, 137, 469) +
    ticks(820, 783, 0.74 * r, 14)
  );
}
function doctor(t) {
  const inDoc = out(t, 0.38, 0.84),
    shake = ease(t, 1.4, 0.87),
    nod = pulse(t, 2.33, 0.68);
  return (
    base(P) +
    rect(0, 0, 1080, 1600, "url(#grid)") +
    path("M548 0 H1090 V1777 H386Z", Y) +
    group(758, 877, 1, 0, disc(0, 0, 383, D) + disc(0, 0, 318, W)) +
    group(
      781,
      855,
      1.5,
      0,
      path("M-46 -146H46V-46H146V46H46V146H-46V46H-146V-46H-46Z", Y),
    ) +
    actor("PAT1", t, 257 - 35 * (1 - shake), 866, 2.01, 1, {
      expr: "smile",
      headTilt: 3 + 7 * nod,
      bendR: 1,
      reachR: [67 + 73 * shake, -204 - 34 * shake - 9 * nod],
    }) +
    actor("MED", t, 811 + 510 * (1 - inDoc), 798, 2.18, -1, {
      expr: shake > 0.41 ? "smile" : "focused",
      headTilt: 5 * nod,
      bendR: 1,
      reachR: [-81 - 43 * shake, -203 - 13 * shake - 8 * nod],
    }) +
    ticks(546, 995, 0.49 * spring(t, 2.18) * (1 - ease(t, 2.99, 0.53)), -8) +
    title("2015", t, 0, I, 161, 468) +
    group(
      522,
      562,
      spring(t, 1.09),
      0,
      strokeLabel("Hausarzt", 0, 0, 79, 406, -3, Y, I),
    )
  );
}
function bequest(t) {
  const send = ease(t, 1, 1.58),
    dive = ease(t, 2.88, 0.8);
  return (
    base(I) +
    group(520, 869, 1, 0, disc(0, 0, 665, P) + disc(-62, -20, 590, D)) +
    actor("PAT1", t, 240 - 590 * dive, 878, 2.78, 1, {
      expr: "smile",
      headTilt: -6 * send,
      bendR: 1,
      reachR: [120, -244 + 10 * send],
    }) +
    actor("MED", t, 839 + 605 * dive, 846, 2.65, -1, {
      expr: send > 0.7 ? "shock" : "focused",
      look2: [0.58, 0.72],
      armR: [24 + 10 * send, 56],
    }) +
    plot(
      t,
      346 + 375 * send - 181 * dive,
      1182 - 212 * sin(PI * send) - 304 * dive,
      0.61 + 0.55 * dive + 0.06 * sin(t * 4),
      -0.85 + 1.78 * send - 0.7 * dive,
      8 * sin(t * 3),
    ) +
    title(
      dive > 0.47 ? "≈ 250.000 €" : "وصية للطبيب",
      t,
      0,
      I,
      dive > 0.47 ? 170 : 142,
      470,
    )
  );
}
function calls(t) {
  const ring = ease(t, 2.03, 0.31),
    a = sin(t * 31) * ring;
  return (
    base(Y) +
    farm(t, 0.17 * t) +
    group(
      245,
      1007,
      1,
      0,
      rect(-259, -448, 486, 895, P, 10) +
        rect(-210, -416, 397, 843, I, 5) +
        rect(-190, -394, 354, 809, "#65625d") +
        actor("MED", t, -17, -174, 1.59, 1, {
          expr: "smile",
          armR: [64, 72 + 15 * sin(t * 10)],
        }),
    ) +
    group(
      877 - 156 * ring,
      926,
      0.84 + 0.51 * ring,
      9 * a,
      disc(0, 0, 232, Y, 9) +
        disc(0, 0, 198, I) +
        path(
          "M-125 -93 L-70 -142 Q-55 -149 -43 -124 L-16 -57 L-49 -30 Q-32 31 44 59 L75 21 L148 57 Q165 71 125 119 C60 182 -135 21 -125 -93Z",
          P,
        ) +
        ticks(110, -235, 0.82 + 0.16 * a, 27),
    ) +
    title(ring > 0.5 ? "وتيليفونات" : "زيارات فالدار", t, 0, I, 132, 448)
  );
}
function signing(t) {
  const zoom = ease(t, 1.08, 0.67),
    p = lin(t, 1.97, 0.94);
  // Mesurer la longueur réelle du trait, pour garder la plume au contact du papier.
  const signature = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path",
  );
  signature.setAttribute("d", signaturePath);
  const tip = signature.getPointAtLength(p * signature.getTotalLength());
  return (
    backdrop(t) +
    actor("NOT", t, 257 - 660 * zoom, 797, 2.38, 1, {
      expr: "focused",
      headTilt: 10,
      look2: [0.8, 0.7],
    }) +
    group(
      760 - 232 * zoom,
      970 - 49 * zoom,
      0.7 + 0.32 * zoom,
      12 - 17 * zoom,
      sheet(t - 2.56, p) +
        group(
          tip.x,
          tip.y + 440 * (1 - out(t, 1.38, 0.54)) - 774 * out(t, 2.93, 0.48),
          1,
          38 + sin(28 * t) * 4,
          hand(t, 0, 0, 1, 0),
          out(t, 1.38, 0.5),
        ),
    ) +
    title("22.01.2016", t, 0, I, 141, 451)
  );
}
function farewell(t) {
  const still = Math.min(t, 4.59),
    dim = ease(t, 1.17, 2.8);
  const bg =
    base(P) + disc(540, 810, 502, Y) + farm(still, 0.89 - 0.22 * still);
  const clock =
    disc(0, 0, 332, P, 14) +
    disc(0, 0, 308, "none", 3) +
    seq(60, (i) =>
      group(0, 0, 1, 6 * i, rect(-4, -289, i % 5 ? 5 : 12, i % 5 ? 17 : 45, I)),
    ) +
    line("M0 0L-137 91M0 0L149 148", 20) +
    group(
      0,
      0,
      1,
      -168 * (1 - ease(still, 1.86, 2.73)),
      line("M0 65V-231", 7, "#998039"),
    ) +
    disc(0, 0, 19, I);
  const z = ease(still, 1.55, 1.05);
  return (
    bg +
    group(0, 0, 1, 0, base(I), 0.74 * dim) +
    group(
      -213 * z,
      91 * z,
      1,
      0,
      actor("PAT1", still, 389, 838, 3.26, 1, {
        expr: still > 1.3 ? "sleep" : "calm",
        blink: ease(t, 1, 0.6),
        headTilt: 14 * dim,
      }),
      1 - z,
    ) +
    group(788 - 256 * z, 994 - 91 * z, 0.39 + 0.62 * z, 0, clock) +
    group(
      531,
      421,
      1,
      -2,
      strokeLabel(
        t < 2.2 ? "من بعد الوفاة" : "15.01.2018",
        0,
        0,
        109,
        669,
        0,
        I,
        P,
      ),
    ) +
    group(0, 0, 1, 0, base(I), 0.21 * dim)
  );
}

// Pages composées par groupes de sens. Conserver les indices de chaque mot Audio12.
const pages = [
  [4, 6, 10, 12],
  [3, 6, 8, 13],
  [4, 7, 11, 15],
  [4, 7, 9, 12, 15, 19],
  [3, 5, 8, 11],
  [2, 5, 9, 13, 16],
  [3, 4, 7],
  [3, 5, 6, 8],
  [2, 6],
  [3, 7],
  [3, 4, 7],
  [2, 3, 7, 10, 13, 16, 18],
  [3, 7, 10, 13, 15],
  [2, 4, 8, 10],
  [4, 7, 10, 14],
  [2, 4, 7, 9, 10],
  [4],
  [4, 8, 10, 14],
  [3, 7, 10, 14, 16, 19, 21],
  [3, 5, 7, 10, 12, 15, 18, 21],
];
function preparePages(tm) {
  tm.beats.forEach((b, j) => {
    let prev = 0;
    const toks = b.text.split(" ");
    // Sous-titre éditorial corrigé : la Rechtskraft n'est pas établie.
    if (b.id === "b18") toks.splice(0, 4, "واش", "الحكم", "نهائي؟", "ما باينش");
    if (b.id === "b12") toks.splice(0, 3, "فدجنبر", "ديال", "2019،");
    b._pages = pages[j].map((n) => {
      const ix = Array.from({ length: n - prev }, (_, k) => prev + k);
      prev = n;
      // Le moteur anticipe le changement de page de 80 ms. Garder « على » et « حتى » visibles.
      const shift =
        (b.id === "b6" && n === 5) || (b.id === "b20" && n === 21) ? 0.05 : 0;
      return {
        ix,
        toks,
        start: b.words[ix[0]][0] + shift,
        end: b.words[n - 1][1],
      };
    });
  });
}
function subtitles(st, t) {
  const c = st.cap,
    k = c.firstElementChild;
  if (!k) return;
  // Deux précisions documentaires restent affichées comme un groupe de sens.
  // Aucun mot de substitution ne doit sembler prononcé isolément.
  if (st.capKey === "b12:0" || st.capKey === "b18:0") {
    for (const word of k.querySelectorAll(".w")) word.classList.add("on");
  }
  if (!k.dataset.fit) {
    k.dataset.fit = 1;
    k.dir = /^15 janvier/.test(k.innerText) ? "ltr" : k.dir;
    for (const word of k.querySelectorAll(".w"))
      if (/^2,3/.test(word.innerText)) word.dir = "ltr";
    c.style.fontSize = "72px";
    const width = k.scrollWidth;
    c.style.fontSize = Math.min(72, Math.floor((72 * 810) / width)) + "px";
  }
  c.style.visibility =
    (t > 42.23 && t < 44.88) || t > 89.05 ? "hidden" : "visible";
  const page =
    st.tm.byId[st.capKey.split(":")[0]]._pages[+st.capKey.split(":")[1]];
  c.style.transform =
    "translateY(" + 18 * (1 - out(t, page.start - 0.08, 0.21)) + "px)";
}
function frame(t) {
  const j = cuts.findLastIndex((v) => t >= v),
    u = t - cuts[j];
  const art = [
    hook,
    countryside,
    stay,
    tea,
    heiress,
    doctor,
    bequest,
    calls,
    signing,
    farewell,
    (v) => farewell(v + 2.23),
    bankrupt,
    claim,
    dispute,
    wins,
    scales,
    freedom,
    judgment,
    order,
    doubt,
    gift,
    penalty,
    license,
    poll,
    (v) => hook(0),
  ][j](u);

  const front =
    tear(1371, Y, -3) +
    tear(1392, I, -3) +
    group(
      0,
      1679,
      1,
      -7,
      seq(20, (i) =>
        line(
          "M-100 " +
            (124 + i * 18) +
            " Q367 " +
            (-42 + i * 20) +
            " 706 " +
            (158 + i * 16) +
            " T1310 " +
            (72 + i * 18),
          3,
          P,
        ),
      ),
      0.09,
    );
  const tag = group(
    0,
    0,
    1,
    0,
    rect(92, 210, 896, 65, I) +
      rect(100, 218, 168, 49, Y) +
      type("AKTE   /   10", 184, 255, 33, I, 149) +
      type("@dr.aguilo", 875, 257, 39, P, 191, "Kalam", 700) +
      rect(302, 240, 437, 5, "#625f55") +
      rect(302, 240, 437 * (t < 88.97 ? t / 89.436 : 0), 5, Y) +
      disc(303 + 436 * (t < 88.97 ? t / 89.436 : 0), 242, 8, Y),
  );
  // Raccord par la tranche du dossier ; le changement se fait quand la feuille couvre l'écran.
  const cut = cuts.find(
    (a, k) =>
      [1, 3, 5, 7, 8, 11, 14, 15, 17, 20, 23, 24].includes(k) &&
      abs(t - a) < 0.205,
  );

  let wipe = "";
  if (cut) {
    const x = (t - cut) * 7390;
    wipe = group(
      540 + x,
      900,
      1,
      7,
      rect(-810, -1380, 1620, 2820, Y) +
        rect(-827, -1380, 42, 2820, I) +
        rect(661, -1380, 111, 2820, H) +
        rect(-712, -1380, 16, 2820, P),
    );
  }
  return art + front + tag + wipe;
}
window.SV_BUILD = async (sv) => {
  await Promise.all(
    ["78px Anton", '700 72px "Plex Arabic"'].map((f) =>
      document.fonts.load(f, "123 ابت"),
    ),
  );
  const grain = document.createElement("canvas");
  grain.width = grain.height = 240;
  const ctx = grain.getContext("2d"),
    img = ctx.createImageData(240, 240);
  let seed = 102;
  for (let i = 0; i < img.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = seed >> 31 ? 255 : 0;
    img.data[i + 3] = seed % 250;
  }
  ctx.putImageData(img, 0, 0);
  sv.state.stage.style.setProperty("--grain", "url(" + grain.toDataURL() + ")");
  sv.state.tm.audio = "out/score6.wav";
  preparePages(sv.state.tm);
  const reel = document.getElementById("reel");
  const opt = new URLSearchParams(location.search);
  if (opt.has("short") || opt.has("cover")) {
    const cover = opt.has("cover");
    sv.state.duration = 30;
    sv.state.tm.audio = cover ? null : "out/short6.wav";
    sv.state.cap.parentElement.style.display = "none";
    sv.hooks.push((t) => {
      reel.innerHTML = definitions + (cover ? cover6() : shortFrame(t));
      reel.style.filter =
        !cover && t > 7.5 && t < 9.6
          ? "grayscale(" + ease(t, 7.5, 1.31) + ")"
          : "";
    });
    return;
  }
  sv.hooks.push((t) => {
    reel.innerHTML = definitions + frame(t);
    reel.style.filter =
      t > 38.7 && t < 44.88 ? "grayscale(" + ease(t, 38.7, 3.38) + ")" : "";
    subtitles(sv.state, t);
  });
};

// Acte II : l'argent s'envole. Le motif de la parcelle revient comme pièce du dossier.
function bankrupt(t) {
  const hit = spring(t, 0.87),
    shock = pulse(t, 0.88, 0.36),
    rise = spring(t, 1.71);
  const art =
    base(Y) +
    disc(540, 951, 535, P) +
    burst(525, 926, t, I) +
    bills(t, 14) +
    actor("MED", t, 521, 878 - 70 * shock, 3.54 + 0.23 * hit, 1, {
      view: "front",
      expr: t < 0.88 ? "worried" : "shock",
      look2: [0, 0.68],
      armR: [24 + 26 * hit, 104 * hit],
      armL: [-28 - 24 * hit, -100 * hit],
      sweat: t > 0.88,
    }) +
    group(540, 411, 1, 0, strokeLabel("27.12.2019", 0, 0, 96, 558, -4, P, I)) +
    group(
      533,
      1213,
      rise,
      -9,
      rect(-337, -104, 674, 212, I) +
        rect(-321, -88, 642, 176, "none", 0) +
        type("إفلاس الطبيب", 0, 41, 131, Y, 591),
    ) +
    ticks(876, 657, hit, 30);
  return cam(536, 860, 1 + 0.11 * shock, 2 * shock, art);
}
function caseFile(t, x, y, s, r, txt) {
  return group(
    x,
    y,
    s,
    r,
    path("M-282 -153 V-201 H-81 L-32 -154 H282 V193 H-282 Z", Y, 7) +
      group(
        0,
        -29 - 27 * sin(t * 4),
        1,
        -4,
        rect(-241, -166, 482, 314, P, 6) +
          seq(4, (i) => rect(-200, -127 + i * 30, 300 + 40 * cos(i), 8, I)),
      ) +
      path("M-290 -110 H290 L266 202 H-267Z", Y, 8) +
      rect(-246, 139, 492, 28, H) +
      type(txt, 0, 77, 107, I, 475),
  );
}
function claim(t) {
  const a = out(t, 0, 0.8),
    pull = ease(t, 1.6, 0.72);
  return (
    base(P) +
    rect(0, 0, 1080, 1470, "url(#grid)") +
    group(538, 910, 1, 0, disc(0, 0, 597, D) + disc(0, 0, 510, Y)) +
    actor("INS", t, 646 - 192 * a - 124 * pull, 861, 3.19 - 0.5 * pull, 1, {
      expr: "focused",
      armR: [67 * pull, 32],
      headTilt: 6 - 11 * pull,
      look2: [0.78, 0.65 - 0.5 * pull],
    }) +
    caseFile(
      t,
      833 - 126 * a + 34 * pull,
      1511 - 329 * a - 64 * pull,
      0.86 + 0.09 * pull,
      -13 + 5 * sin(t * 2),
      "الديون",
    ) +
    title("Insolvenzverwalter", t, 0, I, 107, 443) +
    group(
      522,
      539,
      spring(t, 0.55),
      -3,
      strokeLabel("المكلف بالديون", 0, 0, 77, 554, 0, Y, I),
    )
  );
}
function dispute(t) {
  const q = ease(t, 0.17, 0.57);
  return (
    base(Y) +
    path("M670 -30 H1100 V1500 H390Z", P) +
    rect(0, 0, 1080, 1480, D) +
    actor("INS", t, 217, 834, 2.38, 1, {
      expr: "focused",
      reachR: [76 + 76 * q, -181 - 53 * q],
      bendR: 1,
      headTilt: -4 + 5 * q,
    }) +
    actor("BEK", t, 819, 863, 2.45, -1, {
      expr: q > 0.5 ? "worried" : "neutral",
      headTilt: -8 * q,
      look2: [0.9, 0.7],
      armR: [33, -43],
    }) +
    plot(t, 523, 1185 + 250 * (1 - spring(t, 0.28)), 0.72, -0.55 * cos(t * 2)) +
    title("طالبها بالأرض", t, 0, I, 125, 463) +
    ticks(648, 661, spring(t, 0.61) * 0.6, -40)
  );
}
function seal(txt, t, at, x, y, a) {
  const k = out(t, at, 0.13);
  return group(
    x,
    y,
    1.79 - 0.79 * k,
    a + 9 * (1 - k),
    rect(-211, -78, 422, 156, Y, 8) +
      rect(-195, -63, 390, 126, P, 4) +
      type(txt, -35, 27, 64, I, 272) +
      line("M113 -2 l21 23 38 -51", 15, I, out(t, at + 0.08, 0.18)),
    k,
  );
}
function wins(t) {
  const a = pulse(t, 0.42),
    b = pulse(t, 1.31),
    c = pulse(t, 1.74),
    d = ease(t, 2.6, 0.52);
  return cam(
    536,
    893,
    1 + 0.05 * (a + b + c),
    -a + 1.6 * b - c,
    court(t * 0.4) +
      actor("BEK", t, 538, 930 + 34 * a, 3.27, 1, {
        view: "front",
        expr: t < 1.37 ? "angry" : "smile",
        headTilt: 6 * sin(t * 17) * pulse(t, 0.2, 0.77),
        armR: [22, 57],
        armL: [-30, -47],
      }) +
      group(
        528,
        418,
        1,
        -2,
        strokeLabel(t < 0.86 ? "رفضات" : "2024", 0, 0, 116, 407, 0, Y, I),
      ) +
      seal("LG Bielefeld", t, 1.29, 304, 639, -9) +
      seal("OLG Hamm", t, 1.71, 765, 610, 6) +
      group(
        519,
        1217,
        d,
        -4,
        strokeLabel("ربحات فجوج محاكم", 0, 0, 86, 715, 0, P, I),
      ),
  );
}
function scales(t) {
  const flip = spring(t, 1.06, 1.18),
    a = 16 - 33 * flip,
    rad = (a * PI) / 180,
    l = 317;
  const pan = (dir, id, label) => {
    const x = dir * l * cos(rad),
      y = dir * l * sin(rad);
    return group(
      x,
      y,
      1,
      dir * 11 * pulse(t, 1.08, 0.75),
      line("M-154 341 L0 0 L154 341", 7) +
        disc(0, 0, 20, Y, 6) +
        disc(0, 225, 129, I) +
        disc(0, 225, 118, id === "MED" ? P : Y) +
        `<clipPath id="pan${id}">${disc(0, 225, 115, W)}</clipPath><g clip-path="url(#pan${id})">` +
        actor(id, t, 0, 218, 1.21, -dir, {
          expr: id === "MED" ? "worried" : "calm",
          view: "front",
        }) +
        "</g>" +
        path("M-171 338 Q-3 530 171 338Z", I) +
        type(label, 0, 396, 54, P, 171),
    );
  };
  return (
    base(P) +
    rect(0, 0, 1080, 1482, "url(#grid)") +
    group(538, 930, 1, 0, disc(0, 0, 569, Y) + disc(0, 0, 500, D)) +
    group(
      527,
      755,
      0.977,
      0,
      path(
        "M-23 456 L-7 -135 Q0 -159 7 -135 L23 456 L221 506 V533H-221V506Z",
        P,
        9,
      ) +
        line("M-124 499H124", 8) +
        group(0, 0, 1, a, path("M-364 -8L0 -25L364 -8V9L0 21L-364 9Z", I)) +
        disc(0, 0, 46, P, 7) +
        disc(0, 0, 23, Y, 6) +
        pan(-1, "MED", "الطبيب") +
        pan(1, "PAT1", "المريض"),
    ) +
    title("BGH   /   2025", t, 0, I, 132, 458) +
    group(
      535,
      551,
      spring(t, 0.44),
      -3,
      strokeLabel("قلبات الموازين", 0, 0, 74, 512, 0, Y, I),
    )
  );
}
function freedom(t) {
  const up = ease(t, 0.4, 1.36),
    document = ease(t, 2.17, 0.77);
  return (
    base(P) +
    farm(10 + t, -0.58 + t * 0.33) +
    actor("PAT1", t, 284 - 130 * document, 870, 2.72, 1, {
      expr: "smile",
      armR: [21 + 47 * up, 49],
      headTilt: -7 * up,
      look2: [0.81, -0.25],
    }) +
    plot(t, 710, 1097 - 282 * up, 0.67, 0.91 * cos(t * 1.6), -6 + 3 * t) +
    group(
      591,
      965 + 851 * (1 - document),
      0.84,
      -7,
      sheet(t, 1, "Grundgesetz") + strokeLabel("Art. 14", -44, 9, 119, 427, -5),
    ) +
    title(
      document > 0.52 ? "حق كيحميه الدستور" : "المريض كيختار",
      t,
      0,
      I,
      125,
      473,
    )
  );
}
function judgment(t) {
  const hit = pulse(t, 1.72, 0.35),
    down = out(t, 1.56, 0.31);
  const seal =
    path(
      "M-35 -51 V-112 C-35 -151 -73 -177 -61 -230 C-46 -294 46 -294 61 -230 C73 -177 35 -151 35 -112 V-51Z",
      I,
      6,
    ) +
    rect(-124, -71, 248, 52, Y, 8, 7) +
    rect(-136, -22, 272, 25, I) +
    line("M-28 -236 Q-43 -206 -22 -171", 6, P);
  return cam(
    538,
    970,
    1 + 0.078 * hit,
    1.2 * hit,
    court(t) +
      actor("JOLG", t, 503, 836, 2.87, 1, {
        expr: "focused",
        view: "front",
        headTilt: 7 * down,
        look2: [0.32, 0.78],
        armR: [26, 53],
      }) +
      path("M-22 1151 H1102 V1499 H-22Z", I) +
      rect(0, 1177, 1080, 20, Y) +
      rect(0, 1218, 1080, 182, H) +
      group(822, 929 + 219 * down - 19 * hit, 0.87, -12 + 12 * down, seal) +
      ticks(899, 1034, hit * 0.83, 39, Y) +
      group(
        531,
        421,
        1,
        -3,
        strokeLabel("OLG HAMM   /   2026", 0, 0, 91, 766, 0, P, I),
      ),
  );
}
function order(t) {
  const q = out(t, 0.38, 0.76);
  return (
    court(2.2 + t) +
    actor("BEK", t, 239, 867, 2.62, 1, {
      expr: "worried",
      headTilt: 8 * q,
      look2: [0.7, 0.56],
    }) +
    actor("INS", t, 834, 816, 2.52, -1, {
      expr: "neutral",
      armR: [28 + 24 * q, 33],
    }) +
    plot(t, 542, 1143, 0.71, 0.37 * cos(t * 3)) +
    line("M383 727 Q507 559 660 701", 20, Y, q) +
    group(660, 701, q, 37, path("M-76 -44 L20 0 L-76 44 L-53 0Z", Y)) +
    group(
      528,
      432,
      1,
      -2,
      strokeLabel("حكمات عليها تسلّم الأرض", 0, 0, 87, 833, 0, Y, I),
    )
  );
}
function doubt(t) {
  return (
    base(I) +
    group(572, 950, 1, 0, disc(0, 0, 572, Y) + disc(0, 0, 556, D)) +
    actor("BEK", t, 393, 917, 3.76, -1, {
      expr: "worried",
      headTilt: 7,
      look2: [-0.8, -0.4],
    }) +
    group(821, 862, spring(t, 0.06), 13, type("?", 0, 104, 371, I)) +
    strokeLabel("واش الحكم نهائي؟", 519, 431, 108, 783, -3, Y, I)
  );
}
function gift(t) {
  const rise = out(t, 0.7, 0.54),
    strike = out(t, 1.43, 0.44);
  const box =
    rect(-156, -52, 312, 230, P, 9) +
    rect(-156, -52, 312, 230, D) +
    rect(-177, -102, 354, 74, P, 9) +
    rect(-33, -102, 66, 280, Y, 8) +
    path(
      "M0 -111 C-190 -87 -160 -273 -53 -188 L0 -111 C160 -304 187 -87 0 -111Z",
      Y,
      9,
    );
  return (
    backdrop(t) +
    actor("MED", t, 341, 897, 2.95, -1, {
      expr: rise > 0.5 ? "worried" : "focused",
      headTilt: -7 * rise,
      look2: [-0.89, 0.71],
      armL: [-25, -80],
    }) +
    group(
      733,
      1108 + 576 * (1 - rise),
      1,
      -7,
      box +
        line("M-147 -187 L149 180", 32, I, strike) +
        line("M149 -187 L-147 180", 32, I, out(t, 1.57, 0.4)),
    ) +
    title("§ 32   BO-Ä", t, 0, I, 137, 458) +
    group(
      514,
      559,
      spring(t, 0.25),
      0,
      strokeLabel("المنع على الطبيب", 0, 0, 80, 641, -3, Y, I),
    )
  );
}
function penalty(t) {
  const slam = pulse(t, 2.81, 0.46);
  return (
    base(Y) +
    burst(526, 889, t) +
    bills(t, 15) +
    group(538, 928, 1, 0, disc(0, 0, 496, P) + disc(0, 0, 452, D)) +
    group(529, 424, 1, -3, strokeLabel("NRW", 0, 0, 102, 302, 0, Y, I)) +
    group(
      530,
      777,
      1 + 0.09 * slam,
      -4,
      type("غرامة تقدر توصل لـ", 0, -82, 94, I, 735) +
        rect(-449, -17, 898, 244, I) +
        type("100.000 €", 0, 184, 197, Y, 818),
    ) +
    seq(5, (i) =>
      group(
        302 + i * 116,
        1197 + 440 * (1 - spring(t, 1.78 + i * 0.145)) + 0.17 * i,
        1,
        -30 + 14 * i,
        note(t, 0, 0, 1.18, 0),
      ),
    )
  );
}
function license(t) {
  const crack = ease(t, 1.28, 0.37),
    split = ease(t, 1.58, 0.71);
  const d =
    "M13 -443 L-14 -288 L33 -247 L-69 -52 L-14 3 L-42 137 L43 230 L-59 320 L-20 439";
  return (
    base(I) +
    burst(540, 900, t, Y) +
    group(
      531,
      910,
      1,
      -3,
      [-1, 1]
        .map((side) =>
          group(
            side * split * 94,
            split * 98,
            1,
            side * split * 10,
            `<clipPath id="cut${side}">${path(d + " H" + side * 410 + " V-443 Z")}</clipPath><g clip-path="url(#cut${side})">` +
              sheet(t, 1, "Approbation") +
              "</g>",
          ),
        )
        .join("") + line(d, 13, I, crack * (1 - split)),
    ) +
    group(
      526,
      403,
      1,
      -3,
      strokeLabel("فالحالات الخطيرة", 0, 0, 91, 698, 0, I, Y),
    )
  );
}
function poll(t) {
  const pass = ease(t, 2.51, 0.64),
    question = ease(t, 4.76, 0.48);
  return (
    base(Y) +
    disc(539, 970, 653, D) +
    disc(539, 970, 555, P) +
    ["MED", "PF1", "AZU"]
      .map((id, i) => {
        const x = [219, 532, 855][i],
          at = [0.83, 1.24, 2.08][i],
          on = pulse(t, at - 0.14, 0.54);
        return group(
          x,
          865 + 88 * abs(i - 1) - 53 * on + 42 * pass,
          1 + 0.13 * on,
          0,
          actor(id, t, 0, 0, 2.03, i === 2 ? -1 : 1, {
            view: i === 1 ? "front" : "three-quarter",
            expr: on > 0.4 ? "shock" : "calm",
            headTilt: (i - 1) * 6,
            look2: [0.37, -0.43 * pass],
          }),
        );
      })
      .join("") +
    group(
      528,
      1225,
      0.9 + 0.14 * question,
      -3,
      strokeLabel(
        question > 0.5 ? "كتب رأيك" : "آه ولا لا؟",
        0,
        0,
        109,
        527,
        0,
        Y,
        I,
      ),
    ) +
    group(
      530,
      454,
      1,
      -3,
      type(pass > 0.5 ? "واش من حقّو" : "شنو رأيك؟", 0, 0, 138, I, 808) +
        group(0, 141, pass, 0, type("يورث من المريض؟", 0, 0, 113, I, 803)),
    )
  );
}
