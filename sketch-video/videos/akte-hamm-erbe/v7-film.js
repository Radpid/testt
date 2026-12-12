// Pages composées par groupes de sens. Conserver les indices de chaque mot Audio12.
const pages = [
  [4, 6, 10, 12],
  [3, 6, 8, 13],
  [4, 7, 11, 15],
  [4, 7, 9, 12, 15, 19],
  [3, 5, 8, 11],
  [2, 5, 9, 13, 16],
  [3, 4, 7],
  [3, 5, 6, 8],
  [2, 6],
  [3, 7],
  [3, 4, 7],
  [2, 3, 7, 10, 13, 16, 18],
  [3, 7, 10, 13, 15],
  [2, 4, 8, 10],
  [4, 7, 10, 14],
  [2, 4, 7, 9, 10],
  [4],
  [4, 8, 10, 14],
  [3, 7, 10, 14, 16, 19, 21],
  [3, 5, 7, 10, 12, 15, 18, 21],
];
function preparePages(tm) {
  tm.beats.forEach((b, j) => {
    let prev = 0;
    const toks = b.text.split(" ");
    // Sous-titre éditorial corrigé : la Rechtskraft n'est pas établie.
    if (b.id === "b18") toks.splice(0, 4, "واش", "الحكم", "نهائي؟", "ما باينش");
    if (b.id === "b12") toks.splice(0, 3, "فدجنبر", "ديال", "2019،");
    b._pages = pages[j].map((n) => {
      const ix = Array.from({ length: n - prev }, (_, k) => prev + k);
      prev = n;
      // Le moteur anticipe le changement de page de 80 ms. Garder « على » et « حتى » visibles.
      const shift =
        (b.id === "b6" && n === 5) || (b.id === "b20" && n === 21) ? 0.05 : 0;
      return {
        ix,
        toks,
        start: b.words[ix[0]][0] + shift,
        end: b.words[n - 1][1],
      };
    });
  });
}
function subtitles(st, t) {
  const c = st.cap,
    k = c.firstElementChild;
  if (!k) return;
  // Deux précisions documentaires restent affichées comme un groupe de sens.
  // Aucun mot de substitution ne doit sembler prononcé isolément.
  if (st.capKey === "b12:0" || st.capKey === "b18:0") {
    for (const word of k.querySelectorAll(".w")) word.classList.add("on");
  }
  if (!k.dataset.fit) {
    k.dataset.fit = 1;
    k.dir = /^15 janvier/.test(k.innerText) ? "ltr" : k.dir;
    for (const word of k.querySelectorAll(".w"))
      if (/^2,3/.test(word.innerText)) word.dir = "ltr";
    c.style.fontSize = "70px";
    const width = k.scrollWidth;
    c.style.fontSize = Math.min(70, Math.floor((70 * 673) / width)) + "px";
  }
  c.style.visibility =
    (t > 42.23 && t < 44.88) || t > 89.05 ? "hidden" : "visible";
  const page =
    st.tm.byId[st.capKey.split(":")[0]]._pages[+st.capKey.split(":")[1]];
  c.style.transform =
    "translateY(" + 18 * (1 - out(t, page.start - 0.08, 0.21)) + "px)";
}
const labels7 = [
  [5.55, "الفلاح"],
  [7.12, "حوالي 80 عام"],
  [8.095, "بوحدو"],
  [10.05, "دار العجزة؟"],
  [12.27, "باغي يبقى هنا"],
  [13.58, "شكون معاه؟"],
  [15.11, "حوالي 1985"],
  [17.405, "الوريثة الوحيدة"],
  [21.03, "2015 · Hausarzt"],
  [25.19, "قرار الفلاح"],
  [27.11, "أرض للطبيب"],
  [28.89, "250.000 €"],
  [30.34, "شنو المقابل؟"],
  [31.59, "زيارات ومكالمات"],
  [33.65, "2016 · Notar"],
  [35.59, "عقد الإرث"],
  [39.1, "وفاة الفلاح"],
  [40.61, "15 janvier 2018"],
  [44.88, "Dezember 2019"],
  [46.38, "إفلاس الطبيب"],
  [47.55, "Insolvenzverwalter"],
  [49.45, "ديون الطبيب"],
  [51.53, "بغا الأرض"],
  [54.15, "رفضات"],
  [55.04, "2024"],
  [56.83, "منع الهدايا"],
  [58.8, "2025 · BGH"],
  [60.79, "المنع على شكون؟"],
  [62.44, "حرية الاختيار"],
  [65.13, "حق دستوري"],
  [66.86, "2026 · OLG Hamm"],
  [68.89, "خاصها تسلّم الأرض"],
  [71.46, "واش الحكم نهائي؟"],
  [72.7, "واش مسموح؟"],
  [76.22, "NRW"],
  [78.53, "غرامة محتملة"],
  [80.03, "فالحالات الخطيرة"],
  [82.52, "شنو رأيك؟"],
  [85.34, "واش يحقّ ليه يورث؟"],
  [87.61, "خلي رأيك فتعليق"],
];
function banner7(t) {
  const j = labels7.findLastIndex(([a]) => t >= a);
  if (j < 0) return "";
  const [a, txt] = labels7[j],
    ar = /[ء-ي]/.test(txt),
    size = ar ? 76 : 74;
  metrics.font = ar ? "400 76px Lalezar" : "700 74px Kalam";
  const w = Math.min(785, Math.max(238, metrics.measureText(txt).width + 100));
  const k = out(t, a, 0.195);
  return group(
    0,
    0,
    1,
    0,
    tag7(
      529,
      304 + 20 * (1 - k),
      txt,
      size,
      w,
      (j % 2 ? 1.35 : -1.6) + 6 * (1 - k),
      0.9 + 0.1 * spring(t, a, 0.34),
    ),
    0.29 + 0.71 * k,
  );
}
// Composition verticale de la V8. La scène continue derrière les légendes.
// Le centre optique est exprimé dans les coordonnées des décors Persona.
function framed7(art, t) {
  let k = 1.37,
    x = 525,
    y = 925;
  // La silhouette en pied dispose d'un peu d'air avant le geste au portail.
  if (t < 8.095) {
    k = 1.28 + 0.132 * ease(t, 6.11, 1.6);
    x = 478 + 29 * ease(t, 5.55, 1.53);
  } else if (t < 13.46) {
    k = 1.38 + 0.104 * (ease(t, 9.34, 0.9) - ease(t, 11.44, 0.68));
    x = 500;
  } else if (t < 17.404) {
    k = 1.335 + 0.054 * ease(t, 15.03, 1.67);
    x = 537;
  } else if (t < 21.03) {
    k = 1.58 + 0.18 * ease(t, 18.3, 1.71);
    x = 532;
    y = 933;
  } else if (t < 25.19) {
    k = 1.324 + 0.089 * (ease(t, 21.79, 0.93) - ease(t, 23.61, 0.71));
    y = 901;
  } else if (t < 32.45) {
    k = 1.392;
    y = 856;
  } else if (t < 33.65) {
    k = 1.304;
    y = 920;
  } else if (t < 35.6) {
    y = 861;
    k = 1.382;
  } else if (t < 37.53) {
    k = 1.32;
  } else if (t < 44.88) {
    k = 1.339;
  } else if (t >= 72.7 && t < 76.22) {
    k = 1.277;
    y = 888;
  } else if (t >= 76.22 && t < 80.03) {
    k = 1.317;
    y = 931;
  } else if (t >= 80.03 && t < 82.52) k = 1.248;
  else if (t >= 82.52) {
    k = 1.184;
    y = 904;
  }

  const image = group(535, 945, k, 0, group(-x, -y, 1, 0, art));
  return image + banner7(t);
}
function frame7(t) {
  if (t < 5.55) return hybrid7(t);
  const f =
    t < 21.03
      ? farm7
      : t < 37.53
        ? pact7
        : t < 44.88
          ? window.homeEnd7
          : t < 58.8
            ? debt7
            : t < 72.7
              ? court7
              : window.final7;
  const shot = framed7(f(t), t);
  if (t < 88.97) return shot;
  const z = ease(t, 88.97, 0.41);
  // Raccord à la première image du Reel sous le dernier mot.
  const k = -228 + 1372 * z;
  return (
    shot +
    clip7(
      "loop",
      "M-20 -20H" + k + "l200 1990H-20Z",
      rect(-30, -20, 1150, 2010, P) + hybrid7(0),
    ) +
    line("M" + k + " -20l200 1990", 43, I) +
    line("M" + k + " -20l200 1990", 31, Y)
  );
}
window.SV_BUILD = async (sv) => {
  await Promise.all(
    ['700 70px "Plex Arabic"', "700 72px Kalam", "68px Lalezar"].map((f) =>
      document.fonts.load(f, "123 مريض"),
    ),
  );
  const st = sv.state;
  st.tm.audio = "out/score6.wav";
  st.duration = 2683 / 30;
  preparePages(st.tm);
  const reel = document.getElementById("reel"),
    progress = document.querySelector("#prog i");
  if (new URLSearchParams(location.search).has("cover")) {
    const photo = new Image();
    photo.src = "out/old.png";
    const ok = await photo.decode().then(
      () => true,
      () => false,
    );
    for (const el of [
      st.cap.parentElement,
      document.getElementById("brand"),
      document.getElementById("prog"),
    ])
      el.style.display = "none";
    sv.hooks.push(() => {
      reel.innerHTML = cover7(ok);
    });
    return;
  }
  sv.hooks.push((t) => {
    reel.innerHTML = defs7 + frame7(t);
    progress.style.width = (100 * t) / st.duration + "%";
    reel.style.filter =
      t >= 39.1 && t < 44.88 ? "grayscale(" + ease(t, 39.1, 2.96) + ")" : "";
    subtitles(st, t);
  });
};
