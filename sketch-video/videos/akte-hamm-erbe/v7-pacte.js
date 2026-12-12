/* AKTE 10 · 21,03 → 37,53 s. Le pacte, du point de vue du patient.
 * La place à gauche appartient toujours au fermier. Ses gestes mènent les coupes.
 * Les coordonnées des objets tenus proviennent des poignets Persona à chaque image.
 */
(() => {
  "use strict";
  const gray = "#9A9A94",
    light = "#E9E9E4";
  const at = (x, y, s, X, Y) => [(X - x) / s, (Y - y) / s - 363];
  const move = (a, b, f) => a + (b - a) * f;
  const chat = (t, s, d) =>
    ease(t, s, 0.06) *
    (1 - ease(t, s + d - 0.1, 0.1)) *
    (0.36 + 0.24 * cos(31 * t) + 0.18 * cos(22 * t));
  const box = (id, art, x = 60, y = 524, w = 933, h = 804, r = 12) =>
    `<clipPath id="pact-${id}">${rect(x, y, w, h, W, 0, r)}</clipPath><g clip-path="url(#pact-${id})">${art}</g>`;
  const cross = (x, y, s) =>
    group(
      x,
      y,
      s,
      0,
      path("M-12 -36 H12 V-12 H36 V12 H12 V36 H-12 V12 H-36 V-12 H-12Z", Y, 4),
    );
  // Les deux chaussures reposent sur le même plan de sol. Au lieu de
  // déplacer tout le corps en respiration, on joue le sternum et les épaules.
  const planted = (id, t, y) => y + 3 * cos((t + CAST[id].seed * 0.485) * 3);
  const shadow = (x, y, w) =>
    group(
      x,
      y,
      1,
      0,
      path(`M${-w} 0 q${w} -25 ${2 * w} 0 q${-w} 21 ${-2 * w} 0Z`, H),
      0.42,
    );
  // Tons, bois et vitrages repris du cabinet de la première séquence.
  const wood = (x, y, w, h) =>
    paper7(x, y, w, h, light, 3, 3) + rect(x, y, w, h, hatch7);
  const wall = () =>
    rect(-510, -50, 2110, 1170, "#F0F0EB") +
    seq(14, (i) => line("M" + (-480 + i * 156) + " -50v1140", 2.5, "#D9D9D1")) +
    wood(-490, 330, 2080, 31) +
    wood(-490, 1063, 2080, 23) +
    wood(-490, 1090, 2080, 10) +
    rect(-510, 1102, 2110, 901, P) +
    seq(11, (i) =>
      line(
        "M" + (-175 + 140 * i) + " 1102l" + 300 * (i - 5) + " 850",
        2.5,
        "#D1D1CB",
      ),
    ) +
    seq(5, (i) =>
      line(
        "M-505 " + (1153 + i * 56 + i * i * 24) + "q804 -3 2100 0",
        2.1,
        "#D1D1CB",
      ),
    );
  function cabinet(t, phone = false) {
    return group(
      0,
      0,
      1,
      0,
      wall() +
        group(
          517,
          355,
          phone ? 0 : 1,
          0.75 * sin(t * 2.7),
          line("M0 -482L1 126", 5) +
            paper7(-31, 116, 62, 33, P, 4) +
            disc(0, 177, 28, Y, 4) +
            path("M-92 185Q-73 135 0 134Q75 134 92 185Z", W, 4) +
            path("M-90 184Q-78 147 -5 134Q-49 146 -51 185Z", hatch7) +
            paper7(-96, 181, 192, 9, W, 3, 3),
        ) +
        paper7(-5, 408, 281, 390, W, 3) +
        rect(6, 419, 258, 370, light, 2) +
        path("M7 724L201 420H255L7 788Z M38 787L263 451V482L57 787Z", W) +
        paper7(126, 419, 12, 370, W, 2) +
        paper7(5, 578, 259, 13, W, 2) +
        wood(-18, 795, 309, 17) +
        group(
          205,
          800,
          1,
          0,
          group(
            0,
            -29,
            1,
            3 * sin(t * 3),
            line(
              "M0 10 Q5 -40 -16 -97 M1 -14 Q45 -56 49 -46 M0 -22 Q-50 -40 -44 -55",
              3,
            ) +
              path(
                "M-13 -87 Q-56 -117 -28 -141 Q-2 -133 -13 -87 M25 -38Q49 -79 75 -58Q81 -40 25 -38 M-25 -37Q-62 -35 -67 -72 Q-61 -83 -25 -37",
                P,
                3,
              ) +
              line(
                "M-10 -81L-28 -123 M16 -31L56 -53 M-24 -36L-55 -62",
                2,
                gray,
              ),
          ) +
            path("M-35 -49h70l-9 47h-52Z", W, 4) +
            rect(-34, -43, 68, 11, Y, 2),
        ) +
        wood(792, 574, 149, 224) +
        paper7(803, 585, 127, 202, W, 3) +
        cross(867, 667, 0.92) +
        seq(4, (i) =>
          line("M830 " + (723 + i * 14) + "h" + (70 - (i % 3) * 9), 3, gray),
        ) +
        paper7(760, 931, 154, 348, W, 3) +
        seq(3, (i) =>
          group(
            0,
            i * 96,
            1,
            0,
            paper7(770, 942, 134, 83, light, 2) + line("M815 973h44", 4),
          ),
        ) +
        paper7(744, 911, 188, 23, W, 4) +
        seq(2, (i) =>
          group(
            804 + 54 * i,
            908,
            1 - 0.23 * i,
            0,
            rect(-23, -57, 46, 57, W, 3, 7) +
              rect(-20, -72, 40, 16, light, 3, 3) +
              rect(-22, -45, 44, 26, Y, 2),
          ),
        ),
      0.72,
    );
  }
  // L'axe entre les yeux permet de retrouver exactement les oreilles quand
  // l'acteur penche la tête, y compris au moment où il se redresse.
  function earOf(person, side) {
    const [[a, b], [c, d]] = person.eyes;
    const dx = (c - a) / 44,
      dy = (d - b) / 44;
    return [
      person.head[0] + side * 55 * dx - 9 * dy,
      person.head[1] + side * 55 * dy + 9 * dx,
    ];
  }
  function scope(doctor, pulseK) {
    const [ex, ey] = earOf(doctor, -1),
      [fx, fy] = earOf(doctor, 1);
    const [x, y] = doctor.head,
      [a, b] = doctor.handR,
      X = x + 1,
      B = y + 165;
    const wire = `M${fx} ${fy} Q${fx - 16} ${y + 129} ${X} ${B} Q${ex + 14} ${y + 132} ${ex} ${ey}`;
    const tube = `M${X} ${B} C${x + 17} ${B + 158} ${a + 41} ${B + 217} ${a - 3} ${b + 6}`;
    return (
      line(wire, 10) +
      line(wire, 4, gray) +
      disc(ex, ey, 7, I) +
      disc(fx, fy, 7, I) +
      line(tube, 10) +
      line(tube, 2, "#6E6E6A") +
      disc(a - 20, b - 3, 22, light, 4.5) +
      disc(a - 20, b - 3, 13, Y, 2.5) +
      group(
        a - 20,
        b - 3,
        1,
        0,
        disc(0, 0, 25 + pulseK * 7, "none", 2.5),
        pulseK,
      ) +
      doctor.layer("handR")
    );
  }
  function auscultation(t) {
    // b6 · 21,03. Patient assis, le dos d'abord voûté. Il attend le regard du
    // médecin, se redresse et inspire. Pose de la capsule sur le tintement de 22,406.
    const go = ease(t, 21.37, 1.04),
      off = ease(t, 23.84, 0.64),
      contact = go - off;
    const inhale = ease(t, 22.26, 0.59) - ease(t, 23.07, 0.75);
    const nod = pulse(t, 24.01, 0.5);
    const patient = play7(
      "PAT1",
      t,
      370,
      planted("PAT1", t, 1284 - 363 * 1.53),
      1.53,
      1,
      {
        ...Persona.Pose.sitEdge34,
        torsoLean: 6 - 7 * go + 2 * off - 2 * inhale,
        headTilt: 1 - 9 * inhale + 4 * pulse(t, 24.39, 0.53),
        look2: [0.78, -0.34 + 0.4 * go],
        expr: t < 22.21 ? "worried" : t < 24.16 ? "calm" : "smile",
        talk: 0.45 * inhale,
        blink: inhale * 0.84 + 0.9 * pulse(t, 24.14, 0.16),
        armR: [3 + 6 * contact, 34 + 9 * contact],
        armL: [18, 27],
        legL: [84, -84],
        legR: [82.1, -97.1],
      },
    );
    const sx = 665,
      sy = planted("MED", t, 1284 - 363 * 1.55),
      s = 1.55;
    const doctor = play7("MED", t, sx, sy, s, -1, {
      expr: t < 21.52 || t > 24 ? "smile" : "focused",
      stetho: false,
      reachR: at(
        sx,
        sy,
        s,
        move(550, patient.chest[0] + 32, contact),
        move(1014, patient.chest[1] + 2, contact),
      ),
      bendR: 1,
      armL: [-4 - 10 * contact, 30 + 17 * contact],
      torsoLean: -2 + 11 * contact,
      headTilt: 6 * contact + 9 * nod,
      talk: chat(t, 21.11, 0.6) + chat(t, 24.14, 0.66),
      look2: [0.69, 0.2 + 0.65 * contact - 0.33 * inhale],
    });
    const legs = seq(2, (i) => paper7(170 + i * 194, 1209, 24, 74, light, 4));
    const bench =
      legs +
      paper7(142, 1172, 286, 42, W, 4) +
      rect(149, 1178, 271, 29, H) +
      paper7(121, 1128, 322, 62, W, 5, 21) +
      line("M141 1168q125 5 282 0", 3, gray);
    const room =
      cabinet(t) +
      shadow(474, 1283, 79) +
      shadow(648, 1289, 137) +
      shadow(332, 1292, 187) +
      bench +
      patient.svg +
      doctor.svg +
      scope(doctor, pulse(t, 22.33, 0.18) + pulse(t, 23.07, 0.18)) +
      ticks(487, 945, 0.46 * pulse(t, 22.33, 0.49), 10);
    // Lent resserrement sur l'écoute, relâché sur le sourire qui suit.
    return cam(496, 913, 0.952 + 0.041 * go - 0.034 * off, 0, room);
  }
  const desk = (y = 1077) =>
    group(
      0,
      y,
      1,
      0,
      paper7(-85, 22, 1240, 965, light, 5, 6) +
        rect(-85, 39, 1240, 22, H) +
        paper7(-108, 0, 1285, 38, P, 5, 9) +
        line("M-70 14q670 4 1200 0", 3, gray) +
        seq(4, (i) =>
          group(
            -41 + i * 294,
            78,
            1,
            0,
            paper7(0, 0, 269, 824, P, 3) +
              line("M16 806V17H252", 3, gray) +
              path("M0 0H268L252 16H16V804L0 824Z", hatch7),
          ),
        ),
    );
  function offer(t) {
    // b7a · 25,19. Il cherche ses mots, regarde la carte, puis lève la feuille.
    // Le médecin ne touche pas à la parcelle. Son regard précède son recul.
    const read = ease(t, 25.79, 0.44),
      open = ease(t, 26.24, 0.84),
      give = ease(t, 27.14, 0.92),
      lift = ease(t, 27.89, 0.71),
      take = ease(t, 28.01, 0.57),
      surprise = pulse(t, 28.83, 0.56);
    const patient = play7("PAT1", t, 289, 769, 1.98, 1, {
      expr: t < 26.58 ? "calm" : "smile",
      look2: [0.7, 0.88 * (read - give) - 0.27 + 0.63 * lift],
      headTilt: 11 * (read - give) - 4 * give + 5 * pulse(t, 28.02, 0.56),
      torsoLean: 4 * give,
      talk: chat(t, 25.46, 0.68) + chat(t, 26.96, 0.81) + chat(t, 28.16, 0.5),
      reachR: at(
        289,
        769,
        1.98,
        475 + 27 * give,
        1055 - 55 * open + 14 * give - 11 * lift,
      ),
      bendR: 1,
      armL: [-7, 17],
    });
    const med = play7("MED", t, 747, 755, 1.93, -1, {
      expr: t < 26.43 ? "smile" : t < 29 ? "focused" : "shock",
      look2: [0.95, 0.09 + 0.77 * open],
      headTilt: 5 * pulse(t, 25.56, 0.54) + 9 * open - 13 * surprise,
      torsoLean: 5 * take - 8 * surprise,
      armL: [-17, 18],
      reachR: at(747, 755, 1.93, 591 + 19 * take, 1079 - 15 * take),
      bendR: 1,
    });
    const [hx, hy] = patient.handR;
    // L'angle de la carte se stabilise quand le bord vient toucher le bureau.
    const a = move(-8, 4, give) + 1.2 * sin(4 * t),
      w = 0.83 + 0.07 * lift;
    // Projection orthographique du volet mobile, avec une ombre au pli.
    const plan = map7(0, 0, 1, 0, ease(t, 27.46, 0.67), 0),
      side = cos(PI * open);
    const opened =
      box("west", plan, -160, -109, 161, 218, 0) +
      group(
        0,
        0,
        `${abs(side)} 1`,
        0,
        side > 0
          ? paper7(-151, -95, 151, 190, W, 4) + line("M-134 -83V81", 3, gray)
          : box("east", plan, 0, -109, 161, 218, 0),
      );
    const map = group(
      hx,
      hy,
      w,
      a,
      group(
        144,
        -2,
        1,
        0,
        open < 1
          ? opened +
              group(
                0,
                0,
                1,
                0,
                line("M0 -88V88", 7, gray),
                0.5 * sin(PI * open),
              )
          : plan,
      ),
    );
    const actors = patient.svg + med.svg;
    const scene =
      cabinet(t) +
      actors +
      desk() +
      box("plan", map, 95, 536, 830, 549) +
      patient.layer("handR") +
      ticks(813, 621, 0.57 * surprise, 17);
    return cam(
      509,
      880,
      0.904 + 0.043 * read - 0.031 * give + 0.024 * surprise,
      0,
      scene,
    );
  }

  const bag = (x, y, r) =>
    group(
      x,
      y,
      1,
      r,
      line("M-26 14V-11Q-26 -21 0 -21Q26 -21 26 -11V14", 9) +
        paper7(-80, 10, 160, 103, I, 4, 19) +
        line("M-76 44H76", 3, W) +
        disc(0, 59, 39, W, 4) +
        cross(0, 60, 0.75),
    );
  // Le combiné se lève le long de la joue. Deux formes de manche
  // se recouvrent au coude pour permettre la flexion sans étranglement.
  function call(t, id, x, d, k) {
    const med = id === "MED",
      s = 1.84;
    const person = play7(id, t, x, 806, s, d, {
      expr: "smile",
      look2: [0.19, 0.25],
      torsoLean: 1,
      headTilt: -5 * k - 4 * pulse(t, 33.03, 0.37),
      talk: med ? chat(t, 32.88, 0.77) : 0,
      hide: ["armL"],
      armR: [3 + 3 * k, 6 + 3 * k],
    });
    const [ex, ey] = earOf(person, -1),
      [sx, sy] = person.shoulderL;
    // Axe local vers l'interlocuteur. Le bout écouteur vient exactement
    // se caler sur l'oreille. Un léger arc à l'extérieur évite les lunettes.
    const hx = (ex - sx) * d - 23 - 26 * (1 - k) - 22 * sin(PI * k),
      hy = ey - sy + 67 + 137 * (1 - k);
    const dist = Math.hypot(hx, hy),
      half = dist * 0.5;
    const aft = Math.sqrt(Math.max(0, (81 + 24 * k) ** 2 - half * half));
    const ax = hx * 0.5 + (hy / dist) * aft,
      ay = hy * 0.5 - (hx / dist) * aft;
    const arm = `M0 0 L${ax} ${ay} L${hx} ${hy + 8}`;
    const sleeve =
      line(arm, 51, I) +
      line(arm, 42, med ? W : "#CFCECA") +
      (med ? "" : line(arm, 42, hatch7));
    const handle = group(
      hx,
      hy,
      1,
      -17 * (1 - k),
      path(
        "M-13 -81 Q-28 -49 -12 23 Q3 68 45 82 Q63 89 72 56 L74 45 Q74 37 63 36 L39 39 Q33 41 33 49 Q15 34 10 -6 Q3 -32 8 -53 L28 -49 Q41 -45 39 -80 Q33 -92 -13 -81Z",
        I,
        4,
      ) +
        line("M-8 -63Q-14 -39 -9 -27 M48 47L59 45", 3, light) +
        path(
          "M-22 13 Q-33 -12 -15 -19 L9 -21 Q20 -25 23 -16 L23 -10 Q29 -4 23 4 Q26 13 13 17 Q0 26 -18 21Z",
          W,
          4,
        ) +
        line("M22 -10L6 -7 M23 3L6 5 M-24 0Q-16 -8 -9 -5", 2.5),
    );
    const cord = group(
      hx + 50 + 15 * (1 - k),
      hy + 65 - 13 * (1 - k),
      1,
      0,
      line(
        "M0 0 " +
          seq(
            47,
            (i) => "q-15 17 0 " + (21 + 2 * sin(t * 12 + i)) + " q18 6 0 -6 ",
          ),
        3.5,
      ),
    );
    return person.svg + group(sx, sy, `${d} 1`, 0, sleeve + cord + handle);
  }
  function promises(t) {
    // b8 · projection au conditionnel. Bulle reliée au cabinet, deux coups de
    // poing fermés en rythme, puis coupe sur les deux combinés levés en miroir.
    const arrival = ease(t, 30.54, 0.81);
    const knock = pulse(t, 31.79, 0.235) + pulse(t, 31.99, 0.23);
    const work = play7("MED", t, 747, 811, 2.1, -1, {
      look2: [0.78, -0.31],
      expr: "smile",
      reachR: at(747, 811, 2.1, 541 - 49 * arrival, 1047 - 51 * arrival),
      bendR: 1,
      talk: chat(t, 30.42, 1.26),
      headTilt: 6 * pulse(t, 30.95, 0.49),
      armL: [-4, 9],
    });
    const bubble = out(t, 30.6, 0.59);
    const doctor = play7(
      "MED",
      t,
      471 + 118 * (1 - arrival),
      planted("MED", t, 814),
      1.07,
      -1,
      {
        expr: "smile",
        look2: [0.9, -0.34],
        torsoLean: 6 + 4 * knock,
        headTilt: -5,
        reachR: [-108 - 38 * knock, -293 - 40 * arrival],
        bendR: 1,
        armL: [-7, 3],
        legL: [-7 + 21 * sin(2 * PI * arrival), 3],
        legR: [6 - 21 * sin(2 * PI * arrival), 0],
      },
    );
    const door =
      paper7(177, 699, 150, 499, W, 4) +
      paper7(187, 709, 132, 489, light, 4) +
      paper7(198, 721, 109, 179, W, 3) +
      line("M251 721v177 M198 810H306", 3) +
      paper7(198, 1003, 108, 177, W, 3) +
      disc(288, 949, 12, Y, 4) +
      line("M160 1205H581", 4);
    const panel = group(
      0,
      0,
      1,
      0,
      cabinet(t) +
        work.svg +
        desk(1118) +
        disc(623, 863, 12 * bubble, W, 3) +
        group(0, 0, 1, 0, disc(603, 834, 17 * bubble, W, 4)) +
        group(
          363,
          941,
          bubble,
          0,
          group(
            -363,
            -941,
            1,
            0,
            paper7(126, 619, 462, 626, W, 5, 89) +
              box(
                "promise",
                door +
                  doctor.svg +
                  bag(
                    doctor.handL[0] - 14,
                    doctor.handL[1] + 17,
                    4 * sin(t * 9) * (1 - arrival),
                  ) +
                  doctor.layer("handL") +
                  ticks(329, 766, 0.6 * knock, -24),
                128,
                621,
                458,
                620,
                86,
              ),
          ),
        ),
    );
    if (t < 32.45) return cam(524, 896, 0.876, 0, panel);
    const answer = ease(t, 32.46, 0.34),
      listen = ease(t, 32.56, 0.38);
    // Même plafond et plinthes de part et d'autre du raccord téléphone.
    return (
      cabinet(t, true) +
      path("M566 0L490 1850", W, 20, W) +
      line("M566 0L490 1850", 4, gray) +
      call(t, "PAT1", 357, 1, listen) +
      call(t, "MED", 695, -1, answer) +
      ticks(518, 744, 0.51 * pulse(t, 32.69, 0.49), 0)
    );
  }
  const signature =
    "M-183 123 C-273 65 -36 2 -82 48 Q-206 173 -153 125 Q-92 63 -128 119 Q-12 57 -98 129 Q-35 74 -14 107 Q-3 122 42 79 Q36 109 -176 162 L36 108";
  const tipPath = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path",
  );
  tipPath.setAttribute("d", signature);
  const length = tipPath.getTotalLength();
  function agreement(t) {
    // b7 · triangle des regards. Le notaire attire l'attention sur la clause du
    // bas. Le patient interrompt son regard, descend les yeux et engage sa main.
    const point = ease(t, 33.84, 0.64),
      wait = ease(t, 34.59, 0.48),
      ready = ease(t, 35.04, 0.55);
    const notary = play7("NOT", t, 510, 726, 1.44, 1, {
      view: "front",
      expr: "focused",
      torsoLean: 3 * sin(t * 5),
      headTilt: -8 + 14 * point + 5 * wait,
      talk: chat(t, 33.84, 1.24),
      look2: [-0.85 + 0.98 * point - 0.57 * wait, 0.23 + 0.61 * point],
      reachR: [99 - 31 * point, -222 + 43 * point],
      bendR: 1,
      armL: [-13, 12],
    });
    const patient = play7("PAT1", t, 242, 815, 1.56, 1, {
      expr: "calm",
      torsoLean: 4 + 6 * ready,
      headTilt: -7 + 21 * wait,
      look2: [0.78, -0.36 + 1.24 * wait],
      reachR: at(242, 815, 1.56, 415 + 29 * ready, 991 + 31 * ready),
      bendR: 1,
    });
    const med = play7("MED", t, 799, 788, 1.65, -1, {
      expr: "focused",
      look2: [0.78, -0.37 + 0.91 * point],
      armR: [22, 18],
      headTilt: -3 + 8 * point + 5 * pulse(t, 34.76, 0.46),
    });
    const zoom = ease(t, 35.24, 0.39);
    const table =
      desk(1068) +
      path("M-65 988 H1131 L1177 1101H-108Z", W, 4) +
      line("M-100 1108H1164", 4, gray) +
      path("M351 1000 L613 992 L710 1079 L317 1086Z", P, 4) +
      line(
        "M395 1015 L562 1010 M391 1028 L590 1025 M398 1041 L538 1039 M376 1056 H483",
        3,
        gray,
      ) +
      disc(626, 1055, 17, Y, 3);
    const [hx, hy] = patient.handR;
    // Les bras repassent devant la table. Le stylo pivote dans la pince
    // du fermier et vise la ligne que nous retrouvons en insert.
    const bookcase =
      wood(70, 601, 926, 337) +
      paper7(80, 613, 906, 305, W, 3) +
      seq(2, (j) =>
        group(
          0,
          j * 142,
          1,
          0,
          seq(29, (i) => {
            const h = 87 + 18 * cos(i * 63 + j) + 12 * sin(i * 31);
            return group(
              86 + 31 * i,
              758,
              1,
              0,
              paper7(0, -h, 29, h, i % 3 === 0 ? light : W, 2, 2) +
                rect(1, -h + 6, 27, 9, i % 8 === 2 ? Y : hatch7, 1) +
                line("M3 -14h22 M3 -19h22", 1.9, gray),
            );
          }) + wood(74, 759, 915, 15),
        ),
      );
    const scene =
      group(0, 0, 1, 0, wall() + bookcase, 0.55) +
      notary.svg +
      med.svg +
      patient.svg +
      table +
      notary.layer("armR") +
      patient.layer("armR") +
      group(
        hx,
        hy,
        1,
        10 + 13 * ready,
        path("M-6 23V-78Q0 -90 6 -78V23Z", I, 3, W) +
          rect(-5, -52, 10, 7, Y) +
          path("M-6 24L0 41L6 24Z", Y, 2),
      ) +
      patient.layer("handR");
    if (t < 35.6) return cam(519, 1051, 0.84 + zoom * 0.3, 0, scene);

    // Raccord dans l'axe du contrat. La pointe suit la longueur réelle de la
    // signature, avec un unique aller-retour du poignet pour le paraphe.
    const p = ease(t, 35.64, 0.85),
      tip = tipPath.getPointAtLength(p * length);
    const leave = ease(t, 36.46, 0.42);
    const seal = spring(t, 36.79, 0.37);
    // Gros plan vu du dessus. Le pouce et l'index passent devant le
    // corps du stylo. La plume reste visible jusqu'au dernier trait.
    const pen = group(
      tip.x + 396 * leave,
      tip.y - 49 * leave,
      1,
      2 * sin(31 * t),
      path("M104 -57L819 221L773 401L69 53Z", light, 5) +
        path("M104 -57L819 221L773 401L69 53Z", H) +
        path(
          "M72 -85Q129 -89 176 -15L121 72 Q48 59 37 27 Q20 25 15 13 Q11 -8 34 -35Z",
          W,
          5,
        ) +
        line("M66 31Q39 34 35 14 M48 5Q60 16 81 12", 3, gray) +
        group(
          0,
          0,
          1,
          29 + 3 * sin(24 * t),
          path("M0 0L-14 -33L-10 -52H10L14 -33Z", Y, 4) +
            line("M0 -3V-25", 3) +
            disc(0, -26, 3, I) +
            rect(-12, -255, 24, 209, I, 4, 9) +
            rect(-12, -136, 24, 10, Y) +
            line("M-5 -230V-153", 3.5, gray),
        ) +
        path(
          "M128 -62Q99 -99 61 -97Q32 -97 16 -75L6 -52Q-1 -36 14 -33Q30 -31 39 -48L51 -58Q81 -44 93 -33",
          W,
          5,
        ) +
        path("M100 -23Q68 -39 46 -42Q23 -42 20 -29Q16 -18 38 -12L77 1", W, 5) +
        line("M28 -22Q37 -18 41 -25 M12 -41Q18 -50 12 -52", 2, gray),
    );
    const doc =
      paper7(-330, -310, 660, 619, W, 6) +
      line("M-305 -288 H308 V282 H-305Z", 3, gray) +
      type("Erbvertrag", 0, -171, 88, I, 480, "Kalam", 700) +
      line("M-236 -142H235", 12, Y) +
      seq(4, (i) =>
        rect(-230, -104 + 35 * i, 456 - ((i * 81) % 133), 8, gray),
      ) +
      line("M-232 177H72", 4) +
      (p > 0 ? line(signature, 6, I, p) : "") +
      pen +
      group(
        190,
        155,
        seal,
        -11,
        path("M-30 7L-42 119L-9 96L13 120L28 2Z", Y, 5) +
          disc(0, 0, 71, Y, 6) +
          disc(0, 0, 58, "none", 3) +
          type("§", 0, 28, 86, I, 99, "Kalam", 700),
      );
    return (
      rect(-500, -50, 2100, 2150, light) +
      seq(9, (i) =>
        line("M-415 " + (-34 + 235 * i) + "l2300 107", 3, "#CECEC7"),
      ) +
      group(
        531,
        941,
        0.968 + 0.12 * (1 - out(t, 35.6, 0.48)) + 0.042 * pulse(t, 36.76, 0.22),
        -3 + 1.4 * leave,
        doc,
      )
    );
  }
  window.pact7 = (t) =>
    t < 25.19
      ? auscultation(t)
      : t < 30.34
        ? offer(t)
        : t < 33.65
          ? promises(t)
          : agreement(t);
})();
