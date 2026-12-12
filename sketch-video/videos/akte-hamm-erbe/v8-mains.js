// Dessins en repère poignet. Axe x = prolongement de l'avant-bras.
// L'ancre de prise [10,0] est commune au pouce, à la paume et au dessin Persona.
// Les plis sont au trait simple pour rester lisibles après compression du Reel.
(() => {
  const gestures = {
    hold: [
      "M-2 -8 C3 -9 5 -14 10 -14 Q14 -14 16 -10 Q22 -11 23 -6 Q24 -3 22 -1 Q25 2 22 5 Q22 9 18 10 Q16 14 10 12 L-2 8 Q-4 0 -2 -8Z",
      "M5 -4 Q12 -2 17 -4 Q20 -7 15 -10 M22 -1 L16 0 M22 5 L15 5 M18 10 L14 9",
    ],
    loose: [
      "M-2 -8 Q4 -8 10 -12 Q13 -14 17 -11 L20 -8 Q26 -6 25 -2 Q26 1 23 3 Q24 6 20 7 Q19 12 11 11 L-2 8 Q-4 0 -2 -8Z",
      "M6 -5 Q16 -8 16 -4 L13 -1 M23 3 L17 2 M20 7 L14 6",
    ],
    palm: [
      "M-2 -8 Q2 -10 6 -15 L11 -19 Q15 -20 16 -17 L12 -11 L25 -12 Q30 -12 29 -7 L31 -7 Q35 -5 32 -1 L30 0 Q33 4 28 6 L24 6 Q25 11 21 11 Q10 12 4 9 L-2 8 Q-4 0 -2 -8Z",
      "M29 -7 L17 -6 M30 0 L18 0 M24 6 L16 5 M11 -10 Q12 -7 9 -3",
    ],
    point: [
      "M-2 -8 Q4 -13 12 -11 L30 -10 Q37 -9 34 -5 Q33 -3 20 -3 Q24 0 21 4 Q22 9 18 9 Q17 14 10 12 L-2 8 Q-4 0 -2 -8Z",
      "M8 -3 Q16 -5 19 -2 Q20 1 16 2 L11 2 M21 4 L16 5 M18 9 L14 9",
    ],
    paper: [
      "M-3 -8 C4 -10 8 -14 13 -13 Q17 -13 17 -9 L15 -7 L24 -7 C29 -7 28 -3 26 -2 Q28 1 25 4 Q25 7 21 8 Q19 12 11 11 L-3 8 Q-5 0 -3 -8Z",
      "M6 -3 Q10 -4 15 -7 M26 -2 L16 -2 M25 4 L15 3 M21 8 L14 7",
    ],
  };
  window.paintHand8 = (root, key, [shoulder, elbow, wrist], p, skin) => {
    const side = key.slice(-1),
      grip =
        p["gesture" + side] ||
        (p["reach" + side] || p["joint" + side] ? "hold" : "loose");
    const [outline, creases] = gestures[grip] || gestures.hold;
    const degrees =
      (Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]) * 180) / Math.PI;
    const mirror = p["palmSide" + side] || (side === "R" ? 1 : -1);
    const g = SketchCast.util.el(
      "g",
      {
        transform:
          "translate(" +
          wrist.join(" ") +
          ") rotate(" +
          degrees +
          ") scale(1 " +
          mirror +
          ")",
      },
      root,
    );
    SketchCast.util.el(
      "path",
      {
        d: outline,
        fill: skin,
        stroke: I,
        "stroke-width": 2.24,
        "stroke-linejoin": "round",
      },
      g,
    );
    SketchCast.util.el(
      "path",
      {
        d: creases,
        fill: "none",
        stroke: I,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": 1.48,
      },
      g,
    );
  };
  // La caméra voit le raccourci de chaque membre. Le coude est indépendant
  // de l'autre bras, même lorsque les deux mains portent le même accessoire.
  window.puppet8 = (who, t, x, y, s, face, o) => {
    let y0 = y + 363 * s - 3 * cos((t + CAST[who].seed * 0.485) * 3);
    const point = (a, b) => [(face * (a - x)) / s, (b - y0) / s];
    let pose = { ...o };
    for (const k of ["L", "R"])
      if (o["pose" + k]) {
        const [ex, ey, hx, hy] = o["pose" + k],
          e = point(ex, ey),
          h = point(hx, hy);
        const n = Math.hypot(h[0] - e[0], h[1] - e[1]);
        pose["joint" + k] = [e, h.map((v, i) => v - (10 * (v - e[i])) / n)];
      }
    return play7(who, t, x, y, s, face, pose);
  };
})();

// La tranche cache le poignet et les trois doigts du fond. Le pouce
// et les deux phalanges visibles passent devant et suivent la rotation.
window.grip8 = (side, edge = 217, at = 44) =>
  group(
    0,
    0,
    1,
    0,
    '<g transform="scale(' +
      side +
      " 1) translate(" +
      edge +
      " " +
      at +
      ')">' +
      path(
        "M7 -18 Q19 -15 19 -2 L19 4 Q16 16 6 17 Q0 20 -6 15 L-11 13 Q-15 12 -14 7 Q-18 6 -17 1 L-16 -2 Q-25 -5 -20 -10 Q-19 -13 -14 -13 L-2 -18 Q3 -20 7 -18Z",
        W,
        2.7,
      ) +
      line("M-16 -2 L-5 -6 M-14 7 L-3 3 M-11 13 L-3 10", 1.8) +
      "</g>",
  );
