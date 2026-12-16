import { chapters, photos } from './content.js?v=2';
import { simulate, readNumber, formatCount } from './model.js?v=2';
import { extraSources } from './sources.js?v=2';

const COMPANION = 'https://yeriksinggalen.github.io/karya-inovasi/tourcom/';
const ids = chapters.map(c => c.id);
const state = {}; // hanya di memori: tidak ada isian yang disimpan

const q = id => document.getElementById(id);

function el(tag, text, className) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (className) e.className = className;
  return e;
}

function link(url, text) {
  const a = el('a', text);
  a.href = url;
  if (url.startsWith('https:')) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
  return a;
}

const licenseName = lic => (lic.startsWith('by-sa') ? 'CC BY-SA ' : 'CC BY ') + lic.split('/')[1];

/* Foto konteks: WebP responsif dengan JPG sebagai cadangan. */
function makePhoto(key) {
  const [desc, author, lic, file] = photos[key];
  const figure = el('figure');
  const picture = el('picture');
  const source = el('source');
  source.type = 'image/webp';
  source.srcset = `assets/${key}-720.webp 720w, assets/${key}-1280.webp 1280w`;
  source.sizes = '(max-width: 570px) 100vw, (max-width: 850px) 45vw, 420px';
  const img = el('img');
  img.src = `assets/${key}.jpg`;
  img.alt = desc;
  img.width = 1280;
  img.height = 948;
  img.loading = 'lazy';
  img.decoding = 'async';
  picture.append(source, img);
  const cap = el('figcaption');
  cap.append(
    link('https://commons.wikimedia.org/wiki/File:' + file, desc + ' · ' + author),
    ' · ',
    link('https://creativecommons.org/licenses/' + lic + '/', licenseName(lic)),
    ' · Foto konteks, bukan materi kampanye.'
  );
  figure.append(picture, cap);
  return figure;
}

function currentId() {
  const m = /^#p(\d\d)$/.exec(location.hash);
  return m && ids.includes(m[1]) ? m[1] : ids[0];
}

/* ---------- Navigasi (dibangun sekali) ---------- */
const navLinks = new Map();
function buildNav() {
  const nav = q('nav');
  for (const c of chapters) {
    const a = link('#p' + c.id);
    a.append(el('span', c.id), el('span', c.short, 'label'));
    a.title = 'Pertemuan ' + c.id + ': ' + c.short;
    navLinks.set(c.id, a);
    nav.append(a);
  }
}

function updateNav(id) {
  for (const [key, a] of navLinks) {
    if (key === id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  const idx = ids.indexOf(id);
  q('progress-label').textContent = `P${id} · bab ${idx + 1} dari ${ids.length}`;
  q('progress-bar').style.width = ((idx + 1) / ids.length) * 100 + '%';
  // Pada ponsel navigasi bergulir ke samping; pastikan bab aktif terlihat.
  const active = navLinks.get(id);
  const nav = q('nav');
  if (nav.scrollWidth > nav.clientWidth) {
    nav.scrollTo({ left: active.offsetLeft - nav.clientWidth / 2 + active.offsetWidth / 2 });
  }
}

/* ---------- Bagian bab ---------- */
function guideCard(d) {
  const guide = el('section', undefined, 'card guide');
  guide.append(el('h3', 'Di bab ini'), el('p', d.scene));
  const dl = el('dl');
  for (const [title, copy] of [['Yang dipelajari', d.learn], ['Yang dicoba', d.tryText], ['Yang diperhatikan', d.watch]]) {
    dl.append(el('dt', title), el('dd', copy));
  }
  guide.append(dl);
  return guide;
}

function caseCard(id, d) {
  const card = el('section', undefined, 'card case-grid' + (d.caseData.img ? ' has-photo' : ''));
  const content = el('div');
  content.append(
    el('h3', 'Kasus nyata: ' + d.caseData.name),
    el('p', d.caseData.fact),
    link(d.caseData.url, 'Buka sumber resmi: ' + d.caseData.org + ' ↗')
  );
  const extra = (extraSources[id] || []).filter(x => x.url !== d.caseData.url);
  if (extra.length) {
    const details = el('details');
    const ul = el('ul', undefined, 'sources');
    for (const e of extra) {
      const li = el('li');
      li.append(link(e.url, e.title + ' ↗'));
      ul.append(li);
    }
    details.append(el('summary', `Kasus pembanding (${extra.length})`), ul);
    content.append(details);
  }
  card.append(content);
  if (d.caseData.img) card.append(makePhoto(d.caseData.img));
  return card;
}

function renderResult(id, target) {
  const out = simulate(id, state[id]);
  const stats = el('div', undefined, 'kpis');
  for (const [v, label] of out.stats) {
    const t = el('div', undefined, 'kpi');
    t.append(el('b', String(v)), el('span', label));
    stats.append(t);
  }
  const fig = el('figure', undefined, 'chart');
  if (Array.isArray(out.chart)) {
    fig.append(el('h4', 'Alur keputusan'));
    const ol = el('ol');
    for (const [a, b] of out.chart) {
      const li = el('li');
      li.append(el('b', a), b);
      ol.append(li);
    }
    fig.append(ol);
  } else {
    fig.append(el('h4', 'Perbandingan hasil'));
    for (const [name, v] of out.chart.bars) {
      const row = el('div', undefined, 'barrow');
      const lane = el('div', undefined, 'track');
      lane.setAttribute('aria-hidden', 'true');
      const fill = el('i');
      fill.style.width = Math.min(100, Math.max(0, (100 * v) / out.chart.domain)) + '%';
      lane.append(fill);
      row.append(el('span', name), lane, el('strong', formatCount(v)));
      fig.append(row);
    }
    fig.append(el('figcaption', out.chart.axis, 'axis'));
  }
  target.replaceChildren(stats, fig, el('p', out.note, 'result'));
}

function simCard(id, d) {
  const defaults = () => Object.fromEntries(d.controls.map(c => [c.key, c.def]));
  state[id] ||= defaults();

  const sim = el('section', undefined, 'card');
  sim.id = 'simulasi';
  const head = el('div', undefined, 'sim-head');
  const reset = el('button', 'Kembalikan nilai awal', 'reset');
  reset.type = 'button';
  head.append(el('h3', 'Uji sebuah keputusan'), reset);
  const panel = el('div', undefined, 'controls');
  const result = el('div');
  result.setAttribute('aria-live', 'polite');
  sim.append(head, el('p', 'Model kelas. Angka yang Anda masukkan dan hasil simulasi bukan data pengukuran destinasi.', 'notice'), panel, result);

  const inputs = [];
  for (const c of d.controls) {
    const label = el('label', c.label, 'control');
    const input = el(c.options ? 'select' : 'input');
    input.name = c.key;
    if (c.options) {
      c.options.forEach((name, j) => {
        const option = el('option', name);
        option.value = j;
        input.append(option);
      });
    } else {
      Object.assign(input, { type: 'number', min: c.min, max: c.max, step: c.step, inputMode: 'numeric' });
    }
    input.value = state[id][c.key];
    input.addEventListener(c.options ? 'change' : 'input', () => {
      if (input.value === '') return;
      state[id][c.key] = c.options ? Number(input.value) : readNumber(input.value, c.min, c.max, c.def);
      renderResult(id, result);
    });
    if (!c.options) {
      input.addEventListener('blur', () => { input.value = state[id][c.key]; });
      label.append(input, el('small', `Rentang ${formatCount(c.min)}–${formatCount(c.max)}`));
    } else {
      label.append(input);
    }
    inputs.push([c, input]);
    panel.append(label);
  }

  reset.addEventListener('click', () => {
    state[id] = defaults();
    for (const [c, input] of inputs) input.value = state[id][c.key];
    renderResult(id, result);
  });

  renderResult(id, result);
  return sim;
}

function supportCard() {
  const support = el('section', undefined, 'card support');
  support.append(
    el('h3', 'TourCom: aplikasi pendamping'),
    el('p', 'Gunakan TourCom untuk melihat penerapan manajemen kampanye. Simulasi per pertemuan tetap dijalankan di laboratorium PAR 307 ini.'),
    link(COMPANION, 'Buka TourCom ↗')
  );
  return support;
}

function pagerLink(c, dir) {
  const a = link('#p' + c.id);
  a.className = dir;
  a.append(el('small', (dir === 'prev' ? '← Pertemuan ' : 'Pertemuan ') + c.id + (dir === 'next' ? ' →' : '')), c.short);
  return a;
}

/* ---------- Render ---------- */
function render(fromNavigation) {
  const id = currentId();
  const idx = ids.indexOf(id);
  const d = chapters[idx];
  document.title = `P${id} · ${d.short} | PAR 307`;
  updateNav(id);

  const heading = el('h2', d.title);
  heading.tabIndex = -1;
  q('lesson').replaceChildren(
    el('p', 'Pertemuan ' + id, 'kicker'),
    heading,
    guideCard(d),
    caseCard(id, d),
    simCard(id, d),
    supportCard()
  );

  const pager = q('pager');
  pager.replaceChildren();
  if (idx > 0) pager.append(pagerLink(chapters[idx - 1], 'prev'));
  if (idx < ids.length - 1) pager.append(pagerLink(chapters[idx + 1], 'next'));

  if (fromNavigation) {
    heading.scrollIntoView({ block: 'start' });
    heading.focus({ preventScroll: true });
  }
}

buildNav();
const isLessonHash = () => /^#p\d\d$/.test(location.hash);
window.addEventListener('hashchange', () => render(isLessonHash()));
q('start').addEventListener('click', () => {
  if (location.hash === '#p01') render(true);
});
render(isLessonHash());
