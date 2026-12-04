const assert = require('assert');
const path = require('path');
const api = require(path.join(__dirname, '../src/renderer/core.js'));
const { parseInvoiceText, parsePositionLine, calculate, DEFAULT_RULES, vatFromTotalCents } = api;

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok', n, '-', name); };
const pick = rows => rows.map(r => [r.name, r.qty, r.unit, r.price, r.sum, r.ok]);

t('typical 1C invoice (spaces)', () => {
  const text = [
    'Счет на оплату № 123 от 01.12.2026',
    'Поставщик: ООО «ВентКомплект» ИНН 7810000000 КПП 781001001',
    'Покупатель: ООО «Компания «Приоритет» ИНН 7810483172',
    '№ Наименование товара Кол-во Ед. изм. Цена Сумма',
    '1 Воздуховод круглый Ø315 L=1000 12 шт. 980,00 11 760,00',
    '2 Отвод круглый Ø315 90° 6 шт. 620,00 3 720,00',
    '3 Переход круглый Ø315/Ø250 4 шт. 540,00 2 160,00',
    '4 Тройник круглый Ø315 2 шт. 890,00 1 780,00',
    'Итого 19 420,00',
    'В том числе НДС 20%: 3 236,67',
    'Всего наименований 4, на сумму 19 420,00',
    'Руководитель ____________ / Иванов И. И. /',
    'Главный бухгалтер ____________ / Петрова П. П. /',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.supplier, 'ООО «ВентКомплект»');
  assert.strictEqual(r.rows.length, 4, JSON.stringify(r.rows));
  assert.deepStrictEqual(pick(r.rows), [
    ['Воздуховод круглый Ø315 L=1000', 12, 'шт.', 980, 11760, true],
    ['Отвод круглый Ø315 90°', 6, 'шт.', 620, 3720, true],
    ['Переход круглый Ø315/Ø250', 4, 'шт.', 540, 2160, true],
    ['Тройник круглый Ø315', 2, 'шт.', 890, 1780, true],
  ]);
  assert.strictEqual(r.skipped, 0);
});

t('tab-separated columns + units with digits', () => {
  const text = [
    'Поставщик: ООО «ТеплоИзол», ИНН 7811000000, КПП 781101001',
    '1\tИзоляция трубная K-FLEX ST 28x13\t20\tм\t85,00\t1 700,00',
    '2\tИзоляция рулонная K-FLEX AIR 10 мм\t15\tм²\t640,00\t9 600,00',
    '3\tШумоглушитель ГТК 315\t1\tшт.\t7 800,00\t7 800,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.supplier, 'ООО «ТеплоИзол»');
  assert.deepStrictEqual(pick(r.rows), [
    ['Изоляция трубная K-FLEX ST 28x13', 20, 'м', 85, 1700, true],
    ['Изоляция рулонная K-FLEX AIR 10 мм', 15, 'м²', 640, 9600, true],
    ['Шумоглушитель ГТК 315', 1, 'шт.', 7800, 7800, true],
  ]);
});

t('name and numbers on different lines', () => {
  const text = [
    '1 Воздуховод круглый Ø315 L=1000',
    '12 шт. 980,00 11 760,00',
    '2 Отвод круглый Ø315 90°',
    '6 шт. 620,00 3 720,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.deepStrictEqual(pick(r.rows), [
    ['Воздуховод круглый Ø315 L=1000', 12, 'шт.', 980, 11760, true],
    ['Отвод круглый Ø315 90°', 6, 'шт.', 620, 3720, true],
  ]);
});

t('no units, name ends with a size', () => {
  const text = [
    'Поставщик ООО «Склад»',
    'Клапан обратный КО 500x300 2 3 200,00 6 400,00',
    'Решётка вентиляционная 300x150 8 450,00 3 600,00',
    'Воздуховод Ø315 12 980,00 11 760,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.deepStrictEqual(pick(r.rows), [
    ['Клапан обратный КО 500x300', 2, '', 3200, 6400, true],
    ['Решётка вентиляционная 300x150', 8, '', 450, 3600, true],
    ['Воздуховод Ø315', 12, '', 980, 11760, true],
  ]);
});

t('VAT breakdown after the sum', () => {
  const r = parseInvoiceText('1 Воздуховод прямоугольный 500x300 10 м² 1 450,00 14 500,00 2 416,67 16 916,67');
  assert.deepStrictEqual(pick(r.rows), [['Воздуховод прямоугольный 500x300', 10, 'м²', 1450, 14500, true]]);
});

t('discounted sum is kept with a warning', () => {
  const r = parseInvoiceText('1 Товар 10 шт. 100,00 950,00');
  assert.deepStrictEqual(pick(r.rows), [['Товар', 10, 'шт.', 100, 950, false]]);
});

t('missing qty: row is kept with a warning', () => {
  const r = parseInvoiceText('1 Шумоглушитель ГТК 315 шт. 7 800,00 7 800,00');
  // количество берётся из последнего числа перед единицей, поэтому «315» уходит в количество — строка помечается
  assert.deepStrictEqual(pick(r.rows), [['Шумоглушитель ГТК', 315, 'шт.', 7800, 7800, false]]);
});

t('no sum in the line', () => {
  const r = parseInvoiceText('1 Тройник круглый Ø315 2 шт. 890,00');
  assert.deepStrictEqual(pick(r.rows), [['Тройник круглый Ø315', 2, 'шт.', 890, null, true]]);
  const r2 = parseInvoiceText('Кронштейн 5 1 200,00');
  assert.deepStrictEqual(pick(r2.rows), [['Кронштейн', 5, '', 1200, null, true]]);
});

t('service lines are not positions', () => {
  const text = [
    'Итого 19 420,00',
    'В том числе НДС 20%: 3 236,67',
    'Банк получателя: АО «Банк» БИК 044030706',
    'ИНН 7810000000 КПП 781001001',
    'тел.: (812) 449-26-12',
    'Счет на оплату № 123 от 01.12.2026',
    '12 шт. 980,00 11 760,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.rows.length, 0, JSON.stringify(r.rows));
  assert.strictEqual(r.skipped, 0);
});

t('a line like "Фамилия Имя 12 345,00" is taken as a position without a sum', () => {
  // отличить подпись от позиции нельзя — пользователь снимает галочку в списке
  const r = parseInvoiceText('Иванов Иван 12 345,00');
  assert.deepStrictEqual(pick(r.rows), [['Иванов Иван', 12, '', 345, null, true]]);
});

t('fractional qty and NBSP', () => {
  const r = parseInvoiceText('1 Изоляция рулонная K-FLEX AIR 10 мм 15,5 м² 640,00 9 920,00');
  assert.deepStrictEqual(pick(r.rows), [['Изоляция рулонная K-FLEX AIR 10 мм', 15.5, 'м²', 640, 9920, true]]);
  const r2 = parseInvoiceText('1 Товар 2,5 шт. 1\u00A0000,10 2\u00A0500,25');
  assert.deepStrictEqual(pick(r2.rows), [['Товар', 2.5, 'шт.', 1000.1, 2500.25, true]]);
});

t('custom rules', () => {
  const model = { invoices: [{ supplier: 'ООО X', rows: [{ name: 'Товар', qty: 1, price: 100000, unit: 'шт.', category: '' }] }], deliveryLine: null };
  const d = calculate(model);
  assert.deepStrictEqual(d.rules, DEFAULT_RULES);
  assert.strictEqual(d.pct, 15);                 // порог по умолчанию выключен — наценка остаётся 15%
  // порог явно включён: 115 000 < 150 000 -> замена на markupAlt 20%
  const rt = calculate(model, { markup: 15, markupAlt: 20, thresholdCents: 15000000, vat: 20, thresholdEnabled: true });
  assert.strictEqual(rt.pct, 20);
  // итог 110 000 >= порога 50 000 -> наценка остаётся 10%
  const r = calculate(model, { markup: 10, markupAlt: 25, thresholdCents: 5000000, vat: 20, thresholdEnabled: true });
  assert.strictEqual(r.pct, 10);
  assert.strictEqual(r.totalCents, 11000000);
  assert.strictEqual(r.vatCents, vatFromTotalCents(11000000, 20));
  assert.strictEqual(r.vatCents, 1833333);
  // порог 20M: итог 110 000 < 200 000 -> замена на 25%
  const r2 = calculate(model, { markup: 10, markupAlt: 25, thresholdCents: 20000000, vat: 20, thresholdEnabled: true });
  assert.strictEqual(r2.pct, 25);                // 110 000 < 200 000
  assert.strictEqual(r2.totalCents, 12500000);
  assert.strictEqual(vatFromTotalCents(100, 0), 0);
});

t('thousands groups are not torn apart when the sum roughly matches', () => {
  // «3 200,00» — это 3 200,00, а не «3» и «200,00»: 2 × 3 = 6 «сходится», но это случайность
  const r = parseInvoiceText('Клапан обратный КО 500x300 2 шт. 3 200,00 6 000,00');
  assert.deepStrictEqual(pick(r.rows), [['Клапан обратный КО 500x300', 2, 'шт.', 3200, 6000, false]]);
  const r2 = parseInvoiceText('Товар 3 шт. 2 300,00 6 000,00');
  assert.deepStrictEqual(pick(r2.rows), [['Товар', 3, 'шт.', 2300, 6000, false]]);
  const r3 = parseInvoiceText('Клапан обратный КО 500x300 2 шт. 3 200,00 6 400,00');
  assert.deepStrictEqual(pick(r3.rows), [['Клапан обратный КО 500x300', 2, 'шт.', 3200, 6400, true]]);
});

t('qty / price / sum without a unit are still separated', () => {
  const one = (line, exp) => assert.deepStrictEqual(pick(parseInvoiceText(line).rows), [exp]);
  one('Товар 3 200,00 600,00', ['Товар', 3, '', 200, 600, true]);
  one('Товар 2 300,00 600,00', ['Товар', 2, '', 300, 600, true]);
  one('Товар 12 980,00 11 760,00', ['Товар', 12, '', 980, 11760, true]);
  one('Кронштейн 5 1 200,00', ['Кронштейн', 5, '', 1200, null, true]);
  one('Товар 300 шт. 2 600,00', ['Товар', 300, 'шт.', 2600, null, true]);
});

t('tab or two spaces between columns are never a thousands separator', () => {
  const one = (line, exp) => assert.deepStrictEqual(pick(parseInvoiceText(line).rows), [exp]);
  one('Товар 2 шт.\t3 200,00\t6 400,00', ['Товар', 2, 'шт.', 3200, 6400, true]);
  one('Товар 2  3 200,00  6 400,00', ['Товар', 2, '', 3200, 6400, true]);
  one('Товар 3  200,00  600,00', ['Товар', 3, '', 200, 600, true]);
  one('Товар 2 шт. 3\u00A0200,00 6\u00A0400,00', ['Товар', 2, 'шт.', 3200, 6400, true]);
});

t('VAT columns after the sum do not break the row', () => {
  const one = (line, exp) => assert.deepStrictEqual(pick(parseInvoiceText(line).rows), [exp]);
  one('Товар 2 шт. 3 200,00 6 400,00 1 066,67 7 466,67', ['Товар', 2, 'шт.', 3200, 6400, true]);
  one('1 Воздуховод прямоугольный 500x300 10 м² 1 450,00 2 416,67 14 500,00', ['Воздуховод прямоугольный 500x300', 10, 'м²', 1450, 14500, true]);
});

t('supplier is taken from the requisites block when there is no "Поставщик:" label', () => {
  const a = parseInvoiceText([
    'ООО «ВентКомплект»',
    'ИНН 7810000000 КПП 781001001',
    '1 Воздуховод круглый Ø315 L=1000 12 шт. 980,00 11 760,00',
  ].join('\n'));
  assert.strictEqual(a.supplier, 'ООО «ВентКомплект»');
  assert.strictEqual(a.rows.length, 1);
  const b = parseInvoiceText('ООО «Склад» ИНН 7810000000\n1 Товар 2 шт. 300,00 600,00');
  assert.strictEqual(b.supplier, 'ООО «Склад»');
  assert.strictEqual(b.rows.length, 1);
  // подпись «Поставщик:» важнее реквизитов
  const c = parseInvoiceText('ООО «Ромашка» ИНН 7700000000\nПоставщик: ООО «ВентКомплект» ИНН 7810000000');
  assert.strictEqual(c.supplier, 'ООО «ВентКомплект»');
});


t('signature words (директор/президент/зам) are skipped as positions', () => {
  const r = parseInvoiceText([
    '1 Товар А 2 шт. 300,00 600,00',
    'Директор ____ 12 345,00',
    'Генеральный директор Иванов 5 000,00',
    'Зам 7 200,00',
  ].join('\n'));
  assert.strictEqual(r.rows.length, 1, JSON.stringify(pick(r.rows)));
  assert.strictEqual(r.rows[0].name, 'Товар А');
});

t('new units (штук/комплекта/баллон) are recognized', () => {
  const a = parseInvoiceText('1 Кран 2 штук 300,00 600,00');
  assert.strictEqual(a.rows.length, 1, JSON.stringify(pick(a.rows)));
  assert.strictEqual(a.rows[0].unit, 'штук');
  const b = parseInvoiceText('1 Устройство 3 комплекта 100,00 300,00');
  assert.strictEqual(b.rows.length, 1, JSON.stringify(pick(b.rows)));
  assert.strictEqual(b.rows[0].unit, 'комплекта');
});

t('skippedLines collects unparsed lines with 2+ numbers', () => {
  const r = parseInvoiceText([
    '1 Товар А 2 шт. 300,00 600,00',
    'Исх 12/01 13/02',
  ].join('\n'));
  assert.strictEqual(r.rows.length, 1);
  assert.strictEqual(r.skipped, 1);
  assert.strictEqual(r.skippedLines.length, 1);
  assert.ok(r.skippedLines[0].includes('Исх'), r.skippedLines[0]);
});

t('groups cell-per-line table (PDF-style rows)', () => {
  // Счёт, выведенный по одной ячейке на строку, как в типичном PDF-счёте
  const text = [
    '№',
    'Код',
    'Товары (работы, услуги)',
    'Количество',
    'Цена',
    'Ставка',
    'НДС',
    'Сумма НДС',
    'Сумма',
    '1',
    '00-00019154',
    'Рулонная изоляция Rockwool Wired mat 105 ALU1',
    '25х1000х7 (7m2)',
    '6',
    'упак',
    '3 825,80',
    '22%',
    '5 050,06',
    '22 954,81',
    'Итого:',
    '22 954,81',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.rows.length, 1, 'ровно одна позиция');
  const row = r.rows[0];
  assert.ok(row.name.includes('Рулонная изоляция'), row.name);
  assert.strictEqual(row.qty, 6);
  assert.strictEqual(row.unit, 'упак');
  assert.strictEqual(row.price, 3825.8);
  assert.strictEqual(row.sum, 22954.81);
  assert.strictEqual(row.ok, true);
});


t('header columns: price without NDS taken as base, NDS rate not mistaken for price', () => {
  const text = [
    'Поставщик: ООО «ВентКомплект» ИНН 7810000000',
    '№ Наименование Кол-во Ед. изм. Цена без НДС Цена с НДС Ставка НДС Сумма',
    '1 Воздуховод круглый Ø315 12 шт. 803,28 980,00 22 11 760,00',
    '2 Отвод круглый Ø315 90° 6 шт. 508,20 620,00 22 3 720,00',
    'Итого 15 480,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.supplier, 'ООО «ВентКомплект»');
  assert.strictEqual(r.rows.length, 2, JSON.stringify(r.rows));
  const [a, b] = r.rows;
  assert.strictEqual(a.name, 'Воздуховод круглый Ø315');
  assert.strictEqual(a.qty, 12);
  assert.strictEqual(a.unit, 'шт');
  assert.strictEqual(a.price, 803.28);       // база — без НДС
  assert.strictEqual(a.priceKind, 'excl');
  assert.strictEqual(a.sum, 11760);          // сумма — с НДС
  assert.strictEqual(a.ok, true);
  assert.strictEqual(b.price, 508.2);
  assert.strictEqual(b.priceKind, 'excl');
  assert.strictEqual(b.sum, 3720);
  assert.strictEqual(b.ok, true);
  assert.strictEqual(r.skipped, 0);
});

t('header only «price with NDS»: priceKind = incl', () => {
  const text = [
    '№ Наименование Кол-во Ед. Цена с НДС Сумма',
    '1 Кран 10 шт. 980,00 9 800,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.rows.length, 1);
  const row = r.rows[0];
  assert.strictEqual(row.name, 'Кран');
  assert.strictEqual(row.price, 980);
  assert.strictEqual(row.priceKind, 'incl');
  assert.strictEqual(row.sum, 9800);
  assert.strictEqual(row.ok, true);
});

t('header with «ставка НДС» column: rate is not taken as price', () => {
  const text = [
    '№ Наименование Кол-во Ед. Цена Ставка НДС Сумма',
    '1 Вентиль 5 шт. 1 200,00 22 6 000,00',
  ].join('\n');
  const r = parseInvoiceText(text);
  assert.strictEqual(r.rows.length, 1);
  const row = r.rows[0];
  assert.strictEqual(row.name, 'Вентиль');
  assert.strictEqual(row.price, 1200);
  assert.strictEqual(row.sum, 6000);
  assert.strictEqual(row.ok, true);
});

t('without header: heuristic still works and priceKind defaults', () => {
  const text = '1 Воздуховод круглый Ø315 L=1000 12 шт. 980,00 11 760,00';
  const r = parseInvoiceText(text);
  assert.strictEqual(r.rows.length, 1);
  const row = r.rows[0];
  assert.strictEqual(row.name, 'Воздуховод круглый Ø315 L=1000');
  assert.strictEqual(row.price, 980);
  assert.strictEqual(row.sum, 11760);
  assert.strictEqual(row.ok, true);
  assert.strictEqual(row.priceKind, undefined);
});

console.log('\nALL PARSER/RULES TESTS PASSED (' + n + ')');
