// A · Le médecin lit le montant avant de lever les yeux.
(() => {
  const hatch = hatch7,
    g = grey7;
  const wood = (x, y, w, h) =>
    paper7(x, y, w, h, soft7, 3, 3) + rect(x, y, w, h, hatch);
  const reach = (x, y, s, a, b) => [(a - x) / s, (b - y) / s - 363];
  function room(t) {
    // Meubles vus à hauteur des personnages. Les ombres restent en crayon gris.
    let bg =
      rect(-230, 200, 1580, 1300, "#F0F0EB") +
      seq(8, (i) => line("M" + (-170 + i * 200) + " 300v930", 2.4, "#D9D9D1")) +
      wood(-120, 299, 1310, 27) +
      wood(-120, 977, 1310, 31) +
      wood(-120, 1010, 1310, 8) +
      paper7(-90, 390, 360, 560, W, 4) +
      rect(-79, 400, 338, 536, soft7, 3) +
      path("M-80 622L90 401H230L-78 781Z M-70 825L257 450V482L-70 858Z", W) +
      paper7(86, 396, 17, 547, W, 3) +
      paper7(-77, 601, 336, 19, W, 3) +
      wood(-105, 949, 397, 21) +
      group(
        936,
        560,
        1,
        1.3,
        wood(-132, -176, 264, 352) +
          paper7(-112, -156, 224, 312, W, 3) +
          type("Urkunde", 0, -70, 38, I, 180) +
          seq(6, (i) =>
            line("M-83 " + (-40 + i * 21) + "h" + (159 - (i % 3) * 13), 3, g),
          ) +
          path("M44 76L36 139L60 126L83 138L73 76Z", Y, 2.4) +
          disc(61, 89, 29, P, 3) +
          disc(61, 89, 20, "none", 2) +
          line("M-71 116q84 -91 32 -10t41 -7", 3),
      );
    const a = 3.3 * sin(2.2 * t) * Math.exp(-t / 3);
    bg += group(
      541,
      320,
      1,
      a,
      line("M0 0V79", 6) +
        paper7(-37, 70, 74, 40, P, 4) +
        disc(0, 141, 34, Y, 4) +
        path("M-96 147Q-73 75 0 84Q66 78 97 147Z", W, 5) +
        path("M-92 144Q-72 89 0 87Q-41 104 -46 144Z", hatch) +
        paper7(-102, 145, 204, 11, P, 4, 3) +
        group(0, 0, 1, 0, path("M-96 158H96L399 919H-402Z", Y), 0.085),
    );
    return group(0, 0, 1, 0, bg, 0.8);
  }
  function desk(t) {
    const sheet =
      paper7(-135, -43, 281, 93, W, 3) +
      line("M-117 -19h112M-120 3h185M-120 22H90", 3, g) +
      group(
        48,
        5,
        1,
        9,
        paper7(-90, -9, 180, 18, I, 2) +
          rect(-87, -8, 17, 16, Y) +
          line("M-42 -5h103", 2, W) +
          path("M90 -9L126 0L90 9Z", P, 3),
      );
    return (
      path("M-130 1216Q563 1213 1180 1216V1475H-130Z", P, 5) +
      seq(5, (i) =>
        line(
          "M" + (-135 + 338 * i) + " 1216l" + (i - 2) * 56 + " 206",
          2,
          "#D9D9D1",
        ),
      ) +
      group(769, 1304, 1, -6, sheet) +
      group(
        115,
        1270,
        1,
        -3,
        group(3, 43, 1, 0, path("M-102 0Q-40 -30 104 0Q0 43 -102 0Z", hatch)) +
          path("M38 -52Q103 -81 96 -20T41 18L42 0Q82 5 78 -30T40 -35Z", W, 4) +
          path("M-63 -83Q-55 27 -40 38Q0 54 41 36Q59 7 62 -83Z", W, 4) +
          path("M-61 -79L-47 21Q-38 41 -24 40L-36 -76Z", hatch) +
          path("M-63 -82Q-6 -109 62 -82Q-7 -61 -63 -82Z", I, 4) +
          path("M-8 -46H8V-30H24V-14H8V2H-8V-14H-24V-30H-8Z", Y, 2.5) +
          seq(2, (i) =>
            group(
              -12 + 22 * i,
              -105,
              1,
              0,
              line("M0 0q" + 15 * cos(t * 5 + i) + " -18 0 -41t5 -33", 3, g),
              0.6,
            ),
          ),
      ) +
      wood(-130, 1386, 1360, 50) +
      line("M-130 1397Q420 1392 1260 1398", 3)
    );
  }
  window.office7 = { room, desk };
  window.hookA = (t, exterior = false) => {
    const lean = ease(t, 0.06, 0.65),
      offer = ease(t, 0.51, 0.73),
      tap = pulse(t, 1.72, 0.38),
      read = ease(t, 1.05, 0.53) - ease(t, 2.42, 0.3) + ease(t, 3.54, 0.56),
      surprise = spring(t, 2.43, 0.68),
      recoil = pulse(t, 2.42, 0.63),
      wonder = ease(t, 2.53, 0.39) - ease(t, 3.23, 0.47),
      point = ease(t, 3.77, 0.57);
    const talk =
      (0.24 + 0.14 * sin(t * 31) + 0.16 * cos(26 * t)) *
      (1 - ease(t, 2.19, 0.25) + point);
    const x = 246,
      y = 802,
      s = 2.76;
    const px = 275 + 91 * offer - 18 * pulse(t, 0.29, 0.26),
      py = 1195 - 85 * offer + 28 * tap + 7 * sin(t * 3);
    const a = play7("PAT1", t, x, y, s, 1, {
      expr: t < 0.78 ? "focused" : "smile",
      headTilt: 6 - 11 * lean + 9 * read + 4 * tap,
      look2: [0.87, 0.88 * (1 - lean) + 0.86 * read - 0.09],
      torsoLean: 5 * lean - 2 * point + 2 * tap,
      talk,
      reachR: reach(x, y, s, px, py),
      bendR: 1,
      armL: [-4, 38],
    });
    const bx = 832,
      by = 738,
      bs = 2.77;
    const dr = play7("MED", t, bx, by, bs, -1, {
      expr:
        t < 1.17
          ? "calm"
          : t < 2.48
            ? "focused"
            : t < 3.48
              ? "shock"
              : "worried",
      look2: [0.88 - 0.29 * read, 0.2 + 0.73 * read],
      headTilt: 2 + 10 * read - 8 * recoil - 5 * surprise + 3 * point,
      torsoLean: 3.3 * read - 3.1 * recoil,
      blink: pulse(t, 1.02, 0.16) + pulse(t, 3.38, 0.14),
      reachL: reach(bx, by, bs, 911 - 82 * wonder, 1213 - 198 * wonder),
      bendL: 1,
      reachR: reach(
        bx,
        by,
        bs,
        680 - 14 * read + 29 * recoil - 84 * point + 101 * ease(t, 4.27, 0.42),
        1220 - 82 * read - 8 * recoil - 67 * point + 16 * pulse(t, 4.52, 0.25),
      ),
      bendR: 1,
    });
    const show = exterior ? 1 : ease(t, 1.67, 0.43),
      price = spring(t, 2.45, 0.52);
    const sc = 1.04 + 0.125 * offer,
      angle = -13 + 18 * offer - 8 * point + sin(5 * t);
    const [hx, hy] = a.handR;
    const map = group(
      hx,
      hy,
      sc,
      angle,
      map7(114, -27, 1, 0, show, spring(t, 4.24, 0.5)),
    );
    const fg =
      a.svg +
      dr.svg +
      (exterior ? "" : desk(t)) +
      map +
      a.layer("handR") +
      dr.layer("armR") +
      group(683, 537, 1, 0, ticks(0, 0, 0.78, -17), pulse(t, 2.49, 0.62)) +
      group(
        529,
        1182,
        1,
        0,
        line("M-129 25 Q40 64 148 -5", 7, I, ease(t, 4.3, 0.46)),
        point * (1 - ease(t, 5.04, 0.29)),
      );
    const k =
      1 +
      0.11 * (1 - ease(t, 0.47, 0.74)) +
      0.06 * recoil +
      0.074 * ease(t, 3.54, 1.75);
    const tag =
      tag7(527, 430, "أرض للطبيب؟", 73, 481, -2.4, 1 - ease(t, 2.3, 0.21)) +
      tag7(527, 430, "250.000 €", 91, 540, -2.4, price) +
      line("M290 511q196 -28 465 -18", 6, I, ease(t, 2.69, 0.44));
    if (exterior) return cam(380 + 140 * lean, 915, k, 0, fg);
    return (
      clip7(
        "office",
        "M0 300H1080V1435H0Z",
        cam(416, 878, 1 + (k - 1) * 0.52, 0, room(t)) +
          cam(304 + 236 * lean, 858 + 232 * point, k, 0, fg),
      ) + tag
    );
  };
})();
