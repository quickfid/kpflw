const fs = require('fs');
const assert = require('assert');
const { JSDOM } = require('jsdom');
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
      win.URL.createObjectURL = blob => { win.__captured = blob; return 'blob:test'; };
      win.URL.revokeObjectURL = () => {};
      win.HTMLAnchorElement.prototype.click = function () {};
      for (const [k, v] of Object.entries(storage || {})) win.localStorage.setItem(k, v);
    },
    virtualConsole: new (require('jsdom').VirtualConsole)().on('jsdomError', e => errors.push('jsdomError: ' + e.message)),
  });
  const win = dom.window, doc = win.document;
  const $ = s => doc.querySelector(s);
  const $$ = s => Array.from(doc.querySelectorAll(s));
  const setVal = (sel, val, evt) => { const el = $(sel); el.value = val; el.dispatchEvent(new win.Event(evt || 'input', { bubbles: true })); return el; };
  const click = sel => $(sel).click();
  const radio = (name, val) => { const r = doc.querySelector(`input[name="${name}"][value="${val}"]`); r.checked = true; r.dispatchEvent(new win.Event('change', { bubbles: true })); };
  const check = (sel, checked) => { const el = $(sel); el.checked = !!checked; el.dispatchEvent(new win.Event('change', { bubbles: true })); return el; };
  const text = sel => norm($(sel).textContent);
  const val = sel => $(sel).value;
  const hidden = sel => $(sel).hidden;
  const dumpStorage = () => Object.fromEntries(Object.keys(win.localStorage).map(k => [k, win.localStorage.getItem(k)]));
  return { win, doc, $, $$, setVal, click, radio, check, text, val, hidden, errors, storage: dumpStorage, getCaptured: () => win.__captured };
}

/* заполнить demo-данные тем же способом, как пользователь:
   реквизиты через поля + таблица через вставку (parsePasted) */
function fillDemo(a) {
  const last = parseInt((a.storage()['kp-assistant.lastNumber.v1'] || '0'), 10);
  a.setVal('#number', String((Number.isFinite(last) ? last : 0) + 1));
  a.setVal('#buyer', 'ООО «Ромашка», ИНН 7700000000, КПП 770001001, г. Москва, ул. Ленина, д. 1');
  a.setVal('#delivery-cost', '5 000,00');
  a.setVal('#delivery-where', 'г. Москва, ул. Ленина, д. 1');
  a.setVal('#delivery-term', '10 рабочих дней с момента оплаты');
  a.radio('delivery-included', 'yes');
  a.setVal('#payment-percent', '50');
  a.setVal('#payment-term', 'в течение 3 рабочих дней с даты выставления счёта');
  a.setVal('#payment-rest', 'по факту поставки в течение 5 рабочих дней');
  a.setVal('#payment-type', 'partial', 'change');
  const invoices = [
    { sup: 'ООО "Компания "Приоритет"', rows: [
      'Воздуховод прямоугольный 500x300\t10\tм²\t1 450,00',
      'Клапан обратный КО 500x300\t2\tшт.\t3 200,00',
      'Решётка вентиляционная 300x150\t8\tшт.\t450,00',
    ] },
    { sup: 'ООО «ВентКомплект»', rows: [
      'Воздуховод круглый Ø315 L=1000\t12\tшт.\t980,00',
      'Отвод круглый Ø315 90°\t6\tшт.\t620,00',
      'Переход круглый Ø315/Ø250\t4\tшт.\t540,00',
      'Тройник круглый Ø315\t2\tшт.\t890,00',
    ] },
    { sup: 'ООО «ТеплоИзол»', rows: [
      'Изоляция трубная K-FLEX ST 28x13\t20\tм\t85,00',
      'Изоляция рулонная K-FLEX AIR 10 мм\t15\tм²\t640,00',
      'Шумоглушитель ГТК 315\t1\tшт.\t7 800,00',
      'Дроссель-клапан Ø315\t3\tшт.\t1 150,00',
      'Диффузор круглый Ø200\t6\tшт.\t780,00',
    ] },
  ];
  invoices.forEach((inv, i) => {
    if (i > 0) a.click('#invoices [data-act="inv-add"]');
    const invEl = a.$$('.invoice')[i];
    const sup = invEl.querySelector('[data-f="supplier"]');
    sup.value = inv.sup;
    sup.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    const nameInput = invEl.querySelector('[data-f="name"]');
    const ev = new a.win.Event('paste', { bubbles: true, cancelable: true });
    ev.clipboardData = { getData: (t) => inv.rows.join('\n') };
    nameInput.dispatchEvent(ev);
  });
}


let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok', n, '-', name); };

(async () => {
  await t('empty form: no calculation, errors listed', async () => {
    const a = await boot();
    assert.strictEqual(a.val('#number'), '1');
    assert.ok(a.hidden('#preview'));
    assert.ok(a.hidden('#doc-wrap'));
    a.click('#btn-generate');
    assert.ok(!a.hidden('#errors'));
    const err = a.text('#errors');
    // Покупатель, условия поставки/оплаты/доставки — опциональны; обязательна хотя бы одна позиция
    assert.ok(err.includes('позицию'), 'no "позицию" in: ' + err);
    assert.ok(!err.includes('Покупатель'), 'Покупатель должен быть опциональным');
    assert.ok(!err.includes('доставка'), 'Доставка должна быть опциональной');
    assert.ok(!err.includes('Срок поставки'), 'Срок поставки должен быть опциональным');
    assert.ok(!err.includes('оплаты'), 'Оплата должна быть опциональной');
    assert.ok(a.hidden('#preview'));
    assert.ok(a.hidden('#doc-wrap'));
    assert.ok(a.$('#sec-invoices').classList.contains('section-invalid'));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('minimal document: number + date + one position, no buyer/conditions', async () => {
    const a = await boot();          // старт с пустыми условиями
    a.setVal('#number', '1000');
    // очистим реквизиты поставщика — блок сторон должен пропасть
    a.win.eval("['sup-name','sup-inn','sup-kpp','sup-address','sup-phone','sup-bank','sup-bik','sup-ks','sup-rs'].forEach(function(id){var e=document.getElementById(id); if(e){e.value=''; e.dispatchEvent(new Event('input',{bubbles:true}));}});");
    // заполним одну позицию без поставщика и условий
    a.win.eval("(function(){var r=document.querySelector('.invoice [data-row]');var f=r.querySelector('[data-f=\\'name\\']');f.value='Труба';f.dispatchEvent(new Event('input',{bubbles:true}));var q=r.querySelector('[data-f=\\'qty\\']');q.value='10';q.dispatchEvent(new Event('input',{bubbles:true}));var p=r.querySelector('[data-f=\\'price\\']');p.value='1000';p.dispatchEvent(new Event('input',{bubbles:true}));})()");
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    assert.ok(!a.hidden('#doc-wrap'));
    assert.ok(a.text('#doc .doc-title').includes('Коммерческое предложение № 1000'), a.text('#doc .doc-title'));
    assert.ok(a.text('#doc [data-total]'), 'итог присутствует');
    // нет блоков сторон и условий, если не заполнено
    assert.ok(!a.$('#doc .parties'), 'нет блока сторон при пустом покупателе/поставщике');
    assert.ok(!a.$('#doc .cond'), 'нет блока условий при пустых условиях');
    assert.strictEqual(a.$$('#doc .items tbody tr').length, 1);
  });

  await t('example: full document + checks', async () => {
    const a = await boot();
    fillDemo(a);
    assert.strictEqual(a.val('#number'), '1');
    a.click('#btn-settings');
    a.check('#rule-threshold-enabled', true);
    a.click('#settings-ok');
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    assert.ok(!a.hidden('#preview'));
    assert.ok(!a.hidden('#doc-wrap'));
    const NB = ' '; // text() normalises NBSP to a plain space; raw NBSP is checked separately
    assert.strictEqual(a.text('#doc .doc-title'), 'Коммерческое предложение № 1 от ' + a.$('#date').value.split('-').reverse().join('.'));
    assert.ok(a.text('#doc .bank').includes('ФИЛИАЛ ПАО "БАНК УРАЛСИБ" В Г.САНКТ-ПЕТЕРБУРГ'));
    assert.ok(a.text('#doc .bank').includes('044030706'));
    assert.ok(a.text('#doc .bank').includes('30101810800000000706'));
    assert.ok(a.text('#doc .bank').includes('40702810322120001587'));
    assert.ok(a.text('#doc .parties').includes('ООО "Компания "Приоритет", ИНН 7810483172, КПП 781101001, 192148, Санкт-Петербург, Железнодорожный пр-кт, д. 40 Литер 3, тел.: (812) 449-26-12; 449-26-21; бухгалтерия 449-70-91'));
    assert.ok(a.text('#doc .parties').includes('ООО «Ромашка»'));
    const heads = a.$$('#doc .items thead th').map(th => th.textContent);
    assert.deepStrictEqual(heads, ['№', 'Наименование', 'Кол-во', 'Ед.', 'Цена с НДС', 'Сумма с НДС']);
    const rows = a.$$('#doc .items tbody tr');
    assert.strictEqual(rows.length, 12);
    assert.deepStrictEqual(rows.map(tr => norm(tr.children[0].textContent)), ['1','2','3','4','5','6','7','8','9','10','11','12']);
    // Категории выключены — порядок по названию
    assert.deepStrictEqual(rows.map(tr => norm(tr.children[1].textContent)), [
      'Изоляция рулонная K-FLEX AIR 10 мм', 'Изоляция трубная K-FLEX ST 28x13', 'Диффузор круглый Ø200',
      'Решётка вентиляционная 300x150', 'Дроссель-клапан Ø315', 'Тройник круглый Ø315',
      'Шумоглушитель ГТК 315', 'Отвод круглый Ø315 90°', 'Переход круглый Ø315/Ø250',
      'Воздуховод круглый Ø315 L=1000', 'Воздуховод прямоугольный 500x300', 'Клапан обратный КО 500x300',
    ]);
    // rows[0] — «Изоляция рулонная» (ТеплоИзол, +20%): 640 × 1,20 = 768; ×15 = 11 520
    assert.strictEqual(norm(rows[0].children[4].textContent), '768,00');
    assert.strictEqual(norm(rows[0].children[5].textContent), '11' + NB + '520,00');
    // Приоритет без наценки — «Решётка» (позиция 4 в новом порядке): 450,00
    assert.strictEqual(norm(rows[3].children[4].textContent), '450,00');
    assert.strictEqual(a.$('#doc [data-total]').textContent, '80\u00A0480,00'); // неразрывный пробел
    assert.strictEqual(a.text('#doc [data-total]'), '80' + NB + '480,00');
    assert.strictEqual(a.text('#doc [data-vat]'), '14' + NB + '512,79');
    assert.strictEqual(a.text('#doc [data-words]'), 'Восемьдесят тысяч четыреста восемьдесят рублей 00 копеек');
    assert.ok(a.text('#doc .count').includes('Всего наименований 12'));
    assert.ok(a.text('#doc .cond').includes('Доставка: включена, стоимость — 5' + NB + '000,00 руб., до объекта: г. Москва, ул. Ленина, д. 1'));
    assert.ok(a.text('#doc .cond').includes('Срок поставки: 10 рабочих дней с момента оплаты'));
    assert.ok(a.text('#doc .cond').includes('Оплата: Частичная оплата: предоплата 50% в течение 3 рабочих дней с даты выставления счёта; остаток по факту поставки в течение 5 рабочих дней.'));
    assert.strictEqual(a.$$('#doc .signs td').length, 3);
    assert.ok(a.text('#doc .signs').includes('Руководитель Пазюк А. М.'));
    assert.ok(a.text('#doc .signs').includes('Бухгалтер Шпак Е. В.'));
    assert.ok(a.text('#doc .signs').includes('Менеджер Пономарев А. А.'));
    // проверка
    assert.strictEqual(a.$$('#checks .check-line.bad').length, 0, a.text('#checks'));
    const chk = a.text('#checks');
    assert.ok(chk.includes('Позиции: 12 из 12'));
    assert.ok(chk.includes('Сумма строк 80' + NB + '480,00 = «Итого с НДС» 80' + NB + '480,00'));
    assert.ok(chk.includes('НДС 22%: 80' + NB + '480,00 × 22 / 122 = 14' + NB + '512,79'));
    assert.ok(chk.includes('совпадает'));
    assert.ok(chk.includes('Промежуточный итог: 78' + NB + '147,50 ₽ < 150 000 ₽ → пересчитали по порогу с 20%'), chk);
    assert.ok(chk.includes('ООО "Компания "Приоритет" — 3 поз., без наценки, 24' + NB + '500,00 ₽'));
    assert.ok(chk.includes('ООО «ВентКомплект» — 4 поз., +20%, 23' + NB + '304,00 ₽'));
    // номер сохранён как использованный
    assert.strictEqual(a.text('#btn-next'), 'Новое КП № 2 →');
    assert.strictEqual(a.doc.title, 'КП № 1 от ' + a.$('#date').value.split('-').reverse().join('.'));
    assert.deepStrictEqual(a.errors, []);
  });

  await t('numbering: next KP gets 1001, survives reload', async () => {
    const a = await boot();
    fillDemo(a);
    a.click('#btn-generate');
    assert.strictEqual(a.val('#number'), '1');
    assert.strictEqual(a.win.localStorage.getItem('kp-assistant.lastNumber.v1'), '1');
    // «Новое КП» — следующий номер, форма чистая
    a.click('#btn-next');
    assert.strictEqual(a.val('#number'), '2');
    assert.strictEqual(a.val('#buyer'), '');
    assert.ok(a.hidden('#preview'));
    assert.strictEqual(a.$$('.invoice').length, 1);
    assert.strictEqual(a.val('#date'), new Date().toISOString().slice(0, 10));
    // перезагрузка с сохранённым черновиком — тот же номер
    const b = await boot(a.storage());
    assert.strictEqual(b.val('#number'), '2');
    assert.strictEqual(b.val('#sup-name'), 'ООО "Компания "Приоритет"');
    // перезагрузка без черновика — следующий свободный номер
    const c = await boot({ 'kp-assistant.lastNumber.v1': '1000' });
    assert.strictEqual(c.val('#number'), '1001');
    const d = await boot({ 'kp-assistant.lastNumber.v1': '1042' });
    assert.strictEqual(d.val('#number'), '1043');
    // счётчик не уменьшается, если ввели номер вручную меньше
    const e = await boot({ 'kp-assistant.lastNumber.v1': '1010' });
    fillDemo(e);
    e.setVal('#number', '1005');
    e.click('#btn-generate');
    assert.strictEqual(e.win.localStorage.getItem('kp-assistant.lastNumber.v1'), '1010');
    e.click('#btn-next');
    assert.strictEqual(e.val('#number'), '1011');
  });

  await t('stale: edits after generation are flagged; print recalculates', async () => {
    const a = await boot();
    fillDemo(a);
    a.click('#btn-generate');
    assert.ok(a.hidden('#stale'));
    a.setVal('#buyer', 'ООО «Другая»');
    assert.ok(!a.hidden('#stale'));
    a.click('#btn-print');
    assert.strictEqual(a.win.__printed, 1);
    assert.ok(a.hidden('#stale'));
    assert.ok(a.text('#doc .parties').includes('ООО «Другая»'));
    // очистка опционального поля (покупатель) не блокирует печать
    a.setVal('#buyer', '');
    a.click('#btn-print');
    assert.ok(a.hidden('#errors'));
    assert.ok(a.hidden('#stale'));
    assert.strictEqual(a.win.__printed, 2);
  });

  await t('manual rows: Enter adds row, badges, priority button', async () => {
    const a = await boot();
    const invId = a.$('.invoice').dataset.inv;
    const inv = () => a.$('.invoice[data-inv="' + invId + '"]');
    const setField = (rowEl, f, v) => { const el = rowEl.querySelector(`[data-f="${f}"]`); el.value = v; el.dispatchEvent(new a.win.Event('input', { bubbles: true })); };
    let row = inv().querySelector('[data-row]');
    setField(row, 'name', 'Отвод круглый Ø200');
    // Категории выключены по умолчанию — в селекте «Без категории»
    assert.ok(row.querySelector('select[data-f="category"] option[value=""]').textContent.includes('Без категории'));
    setField(row, 'qty', '2');
    setField(row, 'unit', 'шт.');
    setField(row, 'price', '1 000,00');
    assert.ok(inv().querySelector('[data-role="badge"]').textContent.includes('поставщик не указан'));
    assert.strictEqual(inv().querySelector('[data-role="meta"]').textContent, 'Позиций: 1 · Сумма по счёту: 2\u00A0000,00 ₽');
    // Enter на последнем поле последней строки -> новая строка
    row.querySelector('[data-f="price"]').dispatchEvent(new a.win.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    const rows = inv().querySelectorAll('[data-row]');
    assert.strictEqual(rows.length, 2);
    row = rows[1];
    setField(row, 'name', 'Клапан обратный');
    setField(row, 'qty', '1');
    setField(row, 'price', '500');
    // поставщик
    const sup = inv().querySelector('[data-f="supplier"]');
    sup.value = 'ООО «Приоритет-Строй»'; sup.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    assert.ok(inv().querySelector('[data-role="badge"]').textContent.includes('наценка'));
    sup.value = 'ООО "Компания "Приоритет"'; sup.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    assert.ok(inv().querySelector('[data-role="badge"]').textContent.includes('без наценки'));
    assert.strictEqual(inv().querySelector('[data-role="meta"]').textContent, 'Позиций: 2 · Сумма по счёту: 2\u00A0500,00 ₽');
    // чекбокс «Приоритет» на первом счёте
    const inv2El = a.$('.invoice');
    a.click(`[data-inv="${inv2El.dataset.inv}"] [data-act="inv-priority"]`);
    assert.strictEqual(a.$('.invoice [data-f="supplier"]').value, 'ООО "Компания "Приоритет"');
    // условия
    a.setVal('#buyer', 'ООО «Ромашка»');
    a.radio('delivery-included', 'no');
    assert.ok(a.hidden('#f-delivery-cost'));
    a.setVal('#delivery-term', '5 дней');
    a.setVal('#payment-type', 'postpay', 'change');
    assert.ok(a.hidden('#f-payment-percent'));
    a.setVal('#payment-term', 'в течение 3 дней');
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    const rowsDoc = a.$$('#doc .items tbody tr');
    assert.strictEqual(rowsDoc.length, 2);
    assert.strictEqual(norm(rowsDoc[0].children[1].textContent), 'Отвод круглый Ø200');
    assert.strictEqual(norm(rowsDoc[0].children[4].textContent), '1 000,00');
    assert.strictEqual(norm(rowsDoc[1].children[4].textContent), '500,00');
    assert.strictEqual(a.text('#doc [data-total]'), '2 500,00');
    assert.strictEqual(a.text('#doc [data-total]'), '2 500,00');
    assert.ok(a.text('#doc .cond').includes('Доставка: не включена'));
    assert.ok(a.text('#doc .cond').includes('Оплата: Оплата по факту поставки в течение 3 дней.'));
    assert.ok(a.text('#checks').includes('Наценка не применяется'));
  });

  await t('paste from Excel: direct Ctrl+V', async () => {
    const a = await boot();
    a.click('[data-act="inv-add"]');
    assert.strictEqual(a.$$('.invoice').length, 2);
    const inv = a.$$('.invoice')[1];
    const invId = inv.dataset.inv;
    // без заголовков, 3 столбца, разделитель — точка с запятой (вставка в пустую строку-заготовку)
    const target = a.$$(`[data-inv="${invId}"] [data-row]`)[0];
    const nameInput = target.querySelector('[data-f="name"]');
    let ev = new a.win.Event('paste', { bubbles: true, cancelable: true });
    ev.clipboardData = { getData: () => 'Клапан обратный;4;1500,50\nРешётка 300x150;8;450' };
    nameInput.dispatchEvent(ev);
    assert.ok(ev.defaultPrevented);
    assert.strictEqual(a.$$(`[data-inv="${invId}"] [data-row]`).length, 2);
    // вставка с заголовками и пустой ценой
    const target2 = a.$$(`[data-inv="${invId}"] [data-row]`)[1];
    ev = new a.win.Event('paste', { bubbles: true, cancelable: true });
    ev.clipboardData = { getData: () => '№\tНаименование\tКол-во\tЕд. изм.\tЦена\n1\tВоздуховод круглый Ø315\t12\tшт.\t980,00\n2\tОтвод круглый Ø315\t6\tшт.\t620,00\n4\tБез цены\t1\tшт.\t' };
    target2.querySelector('[data-f="name"]').dispatchEvent(ev);
    assert.ok(ev.defaultPrevented);
    const all = a.$$(`[data-inv="${invId}"] [data-row]`);
    assert.strictEqual(all.length, 4);
    assert.deepStrictEqual(all.map(r => r.querySelector('[data-f="name"]').value), ['Клапан обратный', 'Решётка 300x150', 'Воздуховод круглый Ø315', 'Отвод круглый Ø315']);
    // проверка: 4 позиции, сортировка по категориям
    const sup = a.$(`[data-inv="${invId}"] [data-f="supplier"]`);
    sup.value = 'ООО «ВентКомплект»'; sup.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    a.setVal('#buyer', 'ООО «Ромашка»');
    a.radio('delivery-included', 'yes');
    a.setVal('#delivery-cost', '3 000,00');
    a.setVal('#delivery-where', 'г. Псков');
    a.setVal('#delivery-term', '7 дней');
    a.setVal('#payment-type', 'prepay', 'change');
    assert.strictEqual(a.$('#payment-percent').value, '100');
    a.setVal('#payment-term', 'в течение 2 дней');
    a.click('#btn-generate');
    assert.ok(a.hidden('#errors'), a.text('#errors'));
    // Категории выключены — сортировка по названию
    assert.deepStrictEqual(a.$$('#doc .items tbody tr').map(tr => norm(tr.children[1].textContent)), [
      'Решётка 300x150', 'Воздуховод круглый Ø315', 'Отвод круглый Ø315', 'Клапан обратный',
    ]);
    assert.ok(a.text('#doc .cond').includes('Доставка: включена, стоимость — 3 000,00 руб., до объекта: г. Псков'));
    assert.ok(a.text('#doc .cond').includes('Оплата: Предоплата 100% в течение 2 дней.'));
    assert.strictEqual(a.$$('#checks .check-line.bad').length, 0, a.text('#checks'));
  });

  await t('manual category assignment', async () => {
    // Категории — пользовательские данные: включаем через правила хранилища
    const storage = {
      'kp-assistant.rules.v1': JSON.stringify({
        markup: 15, markupAlt: 20, threshold: 150000, vat: 22, thresholdEnabled: false,
        categoryRules: [
          { category: 'Воздуховоды', keywords: ['воздуховод', 'труба'] },
          { category: 'Отводы', keywords: ['отвод'] },
          { category: 'Клапаны', keywords: ['клапан'] },
          { category: 'Шумоглушители', keywords: ['шумоглуш'] },
        ],
      }),
    };
    const a = await boot(storage);
    fillDemo(a);
    a.click('#btn-generate');
    const rows = a.$$('#doc .items tbody tr');
    assert.strictEqual(rows.length, 12);
    assert.ok(a.text('#checks').includes('Позиции: 12 из 12'));
    // ручная категория: «Шумоглушитель» -> «Шумоглушители» (последняя категория)
    const inv = a.$$('.invoice')[2];
    const row = Array.from(inv.querySelectorAll('[data-row]')).find(r => r.querySelector('[data-f="name"]').value.includes('Шумоглушитель'));
    const sel = row.querySelector('select[data-f="category"]');
    sel.value = 'Шумоглушители'; sel.dispatchEvent(new a.win.Event('change', { bubbles: true }));
    a.click('#btn-generate');
    const names = a.$$('#doc .items tbody tr').map(tr => norm(tr.children[1].textContent));
    assert.strictEqual(names[names.length - 1], 'Шумоглушитель ГТК 315');
  });

  await t('printable document: rendered in #doc', async () => {
    const a = await boot();
    fillDemo(a);
    a.click('#btn-generate');
    assert.ok(a.text('#doc .doc-title').includes('Коммерческое предложение № 1'), a.text('#doc .doc-title'));
    assert.ok(a.text('#doc [data-total]'), 'total present');
    assert.ok(a.text('#doc [data-vat]'), 'vat present');
    assert.ok(a.text('#doc [data-words]'), 'words present');
    assert.ok(a.text('#doc .cond').includes('Условия поставки и оплаты'));
    // самодостаточность: нет внешних ссылок на стили в рендере
    assert.ok(!/<script|<link/.test(a.$('#doc').innerHTML));
  });

  await t('AI-block: presence and auth-status', async () => {
    const a = await boot();
    assert.ok(a.$('#sec-ai'), 'no #sec-ai section');
    assert.ok(a.$('#ai-categorize'), 'no #ai-categorize button');
    assert.ok(a.$('#ai-check'), 'no #ai-check button');
    a.click('#btn-settings');
    assert.ok(a.$('#ai-cookie'), 'no #ai-cookie in settings');
    assert.ok(a.$('#ai-token'), 'no #ai-token in settings');
    assert.ok(a.$('#ai-model'), 'no #ai-model in settings');
    assert.ok(a.$('#ai-login'), 'no #ai-login button in settings');
    assert.strictEqual(a.val('#ai-model'), 'deepseek-reasoner');
    // без авторизации — статус «не настроено»
    assert.ok(a.text('#ai-status').includes('не настроено'), 'status: ' + a.text('#ai-status'));
  });

  await t('AI-block: action without auth shows error', async () => {
    const a = await boot();
    // добавим позицию, чтобы AI-действие дошло до вызова модели
    const nameInput = a.$$('.invoice')[0].querySelector('[data-f="name"]');
    nameInput.value = 'Воздуховод круглый Ø315';
    nameInput.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    a.click('#ai-categorize');
    // aiCall без auth ошибается синхронно — результат показывается
    await new Promise(r => setTimeout(r, 50));
    assert.ok(!a.hidden('#ai-result'), 'ai-result hidden');
    assert.ok(a.text('#ai-result').includes('Не настроена авторизация'), 'ai-result: ' + a.text('#ai-result'));
  });

  await t('AI-block: login button without bridge shows toast', async () => {
    const a = await boot();
    a.click('#btn-settings');
    a.click('#ai-login');
    await new Promise(r => setTimeout(r, 30));
    assert.ok(a.text('#toast').includes('Окно входа'), 'toast: ' + a.text('#toast'));
  });

  await t('draft autosave + restore', async () => {
    const a = await boot();
    a.setVal('#buyer', 'ООО «Тест»');
    a.radio('delivery-included', 'no');
    a.setVal('#delivery-term', '3 дня');
    a.setVal('#payment-type', 'postpay', 'change');
    a.setVal('#payment-term', 'сразу');
    a.setVal('#sup-phone', '123-45-67');
    a.click('[data-act="inv-add"]');
    const sup = a.$$('.invoice')[1].querySelector('[data-f="supplier"]');
    sup.value = 'ООО «Поставщик 2»'; sup.dispatchEvent(new a.win.Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 500));
    assert.ok(a.text('#autosave-note').includes('сохранён'));
    const b = await boot(a.storage());
    assert.strictEqual(b.val('#buyer'), 'ООО «Тест»');
    assert.strictEqual(b.val('#payment-type'), 'postpay');
    assert.ok(b.$('input[name="delivery-included"][value="no"]').checked);
    assert.ok(b.hidden('#f-delivery-cost'));
    assert.strictEqual(b.val('#sup-phone'), '123-45-67');
    assert.strictEqual(b.$$('.invoice').length, 2);
    assert.strictEqual(b.$$('.invoice')[1].querySelector('[data-f="supplier"]').value, 'ООО «Поставщик 2»');
    // битый черновик — приложение всё равно открывается
    const c = await boot({ 'kp-assistant.draft.v1': '{oops' });
    assert.strictEqual(c.val('#number'), '1');
    assert.deepStrictEqual(c.errors, []);
  });

  await t('responsible surname: prompt at startup replaces manager signer', async () => {
    // первый запуск — модальное окно фамилии открыто
    const a = await boot();
    assert.ok(!a.hidden('#resp-overlay'), 'modal should open on first run');
    assert.strictEqual(a.val('#number'), '1', 'numbering starts from 1');
    // ввод фамилии и сохранение
    a.setVal('#resp-input', 'Иванов');
    a.click('#resp-ok');
    assert.ok(a.hidden('#resp-overlay'), 'modal closed');
    assert.strictEqual(JSON.parse(a.storage()['kp-assistant.responsible.v1']), 'Иванов');
    // фамилия подставляется в подпись менеджера вместо дефолтного значения
    fillDemo(a);
    a.click('#btn-generate');
    assert.ok(a.text('#doc .signs').includes('Менеджер Иванов'), a.text('#doc .signs'));
    assert.ok(!a.text('#doc .signs').includes('Пономарев'), 'default manager replaced');
    // при повторном запуске с сохранённой фамилией окно не появляется
    const b = await boot({ 'kp-assistant.responsible.v1': JSON.stringify('Иванов') });
    assert.ok(b.hidden('#resp-overlay'), 'modal not shown when already set');
  });

  console.log('\nALL UI TESTS PASSED (' + n + ')');
})().catch(e => { console.error(e); process.exit(1); });
