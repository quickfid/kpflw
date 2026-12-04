const assert = require('assert');
const path = require('path');
// ядро теперь — UMD-модуль, требуется как есть
const api = require(path.join(__dirname, '../src/renderer/core.js'));

const { fmtCents, parseDisplayed, fmtQty, parseNum, isNumLike, markupCents, lineSumCents, vatFromTotalCents,
  toCents, moneyToWords, wordsToInt, detectCategory, isPriority, calculate, priceKindToBase, CATEGORIES } = api;

const NB = '\u00A0';
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok', n, '-', name); };

t('fmtCents', () => {
  assert.strictEqual(fmtCents(14800000), '148' + NB + '000,00');
  assert.strictEqual(fmtCents(0), '0,00');
  assert.strictEqual(fmtCents(5), '0,05');
  assert.strictEqual(fmtCents(123456789), '1' + NB + '234' + NB + '567,89');
  assert.strictEqual(fmtCents(-12345), '−123,45');
});
t('parseDisplayed', () => {
  assert.strictEqual(parseDisplayed('1' + NB + '234,56'), 123456);
  assert.strictEqual(parseDisplayed('0,05'), 5);
});
t('fmtQty', () => {
  assert.strictEqual(fmtQty(10), '10');
  assert.strictEqual(fmtQty(10.5), '10,5');
  assert.strictEqual(fmtQty(1.3333), '1,333');
});
t('parseNum', () => {
  assert.strictEqual(parseNum('1 234,56'), 1234.56);
  assert.strictEqual(parseNum('1\u00A0234,56'), 1234.56);
  assert.strictEqual(parseNum('980,00'), 980);
  assert.strictEqual(parseNum('1,234.56'), 1234.56);
  assert.strictEqual(parseNum('1.234,56'), 1234.56);
  assert.strictEqual(parseNum('1,234,567'), 1234567);
  assert.strictEqual(parseNum('5 000,00 руб.'), 5000);
  assert.ok(Number.isNaN(parseNum('')));
  assert.ok(isNumLike('12,5'));
  assert.ok(!isNumLike('шт.'));
});
t('markup rounding (half up, no float drift)', () => {
  assert.strictEqual(markupCents(toCents(100.10), 15), 11512); // 115,115 -> 115,12
  assert.strictEqual(markupCents(toCents(100.10), 20), 12012);
  assert.strictEqual(markupCents(toCents(980), 15), 112700);
  assert.strictEqual(markupCents(toCents(85), 15), 9775);
  assert.strictEqual(markupCents(toCents(0.01), 15), 1);
});
t('line sum', () => {
  assert.strictEqual(lineSumCents(11512, 2.5), 28780);
  assert.strictEqual(lineSumCents(11512, 0.6), 6907);
  assert.strictEqual(lineSumCents(10001, 0.5), 5001);
  assert.strictEqual(lineSumCents(5, 0.3), 2); // 1.5 -> 2
});
t('vat 22/122', () => {
  assert.strictEqual(vatFromTotalCents(8048000), 1451279);
  assert.strictEqual(vatFromTotalCents(12200), 2200);
  assert.strictEqual(vatFromTotalCents(61), 11);
  assert.strictEqual(vatFromTotalCents(183), 33);
});
t('sum in words', () => {
  const w = c => moneyToWords(c).text;
  assert.strictEqual(w(100), 'Один рубль 00 копеек');
  assert.strictEqual(w(200), 'Два рубля 00 копеек');
  assert.strictEqual(w(500), 'Пять рублей 00 копеек');
  assert.strictEqual(w(2100), 'Двадцать один рубль 00 копеек');
  assert.strictEqual(w(100000), 'Одна тысяча рублей 00 копеек');
  assert.strictEqual(w(200000), 'Две тысячи рублей 00 копеек');
  assert.strictEqual(w(500000), 'Пять тысяч рублей 00 копеек');
  assert.strictEqual(w(15000000), 'Сто пятьдесят тысяч рублей 00 копеек');
  assert.strictEqual(w(111100), 'Одна тысяча сто одиннадцать рублей 00 копеек');
  assert.strictEqual(w(123456789), 'Один миллион двести тридцать четыре тысячи пятьсот шестьдесят семь рублей 89 копеек');
  assert.strictEqual(w(0), 'Ноль рублей 00 копеек');
  assert.strictEqual(w(8048000), 'Восемьдесят тысяч четыреста восемьдесят рублей 00 копеек');
  assert.strictEqual(w(101), 'Один рубль 01 копейка');
  assert.strictEqual(w(102), 'Один рубль 02 копейки');
  assert.strictEqual(w(105), 'Один рубль 05 копеек');
  assert.strictEqual(w(111), 'Один рубль 11 копеек');
});
t('words round trip', () => {
  for (let i = 0; i < 3000; i++) {
    const c = Math.floor(Math.random() * 5e9);
    const m = moneyToWords(c);
    assert.strictEqual(wordsToInt(m.text.split(/\s+/).slice(0, -3).join(' ')), Math.floor(c / 100));
  }
});
t('category detection: null without rules, keyword-based with rules', () => {
  // Без правил — категорий нет (null), не фиктивное «Прочее»
  assert.strictEqual(detectCategory('Воздуховод круглый Ø315'), null);
  assert.strictEqual(detectCategory('Кронштейн'), null);
  assert.strictEqual(detectCategory(''), null);
  // С правилами пользователя — подбираем по ключевым словам
  const rules = [
    { category: 0, keywords: ['воздуховод круглый', 'труба'] },
    { category: 1, keywords: ['воздуховод прямоугольный'] },
    { category: 5, keywords: ['шумоглушитель'] },
    { category: 7, keywords: ['клапан'] },
  ];
  assert.strictEqual(detectCategory('Воздуховод круглый Ø315 L=1000', rules), 0);
  assert.strictEqual(detectCategory('Воздуховод прямоугольный 500x300', rules), 1);
  assert.strictEqual(detectCategory('Шумоглушитель ГТК 315', rules), 5);
  assert.strictEqual(detectCategory('Клапан обратный КО', rules), 7);
  // не подходит ни одно правило — null
  assert.strictEqual(detectCategory('Кронштейн', rules), null);
});

t('priority detection', () => {
  assert.ok(isPriority('ООО "Компания "Приоритет"'));
  assert.ok(isPriority('ООО «Компания «Приоритет»'));
  assert.ok(isPriority('Компания Приоритет'));
  assert.ok(isPriority('Приоритет'));
  assert.ok(isPriority('ООО "Компания "Приоритет", ИНН 7810483172'));
  assert.ok(isPriority('ООО Ромашка, ИНН 7810483172'));
  assert.ok(!isPriority('ООО «Приоритет-Строй»'));
  assert.ok(!isPriority('ООО «ВентКомплект»'));
  assert.ok(!isPriority(''));
});

const row = (name, qty, price, unit, category) => ({ name, qty, price, unit: unit || 'шт.', category: category == null ? '' : category });
const demo = () => ({
  invoices: [
    { supplier: 'ООО "Компания "Приоритет"', rows: [
      row('Воздуховод прямоугольный 500x300', 10, 1450, 'м²'),
      row('Клапан обратный КО 500x300', 2, 3200),
      row('Решётка вентиляционная 300x150', 8, 450),
    ] },
    { supplier: 'ООО «ВентКомплект»', rows: [
      row('Воздуховод круглый Ø315 L=1000', 12, 980),
      row('Отвод круглый Ø315 90°', 6, 620),
      row('Переход круглый Ø315/Ø250', 4, 540),
      row('Тройник круглый Ø315', 2, 890),
    ] },
    { supplier: 'ООО «ТеплоИзол»', rows: [
      row('Изоляция трубная K-FLEX ST 28x13', 20, 85, 'м'),
      row('Изоляция рулонная K-FLEX AIR 10 мм', 15, 640, 'м²'),
      row('Шумоглушитель ГТК 315', 1, 7800),
      row('Дроссель-клапан Ø315', 3, 1150),
      row('Диффузор круглый Ø200', 6, 780),
    ] },
  ],
  deliveryLine: null,
});

t('demo: 15% -> below threshold -> 20%', () => {
  const r = calculate(demo(), { thresholdEnabled: true });
  assert.strictEqual(r.count, 12);
  assert.strictEqual(r.expectedCount, 12);
  assert.strictEqual(r.invoiceCount, 3);
  assert.strictEqual(r.total15Cents, 7814750);
  assert.strictEqual(r.useAlt, true);
  assert.strictEqual(r.pct, 20);
  assert.strictEqual(r.totalCents, 8048000);
  assert.strictEqual(r.vatCents, 1451279);
  // Категории по умолчанию выключены — сортировка по названию
  assert.deepStrictEqual(r.items.map(i => i.name), [
    'Изоляция рулонная K-FLEX AIR 10 мм',
    'Изоляция трубная K-FLEX ST 28x13',
    'Диффузор круглый Ø200',
    'Решётка вентиляционная 300x150',
    'Дроссель-клапан Ø315',
    'Тройник круглый Ø315',
    'Шумоглушитель ГТК 315',
    'Отвод круглый Ø315 90°',
    'Переход круглый Ø315/Ø250',
    'Воздуховод круглый Ø315 L=1000',
    'Воздуховод прямоугольный 500x300',
    'Клапан обратный КО 500x300',
  ]);
  assert.deepStrictEqual(r.items.map(i => i.no), [1,2,3,4,5,6,7,8,9,10,11,12]);
  // Приоритет без наценки
  const prio = r.items.filter(i => i.priority);
  assert.strictEqual(prio.length, 3);
  prio.forEach(i => assert.strictEqual(i.priceCents, i.baseCents));
  // цены с 20%
  const byName = Object.fromEntries(r.items.map(i => [i.name, i]));
  assert.strictEqual(byName['Воздуховод круглый Ø315 L=1000'].priceCents, 117600);
  assert.strictEqual(byName['Воздуховод круглый Ø315 L=1000'].sumCents, 1411200);
  assert.strictEqual(byName['Изоляция трубная K-FLEX ST 28x13'].priceCents, 10200);
  assert.strictEqual(byName['Изоляция трубная K-FLEX ST 28x13'].sumCents, 204000);
  // сумма строк = итог
  assert.strictEqual(r.items.reduce((a, i) => a + i.sumCents, 0), r.totalCents);
  assert.strictEqual(r.words.text, 'Восемьдесят тысяч четыреста восемьдесят рублей 00 копеек');
  assert.strictEqual(r.bySupplier.length, 3);
  assert.strictEqual(r.bySupplier[0].finalCents, 2450000);
  assert.strictEqual(r.bySupplier[1].finalCents, 2330400);
  assert.strictEqual(r.bySupplier[2].finalCents, 3267600);
});

t('above threshold: keep 15%', () => {
  const m = demo();
  m.invoices[1].rows[0].qty = 200; // 200 * 980 = 196 000
  const r = calculate(m, { thresholdEnabled: true });
  assert.ok(r.total15Cents >= 15000000);
  assert.strictEqual(r.useAlt, false);
  assert.strictEqual(r.pct, 15);
  const it = r.items.find(i => i.name === 'Воздуховод круглый Ø315 L=1000');
  assert.strictEqual(it.priceCents, 112700);
  assert.strictEqual(it.sumCents, 22540000);
});

t('exactly at threshold: keep 15%', () => {
  const m = { invoices: [{ supplier: 'ООО X', rows: [row('Товар', 1, 130434.78)] }], deliveryLine: null };
  const r = calculate(m, { thresholdEnabled: true });
  assert.strictEqual(r.total15Cents, 15000000); // 130434.78 * 1.15 = 150000.00 (150000 - 0.003 -> 149999.997 -> 150000.00)
  assert.strictEqual(r.useAlt, false);
});

t('just below threshold: 20%', () => {
  const m = { invoices: [{ supplier: 'ООО X', rows: [row('Товар', 1, 130434.77)] }], deliveryLine: null };
  const r = calculate(m, { thresholdEnabled: true });
  assert.strictEqual(r.total15Cents, 14999999);
  assert.strictEqual(r.useAlt, true);
  assert.strictEqual(r.pct, 20);
  assert.strictEqual(r.totalCents, 15652172);
});

t('identical positions stay separate + size sorting', () => {
  const m = { invoices: [
    { supplier: 'A', rows: [row('Воздуховод круглый Ø400', 1, 100), row('Воздуховод круглый Ø160', 1, 100), row('Воздуховод круглый Ø315', 1, 100)] },
    { supplier: 'B', rows: [row('Воздуховод круглый Ø315', 2, 100), row('Воздуховод круглый Ø200', 1, 100)] },
    { supplier: 'C', rows: [row('Воздуховод прямоугольный 400x200', 1, 100), row('Воздуховод прямоугольный 300x150', 1, 100), row('Воздуховод прямоугольный 300x100', 1, 100)] },
  ], deliveryLine: null };
  const r = calculate(m);
  assert.strictEqual(r.count, 8);
  // Категории выключены — сортировка по названию (с числовым сравнением)
  assert.deepStrictEqual(r.items.map(i => i.name), [
    'Воздуховод круглый Ø160', 'Воздуховод круглый Ø200', 'Воздуховод прямоугольный 300x100',
    'Воздуховод прямоугольный 300x150', 'Воздуховод круглый Ø315', 'Воздуховод круглый Ø315',
    'Воздуховод круглый Ø400', 'Воздуховод прямоугольный 400x200',
  ]);
});

t('manual category override', () => {
  // Категории — данные правил: ручная категория-название уважается при сортировке.
  const m = { invoices: [{ supplier: 'A', rows: [row('Шумоглушитель ГТК 315', 1, 100, 'шт.', 'Шумоглушители'), row('Отвод', 1, 100)] }], deliveryLine: null };
  const rules = { categoryRules: [
    { category: 'Воздуховоды', keywords: ['воздуховод'] },
    { category: 'Отводы', keywords: ['отвод'] },
    { category: 'Шумоглушители', keywords: ['шумоглуш'] },
  ] };
  const r = calculate(m, rules);
  assert.deepStrictEqual(r.items.map(i => i.name), ['Отвод', 'Шумоглушитель ГТК 315']);
});

t('delivery line: last, no markup, counts in threshold', () => {
  const m = { invoices: [{ supplier: 'A', rows: [row('Товар', 1, 100000)] }], deliveryLine: { cost: 5000 } };
  const r = calculate(m, { thresholdEnabled: true });
  assert.strictEqual(r.count, 2);
  assert.strictEqual(r.expectedCount, 2);
  assert.strictEqual(r.items[1].name, 'Доставка');
  assert.strictEqual(r.items[1].priceCents, 500000);
  assert.strictEqual(r.total15Cents, 11500000 + 500000); // 100000*1.15 = 115000
  assert.strictEqual(r.totalCents, 12000000 + 500000);
  assert.strictEqual(r.pct, 20); // 120 000 < 150 000
});

t('delivery line can push total over the threshold', () => {
  const base = { invoices: [{ supplier: 'A', rows: [row('Товар', 1, 120000)] }], deliveryLine: null };
  assert.strictEqual(calculate(base, { thresholdEnabled: true }).pct, 20); // 138 000 < 150 000
  const withDelivery = { invoices: base.invoices, deliveryLine: { cost: 20000 } };
  const r = calculate(withDelivery, { thresholdEnabled: true });
  assert.strictEqual(r.total15Cents, 13800000 + 2000000);
  assert.strictEqual(r.pct, 15);
  assert.strictEqual(r.totalCents, 15800000);
  assert.strictEqual(r.items[1].name, 'Доставка');
});

t('fractional qty and blank rows', () => {
  const m = { invoices: [{ supplier: 'A', rows: [
    row('Изоляция', 2.5, 100.10, 'м'), { name: '', qty: '', price: '', unit: '' }, row('Отвод', 1, 0),
  ] }], deliveryLine: null };
  const r = calculate(m);
  assert.strictEqual(r.count, 2);
  // Категории выключены — сортировка по названию: «Изоляция» перед «Отводом»
  assert.strictEqual(r.items[0].name, 'Изоляция');
  assert.strictEqual(r.items[0].priceCents, 11512);   // 100,10 × 1,15 = 115,12 (порог выключен — 15%)
  assert.strictEqual(r.items[0].sumCents, 28780);      // 115,12 × 2,5
  assert.strictEqual(r.items[1].name, 'Отвод');
  assert.strictEqual(r.items[1].priceCents, 0);
});

t('per-invoice markup via slider', () => {
  // Наценку можно задать на каждом счёте отдельно (ползунок); «Приоритет» — без наценки
  const m = {
    invoices: [
      { supplier: 'ООО "Компания "Приоритет"', rows: [row('Воздуховод круглый Ø315', 10, 1000)] },
      { supplier: 'ООО «ВентКомплект»', markup: 30, rows: [row('Отвод круглый Ø315', 10, 1000)] },
      { supplier: 'ООО «ТеплоИзол»', markup: 5, rows: [row('Изоляция рулонная', 10, 1000)] },
    ],
    deliveryLine: null,
  };
  const r = calculate(m, { markup: 15, markupAlt: 20, thresholdCents: 0, vat: 22 });
  const prio = r.items.find(i => i.name === 'Воздуховод круглый Ø315');
  const vent = r.items.find(i => i.name === 'Отвод круглый Ø315');
  const iso = r.items.find(i => i.name === 'Изоляция рулонная');
  assert.strictEqual(prio.priceCents, 100000);      // без наценки
  assert.strictEqual(vent.priceCents, 130000);      // +30%
  assert.strictEqual(iso.priceCents, 105000);       // +5%
  const g = {};
  r.bySupplier.forEach(x => { g[x.supplier] = x; });
  assert.strictEqual(g['ООО «ВентКомплект»'].markup, 30);
  assert.strictEqual(g['ООО «ТеплоИзол»'].markup, 5);
});

t('per-invoice markup falls back to global', () => {
  // Если на цену не задана — берётся глобальная rules.markup
  const m = { invoices: [{ supplier: 'ООО X', rows: [row('Товар', 1, 100000)] }], deliveryLine: null };
  const r = calculate(m, { markup: 12, markupAlt: 20, thresholdCents: 0, vat: 22 });
  assert.strictEqual(r.items[0].markup, 12);
  assert.strictEqual(r.bySupplier[0].markup, 12);
});


t('priceKindToBase: incl converts to base, excl/default keep price', () => {
  assert.strictEqual(priceKindToBase(980, 'incl', 22), 80328);   // 980 с НДС 22% -> 803,28
  assert.strictEqual(priceKindToBase(980, 'excl', 22), 98000);
  assert.strictEqual(priceKindToBase(980, '', 22), 98000);
  assert.strictEqual(priceKindToBase(980, undefined, 22), 98000);
});

t('calculate: priceKind incl uses price-without-NDS as markup base', () => {
  // «1000 с НДС 22%» -> база 819,67; наценка 20% -> 983,61; кол-во 10
  const m = { invoices: [{ supplier: 'ООО X', rows: [{ name: 'Товар', qty: 10, price: 1000, unit: 'шт.', priceKind: 'incl', category: '' }] }], deliveryLine: null };
  const r = calculate(m, { markup: 20, markupAlt: 20, thresholdCents: 0, vat: 22 });
  const it = r.items[0];
  assert.strictEqual(it.baseCents, 81967);            // 1000 * 100 / 122 = 819,67
  assert.strictEqual(it.priceCents, 98360);           // 81967 * 1.2 = 983,60 (floor)
  assert.strictEqual(it.sumCents, 983600);            // * 10
});

t('calculate: priceKind excl/default keeps price as base (no change)', () => {
  const m = { invoices: [{ supplier: 'ООО X', rows: [{ name: 'Товар', qty: 10, price: 1000, unit: 'шт.', priceKind: 'excl', category: '' }] }], deliveryLine: null };
  const r = calculate(m, { markup: 20, markupAlt: 20, thresholdCents: 0, vat: 22 });
  assert.strictEqual(r.items[0].baseCents, 100000);
  assert.strictEqual(r.items[0].priceCents, 120000);
});

console.log('\nALL CORE TESTS PASSED (' + n + ')');
