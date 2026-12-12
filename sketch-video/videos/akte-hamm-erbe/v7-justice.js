// AKTE 10 • b15 à b18. La même feuille change de fonction à chaque coupe.
// Dans cette séquence, le temps est celui du master, sans réinterprétation du débit.
(() => {
  const pew = "#E9E9E4",
    edge = "#8A8A85",
    faint = "#D9D9D1";
  const unit = (id, d, svg) =>
    '<clipPath id="j7-' +
    id +
    '">' +
    path(d) +
    '</clipPath><g clip-path="url(#j7-' +
    id +
    ')">' +
    svg +
    "</g>";
  const panel = (x, y, w, h) =>
    paper7(x, y, w, h, pew, 3, 3) + rect(x + 1, y + 1, w - 2, h - 2, hatch7);
  const arc = (x, y, w, h, sw, c) =>
    line(
      "M" + (x - w / 2) + " " + y + "q" + w / 2 + " " + h + " " + w + " 0",
      sw,
      c,
    );
  // Même boiserie aux deux audiences, à deux distances différentes.
  function wall(x, y, w, h) {
    const column = (x) =>
      group(
        x,
        0,
        1,
        0,
        panel(-36, 14, 72, h) +
          seq(4, (i) =>
            line("M" + (-24 + 15 * i) + " 46v" + (h - 50), 2.7, edge),
          ) +
          paper7(-50, 8, 100, 23, W, 3, 5) +
          paper7(-42, 30, 84, 12, W, 3, 3) +
          panel(-45, h - 31, 90, 26) +
          panel(-53, h - 5, 106, 16),
      );
    return group(
      x,
      y,
      1,
      0,
      seq(10, (i) => paper7(-610 + i * 128, 28, 117, h - 52, W, 2, 4)) +
        panel(-634, h - 34, 1268, 18) +
        panel(-634, h - 14, 1268, 9) +
        path("M-567 10Q-42 -37 567 10V27Q0 -11 -567 27Z", pew, 3) +
        line("M-544 20Q-42 -25 544 20", 2, edge) +
        column(-w / 2 + 17) +
        column(w / 2 - 17) +
        seq(8, (i) =>
          line("M" + (-591 + 128 * i) + " 50v" + (h - 109), 1.8, faint),
        ),
      0.54,
    );
  }
  function bench(x, y, w, h, tag) {
    return group(
      x,
      y,
      1,
      0,
      paper7(-w / 2 + 24, 15, w - 48, h, pew, 4, 4) +
        group(0, 0, 1, 0, rect(-w / 2 + 34, 30, w - 68, h - 25, H), 0.22) +
        seq(3, (i) =>
          group(
            ((i - 1) * (w - 74)) / 3,
            0,
            1,
            0,
            paper7(-(w - 103) / 6, 51, (w - 103) / 3, h - 56, P, 2.2, 5) +
              line(
                "M" +
                  (-(w - 103) / 6 + 8) +
                  " " +
                  (h - 11) +
                  "V58h" +
                  ((w - 103) / 3 - 14),
                2.5,
                edge,
              ),
          ),
        ) +
        paper7(-w / 2, 0, w, 25, W, 5, 7) +
        line("M" + (-w / 2 + 29) + " 38 h" + (w - 58), 3.7, I) +
        (tag
          ? paper7(-86, 78, 172, 60, Y, 4, 8) +
            type(tag, 0, 126, 49, I, 148, "Kalam", 700)
          : ""),
    );
  }
  // b15. La juge lit, relève les yeux, lâche la page puis oppose ses deux bras.
  // Les cordons suivent la barre en retard, les portraits réagissent au changement
  // de niveau. La dernière impulsion appartient au patient, côté droit.
  function reversal(t) {
    const read = ease(t, 59.22, 0.42),
      drop = ease(t, 59.42, 0.51),
      lift = ease(t, 59.72, 0.38);
    const roll = spring(t, 59.99, 1.04),
      turn =
        12 - 25 * roll + 1.6 * sin((t - 59.94) * 11) * pulse(t, 60.57, 0.79);
    const angle = (turn * PI) / 180,
      right = ease(t, 61.76, 0.39),
      left = ease(t, 60.73, 0.27);
    const lean = -3 + 10 * read - 11 * roll + 6 * right;
    const px = 530,
      py = 955 + 16 * (1 - lift) - 9 * pulse(t, 59.93, 0.36);
    function grip(d) {
      const x = d * (88 + 90 * lift);
      const y = py + Math.tan(angle) * x * lift + 13 * (1 - lift);
      return [x / 1.94, (y - 732 - 38 * (1 - drop)) / 1.94 - 363];
    }
    const judge = play7("JBGH", t, px, 732, 1.94, 1, {
      view: "front",
      expr: read > 0.7 ? "focused" : "neutral",
      blink: pulse(t, 59.39, 0.15) + pulse(t, 61.74, 0.17),
      look2: [read - 0.26 - 1.6 * left + 1.8 * right, 0.91 - 0.32 * read],
      torsoLean: lean * 0.4,
      headTilt: lean,
      reachL: grip(-1),
      reachR: grip(1),
      bendR: 1,
      bendL: -1,
    });
    const pivot = group(
      px,
      py,
      1,
      turn,
      path("M-288 -6 Q0 -21 288 -6 L288 5 Q0 25 -288 5Z", pew, 5) +
        line("M-262 0 Q0 -7 262 0", 3, edge) +
        disc(0, 0, 23, Y, 5) +
        disc(0, 0, 9, I),
    );
    function saucer(d) {
      const x = px + d * 280 * cos(angle),
        y = py + d * 280 * sin(angle);
      const pendulum = lift * 6 * sin(10 * (t - 60)) * pulse(t, 59.92, 1.27);
      const pat = d === 1;
      const act = pat ? right : left;
      const who = actor(pat ? "PAT1" : "MED", t, 0, 124, 0.89, -d, {
        expr: pat
          ? right > 0.48
            ? "smile"
            : "neutral"
          : left > 0.6
            ? "worried"
            : "focused",
        headTilt: -5 + 9 * act,
        look2: [0.78, -0.71],
        armR: [26 + act * 9, 33 + 25 * act],
      });
      return group(
        x,
        y,
        1,
        pendulum,
        line("M-106 217 L0 0 L106 217", 4) +
          disc(0, 0, 12, Y, 4) +
          unit(pat ? "pat" : "med", "M-120 31H120V217H-120Z", who) +
          path(
            "M-113 212H113Q94 269 0 267 Q-89 269 -113 212Z",
            act > 0.6 ? Y : W,
            5,
          ) +
          paper7(-111, 207, 222, 10, pew, 3, 5) +
          type(pat ? "المريض" : "الطبيب", 0, 252, 39, I, 146) +
          ticks(d * 94, 73, 0.39 * act, 31 * d),
      );
    }
    const desk = bench(530, 1016, 747, 316);
    const page = group(
      531 + 22 * drop,
      934 + 273 * drop,
      1 + 0.12 * drop,
      -4 + 24 * drop,
      paper7(-160, -73, 320, 182, W, 4, 8) +
        rect(-62, -60, 125, 55, Y) +
        type("BGH", 0, -16, 49, I, 103, "Kalam", 700) +
        seq(3, (i) =>
          line(
            "M-116 " + (12 + i * 25) + "l" + (222 - 24 * (i % 2)) + " 2",
            4,
            edge,
          ),
        ),
      1 - ease(t, 59.57, 0.29),
    );
    return (
      wall(530, 579, 740, 456) +
      unit("judge", "M50 525H1010V1050H50Z", judge.svg) +
      desk +
      path("M507 1223 L519 917 L530 880 L542 917 L559 1223 Z", pew, 5) +
      line("M530 998V1224", 5, edge) +
      paper7(452, 1217, 156, 20, Y, 5, 5) +
      paper7(431, 1236, 198, 31, pew, 5, 6) +
      pivot +
      saucer(-1) +
      saucer(1) +
      page +
      judge.layer(["handL", "handR"])
    );
  }

  // b16. Raccord sur le regard du paysan. Il choisit le plan, ouvre le pli
  // avec sa main droite, puis le glisse avec sa main gauche. Il suit le bord
  // de l'enveloppe des yeux avant de rabattre le papier et de marquer le pli.
  function choice(t) {
    const choose = ease(t, 62.94, 0.76),
      open = ease(t, 62.49, 0.62),
      insert = ease(t, 63.85, 0.94);
    const close = ease(t, 64.99, 0.64),
      press = pulse(t, 65.72, 0.47),
      look = ease(t, 66, 0.66);
    const x = 359 + 142 * choose + 27 * insert,
      y = 1051 - 79 * choose + 209 * insert;
    // La main quitte le plan, presse le cachet, puis revient reposer sur la table.
    const free = ease(t, 65.75, 0.65);
    const mx = x - 119 + 121 * close - 162 * free,
      my = y + 14 - 87 * insert + 73 * close - 49 * free;
    const rx = 699 - 16 * open - 42 * close + 101 * look,
      ry = 1084 - 48 * open + 141 * close + 9 * press - 64 * look;
    function reach(h, v) {
      return [(h - 532) / 2.12, (v - 763) / 2.12 - 363];
    }
    const p = play7("PAT1", t, 532, 763, 2.12, 1, {
      view: "front",
      expr: look > 0.36 ? "calm" : "focused",
      look2: [
        -0.87 + 0.8 * choose + 0.51 * close - 0.87 * look,
        0.82 - 1.15 * look,
      ],
      headTilt: -9 + 12 * choose + 5 * press - 6 * look,
      torsoLean: -4 + 5 * choose + 3 * press,
      blink: pulse(t, 63.04, 0.17) + pulse(t, 65.85, 0.21),
      reachL: reach(mx, my),
      reachR: reach(rx, ry),
      bendL: -1,
      bendR: 1,
    });
    const leaf = (x, y, s, a) =>
      group(
        x,
        y,
        s,
        a,
        paper7(-120, -57, 240, 147, W, 4, 4) +
          seq(4, (i) => arc(0, -29 + 23 * i, 168 - (i % 3) * 17, 5, 3, edge)),
      );
    const table =
      path("M-94 1091L1130 1084V1319H-97Z", P, 5) +
      seq(7, (i) =>
        line("M" + (69 + 155 * i) + " 1094l" + (i - 3) * 34 + " 200", 2, faint),
      ) +
      panel(-78, 1286, 1188, 64) +
      paper7(-17, 1286, 1110, 11, W, 4, 3) +
      line("M131 1270L917 1264", 2, faint);
    const deskLamp = group(
      203,
      1098,
      1,
      0,
      path("M-68 1 Q26 -27 135 -4 Q35 14 -68 1Z", hatch7) +
        path("M-70 0Q-71 -26 0 -29 Q67 -26 68 0 Z", pew, 4) +
        path("M-69 -3Q-64 -25 -8 -27Q-34 -21 -34 -3Z", hatch7) +
        line("M-8 -25L-52 -167L36 -249", 14) +
        line("M-8 -25L-52 -167L36 -249", 5, W) +
        group(
          43,
          -239,
          1,
          -29,
          path("M-32 -5 Q-11 -61 28 -3L69 51H-68Z", pew, 4) +
            path("M-64 46L-29 -6 Q-9 -52 10 -23Q-18 -26 -20 46Z", hatch7) +
            disc(0, 56, 17, Y, 5) +
            line("M-68 51H69", 5),
        ),
    );
    const env = paper7(368, 1078, 332, 184, pew, 5, 4);
    const lid = path(
      "M370 1080 Q398 " +
        (1080 - 24 * open) +
        " 534 " +
        (1081 - 113 * open + 231 * close) +
        " L698 1080Z",
      W,
      4,
    );
    const front =
      path("M368 1076L534 1172L700 1076V1262H368Z", W, 4) +
      line("M370 1262 L481 1164 M697 1261 L582 1161", 3);
    const book = group(
      191,
      681,
      1,
      -5,
      paper7(-88, -78, 188, 191, pew, 4, 10) +
        paper7(-88, -94, 188, 191, W, 4, 9) +
        line("M-68 -89V86", 4, edge) +
        type("Grundgesetz", 15, -27, 34, I, 144, "Kalam", 700) +
        rect(-48, -14, 126, 56, Y) +
        type("Art. 14", 16, 26, 38, I, 118, "Kalam", 700) +
        line("M-14 66H43", 3),
      ease(t, 65.15, 0.42),
    );
    const win = group(
      879,
      789,
      1,
      0,
      panel(-123, -194, 264, 396) +
        paper7(-104, -177, 222, 357, W, 3, 3) +
        panel(-139, 196, 280, 14) +
        path("M-97 -79L-17 -170H51L-97 0Z M-98 17L66 -170H83L-98 34Z", pew) +
        path("M-101 100Q-44 42 13 113Q63 61 114 87V177H-101Z", pew, 2.7) +
        line("M-99 139Q-31 86 31 130L114 157M-98 152Q-1 116 40 158", 2, edge) +
        group(
          51,
          97,
          1,
          0,
          path("M-27 21V-17L-8 -36L26 -11V26Z", W, 3) +
            path("M-37 -14L-8 -43L33 -11L24 -5L-9 -31L-33 -8Z", I) +
            rect(-12, -5, 12, 24, pew, 3),
        ) +
        paper7(-8, -177, 16, 356, W, 3, 3) +
        paper7(-103, -45, 220, 15, W, 3, 3) +
        group(0, 0, 1, 0, disc(56, -101, 28, Y), 0.72),
    );
    const room =
      seq(7, (i) => line("M" + (99 + i * 138) + " 510v576", 2.2, faint)) +
      panel(38, 987, 1040, 25) +
      panel(38, 1012, 1040, 9) +
      win +
      group(0, 0, 1, 0, path("M211 941L329 877L626 1091H243Z", Y), 0.133);
    return (
      room +
      p.svg +
      table +
      deskLamp +
      leaf(223, 1194, 0.68, 11) +
      leaf(823, 1189, 0.75, -9) +
      env +
      (close < 0.5 ? lid : "") +
      map7(x, y, 0.88, -13 * (1 - choose), 1, 0) +
      front +
      (close >= 0.5 ? lid : "") +
      group(
        536,
        1185,
        spring(t, 65.7) * 0.78,
        4,
        disc(0, 0, 43, Y, 5) + type("§", 0, 20, 60),
      ) +
      p.layer("arms") +
      // Le pouce est devant la feuille, la manche derrière. Dès que la
      // feuille est rentrée, la manche accompagne la main qui rabat le pli.
      unit(
        "plan",
        "M112 791H796V1076H112Z",
        map7(x, y, 0.88, -13 * (1 - choose), 1, 0),
      ) +
      p.layer(["handL", "handR"]) +
      book
    );
  }

  // b17. Plan d'ensemble de la salle. Lecture en silence, coup d'œil aux deux
  // pupitres, puis le doigt de la cour indique d'abord la feuille en bas, enfin
  // le mandataire. Le plan ne traverse PAS la table. Le mandataire referme
  // ses notes. La dame se fige, retire les mains, cherche une réponse du regard.
  // b18. La caméra suit la dame en deux temps. On retrouve la même main et le
  // même angle du visage au raccord serré sur la question du statut du jugement.
  function hearing(t) {
    const read = ease(t, 67.48, 0.78),
      stop = pulse(t, 68.53, 0.39),
      talk = ease(t, 68.52, 0.16) * (1 - ease(t, 70.97, 0.25));
    const who = ease(t, 68.67, 0.43),
      send = ease(t, 69.41, 0.84),
      done = ease(t, 70.62, 0.64),
      answer = ease(t, 71.19, 0.47);
    const focus = ease(t, 71.19, 0.45),
      shock = pulse(t, 71.54, 0.51),
      wait = ease(t, 72.05, 0.41);
    const justice = play7("JOLG", t, 529, 707 + 8 * stop, 1.45, 1, {
      view: "front",
      expr: "focused",
      blink: pulse(t, 68.01, 0.16) + pulse(t, 70.96, 0.15),
      talk: talk * (0.37 + 0.28 * cos(t * 25) + 0.19 * sin(t * 16)),
      look2: [
        -0.85 * who + 1.66 * send - 0.6 * done,
        0.93 - 0.65 * read + 0.6 * stop,
      ],
      headTilt: 3 + 5 * stop - 10 * who + 14 * send,
      torsoLean: 5 - 5 * read - 3 * who + 8 * send,
      reachL: [-61 - 32 * who + 29 * done, -236 + 7 * read],
      reachR: [
        61 + 41 * who + 48 * send - 42 * done,
        -231 - 22 * who - 55 * send + 65 * done,
      ],
      bendL: -1,
      bendR: 1,
    });
    const [jx, jy] = justice.handL;
    const decree = group(
      jx + 56,
      jy - 4,
      1,
      -9 + 9 * send,
      paper7(-68, -69, 146, 153, W, 4, 3) +
        seq(4, (i) =>
          line("M-42 " + (-43 + 18 * i) + "h" + (94 - i * 9), 2.8, edge),
        ) +
        disc(45, 45, 20, Y, 3) +
        type("§", 45, 57, 27),
    );
    const pull = ease(t, 69.14, 0.36),
      pensive = ease(t, 70.6, 0.47),
      nod = pulse(t, 70.29, 0.49);
    const a = play7(
      "BEK",
      t,
      253 + 6 * read - 16 * pull,
      942 + 6 * pensive,
      1.49,
      1,
      {
        blink:
          pulse(t, 67.71, 0.14) + pulse(t, 69.17, 0.16) + pulse(t, 72.02, 0.16),
        expr: answer > 0.5 ? "shock" : pull > 0.23 ? "worried" : "neutral",
        headTilt: -9 * read + 5 * pull + 10 * pensive - 8 * shock - 4 * wait,
        torsoLean: 2 - 5 * pull + 4 * wait,
        look2: [
          0.78 - 0.9 * pensive + 0.85 * answer,
          -0.6 * read + 1.46 * pensive - 1.6 * answer,
        ],
        armR: [46 - 44 * pull - 11 * answer, 9 + 108 * pull + 36 * answer],
        reachL: [-16 - 3 * read, -202 + 8 * pull],
        bendL: 1,
      },
    );
    const b = play7("INS", t, 826, 922 + 8 * nod, 1.49, -1, {
      blink: pulse(t, 67.18, 0.18) + pulse(t, 70.04, 0.16),
      expr: "focused",
      headTilt: 6 - 11 * read + 8 * nod,
      torsoLean: 4 + 4 * nod - 4 * read,
      look2: [0.17 + 0.77 * read, 0.71 - 1.34 * read + 0.6 * done],
      reachR: [
        -46 - 40 * send,
        -202 + 16 * read - 47 * send + 65 * send * send,
      ],
      reachL: [39 - 36 * send, -186 - 7 * send],
      bendR: 1,
      bendL: 1,
    });
    const backdrop =
      wall(530, 549, 676, 505) +
      paper7(409, 591, 240, 319, pew, 4, 24) +
      group(0, 0, 1, 0, rect(416, 607, 222, 287, H), 0.23) +
      unit("olg", "M121 536H929V948H121Z", justice.svg) +
      bench(528, 918, 643, 190, "HAMM") +
      decree +
      justice.layer("handL") +
      line("M127 1299Q581 1289 947 1298", 4, edge);
    const notes = group(
      786 - 39 * send,
      1194,
      0.82,
      8 - 13 * send,
      paper7(-96, -63, 192, 132, Y, 4, 4) +
        paper7(-88, -70, 175, 124, W, 4, 3) +
        seq(4, (i) => arc(-11, -42 + i * 20, 112, 3, 3, edge)) +
        group(
          0,
          -62,
          1,
          0,
          path("M-96 0H96V" + 132 * send + "H-96Z", Y, 3) +
            group(0, 68, send, 0, line("M-51 -9H51M-35 7H39", 3)),
        ),
    );
    const desk =
      path("M187 1163H880L959 1277H110L187 1163Z", W, 5) +
      panel(135, 1294, 794, 165) +
      paper7(106, 1275, 854, 21, pew, 5, 4) +
      seq(3, (i) =>
        line("M415 " + (1184 + i * 21) + "l" + (81 + 33 * i) + " 4", 2, faint),
      );
    const frame =
      backdrop +
      b.svg +
      a.svg +
      desk +
      map7(346, 1208, 0.74, -4, 1, 0) +
      notes +
      a.layer(["armL", "armR"]) +
      b.layer("arms");
    const s = 0.92 + 0.07 * read + 0.94 * focus + 0.055 * wait;
    const camX = 530 + (255 - 530) * focus,
      camY = 928 + 10 * focus;
    const views = group(
      530 - 110 * focus,
      933,
      s,
      0,
      group(-camX, -camY, 1, 0, frame),
    );
    return (
      unit("view", "M65 532 H993 V1325 H65Z", views) +
      group(
        576,
        776,
        spring(t, 71.61, 0.48),
        7 - 5 * wait,
        type("?", 0, 0, 174, I, 138, "Kalam", 700) +
          ticks(44, -139, 0.58, 22, Y),
      )
    );
  }
  window.court7 = (t) =>
    t < 62.44 ? reversal(t) : t < 66.86 ? choice(t) : hearing(t);
})();
