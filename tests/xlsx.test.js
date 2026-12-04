/* Тесты парсера .xlsx (readXlsx/parseSheet/parseSharedStrings/readZip)
   из src/main.js — чистые функции, без Electron.
   Используем сгенерированные в памяти xlsx-файлы (как пишет Excel). */
const assert = require('assert');
const zlib = require('zlib');
const fs = require('fs');
const os = require('os');
const path = require('path');

const TMP = path.join(os.tmpdir(), 'kpflw-xlsx-test');
fs.mkdirSync(TMP, { recursive: true });

// Вырезаем нужные функции из main.js и запускаем их как модуль
const src = fs.readFileSync(path.join(__dirname, '../src/main.js'), 'utf8');
const start = src.indexOf('function readZip');
const end = src.lastIndexOf('ipcMain.handle');
const code = src.slice(start, end);
const { readXlsx, parseSheet, parseSharedStrings, detectFormat } = new Function('zlib', 'fs', 'path', code + '\nreturn { readXlsx, parseSheet, parseSharedStrings, detectFormat };')(zlib, fs, path);

/* ---- генератор zip/xlsx (то же, что Excel записывает) ---- */
function crc32(buf) {
  let c, crc = 0xffffffff;
  const table = [];
  for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; table[n] = c; }
  for (let i = 0; i < buf.length; i++) crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}
function makeZip(files) {
  const parts = []; const central = []; let offset = 0;
  for (const [name, content] of files) {
    const comp = zlib.deflateRawSync(content);
    const nameBuf = Buffer.from(name, 'utf8');
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6); local.writeUInt16LE(8, 8);
    local.writeUInt16LE(0, 10); local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc32(content), 14);
    local.writeUInt32LE(comp.length, 18); local.writeUInt32LE(content.length, 22);
    local.writeUInt16LE(nameBuf.length, 26); local.writeUInt16LE(0, 28);
    parts.push(local, nameBuf, comp);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8); cen.writeUInt16LE(8, 10);
    cen.writeUInt16LE(0, 12); cen.writeUInt16LE(0, 14);
    cen.writeUInt32LE(crc32(content), 16);
    cen.writeUInt32LE(comp.length, 20); cen.writeUInt32LE(content.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28); cen.writeUInt16LE(0, 30); cen.writeUInt16LE(0, 32);
    cen.writeUInt16LE(0, 34); cen.writeUInt16LE(0, 36);
    cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBuf);
    offset += local.length + nameBuf.length + comp.length;
  }
  const cdSize = central.reduce((s, b) => s + b.length, 0);
  const endBuf = Buffer.alloc(22);
  endBuf.writeUInt32LE(0x06054b50, 0);
  endBuf.writeUInt16LE(files.length, 8); endBuf.writeUInt16LE(files.length, 10);
  endBuf.writeUInt32LE(cdSize, 12); endBuf.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, ...central, endBuf]);
}
function makeXlsx(sheetXml, sharedStrings) {
  const ssXml = sharedStrings && sharedStrings.length
    ? '<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="' + sharedStrings.length + '" uniqueCount="' + sharedStrings.length + '">' +
      sharedStrings.map(s => '<si><t>' + s + '</t></si>').join('') + '</sst>'
    : '<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"/>';
  return makeZip([
    ['[Content_Types].xml', '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>'],
    ['xl/workbook.xml', '<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheets><sheet name="Лист1" sheetId="1" r:id="rId1" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/></sheets></workbook>'],
    ['xl/sharedStrings.xml', ssXml],
    ['xl/worksheets/sheet1.xml', sheetXml],
  ]);
}

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok', n, '-', name); };

t('xlsx: читает строки с shared strings и числами', () => {
  fs.writeFileSync(TMP + '/test-a.xlsx', makeXlsx(
    '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c><c r="C1" t="s"><v>2</v></c></row>' +
    '<row r="2"><c r="A2" t="s"><v>3</v></c><c r="B2"><v>12</v></c><c r="C2"><v>980</v></c></row>' +
    '</sheetData></worksheet>',
    ['Наименование', 'Кол-во', 'Цена', 'Воздуховод круглый Ø315 L=1000', 'шт.']
  ));
  const rows = readXlsx(TMP + '/test-a.xlsx');
  assert.strictEqual(rows.length, 2);
  assert.deepStrictEqual(rows[0], ['Наименование', 'Кол-во', 'Цена']);
  assert.deepStrictEqual(rows[1], ['Воздуховод круглый Ø315 L=1000', '12', '980']);
});

t('xlsx: самозакрывающиеся пустые ячейки не сдвигают столбцы', () => {
  // реальный Excel записывает пустые ячейки как <c r="B1"/> — они не должны
  // «съедать» следующую ячейку
  const sheetXml = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1"/><c r="C1" t="s"><v>1</v></c><c r="D1"><v>980</v></c></row>' +
    '<row r="2"><c r="A2" t="s"><v>2</v></c><c r="B2"/><c r="C2" t="s"><v>1</v></c><c r="D2"><v>1450</v></c></row>' +
    '</sheetData></worksheet>';
  fs.writeFileSync(TMP + '/test-b.xlsx', makeXlsx(sheetXml, ['Воздуховод круглый Ø315', 'шт.', 'Отвод круглый Ø315 90°']));
  const rows = readXlsx(TMP + '/test-b.xlsx');
  assert.strictEqual(rows.length, 2);
  assert.strictEqual(rows[0][0], 'Воздуховод круглый Ø315');
  assert.strictEqual(rows[0][1], '', 'пустая ячейка B1 не должна сдвигать');
  assert.strictEqual(rows[0][2], 'шт.', 'C1 на месте');
  assert.strictEqual(rows[0][3], '980', 'D1 на месте');
  assert.strictEqual(rows[1][0], 'Отвод круглый Ø315 90°');
  assert.strictEqual(rows[1][2], 'шт.');
  assert.strictEqual(rows[1][3], '1450');
});

t('xlsx: формулы — берётся результат <v>', () => {
  const sheetXml = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1"><v>12</v></c><c r="C1"><f>B1*10</f><v>120</v></c></row>' +
    '</sheetData></worksheet>';
  fs.writeFileSync(TMP + '/test-c.xlsx', makeXlsx(sheetXml, ['Воздуховод круглый Ø315']));
  const rows = readXlsx(TMP + '/test-c.xlsx');
  assert.strictEqual(rows[0][2], '120');
});

t('xlsx: inline strings', () => {
  const sheetXml = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="inlineStr"><is><t>Воздуховод круглый Ø315</t></is></c></row>' +
    '</sheetData></worksheet>';
  fs.writeFileSync(TMP + '/test-d.xlsx', makeXlsx(sheetXml, []));
  const rows = readXlsx(TMP + '/test-d.xlsx');
  assert.strictEqual(rows[0][0], 'Воздуховод круглый Ø315');
});

t('xlsx: несколько листов — читается первый', () => {
  const sheet1 = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c></row></sheetData></worksheet>';
  const sheet2 = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c></row></sheetData></worksheet>';
  const buf = makeZip([
    ['[Content_Types].xml', '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>'],
    ['xl/workbook.xml', '<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheets><sheet name="Лист1" sheetId="1" r:id="rId1" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/></sheets></workbook>'],
    ['xl/sharedStrings.xml', '<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><si><t>Воздуховод</t></si></sst>'],
    ['xl/worksheets/sheet1.xml', sheet1],
    ['xl/worksheets/sheet2.xml', sheet2],
  ]);
  fs.writeFileSync(TMP + '/test-e.xlsx', buf);
  const rows = readXlsx(TMP + '/test-e.xlsx');
  assert.strictEqual(rows[0][0], 'Воздуховод');
});

t('xlsx: rich text shared string — собирается текст', () => {
  const rows = parseSharedStrings('<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><si><t>Воздуховод </t><t>круглый Ø315</t></si></sst>');
  assert.strictEqual(rows[0], 'Воздуховод круглый Ø315');
});

t('xlsx: все листы читаются (позиции на втором листе)', () => {
  const sheet1 = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row></sheetData></worksheet>';
  const sheet2 = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1"><v>12</v></c></row></sheetData></worksheet>';
  const buf = makeZip([
    ['[Content_Types].xml', '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>'],
    ['xl/workbook.xml', '<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheets><sheet name="Лист1" sheetId="1" r:id="rId1" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/><sheet name="Лист2" sheetId="2" r:id="rId2" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/></sheets></workbook>'],
    ['xl/sharedStrings.xml', '<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><si><t>Воздуховод круглый Ø315</t></si><si><t>шт.</t></si></sst>'],
    ['xl/worksheets/sheet1.xml', sheet1],
    ['xl/worksheets/sheet2.xml', sheet2],
  ]);
  fs.writeFileSync(TMP + '/test-f.xlsx', buf);
  const rows = readXlsx(TMP + '/test-f.xlsx');
  assert.strictEqual(rows.length, 2, 'строки из обоих листов: ' + JSON.stringify(rows));
  assert.strictEqual(rows[0][0], 'Воздуховод круглый Ø315');
  assert.strictEqual(rows[1][0], 'Воздуховод круглый Ø315');
  assert.strictEqual(rows[1][1], '12', 'число со второго листа');
});

t('xlsx: пустые строки не попадают в выгрузку', () => {
  // пустые строки (все ячейки пустые) между данными — должны быть отброшены,
  // иначе они плодят пустые строки при загрузке таблицы
  const sheetXml = '<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1"><v>10</v></c><c r="C1"><v>1450</v></c></row>' +
    '<row r="2"/>' +
    '<row r="3"><c r="A3"/><c r="B3"/><c r="C3"/></row>' +
    '<row r="4"><c r="A4" t="s"><v>1</v></c><c r="B4"><v>2</v></c><c r="C4"><v>3200</v></c></row>' +
    '</sheetData></worksheet>';
  fs.writeFileSync(TMP + '/test-g.xlsx', makeXlsx(sheetXml, ['Воздуховод прямоугольный 500x300', 'Клапан обратный КО 500x300']));
  const rows = readXlsx(TMP + '/test-g.xlsx');
  assert.strictEqual(rows.length, 2, 'пустые строки отброшены: ' + JSON.stringify(rows));
  assert.deepStrictEqual(rows[0], ['Воздуховод прямоугольный 500x300', '10', '1450']);
  assert.deepStrictEqual(rows[1], ['Клапан обратный КО 500x300', '2', '3200']);
});

t('detectFormat: xlsx (zip) и старый .xls (OLE2) определяются по сигнатуре', () => {
  // xlsx — ZIP-сигнатура PK
  const zipBuf = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x00, 0x00, 0x00, 0x00]);
  assert.strictEqual(detectFormat(zipBuf), 'zip');
  // старый .xls — OLE2 Compound File (D0 CF 11 E0)
  const ole2 = Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);
  assert.strictEqual(detectFormat(ole2), 'ole2');
  // csv / неизвестное
  assert.strictEqual(detectFormat(Buffer.from('name,qty\npipe,10')), 'unknown');
});

t('xlsx: ODS (content.xml) — детальная диагностика «нет листов»', () => {
  // ODS — ZIP-контейнер, но листы в content.xml, не в xl/worksheets/sheetN.xml
  const ods = makeZip([
    ['content.xml', '<?xml version="1.0"?><office:document-content/>'],
    ['META-INF/manifest.xml', '<?xml version="1.0"?><manifest/>'],
    ['styles.xml', '<?xml version="1.0"?><office:document-styles/>'],
  ]);
  fs.writeFileSync(TMP + '/test-ods.ods', ods);
  let msg = '';
  try { readXlsx(TMP + '/test-ods.ods'); } catch (e) { msg = e.message; }
  assert.ok(msg.includes('В файле нет листов'), 'ошибка "нет листов": ' + msg);
  assert.ok(msg.includes('ODS'), 'подсказка об ODS: ' + msg);
  assert.ok(msg.includes('content.xml'), 'название content.xml в диагностике');
});

t('xlsx: двойной ZIP (внутри .xlsx) — детальная диагностика', () => {
  // внешний ZIP содержит файл .xlsx — это двойной архив
  const inner = makeZip([['xl/worksheets/sheet1.xml', '<worksheet/>']]);
  const outer = makeZip([['data.xlsx', inner]]);
  fs.writeFileSync(TMP + '/test-double.zip', outer);
  let msg = '';
  try { readXlsx(TMP + '/test-double.zip'); } catch (e) { msg = e.message; }
  assert.ok(msg.includes('В файле нет листов'), 'ошибка "нет листов": ' + msg);
  assert.ok(msg.includes('двойной ZIP'), 'подсказка о двойном ZIP: ' + msg);
});

t('xlsx: нестандартные worksheets — детальная диагностика', () => {
  // worksheets с неправильным названием (worksheet1.xml вместо sheet1.xml)
  const bad = makeZip([['xl/worksheets/worksheet1.xml', '<worksheet/>']]);
  fs.writeFileSync(TMP + '/test-bad.xlsx', bad);
  let msg = '';
  try { readXlsx(TMP + '/test-bad.xlsx'); } catch (e) { msg = e.message; }
  assert.ok(msg.includes('В файле нет листов'), 'ошибка "нет листов": ' + msg);
  assert.ok(msg.includes('не подходят по названию'), 'подсказка о названии: ' + msg);
});

console.log('\nALL XLSX PARSER TESTS PASSED (' + n + ')');
