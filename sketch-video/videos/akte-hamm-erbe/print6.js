const CAST = {
  MED: {
    look: "man",
    hair: "shortcurly",
    hairTone: "grey",
    beard: "short",
    glasses: true,
    outfit: "coat",
    blush: false,
    seed: 1001,
  },
  PAT1: {
    look: "oldman",
    hair: "crown",
    hairTone: "blond",
    beard: "none",
    glasses: false,
    outfit: "sweater",
    blush: false,
    seed: 1002,
  },
  BEK: {
    look: "oldwoman",
    hair: "longwave",
    hairTone: "brown",
    beard: "none",
    glasses: true,
    outfit: "casual",
    blush: false,
    seed: 1003,
  },
  FIL: {
    look: "woman",
    hair: "shortcurly",
    hairTone: "blond",
    beard: "none",
    glasses: false,
    outfit: "sweater",
    blush: false,
    seed: 1004,
  },
  INS: {
    look: "man",
    hair: "bald",
    hairTone: "blond",
    beard: "none",
    glasses: true,
    outfit: "suit",
    blush: false,
    seed: 1005,
  },
  NOT: {
    look: "oldman",
    hair: "short",
    hairTone: "brown",
    beard: "moustache",
    glasses: true,
    outfit: "suit",
    blush: false,
    seed: 1006,
  },
  JBGH: {
    look: "woman",
    hair: "short",
    hairTone: "blond",
    beard: "none",
    glasses: true,
    outfit: "robe",
    blush: false,
    seed: 1007,
  },
  JOLG: {
    look: "oldwoman",
    hair: "bun",
    hairTone: "brown",
    beard: "none",
    glasses: false,
    outfit: "robe",
    blush: false,
    seed: 1008,
  },
  JLGB: {
    look: "man",
    hair: "crown",
    hairTone: "grey",
    beard: "short",
    glasses: false,
    outfit: "robe",
    blush: false,
    seed: 1012,
  },
  MEDG: {
    look: "woman",
    hair: "short",
    hairTone: "grey",
    beard: "none",
    glasses: false,
    outfit: "coat",
    blush: false,
    seed: 1014,
  },
  // UNIQUEMENT pour la question d'opinion finale b21 (« طبيب، l'infirmier، ولا l'aide-soignant… »)
  PF1: {
    look: "woman",
    hair: "longwave",
    hairTone: "dark",
    beard: "none",
    glasses: false,
    outfit: "scrubs",
    blush: false,
    seed: 1009,
  },
  AZU: {
    look: "man",
    hair: "short",
    hairTone: "dark",
    beard: "none",
    glasses: false,
    outfit: "scrubs",
    blush: false,
    seed: 1015,
  },
};

// Sérigraphie · unités en pixels sur le négatif 1080 × 1920
const I = "#1C1A1C",
  P = window.AKTE7 ? "#F7F7F1" : "#FFFAE9",
  Y = window.AKTE7 ? "#F8CE4E" : "#FFCE36",
  W = "#fff",
  D = "url(#dots)",
  H = "url(#hatch)";
const { sin, cos, PI, abs } = Math;
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const clamp = (x) => Math.min(1, Math.max(0, x));
const lin = (t, a, d) => clamp((t - a) / d);
const ease = (t, a, d) => {
  let x = lin(t, a, d);
  return x * x * (3 - 2 * x);
};
const out = (t, a, d) => 1 - (1 - lin(t, a, d)) ** 3;
const spring = (t, a, d = 0.45) => {
  let x = lin(t, a, d);
  return 1 - cos(x * 8) * (1 - x) ** 4;
};
const pulse = (t, a, d = 0.32) => sin(PI * lin(t, a, d)) ** 2;
const group = (x, y, s, angle, art, op = 1) =>
  op <= 0 || s === 0
    ? ""
    : `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})" opacity="${clamp(op)}">${art}</g>`;
const cam = (x, y, s, a, art) => group(x, y, s, a, group(-x, -y, 1, 0, art));
const rect = (x, y, w, h, c, sw = 0, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${I}" stroke-width="${sw}"/>`;
const disc = (x, y, r, c, sw = 0) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${I}" stroke-width="${sw}"/>`;
const path = (d, c = I, sw = 0, st = I, attrs = "") =>
  `<path d="${d}" fill="${c}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`;
const line = (d, sw = 6, c = I, p = 1) =>
  path(
    d,
    "none",
    sw,
    c,
    p < 1 ? `pathLength="1" stroke-dasharray="${clamp(p)} 2"` : "",
  );
const metrics = document.createElement("canvas").getContext("2d");
const type = (
  txt,
  x,
  y,
  size,
  c = I,
  max = 850,
  font = /[ء-ي]/.test(txt) ? "Lalezar" : window.AKTE7 ? "Kalam" : "Anton",
  weight = window.AKTE7 && font === "Kalam" ? 700 : 400,
) => {
  metrics.font = weight + " " + size + "px " + font;
  const w = metrics.measureText(txt).width;
  return `<text x="${x}" y="${y}" text-anchor="middle" direction="${/[ء-ي]/.test(txt) ? "rtl" : "ltr"}" font-size="${size}" font-family="${font}" font-weight="${weight}" fill="${c}" ${w > max ? 'textLength="' + max + '" lengthAdjust="spacingAndGlyphs"' : ""}>${txt}</text>`;
};
const definitions = `<defs>
<pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="7" cy="7" r="3" fill="${I}" opacity=".28"/></pattern>
<pattern id="hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M5 0V12" stroke="${I}" stroke-width="2.5"/></pattern>
<pattern id="grid" width="77" height="77" patternUnits="userSpaceOnUse" patternTransform="rotate(-11)"><path d="M0 77V0H77" fill="none" stroke="${I}" stroke-width="2.8" opacity=".14"/></pattern>
</defs>`;
const base = (c = P) => rect(-900, -900, 3000, 3800, c);
function tear(y, c, a = 0) {
  return group(
    540,
    y,
    1,
    a,
    path(
      "M-850 0 " +
        seq(
          135,
          (i) =>
            "L" +
            (i * 13 - 840) +
            " " +
            (8 * sin(i * 14) + 5 * cos(i * 27) + 9 * sin(i * 0.36)),
        ) +
        "V1500H-850Z",
      c,
    ),
  );
}
function star(x, y, r, c = Y, a = 0) {
  return group(
    x,
    y,
    r / 100,
    a,
    path("M0 -100 Q7 -11 70 0 Q7 9 0 100 Q-7 9 -70 0 Q-7 -10 0 -100Z", c),
  );
}
function ticks(x, y, s, a, c = I) {
  return group(
    x,
    y,
    s,
    a,
    path(
      "M0 0 L-9 -81 11 -81Z M32 9 L65 -61 82 -49Z M-34 12 L-87 -35 -72 -51Z",
      c,
    ),
  );
}
function strokeLabel(txt, x, y, size, w, angle = -4, fg = I, bg = Y) {
  const a = w / 2,
    h = size * 0.68;
  return group(
    x,
    y,
    1,
    angle,
    path(
      `M${-a} ${-h} L${a} ${-h - 3} l-10 18 13 3 -9 12 6 8 -6 ${2 * h - 39} L${-a - 9} ${h} l10 -9 -6 -11 8 -14Z`,
      bg,
    ) + type(txt, 0, size * (/[ء-ي]/.test(txt) ? 0.27 : 0.4), size, fg, w - 42),
  );
}
function title(txt, t, at = 0, c = I, size = 145, y = 478) {
  const k = out(t, at, 0.34);
  return group(
    526,
    y + 100 * (1 - k),
    0.94 + 0.06 * k,
    -3 + 5 * (1 - k),
    type(txt, 0, 0, size, c, 826),
    k,
  );
}
function burst(x, y, t, col = I) {
  return group(
    x,
    y,
    1,
    t * 3,
    seq(35, (i) =>
      group(
        0,
        0,
        1,
        (i * 360) / 35,
        path(
          "M-15 -1440 L0 " + (-455 - 92 * cos(i * 31 + t * 3)) + " L18 -1440Z",
          col,
        ),
      ),
    ),
    0.48,
  );
}
// Le point d'ancrage est le centre du visage en pose neutre. La rotation du buste
// déplace donc aussi la tête. Les avant-bras suivent des cibles via l'IK de Persona.
function actor(who, t, x, y, s, face = 1, o = {}) {
  const p = CAST[who],
    k = t + p.seed * 0.485;
  const blink = pulse((k + 1) % 3.27, 1.37, 0.155);
  const a = {
    ...p,
    view: "three-quarter",
    facing: face,
    blink,
    look2: [0.68, 0.1],
    ...o,
  };
  a.headTilt = (o.headTilt || 0) + 1.55 * sin(k * 3.2);
  a.torsoLean = (o.torsoLean || 0) + 0.64 * cos(k * 2.7);
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  Persona.person(g, a);
  return group(x, y + 363 * s - 3 * cos(k * 3), s, 0, g.innerHTML);
}
function note(t, x, y, s, r) {
  return group(
    x,
    y,
    s,
    r,
    rect(-122, -58, 244, 116, P, 7) +
      rect(-108, -44, 216, 88, Y, 3) +
      rect(-82, -44, 164, 88, D) +
      disc(0, 0, 47, P, 4) +
      type("€", 0, 25, 60) +
      disc(-82, 0, 12, P, 4) +
      disc(82, 0, 12, P, 4),
  );
}
function bills(t, count = 10) {
  return seq(count, (i) => {
    const f = (t * 0.62 + i * 0.413) % 1;
    return note(
      t,
      80 + ((i * 787) % 930) + 125 * sin(t * 3 + i),
      f * 2000 - 340,
      0.5 + 0.18 * sin(i),
      i * 42 + 160 * t,
    );
  });
}
function hand(t, x, y, s, ang) {
  // Stylo-plume : la plume est ancrée à la courbe de signature.
  return group(
    x,
    y,
    s,
    ang,
    path("M0 0 L-31 -81 L-20 -126 H20 L31 -81Z", Y, 6) +
      line("M0 0 V-61", 4) +
      disc(0, -62, 6, I) +
      rect(-26, -480, 52, 380, I, 6, 24) +
      rect(-30, -144, 60, 30, Y, 5) +
      line("M-13 -440 V-166", 5, P) +
      rect(-31, -383, 62, 18, Y, 4),
  );
}
const signaturePath =
  "M-214 244 Q-245 185 -137 134 Q-60 105 -170 255 Q-102 181 -92 213 T-46 200 Q-66 258 32 195 L-110 255";
function sheet(t, progress, txt = "Erbvertrag") {
  return (
    rect(-315, -403, 665, 842, I, 5) +
    rect(-333, -422, 666, 844, W, 7) +
    rect(-308, -397, 616, 794, "none", 3) +
    rect(-239, -278, 475, 42, Y) +
    type(txt, 0, -250, 102, I, 480) +
    seq(5, (i) =>
      rect(
        -239,
        -186 + 49 * i,
        i === 4 ? 225 : 470 - ((i * 61) % 110),
        12,
        i === 2 ? I : "#bdb9ac",
      ),
    ) +
    line("M-235 269 H83", 4) +
    line(signaturePath, 8, I, progress) +
    group(
      179,
      235,
      spring(t, 0.44),
      7,
      path("M-46 15L-73 144L-7 116L41 155L56 20Z", I) +
        disc(0, 0, 88, Y, 6) +
        disc(0, 0, 72, "none", 3) +
        type("§", 0, 38, 95),
    )
  );
}
function backdrop(t, c = P) {
  return (
    base(c) +
    rect(-200, -200, 1600, 2200, "url(#grid)") +
    group(
      600 + 40 * cos(t),
      984,
      1,
      0,
      disc(0, 0, 587, D) + disc(-39, -28, 565, Y),
    )
  );
}
function court(t) {
  return (
    base(Y) +
    rect(-10, -5, 1100, 1590, D) +
    group(
      540,
      730,
      1 + 0.03 * t,
      -2,
      rect(-760, -125, 1520, 1090, P, 7) +
        seq(6, (i) =>
          group(
            -645 + i * 258,
            -65,
            1,
            0,
            rect(-81, 0, 162, 1000, I, 7) +
              rect(-117, -20, 234, 64, P, 8) +
              rect(-97, 46, 194, 41, P, 8) +
              seq(4, (j) => rect(-75 + 39 * j, 94, 14, 950, P)),
          ),
        ) +
        path("M-891 -92 L0 -390 891 -92 V-12 H-891Z", P, 9) +
        path("M-690 -100 L0 -328 690 -100Z", I) +
        path("M-658 -108 L0 -319 658 -108Z", H) +
        rect(-810, -75, 1620, 16, Y, 4),
    )
  );
}
