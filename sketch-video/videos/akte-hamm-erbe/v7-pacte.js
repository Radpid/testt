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
  const floor = (y = 1286) =>
    line("M92 " + y + "q380 -3 815 0", 4) +
    seq(14, (i) =>
      line(
        "M" +
          (127 + 53 * i) +
          " " +
          (y + 11 + 10 * sin(3 * i)) +
          "l" +
          (22 + 14 * cos(i)) +
          " 2",
        2.4,
        gray,
      ),
    );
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
    rect(54, 492, 952, 619, "#F0F0EB") +
    seq(6, (i) => line("M" + (129 + 166 * i) + " 490v613", 2.5, "#D9D9D1")) +
    wood(52, 1063, 961, 20) +
    wood(52, 1090, 961, 5);
  function cabinet(t) {
    // Salle d'examen et petite plante devant le carreau central. Les silhouettes
    // occupent les zones calmes du papier, les gris sont réservés au second plan.
    return group(
      0,
      0,
      1,
      0,
      wall() +
        paper7(96, 581, 174, 217, W, 3) +
        rect(107, 592, 154, 199, light, 2) +
        path("M108 720L207 594H253L108 776Z M118 789L260 614V629L131 789Z", W) +
        rect(187, 591, 10, 199, W, 2) +
        rect(107, 689, 154, 9, W, 2) +
        wood(84, 795, 199, 13) +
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
        wood(803, 602, 129, 196) +
        paper7(814, 613, 107, 174, W, 3) +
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
  function scope(doctor, pulseK) {
    const [x, y] = doctor.head,
      [a, b] = doctor.handR,
      X = x + 1,
      Y = y + 179;
    // Deux branches métalliques partent des oreilles. La lyre et la tubulure
    // bougent avec la tête et avec le poignet, même pendant le retrait.
    const wire = `M${x - 86} ${y + 26} Q${x - 104} ${y + 141} ${X} ${Y} Q${x + 112} ${y + 134} ${x + 85} ${y + 20}`;
    const tube = `M${X} ${Y} C${x + 32} ${Y + 139} ${a + 41} ${Y + 191} ${a} ${b}`;
    return (
      line(wire, 10) +
      line(wire, 4, gray) +
      disc(x - 86, y + 26, 7, I) +
      disc(x + 85, y + 20, 7, I) +
      line(tube, 11) +
      line(tube, 3, "#6E6E6A") +
      disc(a - 11, b - 6, 20 + 3 * pulseK, W, 5) +
      disc(a - 11, b - 6, 12, Y, 2.5)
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
    const patient = play7("PAT1", t, 370, 695, 1.53, 1, {
      ...Persona.Pose.sitEdge34,
      torsoLean: 6 - 7 * go + 2 * off,
      headTilt: 1 - 9 * inhale + 4 * pulse(t, 24.39, 0.53),
      look2: [0.78, -0.34 + 0.4 * go],
      expr: t < 22.21 ? "worried" : t < 24.16 ? "calm" : "smile",
      talk: 0.45 * inhale,
      blink: inhale * 0.84 + 0.9 * pulse(t, 24.14, 0.16),
      armR: [3 + 6 * contact, 34 + 9 * contact],
      armL: [18, 27],
      lift: 5 * inhale,
    });
    const sx = 671 + 58 * (1 - ease(t, 21.02, 0.54)),
      sy = 722,
      s = 1.55;
    const doctor = play7("MED", t, sx, sy, s, -1, {
      expr: t < 21.52 || t > 24 ? "smile" : "focused",
      stetho: false,
      reachR: at(
        sx,
        sy,
        s,
        move(586, patient.chest[0] + 37, contact),
        move(1002, patient.chest[1] - 2, contact),
      ),
      bendR: 1,
      armL: [-4 - 10 * contact, 30 + 17 * contact],
      torsoLean: 1 + 9 * contact,
      headTilt: 6 * contact + 9 * nod,
      talk: chat(t, 21.11, 0.6) + chat(t, 24.14, 0.66),
      look2: [0.69, 0.2 + 0.65 * contact - 0.33 * inhale],
    });
    const legs = seq(2, (i) => paper7(170 + i * 194, 1111, 24, 168, light, 4));
    const bench =
      legs +
      paper7(142, 1081, 286, 42, W, 4) +
      rect(149, 1087, 271, 29, H) +
      paper7(121, 1030, 322, 62, W, 5, 21) +
      line("M141 1070q125 5 282 0", 3, gray);
    const room =
      cabinet(t) +
      floor() +
      shadow(648, 1289, 137) +
      shadow(332, 1292, 187) +
      bench +
      patient.svg +
      doctor.svg +
      scope(doctor, pulse(t, 22.33, 0.18) + pulse(t, 23.07, 0.18)) +
      ticks(502, 883, 0.46 * pulse(t, 22.33, 0.49), 10);
    // Lent resserrement sur l'écoute, relâché sur le sourire qui suit.
    return box("aus", cam(495, 858, 1 + 0.105 * go - 0.08 * off, 0, room));
  }
  const desk = (y = 1077) =>
    paper7(119, y + 21, 795, 314, W, 5, 6) +
    rect(125, y + 39, 783, 19, H) +
    line(`M146 ${y + 175}h739`, 3, gray) +
    paper7(88, y, 854, 38, light, 5, 9) +
    line(`M111 ${y + 14}q340 4 800 0`, 3, gray) +
    seq(2, (i) => wood(138 + 712 * i, y + 40, 26, 284)) +
    group(
      0,
      y,
      1,
      0,
      line("M185 54Q352 58 832 54 M198 212Q618 207 823 212", 2.5, gray) +
        seq(3, (i) => line("M" + (217 + 272 * i) + " 57v151", 2, light)),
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
        450 + 38 * give,
        1055 - 74 * open + 18 * give - 8 * lift,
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
      w = 0.88 + 0.1 * lift;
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
    return box(
      "offer",
      cam(
        503,
        847,
        1.004 + 0.08 * read - 0.06 * give + 0.035 * surprise,
        0,
        scene,
      ),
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
  function receiver(person, dir, k) {
    const [x, y] = person.handL;
    return group(
      x,
      y,
      1,
      (dir === 1 ? 22 : -22) * (1 - k),
      group(
        0,
        0,
        `${dir} 1`,
        0,
        path(
          "M-22 -83 Q-29 -17 -14 24 L16 89 Q28 100 48 78 L53 60 Q51 47 20 52 Q-2 17 9 -49 Q48 -40 39 -80 Q33 -97 -22 -83Z",
          I,
          4,
        ) +
          line("M-13 -67q-5 25 -2 43M31 63l6 -6", 4, light) +
          path("M-19 -9 q26 -14 29 1 q0 20 -29 25 q-19 -5 -11 -17Z", W, 4),
      ),
    );
  }
  function promises(t) {
    // b8 · projection au conditionnel. Bulle reliée au cabinet, deux coups de
    // poing fermés en rythme, puis coupe sur les deux combinés levés en miroir.
    const arrival = ease(t, 30.54, 0.81);
    const knock = pulse(t, 31.79, 0.235) + pulse(t, 31.99, 0.23);
    const work = play7("MED", t, 747, 811, 2.1, -1, {
      look2: [0.78, -0.31],
      expr: "smile",
      armR: [32 + 34 * arrival, 61 + 17 * arrival],
      talk: chat(t, 30.42, 1.26),
      headTilt: 6 * pulse(t, 30.95, 0.49),
      armL: [-4, 9],
    });
    const bubble = out(t, 30.6, 0.59);
    const doctor = play7(
      "MED",
      t,
      471 + 118 * (1 - arrival),
      814 - 9 * sin(2 * PI * arrival) ** 2,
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
        desk() +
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
                    doctor.handL[0] - 22,
                    doctor.handL[1] + 14,
                    3 * sin(t * 9),
                  ) +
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
    if (t < 32.45) return box("knock", panel);
    const answer = ease(t, 32.46, 0.34),
      listen = ease(t, 32.56, 0.38);
    const call = (id, x, d, k) => {
      const person = play7(id, t, x, 816, 1.94, d, {
        expr: "smile",
        look2: [0.1, 0.37],
        torsoLean: 1,
        headTilt: 6 * k + 4 * pulse(t, 33.03, 0.37),
        talk: id === "MED" ? chat(t, 32.88, 0.77) : 0,
        reachL: [-d * (82 - 10 * k + 13 * sin(PI * k)), -194 - 132 * k],
        bendL: -1,
        armR: [4 + 4 * k, 6 + 5 * k],
      });
      const [a, b] = person.handL;
      return (
        person.svg +
        group(
          a,
          b + 77,
          1,
          0,
          line(
            "M0 0 " +
              seq(
                26,
                (i) =>
                  "q-15 17 0 " + (21 + 2 * sin(t * 12 + i)) + " q18 6 0 -6 ",
              ),
            4,
          ),
        ) +
        receiver(person, d, k)
      );
    };
    return box(
      "phone",
      paper7(95, 593, 855, 691, W, 4, 92) +
        box(
          "sides",
          line("M543 593L506 1288", 5, gray) +
            call("PAT1", 337, 1, listen) +
            call("MED", 709, -1, answer) +
            ticks(515, 748, 0.61 * pulse(t, 32.69, 0.49), 0),
          97,
          596,
          851,
          687,
          89,
        ),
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
      reachR: at(242, 815, 1.56, 383 + 52 * ready, 989 + 33 * ready),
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
      desk(1041) +
      path("M128 988 H900 L956 1101H82Z", W, 4) +
      line("M100 1108H951", 4, gray) +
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
        -17 - 7 * ready,
        paper7(-6, -82, 12, 105, I, 2) +
          rect(-5, -52, 10, 7, Y) +
          path("M-6 24L0 41L6 24Z", Y, 2),
      ) +
      patient.layer("handR");
    if (t < 35.6) return box("law", cam(519, 1051, 1 + zoom * 1.52, 0, scene));

    // Raccord dans l'axe du contrat. La pointe suit la longueur réelle de la
    // signature, avec un unique aller-retour du poignet pour le paraphe.
    const p = ease(t, 35.64, 0.85),
      tip = tipPath.getPointAtLength(p * length);
    const leave = ease(t, 36.46, 0.42);
    const seal = spring(t, 36.79, 0.37);
    const pen = group(
      tip.x + 163 * leave,
      tip.y - 172 * leave,
      1,
      -29 + 5 * sin(27 * t),
      path("M30 -22L597 448L497 567L15 85Z", light, 5) +
        path("M30 -22L597 448L497 567L15 85Z", H) +
        path(
          "M0 -100 Q104 -135 133 -67L150 12Q161 64 68 75L9 54L-38 -3Z",
          W,
          6,
        ) +
        path("M0 0L-15 -51H15Z", Y, 5) +
        rect(-13, -250, 26, 202, I, 4, 11) +
        rect(-14, -95, 28, 12, Y) +
        line("M-4 -224V-142", 4, gray) +
        path("M44 -43 Q-6 -23 -25 -51 Q-46 -95 40 -99 Q102 -95 117 -41", W, 6) +
        line("M-8 -79 Q-23 -61 -9 -58", 3, gray),
      1 - leave,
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
    return box(
      "paper",
      group(
        531,
        941,
        1.09 + 0.2 * (1 - out(t, 35.6, 0.48)) + 0.042 * pulse(t, 36.76, 0.22),
        -3 + 1.4 * leave,
        doc,
      ),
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
