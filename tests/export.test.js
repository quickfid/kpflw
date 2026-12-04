/* Тесты экспорта КП в Excel (buildXlsx из src/main.js).
   Проверяем структуру xlsx: листы, стили, объединенные ячейки, разбор
   объектов-ячеек {v, s, m}, деньги, заголовок, подписи. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '../src/main.js'), 'utf8');
const start = src.indexOf('function buildXlsx');
const end = src.indexOf('/* ---------- Выбор изображения');
const code = src.slice(start, end);
const { buildXlsx, zipStore, escXml, colRef } =
  new Function('fs', 'path', code + '\nreturn { buildXlsx, zipStore, escXml, colRef };')(fs, path);

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok', n, '-', name); };

t('buildXlsx: создает корректный zip с 2 листами', () => {
  const buf = buildXlsx([
    { name: 'КП', rows: [['Заголовок'], ['№', 'Наименование'], ['1', 'Труба']] },
    { name: 'Позиции', rows: [['№', 'Наименование'], ['1', 'Труба']] },
  ]);
  assert.ok(buf.length > 0, 'буфер не пуст');
  // проверим, что zip содержит workbook.xml и 2 worksheet
  const str = buf.toString('utf8');
  assert.ok(str.includes('xl/workbook.xml'), 'есть workbook.xml');
  assert.ok(str.includes('xl/worksheets/sheet1.xml'), 'есть sheet1');
  assert.ok(str.includes('xl/worksheets/sheet2.xml'), 'есть sheet2');
  assert.ok(str.includes('КП'), 'есть название листа КП');
  assert.ok(str.includes('Позиции'), 'есть название листа Позиции');
});

t('buildXlsx: объекты-ячейки {v,s,m} с ограничением и объединением', () => {
  const buf = buildXlsx([
    { name: 'КП', rows: [
      [{ v: 'Заголовок документа', s: 3, m: 6 }],
      [{ v: '№', s: 1 }, { v: 'Наименование', s: 1 }, { v: 'Сумма', s: 1 }],
      [{ v: '1', s: 6 }, { v: 'Труба', s: 6 }, { v: '100,00', s: 4 }],
    ] },
  ]);
  const str = buf.toString('utf8');
  // объединенная ячейка
  assert.ok(str.includes('mergeCell'), 'есть объединение ячеек');
  assert.ok(str.includes('span="6"'), 'ячейка с span=6');
  // стили: header (s=1), money (s=4), border (s=6), title (s=3)
  assert.ok(str.includes('s="1"'), 'стиль заголовка');
  assert.ok(str.includes('s="4"'), 'стиль денег');
  assert.ok(str.includes('s="3"'), 'стиль заголовка документа');
  assert.ok(str.includes('s="6"'), 'стиль ячейки с рамкой');
  // числовый формат денег
  assert.ok(str.includes('#,##0.00'), 'числовой формат денег');
  // borders
  assert.ok(str.includes('<borders'), 'есть границы');
});

t('buildXlsx: числа сохраняются как числа (не строки)', () => {
  const buf = buildXlsx([
    { name: 'L', rows: [[{ v: 100, s: 4 }], [{ v: 250.5, s: 4 }]] },
  ]);
  const str = buf.toString('utf8');
  // числовая ячейка без t="inlineStr"
  assert.ok(str.includes('<v>100</v>'), 'число 100');
  assert.ok(str.includes('<v>250.5</v>'), 'число 250.5');
  assert.ok(!str.includes('t="inlineStr"><is><t xml:space="preserve">100'), '100 не как строка');
});

t('colRef: колонки A, B, ..., Z, AA', () => {
  assert.strictEqual(colRef(0), 'A');
  assert.strictEqual(colRef(25), 'Z');
  assert.strictEqual(colRef(26), 'AA');
  assert.strictEqual(colRef(27), 'AB');
});

t('escXml: экранирует спецсимволы', () => {
  assert.strictEqual(escXml('<a>&"b"'), '&lt;a&gt;&amp;&quot;b&quot;');
});

t('buildXlsx: документ КП — заголовок, таблица, итоги, подписи', () => {
  //模拟 exportExcel 产出的结构
  const buf = buildXlsx([
    { name: 'КП', rows: [
      [{ v: 'Коммерческое предложение № 1 от 01.01.2026', s: 3, m: 6 }],
      [],
      [{ v: '№', s: 1 }, { v: 'Наименование', s: 1 }, { v: 'Сумма с НДС', s: 1 }],
      [{ v: '1', s: 6 }, { v: 'Труба', s: 6 }, { v: '100,00', s: 4 }],
      [],
      [{ v: 'Итого с НДС:', s: 2 }, { v: '', s: 2, m: 2 }, { v: '100,00', s: 4 }],
      [],
      [{ v: 'Руководитель', s: 5 }, { v: 'Иванов', s: 5 }, { v: 'Бухгалтер', s: 5 }, { v: 'Петров', s: 5 }, { v: 'Менеджер', s: 5 }, { v: 'Сидоров', s: 5 }],
    ] },
  ]);
  const str = buf.toString('utf8');
  assert.ok(str.includes('Коммерческое предложение № 1 от 01.01.2026'), 'заголовок документа');
  assert.ok(str.includes('Итого с НДС:'), 'итог');
  assert.ok(str.includes('Руководитель'), 'подпись');
  assert.ok(str.includes('mergeCells'), 'объединения для заголовка и итогов');
});

console.log('\nALL XLSX EXPORT TESTS PASSED (' + n + ')');
