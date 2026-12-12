// Même prise de voix pour les trois propositions. Aucune modification du montage long.
window.SV_BUILD = async (sv) => {
  await Promise.all(
    ['700 62px "Plex Arabic"', "700 72px Kalam", "68px Lalezar"].map((f) =>
      document.fonts.load(f, "123 مريض"),
    ),
  );
  const st = sv.state,
    b = st.tm.beats[0],
    toks = b.text.split(" ");
  let first = 0;
  b._pages = [4, 6, 10, 12].map((n) => {
    const ix = Array.from({ length: n - first }, (_, i) => i + first);
    first = n;
    return { ix, toks, start: b.words[ix[0]][0], end: b.words[n - 1][1] };
  });
  st.tm.audio = "out/score6.wav";
  st.duration = 166 / 30;
  const v = new URLSearchParams(location.search).get("v") || "A",
    scene = window["hook" + v];
  const reel = document.getElementById("reel"),
    progress = document.querySelector("#prog i");
  sv.hooks.push((t) => {
    reel.innerHTML = defs7 + scene(t);
    progress.style.width = (100 * t) / 89.436 + "%";
    const c = st.cap,
      k = c.firstElementChild;
    if (!k || k.dataset.fit) return;
    k.dataset.fit = "1";
    for (const w of k.querySelectorAll(".w"))
      if (/^2,3/.test(w.innerText)) w.dir = "ltr";
    c.style.fontSize = "62px";
    c.style.fontSize =
      Math.min(62, Math.floor((62 * 678) / k.scrollWidth)) + "px";
  });
};
