/* AKTE 10 · La ferme, la place vide, la tasse (5,55 → 21,03 s)
 * Micro-décor récurrent : la même grange à colombages, vue depuis le champ,
 * depuis la table et sur le papier que la dame examine.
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
  function landscape(t) {
    const pan = ease(t, 5.55, 2.38);
    return (
      group(
        18 - 26 * pan,
        0,
        1,
        0,
        group(
          16 * pan,
          0,
          1,
          0,
          group(
            598,
            642,
            1,
            0,
            disc(0, 0, 58, Y) + line("M-43 0 Q-38 -36 2 -43", 3, P),
            0.57,
          ) +
            seq(2, (i) =>
              group(
                64 + i * 628 + 50 * pan,
                604 + 15 * i,
                0.95,
                0,
                path(
                  "M-100 0 Q-96 -27 -59 -22 Q-28 -73 15 -34 Q53 -50 72 -16 Q102 -19 106 -2Z",
                  W,
                  2,
                  soft,
                ) + line("M-53 10 h95 M29 -17 q-31 -28 -55 -8", 2, soft),
              ),
            ) +
            path(
              "M2 735 Q199 622 482 771 Q709 658 1030 712 V1025 H2Z",
              P,
              3,
              soft,
            ) +
            seq(6, (i) =>
              line(
                "M" +
                  (67 + i * 65) +
                  " 830 Q222 " +
                  (729 + i * 7) +
                  " 8 " +
                  (752 + i * 9),
                2.1,
                soft,
              ),
            ) +
            seq(6, (i) =>
              poplar(
                [79, 137, 568, 596, 938, 983][i],
                835 + 17 * cos(i),
                [0.96, 0.79, 0.78, 0.9, 0.95, 1.35][i],
                t,
              ),
            ),
          0.72,
        ) +
          path(
            "M-41 858 Q294 744 587 835 Q763 822 1060 907 V1030 H-41Z",
            P,
            3,
          ) +
          group(767, 874, 0.97, 0, barn(t)) +
          line(
            "M-21 879 Q419 799 628 946 M562 893 Q772 841 1036 939 M-15 960 Q453 883 625 992",
            4,
            shade,
          ) +
          seq(7, (i) =>
            line(
              "M" +
                (369 + i * 56) +
                " 980 Q641 " +
                (943 - i * 7) +
                " " +
                (682 + i * 56) +
                " 894",
              2,
              field,
            ),
          ) +
          path("M-31 985 Q302 922 641 1002 T1023 977 V1040 H-31Z", P, 0) +
          line("M-31 985 Q302 922 641 1002 T1023 977", 3, shade) +
          seq(19, (i) =>
            line(
              "M" +
                i * 53 +
                " " +
                (980 + 26 * sin(i * 0.43 - 3)) +
                " l-8 -14 l12 8 6 -14",
              2.5,
              shade,
            ),
          ) +
          seq(3, (i) =>
            group(
              85 + i * 58 + 80 * pan,
              578 - 14 * sin(i * 2) + 11 * cos(t * 4 + i),
              0.81,
              0,
              line(
                "M-24 " +
                  (-11 - 10 * sin(t * 9 + i)) +
                  " Q-7 -12 0 4 Q10 -12 23 " +
                  (-12 - 10 * sin(t * 9 + i)),
                4,
              ),
            ),
          ),
      ) +
      seq(24, (i) =>
        line(
          "M" +
            (46 + ((i * 344) % 928)) +
            " " +
            (1032 + ((i * 89) % 178)) +
            " q30 -5 61 0",
          2,
          gray,
        ),
      ) +
      line("M-43 1230 Q503 1223 1036 1232 M213 1242 L641 1238", 4) +
      seq(21, (i) =>
        line(
          "M" +
            (26 + i * 48) +
            " " +
            (1290 + 24 * sin(i * 13)) +
            " l-12 -22 20 19 6 -18",
          3,
          shade,
        ),
      ) +
      group(
        0,
        0,
        1,
        0,
        seq(3, (i) =>
          group(
            592 + i * 154,
            923 + i * 15,
            1,
            0,
            hatched("M-18 280 L-17 1 L0 -10 L18 2 L19 279Z", P) +
              line("M-14 3 H16 M-6 26 Q-4 93 -8 181", 2),
          ),
        ),
      ) +
      seq(2, (i) =>
        group(
          562,
          929 + i * 106,
          1,
          5,
          path("M0 0 L381 -6 L379 37 L0 38Z", W, 4) +
            line(
              "M15 27 Q76 19 186 24 M117 10 L221 8 M266 24 L345 25",
              2,
              soft,
            ) +
            seq(3, (j) => disc(30 + j * 155, 16, 5, I)),
        ),
      )
    );
  }
  function gate(t) {
    // b3. Trois pas vers la barrière. La main devance le corps, ralentit
    // et reste plantée pendant l'expiration. Le regard monte vers la grange.
    const u = lin(t, 5.55, 1.29),
      stop = ease(t, 6.45, 0.39),
      grab = ease(t, 6.43, 0.54);
    const step = Persona.mix(
      Persona.Pose.walk(u * 1.41),
      Persona.Pose.stand,
      stop,
    );
    const x = 181 + 249 * u + 8 * sin(5.64 * PI * u) * (1 - stop);
    const s = 1.44;
    const hand = stop > 0 ? [(584 - x) / s, -205] : null;
    const p = play7("PAT1", t, x, 1227 - 363 * s, s, 1, {
      ...step,
      view: "side",
      expr: t < 7.24 ? "focused" : "smile",
      headTilt: 6 - 15 * ease(t, 6.83, 0.5) + 3 * pulse(t, 7.53, 0.47),
      torsoLean: 6 + 4 * grab - 8 * ease(t, 7.07, 0.6),
      blink: pulse(t, 6.61, 0.14) + pulse(t, 7.39, 0.23),
      look2: [0.78, 0.53 - 0.93 * ease(t, 6.69, 0.2)],
      reachR: hand && [
        37 + grab * (hand[0] - 37),
        -177 - 28 * grab - 26 * sin(PI * grab),
      ],
      bendR: 1,
    });
    return (
      landscape(t) +
      group(x, 1226, 1, 0, path("M-112 0 Q-21 -8 135 0 Q16 26 -112 0Z", gray)) +
      p.svg +
      seq(6, (i) =>
        wheat(
          (i < 3 ? 133 : 605) + i * 28 - 41 * u,
          1251 + 9 * cos(i),
          0.72 + 0.21 * sin(i * 2),
          t,
        ),
      ) +
      seq(3, (i) => line("M" + (270 + i * 97) + " 1266 q21 -2 72 0", 2, soft))
    );
  }
  function windowView(t) {
    return group(
      446,
      589,
      1,
      0,
      paper7(0, 0, 309, 293, P, 5, 4) +
        paper7(15, 15, 279, 252, W, 3, 2) +
        group(162, 217, 0.59, 0, barn(t)) +
        seq(4, (i) =>
          line("M" + (29 + 41 * i) + " 251 q71 -25 130 -17", 2, field),
        ) +
        line("M18 72 H290 M158 16 V72 M22 82 l56 -49 M32 96 l71 -57", 4, gray) +
        paper7(-22, 274, 350, 28, W, 5, 4) +
        group(
          32,
          10,
          1,
          1.4 * sin(t * 2.6),
          hatched("M-32 -9 H53 Q51 88 -6 157 Q33 222 26 256 L-37 261Z", P) +
            line("M17 7 Q6 119 -11 140 M-16 240 Q-21 207 -8 183", 3) +
            paper7(-34, 144, 46, 22, Y, 3, 3),
        ),
    );
  }
  function seat(x, y) {
    return group(
      x,
      y,
      1,
      0,
      path(
        "M-107 319 L-121 13 Q-122 -41 2 -43 Q110 -43 119 -7 L106 306Z",
        P,
        5,
      ) +
        seq(5, (i) => paper7(-93 + i * 41, 23, 21, 260, W, 3, 4)) +
        line("M-118 6 Q0 -15 118 4 M-112 13 Q-29 1 43 7", 3),
    );
  }
  function table() {
    return (
      path("M148 1102 Q391 1098 897 1107 L965 1223 L88 1219Z", W, 4) +
      hatched("M89 1220 L964 1223 L961 1256 Q535 1252 91 1251 Z", P) +
      line(
        "M193 1129 Q330 1120 460 1128 M527 1192 Q572 1189 842 1194 M110 1206 L453 1205 M603 1210 L706 1212",
        3,
        gray,
      ) +
      seq(2, (i) => paper7(124 + 746 * i, 1253, 53, 111, W, 5, 3))
    );
  }
  // Petit imprimé pliable. Deux ailes se referment à mesure qu'il le repousse.
  function brochure(fold) {
    return group(
      2,
      0,
      1,
      0,
      paper7(0, -183, 172, 221, W, 4, 4) +
        line("M10 -168 H164", 9, Y) +
        path("M17 -55V-124H73V-153H145V-53Z", P, 4) +
        seq(6, (i) =>
          paper7(
            29 + (i % 3) * 37,
            -113 + 28 * Math.floor(i / 3),
            18,
            18,
            W,
            2,
            1,
          ),
        ) +
        path("M73 -139H90V-154H107V-139H124V-124H107V-110H90V-124H73Z", Y, 3) +
        line("M19 -33 H114 M22 -17 L91 -16 M22 7 L145 6", 5, soft) +
        group(
          133,
          -28,
          1,
          6,
          line("M-21 -8 Q-24 -36 -1 -32 Q11 -30 11 -18 L10 54", 7),
        ) +
        '<g transform="scale(' +
        (0.82 - 1.82 * fold) +
        ' 1)">' +
        hatched("M-114 -202 L0 -182 L0 39 L-114 19Z", P, 4) +
        line("M-96 -55 L-25 -45 M-92 -35 L-45 -28 M-95 -16 L-33 -8", 4, soft) +
        disc(-59, -121, 32, W, 3) +
        line("M-57 -139V-102 M-75 -121H-39", 9, Y) +
        "</g>",
    );
  }
  function mug(t, x, y, a, opacity = 1) {
    return group(
      x,
      y,
      1,
      a,
      line("M-47 -24 C-121 -51 -103 20 -41 21", 24, I) +
        line("M-47 -24 C-121 -51 -103 20 -41 21", 14, W) +
        path("M-63 -39 L-52 15 Q-44 39 -24 42H23Q49 40 56 13L62 -39Z", W, 6) +
        path("M-58 -19 Q1 -7 59 -19L54 6 Q-9 14 -54 4Z", Y, 3) +
        path("M-62 -40 C-49 -64 51 -63 62 -40 C52 -15 -56 -20 -62 -40Z", P, 5) +
        path("M-51 -36 Q6 -57 53 -36 Q22 -24 -51 -36Z", shade) +
        seq(2, (i) => {
          const u = (t * 1.14 + 0.48 * i) % 1;
          return group(
            -20 + 41 * i,
            -61 - u * 51,
            1,
            -a,
            line(
              "M0 0 q" + (-18 + 6 * sin(8 * t + i * 3)) + " -18 -3 -28 t1 -28",
              5,
              soft,
            ),
            sin(PI * u) * opacity,
          );
        }),
    );
  }
  function kitchen(t) {
    // Le lambris, le balancier et les herbes suspendues donnent une mesure du temps.
    return group(
      0,
      0,
      1,
      0,
      seq(13, (i) => paper7(45 + 76 * i, 991, 73, 338, P, 2, 2)) +
        paper7(37, 967, 981, 25, W, 3, 1) +
        line("M49 981 H1007", 2, soft) +
        group(
          884,
          684,
          1,
          0,
          paper7(-50, -6, 100, 161, P, 3, 23) +
            paper7(-36, 3, 72, 136, W, 3, 22) +
            group(
              0,
              0,
              1,
              10 * sin(4 * t),
              line("M0 0 V108", 5) + disc(0, 109, 20, Y, 3),
            ) +
            disc(0, 0, 79, P, 4) +
            disc(0, 0, 67, W, 3) +
            seq(12, (i) => group(0, 0, 1, i * 30, line("M0 -49 V-58", 3))) +
            line("M-21 -31 L0 0 L34 -21", 5) +
            group(0, 0, 1, 6 * t, line("M0 14 V-42", 2.4, soft)) +
            disc(0, 0, 5, I),
        ) +
        group(
          111,
          556,
          0.69,
          3 * sin(t * 2.7),
          line("M0 -65 V113 M-6 69 Q-39 100 -36 187 M4 68 Q48 127 36 179", 4) +
            seq(7, (i) =>
              group(
                0,
                77,
                1,
                -29 + 10 * i,
                path("M0 0 Q-34 61 1 124 Q28 70 0 0Z", W, 3) +
                  line("M0 0 V109", 2, soft),
              ),
            ) +
            paper7(-17, 62, 34, 24, Y, 3, 5),
        ),
      0.58,
    );
  }
  function supper(t) {
    // b3-b4. La caméra laisse d’abord vivre la chaise vide. Il inspecte la
    // brochure en la remontant, secoue deux fois la tête et referme le dépliant.
    // Les yeux reviennent sur la grange AVANT le geste qui la désigne.
    const [hx, hy, tilt, lean] = pose(t, [
      [8.05, 375, 1077, -3, -1],
      [8.65, 392, 1086, 3, -2],
      [9.18, 397, 1089, 8, 1],
      [9.62, 477, 1095, 9, 6],
      [10.13, 488, 1003, 8, 2],
      [10.55, 463, 978, 2, -3],
      [11.27, 485, 993, 4, -3],
      [11.66, 457, 981, 1, -1],
      [12.1, 564, 1105, -5, 7],
      [12.35, 524, 1033, -9, 6],
      [12.73, 517, 856, -5, 8],
      [13.07, 528, 882, -2, 7],
      [13.52, 426, 1080, -3, 1],
      [14.09, 402, 1082, -5, -3],
      [14.72, 436, 1087, -1, 0],
      [15.1, 424, 1084, 6, 0],
      [15.67, 502, 1022, 9, 5],
      [16.02, 501, 1038, 8, 6],
      [16.28, 486, 1050, 5, 4],
      [16.68, 332, 898, 8, 1],
      [17.04, 329, 884, 1, 1],
      [17.36, 347, 941, -2, -2],
      [17.91, 413, 1059, -7, -3],
    ]);
    const no = pulse(t, 10.35, 0.96),
      sip = ease(t, 16.3, 0.46) - ease(t, 16.98, 0.49);
    const gaze = pose(t, [
      [8.09, 0.93, 0.35],
      [8.95, 0.77, 0.44],
      [9.17, 0.54, 0.91],
      [10.1, 0.88, 0.61],
      [11.77, 0.68, 0.74],
      [12.18, 0.92, -0.31],
      [13.5, 0.92, -0.44],
      [14.3, 0.82, -0.09],
      [14.93, 0.79, 0.69],
      [16.33, 0.62, 0.91],
      [16.9, 0.13, 0.61],
      [17.3, 0.82, 0.16],
    ]);
    const s = 1.77,
      x = 290,
      y = 775;
    const seated = play7("PAT1", t, x, y, s, 1, {
      expr:
        t < 9.5
          ? "sad"
          : t < 10.31
            ? "focused"
            : t < 12.08
              ? "worried"
              : sip > 0.61
                ? "kiss"
                : t < 14.39
                  ? "calm"
                  : "smile",
      headTilt: tilt + no * 9 * sin(17 * t),
      torsoLean: lean,
      look2: [gaze[0] - 0.97 * no * (0.5 + 0.5 * cos(17 * t)), gaze[1]],
      blink:
        pulse(t, 8.85, 0.21) +
        pulse(t, 10.64, 0.18) +
        pulse(t, 12.09, 0.16) +
        pulse(t, 14.61, 0.14) +
        sip * 0.95,
      bendR: 1,
      reachR: [(hx - x) / s, (hy - y) / s - 363],
      armL: [-11 - 8 * no, 12 + 6 * no],
    });
    const [rx, ry] = seated.handR;
    let art =
      kitchen(t) + windowView(t) + seat(281, 910) + seat(806, 910) + seated.svg;
    if (t >= 13.46) {
      // b5. Arrivée par la droite avec une main stable sous le bol.
      // L’anse fait face au fermier. Pause commune de 0,28 s sur le transfert.
      const [wx, wy, l, angle, cx, cy] = pose(t, [
        [13.46, 1094, 748, 3, 7, 921, 971],
        [13.95, 941, 726, 4, 4, 774, 957],
        [14.49, 792, 723, 0, 3, 642, 970],
        [14.81, 791, 715, -3, -6, 639, 974],
        [15.3, 778, 722, 4, 6, 597, 973],
        [15.76, 768, 724, 7, 7, 578, 1025],
        [16.02, 770, 725, 7, 9, 578, 1038],
        [16.26, 770, 711, 4, 3, 666, 1058],
        [16.62, 766, 706, 1, -4, 712, 1098],
        [17.22, 768, 719, 3, 1, 733, 1092],
        [17.92, 758, 725, 7, 5, 699, 1091],
      ]);
      const ws = 1.83;
      const lady = play7("BEK", t, wx, wy, ws, -1, {
        expr: t < 14.72 ? "focused" : "smile",
        headTilt: angle,
        torsoLean: l,
        reachR: [(cx + 32 - wx) / ws, (cy + 39 - wy) / ws - 363],
        bendR: 1,
        look2: [
          0.78,
          0.82 - 0.65 * pulse(t, 14.38, 0.75) - 0.55 * ease(t, 16.24, 0.4),
        ],
        armL: [-12, -6],
        blink:
          pulse(t, 14.28, 0.19) + pulse(t, 16.18, 0.19) + pulse(t, 17.25, 0.18),
      });
      const follow = ease(t, 15.72, 0.24);
      art += lady.svg;
      art +=
        table() +
        group(
          675,
          1164,
          0.94,
          10,
          '<g transform="scale(1 .18)">' + brochure(1) + "</g>",
        );
      const rot = -19 * sip + 3 * pulse(t, 16.18, 0.56),
        r = (rot * PI) / 180;
      art +=
        mug(
          t,
          cx + (rx + 77 * cos(r) - cx) * follow,
          cy + (ry + 77 * sin(r) - cy) * follow,
          rot,
          1 - sip,
        ) + group(0, 0, 1, 0, seated.layer("handR"), ease(t, 15.46, 0.17));
    } else {
      art += table();
      const grip = ease(t, 9.43, 0.25),
        discard = ease(t, 11.8, 0.34);
      const open = ease(t, 9.55, 0.46) - ease(t, 11.74, 0.35);
      const height = 0.18 + 0.82 * open;
      // L'arête gauche reste sous le pouce jusqu'à la fin du pliage.
      const fold = ease(t, 11.23, 0.56);
      const thumb = 77 - 83 * Math.min(1, (fold * 1.82) / 0.82);
      const startX = 517 + (rx + thumb - 517) * grip,
        startY = 1155 + (ry - 1155) * grip;
      art +=
        group(
          startX + (675 - startX) * discard,
          startY + (1164 - startY) * discard,
          0.94,
          4 - 11 * open + 6 * discard,
          '<g transform="scale(1 ' + height + ')">' + brochure(fold) + "</g>",
        ) + group(0, 0, 1, 0, seated.layer("handR"), grip * (1 - discard));
    }
    return art;
  }
  function inheritance(t) {
    // Raccord de mouvement par le regard de la dame. Dans un second temps
    // elle déplie l'acte des deux mains, suit sa ligne puis s'arrête sur le sceau.
    const open = ease(t, 17.45, 0.84),
      surprise = pulse(t, 18.48, 0.61);
    const y = 1088 - 69 * open + 36 * ease(t, 19.01, 0.71) + 6 * cos(t * 4);
    const [x0, tilt, lean] = pose(t, [
      [17.32, 607, 4, 7],
      [17.82, 541, 9, 4],
      [18.45, 513, 10, 5],
      [18.83, 515, -6, -2],
      [19.32, 525, 6, 0],
      [20.1, 527, 9, 1],
      [20.74, 522, -2, -2],
    ]);
    const s = 2.08,
      w = 101 + 137 * open;
    const actor = play7("BEK", t, x0, 751, s, 1, {
      view: "front",
      expr: t < 18.6 ? "focused" : t < 19.23 ? "shock" : "worried",
      torsoLean: lean,
      headTilt: tilt,
      look2: [
        0.78 * cos(t * 7.7) * (1 - ease(t, 18.69, 0.2)) +
          0.72 * (1 - ease(t, 20.36, 0.3)),
        0.97 - 0.87 * ease(t, 20.3, 0.4),
      ],
      blink:
        pulse(t, 18.26, 0.19) + pulse(t, 19.16, 0.22) + pulse(t, 20.37, 0.19),
      reachL: [(-w + 531 - x0) / s, (y + 94 - 751) / s - 363],
      bendL: -1,
      reachR: [(w + 531 - x0) / s, (y + 94 - 751) / s - 363],
      bendR: 1,
    });
    const [lx, ly] = actor.handL,
      [rx, ry] = actor.handR;
    const deed = group(
      lx - 18,
      ly - 128,
      1,
      0,
      '<g transform="scale(' +
        (rx - lx + 36) / 510 +
        ' 1)">' +
        path(
          "M0 -52 Q122 -78 251 -42 Q372 -73 510 -55 L508 206 Q386 184 253 215 Q114 192 3 202Z",
          W,
          6,
        ) +
        path("M226 -46 L251 -42 L253 215 L227 209Z", H) +
        line("M251 -42 L253 215", 4) +
        group(125, 104, 0.55, 0, barn(t)) +
        line(
          "M29 135 L215 135 M30 158 L158 158 M286 -6 L473 -10 M281 23 H451 M278 52 L462 49",
          6,
          gray,
        ) +
        line(
          "M293 109 q65 -81 33 -14 t15 -2 q36 -34 22 17 l34 -17 M281 134 L382 135",
          5,
        ) +
        group(
          407,
          113,
          1 + 0.12 * surprise,
          12,
          path("M-28 33 L-31 86 L2 64 L28 86 L21 28Z", Y, 5) +
            disc(0, 0, 47, Y, 5) +
            disc(0, 0, 37, W, 3) +
            type("§", 0, 16, 50, I, 50, "Kalam", 700),
        ) +
        "</g>",
    );

    return (
      group(0, 0, 1, 0, kitchen(t), 0.4) +
      group(527, 906, 1, 0, disc(0, 0, 329, Y), 0.15) +
      actor.svg +
      table() +
      deed +
      actor.layer(["handL", "handR"]) +
      ticks(788, 642, 0.85 * surprise, 36)
    );
  }
  window.home7 = { windowView, seat, table, mug, kitchen };
  window.farm7 = (t) => {
    const art = t < 8.095 ? gate(t) : t < 17.404 ? supper(t) : inheritance(t);
    // Fenêtre de cadrage : seuls les décors peuvent entrer et sortir du dessin.
    return (
      '<clipPath id="farm-box"><rect x="57" y="520" width="933" height="815"/></clipPath><g clip-path="url(#farm-box)">' +
      art +
      "</g>"
    );
  };
})();
