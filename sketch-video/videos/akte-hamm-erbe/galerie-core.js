// Ancrages mondiaux pour les accessoires. La même pose sert à redessiner une
// main devant le papier sans modifier la silhouette, la manche ou le poignet.
function play7(who, t, x, y, s, face = 1, o = {}) {
  const p = CAST[who],
    k = t + p.seed * 0.485;
  const a = {
    ...p,
    paintHand: window.paintHand8,
    view: "three-quarter",
    facing: face,
    blink: pulse((k + 1) % 3.27, 1.37, 0.155),
    look2: [0.68, 0.1],
    ...o,
  };
  a.headTilt = (o.headTilt || 0) + 1.55 * sin(k * 3.2);
  a.torsoLean = (o.torsoLean || 0) + 0.64 * cos(k * 2.7);
  const el = document.createElementNS("http://www.w3.org/2000/svg", "g");
  const r = Persona.person(el, a),
    y0 = y + 363 * s - 3 * cos(k * 3);
  const draw = () => group(x, y0, s, 0, el.innerHTML);
  const map = ([xx, yy]) => [x + s * xx, y0 + s * yy];
  const layer = (only) => {
    el.replaceChildren();
    Persona.person(el, { ...a, only });
    return draw();
  };
  return {
    svg: draw(),
    layer,
    ...Object.fromEntries(
      Object.entries(r).map(([k, v]) => [
        k,
        k === "eyes" ? v.map(map) : k === "height" ? s * v : map(v),
      ]),
    ),
  };
}
function paper7(x, y, w, h, fill = W, sw = 4, r = 7) {
  r = Math.min(w / 2, h / 2, r);
  const a =
    "M" +
    r +
    " 0 Q" +
    w * 0.43 +
    " -1.7 " +
    (w - r) +
    " 0 Q" +
    w +
    " 0 " +
    w +
    " " +
    r +
    " L" +
    (w - 0.6) +
    " " +
    (h - r) +
    " Q" +
    w +
    " " +
    h +
    " " +
    (w - r) +
    " " +
    h +
    " Q" +
    w * 0.49 +
    " " +
    (h + 1.6) +
    " " +
    r +
    " " +
    h +
    " Q0 " +
    h +
    " 0 " +
    (h - r) +
    " L-.5 " +
    r +
    " Q0 0 " +
    r +
    " 0Z";
  return group(
    x,
    y,
    1,
    0,
    path(a, fill, sw) + group(-1, 1.2, 1, -0.12, line(a, 0.4 * sw), 0.44),
  );
}
const hatch7 = "url(#pencil)";
const clip7 = (id, d, art) =>
  '<clipPath id="' +
  id +
  '">' +
  path(d) +
  '</clipPath><g clip-path="url(#' +
  id +
  ')">' +
  art +
  "</g>";
const grey7 = "#8A8A85",
  soft7 = "#E9E9E4";
function tag7(x, y, txt, size, w, ang = 0, sc = 1, fill = Y) {
  const h = size * 1.35;
  return group(
    x,
    y,
    sc,
    ang,
    group(7, 8, 1, 0, rect(-w / 2, -h / 2, w, h, I, 0, 14), 0.19) +
      paper7(-w / 2, -h / 2, w, h, fill, 4, 14) +
      type(txt, 0, size * (/[ء-ي]/.test(txt) ? 0.27 : 0.38), size, I, w - 40),
  );
}
function map7(x, y, s = 1, angle = 0, progress = 1, label = 1) {
  const parc = "M-81 -32L13 -61L83 -30L67 24L-16 60L-92 23Z";
  return group(
    x,
    y,
    s,
    angle,
    path("M-154 -86l89 8 103 -11 115 4 3 182 -108 -6 -104 11 -98 -7Z", I, 3) +
      path(
        "M-155 -95l90 8 103 -10 116 5 1 184 -109 -6 -102 11 -99 -8Z",
        W,
        3.8,
      ) +
      group(0, 0, 1, 0, path("M-65 -86L38 -95L46 86L-56 96Z", soft7), 0.76) +
      line(
        "M-144 -79L-73 -74L38 -82L142 -79L144 79L48 76L-54 85L-144 76Z",
        1.3,
        grey7,
      ) +
      line(
        "M-139 -18L-81 -32L-90 -74M-138 36L-92 23M-117 76L-92 23M-16 60L-11 79M67 24L141 38M109 73L109 32M83 -30L141 -39M112 -36L122 -76M13 -60L7 -81M-139 3L-87 -9M69 21L66 74",
        1.3,
        grey7,
      ) +
      line("M-82 80C-52 57 -13 86 43 47S103 -6 141 -13", 9, grey7) +
      line("M-82 80C-52 57 -13 86 43 47S103 -6 141 -13", 6, W) +
      path(parc, P, 1.7) +
      group(0, 0, 1, 0, path(parc, Y) + path(parc, hatch7), 0.88 * progress) +
      line(parc, 3.2, I, progress) +
      group(
        0,
        0,
        1,
        0,
        line("M-65 -85L-55 94M37 -94L46 85", 1.4, grey7),
        0.48,
      ) +
      seq(4, (i) =>
        group(
          -121 + 11 * (i % 2),
          -49 + 10 * (i >> 1),
          1,
          -7,
          disc(0, 0, 6, P, 1.2) + disc(-1, -1, 2.7, grey7),
        ),
      ) +
      group(
        103,
        48,
        0.85,
        0,
        line("M-14 3H14M0 -21V22", 1.9) +
          path("M0 -19L-5 5L0 0L5 5Z") +
          disc(0, 2, 11, "none", 1.3),
      ) +
      group(
        -5,
        5,
        label,
        -8,
        paper7(-55, -21, 110, 37, W, 2, 3) + type("2,3 ha", 0, 9, 28, I, 97),
      ),
  );
}
const defs7 =
  definitions +
  '<defs><pattern id="pencil" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M3 0L3.1 8" stroke="#9A9A94" stroke-width="1.55"/></pattern></defs>';
