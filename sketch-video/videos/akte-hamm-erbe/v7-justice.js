// AKTE 10 · b15 à b18. Le temps est celui du master, sans réinterprétation du débit.
(() => {
  const pew = "#E9E9E4",
    edge = "#8A8A85",
    faint = "#D9D9D1";
  const unit = (id, d, svg) => clip7("justice-" + id, d, svg);
  const panel = (x, y, w, h) =>
    paper7(x, y, w, h, pew, 3, 3) + rect(x + 1, y + 1, w - 2, h - 2, hatch7);
  const arc = (x, y, w, h, sw, c) =>
    line(
      "M" + (x - w / 2) + " " + y + "q" + w / 2 + " " + h + " " + w + " 0",
      sw,
      c,
    );
  // Bras projetés dans le plan de la caméra. Chaque coude suit une trajectoire
  // continue. Le raccourci de chaque os est indépendant. Le poignet se trouve
  // dix unités avant la paume dans le repère de Persona. Le costume, la main et
  // la manche sont dessinés par le même modèle, y compris au-dessus du papier.
  function player(who, t, x, y, s, face, o) {
    const base = play7(who, t, x, y, s, face, { ...o, hide: ["armL", "armR"] });
    const k = t + CAST[who].seed * 0.485,
      lean = (o.torsoLean || 0) + 0.64 * cos(k * 2.7);
    function pose(side, ex, ey, hx, hy) {
      const [sx, sy] = base["shoulder" + side];
      const a = (Math.atan2(face * (ex - sx), ey - sy) * 180) / PI;
      const b = (Math.atan2(face * (hx - ex), hy - ey) * 180) / PI;
      const armLen = [
        Math.hypot(ex - sx, ey - sy) / s / 58,
        (Math.hypot(hx - ex, hy - ey) / s - 10) / 54,
      ];
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      const p = {
        ...CAST[who],
        ...o,
        view: o.view || "three-quarter",
        facing: face,
        torsoLean: lean,
        armLen,
        ["arm" + side]: [a + lean, b - a],
      };
      function layer(part) {
        Persona.person(g, {
          ...p,
          paintHand: window.paintHand8,
          ["gesture" + side]: "paper",
          only: part + side,
        });
        return group(x, y + 363 * s - 3 * cos(3 * k), s, 0, g.innerHTML);
      }
      return { arm: layer("arm"), hand: () => layer("hand") };
    }
    // Quand l'avant-bras passe du dessin au corps, conserver le coude
    // du même côté de l'axe épaule-paume pour éviter un retournement.
    function bend(side, hx, hy, k) {
      const [x, y] = base["shoulder" + side];
      return pose(
        side,
        (x + hx) / 2 - k * (hy - y),
        (y + hy) / 2 + k * (hx - x),
        hx,
        hy,
      );
    }
    return { ...base, pose, bend };
  }
  function floor(y) {
    return group(
      0,
      0,
      1,
      0,
      rect(-440, y, 2000, 1100, P) +
        seq(17, (i) =>
          line(
            "M" + (-430 + 120 * i) + " " + y + "l" + (i - 8) * 139 + " 800",
            2.4,
            faint,
          ),
        ) +
        seq(6, (i) =>
          line("M-440 " + (y + 24 + 32 * i + 19 * i * i) + "h2000", 2.8, faint),
        ) +
        panel(-440, y - 36, 2000, 28) +
        paper7(-440, y - 10, 2000, 12, W, 2, 2),
      0.87,
    );
  }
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
      seq(14, (i) => line("M" + (i * 134 - 812) + " -480V19", 3, faint)) +
        panel(-900, -248, 1800, 26) +
        panel(-900, -221, 1800, 11) +
        seq(13, (i) => paper7(-782 + i * 126, h - 12, 115, 268, P, 2, 4)) +
        floor(h + 272) +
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
  // b15. La juge tient le fléau à deux mains. Elle interrompt son regard
  // vers le patient, appuie à gauche puis regarde les deux plateaux réagir.
  // Les coudes prennent appui sur le bord arrière de la table.
  function reversal(t) {
    const read = ease(t, 59.22, 0.42),
      lift = ease(t, 59.52, 0.38);
    const roll = spring(t, 59.99, 1.04),
      turn =
        10 +
        3 * lift -
        26 * roll +
        1.6 * sin((t - 59.94) * 11) * pulse(t, 60.57, 0.79);
    const angle = (turn * PI) / 180,
      right = ease(t, 61.76, 0.39),
      left = ease(t, 60.73, 0.27);
    const lean = -3 + 10 * read - 11 * roll + 6 * right;
    const px = 530,
      py = 937;
    const judge = player("JBGH", t, px, 747, 1.94, 1, {
      view: "front",
      expr: read > 0.7 ? "focused" : "neutral",
      blink: pulse(t, 59.39, 0.15) + pulse(t, 61.74, 0.17),
      look2: [read - 0.26 - 1.6 * left + 1.8 * right, 0.91 - 0.32 * read],
      torsoLean: lean * 0.4,
      headTilt: lean,
    });
    function grip(d) {
      const x = d * (152 + 12 * lift);
      return judge.pose(
        d < 0 ? "L" : "R",
        px + d * (98 + 7 * lift),
        990 + 10 * d * sin(angle),
        px + x * cos(angle),
        py + x * sin(angle),
      );
    }
    const l = grip(-1),
      r = grip(1);
    const pivot = group(
      px,
      py,
      1,
      turn,
      path("M-256 -6 Q0 -21 256 -6 L256 5 Q0 25 -256 5Z", pew, 5) +
        line("M-242 0 Q0 -7 242 0", 3, edge) +
        disc(0, 0, 23, Y, 5) +
        disc(0, 0, 9, I),
    );
    function saucer(d) {
      const x = px + d * 247 * cos(angle),
        y = py + d * 247 * sin(angle);
      const pendulum = lift * 4 * sin(10 * (t - 60)) * pulse(t, 59.92, 1.27);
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
    const desk =
      path("M132 1001L924 996L1082 1279H-10Z", P, 4) +
      seq(7, (i) =>
        line(
          "M" + (162 + i * 122) + " 1005l" + (i - 3) * 41 + " 271",
          2,
          faint,
        ),
      ) +
      bench(530, 1278, 1120, 258) +
      path("M350 1257Q406 1232 691 1241Q752 1262 682 1268H397Z", hatch7);
    return (
      wall(530, 571, 681, 451) +
      judge.svg +
      desk +
      l.arm +
      r.arm +
      path("M507 1223 L519 902 L530 865 L542 902 L559 1223 Z", pew, 5) +
      line("M530 998V1224", 5, edge) +
      paper7(452, 1217, 156, 20, Y, 5, 5) +
      paper7(431, 1236, 198, 31, pew, 5, 6) +
      pivot +
      saucer(-1) +
      saucer(1) +
      l.hand() +
      r.hand()
    );
  }

  // b16. La main gauche saisit le bord du plan et accompagne la descente
  // en remontant le long du papier. L'autre stabilise l'enveloppe, se place
  // sur la pointe du rabat, le referme, presse et se retire après la prise.
  function choice(t) {
    const choose = ease(t, 62.94, 0.76),
      insert = ease(t, 63.85, 0.94);
    const close = ease(t, 64.99, 0.64),
      press = pulse(t, 65.62, 0.35),
      look = ease(t, 66, 0.66);
    const free = ease(t, 65.88, 0.55),
      grab = ease(t, 64.37, 0.57);
    const x = 388 + 119 * choose + 25 * insert,
      y = 1051 - 78 * choose + 208 * insert;
    const angle = -11 * (1 - choose),
      theta = (angle * PI) / 180;
    const mx = x - 137 * cos(theta) - 15 * insert - 23 * free,
      my =
        y -
        137 * sin(theta) +
        39 * choose -
        122 * insert +
        37 * close +
        6 * free;
    const tip = 967 + 219 * close;
    const rx = 687 - 116 * grab - 35 * close + 173 * free,
      ry = 1086 - 92 * grab + 189 * close + 6 * press - 64 * free;
    const p = player("PAT1", t, 532, 774, 2.24, 1, {
      view: "front",
      expr: look > 0.36 ? "calm" : "focused",
      look2: [
        -0.87 + 0.8 * choose + 0.51 * grab - 0.48 * close - 0.65 * look,
        0.82 - 1.15 * look,
      ],
      headTilt: -9 + 12 * choose + 5 * press - 6 * look,
      torsoLean: -4 + 5 * choose + 3 * press,
      blink: pulse(t, 63.04, 0.17) + pulse(t, 65.85, 0.21),
    });
    const [sx, sy] = p.shoulderL;
    const proj = 0.2 - 0.54 * choose - 0.03 * insert;
    const l = p.pose(
      "L",
      (sx + mx) / 2 + proj * (my - sy),
      (sy + my) / 2 - proj * (mx - sx),
      mx,
      my,
    );
    const r = p.bend(
      "R",
      rx,
      ry,
      -0.53 - 0.15 * grab + 0.51 * close - 0.25 * free,
    );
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
      panel(120, 1302, 52, 249) +
      panel(874, 1302, 52, 249) +
      panel(42, 1323, 956, 77) +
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
      "M369 1080 Q450 " + (1080 + tip) / 2 + " 534 " + tip + " L699 1080Z",
      W,
      4,
    );
    const front =
      path("M368 1076L534 1172L700 1076V1262H368Z", W, 4) +
      line("M370 1262 L481 1164 M697 1261 L582 1161", 3);
    const book = group(
      252,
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
      838,
      789,
      1,
      0,
      panel(-123, -569, 264, 392) +
        paper7(-104, -552, 222, 347, W, 3, 3) +
        paper7(-8, -552, 16, 351, W, 3, 3) +
        path("M-98 -342L-20 -423V-361L-98 -275Z", pew) +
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
      seq(10, (i) => line("M" + (-58 + i * 138) + " 156v1160", 2.5, faint)) +
      floor(1320) +
      panel(-78, 288, 1208, 17) +
      panel(132, 793, 244, 16) +
      path("M151 809H193L151 851Z M351 809H309L351 851Z", pew, 3) +
      panel(38, 987, 1040, 25) +
      panel(38, 1012, 1040, 9) +
      win +
      group(0, 0, 1, 0, path("M211 941L329 877L626 1091H243Z", Y), 0.133);
    return (
      room +
      book +
      unit("seated", "M-310 144H1380V1130H-310Z", p.svg) +
      table +
      deskLamp +
      leaf(223, 1194, 0.68, 11) +
      leaf(823, 1189, 0.75, -9) +
      env +
      (close < 0.5 ? lid : "") +
      l.arm +
      r.arm +
      map7(x, y, 0.88, angle, 1, 0) +
      front +
      (close >= 0.5 ? lid : "") +
      group(
        536,
        1185,
        spring(t, 65.7) * 0.78,
        4,
        disc(0, 0, 43, Y, 5) + type("§", 0, 20, 60),
      ) +
      // La main gauche reste en lisière du pli, jamais au centre du plan.
      unit("cuff", "M204 965H" + mx + "V1244H204Z", l.arm) +
      l.hand() +
      unit(
        "fold",
        "M636 1000H888V1250H490V" + (1077 - 156 * grab) + "H636Z",
        r.arm,
      )
    );
  }

  // b17. Plan d'ensemble de la salle. Lecture en silence, coup d'œil aux deux
  // pupitres, puis le geste de la cour désigne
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
    const justice = player("JOLG", t, 529, 707 + 8 * stop, 1.45, 1, {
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
    });
    // Les deux mains tiennent le jugement par ses bords. La droite
    // le lâche puis ouvre le geste vers la place du mandataire.
    const jx = 439 - 19 * who + 13 * done,
      jy = 886 + 5 * read - 10 * who;
    const jl = justice.bend("L", jx, jy, 0.42);
    const jr = justice.bend(
      "R",
      jx + 136 + 75 * who + 43 * send - 63 * done,
      jy + 10 - 59 * send + 71 * done,
      0.47 - 0.12 * done,
    );
    const decree = group(
      jx + 64,
      jy - 4,
      1,
      -2 + 5 * send,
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
    const a = player(
      "BEK",
      t,
      290 + 6 * read - 11 * pull,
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
      },
    );
    // La dame garde sa main gauche au bord du plan. La droite se retire,
    // hésite, puis se rapproche du col. Le plan ne traverse jamais la table.
    const al = a.pose("L", 198 + 8 * read, 1126, 250, 1180 + 10 * pull);
    const ar = a.bend(
      "R",
      443 + 6 * pull - 36 * answer,
      1179 - 87 * pull - 57 * answer,
      0.26 + 0.36 * pull,
    );
    const b = player("INS", t, 771, 930 + 8 * nod, 1.49, -1, {
      blink: pulse(t, 67.18, 0.18) + pulse(t, 70.04, 0.16),
      expr: "focused",
      headTilt: 6 - 11 * read + 8 * nod,
      torsoLean: 4 + 4 * nod - 4 * read,
      look2: [0.17 + 0.77 * read, 0.71 - 1.34 * read + 0.6 * done],
    });
    // L'administrateur accompagne le rabattement du dossier de la main
    // gauche en immobilisant le coin opposé de l'autre main.
    const lower = ease(t, 69.77, 0.68);
    const br = b.pose("R", 656, 1106 + 7 * nod, 679, 1199 + 5 * nod);
    const bl = b.pose(
      "L",
      861 - 18 * lower,
      1090 + 46 * lower,
      818 - 13 * lower,
      1146 + 75 * lower,
    );
    const backdrop =
      wall(530, 549, 676, 505) +
      paper7(409, 591, 240, 319, pew, 4, 24) +
      group(0, 0, 1, 0, rect(416, 607, 222, 287, H), 0.23) +
      justice.svg +
      path("M247 900H827L849 918H207Z", P, 3) +
      bench(528, 918, 643, 315, "HAMM") +
      jl.arm +
      jr.arm +
      decree +
      jl.hand() +
      jr.hand() +
      line("M127 1299Q581 1289 947 1298", 4, edge);
    const notes = group(
      748,
      1194,
      0.82,
      -2,
      paper7(-96, -63, 192, 132, Y, 4, 4) +
        paper7(-88, -70, 175, 124, W, 4, 3) +
        seq(4, (i) => arc(-11, -42 + i * 20, 112, 3, 3, edge)) +
        group(
          0,
          -62,
          1,
          0,
          path("M-96 0H96V" + 132 * lower + "H-96Z", Y, 3) +
            group(0, 68, lower, 0, line("M-51 -9H51M-35 7H39", 3)),
        ),
    );
    const desk =
      path("M187 1163H880L959 1277H110L187 1163Z", W, 5) +
      panel(165, 1294, 44, 274) +
      panel(858, 1294, 44, 274) +
      panel(135, 1294, 794, 169) +
      seq(3, (i) => paper7(151 + 257 * i, 1312, 246, 133, P, 3, 4)) +
      paper7(106, 1275, 854, 21, pew, 5, 4) +
      seq(3, (i) =>
        line("M415 " + (1184 + i * 21) + "l" + (81 + 33 * i) + " 4", 2, faint),
      );
    const frame =
      backdrop +
      unit("seated", "M-99 280H1242V1244H-99Z", b.svg + a.svg) +
      desk +
      map7(346, 1208, 0.74, -4, 1, 0) +
      notes +
      al.arm +
      ar.arm +
      br.arm +
      bl.arm;
    const s = 0.92 + 0.07 * read + 0.94 * focus + 0.055 * wait;
    const camX = 530 + (306 - 530) * focus,
      camY = 928 + 10 * focus;
    const views = group(
      530 - 66 * focus,
      933,
      s,
      0,
      group(-camX, -camY, 1, 0, frame),
    );
    return (
      views +
      group(
        546,
        702,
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
