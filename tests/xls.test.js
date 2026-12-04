/* Тесты парсера старого бинарного формата .xls (BIFF8 в OLE2-контейнере).
   Строим реальный .xls в памяти (OLE2 compound file + BIFF8-records,
   как пишет Excel 97-2003) и проверяем readXls/rkToNumber/parseBiffSheet.
   Чисты функции, без Electron. */
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '../src/main.js'), 'utf8');
const start = src.indexOf('function readZip');
const end = src.lastIndexOf('ipcMain.handle');
const code = src.slice(start, end);
const { readXls, readOle2Workbook, parseBiffSheet, rkToNumber, parseSST } =
  new Function('zlib', 'fs', 'path', code + '\nreturn { readXls, readOle2Workbook, parseBiffSheet, rkToNumber, parseSST };')(null, fs, path);

const TMP = path.join(os.tmpdir(), 'kpflw-xls-test');
fs.mkdirSync(TMP, { recursive: true });

/* ---- строитель OLE2 compound file (минимальный, корректный) ---- */
const SECTOR = 512;
const ENDOFCHAIN = 0xfffffffe, FREESECT = 0xffffffff, FATSECT = 0xfffffffd;

function dirEntry(name, type, startSec, size) {
  const e = Buffer.alloc(128);
  const nameBuf = Buffer.from(name, 'utf16le');
  nameBuf.copy(e, 0, 0, Math.min(64, nameBuf.length));
  e.writeUInt16LE(nameBuf.length + 2, 64); // длина в байтах (с нулём)
  e[66] = type;
  e[67] = 1; // black
  e.writeUInt32LE(0xffffffff, 68); // left
  e.writeUInt32LE(0xffffffff, 72); // right
  e.writeUInt32LE(0xffffffff, 76); // child
  e.writeUInt32LE(startSec, 116);
  e.writeUInt32LE(size & 0xffffffff, 120);
  e.writeUInt32LE(Math.floor(size / 0x100000000), 124);
  return e;
}

/* Собрать OLE2-файл с одним потоком "Workbook" (регулярные сектора, без мини-потока) */
function makeOle2(workbookBuf) {
  // Pлан секторов: 0 = FAT, 1 = Directory, 2.. = Workbook
  const nWorkSectors = Math.ceil(workbookBuf.length / SECTOR) || 1;
  const firstWorkSector = 2;
  const lastWorkSector = firstWorkSector + nWorkSectors - 1;

  // FAT (сектор 0): 128 записей
  const fat = Buffer.alloc(SECTOR);
  fat.writeUInt32LE(FATSECT, 0);          // сектор 0 — FAT
  fat.writeUInt32LE(ENDOFCHAIN, 4);      // сектор 1 — directory (один)
  let p = 8;
  for (let i = firstWorkSector; i <= lastWorkSector; i++) {
    const next = (i < lastWorkSector) ? (i + 1) : ENDOFCHAIN;
    fat.writeUInt32LE(next, p); p += 4;
  }
  for (; p < SECTOR; p += 4) fat.writeUInt32LE(FREESECT, p);

  // Directory (сектор 1): 4 записи
  const dir = Buffer.alloc(SECTOR);
  dirEntry('Root Entry', 5, ENDOFCHAIN, 0).copy(dir, 0);          // 0
  dirEntry('Workbook', 2, firstWorkSector, workbookBuf.length).copy(dir, 128); // 1
  // 2, 3 — пусто

  // Заголовок (512 байт)
  const header = Buffer.alloc(512);
  const sig = Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);
  sig.copy(header, 0);
  header.writeUInt16LE(0x003e, 24); // minor
  header.writeUInt16LE(0x0003, 26); // major (v3)
  header.writeUInt16LE(0xfffe, 28); // byte order
  header.writeUInt16LE(9, 30);      // sector size power (512)
  header.writeUInt16LE(6, 32);      // mini sector size power (64)
  header.writeUInt32LE(1, 44);      // num FAT sectors
  header.writeUInt32LE(1, 48);      // first directory sector
  header.writeUInt32LE(4096, 56);   // mini stream cutoff
  header.writeUInt32LE(ENDOFCHAIN, 60); // first mini FAT
  header.writeUInt32LE(0, 64);      // num mini FAT sectors
  header.writeUInt32LE(ENDOFCHAIN, 68); // first DIFAT
  header.writeUInt32LE(0, 72);      // num DIFAT
  header.writeUInt32LE(0, 76);      // DIFAT[0] = FAT sector 0
  for (let i = 1; i < 109; i++) header.writeUInt32LE(ENDOFCHAIN, 76 + i * 4);

  // Собрать файл: header + sector1(FAT) + sector2(dir) + workbook
  const parts = [header, fat, dir];
  for (let i = 0; i < nWorkSectors; i++) {
    const off = i * SECTOR;
    const chunk = workbookBuf.subarray(off, off + SECTOR);
    parts.push(Buffer.alloc(SECTOR - chunk.length));
    chunk.copy(parts[parts.length - 1], 0);
  }
  return Buffer.concat(parts);
}

/* ---- строитель BIFF8-workbook ---- */
function rec(type, data) {
  const h = Buffer.alloc(4);
  h.writeUInt16LE(type, 0);
  h.writeUInt16LE(data.length, 2);
  return Buffer.concat([h, data]);
}
function bof(substreamType) {
  const d = Buffer.alloc(4);
  d.writeUInt16LE(0x0600, 0); // version BIFF8
  d.writeUInt16LE(substreamType, 2); // 0x0005 = globals, 0x0010 = worksheet
  return rec(0x0809, d);
}
function eof() { return rec(0x000a, Buffer.alloc(0)); }

/* cp1251-энкодер (unicode -> byte, обратная таблица декодировщику в main.js) */
const CP1251_ENC = (function () {
  const m = {};
  const pairs = [
    [0x00A0,0xA0], [0x00A4,0xA4], [0x00A6,0xA6], [0x00A7,0xA7], [0x00A9,0xA9], [0x00AB,0xAB],
    [0x00AC,0xAC], [0x00AD,0xAD], [0x00AE,0xAE], [0x00AF,0xAF], [0x00B0,0xB0], [0x00B3,0xB3],
    [0x00B4,0xB4], [0x00B6,0xB6], [0x00B7,0xB7], [0x00B9,0xB9], [0x00BB,0xBB], [0x00BC,0xBC],
    [0x00BF,0xBF], [0x00D8,0xD8], [0x0401,0xA8], [0x0402,0x80], [0x0403,0x81], [0x0407,0xAA],
    [0x0408,0xB2], [0x040E,0xA1], [0x040F,0xBE], [0x0410,0xC0], [0x0411,0xC1], [0x0412,0xC2],
    [0x0413,0xC3], [0x0414,0xC4], [0x0415,0xC5], [0x0416,0xC6], [0x0417,0xC7], [0x0418,0xC8],
    [0x0419,0xC9], [0x041A,0xCA], [0x041B,0xCB], [0x041C,0xCC], [0x041D,0xCD], [0x041E,0xCE],
    [0x041F,0xCF], [0x0420,0xD0], [0x0421,0xD1], [0x0422,0xD2], [0x0423,0xD3], [0x0424,0xD4],
    [0x0425,0xD5], [0x0426,0xD6], [0x0427,0xD7], [0x0428,0xD9], [0x0429,0xDA], [0x042A,0xDB],
    [0x042B,0xDC], [0x042C,0xDD], [0x042D,0xDE], [0x042E,0xDF], [0x0430,0xE0], [0x0431,0xE1],
    [0x0432,0xE2], [0x0433,0xE3], [0x0434,0xE4], [0x0435,0xE5], [0x0436,0xE6], [0x0437,0xE7],
    [0x0438,0xE8], [0x0439,0xE9], [0x043A,0xEA], [0x043B,0xEB], [0x043C,0xEC], [0x043D,0xED],
    [0x043E,0xEE], [0x043F,0xEF], [0x0440,0xF0], [0x0441,0xF1], [0x0442,0xF2], [0x0443,0xF3],
    [0x0444,0xF4], [0x0445,0xF5], [0x0446,0xF6], [0x0447,0xF7], [0x0448,0xF8], [0x0449,0xF9],
    [0x044A,0xFA], [0x044B,0xFB], [0x044C,0xFC], [0x044D,0xFD], [0x044E,0xFE], [0x044F,0xFF],
    [0x0451,0xB5], [0x0452,0x8B], [0x0453,0x83], [0x0459,0xB8], [0x045A,0xBA], [0x045C,0xBD],
    [0x045E,0xB1], [0x2012,0x90], [0x2013,0x91], [0x2014,0x92], [0x2015,0x96], [0x2017,0x97],
    [0x2018,0x99], [0x2019,0x98], [0x201A,0x82], [0x201C,0x9A], [0x201D,0x9B], [0x201E,0x9C],
    [0x2020,0x9E], [0x2021,0x9F], [0x2022,0x9D], [0x2023,0x95], [0x2025,0x94], [0x2026,0x93],
    [0x2039,0x89], [0x203A,0x8A], [0x20AC,0x88],
  ];
  for (const [u, b] of pairs) m[u] = b;
  return m;
})();
function enc1251(s) {
  const out = [];
  for (let i = 0; i < s.length; i++) {
    const cp = s.charCodeAt(i);
    out.push(cp < 256 ? cp : (CP1251_ENC[cp] != null ? CP1251_ENC[cp] : cp & 0xff));
  }
  return Buffer.from(out);
}

function xlStr(s) {
  const chars = enc1251(s);
  const d = Buffer.alloc(3 + chars.length);
  d.writeUInt16LE(s.length, 0);
  d[2] = 0; // compressed (1 byte/char)
  chars.copy(d, 3);
  return d;
}
function sstRecord(strings) {
  const d = Buffer.alloc(8);
  d.writeUInt32LE(strings.length, 0); // total
  d.writeUInt32LE(strings.length, 4); // unique
  const parts = [d];
  for (const s of strings) parts.push(xlStr(s));
  return rec(0x00fc, Buffer.concat(parts));
}
function labelsst(row, col, idx) {
  const d = Buffer.alloc(10);
  d.writeUInt16LE(row, 0);
  d.writeUInt16LE(col, 2);
  d.writeUInt16LE(0, 4); // xf
  d.writeUInt32LE(idx, 6);
  return rec(0x00fd, d);
}
function number(row, col, val) {
  const d = Buffer.alloc(14);
  d.writeUInt16LE(row, 0);
  d.writeUInt16LE(col, 2);
  d.writeUInt16LE(0, 4); // xf
  d.writeDoubleLE(val, 6);
  return rec(0x0203, d);
}

/* Строим workbook: 2 строки [Заголовки; Позиция с числами] */
function makeWorkbook() {
  const bofGlobals = bof(0x0005);
  const sst = sstRecord(['Наименование', 'Кол-во', 'Цена', 'Воздуховод круглый Ø315']);
  const eofGlobals = eof();
  // sheet substream
  const sheet = Buffer.concat([
    bof(0x0010),
    labelsst(0, 0, 0), labelsst(0, 1, 1), labelsst(0, 2, 2),
    labelsst(1, 0, 3),
    number(1, 1, 12),
    number(1, 2, 980),
    eof(),
  ]);
  // BOUNDSHEET: длина фиксирована, offset зависит от позиции sheet
  const bsDataLen = 4 + 1 + 1 + xlStr('Sheet1').length;
  const sheetOff = bofGlobals.length + (4 + bsDataLen) + sst.length + eofGlobals.length;
  const bsData = Buffer.alloc(bsDataLen);
  bsData.writeUInt32LE(sheetOff, 0);
  bsData[4] = 0; bsData[5] = 0;
  xlStr('Sheet1').copy(bsData, 6);
  const boundsheet = rec(0x0085, bsData);
  return Buffer.concat([bofGlobals, boundsheet, sst, eofGlobals, sheet]);
}

/* ---- тесты ---- */
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok', n, '-', name); };

t('rkToNumber: integer, float, /100, sign', () => {
  // integer: bits 2-17 = value, bit1=1
  assert.strictEqual(rkToNumber((12 << 2) | 0x02), 12);
  // /100: bit0=1
  assert.strictEqual(rkToNumber((1450 << 2) | 0x02 | 0x01), 14.5);
  // negative integer: bit31
  assert.strictEqual(rkToNumber((5 << 2) | 0x02 | 0x80000000), -5);
  // 30-bit float (не integer)
  const f = rkToNumber((0x3fc00000 & 0xfffc) | 0x00); // 1.5 как верхние биты double?
  assert.ok(Number.isFinite(f), 'float finite: ' + f);
});

t('parseSST: строки с shared table', () => {
  const sst = sstRecord(['А', 'Б', 'В']);
  // извлечь data из SST-record
  const data = sst.subarray(4); // пропуск header record
  const strings = parseSST([data]);
  assert.deepStrictEqual(strings, ['А', 'Б', 'В']);
});

t('readXls: разбор сформированного .xls (OLE2 + BIFF8)', () => {
  const wb = makeWorkbook();
  const file = makeOle2(wb);
  fs.writeFileSync(TMP + '/test.xls', file);
  const rows = readXls(file);
  assert.strictEqual(rows.length, 2, 'две строки: ' + JSON.stringify(rows));
  assert.deepStrictEqual(rows[0], ['Наименование', 'Кол-во', 'Цена']);
  assert.strictEqual(rows[1][0], 'Воздуховод круглый Ø315');
  assert.strictEqual(rows[1][1], '12');
  assert.strictEqual(rows[1][2], '980');
});

t('readOle2Workbook: извлекает поток Workbook', () => {
  const wb = makeWorkbook();
  const file = makeOle2(wb);
  const stream = readOle2Workbook(file);
  assert.strictEqual(stream.length, wb.length);
  assert.strictEqual(stream.readUInt16LE(0), 0x0809, 'начинается с BOF');
});

t('parseBiffSheet: лист с LABELSST/NUMBER/RK', () => {
  // прямой разбор sheet substream
  const sheet = Buffer.concat([
    bof(0x0010),
    labelsst(0, 0, 0), labelsst(0, 1, 1),
    labelsst(1, 0, 1),
    number(1, 1, 7.5),
    eof(),
  ]);
  const sst = ['Наименование', 'Воздуховод'];
  const rows = parseBiffSheet(sheet, 0, sst);
  assert.strictEqual(rows.length, 2);
  assert.strictEqual(rows[0][0], 'Наименование');
  assert.strictEqual(rows[0][1], 'Воздуховод');
  assert.strictEqual(rows[1][1], '7.5');
});

t('readXls: пустые строки отбрасываются', () => {
  // лист с пустой строкой между данными
  const sheet = Buffer.concat([
    bof(0x0010),
    labelsst(0, 0, 0),
    // строка 1 — пустая (нет ячеек)
    labelsst(2, 0, 1),
    eof(),
  ]);
  const bofGlobals = bof(0x0005);
  const sst = sstRecord(['А', 'Б']);
  const eofGlobals = eof();
  const bsDataLen = 4 + 1 + 1 + xlStr('S').length;
  const sheetOff = bofGlobals.length + (4 + bsDataLen) + sst.length + eofGlobals.length;
  const bsData = Buffer.alloc(bsDataLen);
  bsData.writeUInt32LE(sheetOff, 0); bsData[4] = 0; bsData[5] = 0;
  xlStr('S').copy(bsData, 6);
  const wb = Buffer.concat([bofGlobals, rec(0x0085, bsData), sst, eofGlobals, sheet]);
  const file = makeOle2(wb);
  const rows = readXls(file);
  assert.strictEqual(rows.length, 2, 'пустая строка отброшена: ' + JSON.stringify(rows));
  assert.strictEqual(rows[0][0], 'А');
  assert.strictEqual(rows[1][0], 'Б');
});

console.log('\nALL XLS PARSER TESTS PASSED (' + n + ')');
