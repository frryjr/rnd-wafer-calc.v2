const SHEET_P = 497, SHEET_L = 348, CUTTER = 0.5, MAX_N = 50;
let overrideP = null, overrideL = null;

const fmt = (n) => Number.isFinite(n)
  ? n.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  : '0,00';

const fmtDiff = (d) => {
  const r = Math.round(d * 100) / 100;
  return `${r > 0 ? '+' : r < 0 ? '-' : '±'}${fmt(Math.abs(r))} mm`;
};

const parseNum = (s) => parseFloat((s || '').trim().replace(',', '.'));

function hitung(sheet, n, m = 1) {
  const blok = (sheet - CUTTER * (n + 1)) / n;
  return { sheet, n, m, blok, final: blok / m };
}

function cariTerbaik(sheet, target, mList, maxN = MAX_N) {
  let best = null;
  for (let n = 1; n <= maxN; n++) {
    for (const m of mList) {
      const r = hitung(sheet, n, m);
      if (r.final <= 0) continue;
      const err = Math.abs(r.final - target);
      if (!best || err < best.err) best = { ...r, diff: r.final - target, err };
    }
  }
  return best;
}

function cariTop5(sheet, target) {
  const list = [];
  for (let n = 1; n <= MAX_N; n++) {
    for (let m = 1; m <= 10; m++) {
      const r = hitung(sheet, n, m);
      if (r.final > 0) list.push({ ...r, diff: r.final - target, err: Math.abs(r.final - target) });
    }
  }
  return list.sort((a, b) => a.err - b.err || a.m - b.m || a.n - b.n).slice(0, 5);
}

function renderSVG(p, l) {
  const px = 42, py = 28, w = 497, h = 348;
  let lines = '';
  for (let i = 1; i < p.n; i++) {
    const x = px + (w / p.n) * i;
    lines += `<line x1="${x}" y1="${py}" x2="${x}" y2="${py + h}" stroke="#0F172A" stroke-width="1.3"/>`;
  }
  if (p.m > 1) {
    for (let i = 0; i < p.n; i++)
      for (let j = 1; j < p.m; j++) {
        const x = px + (w / p.n) * i + (w / p.n / p.m) * j;
        lines += `<line x1="${x}" y1="${py}" x2="${x}" y2="${py + h}" stroke="#2563EB" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.6"/>`;
      }
  }
  for (let i = 1; i < l.n; i++) {
    const y = py + (h / l.n) * i;
    lines += `<line x1="${px}" y1="${y}" x2="${px + w}" y2="${y}" stroke="#0F172A" stroke-width="1.3"/>`;
  }
  if (l.m > 1) {
    for (let i = 0; i < l.n; i++)
      for (let j = 1; j < l.m; j++) {
        const y = py + (h / l.n) * i + (h / l.n / l.m) * j;
        lines += `<line x1="${px}" y1="${y}" x2="${px + w}" y2="${y}" stroke="#2563EB" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.6"/>`;
      }
  }
  document.getElementById('sheetSvg').innerHTML = `
    <text x="${px + w / 2}" y="18" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">497 mm (${p.n} blok @ ${fmt(p.blok)} mm${p.m > 1 ? ' ÷ ' + p.m : ''})</text>
    <text x="16" y="${py + h / 2}" text-anchor="middle" fill="#334155" font-size="11" font-weight="600" transform="rotate(-90 16 ${py + h / 2})">348 mm (${l.n} potong)</text>
    <rect x="${px}" y="${py}" width="${w}" height="${h}" fill="#FFF" stroke="#0F172A" stroke-width="1.5"/>
    <rect x="${px}" y="${py}" width="${w / p.n / p.m}" height="${h / l.n / l.m}" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.2"/>
    ${lines}
  `;
}

function renderAlt(id, sisi, list, active) {
  document.getElementById(id).innerHTML = list.map(i => {
    const isAct = i.n === active.n && i.m === active.m;
    return `
      <tr class="${isAct ? 'bg-blue-50/70' : ''}">
        <td class="px-3 py-2 font-medium">${i.n}x ${i.m > 1 ? `(&divide;${i.m})` : ''}</td>
        <td class="px-3 py-2 text-right text-slate-500">${fmt(i.blok)}</td>
        <td class="px-3 py-2 text-right font-semibold">${fmt(i.final)}</td>
        <td class="px-3 py-2 text-right text-slate-600">${fmtDiff(i.diff)}</td>
        <td class="px-3 py-2 text-right">
          ${isAct
            ? '<span class="text-blue-700 font-semibold">Aktif</span>'
            : `<button onclick="setOverride('${sisi}',${i.n},${i.m})" class="text-blue-700 hover:underline font-medium">Pilih</button>`}
        </td>
      </tr>`;
  }).join('');
}

function update() {
  const errBox = document.getElementById('errorBox');
  const tP = parseNum(document.getElementById('targetPanjang').value);
  const tL = parseNum(document.getElementById('targetLebar').value);

  if (!tP || tP <= 0 || tP >= SHEET_P || !tL || tL <= 0 || tL >= SHEET_L) {
    errBox.textContent = 'Masukkan target ukuran yang valid (di bawah ukuran sheet).';
    errBox.classList.remove('hidden');
    return;
  }
  errBox.classList.add('hidden');
  document.getElementById('manualBox').classList.toggle('hidden', !(overrideP || overrideL));

  const modeP = document.getElementById('pembagiPanjang').value;
  const p = overrideP
    ? (() => { const r = hitung(SHEET_P, overrideP.n, overrideP.m); return { ...r, diff: r.final - tP }; })()
    : modeP === 'auto'
      ? cariTerbaik(SHEET_P, tP, [1,2,3,4,5,6,7,8,9,10])
      : cariTerbaik(SHEET_P, tP, [+modeP], +modeP === 6 ? 25 : MAX_N);

  const l = overrideL
    ? (() => { const r = hitung(SHEET_L, overrideL.n, overrideL.m); return { ...r, diff: r.final - tL }; })()
    : cariTerbaik(SHEET_L, tL, [1]);

  document.getElementById('outDimensi').innerHTML = `${fmt(p.final)} &times; ${fmt(l.final)} mm`;
  document.getElementById('outTotal').textContent = `${(p.n * p.m * l.n * l.m).toLocaleString('id-ID')} pcs / sheet`;
  document.getElementById('outKonfig').innerHTML = `${p.n} potong${p.m > 1 ? ` (&divide;${p.m})` : ''} &times; ${l.n} potong${l.m > 1 ? ` (&divide;${l.m})` : ''}`;

  document.getElementById('detailPanjang').innerHTML = `${p.n} potong &middot; Blok ${fmt(p.blok)} mm ${p.m > 1 ? `&middot; Dibagi ${p.m}` : ''}`;
  document.getElementById('finalPanjang').textContent = `${fmt(p.final)} mm`;
  document.getElementById('diffPanjang').textContent = fmtDiff(p.diff);

  document.getElementById('detailLebar').innerHTML = `${l.n} potong ${l.m > 1 ? `&middot; Blok ${fmt(l.blok)} mm &middot; Dibagi ${l.m}` : '&middot; Potong langsung'}`;
  document.getElementById('finalLebar').textContent = `${fmt(l.final)} mm`;
  document.getElementById('diffLebar').textContent = fmtDiff(l.diff);

  renderSVG(p, l);
  renderAlt('altPanjang', 'p', cariTop5(SHEET_P, tP), p);
  renderAlt('altLebar', 'l', cariTop5(SHEET_L, tL), l);
}

window.setOverride = (sisi, n, m) => { if (sisi === 'p') overrideP = { n, m }; else overrideL = { n, m }; update(); };
window.clearOverrides = () => { overrideP = overrideL = null; update(); };
window.applyPreset = (p, l, m) => {
  overrideP = overrideL = null;
  document.getElementById('targetPanjang').value = p;
  document.getElementById('targetLebar').value = l;
  document.getElementById('pembagiPanjang').value = m;
  update();
};
window.resetDefault = () => applyPreset('20,00', '57,00', '6');

['targetPanjang', 'targetLebar'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => {
    el.value = el.value.replace(/[^0-9.,]/g, '');
    if (id === 'targetPanjang') overrideP = null; else overrideL = null;
    update();
  });
  el.addEventListener('blur', () => { const v = parseNum(el.value); if (v > 0) el.value = fmt(v); });
});
document.getElementById('pembagiPanjang').addEventListener('change', () => { overrideP = null; update(); });

update();
