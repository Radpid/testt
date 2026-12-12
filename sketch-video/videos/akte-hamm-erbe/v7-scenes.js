// AKTE 10. Les accessoires, décors et poses des trois essais vivent dans un
// seul espace. À gauche, le fermier. À droite, son médecin. Axe conservé.
(() => {
  const { sky, hill, barn, wheat, ground, survey, price } = rural7;
  const { panel, faces, rays } = comic7;
  const frame = "M14 311 L1064 308 L1066 1431 L14 1436Z";
  function field(t) {
    const view = group(
      0,
      0,
      1,
      0,
      group(
        538,
        871,
        1.25,
        0,
        group(-540, -540, 1, 0, sky(t, 0.5) + hill(t, 0) + ground(t)),
      ),
      0.84,
    );
    const fence = group(
      0,
      1350,
      1,
      0,
      paper7(-55, 0, 1190, 94, P, 4) +
        rect(-49, 1, 1190, 89, hatch7) +
        seq(6, (i) =>
          group(
            101 + i * 175,
            44,
            1,
            0,
            disc(0, 0, 6, I) +
              line("M12 0q68 -19 142 -8M23 15q71 4 114 -6", 3, grey7),
          ),
        ) +
        seq(9, (i) =>
          wheat(
            (i < 4 ? 14 : 827) + i * 25,
            138 - i * 5,
            0.87 + 0.38 * sin(7 * i),
            t,
          ),
        ),
    );
    return view + hookA(t, true) + fence;
  }
  window.hybrid7 = (t) => {
    const dive = ease(t, 1.35, 0.32),
      lift = ease(t, 2.4, 0.175) - ease(t, 3.83, 0.24);
    let art = "";
    if (dive < 1) art = cam(514, 1108, 1 + 0.21 * dive, 0, field(t));
    if (dive > 0) {
      const k = 1250 - 1310 * dive;
      const d = "M" + k + " 303l-165 1146H1100V303Z";
      art +=
        clip7("cropFarm", d, rect(-2, 299, 1084, 1160, P) + hookB(t)) +
        (dive < 1
          ? line("M" + k + " 303l-165 1146", 38, I) +
            line("M" + k + " 303l-165 1146", 28, Y)
          : "");
    }
    const reveal =
      lift > 0
        ? group(
            0,
            -24 - 620 * (1 - lift),
            1,
            0,
            rect(5, 298, 1070, 590, P) +
              path("M0 846L1080 820V855L0 910Z", P) +
              cam(538, 589, 1.075, 0, faces(t)),
          )
        : "";
    art = panel("hybrid", frame, art + (lift > 0 ? reveal : ""));
    return (
      art +
      (dive < 1
        ? group(
            0,
            -125 * dive,
            1,
            0,
            tag7(528, 417, "أرض للطبيب؟", 92, 624, -2.4) +
              line("M291 503Q448 478 760 476", 7, I, ease(t, 0.1, 0.38)),
            1 - dive,
          )
        : "")
    );
  };
})();

// Raccord sur la cuisine du chapitre précédent. Personne ne joue une agonie.
// Le bol revient exactement à sa place, la chaise aussi. Lui seul manque.
(() => {
  const { seat, kitchen, mug, windowView, table } = home7;
  const reach = (x, y, s, a, b) => [(a - x) / s, (b - y) / s - 363];
  const seated = (t) => {
    const offer = ease(t, 37.54, 0.8),
      nod = pulse(t, 38.17, 0.61),
      px = 302,
      py = 772,
      scale = 1.77;
    const farmer = play7("PAT1", t, px, py, scale, 1, {
      expr: "smile",
      headTilt: -4 + 8 * nod,
      torsoLean: 2 + 4 * offer,
      look2: [0.82, 0.81 - 0.85 * offer],
      blink: pulse(t, 38.41, 0.2),
      armL: [-11, 14],
      reachR: reach(px, py, scale, 421 - 98 * offer, 1109 - 119 * offer),
      bendR: 1,
    });
    return farmer;
  };
  window.homeEnd7 = (t) => {
    const still = Math.min(t, 42.12),
      gone = t >= 39.1,
      fade = ease(t, 39.12, 2.85);
    const background =
      kitchen(still) + windowView(still) + seat(281, 910) + seat(806, 910);
    const handBack = ease(t, 38.08, 0.81),
      stretch = ease(t, 39.1, 0.84),
      set = ease(t, 39.87, 0.52),
      rest = ease(t, 40.5, 0.71),
      touch = ease(t, 41.05, 0.72),
      sigh = ease(t, 41.73, 1.22);
    const lx = gone ? 754 - 56 * stretch + 49 * rest : 744,
      ly = 720 + 27 * set + 24 * sigh;
    const mx = gone ? 624 - 174 * stretch : 503,
      my = gone ? 995 + 121 * set : 1103;
    const friend = play7("BEK", t, lx, ly, 1.83, -1, {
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
      reachR: reach(
        lx,
        ly,
        1.83,
        gone ? mx + 55 + 145 * rest : 596 + 100 * handBack,
        gone ? my + 9 - 156 * rest + 58 * sigh : 1096 + 28 * handBack,
      ),
      reachL: reach(lx, ly, 1.83, lx + 94 - 51 * touch, ly + 333 - 149 * touch),
      bendL: 1,
      bendR: 1,
    });
    let front = friend.svg;
    if (!gone) {
      const man = seated(t);
      front +=
        man.svg +
        table() +
        mug(t, man.handR[0] + 77, man.handR[1], 0) +
        man.layer("handR");
    } else {
      const px = mx + (friend.handR[0] - 55 - mx) * (1 - set),
        py = my + (friend.handR[1] - 9 - my) * (1 - set);
      front +=
        table() +
        group(
          450,
          1166,
          1,
          0,
          path("M-87 0 Q0 -15 85 -1 Q-5 20 -87 0Z", hatch7),
          0.64 * set,
        ) +
        mug(
          still,
          px,
          py,
          2 * pulse(t, 40.23, 0.25),
          1 - ease(t, 40.86, 1.52),
        ) +
        friend.layer("handR");
    }
    const last = group(
      0,
      0,
      1,
      0,
      rect(59, 514, 948, 839, "#D9D9D1"),
      fade * 0.13,
    );
    const k = gone
      ? 1 + 0.205 * ease(t, 39.16, 4.9)
      : 1 + 0.07 * ease(t, 37.55, 1.55);
    return cam(360, 933, k, 0, background + front + last);
  };
})();

// Épilogue. Le médecin écarte le paquet. Les sanctions évoquées ensuite
// représentent un risque théorique pour la profession. On change d'interprète.
(() => {
  const aim = (x, y, k, u, v) => [(u - x) / k, (v - y) / k - 363];
  const { panel, rays } = comic7;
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
    const x = 388 + 161 * give - 130 * back,
      y = 1162;
    const a = play7("PAT1", t, 259, 793, 1.9, 1, {
      expr: t < 74.28 ? "smile" : t < 75.2 ? "focused" : "calm",
      headTilt: 3 + 5 * give - 11 * stop + 11 * settle,
      torsoLean: 7 * give - 6 * stop + 3 * back,
      talk: (0.28 + 0.17 * cos(t * 26)) * (1 - pause),
      look2: [0.78, 0.66 - 0.78 * give + 0.74 * back],
      reachR: aim(
        259,
        793,
        1.9,
        x - 91 - 76 * stop + 73 * back,
        y - 79 + 38 * stop - 25 * back,
      ),
      bendR: 1,
      armL: [-9, 26],
    });
    const bx = 798,
      by = 757,
      bs = 2.15;
    const b = play7("MED", t, bx, by, bs, -1, {
      expr: t < 73.51 ? "calm" : t < 75.59 ? "focused" : "smile",
      headTilt: 6 * attend - 5 * stop + 6 * shake + 6 * back,
      torsoLean: 1 + 5 * attend - 4 * pause + 11 * back,
      look2: [0.88 - 0.69 * shake, 0.07 + 0.86 * attend + 0.47 * back],
      blink: pulse(t, 73.71, 0.19) + pulse(t, 75.67, 0.17),
      talk: (0.36 + 0.19 * sin(33 * t)) * (stop - settle),
      reachR: aim(
        bx,
        by,
        bs,
        686 - 98 * pause + 60 * stop - 125 * back + 64 * settle,
        1081 - 282 * pause + 268 * stop + 4 * back,
      ),
      bendR: 1,
      armL: [-9, 27],
    });
    const bg = group(0, 0, 1, 0, office7.room(t), 0.67) + shelf();
    const desk =
      paper7(23, 1085, 1035, 247, W, 5) +
      paper7(-23, 1209, 1129, 144, soft7, 4) +
      rect(8, 1211, 1050, 18, hatch7) +
      line("M16 1234h1050M739 1154h176M100 1178h253", 3, grey7) +
      group(x, 1163, 1, 0, path("M-148 0Q4 -29 148 2Q50 21 -148 0Z", hatch7)) +
      group(
        858,
        1141,
        1,
        0,
        paper7(-57, -101, 114, 106, W, 4) +
          paper7(-42, -134, 84, 33, soft7, 4) +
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
    const f = play7("MEDG", t, x, y, s, 1, {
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
      reachL: aim(x, y, s, 310, 1162 - 74 * arrive + 4 * sin(5 * t)),
      bendL: -1,
      reachR: aim(x, y, s, 721 - 52 * turn, 1142 - 65 * arrive - 101 * turn),
      bendR: 1,
    });
    const book = group(
      506,
      1128 - 62 * arrive + 10 * sin(t * 4),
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
          -115,
          1,
          0,
          path(
            "M0 0Q" +
              (-156 + 290 * turn) +
              " -40 " +
              (-183 + 360 * turn) +
              " -35v275L0 296Z",
            P,
            3,
          ),
          pulse(t, 77.49, 0.79),
        ),
    );
    const bg =
      group(0, 0, 1, 0, office7.room(t) + shelf(), 0.54) +
      group(795, 731, 0.53, 1.7, certificate());
    const warning = group(
      528,
      1184 + 421 * (1 - show),
      1,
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
      1 + 0.085 * read - 0.076 * turn + 0.033 * shock,
      0,
      bg + f.svg + book + f.layer(["handR", "handL"]) + warning,
    );
  }
  function license(t) {
    // Une autre médecin lève les yeux de son règlement et retient le cadre
    // qui penche. La possibilité d'un retrait reste explicitement une question.
    const tip = ease(t, 80.39, 0.51),
      wobble = sin(9 * (t - 80.39)) * pulse(t, 80.39, 1.81),
      catchIt = ease(t, 80.61, 0.48),
      raise = ease(t, 81.4, 0.78);
    const a = group(
      694,
      594,
      1,
      -8 * tip + 7 * wobble + 7 * raise,
      line("M-142 108L0 0L142 108", 4) +
        disc(0, 0, 10, I) +
        group(0, 311, 1, 0, certificate()),
    );
    const b = play7("MEDG", t, 284, 877, 2.1, 1, {
      expr: t < 80.57 ? "focused" : t < 81.41 ? "shock" : "worried",
      headTilt: 1 - 17 * tip + 10 * raise,
      torsoLean: 1 + 7 * catchIt - 4 * raise,
      look2: [0.85, 0.54 - 1.42 * tip + 0.42 * catchIt],
      blink: pulse(t, 81.14, 0.135),
      reachR: aim(
        284,
        877,
        2.1,
        426 + 125 * catchIt - 49 * raise,
        1196 - 176 * catchIt + 23 * raise,
      ),
      bendR: 1,
      armL: [-19, 66],
    });
    return cam(
      558,
      858,
      1 + 0.085 * tip,
      0,
      group(0, 0, 1, 0, office7.room(t), 0.43) +
        a +
        b.svg +
        b.layer("handR") +
        group(
          834,
          1117,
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
    const on = ease(t, at[i] - 0.07, 0.14) - ease(t, at[i + 1] || 85.24, 0.15),
      beat = pulse(t, at[i] - 0.12, 0.58);
    const x = [227, 533, 836][i],
      s = 1.84 + 0.18 * beat;
    const player = play7(
      who[i],
      t,
      x,
      820 - 26 * beat + 7 * cos(t * 4 + i),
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
        armR: [8 + 11 * on, -4 - 151 * on],
        armL: [-4 - 7 * beat, 24 + 55 * beat],
        torsoLean: 2 * sin(5 * t + i),
      },
    );
    const sliced = [
      "M56 519H397L338 1331H59Z",
      "M400 517H702L673 1331H339Z",
      "M706 518H996V1334H676Z",
    ][i];
    return (
      clip7(
        "staff" + i,
        sliced,
        rect(42, 504, 961, 856, soft7) +
          rect(38, 509, 967, 867, hatch7) +
          group(
            0,
            0,
            1,
            0,
            rect(38, 509, 967, 876, Y) + comic7.rays(x, 821, 1, W, 0.51, 2 * t),
            on,
          ) +
          player.svg +
          group(x - 76, 640, beat, -34, ticks(0, 0, 0.49, 0)),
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
    const mid = play7("PF1", t, x, y, s, 1, {
      view: "front",
      expr: look > 0.6 ? "smile" : "focused",
      headTilt: 6 * offer - 10 * look + 6 * pulse(t, 87.59, 0.48),
      blink: pulse(t, 86.87, 0.15),
      look2: [
        -0.41 + 0.98 * ease(t, 86.05, 0.55) - 0.57 * look,
        0.94 * offer - 0.94 * look,
      ],
      reachR: [76, -146 - 56 * offer + 10 * ask],
      reachL: [-75, -143 - 58 * offer + 12 * ask],
      bendR: 1,
      bendL: -1,
    });
    const sides = seq(2, (i) => {
      const askTime = ask * (i ? 1 : 0.9),
        turn = ease(t, 86.88 + i * 0.19, 0.28);
      return play7(
        i ? "AZU" : "MED",
        t,
        i ? 822 : 212,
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
          armR: [18 + 13 * offer, 49 - 74 * offer + 65 * askTime],
          armL: [-12 - 17 * askTime, 31 - 125 * askTime],
        },
      ).svg;
    });
    const [u, v] = mid.handR,
      [z, w] = mid.handL;
    const map = map7((u + z) / 2, (v + w) / 2 - 26, 1.05, 3 * cos(t * 4));
    let bg =
      group(0, 0, 1, 0, office7.room(t), 0.67) +
      group(514, 806, 1, 0, disc(0, 0, 250, Y), 0.23);
    let common = bg + sides + mid.svg + map + mid.layer(["handL", "handR"]);
    const speech = group(
      536,
      1200 + 65 * (1 - ask),
      spring(t, 87.53, 0.39),
      -3,
      path(
        "M-246 -83Q-306 -48 -268 50Q-254 93 183 80Q287 74 266 -34Q258 -91 143 -87L98 -87L36 -142L28 -87Z",
        W,
        6,
      ) +
        line("M-181 22L182 13", 51, Y, ease(t, 87.73, 0.34)) +
        type("مع ولا ضد؟", 0, 35, 94, I, 425),
    );
    common += speech;
    return cam(524, 825, 1 + 0.11 * (1 - unite), -0.9 * (1 - unite), common);
  };
})();
