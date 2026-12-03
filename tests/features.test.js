const fs = require('fs');
const assert = require('assert');
const { JSDOM, VirtualConsole } = require('jsdom');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '../src/renderer/index.html'), 'utf8');
/* jsdom не загружает внешние <script src> — вставляем ядро и интерфейс вline */
const _core = fs.readFileSync(path.join(__dirname, '../src/renderer/core.js'), 'utf8');
const _doccss = fs.readFileSync(path.join(__dirname, '../src/renderer/doc-css.js'), 'utf8');
const _ui = fs.readFileSync(path.join(__dirname, '../src/renderer/app.js'), 'utf8');
const htmlInlined = html
  .split('<script src="core.js"></script>').join('<script>' + _core + '</script>')
  .split('<script src="doc-css.js"></script>').join('<script>' + _doccss + '</script>')
  .split('<script src="app.js"></script>').join('<script>' + _ui + '</script>');

const norm = x => String(x).replace(/\s+/g, ' ').trim();
const readBlob = (win, blob) => new Promise((res, rej) => {
  const r = new win.FileReader();
  r.onload = () => res(String(r.result));
  r.onerror = () => rej(r.error);
  r.readAsText(blob);
});

async function boot(storage) {
  const errors = [];
  const dom = new JSDOM(htmlInlined, {
    url: 'http://localhost/kp.html',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(win) {
      win.Element.prototype.scrollIntoView = function () {};
      win.print = () => { win.__printed = (win.__printed || 0) + 1; };
      win.open = (url) => { win.__opened = url; return null; };
      win.URL.createObjectURL = blob => { win.__captured = blob; return 'blob:test'; };
      win.URL.revokeObjectURL = () => {};
      win.HTMLAnchorElement.prototype.click = function () {};
      Object.defineProperty(win.navigator, 'clipboard', { configurable: true, value: { writeText: t => { win.__copied = t; return Promise.resolve(); } } });
      for (const [k, v] of Object.entries(storage || {})) win.localStorage.setItem(k, v);
    },
    virtualConsole: new VirtualConsole().on('jsdomError', e => errors.push('jsdomError: ' + e.message)),
  });
  const win = dom.window, doc = win.document;
  const $ = s => doc.querySelector(s);
  const $$ = s => Array.from(doc.querySelectorAll(s));
  const setVal = (sel, val, evt) => { const el = $(sel); el.value = val; el.dispatchEvent(new win.Event(evt || 'input', { bubbles: true })); return el; };
  const click = sel => $(sel).click();
  const radio = (name, val) => { const r = doc.querySelector(`input[name="${name}"][value="${val}"]`); r.checked = true; r.dispatchEvent(new win.Event('change', { bubbles: true })); };
  const text = sel => norm($(sel).textContent);
  const val = sel => $(sel).value;
  const hidden = sel => $(sel).hidden;
  const dumpStorage = () => Object.fromEntries(Object.keys(win.localStorage).map(k => [k, win.localStorage.getItem(k)]));
  return { win, doc, $, $$, setVal, click, radio, text, val, hidden, errors, storage: dumpStorage, getCaptured: () => win.__captured, getOpened: () => win.__opened };
}

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok', n, '-', name); };
const NB = ' ';
const parseCsvLine = line => {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true;
    else if (ch === ';') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
};

(async () => {
  await t('settings: custom markup / threshold / VAT are applied and survive reload', async () => {
    const a = await boot();
    a.click('#btn-example');
    a.click('#btn-settings');
    assert.ok(!a.hidden('#settings-overlay'));
    assert.strictEqual(a.val('#rule-markup'), '15');
    assert.strictEqual(a.val('#rule-markup-alt'), '20');
    assert.strictEqual(a.val('#rule-threshold'), '150000');
    assert.strictEqual(a.val('#rule-vat'), '22');
    a.setVal('#rule-markup', '10');
    a.setVal('#rule-markup-alt', '25');
    a.setVal('#rule-threshold', '1 000 000');
    a.setVal('#rule-vat', '20');
    a.click('#settings-ok');
    assert.ok(a.hidden('#settings-overlay'));
    assert.ok(a.text('#invoices .badge.markup').includes('наценка +10%'), a.text('#invoices .badge.markup'));
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    const chk = a.text('#checks');
    assert.strictEqual(a.$$('#checks .check-line.bad').length, 0, chk);
    assert.ok(chk.includes('НДС 20%: 82' + NB + '812,50 × 20 / 120 = 13' + NB + '802,08'), chk);
    assert.ok(chk.includes('Промежуточный итог: 75' + NB + '815,00 ₽ < 1 000 000 ₽ → пересчитали по порогу с 25%'), chk);
    assert.ok(a.text('#doc .totals').includes('В том числе НДС (20%)'));
    assert.strictEqual(a.text('#doc [data-total]'), '82' + NB + '812,50');
    assert.strictEqual(a.text('#doc [data-vat]'), '13' + NB + '802,08');

    const b = await boot(a.storage());
    b.click('#btn-settings');
    assert.strictEqual(b.val('#rule-markup'), '10');
    assert.strictEqual(b.val('#rule-vat'), '20');
    b.click('#settings-cancel');
    b.click('#btn-example');
    b.click('#btn-generate');
    assert.ok(b.text('#checks').includes('пересчитали по порогу с 25%'), b.text('#checks'));
    // «По умолчанию» возвращает 15/20/150 000/22
    b.click('#btn-settings');
    b.click('#settings-reset');
    assert.strictEqual(b.val('#rule-markup'), '15');
    assert.strictEqual(b.val('#rule-threshold'), '150000');
    b.click('#settings-cancel');
    assert.ok(b.hidden('#settings-overlay'));
    b.click('#btn-generate');
    assert.ok(b.text('#checks').includes('НДС 20%'), 'отмена не меняет сохранённые правила');
    assert.deepStrictEqual(b.errors, []);
  });

  await t('settings: garbage input falls back to defaults', async () => {
    const a = await boot();
    a.click('#btn-settings');
    a.setVal('#rule-markup', 'abc');
    a.setVal('#rule-markup-alt', '-5');
    a.setVal('#rule-threshold', '');
    a.setVal('#rule-vat', '500');
    a.click('#settings-ok');
    a.click('#btn-example');
    a.click('#btn-generate');
    const chk = a.text('#checks');
    assert.strictEqual(a.$$('#checks .check-line.bad').length, 0, chk);
    assert.ok(chk.includes('Промежуточный итог: 78' + NB + '147,50 ₽ < 150 000 ₽ → пересчитали по порогу с 20%'), chk);
    assert.ok(chk.includes('НДС 22%'), chk);
    assert.deepStrictEqual(a.errors, []);
  });

  await t('condition templates: apply, save, delete', async () => {
    const a = await boot();
    assert.deepStrictEqual(a.$$('#tpl-select option').map(o => o.textContent),
      ['Предоплата 100% · доставка включена', '50/50 · самовывоз', 'По факту · доставка включена']);
    a.setVal('#tpl-select', 't-half', 'change');
    a.click('#tpl-apply');
    assert.ok(a.doc.querySelector('input[name="delivery-included"][value="no"]').checked);
    assert.ok(a.hidden('#f-delivery-cost'));
    assert.strictEqual(a.val('#payment-type'), 'partial');
    assert.strictEqual(a.val('#payment-percent'), '50');
    assert.strictEqual(a.val('#payment-term'), 'в течение 3 рабочих дней с даты выставления счёта');
    assert.strictEqual(a.val('#payment-rest'), 'по факту поставки в течение 5 рабочих дней');

    a.setVal('#extra', 'Срок действия — 5 дней.');
    a.setVal('#tpl-name', 'Тестовый');
    a.click('#tpl-save');
    assert.strictEqual(a.$$('#tpl-select option').length, 4);
    assert.strictEqual(a.$('#tpl-select').selectedOptions[0].textContent, 'Тестовый');
    assert.strictEqual(a.val('#tpl-name'), '');

    // очистить условия и применить сохранённый шаблон
    a.setVal('#payment-type', '', 'change');
    a.setVal('#extra', '');
    a.setVal('#tpl-select', a.$('#tpl-select').selectedOptions[0].value, 'change');
    a.click('#tpl-apply');
    assert.strictEqual(a.val('#payment-type'), 'partial');
    assert.strictEqual(a.val('#extra'), 'Срок действия — 5 дней.');

    a.click('#tpl-delete');
    assert.strictEqual(a.$$('#tpl-select option').length, 3);
    // после перезагрузки шаблон не возвращается
    const b = await boot(a.storage());
    assert.strictEqual(b.$$('#tpl-select option').length, 3);
    assert.deepStrictEqual(a.errors, []);
    assert.deepStrictEqual(b.errors, []);
  });

  await t('profiles "от кого": save, load, delete', async () => {
    const a = await boot();
    assert.deepStrictEqual(a.$$('#profile-select option').map(o => o.textContent), ['Приоритет']);
    a.setVal('#sup-name', 'ООО «Тест»');
    a.setVal('#sup-inn', '7700000001');
    a.setVal('#sign-director', 'Иванов И. И.');
    a.setVal('#profile-name', 'ТестПрофиль');
    a.click('#profile-save');
    assert.strictEqual(a.$$('#profile-select option').length, 2);
    const id = a.$('#profile-select').selectedOptions[0].value;
    assert.strictEqual(a.$('#profile-select').selectedOptions[0].textContent, 'ТестПрофиль');

    a.setVal('#sup-name', 'Другое ООО');
    a.setVal('#sign-director', 'Петров П. П.');
    a.setVal('#profile-select', id, 'change');
    a.click('#profile-apply');
    assert.strictEqual(a.val('#sup-name'), 'ООО «Тест»');
    assert.strictEqual(a.val('#sup-inn'), '7700000001');
    assert.strictEqual(a.val('#sign-director'), 'Иванов И. И.');

    a.setVal('#profile-select', 'p-default', 'change');
    a.click('#profile-apply');
    assert.strictEqual(a.val('#sup-name'), 'ООО "Компания "Приоритет"');
    assert.strictEqual(a.val('#sign-director'), 'Пазюк А. М.');

    // профиль попадает в документ
    a.setVal('#profile-select', id, 'change');
    a.click('#profile-apply');
    a.click('#btn-example');
    a.setVal('#profile-select', id, 'change');
    a.click('#profile-apply');
    a.click('#btn-generate');
    assert.ok(a.text('#doc .parties').includes('ООО «Тест», ИНН 7700000001'));
    assert.ok(a.text('#doc .signs').includes('Руководитель Иванов И. И.'));

    // один профиль удалить нельзя
    const b = await boot(a.storage());
    assert.strictEqual(b.$$('#profile-select option').length, 2);
    b.setVal('#profile-select', id, 'change');
    b.click('#profile-delete');
    assert.strictEqual(b.$$('#profile-select option').length, 1);
    b.click('#profile-delete');
    assert.strictEqual(b.$$('#profile-select option').length, 1);
    assert.deepStrictEqual(a.errors, []);
    assert.deepStrictEqual(b.errors, []);
  });

  await t('PDF text parsing: rows are recognised, checked and added to the invoice', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    assert.ok(!a.hidden('#pdf-overlay'));
    a.setVal('#pdf-text', [
      'Поставщик: ООО «ВентКомплект» ИНН 7810000000',
      'Счет на оплату № 123 от 01.12.2026',
      '1 Воздуховод круглый Ø315 L=1000 12 шт. 980,00 11 760,00',
      '2 Отвод круглый Ø315 90° 6 шт. 620,00 3 720,00',
      '3 Шумоглушитель ГТК 315 1 шт. 7 800,00 7 800,00',
      'Итого 23 280,00',
    ].join('\n'));
    a.click('#pdf-parse');
    assert.ok(!a.hidden('#pdf-result'));
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 3, a.text('#pdf-info'));
    assert.strictEqual(a.val('#pdf-supplier'), 'ООО «ВентКомплект»');
    const vals = a.$$('#pdf-table tbody tr').map(tr => Array.from(tr.querySelectorAll('input')).map(i => i.value));
    assert.deepStrictEqual(vals, [
      ['on', 'Воздуховод круглый Ø315 L=1000', '12', 'шт.', '980,00'],
      ['on', 'Отвод круглый Ø315 90°', '6', 'шт.', '620,00'],
      ['on', 'Шумоглушитель ГТК 315', '1', 'шт.', '7800,00'],
    ]);
    assert.strictEqual(a.$$('#pdf-table .tag-warn').length, 0);
    // снять галочку со второй строки и добавить
    a.$$('#pdf-table tbody tr')[1].querySelector('input[data-f="use"]').checked = false;
    a.click('#pdf-add');
    assert.ok(a.hidden('#pdf-overlay'));
    const inv = a.$('.invoice');
    assert.strictEqual(inv.querySelector('input[data-f="supplier"]').value, 'ООО «ВентКомплект»');
    const rows = Array.from(inv.querySelectorAll('tbody tr')).map(tr => Array.from(tr.querySelectorAll('input')).map(i => i.value));
    assert.deepStrictEqual(rows.map(r => r.slice(0, 4)), [
      ['Воздуховод круглый Ø315 L=1000', '12', 'шт.', '980'],
      ['Шумоглушитель ГТК 315', '1', 'шт.', '7800'],
    ]);
    assert.ok(norm(inv.textContent).includes('Позиций: 2 · Сумма по счёту: 19' + NB + '560,00 ₽'), norm(inv.textContent));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('PDF loader: markup slider sets per-invoice markup', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    assert.ok(!a.hidden('#pdf-overlay'));
    // ползунок по умолчанию = глобальной наценке
    assert.strictEqual(a.val('#pdf-markup'), '15');
    assert.ok(a.text('#pdf-markup-val').includes('15%'));
    // поставить 33,5 и проверить отображение
    a.setVal('#pdf-markup', '33.5', 'input');
    assert.ok(a.text('#pdf-markup-val').includes('33,5%'));
    a.setVal('#pdf-text', ['Поставщик: ООО «ВентКомплект» ИНН 7810000000', '1 Воздуховод круглый Ø315 10 шт. 1000,00 10 000,00'].join('\n'));
    a.click('#pdf-parse');
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 1);
    a.click('#pdf-add');
    assert.ok(a.hidden('#pdf-overlay'));
    // наценка сохранилась в счёте и отобразилась в бейдже и шапке
    const inv = a.$('.invoice');
    assert.strictEqual(inv.querySelector('input[data-f="markup"]').value, '33.5');
    assert.ok(a.text('#invoices .badge.markup').includes('наценка +33,5%'), a.text('#invoices .badge.markup'));
    assert.ok(inv.textContent.includes('33,5%'));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('PDF text parsing: mismatched sum is flagged; empty text is reported', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    a.click('#pdf-parse');
    assert.ok(!a.hidden('#pdf-result'));
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 0);
    assert.ok(a.text('#pdf-warn').includes('не найдены'));
    a.setVal('#pdf-text', 'Клапан обратный КО 500x300 2 шт. 3 200,00 6 000,00');
    a.click('#pdf-parse');
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 1);
    assert.strictEqual(a.$$('#pdf-table .tag-warn').length, 1);
    assert.ok(a.text('#pdf-info').includes('с несовпадением суммы: 1'));
    a.click('#pdf-cancel');
    assert.ok(a.hidden('#pdf-overlay'));
    assert.strictEqual(a.$$('.invoice tbody tr').length, 1, 'отмена не добавляет строки');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('ocr: photo is recognised, text lands in the field and parses into rows', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    assert.ok(!a.hidden('#pdf-overlay'));
    // симуляция main-процесса: pickImage → файл, ocrImage → текст счёта
    a.win.kp = {
      pickImage: async () => ({ canceled: false, filePath: '/tmp/scan.jpg' }),
      ocrImage: async () => ({ canceled: false, text: 'Поставщик: ООО «ВентКомплект» ИНН 7810000000\n1 Воздуховод круглый Ø315 12 шт. 980,00 11 760,00\n2 Отвод круглый Ø315 90° 6 шт. 620,00 3 720,00', confidence: 91 }),
    };
    a.click('#pdf-ocr');
    await new Promise(r => setTimeout(r, 30));
    assert.ok(a.val('#pdf-text').includes('Воздуховод круглый'), 'OCR text lands in #pdf-text: ' + a.val('#pdf-text'));
    assert.ok(a.text('#pdf-info').includes('Изображение'), 'info shows source file');
    // разбор выполнен автоматически
    assert.ok(!a.hidden('#pdf-result'), 'parse ran after OCR');
    assert.strictEqual(a.$$('#pdf-table tbody tr').length, 2);
    assert.strictEqual(a.val('#pdf-supplier'), 'ООО «ВентКомплект»');
    a.click('#pdf-add');
    assert.ok(a.hidden('#pdf-overlay'));
    assert.ok(a.$$('#invoices input[data-f="name"]').some(el => el.value.includes('Воздуховод')), 'rows added to invoice');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('ocr: canceled image dialog changes nothing', async () => {
    const a = await boot();
    a.click('.invoice [data-act="inv-pdf"]');
    a.win.kp = { pickImage: async () => ({ canceled: true }) };
    a.click('#pdf-ocr');
    await new Promise(r => setTimeout(r, 20));
    assert.strictEqual(a.val('#pdf-text'), '', 'no text on cancel');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('registry: generated KP is recorded, searchable, reopenable and deletable', async () => {
    const a = await boot();
    assert.strictEqual(a.text('#btn-registry'), 'Реестр КП (0)');
    a.click('#btn-example');
    a.click('#btn-generate');
    assert.strictEqual(a.text('#btn-registry'), 'Реестр КП (1)');
    const reg = JSON.parse(a.storage()['kp-assistant.registry.v1']);
    assert.strictEqual(reg.length, 1);
    assert.strictEqual(reg[0].number, '1000');
    assert.strictEqual(reg[0].count, 12);
    assert.strictEqual(reg[0].pct, 20);
    assert.strictEqual(reg[0].totalCents, 8048000);
    assert.strictEqual(reg[0].vatCents, 1451279);
    assert.ok(reg[0].buyer.includes('Ромашка'));
    assert.ok(reg[0].suppliers.includes('ВентКомплект'));
    assert.ok(reg[0].snapshot);

    // второе КП
    a.click('#btn-example');
    assert.strictEqual(a.val('#number'), '1001');
    a.setVal('#buyer', 'ООО «Василёк»');
    a.click('#btn-generate');
    assert.strictEqual(a.text('#btn-registry'), 'Реестр КП (2)');

    a.click('#btn-registry');
    assert.ok(!a.hidden('#registry-overlay'));
    assert.deepStrictEqual(a.$$('#registry-body tr').map(tr => norm(tr.children[0].textContent)), ['1000', '1001']);
    assert.strictEqual(a.val('#sheet-url'), 'https://docs.google.com/spreadsheets/d/1C9-9oIB-64Hu3PTFzKivmqMKjP8ok-TRYn2jFds8qK4/edit');
    a.setVal('#registry-search', 'васил');
    assert.deepStrictEqual(a.$$('#registry-body tr').map(tr => norm(tr.children[0].textContent)), ['1001']);
    a.setVal('#registry-search', '1000');
    assert.strictEqual(norm(a.$('#registry-body tr').children[5].textContent), '80' + NB + '480,00');
    a.setVal('#registry-search', 'zzz');
    assert.ok(a.text('#registry-body').includes('Пока нет'));

    // «Строка» — копирование для Google Sheets
    a.setVal('#registry-search', '');
    a.$$('#registry-body [data-act="reg-copy"]')[0].click();
    await new Promise(r => setTimeout(r, 0));   // navigator.clipboard отрабатывает асинхронно
    assert.ok(a.text('#toast').includes('Google Sheets'));
    const row = a.win.__copied.split('\t');
    assert.strictEqual(row.length, 11);
    assert.strictEqual(row[0], '1000');
    assert.strictEqual(row[1], a.$('#date').value.split('-').reverse().join('.'));
    assert.strictEqual(row[2], 'ООО «Ромашка», ИНН 7700000000, КПП 770001001, г. Москва, ул. Ленина, д. 1');
    assert.deepStrictEqual(row.slice(3, 7), ['12', '20', '80480,00', '14512,79']);
    assert.strictEqual(row[7], 'ООО "Компания "Приоритет", ООО «ВентКомплект», ООО «ТеплоИзол»');
    assert.strictEqual(row[9], '10 рабочих дней с момента оплаты');

    // «Открыть» возвращает КП в форму
    a.click('#registry-close');
    a.click('#btn-new');
    assert.strictEqual(a.val('#number'), '1002');
    assert.ok(a.hidden('#preview'));
    a.click('#btn-registry');
    a.$$('#registry-body [data-act="reg-open"]')[0].click();
    assert.ok(a.hidden('#registry-overlay'));
    assert.strictEqual(a.val('#number'), '1000');
    assert.ok(!a.hidden('#preview'));
    assert.strictEqual(a.$$('#doc .items tbody tr').length, 12);
    assert.ok(a.text('#doc .parties').includes('Ромашка'));
    assert.strictEqual(a.text('#btn-registry'), 'Реестр КП (2)', 'повторная генерация не создаёт дубль');

    // удаление в два клика
    a.click('#btn-registry');
    const del = a.$$('#registry-body [data-act="reg-del"]')[0];
    del.click();
    assert.strictEqual(del.textContent, 'Точно удалить?');
    assert.strictEqual(a.$$('#registry-body tr').length, 2);
    del.click();
    assert.strictEqual(a.$$('#registry-body tr').length, 1);
    assert.strictEqual(a.text('#btn-registry'), 'Реестр КП (1)');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('registry: Google Sheets link can be changed and is remembered', async () => {
    const a = await boot();
    a.click('#btn-registry');
    a.click('#registry-sheet');
    assert.strictEqual(a.getOpened(), 'https://docs.google.com/spreadsheets/d/1C9-9oIB-64Hu3PTFzKivmqMKjP8ok-TRYn2jFds8qK4/edit');
    a.setVal('#sheet-url', 'https://docs.google.com/spreadsheets/d/ABC/edit', 'change');
    a.click('#registry-sheet');
    assert.strictEqual(a.getOpened(), 'https://docs.google.com/spreadsheets/d/ABC/edit');
    const b = await boot(a.storage());
    b.click('#btn-registry');
    assert.strictEqual(b.val('#sheet-url'), 'https://docs.google.com/spreadsheets/d/ABC/edit');
    b.setVal('#sheet-url', '', 'change');
    assert.strictEqual(b.val('#sheet-url'), 'https://docs.google.com/spreadsheets/d/1C9-9oIB-64Hu3PTFzKivmqMKjP8ok-TRYn2jFds8qK4/edit');
    assert.deepStrictEqual(a.errors, []);
    assert.deepStrictEqual(b.errors, []);
  });

  await t('CSV: positions and registry export', async () => {
    const a = await boot();
    a.click('#btn-example');
    a.click('#btn-generate');
    a.click('#btn-csv');
    const blob = a.getCaptured();
    assert.strictEqual(blob.type, 'text/csv;charset=utf-8');
    const head = new Uint8Array(await new Promise((res, rej) => {
      const r = new a.win.FileReader();
      r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsArrayBuffer(blob.slice(0, 3));
    }));
    assert.deepStrictEqual(Array.from(head), [0xEF, 0xBB, 0xBF], 'BOM для Excel');
    const csv = await readBlob(a.win, blob);
    const lines = csv.replace(/^\uFEFF/, '').split('\r\n');
    assert.strictEqual(lines.length, 13);
    assert.deepStrictEqual(parseCsvLine(lines[0]), ['№', 'Наименование', 'Кол-во', 'Ед.', 'Цена с НДС', 'Сумма с НДС', 'Поставщик', 'Категория']);
    assert.strictEqual(lines[1], '1;Воздуховод круглый Ø315 L=1000;12;шт.;1176,00;14112,00;ООО «ВентКомплект»;Воздуховоды круглые');
    assert.strictEqual(lines[2], '2;Воздуховод прямоугольный 500x300;10;м²;1450,00;14500,00;"ООО ""Компания ""Приоритет""";Воздуховоды прямоугольные');
    assert.ok(lines[12].startsWith('12;Изоляция рулонная K-FLEX AIR 10 мм;15;м²;768,00;'));

    a.click('#btn-registry');
    a.click('#registry-csv');
    const reg = (await readBlob(a.win, a.getCaptured())).replace(/^\uFEFF/, '').split('\r\n');
    assert.strictEqual(reg.length, 2);
    assert.strictEqual(reg[0], '№ КП;Дата;Покупатель;Позиций;Наценка, %;Итого с НДС, ₽;В т.ч. НДС, ₽;Поставщики;Доставка;Срок поставки;Оплата');
    const cells = parseCsvLine(reg[1]);
    assert.strictEqual(cells.length, 11);
    assert.strictEqual(cells[0], '1000');
    assert.strictEqual(cells[2], 'ООО «Ромашка», ИНН 7700000000, КПП 770001001, г. Москва, ул. Ленина, д. 1');
    assert.strictEqual(cells[3], '12');
    assert.strictEqual(cells[4], '20');
    assert.strictEqual(cells[5], '80480,00');
    assert.strictEqual(cells[6], '14512,79');
    assert.strictEqual(cells[8], 'включена, стоимость — 5 000,00 руб., до объекта: г. Москва, ул. Ленина, д. 1');
    assert.strictEqual(cells[10], 'Частичная оплата: предоплата 50% в течение 3 рабочих дней с даты выставления счёта; остаток по факту поставки в течение 5 рабочих дней.');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('CSV: stale document is recalculated before export', async () => {
    const a = await boot();
    a.click('#btn-example');
    a.click('#btn-generate');
    a.setVal('#buyer', 'ООО «Новый покупатель»');
    assert.ok(!a.hidden('#stale'));
    a.click('#btn-csv');
    const csv = (await readBlob(a.win, a.getCaptured())).replace(/^\uFEFF/, '');
    assert.strictEqual(csv.split('\r\n').length, 13);
    assert.ok(a.hidden('#stale'));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('overlays: Escape and click on the backdrop close them', async () => {
    const a = await boot();
    const esc = () => a.doc.dispatchEvent(new a.win.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    const backdrop = id => a.$(id).dispatchEvent(new a.win.MouseEvent('click', { bubbles: true }));
    for (const [open, id] of [['#btn-settings', '#settings-overlay'], ['#btn-registry', '#registry-overlay']]) {
      a.click(open); assert.ok(!a.hidden(id));
      esc(); assert.ok(a.hidden(id), 'Escape: ' + id);
      a.click(open); assert.ok(!a.hidden(id));
      backdrop(id); assert.ok(a.hidden(id), 'backdrop: ' + id);
    }
    a.click('.invoice [data-act="inv-pdf"]');
    assert.ok(!a.hidden('#pdf-overlay'));
    esc(); assert.ok(a.hidden('#pdf-overlay'));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('live summary: shows count, total and VAT while editing (no generate needed)', async () => {
    const a = await boot();
    a.click('#btn-example');
    // пример добавляет счёт с позициями — живой блок должен появиться
    assert.ok(!a.hidden('#sec-live'), 'sec-live visible after example');
    assert.ok(/^\d+$/.test(a.text('#live-count')), a.text('#live-count'));
    assert.ok(/₽|\d/.test(a.text('#live-total')), a.text('#live-total'));
    assert.ok(/₽|\d/.test(a.text('#live-vat')), a.text('#live-vat'));
    // удалить все строки → блок сворачивается (кнопка «Очистить счета»)
    a.click('#btn-clear');
    assert.ok(a.hidden('#sec-live'), 'sec-live hidden when no rows');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('excel: load positions from an .xlsx file into an invoice', async () => {
    const a = await boot();
    a.click('#btn-example');
    // добавим пустой счёт, чтобы загрузить в него
    const before = a.$$('#invoices [data-act="inv-excel"]');
    assert.ok(before.length >= 1, 'inv-excel button present');
    // симуляция main-процесса: pickFile('excel') → xlsx rows (массив строк)
    const xlsxRows = [
      ['№', 'Наименование', 'Кол-во', 'Ед.', 'Цена', 'Сумма'],
      ['1', 'Воздуховод круглый Ø315 L=1000', '12', 'шт.', '980', '11760'],
      ['2', 'Отвод круглый Ø315 90°', '6', 'шт.', '620', '3720'],
    ];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/tmp/kp.xlsx', kind: 'xlsx', rows: xlsxRows }) };
    a.click('.invoice [data-act="inv-excel"]');
    // подождать асинхронного ввода
    await new Promise(r => setTimeout(r, 30));
    const names = a.$$('#invoices input[data-f="name"]').map(el => el.value);
    assert.ok(names.some(x => x.includes('Воздуховод круглый')), 'loaded name 1: ' + JSON.stringify(names));
    assert.ok(names.some(x => x.includes('Отвод круглый')), 'loaded name 2: ' + JSON.stringify(names));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('excel: canceled file dialog adds nothing', async () => {
    const a = await boot();
    a.click('#btn-example');
    const countBefore = a.$$('#invoices input[data-f="name"]').filter(el => el.value).length;
    a.win.kp = { pickFile: async () => ({ canceled: true }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 20));
    const countAfter = a.$$('#invoices input[data-f="name"]').filter(el => el.value).length;
    assert.strictEqual(countAfter, countBefore, 'no rows added on cancel');
    assert.deepStrictEqual(a.errors, []);
  });


  await t('merge: identical positions inside one invoice are summed (not skipped)', async () => {
    const a = await boot();
    a.click('#btn-clear');
    a.click('.invoice [data-act="inv-pdf"]');
    // одна позиция: кол-во 5, цена 1000
    a.setVal('#pdf-text', ['Поставщик: ООО «ВентКомплект» ИНН 7810000000', '1 Воздуховод круглый Ø315 5 шт. 1000,00 5 000,00'].join('\n'));
    a.click('#pdf-parse');
    a.click('#pdf-add');
    assert.strictEqual(a.$$('#invoices input[data-f="name"]').filter(el => el.value).length, 1);
    // добавим такую же позицию (то же наименование и цена), но кол-во 3 — должно сложиться в 8
    const name0 = a.$('input[data-f="name"]').value;
    const xlsxRows = [['№', 'Наименование', 'Кол-во', 'Ед.', 'Цена', 'Сумма'],
      ['1', name0, '3', 'шт.', '1000,00', '3000,00']];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/t.xlsx', kind: 'xlsx', rows: xlsxRows }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 30));
    // одна строка, но кол-во стало 5 + 3 = 8
    assert.strictEqual(a.$$('#invoices input[data-f="name"]').filter(el => el.value).length, 1, 'one row after merge');
    const qtyEl = a.$('input[data-f="qty"]');
    assert.strictEqual(qtyEl.value, '8', 'qty summed: ' + qtyEl.value);
    assert.deepStrictEqual(a.errors, []);
  });

  await t('cross-invoice: same position+qty in another invoice warns and takes from one', async () => {
    const a = await boot();
    // заполним обязательные поля через «Пример», затем очистим счёта
    a.click('#btn-example');
    a.click('#btn-clear');
    // два счёта с одинаковой позицией: наименование, кол-во 5, цена 1000
    a.click('.invoice [data-act="inv-pdf"]');
    a.setVal('#pdf-text', ['Поставщик: ООО «ВентКомплект» ИНН 7810000000', '1 Воздуховод круглый Ø315 5 шт. 1000,00 5 000,00'].join('\n'));
    a.click('#pdf-parse');
    a.click('#pdf-add');
    // второй счёт
    a.click('[data-act="inv-add"]');
    const secondPdf = a.$$('.invoice')[1].querySelector('[data-act="inv-pdf"]');
    secondPdf.click();
    a.setVal('#pdf-text', ['Поставщик: ООО «ТеплоИзол» ИНН 7810000001', '1 Воздуховод круглый Ø315 5 шт. 1000,00 5 000,00'].join('\n'));
    a.click('#pdf-parse');
    a.click('#pdf-add');
    a.click('#btn-generate');
    const chk = a.text('#checks');
    assert.ok(chk.includes('Повторы позиций в разных счетах'), 'warning shown: ' + chk);
    assert.ok(chk.includes('Воздуховод круглый Ø315'), 'warning names the position');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('sum check: qty×price mismatch vs invoice sum shows a warning in the row', async () => {
    const a = await boot();
    a.click('#btn-clear');
    a.click('.invoice [data-act="inv-pdf"]');
    // строка с расхождением: кол-во 10 × цена 1000 = 10 000, но в счёте сумма 9 000,00
    a.setVal('#pdf-text', ['Поставщик: ООО «ВентКомплект» ИНН 7810000000', '1 Воздуховод круглый Ø315 10 шт. 1000,00 9 000,00'].join('\n'));
    a.click('#pdf-parse');
    // в PDF-таблице уже стоит ⚠
    assert.ok(a.$$('#pdf-table .tag-warn').length >= 1, 'warning in PDF table');
    a.click('#pdf-add');
    assert.ok(a.hidden('#pdf-overlay'));
    // ⚠ сохраняется в строке счёта после добавления (sum прокинута в row)
    assert.ok(a.$$('#invoices .tag-warn').length >= 1, 'warning kept in invoice row');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('parsePasted: разные разделители (; , |) при загрузке Excel', async () => {
    const a = await boot();
    a.click('#btn-clear');
    // симуляция загрузки Excel с разделителем ';' и шапкой
    let rows = [['Наименование', 'Кол-во', 'Ед.', 'Цена'], ['Воздуховод круглый Ø315', '12', 'шт.', '980']];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/tmp/a.csv', kind: 'csv', text: rows.map(r => r.join(';')).join('\n') }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 30));
    assert.ok(a.$$('#invoices input[data-f="name"]').some(el => el.value.includes('Воздуховод круглый')), 'parsed with ;');

    // разделитель ','
    rows = [['Наименование', 'Кол-во', 'Ед.', 'Цена'], ['Отвод круглый Ø315 90°', '6', 'шт.', '620']];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/tmp/b.csv', kind: 'csv', text: rows.map(r => r.join(',')).join('\n') }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 30));
    assert.ok(a.$$('#invoices input[data-f="name"]').some(el => el.value.includes('Отвод круглый')), 'parsed with ,');

    // разделитель '|'
    rows = [['Наименование', 'Кол-во', 'Ед.', 'Цена'], ['Тройник круглый Ø315', '2', 'шт.', '890']];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/tmp/c.csv', kind: 'csv', text: rows.map(r => r.join('|')).join('\n') }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 30));
    assert.ok(a.$$('#invoices input[data-f="name"]').some(el => el.value.includes('Тройник круглый')), 'parsed with |');
    assert.deepStrictEqual(a.errors, []);
  });

  await t('parsePasted: платёжное поручение — заголовок не на первой строке, строка ИТОГ', async () => {
    const a = await boot();
    a.click('#btn-clear');
    // сверху реквизиты банка, затем заголовок таблицы, затем позиции, затем ИТОГ
    const rows = [
      ['ФИЛИАЛ ПАО "БАНК УРАЛСИБ" В Г.САНКТ-ПЕТЕРБУРГ', 'г. Санкт-Петербург', '', '', '', '', '', '', ''],
      ['БИК', '044030706', 'Сч. №', '30101810800000000706', '', '', '', '', ''],
      ['№', 'Код', 'Товары (работы, услуги)', 'Количество', 'Ед.', 'Цена', 'Ставка НДС', 'Сумма НДС', 'Сумма'],
      ['1', '00-00019154', 'Рулонная изоляция Rockwool Wired mat 105 ALU1', '6', 'упак', '3 825,80', '22%', '5 050,06', '22 954,81'],
      ['2', '00-00019155', 'Отвод круглый Ø315 90°', '2', 'шт', '620,00', '22%', '272,80', '1 512,80'],
      ['', '', 'ИТОГ', '', '', '', '', '', '24 467,61'],
    ];
    a.win.kp = { pickFile: async () => ({ canceled: false, filePath: '/tmp/pay.xlsx', kind: 'xlsx', rows }) };
    a.click('.invoice [data-act="inv-excel"]');
    await new Promise(r => setTimeout(r, 30));
    const names = a.$$('#invoices input[data-f="name"]').map(el => el.value);
    assert.ok(names.some(v => v.includes('Рулонная изоляция')), 'позиция 1 распознана');
    assert.ok(names.some(v => v.includes('Отвод круглый')), 'позиция 2 распознана');
    assert.ok(!names.some(v => /^ИТОГ/.test(v.trim())), 'строка ИТОГ не добавлена');
    assert.deepStrictEqual(a.errors, []);
  });

  console.log('\nALL FEATURE TESTS PASSED (' + n + ')');
})().catch(e => { console.error(e); process.exit(1); });
