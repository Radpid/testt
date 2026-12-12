// Le dessin du plan précède le champ. La main du patient tient le bord de
// la feuille. L'index du médecin suit la limite sans se confondre avec lui.
(() => {
  const { sky, hill, wheat, ground, survey, price, crossing } = rural7;
  const { faces } = comic7;
  function corn(t, y, width = 1) {
    return seq(21, (i) =>
      wheat(
        (i < 11 ? -52 : 720) + i * 21,
        y + 77 * cos(i * 3),
        width * (1.09 + 0.33 * sin(i * 7)),
        t,
      ),
    );
  }
  function hedge(t) {
    const grass = path("M-42 1548Q391 1508 1134 1558V2087H-42Z", P, 4);
    return (
      grass +
      group(
        0,
        0,
        1,
        0,
        seq(37, (i) =>
          line(
            "M" +
              (((i * 71) % 1160) - 20) +
              " " +
              (1634 + ((i * 137) % 314)) +
              "l-9 -18 13 10 5 -19 6 22 17 -16",
            3,
            grey7,
          ),
        ),
        0.69,
      ) +
      corn(t, 1829, 1.51) +
      corn(t + 0.42, 1977, 1.46)
    );
  }
  function fence(t) {
    const slat = (i) =>
      group(
        0,
        1331 + 267 * i,
        1,
        0,
        paper7(-50, 0, 1200, 93, soft7, 5, 4) +
          rect(-40, 2, 1180, 88, hatch7) +
          seq(7, (j) =>
            group(
              -121 + j * 199,
              45,
              1,
              0,
              disc(0, 0, 6, I) +
                line("M17 0q68 -19 142 -8M23 15q71 4 114 -6", 3, grey7),
            ),
          ),
      );
    return (
      hedge(t) +
      seq(3, (i) =>
        group(
          120 + i * 428,
          1520,
          1,
          0,
          path("M-34 310L-38 -220L0 -256L38 -224L35 312Z", W, 5) +
            line("M-13 296V-210 M-19 -200L-4 -220", 3, grey7),
        ),
      ) +
      slat(0) +
      slat(1) +
      corn(t, 1721, 1.46) +
      corn(t + 0.7, 1908, 1.57)
    );
  }
  function scene(t) {
    const lean = ease(t, 0.06, 0.65),
      offer = ease(t, 0.42, 0.71),
      inspect = ease(t, 0.72, 0.69);
    const bg = group(
      0,
      0,
      1,
      0,
      group(
        542 + 12 * lean,
        746,
        1.16,
        0,
        group(-540, -540, 1, 0, sky(t, 0.5) + hill(t, 0) + ground(t)),
      ),
      0.74,
    );
    const handX = 372 + 47 * offer - 12 * pulse(t, 0.14, 0.42),
      handY = 1218 - 116 * offer - 24 * pulse(t, 0.54, 0.73);
    const patient = puppet8("PAT1", t, 236, 739, 2.88, 1, {
      expr: t < 0.74 ? "focused" : "smile",
      headTilt: 7 - 12 * lean + 9 * inspect,
      look2: [0.92, 0.91 * (1 - lean) + 0.86 * inspect - 0.13],
      torsoLean: 4.7 * lean,
      talk: 0.29 + 0.14 * sin(t * 31) + 0.16 * cos(t * 26),
      armL: [-4, 9],
      poseR: [283 + 24 * offer, 1126 + 12 * offer, handX, handY],
      gestureR: "paper",
    });
    const angle = -11 + 12 * offer + cos(t * 3),
      scale = 1.13;
    const plan = group(handX, handY, scale, angle, map7(125, -26, 1, 0, 1, 0));
    const dr = puppet8("MED", t, 836, 673, 2.84, -1, {
      expr: t < 0.8 ? "calm" : "focused",
      look2: [0.98 - 0.38 * inspect, 0.1 + 0.9 * inspect],
      headTilt: 3 + 9 * inspect,
      torsoLean: 4 * inspect,
      blink: pulse(t, 0.8, 0.16),
      armL: [-5, 13],
      poseR: [
        744 - 20 * inspect,
        1041 + 14 * inspect,
        715 - 57 * inspect,
        1206 - 87 * inspect,
      ],
      gestureR: "point",
      palmSideR: 1,
    });
    return (
      bg +
      patient.svg +
      dr.svg +
      plan +
      patient.layer("handR") +
      dr.layer("armR") +
      fence(t)
    );
  }
  function wide(t) {
    const z = 1 - ease(t, 1.29, 0.99),
      drift = ease(t, 3.8, 1.72);
    const u = ease(t, 2.37, 0.19) - ease(t, 3.79, 0.25);
    const fieldActors = 1 - ease(u, 0.12, 0.45);
    const track = group(
      540 + 4 * z - 10 * drift,
      909 + 276 * z,
      1.19 + 0.23 * z + 0.038 * drift,
      0,
      group(
        -540,
        -860,
        1,
        0,
        sky(t, z) +
          hill(t, z) +
          ground(t) +
          group(0, -29 * u, 1, 0, crossing(t), fieldActors) +
          '<g transform="translate(95 0) scale(.816 1)">' +
          survey(t) +
          "</g>" +
          price(t) +
          seq(10, (i) =>
            wheat(
              (i < 5 ? 68 : 809) + 19 * i,
              1427 + 47 * sin(4 * i),
              0.76 + 0.18 * cos(i),
              t,
            ),
          ),
      ),
    );
    const close =
      u > 0
        ? group(
            0,
            -788 * (1 - u),
            1,
            0,
            rect(-3, -8, 1086, 833, P) +
              path("M-10 808L1090 773V850L-10 959Z", P) +
              cam(543, 598, 1.126, 0, group(0, -25, 1, 0, faces(t))),
          )
        : "";
    return track + hedge(t) + close;
  }
  window.hybrid7 = (t) => {
    const f = ease(t, 1.37, 0.29);
    const front =
      f < 1
        ? cam(
            532,
            1069,
            1 + 0.031 * ease(t, 0.05, 1.31) + 0.08 * f,
            0,
            scene(t),
          ) +
          group(
            0,
            -103 * f,
            1,
            0,
            tag7(527, 311, "أرض للطبيب؟", 101, 683, -2.1) +
              line("M245 406Q483 372 810 383", 6, I, ease(t, 0.04, 0.39)),
            1 - f,
          )
        : "";
    const k = 1310 - 1340 * f;
    return (
      front +
      (f === 1
        ? wide(t)
        : f === 0
          ? ""
          : clip7("cropFarm", "M" + k + " -15l-201 1960H1120V-15Z", wide(t)) +
            line("M" + k + " -15l-201 1960", 42, I) +
            line("M" + k + " -15l-201 1960", 31, Y))
    );
  };
})();

// Raccord sur la cuisine du chapitre précédent. Personne ne joue une agonie.
// Le bol revient exactement à sa place, la chaise aussi. Lui seul manque.
(() => {
  const { seat, kitchen, mug, windowView, table } = home7;

  const seated = (t) => {
    const offer = ease(t, 37.54, 0.8),
      nod = pulse(t, 38.17, 0.61),
      px = 302,
      py = 772,
      scale = 1.77;
    const farmer = puppet8("PAT1", t, px, py, scale, 1, {
      expr: "smile",
      headTilt: -4 + 8 * nod,
      torsoLean: 2 + 4 * offer,
      look2: [0.82, 0.81 - 0.85 * offer],
      blink: pulse(t, 38.41, 0.2),
      armL: [-11, 14],
      legL: [62, -81],
      legR: [73, -65],
      lift: 168 - (12 + 80 * cos((62 * PI) / 180) + 76 * cos((19 * PI) / 180)),
      poseR: [
        354 - 27 * offer,
        1014 + 27 * offer,
        423 - 3 * offer,
        1109 - 91 * offer,
      ],
      bendR: 1,
    });
    return farmer;
  };
  window.homeEnd7 = (t) => {
    const still = Math.min(t, 42.12),
      gone = t >= 39.1,
      fade = ease(t, 39.12, 2.85);
    const background =
      kitchen(still) + windowView(still) + seat(307, 910) + seat(776, 910);
    const handBack = ease(t, 38.08, 0.81),
      stretch = ease(t, 39.1, 0.84),
      set = ease(t, 39.87, 0.52),
      rest = ease(t, 40.5, 0.71),
      sigh = ease(t, 41.73, 1.22);
    const lx = gone ? 754 - 56 * stretch + 49 * rest : 744,
      ly = 732 + 13 * set + 14 * sigh;
    const mx = gone ? 563 - 90 * stretch : 503,
      my = gone ? 1004 + 114 * set : 1103;
    const friend = puppet8("BEK", t, lx, ly, 1.68, -1, {
      expr: gone ? (t < 39.65 ? "worried" : "sad") : "smile",
      blink:
        pulse(t, 37.97, 0.18) + pulse(t, 40.71, 0.32) + pulse(t, 42.12, 0.91),
      headTilt: gone
        ? 2 + 7 * set - 8 * rest + 12 * sigh
        : -3 + 5 * pulse(t, 38.31, 0.45),
      torsoLean: gone
        ? 4 + 6 * stretch - 9 * rest + 3 * sigh
        : -1 + 3 * (1 - handBack),
      look2: [
        0.9,
        gone ? 0.86 - 0.8 * rest + 0.77 * sigh : 0.76 - 0.85 * handBack,
      ],
      poseR: gone
        ? [
            696 - 48 * stretch + 49 * rest,
            989 + 52 * set + 37 * rest,
            mx + 68 + 109 * rest,
            my - 5 - 26 * pulse(t, 40.5, 0.72) + 19 * rest,
          ]
        : [
            701 + 16 * handBack,
            990 + 31 * handBack,
            601 + 51 * handBack,
            1083 + 38 * handBack,
          ],
      gestureR: gone && rest < 0.32 ? "hold" : "loose",
      armL: [-8 - 4 * sigh, 14],
    });
    let front = friend.svg;
    if (!gone) {
      const man = seated(t);
      front +=
        man.svg +
        table() +
        man.layer("armR") +
        group(man.handR[0] + 68, man.handR[1] + 4, 0.86, 0, mug(t, 0, 0, 0)) +
        man.layer("handR");
    } else {
      front +=
        table() +
        group(
          mx,
          1156,
          1,
          0,
          path("M-78 0 Q0 -15 85 -1 Q-5 20 -78 0Z", hatch7),
          0.64 * set,
        ) +
        friend.layer("armR") +
        group(
          mx,
          my,
          0.86,
          2 * pulse(t, 40.23, 0.25),
          '<g transform="scale(-1 1)">' +
            mug(still, 0, 0, 0, 1 - ease(t, 40.86, 1.52)) +
            "</g>",
        ) +
        friend.layer("handR");
    }
    const last = group(
      0,
      0,
      1,
      0,
      rect(-300, -200, 1800, 2200, "#D9D9D1"),
      fade * 0.13,
    );
    const k = gone
      ? 1 + 0.097 * ease(t, 39.16, 4.9)
      : 1 + 0.07 * ease(t, 37.55, 1.55);
    return cam(475, 933, k, 0, background + front + last);
  };
})();

// Épilogue. Le médecin écarte le paquet. Les sanctions évoquées ensuite
// représentent un risque théorique pour la profession. On change d'interprète.
(() => {
  // La plinthe continue jusque sous la légende, même sur le plan le plus ouvert.
  window.surgery8 = (t) =>
    rect(-350, -280, 1860, 2400, "#F0F0EB") +
    office7.room(t) +
    paper7(-322, 1263, 1794, 32, P, 3, 3) +
    rect(-341, 1295, 1772, 692, P) +
    seq(14, (i) =>
      line(
        "M" + (-418 + 148 * i) + " 1296l" + (i - 6.5) * 133 + " 648",
        1.9,
        grey7,
      ),
    ) +
    seq(5, (i) =>
      line("M-300 " + (1314 + 54 * i + 12 * i * i) + "h1720", 2, grey7),
    );
  const shelf = () =>
    group(
      84,
      600,
      0.73,
      -1,
      paper7(0, 0, 234, 303, W, 4) +
        paper7(9, 8, 214, 287, soft7, 2) +
        seq(3, (i) =>
          group(
            0,
            i * 93,
            1,
            0,
            seq(5, (j) =>
              group(
                22 + j * 38,
                99,
                1,
                j === 4 ? 8 : 0,
                paper7(0, -71 + (j % 3) * 9, 33, 69 - (j % 3) * 9, W, 3) +
                  rect(3, -48, 27, 15, (j + i) % 6 ? soft7 : Y, 1.3) +
                  disc(17, -15, 4, I),
              ),
            ) + paper7(5, 98, 222, 10, W, 2),
          ),
        ),
    );
  function bow(t, x, y, r) {
    return group(
      x,
      y,
      1,
      0,
      paper7(-105, -142, 210, 142, P, 5, 4) +
        rect(-101, -129, 202, 125, hatch7) +
        paper7(-115, -161, 230, 47, W, 5, 3) +
        paper7(-23, -159, 46, 158, Y, 4, 1) +
        group(
          0,
          -160,
          1,
          r,
          path(
            "M0 0C-127 15 -102 -108 -43 -58Q-22 -39 0 0Q35 -79 64 -69C114 -50 77 19 0 0Z",
            Y,
            5,
          ) +
            line("M-54 -34Q0 9 44 -26", 3) +
            paper7(-16, -17, 32, 28, Y, 4),
        ),
    );
  }
  function gift(t) {
    const give = ease(t, 72.87, 0.91),
      pause = ease(t, 73.43, 0.44),
      stop = ease(t, 73.98, 0.45),
      attend = ease(t, 73.18, 0.37) - ease(t, 74.12, 0.28),
      back = ease(t, 74.57, 0.96),
      settle = ease(t, 75.61, 0.48),
      shake = sin(14 * (t - 73.92)) * pulse(t, 73.85, 1.06);
    const x = 424 + 109 * give - 117 * back,
      y = 1162;
    const a = puppet8("PAT1", t, 274, 782, 1.92, 1, {
      expr: t < 74.28 ? "smile" : t < 75.2 ? "focused" : "calm",
      headTilt: 3 + 5 * give - 11 * stop + 11 * settle,
      torsoLean: 7 * give - 6 * stop + 3 * back,
      talk: (0.28 + 0.17 * cos(t * 26)) * (1 - pause),
      look2: [0.78, 0.66 - 0.78 * give + 0.74 * back],
      poseR: [
        286 + 47 * give - 45 * back,
        1017 + 23 * give - 18 * back,
        x - 101,
        y - 76,
      ],
      gestureR: "hold",
      armL: [-7, 16],
    });
    const bx = 769,
      by = 747,
      bs = 1.99;
    // Le médecin montre la paume, pose la main au bord de la boîte puis la repousse.
    const refuse = pause - stop;
    const px = 652 - 91 * pause + 76 * stop - 117 * back + 90 * settle;
    const py = 1110 - 263 * pause + 240 * stop - 12 * back + 41 * settle;
    const b = puppet8("MED", t, bx, by, bs, -1, {
      expr: t < 73.51 ? "calm" : t < 75.59 ? "focused" : "smile",
      headTilt: 6 * attend - 5 * stop + 6 * shake + 6 * back,
      torsoLean: 1 + 5 * attend - 4 * pause + 11 * back,
      look2: [0.88 - 0.69 * shake, 0.07 + 0.86 * attend + 0.47 * back],
      blink: pulse(t, 73.71, 0.19) + pulse(t, 75.67, 0.17),
      talk: (0.36 + 0.19 * sin(33 * t)) * (stop - settle),
      poseR: [
        708 - 39 * pause + 10 * stop - 59 * back + 65 * settle,
        1002 - 48 * pause + 53 * stop + 11 * back - 15 * settle,
        px,
        py,
      ],
      gestureR:
        refuse > 0.3 ? "palm" : stop > 0.7 && settle < 0.3 ? "hold" : "loose",
      armL: [-8, 18],
    });
    const bg = group(0, 0, 1, 0, surgery8(t), 0.67) + shelf();
    const desk =
      paper7(23, 1085, 1035, 247, W, 5) +
      paper7(-23, 1209, 1129, 725, soft7, 4) +
      seq(3, (i) =>
        group(
          23 + i * 345,
          1259,
          1,
          0,
          paper7(0, 0, 320, 480, P, 3, 2) +
            rect(12, 12, 296, 456, hatch7, 2, 2) +
            paper7(26, 24, 269, 432, P, 2, 3),
        ),
      ) +
      rect(8, 1211, 1050, 18, hatch7) +
      line("M16 1234h1050M739 1154h176M100 1178h253", 3, grey7) +
      group(x, 1163, 1, 0, path("M-148 0Q4 -29 148 2Q50 21 -148 0Z", hatch7)) +
      group(
        841,
        1154,
        1,
        0,
        paper7(-57, -101, 114, 106, W, 4) +
          paper7(-48, -134, 96, 33, soft7, 4, 5) +
          seq(7, (i) => line("M" + (-35 + i * 12) + " -129v21", 2, grey7)) +
          line("M-44 -89v57 M39 -13h-55", 2, grey7) +
          path("M-10 -81H10V-60H32V-40H10V-20H-10V-40H-32V-60H-10Z", Y, 3),
      );
    const box = bow(
      t,
      x,
      y,
      8 * sin(9 * t) * (pulse(t, 72.85, 1.11) + pulse(t, 74.54, 1.25)),
    );
    return cam(
      536,
      933,
      1 + 0.091 * pause - 0.082 * settle,
      0,
      bg +
        a.svg +
        b.svg +
        desk +
        a.layer("armR") +
        b.layer("armR") +
        box +
        a.layer("handR") +
        b.layer("handR") +
        group(
          b.handR[0] - 18,
          b.handR[1] - 65,
          0.65 * pulse(t, 73.64, 0.52),
          -12,
          ticks(0, 0, 1, 0),
        ),
    );
  }
  function medallion(x, y, s) {
    return group(
      x,
      y,
      s,
      0,
      path("M-27 4L-42 94L-8 71L19 99L32 10Z", Y, 4) +
        disc(0, 0, 51, Y, 4) +
        disc(0, 0, 41, "none", 2) +
        type("§", 0, 24, 61, I, 85),
    );
  }
  const certificate = () => {
    return (
      paper7(-213, -228, 426, 472, soft7, 6) +
      rect(-209, -225, 418, 467, hatch7) +
      paper7(-194, -209, 390, 430, W, 3) +
      paper7(-179, -194, 360, 400, P, 2, 4) +
      line("M-144 -127L143 -133", 36, Y) +
      type("Approbation", 0, -110, 51, I, 322) +
      seq(4, (i) =>
        line(
          "M-127 " + (-64 + i * 30) + " h" + (i === 3 ? 174 : 249),
          4,
          grey7,
        ),
      ) +
      line("M-136 142Q-33 6 -86 104T-33 118L-19 142L14 113", 4) +
      medallion(99, 106, 0.81)
    );
  };
  function rule(t) {
    const arrive = ease(t, 76.26, 0.51),
      read = ease(t, 76.9, 0.45),
      turn = ease(t, 77.57, 0.63),
      show = spring(t, 78.49, 0.62),
      cost = spring(t, 79.057, 0.51),
      shock = pulse(t, 79.02, 0.58);
    const x = 480 + 35 * arrive,
      y = 771 - 10 * arrive + 28 * read - 39 * shock,
      s = 2.31;
    const bookY = 1128 - 62 * arrive + 10 * sin(t * 4);
    const f = puppet8("MEDG", t, x, y, s, 1, {
      view: "front",
      expr:
        t < 76.78
          ? "smile"
          : t < 78.55
            ? "focused"
            : t < 79.1
              ? "worried"
              : "shock",
      headTilt: -8 + 14 * read - 12 * turn + 8 * shock,
      torsoLean: 2 * arrive - 2 * turn,
      look2: [
        -0.6 + 0.98 * ease(t, 77, 0.53) - 0.5 * turn,
        0.17 + 0.8 * read - 0.96 * cost,
      ],
      blink: pulse(t, 77.78, 0.17),
      paintHand: () => {},
      poseL: [x - 157, y + 281, 282, bookY + 46 + 10 * read],
      poseR: [x + 165, y + 281, 736, bookY + 53 - 13 * read],
    });
    const book = group(
      506,
      bookY,
      1.05,
      1 - 3 * read,
      path("M-221 -133L3 -97L228 -128V191L0 226L-224 180Z", soft7, 5) +
        path("M-211 -146L0 -107L218 -146V151L0 182L-211 150Z", W, 5) +
        line("M0 -107V181", 3) +
        group(
          -105,
          -41,
          1,
          7,
          type("BO-Ä", 0, 7, 60, I, 173) +
            seq(4, (i) => line("M-66 " + (47 + i * 25) + "h123", 4, grey7)),
        ) +
        group(
          109,
          -31,
          1,
          -7,
          line("M-70 4h146", 38, Y) +
            type("§ 32", 0, 15, 66, I, 177) +
            seq(3, (i) => line("M-62 " + (55 + i * 26) + "h123", 4, grey7)),
        ) +
        group(
          1,
          -104,
          1,
          0,
          (() => {
            const edge = -200 + 401 * turn,
              bow = 42 * sin(PI * turn);
            const sheet =
              "M0 0Q" +
              (edge * 0.48 + bow) +
              " -32 " +
              edge +
              " -36 q" +
              -bow * 0.8 +
              " 136 0 283 Q" +
              (edge * 0.55 + bow) +
              " 265 0 285Z";
            return (
              path(sheet, P, 3) +
              seq(4, (i) =>
                line(
                  "M" +
                    edge * 0.14 +
                    " " +
                    (87 + i * 32) +
                    "q" +
                    (edge * 0.36 - bow * 0.36) +
                    " -12 " +
                    edge * 0.64 +
                    " -19",
                  3,
                  grey7,
                  Math.min(1, Math.abs(edge) / 60),
                ),
              )
            );
          })(),
          ease(t, 77.46, 0.14) - ease(t, 78.13, 0.14),
        ) +
        grip8(-1) +
        grip8(1),
    );
    const bg =
      group(0, 0, 1, 0, surgery8(t) + shelf(), 0.54) +
      group(795, 731, 0.53, 1.7, certificate());
    const warning = group(
      528,
      1118 + 857 * (1 - show),
      0.84,
      -3 + 2 * shock,
      paper7(-407, -161, 820, 414, W, 6) +
        type("Geldbuße", 0, -57, 72, I, 455) +
        line("M-316 34L316 28", 82, Y, ease(t, 78.81, 0.42)) +
        group(0, 0, cost, 0, type("bis zu 100.000 €", 0, 78, 101, I, 682)) +
        seq(2, (i) =>
          group(i ? 360 : -360, -115, 1, 0, disc(0, 0, 8, "none", 3)),
        ),
    );
    return cam(
      520,
      903,
      1 + 0.044 * read - 0.038 * turn + 0.024 * shock,
      0,
      bg + f.svg + book + warning,
    );
  }
  function license(t) {
    // Une autre médecin lève les yeux de son règlement et retient le cadre
    // qui penche. La possibilité d'un retrait reste explicitement une question.
    const tip = ease(t, 80.39, 0.51),
      wobble = sin(9 * (t - 80.39)) * pulse(t, 80.39, 1.81),
      catchIt = ease(t, 80.61, 0.48),
      raise = ease(t, 81.4, 0.78);
    const angle = -8 * tip + 7 * wobble + 7 * raise,
      rad = (angle * PI) / 180;
    const ax = 633,
      ay = 583,
      k = 0.91;
    // Le point de contact pivote avec le cadre, y compris au rebond.
    const hx = ax - k * (205 * cos(rad) + 486 * sin(rad)),
      hy = ay + k * (486 * cos(rad) - 205 * sin(rad));
    const a = group(
      ax,
      ay,
      k,
      angle,
      line("M-142 108L0 0L142 108", 4) +
        disc(0, 0, 10, I) +
        group(0, 311, 1, 0, certificate()),
    );
    const b = puppet8("MEDG", t, 276, 862, 2.04, 1, {
      expr: t < 80.57 ? "focused" : t < 81.41 ? "shock" : "worried",
      headTilt: 1 - 17 * tip + 10 * raise,
      torsoLean: 1 + 7 * catchIt - 4 * raise,
      look2: [0.85, 0.54 - 1.42 * tip + 0.42 * catchIt],
      blink: pulse(t, 81.14, 0.135),
      poseR: [
        340 + 51 * catchIt,
        1117 + 14 * catchIt,
        409 + (hx - 409) * catchIt,
        1209 + (hy - 1209) * catchIt,
      ],
      gestureR: "paper",
      armL: [-9, 24],
    });
    return cam(
      558,
      858,
      1 + 0.085 * tip,
      0,
      group(0, 0, 1, 0, surgery8(t), 0.43) +
        a +
        b.svg +
        b.layer("handR") +
        group(
          786,
          1113,
          spring(t, 81.46, 0.49),
          9,
          paper7(-79, -96, 158, 168, Y, 5, 28) + type("?", 0, 55, 165),
        ),
    );
  }
  window.final7 = (t) =>
    t < 76.22
      ? gift(t)
      : t < 80.03
        ? rule(t)
        : t < 82.52
          ? license(t)
          : vote7(t);
})();

// Trois professions. À l'appel de son métier, chacun réagit à son tour.
// Les gouttières disparaissent, les trois regards se posent sur la même carte.
(() => {
  const who = ["MED", "PF1", "AZU"],
    at = [83.32, 83.76, 84.63];
  const cards = (t, i) => {
    const on = ease(t, at[i] - 0.145, 0.32) - ease(t, at[i + 1] || 85.03, 0.32),
      beat = pulse(t, at[i] - 0.12, 0.58);
    const x = [217, 533, 845][i],
      s = 2.084 + 0.15 * beat;
    const player = play7(
      who[i],
      t,
      x,
      790 - 26 * beat + 7 * cos(t * 4 + i),
      s,
      i === 2 ? -1 : 1,
      {
        view: "front",
        expr: on > 0.3 ? "smile" : i === 1 ? "focused" : "calm",
        headTilt: [-6, 2, 6][i] + 12 * beat,
        blink: pulse(t, 82.73 + i * 0.23, 0.17) + pulse(t, at[i] + 0.56, 0.14),
        look2: [
          (0.92 - 1.6 * ease(t, 83.47, 0.36) + 1.4 * ease(t, 84.54, 0.35)) *
            (1 - on),
          0.19 - 0.24 * beat,
        ],
        armR: [6 + 8 * on, -6 - 97 * on],
        armL: [-4 - 2 * beat, 11 + 10 * beat],
        torsoLean: 2 * sin(5 * t + i),
      },
    );
    const sliced = [
      "M-215 -109H416L315 2001H-215Z",
      "M416 -109H723L650 2001H315Z",
      "M723 -109H1296V2001H650Z",
    ][i];
    return (
      clip7(
        "staff" + i,
        sliced,
        rect(-215, -109, 1577, 2110, soft7) +
          rect(-215, -109, 1577, 2110, hatch7) +
          group(
            0,
            0,
            1,
            0,
            rect(-215, -109, 1577, 2110, Y) +
              comic7.rays(x, 821, 1, W, 0.51, 2 * t),
            on,
          ) +
          player.svg +
          group(x - 79, 593, beat, -34, ticks(0, 0, 0.49, 0)),
      ) + line(sliced, 6)
    );
  };
  window.vote7 = (t) => {
    const unite = ease(t, 85.34, 0.34),
      look = ease(t, 86.84, 0.7),
      ask = ease(t, 87.36, 0.41),
      offer = ease(t, 85.41, 0.7);
    if (!unite) return seq(3, (i) => cards(t, i));
    const s = 1.78,
      y = 810,
      x = 518;
    const midY = 1185 - 97 * offer + 12 * ask;
    const mid = puppet8("PF1", t, x, y, s, 1, {
      view: "front",
      expr: look > 0.6 ? "smile" : "focused",
      headTilt: 6 * offer - 10 * look + 6 * pulse(t, 87.59, 0.48),
      blink: pulse(t, 86.87, 0.15),
      look2: [
        -0.41 + 0.98 * ease(t, 86.05, 0.55) - 0.57 * look,
        0.94 * offer - 0.94 * look,
      ],
      poseL: [394, 1034, 367, midY],
      poseR: [650, 1034, 669, midY],
      paintHand: () => {},
    });
    const sides = seq(2, (i) => {
      const askTime = ask * (i ? 1 : 0.9),
        turn = ease(t, 86.88 + i * 0.19, 0.28);
      return play7(
        i ? "AZU" : "MED",
        t,
        i ? 809 : 226,
        777 - 25 * i + 16 * cos(t * 3 + i),
        1.85,
        i ? -1 : 1,
        {
          view: turn > 0.54 ? "front" : "three-quarter",
          expr: t < (i ? 86.6 : 86.11) ? "worried" : "smile",
          headTilt:
            11 * offer - 13 * turn + 8 * pulse(t, 87.78 + 0.23 * i, 0.51),
          torsoLean: 4 * offer - 4 * turn,
          blink: pulse(t, 86.94 + i * 0.19, 0.15),
          look2: [0.78 * (1 - turn), 0.93 * offer - 0.93 * turn],
          armR: [3 + 2 * offer, -7 - 11 * offer + 3 * askTime],
          armL: [-6 - 3 * askTime, 14 - 26 * askTime],
        },
      ).svg;
    });
    const [u, v] = mid.handR,
      [z, w] = mid.handL;
    const map = group(
      (u + z) / 2,
      (v + w) / 2 - 26,
      1.05,
      2 * cos(t * 4),
      map7(0, 0) + grip8(-1, 152, 24) + grip8(1, 152, 24),
    );
    let bg =
      group(0, 0, 1, 0, surgery8(t), 0.67) +
      group(514, 806, 1, 0, disc(0, 0, 250, Y), 0.23);
    let common = bg + sides + mid.svg + map;
    const speech = group(
      536,
      1280 + 65 * (1 - ask),
      spring(t, 87.53, 0.39),
      -3,
      path(
        "M-246 -83Q-306 -48 -268 50Q-254 93 183 80Q287 74 266 -34Q258 -91 143 -87L98 -87L36 -120L28 -87Z",
        W,
        6,
      ) +
        line("M-181 22L182 13", 51, Y, ease(t, 87.73, 0.34)) +
        type("مع ولا ضد؟", 0, 35, 94, I, 425),
    );
    common += speech;
    return cam(524, 825, 1 + 0.037 * (1 - unite), -0.9 * (1 - unite), common);
  };
})();
