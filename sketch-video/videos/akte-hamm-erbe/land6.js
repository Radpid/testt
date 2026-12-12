/* AKTE 10 · Plans de terre. Coordonnées locales en unités SVG.
 * t en secondes, turn et pan entre -1 et 1. Dessin déterministe par image.
 */
(() => {
  "use strict";
  const I = "#1C1A1C",
    P = "#FFFAE9",
    Y = "#FFCE36",
    S = "#4A7C59";
  const G = "#D5D1C4",
    H = "#8B8678",
    W = "#FFFFFF",
    N = "none";
  const { sin, cos } = Math;
  const f = (x) => Math.round(x * 10) / 10;
  const seq = (n, cb) => Array.from({ length: n }, (_, i) => cb(i)).join("");
  const p = (d, fill = N, w = 3, stroke = I, extra = "") =>
    `<path d="${d}" fill="${fill}" stroke="${w ? stroke : N}" stroke-width="${w}" ${extra}/>`;
  const polygon = (a, ...args) => p("M" + a.join("L") + "Z", ...args);
  const c = (x, y, r, fill = P, w = 3) =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${I}" stroke-width="${w}"/>`;
  const group = (x, y, s, drawing, angle = 0) =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(angle)}) scale(${s})" stroke-linecap="round" stroke-linejoin="round">${drawing}</g>`;

  // Arbres taillés, avec un décalage entre la cime et le tronc.
  function tree(x, y, s, t, fill = S) {
    const lean = 1.6 * sin(t * 3 + s) + 1.1 * sin(t * 5 + x);
    return group(
      x,
      y,
      s,
      group(
        0,
        -37,
        1,
        p(
          "M-21 -10Q-42 -14 -34 -44Q-41 -61 -28 -78Q-20 -123 -3 -121Q13 -129 22 -83Q39 -64 32 -41Q45 -17 22 -9Q1 2 -21 -10Z",
          fill,
          5,
        ) +
          p(
            "M-25 -14Q11 -34 11 -107Q19 -98 20 -81Q38 -59 31 -42Q42 -13 17 -8L-11 -5Z",
            I,
            0,
          ) +
          p(
            "M-24 -57Q-19 -76 -17 -87M-12 -99L-8 -108M-25 -41L-24 -46",
            N,
            4,
            P,
          ) +
          p("M11 -57l9 -12M14 -49l10 -12M17 -40l6 -6M12 -32l5 -5", N, 2, G),
        lean,
      ) + p("M-5 0L-1 -89L5 0ZM0 -56L-14 -73M2 -35L16 -51", P, 4),
    );
  }
  function plot(t, turn = 0) {
    const theta =
      Math.PI / 4 + (Math.max(-1, Math.min(1, turn)) * Math.PI * 25) / 180;
    const a = cos(theta),
      b = sin(theta);
    const pt = (x, z, h = 0) => [
      f(a * x - b * z),
      f(0.39 * (b * x + a * z) - h - 26),
    ];
    const quad = (x, z, u, v, fill, w = 0) =>
      polygon([pt(x, z), pt(u, z), pt(u, v), pt(x, v)], fill, w);
    const edge = (x, z, u, v) => "M" + pt(x, z) + "L" + pt(u, v);
    // Deux coupes verticales, la tranche claire orientée vers la droite.
    const side = (left) => {
      const q = (i, h) => (left ? pt(i, 265, -h) : pt(265, i, -h));
      const band = seq(
        18,
        (i) => "L" + q(-265 + (i + 1) * 29.44, 26 + 5 * sin(i * 2.7)),
      );
      return (
        polygon(
          [q(-265, 0), q(265, 0), q(265, 88), q(-265, 88)],
          left ? H : G,
          7,
        ) +
        p(
          "M" + q(-265, 22) + band + "L" + q(265, 0) + "L" + q(-265, 0) + "Z",
          I,
          0,
        ) +
        p(
          seq(13, (i) => "M" + q(-258 + 40 * i, 67 + sin(i) * 5) + "l9 -4"),
          N,
          3.5,
        ) +
        p(
          seq(
            17,
            (i) => "M" + q(-260 + 31 * i, 50 + sin(i * 1.7) * 6) + "l4 -5",
          ),
          N,
          4,
          P,
        ) +
        p(
          seq(5, (i) => "M" + q(-222 + 104 * i, 23) + "l-7 11 2 7 -6 9"),
          N,
          3,
        )
      );
    };
    const flag = (x, z) => {
      const [u, v] = pt(x, z);
      return group(
        u,
        v,
        1,
        c(0, 0, 9, I, 0) +
          p("M0 0V-49", N, 6) +
          p(
            `M0 -51Q10 ${f(-55 + 4 * sin(5 * t + x))} 20 -50L${f(34 + 4 * cos(4 * t + z))} ${f(-38 + 5 * sin(5 * t + x))}L0 -29Z`,
            Y,
            3.6,
          ),
      );
    };
    const rail = (z, h) => {
      const q = (x, top) => pt(x, z, top);
      return polygon(
        [q(-214, h), q(55, h), q(55, h - 9), q(-214, h - 9)],
        P,
        3,
      );
    };
    const fence =
      rail(239, 30) +
      rail(239, 14) +
      seq(6, (i) => {
        const [x, y] = pt(-215 + i * 54, 239);
        return group(x, y, 1, p("M-5 0V-37L0 -42L5 -38V0Z", W));
      });
    const corn = seq(6, (j) =>
      seq(4, (i) => {
        const [x, y] = pt(91 + j * 25, 58 + i * 44);
        return group(
          x,
          y,
          1,
          p(
            "M0 0V-20M0 -3Q-2 -15 -10 -15Q-7 -5 0 -3M0 -8Q11 -13 9 -21Q0 -17 0 -8",
            Y,
            2.4,
          ),
          6 * sin(t * 4 + j * 0.7),
        );
      }),
    );
    const border = [pt(-265, -265), pt(265, -265), pt(265, 265), pt(-265, 265)];
    const line = "M" + border.join("L") + "Z";
    const draw = Math.min(1, Math.max(0, t * 1.45));
    return group(
      0,
      0,
      1,
      side(false) +
        side(true) +
        p(line, P, 7) +
        quad(-247, -247, 247, 15, S) +
        quad(-247, 44, 55, 218, Y) +
        quad(75, 44, 247, 218, G) +
        p(
          seq(17, (i) => edge(-234 + 29 * i, -240, -234 + 29 * i, 9)),
          N,
          7,
          P,
        ) +
        p(
          seq(17, (i) => edge(-223 + 29 * i, -240, -223 + 29 * i, 9)),
          N,
          3,
        ) +
        p(
          seq(8, (i) => edge(-240, 56 + i * 21, 48, 56 + i * 21)),
          N,
          4,
        ) +
        p(
          seq(26, (i) => {
            const x = -230 + ((i * 37) % 270),
              z = 64 + ((i * 63) % 147);
            return edge(x, z, x + 14, z);
          }),
          N,
          3.6,
          W,
        ) +
        p(edge(-230, 28, 234, 28), N, 2, H, 'stroke-dasharray="14 12"') +
        p(line, N, 6) +
        p(
          line,
          N,
          4.5,
          Y,
          `pathLength="100" stroke-dasharray="${100 * draw} 101"`,
        ) +
        flag(-265, -265) +
        flag(265, -265) +
        flag(-265, 265) +
        polygon(
          [pt(-163, 145), pt(-112, 170), pt(-10, 210), pt(-92, 199)],
          I,
          0,
        ) +
        seq(3, (i) => {
          const [x, y] = pt(-204 + i * 65, 145 + i * 16);
          return tree(x, y, [0.72, 0.96, 0.58][i], t + i, i === 1 ? S : P);
        }) +
        fence +
        corn +
        flag(265, 265),
    );
  }
  // Ferme à colombages et grand porche central.
  function house(t) {
    const glass =
      p("M0 0H43V51H0Z", W, 5) +
      p("M0 0H43V15H0Z", Y, 0) +
      p("M21 0V51M0 18H43M-4 53H47", N, 4);
    return (
      p("M-181 -31L37 -30L319 1H-205Z", I, 0) +
      p("M-190 0L-191 -194L-61 -355L64 -190V0Z", P, 7) +
      p("M64 0V-190L226 -227V-24Z", G, 7) +
      p(
        "M66 -72L222 -103M65 -161L224 -197M114 -194V-7M183 -205V-17M68 -6L113 -77M225 -98L180 -20",
        N,
        8,
      ) +
      seq(
        2,
        (i) =>
          `<g transform="translate(129 ${-154 + i * 85}) skewY(-11) scale(.9)">${glass}</g>`,
      ) +
      p("M-187 -172V-152L58 -160V-172Z", G, 0) +
      p(
        "M-187 -176H64M-186 -95H61M-106 -291H-18M-142 -246H21M-62 -345V-175M-134 -241V0M14 -242V0M-188 -173L-134 -98M-133 -175L-189 -95M-134 -241L-64 -178L14 -241M-139 -175L-186 -225M12 -173L67 -101M67 -176L13 -92M-189 -28H62",
        N,
        9,
      ) +
      group(-101, -158, 0.78, glass) +
      group(-49, -158, 0.78, glass) +
      group(-179, -81, 0.76, glass) +
      group(21, -81, 0.76, glass) +
      p("M-117 0V-60C-117 -104 -7 -106 -7 -60V0Z", Y, 6) +
      p("M-118 -59Q-81 -118 -7 -63Q-8 -98 -68 -96Q-115 -94 -118 -59Z", I, 0) +
      p("M-62 0V-91M-111 -58H-9M-115 -54L-62 0L-9 -57M-115 -9H-10", N, 5) +
      c(-74, -41, 3, I, 0) +
      c(-51, -41, 3, I, 0) +
      c(-62, -270, 20, W, 5) +
      p("M-82 -270H-42M-62 -290V-250", N, 4) +
      p("M-65 -358L108 -378L251 -217L89 -179Z", I, 8) +
      seq(12, (i) =>
        p(`M${-35 + i * 13} ${-351 - i * 1.5}l126 147`, N, 3.8, H),
      ) +
      p(
        "M-213 -179L-63 -368L93 -185L74 -175L-63 -344L-194 -168ZM93 -185L249 -221V-209L90 -172Z",
        P,
        6,
      ) +
      p("M116 -307V-373H162V-278L135 -273ZM108 -372V-384H169V-372Z", P, 5) +
      p("M135 -370V-275L160 -281V-370Z", G, 2) +
      p("M117 -351H149M159 -317H142M131 -300H145", N, 3) +
      seq(4, (i) => {
        const d = (((t * 0.36 + i / 4) % 1) + 1) % 1;
        const x = 138 + d * 75 + 9 * sin(d * 7 + t * 2);
        return (
          `<g opacity="${f(0.8 * sin(d * Math.PI))}">` +
          p(
            `M${f(x)} ${f(-388 - d * 127)}q${f(17 + 21 * d)} -12 ${f(9 + 15 * d)} -35`,
            N,
            6 + 19 * d,
            P,
          ) +
          "</g>"
        );
      })
    );
  }
  function wheat(x, y, s, t, i) {
    return group(
      x,
      y,
      s,
      p(
        "M0 0Q-5 -96 3 -187M-1 -67Q-36 -113 -34 -149Q-6 -125 -1 -67M-3 -38Q38 -78 32 -130Q4 -100 -3 -38",
        Y,
        4,
      ) +
        seq(4, (k) =>
          group(
            k * 0.7,
            -173 - k * 15,
            1,
            p("M0 1Q-26 -5 -21 -26Q-1 -22 0 1Q22 -7 18 -26Q-1 -23 0 1Z", Y, 3) +
              p("M-21 -26L-25 -45M18 -26L22 -45", N, 2.4),
          ),
        ) +
        p("M3 -222Q-8 -239 5 -257Q15 -242 3 -222", Y, 3),
      (x < 540 ? 7 : -7) +
        9 * sin(i * 2) +
        5 * sin(t * 3 + i * 0.55) +
        2 * cos(5 * t - i),
    );
  }
  function farm(t, pan = 0) {
    pan = Math.min(1, Math.max(-1, pan));
    const hills = group(
      12 * pan,
      0,
      1,
      p(
        "M-120 862Q27 752 170 817Q309 714 462 825Q621 892 858 841Q999 795 1219 734V1134H-120Z",
        P,
        4,
      ) +
        p(
          seq(
            67,
            (i) => `M${i * 19 - 120} ${f(890 - 41 * sin(i * 0.12))}l-53 72`,
          ),
          N,
          3,
          G,
        ) +
        p("M-123 884Q54 831 224 885T653 920T1173 830V1075H-123Z", G, 4) +
        seq(21, (i) =>
          tree(
            i * 53 - 43,
            947 + 14 * sin(i * 0.51),
            0.32 + 0.19 * cos(i * 2.7),
            t,
            G,
          ),
        ) +
        seq(4, (i) => {
          const u = (((t * 0.056 + 0.11 * i) % 1) + 1) % 1;
          const dy = f(12 * sin(t * 8 + i * 2));
          return group(
            640 - 778 * u,
            689 + 51 * sin(4 * u + i),
            1,
            p(`M-12 ${dy}Q-1 -5 5 7Q6 -4 23 ${dy}`, N, 4),
          );
        }),
    );
    const distance = group(
      39 * pan,
      0,
      1,
      p("M-190 961Q120 882 405 914Q780 950 1220 851V1210H-190Z", P, 5) +
        p("M-85 1008Q278 859 1222 985V1205H-85Z", S, 4) +
        seq(15, (i) => p(`M${i * 95 - 240} 1130L${i * 41 + 35} 960`, N, 7, P)) +
        tree(967, 961, 1.8, t, S) +
        tree(1032, 957, 1.39, t + 0.8, P) +
        tree(503, 978, 1.37, t + 1, G) +
        tree(555, 975, 1.8, t, S) +
        p("M268 1023Q749 934 1161 962V1220H268Z", P, 4) +
        group(738, 997, 0.98, house(t)) +
        p(
          "M367 1023Q571 973 677 998M876 990L1129 994M881 1001L1042 1009",
          N,
          4,
        ) +
        p("M654 995Q1126 1021 1174 1062V1299H92Q278 1100 654 995Z", P, 0) +
        tree(942, 1012, 1.14, t + 1, P),
    );
    const field = group(
      77 * pan,
      0,
      1,
      p("M-155 1030Q133 905 533 1066Q324 1166 157 1399H-155Z", Y, 5) +
        p(
          seq(
            14,
            (i) =>
              `M${i * 23 - 105} ${f(1009 - 21 * sin(i * 0.18))}l${f(73 + 10 * i)} 64`,
          ),
          N,
          3.4,
        ) +
        p("M-185 1096Q202 1018 486 1091L214 1368H-185Z", P, 4) +
        p("M1229 1049Q1004 984 769 1051L1229 1389Z", Y, 5) +
        p(
          "M717 1032Q1126 1043 1234 1131V1920H-162V1203Q115 1038 515 1079L641 1015",
          P,
          0,
        ) +
        p(
          "M-193 1142Q103 1061 494 1096M791 1061Q965 1023 1214 1114M687 1028Q875 996 1118 1036",
          N,
          4,
        ) +
        p(
          "M646 1013Q424 1068 503 1116C588 1182 284 1417 -41 1510L-7 1960H1152L1146 1623C991 1340 766 1220 638 1159Q462 1073 700 1012",
          G,
          0,
        ) +
        p(
          "M646 1013Q424 1068 503 1116C588 1182 284 1417 -41 1510M700 1012Q462 1073 638 1159C766 1220 991 1340 1146 1623",
          N,
          4,
        ) +
        p(
          seq(
            52,
            (i) =>
              `M${f(((123 * i) % 1270) - 76)} ${f(1097 + i * 10 + 12 * sin(i))}l${7 + i / 2} -2`,
          ),
          N,
          3,
          H,
        ) +
        tree(60, 1063, 2.22, t, P) +
        tree(150, 1083, 1.66, t + 1, S),
    );
    const near = group(
      135 * pan,
      0,
      1,
      seq(2, (j) =>
        group(
          j === 0 ? -180 : 850,
          0,
          1,
          p(
            "M0 1201L431 1142V1175L0 1236ZM0 1298L431 1236V1261L0 1333Z",
            G,
            6,
          ) +
            seq(4, (i) =>
              group(
                i * 141,
                1380 - 22 * i,
                1,
                p("M0 0V-234L9 -244H31V0Z", P, 6) +
                  p("M11 -228L12 -63M18 -120V-39", N, 3, H),
              ),
            ),
        ),
      ) +
        p(
          "M-211 1317Q-16 1249 282 1350Q639 1516 875 1342Q1055 1212 1317 1353V1976H-211Z",
          I,
          4,
        ) +
        seq(23, (i) =>
          wheat(
            (i < 12 ? -164 : 431) + i * 34,
            1458 + 43 * cos(i * 3),
            1.25 + 0.3 * sin(7 * i),
            t,
            i,
          ),
        ) +
        p(
          "M-242 1341Q11 1328 359 1497Q726 1607 921 1401Q1097 1288 1351 1391V1960H-242Z",
          Y,
          7,
        ) +
        p(
          seq(
            60,
            (i) => `M${i * 26 - 227} ${f(1515 + 61 * sin(i * 0.1))}l-170 480`,
          ),
          N,
          3,
          I,
        ),
    );
    return hills + distance + field + near;
  }
  window.land6 = { plot, farm };
})();
