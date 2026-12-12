/* Montage autonome pour le fil. Une mesure de quatre temps par plan, à 100 BPM.
 * À prévisualiser avec index.html?short=1 ou index.html?cover=1. */
const shortShots = [
  [(t) => hook(0.94 * t), "فألمانيا، فلاح وصّى", "لطبيبو بهاد الأرض"],
  [
    (t) =>
      base(P) +
      farm(4 + t, 0.7 * cos(t)) +
      title("2,3 ha", t, -0.35, I, 167, 478) +
      group(540, 951, 1, 0, disc(0, 0, 446, Y, 9) + disc(0, 0, 422, D)) +
      plot(t + 3, 536, 962 + 26 * sin(t * 4), 1.04, -0.9 * cos(t * 1.49)),
    "وآش وعدو الطبيب؟",
    "زيارات وتيليفونات",
  ],
  [(t) => signing(0.65 + 1.13 * t), "دارو عقد بجوج", "قدّام النوطير"],
  [(t) => farewell(0.7 + 1.91 * t), "فأقل من عامين", "مات الفلاح"],
  [(t) => bankrupt(0.26 + t), "من بعد، الطبيب فلّس", "شكون طالب بالأرض؟"],
  [(t) => dispute(t), "المكلّف بديون الطبيب", "طالب الوريثة بالأرض"],
  [(t) => wins(0.12 + 1.56 * t), "السيدة رفضات", "وربحات فجوج محاكم"],
  [(t) => scales(0.1 + 1.22 * t), "منع الهدايا كيلزم الطبيب", "ماشي المريض"],
  [(t) => judgment(t + 0.09), "تحكم عليها تسلّم الأرض", "للمكلّف بالديون"],
  [(t) => doubt(0.14 + t), "لحدّ الآن ما تأكّدش", "واش الحكم نهائي"],
  [
    (t) => gift(0.17 + t * 1.33),
    "ماشي معناها الطبيب",
    "مسموح ليه يقبل الهدايا",
  ],
  [(t) => poll(0.44 + 1.69 * t), "نتا مع ولا ضدّ؟", "قول لينا علاش"],
];
function shortFrame(t) {
  if (t >= 29.96) t = 0;
  const j = Math.min(11, Math.floor(t / 2.4 + 1e-6)),
    u = t - j * 2.4;
  const [shot, first, second] = shortShots[j];
  const hit = pulse(u, 0, 0.26),
    k = out(u, 0.39, 0.39);
  const a = shot(u);
  // Deux raccords motivés, sur le trait d'encre puis la déchirure du jugement.
  const slash = [4.8, 16.8, 24].find((v) => abs(t - v) < 0.16);
  const blade = slash
    ? group(
        540 + 10100 * (t - slash),
        920,
        1,
        slash === 16.8 ? -13 : 12,
        rect(-811, -1300, 1622, 2600, I) +
          rect(-808, -1300, 70, 2600, Y) +
          rect(606, -1300, 12, 2600, Y),
      )
    : "";
  const picture = cam(
    536,
    916,
    1 + (j === 4 ? 0 : 0.012 * u) + 0.033 * hit,
    0,
    a,
  );
  const shadow = tear(1361, Y, -2) + tear(1380, I, -2);
  const print = group(
    507,
    1481 + 10 * (1 - out(u, 0, 0.17)),
    1,
    0,
    type(first, 0, 0, 73, P, 790, "Plex Arabic", 700) +
      group(
        0,
        100 + 22 * (1 - k),
        0.98 + 0.02 * k,
        0,
        type(second, 0, 0, 80, Y, 802, "Plex Arabic", 700),
        0.7 + 0.3 * k,
      ),
  );
  const tag =
    rect(92, 210, 896, 65, I) +
    rect(100, 218, 168, 49, Y) +
    type("AKTE   /   10", 184, 255, 33, I, 149) +
    type("@dr.aguilo", 875, 257, 39, P, 191, "Kalam", 700) +
    seq(12, (i) => rect(295 + i * 37, 239, 30, 7, j >= i ? Y : "#666257"));
  // Le bord du dernier feuillet rend le premier plan à la boucle.
  const wipe =
    t < 29.57
      ? ""
      : group(
          550 + 7600 * (t - 29.79),
          920,
          1,
          9,
          rect(-838, -1300, 1676, 2600, Y) +
            rect(-783, -1300, 125, 2600, H) +
            rect(785, -1300, 42, 2600, I),
        );
  return (
    (t > 29.79 ? hook(0) : picture) +
    blade +
    shadow +
    tag +
    (t > 29.79 ? "" : print) +
    group(
      0,
      1664,
      1,
      -7,
      seq(20, (i) =>
        line(
          "M-100 " +
            (124 + i * 18) +
            " Q367 " +
            (-42 + i * 20) +
            " 706 " +
            (158 + i * 16) +
            " T1310 " +
            (72 + i * 18),
          3,
          P,
        ),
      ),
      0.09,
    ) +
    wipe
  );
}
function cover6() {
  return (
    hook(1.13, true) +
    tear(1342, Y, -3) +
    tear(1363, I, -3) +
    group(532, 1490, 1, -3, type("شكون غادي ياخد الأرض؟", 0, 0, 103, P, 887)) +
    group(524, 1594, 1, 0, type("@dr.aguilo", 0, 0, 52, Y, 400, "Kalam", 700)) +
    group(
      534,
      285,
      1,
      0,
      strokeLabel("AKTE    /    10", 0, 0, 49, 308, -3, P, I),
    ) +
    group(
      0,
      1695,
      1,
      -7,
      seq(19, (i) =>
        line(
          "M-100 " +
            (124 + i * 18) +
            " Q367 " +
            (-42 + i * 20) +
            " 706 " +
            (158 + i * 16) +
            " T1310 " +
            (72 + i * 18),
          3,
          P,
        ),
      ),
      0.13,
    )
  );
}
