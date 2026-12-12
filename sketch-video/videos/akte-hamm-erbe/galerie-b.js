/* AKTE 10 · Accroche B · Le champ qu'il laisse au médecin.
 * Un seul plan continu, du dernier pas sur le chemin au bornage de la parcelle.
 * Temps de la prise b1 : 0–5,53 s. Coordonnées du dessin à l'échelle du plan large.
 */
(() => {
  "use strict";
  const gray = "#D9D9D1",
    soft = "#9A9A94",
    shade = "#777770",
    field = "#4A7C59";
  const pose = (t, keys) => {
    let i = keys.findIndex((k) => k[0] > t);
    if (i < 0) return keys.at(-1).slice(1);
    if (i === 0) return keys[0].slice(1);
    const [a, ...v] = keys[i - 1],
      [b, ...w] = keys[i];
    const p = ease(t, a, b - a);
    return v.map((x, k) => x + (w[k] - x) * p);
  };
  const hatched = (d, fill = W, sw = 4) => path(d, fill, sw) + path(d, H);
  function barn(t) {
    // Axe local de l'image au seuil de la grange. Tuiles et lucarne en relief.
    return (
      line("M-208 0 Q0 -5 212 1 M-159 9 l161 1", 3) +
      seq(3, (i) => {
        const u = (t * 0.49 + i / 3) % 1;
        return group(
          94 + u * 46,
          -191 - u * 68,
          0.5 + u,
          0,
          disc(0, 0, 14, W) +
            line("M-12 9 Q-24 -6 -5 -12 Q9 -21 14 -5", 2, soft),
          1 - u,
        );
      }) +
      paper7(78, -190, 30, 67, W, 4, 2) +
      paper7(74, -198, 39, 12, gray, 4, 2) +
      path("M-154 -2 L-154 -142 L-75 -210 L-2 -142 L149 -129 L149 0 Z", W, 4) +
      hatched("M-73 -217 L104 -211 L170 -128 L-2 -133Z", gray) +
      line(
        "M-172 -128 L-75 -218 L4 -125 M-152 -130 L-1 -129 M-150 -82 L145 -78 M-148 -129 L-98 -82 L-48 -127 L-4 -80 M-76 -206 L-77 -132 M-115 -170 L-35 -170 M-146 -67 L-148 -5 M-20 -123 L-21 -10 M-1 -122 L-2 -8",
        6,
      ) +
      paper7(-124, -77, 83, 74, Y, 4, 1) +
      line("M-83 -73 V-2 M-122 -70 L-86 -27 L-44 -71 M-120 -11 L-45 -8", 4) +
      seq(2, (i) =>
        group(
          23 + i * 64,
          -64,
          1,
          0,
          paper7(0, 0, 38, 43, P, 4, 2) + line("M19 1 V43 M0 20 H38", 3),
        ),
      ) +
      disc(-75, -154, 12, Y, 3) +
      seq(8, (i) =>
        line("M" + (-172 + i * 50) + " 7 l-2 -13 8 10 5 -10", 3, shade),
      )
    );
  }
  function wheat(x, y, s, t) {
    const a = 6 * sin(3 * t + x) + 4;
    return group(
      x,
      y,
      s,
      a,
      line(
        "M0 0 Q-10 -66 -2 -141 M-3 -39 Q-26 -80 -47 -68 M-4 -51 Q17 -101 31 -88",
        4,
      ) +
        seq(6, (i) =>
          group(
            -4,
            -77 - i * 11,
            1,
            i % 2 ? 34 : -32,
            path("M0 0 Q-13 -13 -1 -26 Q11 -16 0 0", Y, 2.4),
          ),
        ),
    );
  }
  function poplar(x, y, s, t) {
    return group(
      x,
      y,
      s,
      1.3 * sin(2.4 * t + x),
      path(
        "M-8 -15 Q-39 -24 -34 -69 Q-39 -119 -18 -164 Q-3 -203 14 -166 Q35 -128 29 -94 Q45 -12 -8 -15Z",
        P,
        3,
      ) +
        path("M-8 -17 Q-33 -23 -31 -84 Q-17 -111 -15 -157 Q-4 -80 -8 -17", H) +
        line(
          "M0 0 L-4 -123 M-4 -50 L17 -80 M-4 -82 L-17 -114 M-2 -99 L7 -122",
          3,
        ),
    );
  }
  function mill(t) {
    // Moulin sur la crête d'en face. Les ailes ne s'arrêtent jamais.
    return group(
      950,
      620,
      0.9,
      0,
      path("M-60 0 L-31 -166 H31 L58 0Z", W, 4) +
        path("M-60 0 L-31 -166 H-14 L-20 1Z", H) +
        path("M-48 -157 L1 -207 L49 -157Z", gray, 4) +
        paper7(5, -44, 27, 42, P, 3, 3) +
        rect(2, -93, 15, 23, I) +
        group(
          0,
          -153,
          1,
          16 * t + 24,
          seq(4, (i) =>
            group(
              0,
              0,
              1,
              90 * i,
              line("M0 0L1 -118", 5) +
                path("M0 -43 L1 -116 L25 -128 L22 -48Z", W, 3) +
                line("M0 -61 L22 -65 M0 -79 L24 -85 M0 -97 L24 -104", 2),
            ),
          ),
        ) +
        disc(0, -153, 11, Y, 4),
    );
  }
  function sky(t, z) {
    return group(
      25 * z,
      22 * z,
      1,
      0,
      group(
        543 + 8 * t,
        437,
        0.87,
        0,
        disc(0, 0, 63, Y) +
          line("M-49 -28 Q-35 -56 0 -57 M44 -38 L49 -31", 3, P),
        0.62,
      ) +
        seq(3, (i) =>
          group(
            -12 + 399 * i + t * 18,
            407 + i * 15,
            [1, 0.67, 0.95][i],
            0,
            path(
              "M-130 1 Q-129 -25 -96 -23 Q-79 -59 -49 -45 Q-22 -88 18 -59 Q37 -71 58 -41 Q100 -45 112 -14 Q122 -13 137 0 L-130 1Z",
              W,
              2.4,
              soft,
            ) +
              line(
                "M-55 -30 Q-72 -44 -84 -17 M-100 10 h122 M49 11h49",
                2,
                soft,
              ),
            0.69,
          ),
        ) +
        seq(4, (i) =>
          group(
            386 + 53 * i + 45 * t,
            357 + 22 * cos(1.7 * i) + 12 * sin(t * 3 + i),
            0.63 + 0.15 * cos(i),
            7,
            line(
              "M-28 " +
                (-8 - 13 * sin(9 * t + i)) +
                " Q-8 -8 0 4 Q10 -9 30 " +
                (-9 - 12 * sin(9 * t + i)),
              3.7,
            ),
          ),
        ) +
        group(
          0,
          0,
          1,
          0,
          mill(t) +
            path(
              "M-135 513 Q136 412 398 608 Q549 659 751 629 Q1010 533 1215 560 V785 H-135Z",
              P,
              3,
            ) +
            seq(8, (i) =>
              line(
                "M" +
                  (35 + i * 41) +
                  " 661 Q188 " +
                  (551 + i * 4) +
                  " -104 " +
                  (537 + i * 8),
                2.3,
                soft,
              ),
            ) +
            line("M-134 599 Q230 540 663 729 M612 670 Q903 525 1188 638", 3) +
            seq(6, (i) =>
              line(
                "M" +
                  (636 + i * 84) +
                  " 721 Q" +
                  (793 + i * 53) +
                  " 624 1059 " +
                  (618 + 10 * i),
                2,
                soft,
              ),
            ),
          0.6,
        ),
    );
  }
  function hill(t, z) {
    // Une même grange à colombages sur le chemin et dans la suite de l'épisode.
    return group(
      14 * z,
      25 * z,
      1,
      0,
      group(
        0,
        0,
        1,
        0,
        seq(7, (i) =>
          poplar(
            [11, 102, 151, 408, 659, 867, 1062][i],
            676 + 8 * sin(i),
            [1.13, 1.43, 0.94, 0.87, 1.06, 1.15, 0.84][i],
            t,
          ),
        ) +
          group(529, 704, 0.72, 0, barn(t)) +
          path(
            "M-125 702 Q123 654 384 698 Q609 730 960 677 L1178 650 V893 H-125Z",
            P,
            3.2,
          ) +
          line(
            "M-66 711 Q269 673 428 726 M516 720 Q807 743 1146 668 M450 709 Q530 724 366 835 M530 709 Q641 725 601 792",
            3,
          ) +
          seq(7, (i) =>
            line(
              "M" +
                (827 + 48 * i) +
                " 821 Q" +
                (773 + 42 * i) +
                " 737 763 " +
                (720 + 2 * i),
              2.1,
              soft,
            ),
          ),
        0.81,
      ) +
        group(
          0,
          785,
          1,
          0,
          seq(10, (i) =>
            group(
              166 * i - 138,
              -10 * sin(i * 0.88),
              1,
              0,
              path("M-13 -21 L-11 -144 L0 -154 L14 -146 L15 -18Z", W, 3) +
                path("M-11 -144 L-2 -147 L-2 -13 L-11 -13Z", H),
            ),
          ) +
            seq(2, (i) =>
              group(
                0,
                -122 + i * 61,
                1,
                0,
                path(
                  "M-138 1 Q281 -5 528 3 Q892 -6 1224 4 L1221 26 Q866 24 548 28 Q220 21 -138 28 Z",
                  P,
                  3.7,
                ) +
                  seq(9, (j) =>
                    group(
                      166 * j - 137,
                      11,
                      1,
                      0,
                      disc(0, 0, 3.7, I) +
                        line("M12 5 q48 -9 91 0 M103 -4 l28 1", 2, soft),
                    ),
                  ),
              ),
            ),
          0.8,
        ) +
        path("M-110 736 Q185 761 495 752 T1194 743 V959 H-110Z", P, 4) +
        seq(22, (i) =>
          line(
            "M" +
              (i * 51 - 20) +
              " " +
              (759 + 7 * sin(i * 7)) +
              " l-8 -17 l13 10 l3 -20 l6 21 l11 -11",
            2.5,
            shade,
          ),
        ) +
        seq(35, (i) =>
          line(
            "M" +
              (((371 * i) % 1200) - 54) +
              " " +
              (789 + ((i * 29) % 117)) +
              " q24 -4 42 -2",
            2,
            soft,
          ),
        ),
    );
  }
  function ground(t) {
    const grass =
      "M-97 927 Q177 879 537 923 Q878 889 1185 935 L1193 1492 L-95 1492Z";
    return (
      path(grass, P, 3.8) +
      group(0, 0, 1, 0, path(grass, field), 0.056) +
      seq(16, (i) => {
        const x = 130 + i * 54,
          j = x - 513;
        const X = x + j * 0.99;
        return (
          line(
            "M" + x + " 930 Q" + (x + 0.5 * j - 19) + " 1165 " + X + " 1482",
            3.3,
            field,
          ) +
          line(
            "M" +
              (x + 10) +
              " 941 Q" +
              (x + 0.49 * j) +
              " 1165 " +
              (X + 16) +
              " 1460",
            1.8,
            soft,
          ) +
          seq(6, (n) => {
            const f = (n + 0.67 + 0.3 * cos(i * 27)) / 6;
            return group(
              x + f * j - 31 * f * (1 - f),
              930 + 550 * f,
              0.45 + 0.64 * f,
              6 * sin(3 * t + i + n),
              line(
                "M0 0 q-6 -15 -21 -16 M-1 -1 q9 -24 20 -22 M1 0 l-4 -28",
                3.3,
                field,
              ),
            );
          })
        );
      })
    );
  }
  function crossing(t) {
    // Le talon se pose avant l'arrêt du buste. Il se retourne vers le champ
    // avant de tendre le bras, le regard du médecin suit sa main avec retard.
    const u = lin(t, 0, 0.79),
      v = lin(t, 0, 0.95);
    const x = 273 + 62 * (2 * u - u * u),
      X = 795 - 61 * (2 * v - v * v);
    const stop = ease(t, 0.28, 0.45),
      wait = ease(t, 0.38, 0.52);
    const left = Persona.mix(
      Persona.Pose.walk(0.03 + u * 0.48),
      Persona.Pose.stand,
      stop,
    );
    const right = Persona.mix(
      Persona.Pose.walk(0.51 + v * 0.54),
      Persona.Pose.stand,
      wait,
    );
    const [a, b, c, h, f, look] = pose(t, [
      [0, 5, 14, -7, 0, 6, 0],
      [0.65, 7, 25, -10, -6, 3, -0.17],
      [0.95, -14, 49, -8, -4, 1, -0.18],
      [1.32, 54, 49, -23, 10, 5, 0.79],
      [1.69, 73, -3, -19, 8, 7, 0.87],
      [2.28, 62, 4, -12, 6, 6, 0.83],
      [2.78, 59, 9, -14, -7, 2, -0.12],
      [3.52, 17, 17, -16, -4, 3, -0.06],
      [4.1, 14, 31, -12, 4, 4, 0.72],
      [4.54, 39, 36, -16, 10, 7, 0.79],
      [5.53, 8, 14, -12, -6, 3, -0.06],
    ]);
    const [A, B, C, Hd, F, L] = pose(t, [
      [0, 3, 7, -13, 0, 4, 0.17],
      [0.92, 12, 23, -10, 5, 1, 0.08],
      [1.23, 7, 21, -10, -4, 4, 0.1],
      [1.74, 9, 10, -11, 11, 8, 0.99],
      [2.25, 10, 16, -14, 8, 9, 0.89],
      [2.34, 8, 17, -8, 10, 7, 0.97],
      [2.94, 40, 82, -31, -6, -7, 0.83],
      [3.16, 30, 112, -23, 7, 3, 0.86],
      [3.67, 28, 119, -12, -3, 1, 0.04],
      [4.04, 21, 81, -14, 1, 3, 0.1],
      [4.37, 34, 98, -17, 9, 10, 0.89],
      [4.98, 32, 104, -12, 7, 7, 0.85],
      [5.53, 23, 54, -8, -7, 0, 0.05],
    ]);
    const shadow = (x, y) =>
      group(
        x,
        y,
        1,
        0,
        path("M-107 -1 Q-58 -16 123 -4 Q75 18 -107 -1Z", H),
        0.55,
      );
    return (
      shadow(x, 876) +
      shadow(X, 867) +
      play7("PAT1", t, x, 876 - 363 * 1.09, 1.09, 1, {
        ...Persona.mix(left, { ...left, armR: [a, b], armL: [c, 17] }, stop),
        view: "three-quarter",
        torsoLean: f,
        headTilt: h,
        look2: [0.78, look],
        blink:
          pulse(t, 0.87, 0.16) + pulse(t, 2.52, 0.17) + pulse(t, 4.02, 0.16),
        gestureR: "point",
        expr: t < 0.74 ? "calm" : "smile",
        talk:
          ease(t, 0.71, 0.22) *
          (1 - ease(t, 1.73, 0.16)) *
          (0.4 + 0.24 * sin(t * 25) + 0.12 * sin(t * 13)),
      }).svg +
      play7("MED", t, X, 867 - 363 * 1.15, 1.15, -1, {
        ...Persona.mix(right, { ...right, armR: [A, B], armL: [C, 16] }, wait),
        view: "three-quarter",
        torsoLean: F,
        headTilt: Hd,
        look2: [0.68, L],
        blink:
          pulse(t, 0.67, 0.19) +
          pulse(t, 1.5, 0.15) +
          pulse(t, 3.54, 0.18) +
          pulse(t, 4.99, 0.16),
        expr:
          t < 1.53
            ? "smile"
            : t < 2.61
              ? "focused"
              : t < 3.51
                ? "shock"
                : "worried",
      }).svg +
      group(
        884,
        398,
        pulse(t, 2.58, 0.65),
        19,
        line("M-16 0 l-4 -28 M3 6 l16 -35 M13 16 l23 -12", 6),
      )
    );
  }
  function stake(t, x, y, size, delay, id) {
    const u = t - delay;
    if (u < 0) return "";
    const fall = lin(u, 0, 0.136) ** 2,
      jolt = pulse(u, 0.135, 0.18);
    return (
      group(
        x,
        y - 142 * (1 - fall) + 5 * jolt,
        size,
        (1 - fall) * 17 - 3 * jolt,
        path("M-10 -119 L9 -122 L11 -12 L0 2 L-9 -11Z", W, 4) +
          path("M1 -119 L10 -122 L10 -11 L0 0Z", H) +
          line("M-11 -98 L9 -99 M-9 -53 L8 -54", 3) +
          group(
            8,
            -117,
            1,
            6 * sin(10 * t + id) - 8 * jolt,
            path(
              "M0 0 Q17 -8 34 -2 L62 -4 L43 12 L59 25 Q40 29 28 22 Q16 19 0 25Z",
              Y,
              3,
            ) + line("M1 0 V27 M10 8 l15 -1", 2),
          ),
        ease(u, 0, 0.053),
      ) +
      group(
        x,
        y,
        size,
        0,
        seq(6, (i) =>
          group(
            0,
            0,
            1,
            -70 + 28 * i,
            disc(0, -10 - 52 * lin(u, 0.13, 0.29), 3 + (i % 3), I),
          ),
        ),
        pulse(u, 0.12, 0.29),
      )
    );
  }
  function survey(t) {
    if (t < 1.62) return "";
    const plot = "M222 955 Q540 946 829 955 L997 1358 Q527 1364 74 1353Z";
    const p = ease(t, 1.76, 0.735);
    return (
      group(0, 0, 1, 0, path(plot, field), 0.12 * p) +
      (p > 0 ? line(plot, 19, I, p) + line(plot, 13, Y, p) : "") +
      stake(t, 222, 955, 0.74, 1.63, 1) +
      stake(t, 829, 955, 0.77, 1.86, 2) +
      stake(t, 997, 1358, 1.08, 1.97, 3) +
      stake(t, 74, 1353, 1.05, 2.16, 4)
    );
  }
  function price(t) {
    // L'écriteau arrive sur le prix. Au mot suivant une planchette tombe
    // derrière la première et se rattrape par ses deux ficelles.
    if (t < 2.46) return "";
    const k = spring(t, 2.46, 0.56),
      drop = spring(t, 4.12, 0.64);
    const j = sin(23 * (t - 4.1)) * (1 - ease(t, 4.13, 0.77)) * drop;
    return group(
      526,
      1319,
      k,
      -1.7 + 12 * (1 - k) + 1.4 * j,
      path("M-149 -3 Q-68 -22 149 0 Q63 23 -149 -3Z", H) +
        path("M-25 -5 L-23 -402 L19 -405 L24 -4Z", P, 5) +
        path("M7 -403 L19 -403 L23 -4 L6 -5Z", H) +
        line("M-13 -87 L-12 -13 M-5 -56 L-7 -26", 2, shade) +
        group(
          0,
          -295 + 152 * drop,
          1,
          2 + 4 * j,
          seq(2, (i) =>
            group(
              i ? 132 : -132,
              0,
              1,
              0,
              line("M0 -119 Q-6 -75 1 -40", 8) +
                line("M0 -119 Q-6 -75 1 -40", 3, P),
            ),
          ) +
            paper7(-187, -64, 380, 138, I, 3, 7) +
            paper7(-191, -71, 380, 138, W, 5, 7) +
            type("2,3 ha", 1, 35, 100, I, 291, "Kalam", 700) +
            disc(-160, -8, 6, gray, 3) +
            disc(158, -8, 6, gray, 3),
          ease(t, 4.12, 0.08),
        ) +
        paper7(-312, -401, 648, 194, I, 6, 8) +
        paper7(-320, -410, 648, 194, Y, 6, 8) +
        line("M-293 -393 L281 -395 M-282 -232 L248 -231", 2) +
        type("250.000 €", 1, -263, 129, I, 548, "Kalam", 700) +
        seq(2, (i) =>
          group(
            i ? 297 : -288,
            -313,
            1,
            0,
            disc(0, 0, 9, W, 4) + line("M-4 4L4 -4", 2),
          ),
        ) +
        line(
          "M-91 -1 l-8 -35 18 23 10 -32 3 28 M55 -11 l15 -34 3 29 19 -16",
          4,
          field,
        ),
    );
  }
  window.rural7 = { sky, hill, barn, wheat, ground, crossing, survey, price };
  window.hookB = (t) => {
    // Le travelling est conduit par le bras, puis l'œil est guidé le long des sillons.
    const open = ease(t, 1.28, 1.03),
      z = 1 - open,
      drift = ease(t, 2.48, 3.36);
    const zoom = 1 + 0.33 * z + 0.21 * ease(t, 0, 1.2) * z + 0.032 * drift;
    const scene =
      sky(t, z) +
      hill(t, z) +
      ground(t) +
      crossing(t) +
      survey(t) +
      price(t) +
      seq(9, (i) =>
        wheat(
          (i < 4 ? 12 : 932) + i * 17,
          1467 + 14 * cos(i),
          0.87 + 0.34 * sin(17 * i),
          t,
        ),
      ) +
      seq(5, (i) =>
        wheat(
          85 + 906 * (i % 2) + 18 * i + 73 * z,
          956 + 7 * sin(i),
          0.61 + 0.16 * sin(i * 3),
          t,
        ),
      );
    return (
      '<defs><clipPath id="pan-farm-b">' +
      rect(0, 309, 1080, 1142, W) +
      "</clipPath></defs>" +
      '<g clip-path="url(#pan-farm-b)">' +
      group(
        540 + 12 * z - 12 * drift,
        876 + 328 * z,
        zoom,
        0,
        group(-540, -876, 1, 0, scene),
      ) +
      "</g>"
    );
  };
})();
