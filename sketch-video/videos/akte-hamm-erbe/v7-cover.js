// Photogramme de couverture. Le médaillon est la photo de l'auteur intégrée
// à la couverture AKTE 10 fournie. L'image privée reste en dehors de Git.
function cover7(photo) {
  const t = 2.82;
  const title = group(
    535,
    374,
    1,
    -1.7,
    path("M-448 -58L440 -65L454 58L-452 65Z", Y) +
      type("الأرض للطبيب؟", 0, 50, 157, I, 868),
  );
  const id = group(
    535,
    514,
    1,
    0,
    paper7(-242, -34, 188, 65, I, 3, 14) +
      type("AKTE 10", -147, 14, 39, W, 163) +
      paper7(-32, -32, 259, 61, W, 4, 30) +
      disc(1, -2, 23, Y, 3) +
      line("M-15 -1h8l4 -8 6 18 5 -14 5 5h5", 3) +
      line("M49 10h144", 18, Y) +
      type("@dr.aguilo", 122, 12, 34, I, 178),
  );
  const medallion = photo
    ? group(
        872,
        1458,
        0.704,
        5,
        disc(4, 9, 175, "#D9D9D1") +
          '<clipPath id="author"><circle r="169"/></clipPath><g clip-path="url(#author)">' +
          '<image href="out/old.png" x="-776" y="-738" width="1080" height="1920"/></g>' +
          disc(0, 0, 170, "none", 5) +
          star(144, -145, 33, Y) +
          star(167, -94, 19, I),
      )
    : "";
  const farm = group(
    0,
    0,
    1,
    0,
    rural7.ground(4.44) + rural7.survey(4.65) + rural7.price(4.7),
  );
  const base = comic7.panel(
    "cover-field",
    "M75 1104L995 1007L992 1590L75 1590Z",
    group(0, 221, 1, 0, cam(539, 1142, 1.08, 0, farm)) +
      seq(6, (i) =>
        rural7.wheat(
          75 + i * 26,
          1611 + 14 * cos(i),
          1.1 + 0.44 * cos(6 * i),
          t,
        ),
      ),
  );
  return (
    defs7 +
    title +
    id +
    base +
    group(44, 287, 0.92, 0, comic7.faces(t)) +
    medallion
  );
}
