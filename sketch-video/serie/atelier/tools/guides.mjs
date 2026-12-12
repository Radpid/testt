// Exécuter avec node serie/atelier/tools/guides.mjs après toute révision du texte.
import fs from 'node:fs';
import {chromium} from 'playwright';
import {dir, database} from './bundle.mjs';

const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const arabic = /[\u0600-\u06ff]/u;
const font = (name, weight, file) => {
  const b64 = fs.readFileSync(dir + '../../engine/fonts/' + file + '.ttf').toString('base64');
  return `@font-face{font-family:${name};font-weight:${weight};src:url(data:font/ttf;base64,${b64}) format('truetype')}`;
};

const styles = `
${font('Plex', 400, 'IBMPlexSansArabic-Regular')}
${font('Plex', 600, 'IBMPlexSansArabic-SemiBold')}
${font('Plex', 700, 'IBMPlexSansArabic-Bold')}
${font('Kalam', 700, 'Kalam-Bold')}
@page {size:A4; margin:0}
* {box-sizing:border-box}
:root {--ink:#1c1a1c;--yellow:#f8ce4e;--paper:#f7f7f1;--grey:#565652}
body {margin:0;color:var(--ink);font:400 11pt/1.3 Plex,sans-serif;print-color-adjust:exact;-webkit-print-color-adjust:exact}
article {width:210mm;height:296.8mm;padding:10mm 12mm 9mm;break-after:page;display:flex;flex-direction:column}
article:last-child {break-after:auto}
header {display:flex;align-items:center;gap:5mm;border-bottom:2px solid;padding-bottom:4mm}
header, aside, footer {flex:none}
.brand {border:2px solid var(--ink);border-radius:8px;display:flex;align-items:stretch;transform:rotate(-1.5deg)}
.brand b, .brand span {font:700 29px/1 Kalam;padding:12px 10px 5px}
.brand b {background:var(--yellow);border-right:2px solid var(--ink);border-radius:6px 0 0 6px}
.heading {flex:1;min-width:0}
.info,.info span,footer {display:flex;align-items:center;justify-content:space-between}
.info,.caption {font-size:10.8px;font-weight:700;letter-spacing:1.55px;text-transform:uppercase}
.info {color:var(--grey);line-height:18px}
.info svg {margin-right:9px}
h1,p {margin:0}
h1 {font-weight:700;font-size:26px;line-height:1.55;white-space:nowrap;margin-top:3px}
main {display:flex;flex-direction:column;flex:auto;min-height:0}
section {flex:1 0 auto;display:grid;grid-template-columns:1fr 30mm;gap:5mm;align-items:center;padding:1.95mm 0}
section+section {border-top:1px solid #dcdcd7}
.cue {border-left:1.5px solid #c9c9c2;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:4px;min-width:0}
.index {display:flex;align-items:center;gap:6px;line-height:1}
.index em {font:700 10px/1.25 Plex;color:var(--grey);letter-spacing:.8px;font-style:normal;text-transform:uppercase}
.index b {font:700 18px/1 Kalam;padding:5px 7px 1px;border-radius:4px;background:var(--paper)}
section:first-child .index b {background:var(--yellow)}
.cue span {max-width:95%;font-weight:600;line-height:1.32;color:var(--grey);font-size:13px;text-align:right}
.cue span[dir=ltr] {font-size:12px;line-height:1.55}
.cue span[dir=rtl] {font-size:15px}
.voice {font-size:var(--voice,22px);font-weight:600;line-height:1.55;text-wrap:balance}
section:first-child .voice {font-weight:700}
.quiet {border:1.5px dashed #868680;background:var(--paper);border-radius:5px;padding:3mm 5mm;font-size:15px;font-weight:600;color:var(--grey);display:flex;align-items:center;gap:12px}
.quiet i {width:12px;height:18px;border-left:4px solid;border-right:4px solid}
aside {display:grid;grid-template-columns:1fr 30mm;gap:5mm;padding:3.2mm 0 3.2mm 4mm;align-items:center;border:1.5px solid;border-radius:7px;background:var(--paper);margin-top:2mm}
aside p {font-size:19.5px;line-height:1.48;font-weight:700}
.caption {text-align:center;line-height:1.5;border-left:1.5px solid #c9c9c2;letter-spacing:1px}
.caption span {display:inline-block;background:var(--yellow);padding:0 6px;margin-top:3px;transform:rotate(-1deg)}
footer {margin-top:4mm;border-top:2px solid var(--ink);padding-top:2.7mm;font-weight:600;font-size:12px;gap:3mm;color:var(--grey)}
footer div {display:flex;align-items:center;gap:12px;white-space:nowrap}
footer strong {padding-left:12px;border-left:1px solid #999;font-weight:700;color:var(--ink)}
`;

function sheet(d, episode) {
  const plans = episode.beats.map(([label, source]) => ({
    label, voice:source === '$hook' ? d.hook : source.trim()
  }));
  const words = plans.reduce((n, b) => n + (b.voice ? b.voice.split(/\s+/u).length : 0), 0);
  const rows = plans.map(({label, voice}, i) => {
    const rtl = arabic.test(label);
    return `<section>
      ${voice ? `<p class="voice" dir="rtl" lang="ary">${escape(voice)}</p>`
        : '<div class="quiet"><i></i>Silence · 1,6 s</div>'}
      <div class="cue">
        <div class="index">${i ? '' : '<em>Accroche</em>'}<b>${String(i+1).padStart(2,'0')}</b></div>
        <span lang="${rtl ? 'ary' : 'de'}" dir="${rtl ? 'rtl' : 'ltr'}">${escape(label)}</span>
      </div>
    </section>`;
  }).join('');
  return `<article data-catalogue="${d.n}">
    <header>
      <div class="brand"><b>AKTE</b><span>${d.n}</span></div>
      <div class="heading">
        <div class="info"><span><svg width="37" height="17" viewBox="0 0 37 17" fill="none" stroke="#1c1a1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 8h5m4-4v9m5-12v15m5-12v9m5-7v5m5-3h6"/></svg>Voix · Darija</span><span>${words} mots</span></div>
        <h1>${escape(d.title)}</h1>
      </div>
    </header>
    <main>${rows}</main>
    <aside><p dir="rtl" lang="ary">${escape(d.ask)}</p>
      <div class="caption">À l’écran<br><span>Ne pas lire</span></div>
    </aside>
    <footer><span>${escape(d.court)}</span><div>${escape(d.date)}<strong>${escape(d.ref)}</strong></div></footer>
  </article>`;
}

const sheets = await Promise.all(database.map(async d => sheet(d, (await import('../episodes/'+d.n+'.js')).default)));
const executablePath = process.env.CHROMIUM_PATH ||
  (!fs.existsSync(chromium.executablePath()) && fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({executablePath});
try {
  const page = await browser.newPage();
  await page.emulateMedia({media:'print'});
  await page.setContent(`<!doctype html><html lang="fr"><meta charset="utf-8"><title>AKTE · Cahier de voix en darija</title><style>${styles}</style><body>${sheets.join('')}</body></html>`);
  const result = await page.evaluate(async () => {
    await document.fonts.ready;
    const pages = Array.from(document.querySelectorAll('article'));
    const issues = [];
    // Répartir le blanc entre les plans, en conservant une taille unique par épisode.
    const cards = pages.map(el => {
      const title = el.querySelector('h1');
      const main = el.querySelector('main');
      if(title.scrollWidth > title.clientWidth) title.style.fontSize = (25.5 * title.clientWidth / title.scrollWidth)+'px';
      return {el,main,lo:17,hi:26};
    });
    for (let step=0;step<7;step++) {
      for (const card of cards) {
        card.size = (card.lo+card.hi)/2;
        card.el.style.setProperty('--voice',card.size+'px');
      }
      for (const card of cards) {
        const {main,size} = card;
        const overflow = main.lastElementChild.getBoundingClientRect().bottom - main.getBoundingClientRect().bottom;
        card[overflow > .1 ? 'hi' : 'lo'] = size;
      }
    }
    for (const {el,lo} of cards) el.style.setProperty('--voice',lo+'px');
    for (const el of pages) {
      for(const block of el.querySelectorAll('main,footer,h1,.cue,.cue span,p,section,aside')) {
        if(block.scrollHeight > block.clientHeight+1 || block.scrollWidth > block.clientWidth+1)
          issues.push([el.dataset.catalogue,block.tagName,block.className,block.scrollWidth-block.clientWidth,block.scrollHeight-block.clientHeight]);
      }
    }
    return {issues, sizes:cards.map(c => c.lo)};
  });
  if(result.issues.length) throw Error('Débordement sur les fiches '+JSON.stringify(result.issues));
  fs.mkdirSync(dir+'out', {recursive:true});
  await page.pdf({path:dir+'out/AKTE-Voix.pdf',format:'A4',preferCSSPageSize:true,printBackground:true,tagged:true,outline:true});
  console.log(`${sheets.length} fiches · voix de ${(Math.min(...result.sizes)*.75).toFixed(1)} à ${(Math.max(...result.sizes)*.75).toFixed(1)} pt · out/AKTE-Voix.pdf`);
} finally {
  await browser.close();
}
