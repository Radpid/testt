/* AKTE 10 · Les mains changent de rôle au cours des trois phrases.
 * Le médecin tient une facture, le mandataire s'en saisit, la dame refuse le
 * plan qui lui est présenté. La décision entre en scène par le même geste.
 * Tout est rejouable au timecode Audio12, indépendamment de la lecture.
 */
(() => {
  const ash = "#9A9A94",
    pale = "#E9E9E4",
    graphite = "#4A4A46";

  // Les acteurs sont photographiés sur deux plans. La main passe devant
  // l'accessoire sans masquer l'avant-bras derrière la table.
  function player(who, t, x, y, s, face, pose) {
    // Les coudes sont dirigés explicitement dans le plan de la caméra.
    // Les longueurs projetées changent quand un bras revient vers le torse.
    // Persona conserve les manches, les poignets et le même trait à chaque plan.
    const { gripL, gripR, ...acting } = pose;
    const grips = { L: gripL, R: gripR };
    const hide = Object.keys(grips)
      .filter((k) => grips[k])
      .map((k) => "arm" + k);
    const body = play7(who, t, x, y, s, face, { ...acting, hide });
    const arms = {};
    for (const k of ["L", "R"])
      if (grips[k]) {
        const [x0, y0] = body["shoulder" + k],
          [ex, ey, hx, hy] = grips[k];
        const lean =
          (acting.torsoLean || 0) +
          0.64 * cos((t + CAST[who].seed * 0.485) * 2.7);
        const upper = (Math.atan2(face * (ex - x0), ey - y0) * 180) / PI;
        const lower = (Math.atan2(face * (hx - ex), hy - ey) * 180) / PI;
        const armLen = [
          Math.hypot(ex - x0, ey - y0) / (s * 58),
          (Math.hypot(hx - ex, hy - ey) / s - 10) / 54,
        ];
        const arm = play7(who, t, x, y, s, face, {
          ...acting,
          armLen,
          ["arm" + k]: [upper + lean, lower - upper],
          only: "arm" + k,
        });
        arms[k] = arm;
        body["hand" + k] = arm["hand" + k];
        body.svg += arm.svg;
      }
    const over = (keys) =>
      []
        .concat(keys)
        .map((key) => (arms[key.slice(-1)] || body).layer(key))
        .join("");
    return { ...body, over };
  }

  function table(y, w = 810, deep = 509) {
    const h = w / 2;
    return group(
      522,
      y,
      1,
      0,
      paper7(-h + 30, 9, w - 60, deep, pale, 4, 5) +
        rect(-h + 33, 18, w - 66, 23, H) +
        paper7(-h + 70, 59, w - 140, deep - 143, P, 3, 7) +
        seq(6, (i) =>
          line(
            "M" + (-h + 93 + (i * (w - 190)) / 5) + " 60v" + (deep - 145),
            1.9,
            "#D9D9D1",
          ),
        ) +
        wood(-h + 35, deep - 55, w - 70, 25) +
        paper7(-h, -15, w, 34, W, 5, 8) +
        line(
          "M-300 -4 l52 -2 m-146 11 l98 1 m440 -7 q52 3 81 0 m45 8 l75 0",
          2,
          ash,
        ),
    );
  }

  // Facture à coin rabattu. La même feuille ressort de la serviette de cuir.
  function invoice(x, y, s, r) {
    return group(
      x,
      y,
      s,
      r,
      path("M-116 -75 L80 -78 L114 -44 L116 76 L-115 79Z", W, 4) +
        path("M80 -78 L80 -43 L114 -44Z", pale, 4) +
        rect(-90, -45, 97, 17, Y) +
        line(
          "M-89 -38 l92 -1 M-87 -11 h152 M-88 8 l104 1 M-86 26 h95 M-87 46 h70",
          4,
          graphite,
        ) +
        disc(59, 25, 34, Y, 3.8) +
        type("€", 59, 44, 55, I, 54, "Kalam", 700),
    );
  }

  function stack(x, y, n, k) {
    return group(
      x,
      y,
      k,
      0,
      seq(n, (i) =>
        group(
          -12 * cos(i * 3),
          -16 * i,
          1,
          2.4 * sin(i * 137),
          paper7(-112, -21, 224, 24, i % 4 === 0 ? Y : W, 3, 3) +
            line("M-104 -11 h51 M47 -8 l53 -2", 2, ash),
        ),
      ) + path("M-116 " + (-16 * n - 10) + " l211 0 24 11 -213 4Z", W, 3),
    );
  }

  // Lambris, rayonnage et parquet suivent une perspective commune à chaque coupe.
  const wood = (x, y, w, h) =>
    paper7(x, y, w, h, pale, 3, 3) + rect(x, y, w, h, hatch7);
  function wall(y = 998) {
    return group(
      0,
      0,
      1,
      0,
      rect(-450, 15, 1950, 1300, "#F0F0EB") +
        seq(13, (i) =>
          line("M" + (-440 + i * 164) + " 89v1170", 2.4, "#D9D9D1"),
        ) +
        wood(-370, 352, 1790, 28) +
        wood(-370, 390, 1790, 9) +
        wood(-370, y, 1790, 24) +
        wood(-370, y + 29, 1790, 11) +
        seq(12, (i) => paper7(-409 + 150 * i, y + 59, 124, 1128 - y, P, 2, 2)) +
        wood(-399, 1196, 1820, 22) +
        path("M-399 1218H1421V1920H-399Z", P) +
        seq(11, (i) =>
          line(
            "M" + (-317 + i * 170) + " 1218l" + (i - 5) * 200 + " 715",
            2.5,
            "#CFCEC7",
          ),
        ) +
        line(
          "M-240 1299H1395M-240 1420H1395M-240 1592H1395M-240 1840H1395",
          2.3,
          "#D9D9D1",
        ),
      0.62,
    );
  }
  function shelf(x, y, s) {
    return group(
      x,
      y,
      s,
      0,
      wood(-22, -29, 326, 495) +
        paper7(0, 0, 284, 440, P, 3) +
        seq(3, (j) =>
          group(
            0,
            150 * j,
            1,
            0,
            seq(6, (i) =>
              group(
                28 + 43 * i,
                133,
                1,
                0,
                paper7(
                  -19,
                  -104 - (i % 3) * 10,
                  37,
                  106 + (i % 3) * 10,
                  i % 3 ? W : pale,
                  3,
                  3,
                ) +
                  rect(-14, -84, 28, 21, j === 0 && i === 3 ? Y : pale, 1.5) +
                  line("M-16 -96h31M-15 -13h31", 2, ash) +
                  disc(1, -34, 6, P, 2),
              ),
            ) + wood(-6, 133, 298, 16),
          ),
        ),
      0.8,
    );
  }
  function practice(t) {
    return group(
      0,
      0,
      1,
      0,
      group(
        248,
        773,
        1,
        -3,
        paper7(-82, -106, 164, 212, pale) +
          paper7(-68, -92, 136, 184, W, 3) +
          line("M-36 -60 h72 M-48 -31 h96 M-47 -9 h94 M-43 9 h53", 4, ash) +
          path("M5 53l-9 27 16 -9 18 10 -7 -28Z", Y, 3) +
          disc(13, 44, 21, Y, 3),
      ) +
        group(
          797,
          733,
          1,
          2,
          paper7(-75, -75, 150, 150, W) +
            path(
              "M-16 -47 H16 V-16 H47 V16 H16 V47 H-16 V16 H-47 V-16 H-16Z",
              Y,
              3,
            ),
        ) +
        line("M188 1007 h125 M724 1006 h176", 3, ash) +
        seq(4, (i) =>
          group(
            739 + i * 36,
            944,
            1,
            i === 3 ? -9 : 0,
            paper7(-17, -54, 34, 112, W, 2) +
              rect(-12, -37, 24, 16, i === 1 ? Y : pale) +
              disc(0, 34, 5, ash),
          ),
        ),
      0.64,
    );
  }

  function doctor(t) {
    // 44,88 → 45,88. Il tire la feuille de l’enveloppe. Lecture de gauche à droite.
    // 45,88. Le regard se bloque d’abord, puis les épaules reculent.
    // 46,51 → 47,55. La feuille retombe et sa main gauche soutient sa tempe.
    const u = t - 44.88,
      lift = ease(u, 0.08, 0.56),
      jolt = pulse(u, 0.98, 0.44),
      slump = ease(u, 1.58, 0.85),
      hand = ease(u, 1.41, 0.63),
      y = 794 - 26 * lift - 14 * jolt + 71 * slump;
    // Les pouces suivent les deux bords jusqu’au lâcher. Le bras gauche
    // se dégage avant de remonter le long de la joue vers la tempe.
    const fx = 515 - 3 * jolt + 44 * slump,
      fy = 1120 - 77 * lift - 6 * jolt + 95 * slump;
    const fa = -2 + 4 * jolt - 11 * slump;
    const gripY = 142 * sin((fa * PI) / 180);
    const doc = player("MED", t, 514, y, 2.16, 1, {
      view: "front",
      torsoLean: -3.8 * jolt - 5 * slump,
      headTilt: 3 + 5 * lift - 11 * jolt - 10 * slump,
      look2: [
        -0.58 + 0.95 * ease(u, 0.47, 0.42) - 0.39 * slump,
        0.98 - 0.36 * jolt,
      ],
      expr: u < 0.87 ? "focused" : u < 1.6 ? "shock" : "worried",
      blink: pulse(u, 0.24, 0.14) + 0.82 * pulse(u, 1.78, 0.41) + 0.55 * slump,
      gripL: [
        437 - 145 * hand,
        1088 - 7 * lift - 92 * hand,
        (fx - 138) * (1 - hand) +
          hand * (350 - 16 * slump) -
          54 * sin(PI * hand),
        (fy - gripY) * (1 - hand) + hand * (837 + 23 * slump + 6 * sin(17 * u)),
      ],
      gripR: [
        719 + 36 * slump,
        1051 - 47 * lift + 68 * slump,
        fx + 135,
        fy + gripY,
      ],
    });
    const file = invoice(fx, fy, 1.3, fa);
    const mail = group(
      510,
      1174,
      1.1,
      -2,
      path("M-146 -44L-34 -136Q0 -154 34 -136L146 -44V46H-146Z", pale, 4) +
        line("M-135 -38 L134 -38", 3, ash),
    );
    const flap = group(
      510,
      1174,
      1.1,
      -2,
      path("M-146 -44 L0 4 146 -44 V49 H-146Z", W, 4) +
        path("M-146 46L-20 -9 Q0 -16 20 -9 L146 46Z", W, 3),
    );
    const release = ease(u, 0.53, 0.18);
    return cam(
      509,
      880,
      0.94 + 0.024 * lift + 0.016 * jolt - 0.032 * slump,
      0,
      wall(1005) +
        practice(u) +
        paper7(324, 797, 398, 413, pale, 5, 65) +
        doc.svg +
        table(1219, 1000, 553) +
        stack(263, 1199, 6, 0.75) +
        stack(804, 1202, 9, 0.73) +
        mail +
        group(0, 0, 1, 0, flap, release) +
        file +
        group(0, 0, 1, 0, flap, 1 - release) +
        doc.over(["handR", "handL"]) +
        ticks(683, 617, 0.72 * spring(u, 0.98) * (1 - ease(u, 1.37, 0.34)), 28),
    );
  }

  function briefcase(x, y, s, r) {
    return group(
      x,
      y,
      s,
      r,
      line("M-43 49V15 Q-43 0 -29 0H29Q43 0 43 15V49", 21, I) +
        line("M-43 49V15 Q-43 0 -29 0H29Q43 0 43 15V49", 9, ash) +
        paper7(-158, 38, 316, 195, graphite, 6, 13) +
        rect(-155, 93, 310, 132, H) +
        path(
          "M-158 55Q-158 40 -142 38H142Q158 38 158 54L150 113Q0 161 -150 113Z",
          graphite,
          6,
        ) +
        line("M-140 104Q0 145 140 104", 3, ash) +
        paper7(-29, 111, 58, 50, Y, 5, 6) +
        disc(0, 132, 7, I) +
        rect(-4, 134, 8, 14, I),
    );
  }

  function entrance(t) {
    // b13, « دخل ». Les deux foulées alourdies par la serviette sont suivies
    // d'un balancement amorti une fois les pieds arrêtés. Le regard la précède.
    const u = t - 47.55,
      p = lin(u, 0, 1.24),
      stay = ease(u, 1.02, 0.37),
      a =
        17 * (1 - stay) * sin(2 * PI * 1.19 * p - 0.93) +
        7 * pulse(u, 1.26, 0.31);
    const door = group(
      315 - 29 * p,
      622,
      1,
      0,
      paper7(-112, -6, 314, 620, pale, 4, 4) +
        rect(-93, 15, 277, 582, H) +
        path("M-92 14L-156 77V649L-92 603Z", W, 5) +
        disc(-134, 361, 12, Y, 5),
    );
    const step = Persona.mix(
      Persona.Pose.walk(1.19 * p),
      Persona.Pose.stand,
      stay,
    );
    const admin = player("INS", t, 312 + 332 * p, 735, 1.48, 1, {
      ...step,
      bodyView: "side",
      view: stay > 0.89 ? "three-quarter" : "side",
      blink: pulse(u, 1.24, 0.19),
      expr: "focused",
      armR: [-6 + 0.38 * a, 8],
      torsoLean: 4 + 2 * sin(PI * p * 7) - 3 * stay,
      headTilt: -5 * stay + 2 * sin(PI * p * 7),
      look2: [0.87, 0.08 - 0.23 * stay],
    });
    return group(
      0,
      0,
      1,
      0,
      group(
        -38 * p,
        0,
        1,
        0,
        wall(963) +
          shelf(852, 645, 1.16) +
          group(
            606,
            574,
            0.66,
            0,
            disc(0, 0, 85, W, 4) +
              disc(0, 0, 75, pale, 2) +
              seq(12, (i) => group(0, 0, 1, 30 * i, line("M0 -71v8", 3))) +
              line("M-26 -34L0 0 46 -20", 5) +
              disc(0, 0, 7, Y, 2),
            0.59,
          ),
      ) +
        group(0, 0, 1, 0, door, 0.8) +
        group(
          312 + 332 * p,
          1274,
          1,
          0,
          path("M-121 2 Q-73 -14 129 -4Q158 4 88 8L-81 9Z", pale),
        ) +
        admin.svg +
        briefcase(...admin.handR, 0.76, a) +
        admin.over("handR"),
    );
  }

  function openCase(t) {
    // b13, 49,13. Raccord dans l'axe du sac. La main éloignée soulève
    // le rabat, la main proche retire les dettes et les retourne vers nous.
    const u = t - 49.13,
      unlock = out(u, 0.05, 0.33),
      lift = ease(u, 0.42, 0.67),
      sort = ease(u, 1.22, 0.78);
    const man = player("INS", t, 379, 754, 2.22, 1, {
      headTilt: 3 + 9 * unlock - 9 * sort,
      expr: "focused",
      look2: [0.41 + 0.36 * sort, 0.95 - 0.51 * sort],
      // L’épaule passe derrière la serviette. Le poignet gauche suit
      // le coin du cuir et le droit ne change pas de bord pendant l’extraction.
      gripL: [212 - 9 * unlock, 1000 - 22 * unlock, 273, 1071 - 61 * unlock],
      gripR: [
        438 + 18 * lift + 110 * sort,
        1047 - 21 * lift + 20 * sort,
        490 + 78 * lift + 95 * sort,
        1102 - 103 * lift - 44 * sort,
      ],
    });
    const [xa, ya] = man.handR;
    return cam(
      509,
      970,
      0.965 + 0.029 * lift,
      0,
      wall() +
        shelf(872, 484, 1.55) +
        man.svg +
        table(1205, 1020, 555) +
        group(
          455,
          1085,
          1,
          0,
          paper7(-184, -43 - 94 * unlock, 368, 206, graphite, 6, 9) +
            paper7(-164, -23 - 98 * unlock, 328, 190, pale, 4, 8) +
            rect(-158, -14 - 98 * unlock, 316, 110, H),
        ) +
        group(
          xa + 53,
          ya + 34,
          0.74,
          -3 + 14 * sort,
          invoice(-5, 30, 1, 4 + 10 * sort) +
            invoice(8, 19, 1, 4 * sort) +
            invoice(0, 0, 1, -17 * sort),
        ) +
        man.over(["armL", "armR"]) +
        group(
          455,
          1103,
          1,
          0,
          paper7(-194, -14, 388, 136, graphite, 5, 10) +
            rect(-186, -9, 372, 124, H) +
            line("M-174 96H170", 3, ash) +
            paper7(-30, -18, 60, 56, Y, 4, 6) +
            disc(0, 4, 9, I),
        ) +
        stack(791, 1191, 3, 0.72) +
        ticks(751, 811, 0.55 * spring(u, 1.49), 33),
    );
  }

  function atTable(t) {
    // 51,59. Sa demande est portée par le plan. La dame regarde d'abord
    // les bornes, puis le visage de l'homme. Il attend une réponse.
    // 54,20. Elle anticipe d'un retrait, relève le poignet et refoule le plan.
    // Le bassin des deux reste fixe ; c'est l'orientation des épaules qui trahit l'effort.
    const u = t - 51.51,
      show = ease(u, 0.16, 0.62),
      hold = ease(u, 1.32, 0.56),
      push = ease(u, 2.93, 0.44),
      stop = pulse(u, 3.27, 0.23),
      reach = ease(u, 2.28, 0.6),
      back = pulse(u, 2.23, 0.66);
    const left = 304,
      right = 759,
      s = 1.89,
      y = 820,
      mx = 498 + 70 * show - 83 * push + 6 * stop,
      my = 1193 - 105 * show - 14 * hold + 30 * push,
      edgeL = mx - 132,
      edgeR = mx + 132;
    const ins = player("INS", t, left, y, s, 1, {
      talk:
        (0.21 + 0.14 * sin(23 * u) + 0.1 * cos(31 * u)) *
        show *
        (1 - ease(u, 2.1, 0.37)),
      expr: push > 0.37 ? "worried" : "focused",
      look2: [0.95, 0.78 - 0.69 * hold],
      torsoLean: 5.1 * show - 8.5 * push,
      headTilt: -4 + 8 * show - 9 * hold + 6 * push,
      gripL: [193, 1085, 229, 1172],
      gripR: [309 + 18 * show - 43 * push, 1085 + 6 * hold, edgeL, my],
      blink: pulse(u, 1.04, 0.16) + pulse(u, 3.11, 0.16),
    });
    const bek = player("BEK", t, right, y - 9 + 5 * reach, s, -1, {
      talk: (0.32 + 0.25 * sin(23 * u)) * pulse(u, 2.65, 0.67),
      expr: reach > 0.33 ? "angry" : show > 0.38 ? "worried" : "neutral",
      blink: pulse(u, 0.72, 0.16) + pulse(u, 2.35, 0.17),
      look2: [0.89, 0.12 + 0.7 * show - 0.74 * hold],
      torsoLean: -3 * show - 5 * back + 6 * push,
      headTilt:
        -5 * back +
        13 * show -
        14 * hold +
        10 * sin(16 * u) * pulse(u, 2.47, 0.96),
      gripL: [880, 1080, 818, 1165],
      gripR: [
        761 - 13 * push,
        1087 + 6 * reach,
        695 + (edgeR - 695) * reach,
        1170 + (my - 1170) * reach,
      ],
    });
    const light = group(
      531,
      665,
      1.24,
      0,
      paper7(-116, -146, 232, 272, W, 5) +
        path("M-102 -126H100V110H-102Z", pale, 3) +
        line("M-100 49Q-21 -10 103 11 M-99 7Q-34 34 100 48", 4, ash) +
        path("M-100 -18L-31 -126H30L-100 49Z M-100 68L45 -126H61L-100 86Z", W) +
        line("M0 -123V109M-102 -15H98", 9, graphite) +
        paper7(-139, 112, 278, 24, W, 4),
      0.52,
    );
    return cam(
      536,
      943,
      0.885 + 0.03 * hold + 0.009 * stop,
      0,
      wall(932) +
        shelf(-120, 575, 1.36) +
        shelf(857, 575, 1.36) +
        light +
        ins.svg +
        bek.svg +
        table(1191, 1020, 558) +
        map7(mx, my, 0.94, 3 * (1 - show) - 4 * push, 1, 0) +
        ins.over(["handR", "handL"]) +
        bek.over(["handR", "handL"]) +
        ticks(656, 978, 0.59 * pulse(u, 3.03, 0.47), 14),
    );
  }

  function court(t) {
    // 55,04. Le magistrat relit le dossier et confirme les deux refus du recours.
    // Le changement de cour est porté par le changement de robe et de visage.
    // 56,88. À l'explication du motif, la juge désigne le règlement.
    // La dame, soulagée, serre la décision contre son cœur.
    const u = t - 55.04,
      next = u > 0.9,
      first = out(u, 0.36, 0.19),
      second = out(u, 0.81, 0.19),
      hit = pulse(u, 0.46, 0.21) + pulse(u, 0.9, 0.22),
      lift = ease(u, 1.27, 0.61),
      focus = ease(u, 1.81, 0.61),
      incline = pulse(u, 2.42, 0.58),
      nod = pulse(u, 0.45, 0.43) + pulse(u, 2.81, 0.62);
    const bench = group(
      522,
      837,
      1,
      0,
      seq(9, (i) =>
        group(
          (i - 4) * 79,
          0,
          1,
          0,
          paper7(-39, -169, 78, 398, pale, 2, 2) +
            rect(-27, -143, 54, 352, W, 2),
        ),
      ) +
        paper7(-393, -209, 786, 53, W, 4) +
        rect(-385, -188, 770, 19, H) +
        paper7(-401, -229, 802, 26, pale, 4),
      0.54,
    );
    const judge = player(next ? "JOLG" : "JLGB", t, 374, 770, 1.54, 1, {
      talk: (0.23 + 0.14 * sin(u * 22)) * focus,
      expr: lift > 0.6 ? "calm" : "focused",
      headTilt: 8 - 14 * lift + 7 * incline,
      torsoLean: 2 * nod,
      look2: [0.41 + 0.47 * focus, 0.68 - 0.44 * focus],
      gripR: [
        526,
        914 + 8 * hit - 14 * focus,
        492 - 5 * focus,
        961 + 13 * hit - 23 * focus,
      ],
      gripL: [216, 921, 250, 968 - 15 * focus],
    });
    const doc = group(
      368,
      961,
      1,
      0,
      path(
        "M-134 -46Q-70 -67 0 -41Q54 -77 134 -45L133 61Q48 42 0 70Q-63 49 -139 61Z",
        W,
        5,
      ) +
        line("M0 -38V64", 3) +
        seq(4, (i) => line("M-113 " + (-28 + 19 * i) + "q46 -4 88 4", 3, ash)) +
        group(
          69,
          5,
          1,
          0,
          rect(-39, -2, 84, 29, Y) +
            type("§ 32", 2, 17, 40, I, 90, "Kalam", 700),
          focus,
        ),
    );
    const lady = player("BEK", t, 729, 881, 1.97, -1, {
      expr: u < 0.68 ? "worried" : "smile",
      headTilt: -7 + 9 * nod,
      torsoLean: 1 + 3 * lift,
      look2: [0.8, -0.4 + 0.22 * lift],
      blink: pulse(u, 0.98, 0.18) + pulse(u, 2.85, 0.23),
      gripR: [576 - 8 * lift, 1134 - 47 * lift, 628, 1206 - 68 * lift],
      gripL: [868 + 12 * lift, 1146 - 41 * lift, 829, 1233 - 111 * lift],
    });
    const signed = group(
      731,
      1220 - 90 * lift,
      0.92,
      8 - 13 * lift,
      paper7(-116, -77, 232, 166, W, 4) +
        seq(4, (i) =>
          line("M-86 " + (-49 + 19 * i) + "h" + (146 - 23 * sin(i)), 4, ash),
        ) +
        disc(56, 45, 29, Y, 4) +
        line("M41 43 l12 12 20 -24", 7),
    );
    const ruling = (x, y, w, txt, op, r) =>
      group(
        x,
        y - 48 * (1 - op),
        1.25 - 0.25 * op,
        r,
        paper7(-w / 2, -39, w, 78, W, 5) +
          rect(-w / 2 + 12, 1, w - 24, 18, Y) +
          type(txt, -17, 18, 47, I, w - 73, "Kalam", 700) +
          line("M" + (w / 2 - 55) + " 2 l13 12 24 -32", 8),
        op,
      );
    return cam(
      503,
      941,
      0.902 + 0.018 * hit + 0.019 * focus,
      -0.56 * hit,
      wall(903) +
        bench +
        judge.svg +
        doc +
        table(1022, 1030, 370) +
        judge.over(["handL", "handR"]) +
        paper7(112, 1065, 810, 243, W, 4, 4) +
        wood(71, 1293, 954, 32) +
        group(
          734,
          1598,
          1,
          0,
          path("M-126 -6 Q-55 -28 97 -9Q159 -3 91 9Q-53 20 -126 -6Z", hatch7),
        ) +
        lady.svg +
        signed +
        lady.over(["handR", "handL"]) +
        ruling(374, 1113, 355, "LG Bielefeld", first, -4) +
        ruling(396, 1210, 332, "OLG Hamm", second, 3),
    );
  }

  window.debt7 = (t) => {
    const action =
      t < 47.55
        ? doctor
        : t < 49.13
          ? entrance
          : t < 51.51
            ? openCase
            : t < 55.04
              ? atTable
              : court;
    return action(t);
  };
})();
