// C · Cases de BD. Le regard tombe d'un visage à l'autre, puis sur l'objet.
// Le plan glisse sous la loupe. Le grossissement est centré sur l'axe du verre.
(() => {
  const panel = (name, d, inside) =>
    group(7, 9, 1, 0, path(d, I), 0.17) +
    path(d, W) +
    clip7(name, d, inside) +
    line(d, 6) +
    group(-2, 3, 1, 0.05, line(d, 1.5));
  function rays(x, y, s, c, op, angle = 0) {
    return group(
      x,
      y,
      s,
      angle,
      seq(20, (i) =>
        group(0, 0, 1, i * 18, path("M-16 -96L-132 -895H86L9 -96Z", c)),
      ),
      op,
    );
  }
  function faces(t) {
    const ask = ease(t, 0.05, 0.54),
      look = ease(t, 1.29, 0.49),
      hit = pulse(t, 2.4, 0.51),
      answer = ease(t, 2.51, 0.35) - ease(t, 3.54, 0.46),
      down = ease(t, 3.61, 0.62);
    const nod = pulse(t, 1.64, 0.58) + pulse(t, 3.94, 0.52);
    const man = play7("PAT1", t, 269, 601 + 14 * nod, 3.04, 1, {
      expr:
        t < 0.57
          ? "focused"
          : t < 1.53
            ? "smile"
            : t < 2.33
              ? "focused"
              : "smile",
      blink: pulse(t, 0.47, 0.12) + pulse(t, 3.03, 0.15) + pulse(t, 4.76, 0.14),
      look2: [
        0.92 - 0.44 * look + 0.39 * answer,
        0.64 * (1 - ask) + 0.96 * (look - answer),
      ],
      torsoLean: 3 * ask - 3 * look,
      headTilt: -8 * ask + 14 * look + 9 * nod - 7 * answer,
      talk:
        (0.41 + 0.24 * sin(t * 24) + 0.17 * sin(t * 38)) *
        (1 - ease(t, 2.37, 0.11) + down),
      armL: [-28, 16],
      armR: [24, 38],
    });
    const dr = play7("MED", t, 793, 628 - 19 * hit, 2.75 + 0.16 * hit, -1, {
      expr:
        t < 0.91
          ? "calm"
          : t < 2.46
            ? "focused"
            : t < 3.41
              ? "shock"
              : "worried",
      look2: [0.82 - 0.33 * look + 0.37 * answer, 0.1 + 0.85 * (look - answer)],
      torsoLean: 2 * look - 4 * hit,
      headTilt: -7 + 14 * look - 12 * answer + 6 * down,
      blink: pulse(t, 1.56, 0.16) + pulse(t, 3.46, 0.17),
      armR: [29, 18],
      armL: [-16, 16],
    });
    // L'ouverture du second cadre suit la mention du médecin. Les yeux lisent la
    // carte ensemble puis se croisent brièvement au moment de la révélation.
    const cut = ease(t, 0.45, 0.54);
    const a = panel(
      "p1",
      "M64 348L583 314L493 862L65 901Z",
      rect(0, 290, 670, 670, P) +
        rays(294, 627, 1, Y, 0.27, 4 * sin(2 * t)) +
        cam(304, 622, 1.12 - 0.12 * cut, 0, man.svg) +
        group(129, 437, pulse(t, 0.28, 0.59), -41, ticks(0, 0, 0.62, 0)),
    );
    const b = panel(
      "p2",
      "M608 314L1012 349L1010 803L515 859Z",
      rect(470, 274, 610, 620, soft7) +
        rect(470, 275, 610, 620, hatch7) +
        group(
          0,
          0,
          1,
          0,
          rect(470, 275, 610, 620, Y) + rays(782, 584, 1, W, 0.6, 3 * t),
          0.83 * answer,
        ) +
        cam(800, 607, 1.08 - 0.08 * cut, 0, dr.svg) +
        group(637, 393, 1, 0, type("?", 0, 67, 115), 1 - look) +
        group(
          632,
          393,
          spring(t, 2.44, 0.45),
          -12,
          type("!", 0, 65, 108),
          answer,
        ),
    );
    return (
      group(-10 * hit, 0, 1, 0, a) +
      group(18 * (1 - cut) + 10 * hit, 15 * (1 - cut), 1, 0, b)
    );
  }
  function tabletop(t) {
    const send = ease(t, 0.14, 0.83),
      spread = ease(t, 0.67, 0.95),
      zoom = ease(t, 1.51, 0.65),
      draw = ease(t, 1.74, 0.63),
      bounce = pulse(t, 2.43, 0.28),
      glass = ease(t, 3.21, 0.68),
      read = ease(t, 3.91, 0.54);
    const x = 366 + 125 * send + 38 * spread,
      y = 1225 - 82 * send + 14 * spread + 7 * sin(2.4 * t);
    const size = 1.89 + 0.45 * spread + 0.15 * zoom,
      rot = -15 + 12 * send + 2 * spread - 3 * bounce + 1.6 * sin(3 * t);
    // L'angle proche du papier reste dans la moufle du patient.
    const drawSheet = () =>
      group(
        x,
        y,
        size,
        rot,
        '<g transform="scale(' +
          (0.74 + 0.26 * spread) +
          ' 1)">' +
          map7(0, 0, 1, 0, draw, 0) +
          "</g>",
      );
    const sleeve = group(
      x,
      y,
      size,
      rot,
      group(
        -141 * (0.74 + 0.26 * spread),
        28,
        1,
        -29,
        path("M-283 -28L-22 -19L-16 17L-289 25Z", "#D9D9D1", 2.4) +
          path("M-283 -28L-22 -19L-16 17L-289 25Z", hatch7) +
          path(
            "M-30 -12C-18 -16 -4 -28 6 -19Q13 -16 7 -10Q23 -11 24 -5Q30 11 19 15Q5 21 -10 14L-28 15Z",
            W,
            2.4,
          ) +
          line("M-6 -4L8 -10", 1.8) +
          paper7(-36, -21, 14, 42, P, 2, 2) +
          seq(5, (i) => line("M-34 " + (-15 + i * 7) + "h10", 1.2)),
      ),
    );
    const glassX = 1010 - 382 * glass - 107 * read + 7 * sin(4 * t),
      glassY = 1393 - 298 * glass + 50 * read + 7 * cos(4 * t);
    const lens =
      group(
        glassX,
        glassY,
        1,
        0,
        group(10, 11, 1, 0, disc(0, 0, 168, I), 0.19) +
          group(
            0,
            0,
            1,
            -54,
            rect(-17, 139, 34, 143, P, 4) +
              paper7(-32, 209, 64, 352, I, 4, 27) +
              rect(-27, 217, 54, 24, Y, 3) +
              line("M-17 250V383", 4, W) +
              path(
                "M-22 319C-52 292 -68 327 -45 359Q-64 396 -11 421L89 467L113 386L42 327Q29 286 -11 314Z",
                W,
                5,
              ) +
              line("M-22 319Q-34 334 -5 360", 4) +
              path("M4 424L106 376L279 702L150 742Z", W, 5) +
              line("M16 443L118 400", 4) +
              disc(98, 394, 5, I),
          ) +
          disc(0, 0, 166, Y, 6) +
          disc(0, 0, 148, W, 5),
      ) +
      '<clipPath id="glass"><circle cx="' +
      glassX +
      '" cy="' +
      glassY +
      '" r="145"/></clipPath><g clip-path="url(#glass)">' +
      cam(glassX, glassY, 1.37, 0, drawSheet()) +
      "</g>" +
      group(
        glassX,
        glassY,
        1,
        0,
        line("M-124 -35Q-105 -112 -43 -120M-15 -124h19", 13, W) +
          group(
            0,
            0,
            spring(t, 4.13, 0.53),
            -6,
            paper7(-128, -49, 256, 106, W, 4, 7) +
              type("2,3 ha", 0, 33, 81, I, 230),
          ),
      );
    let art =
      rect(21, 795, 1036, 699, soft7) +
      seq(11, (i) =>
        line("M47 " + (866 + i * 53) + "l974 -68", 2.8, "#D9D9D1"),
      ) +
      group(
        x + 9,
        y + 8,
        size,
        rot,
        rect(-155, -95, 310, 190, I),
        0.15 * spread,
      ) +
      drawSheet() +
      sleeve +
      group(0, 0, 1, 0, lens, glass);
    return panel("p3", "M65 925L1011 827L1012 1426L62 1422Z", art);
  }
  window.comic7 = { faces, panel, rays };
  window.hookC = (t) => {
    const d = spring(t, 2.45, 0.46),
      f = 1 - ease(t, 2.29, 0.2),
      jump = pulse(t, 2.48, 0.41);
    return (
      tabletop(t) +
      faces(t) +
      tag7(528, 884, "أرض للطبيب؟", 69, 461, -5.7, f) +
      tag7(528, 884, "250.000 €", 110, 661, -5.7 + 6 * jump, d) +
      group(151, 923, jump, -72, ticks(0, 0, 0.79, 0)) +
      group(893, 847, jump, 65, ticks(0, 0, 0.79, 0))
    );
  };
})();
