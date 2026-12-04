/* =====================================================================
   util.js — чистые хелперы UI-модуля (без DOM, без IPC).
   Разделено из монолитного app.js (3.9): CSV, деньги, парсинг вставки,
   слияние строк, форматирование. УМД-модуль — работает и в Node, и в браузере.
   ===================================================================== */
'use strict';

(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.KPUtil = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  // parseNum — из ядра (core.js), если доступно; иначе локальный аналог.
  function parseNum(v) {
    if (typeof module !== 'undefined' && module.exports) {
      try { return require('../renderer/core.js').parseNum(v); } catch (e) { /* ниже */ }
    }
    if (typeof self !== 'undefined' && self.KPCore && typeof self.KPCore.parseNum === 'function') {
      return self.KPCore.parseNum(v);
    }
    const s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
    if (!s) return NaN;
    let neg = false;
    let t = s.replace(/^-/, () => { neg = true; return ''; });
    t = t.replace(/₽/g, '').replace(/\s/g, '');
    if (!t) return NaN;
    let n;
    if (t.indexOf(',') >= 0 && t.indexOf('.') < 0) n = parseFloat(t.replace(/,/g, '.'));
    else if (t.indexOf('.') >= 0) n = parseFloat(t.replace(/,/g, '.'));
    else n = parseFloat(t);
    if (!Number.isFinite(n)) return NaN;
    return neg ? -n : n;
  }

  function isNumLike(v) {
    const s = String(v == null ? '' : v).trim();
    if (!s) return false;
    return /^[\d\s.,]+(?:\s₽)?$/.test(s) && !Number.isNaN(parseNum(s));
  }

  function uid() {
    let seq = uid._seq || 0;
    seq += 1;
    uid._seq = seq;
    return 'i' + Date.now().toString(36) + seq.toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function todayISO() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function isoToRu(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? m[3] + '.' + m[2] + '.' + m[1] : (iso || '');
  }

  function oneLine(s) { return String(s == null ? '' : s).replace(/[\t\r\n]+/g, ' ').replace(/\s+/g, ' ').trim(); }

  function plainMoney(cents) { return (Math.round(cents) / 100).toFixed(2).replace('.', ','); }

  function csvCell(v) {
    const s = String(v == null ? '' : v);
    return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function toCsv(rows) { return '\uFEFF' + rows.map(r => r.map(csvCell).join(';')).join('\r\n'); }

  function isBlankRow(r) { return !(r.name || '').trim() && !(r.qty || '').trim() && !(r.unit || '').trim() && !(r.price || '').trim(); }

  function mergeRows(existing, incoming) {
    const rows = existing.slice();
    let merged = 0;
    for (const r of incoming) {
      const key = (r.name || '').trim().toLowerCase() + '|' + parseNum(r.price);
      const found = rows.find(x => (x.name || '').trim().toLowerCase() + '|' + parseNum(x.price) === key);
      if (found) {
        if (!found.priceKind && r.priceKind) found.priceKind = r.priceKind;
        found.qty = String(parseNum(found.qty) + parseNum(r.qty));
        if (found.sum !== '' && r.sum !== '') found.sum = String(parseNum(found.sum) + parseNum(r.sum));
        merged += 1;
      } else {
        rows.push(r);
      }
    }
    return { rows, merged };
  }

  /* парсинг вставленного текста/таблицы из Excel/PDF в строки позиций */
  function parsePasted(text) {
    const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n').filter(l => l.trim() !== '');
    const split = line => {
      if (line.indexOf('\t') >= 0) return line.split('\t');
      if (line.indexOf(';') >= 0) return line.split(';');
      if (line.indexOf(',') >= 0) return line.split(',');
      if (line.indexOf('|') >= 0) return line.split('|');
      if (line.indexOf('.') >= 0 && /[.,]\s/.test(line)) return line.split(/\s[.,]\s/);
      return line.split(/\s{2,}|;/);
    };
    let table = lines.map(split);
    const out = [];
    let skipped = 0;
    if (!table.length) return { rows: out, skipped };

    let headIdx = -1;
    for (let i = 0; i < table.length; i++) {
      const h = table[i].map(c => c.toLowerCase().trim());
      if (h.some(c => /наименован|товар|позици/.test(c)) &&
          (h.some(c => /кол-?во|количеств/.test(c)) || h.some(c => /цена|стоимост/.test(c)))) {
        headIdx = i;
        break;
      }
    }
    if (headIdx >= 0 && table[headIdx].length >= 2 && /^(№|n|#)$/i.test(table[headIdx][0].trim())) {
      table = table.map(cols => cols.slice(1));
    }

    let head, hasHeader = false;
    let idx = { name: 0, qty: 1, unit: 2, price: 3 };
    if (headIdx >= 0) {
      head = table[headIdx].map(c => c.toLowerCase().trim());
      hasHeader = true;
      table = table.slice(headIdx + 1);
    } else {
      head = table[0].map(c => c.toLowerCase().trim());
      hasHeader = head.some(c => /наименован|товар|позици|кол-?во|количеств|цена|ед\.?\s*изм|единиц/.test(c));
    }
    if (hasHeader) {
      idx = { name: -1, qty: -1, unit: -1, price: -1 };
      head.forEach((c, i) => {
        if (idx.name < 0 && /наименован|товар|позици|описан/.test(c)) idx.name = i;
        else if (idx.qty < 0 && /кол-?во|количеств|^кол\.?$/.test(c)) idx.qty = i;
        else if (idx.unit < 0 && /ед\.?\s*изм|единиц|^ед\.?$/.test(c)) idx.unit = i;
        else if (idx.price < 0 && /цена|за\s*ед|стоимост/.test(c)) idx.price = i;
      });
      if (idx.name < 0) idx.name = 0;
      table = table.slice(0);
    }

    for (const cols of table) {
      let cells = cols.map(c => c.trim());
      if (!hasHeader && cells.length >= 5 && /^\d{1,4}$/.test(cells[0])) cells = cells.slice(1);
      if (cells.length < 2) { skipped += 1; continue; }
      if (/^(итог|всего|итоговая|итоговая сумма|в сумме|суммарно|общая|подпись)/i.test(cells.join(' '))) { skipped += 1; continue; }
      let name = cells[idx.name] || '';
      let qty = '', unit = '', price = '';
      if (hasHeader && idx.qty >= 0 && idx.price >= 0) {
        qty = cells[idx.qty] || '';
        unit = idx.unit >= 0 ? (cells[idx.unit] || '') : '';
        price = cells[idx.price] || '';
      } else {
        const rest = cells.slice(1);
        const numIdx = [];
        rest.forEach((c, i) => { if (isNumLike(c)) numIdx.push(i); });
        if (!numIdx.length) { skipped += 1; continue; }
        qty = rest[numIdx[0]];
        price = rest[numIdx[numIdx.length - 1]];
        const unitCand = rest.slice(numIdx[0] + 1, numIdx[numIdx.length - 1]).find(c => c && !isNumLike(c));
        if (unitCand) unit = unitCand;
      }
      if (!name || !isNumLike(price)) { skipped += 1; continue; }
      if (!isNumLike(qty)) qty = '1';
      out.push({ name, qty: String(parseNum(qty)), unit, price: String(parseNum(price)), category: '' });
    }
    return { rows: out, skipped };
  }

  return {
    uid, esc, todayISO, isoToRu, oneLine, plainMoney,
    csvCell, toCsv, isBlankRow, mergeRows, parsePasted,
    parseNum, isNumLike,
  };
});
