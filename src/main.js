/* =====================================================================
   Основной процесс приложения «Помощник по КП».
   - открывает и хранит окно,
   - хранит данные в файле рядом с программой,
   - открывает PDF-счета и сохраняет КП в PDF без диалога печати.
   ===================================================================== */
const { app, BrowserWindow, ipcMain, dialog, shell, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

const isDev = !app.isPackaged && process.env.KP_DEV === '1';

/* ---------- Хранилище ---------- */
let storeFile = null;

function dataDir() {
  // в инсталляции/портативной сборке — рядом с приложением; в разработке — в профилях
  try {
    return path.join(app.getPath('userData'), 'kp-data');
  } catch (e) {
    return path.join(process.cwd(), 'kp-data');
  }
}

function storeLoad() {
  if (!storeFile) {
    const dir = dataDir();
    fs.mkdirSync(dir, { recursive: true });
    storeFile = path.join(dir, 'store.json');
  }
  try {
    return JSON.parse(fs.readFileSync(storeFile, 'utf8'));
  } catch (e) {
    return {};
  }
}

function storeSave(obj) {
  if (!storeFile) {
    const dir = dataDir();
    fs.mkdirSync(dir, { recursive: true });
    storeFile = path.join(dir, 'store.json');
  }
  const tmp = storeFile + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2), 'utf8');
  fs.renameSync(tmp, storeFile);
}

ipcMain.handle('store:get', (e, key) => {
  const data = storeLoad();
  return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
});

ipcMain.handle('store:set', (e, key, value) => {
  const data = storeLoad();
  data[key] = value;
  storeSave(data);
  return true;
});

/* ---------- Сохранение файлов ---------- */
ipcMain.handle('save-file', async (e, filename, content) => {
  const ext = path.extname(filename).replace(/^\./, '').toLowerCase();
  const { canceled, filePath } = await dialog.showSaveDialog({
    title: 'Сохранить файл',
    defaultPath: filename,
    filters: ext ? [{ name: 'Файл', extensions: [ext] }] : [{ name: 'Любой файл', extensions: ['*'] }],
  });
  if (canceled || !filePath) return { canceled: true };
  fs.writeFileSync(filePath, content, 'utf8');
  shell.showItemInFolder(filePath);
  return { canceled: false, filePath };
});

/* ---------- Открытие PDF-счета ---------- */
ipcMain.handle('pick-pdf', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    title: 'Счет для заполнения (PDF)',
    properties: ['openFile'],
    filters: [{ name: 'PDF', extensions: ['pdf'] }, { name: 'Любой файл', extensions: ['*'] }],
  });
  if (canceled || !filePaths.length) return { canceled: true, text: '', filePath: '' };
  const filePath = filePaths[0];
  let text = '';
  try {
    text = extractText(filePath);
  } catch (err) {
    text = '';
  }
  return { canceled: false, text, filePath };
});

/* извлекаем текст из PDF без сторонних зависимостей: разбираем
   FlateDecode-потоки страниц и берём текстовые операторы (Tj/TJ).
   Для текстовых PDF достаточно; сканированные счета не читаем. */
function extractText(filePath) {
  const raw = fs.readFileSync(filePath);
  const bytes = new Uint8Array(raw);
  const out = [];
  // найти все потоки, декодировать zlib-компрессию и вычить строки
  const streams = [];
  let i = 0;
  while (i < bytes.length) {
    const idx = indexOf(bytes, 'stream', i);
    if (idx < 0) break;
    let s = idx + 6;
    if (bytes[s] === 0x0d && bytes[s + 1] === 0x0a) s += 2;
    else if (bytes[s] === 0x0a) s += 1;
    let e = indexOf(bytes, 'endstream', s);
    if (e < 0) break;
    streams.push(bytes.subarray(s, e));
    i = e + 9;
  }
  for (const st of streams) {
    let data;
    try {
      // zlib: 0x78 заголовок
      if (st[0] === 0x78 || st[0] === 0x1f && st[1] === 0x8b) data = inflate(st);
      else data = st;
    } catch (e) {
      continue;
    }
    if (!data) continue;
    // взять содержимое скобок ( ) и убрать escape
    const text = readPdfStrings(data);
    if (text) out.push(text);
  }
  const full = out.join('\n');
  return full;
}

function indexOf(bytes, str, from) {
  for (let i = from; i <= bytes.length - str.length; i++) {
    let ok = true;
    for (let j = 0; j < str.length; j++) {
      if (bytes[i + j] !== str.charCodeAt(j)) { ok = false; break; }
    }
    if (ok) return i;
  }
  return -1;
}

function inflate(bytes) {
  const zlib = require('zlib');
  return zlib.inflateSync(Buffer.from(bytes));
}

function readPdfStrings(data) {
  const s = Buffer.from(data).toString('latin1');
  const parts = [];
  let depth = 0, start = -1;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '(') { depth++; if (depth === 1) start = i + 1; }
    else if (c === ')') {
      depth--;
      if (depth === 0 && start > 0) {
        parts.push(unEscape(s.slice(start, i)));
        start = -1;
      }
    } else if (c === '<' && depth === 0) {
      // hex-строка: до пары закрывающих < >
      let j = i + 1;
      while (j < s.length && s[j] !== '>') j++;
      parts.push(decodeHexString(s.slice(i + 1, j)));
      i = j;
    }
  }
  return parts.filter(x => x && x.trim()).join('\n');
}

/* hex-строка: пары байт. Декодируем как UTF-16BE, если результат состоит
   из печатных символов и знаков препинации; иначе — побайтово в latin1. */
function decodeHexString(hex) {
  const clean = hex.replace(/[^0-9a-fA-F]/g, '');
  if (clean.length < 2) return '';
  const bytes = [];
  for (let i = 0; i + 1 < clean.length; i += 2) {
    bytes.push(parseInt(clean.slice(i, i + 2), 16));
  }
  let utf16 = '';
  for (let i = 0; i + 1 < bytes.length; i += 2) {
    utf16 += String.fromCharCode((bytes[i] << 8) | bytes[i + 1]);
  }
  const printable = s => {
    let good = 0;
    for (const ch of s) {
      if (ch === '\n' || ch === '\r' || ch === '\t' || ch === ' ') good++;
      else if (ch.codePointAt(0) >= 0x20 && ch.codePointAt(0) !== 0x7f) good++;
    }
    return s.length ? good / s.length : 0;
  };
  return printable(utf16) >= 0.9 ? utf16 : Buffer.from(bytes).toString('latin1');
}

function unEscape(s) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\') {
      const n = s[i + 1];
      if (n === '(' || n === ')' || n === '\\') { out += n; i++; }
      else if (n === 'n') { out += '\n'; i++; }
      else if (n === 'r') { out += '\r'; i++; }
      else if (n === 't') { out += '\t'; i++; }
      else if (n === '0' || (n >= '0' && n <= '7')) {
        const hex = s.slice(i + 1, i + 3).match(/^[0-7]{1,3}/);
        out += String.fromCharCode(parseInt(hex ? hex[0] : n, 8));
        i += (hex ? hex[0].length : 1) + 1;
      } else { out += n; i++; }
    } else out += s[i];
  }
  return out;
}

/* ---------- PDF из готового документа ---------- */
ipcMain.handle('print-to-pdf', async (e, html, suggestedName) => {
  const win = new BrowserWindow({
    show: false,
    webPreferences: { offscreen: false, contextIsolation: true },
  });
  try {
    await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
    const { canceled, filePath } = await dialog.showSaveDialog({
      title: 'Сохранить КП в PDF',
      defaultPath: suggestedName,
      filters: [{ name: 'PDF', extensions: ['pdf'] }],
    });
    if (canceled || !filePath) return { canceled: true };
    const data = await win.webContents.printToPDF({
      pageSize: { width: 595.28, height: 841.89 }, // A4 в пунктах
      printBackground: true,
      margins: { top: 0.47, bottom: 0.47, left: 0.55, right: 0.55 }, // ~12/14 мм
    });
    fs.writeFileSync(filePath, data);
    shell.showItemInFolder(filePath);
    return { canceled: false, filePath };
  } finally {
    win.destroy();
  }
});

/* ---------- Буфер обмена и внешний браузер ---------- */
ipcMain.handle('copy-text', (e, text) => {
  const { clipboard } = require('electron');
  clipboard.writeText(String(text));
  return true;
});

ipcMain.handle('open-external', (e, url) => {
  if (typeof url === 'string' && /^https?:\/\//i.test(url)) shell.openExternal(url);
  return true;
});

/* ---------- Экспорт в XLSX (Excel) ---------- */
/* Минимальный .xlsx: zip (store, без сжатия) + XML. Excel и LibreOffice
   открывают такое файл. Данные — таблицы: массив листов, каждый лист —
   массив рядов, каждый ряд — массив значений (строка/число/пустое). */
ipcMain.handle('export-xlsx', async (e, filename, sheets) => {
  const data = buildXlsx(sheets);
  const { canceled, filePath } = await dialog.showSaveDialog({
    title: 'Сохранить в Excel',
    defaultPath: filename,
    filters: [{ name: 'Excel', extensions: ['xlsx'] }],
  });
  if (canceled || !filePath) return { canceled: true };
  fs.writeFileSync(filePath, data);
  shell.showItemInFolder(filePath);
  return { canceled: false, filePath };
});

function buildXlsx(sheets) {
  const arr = Array.isArray(sheets) ? sheets : [sheets];
  const parts = [];
  // [Content_Types].xml
  parts.push(['[Content_Types].xml',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
    '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
    '</Types>']);
  parts.push(['_rels/.rels',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
    '</Relationships>']);
  parts.push(['xl/workbook.xml',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
    '<sheets><sheet name="' + escXml(arr[0].name || 'Лист1') + '" sheetId="1" r:id="rId1"/></sheets></workbook>']);
  parts.push(['xl/_rels/workbook.xml.rels',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
    '</Relationships>']);

  const rowsXml = arr[0].rows.map((row, ri) => {
    const cells = row.map((val, ci) => {
      const ref = colRef(ci) + (ri + 1);
      if (val == null || val === '') return '<c r="' + ref + '"/>';
      if (typeof val === 'number' && Number.isFinite(val)) {
        return '<c r="' + ref + '"><v>' + val + '</v></c>';
      }
      return '<c r="' + ref + '" t="inlineStr"><is><t xml:space="preserve">' + escXml(String(val)) + '</t></is></c>';
    }).join('');
    return '<row r="' + (ri + 1) + '">' + cells + '</row>';
  }).join('');
  parts.push(['xl/worksheets/sheet1.xml',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<sheetData>' + rowsXml + '</sheetData></worksheet>']);

  return zipStore(parts.map(p => [p[0], Buffer.from(p[1], 'utf8')]));
}

function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function colRef(n) {
  let s = '';
  n += 1;
  while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
  return s;
}
/* zip-архив без сжатия (store): локальные заголовки + центральная directory */
function zipStore(files) {
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const [name, data] of files) {
    const nameBuf = Buffer.from(name, 'utf8');
    const crc = crc32(data);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);       // version
    lh.writeUInt16LE(0, 6);        // flags
    lh.writeUInt16LE(0, 8);        // method = store
    lh.writeUInt16LE(0, 10); lh.writeUInt16LE(0, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(data.length, 18);
    lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);
    chunks.push(lh, nameBuf, data);

    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0, 8); ch.writeUInt16LE(0, 10);
    ch.writeUInt16LE(0, 12); ch.writeUInt16LE(0, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(data.length, 20);
    ch.writeUInt32LE(data.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt16LE(0, 30); ch.writeUInt16LE(0, 32); ch.writeUInt16LE(0, 34);
    ch.writeUInt16LE(0, 36); ch.writeUInt32LE(0, 38);
    ch.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([ch, nameBuf]));
    offset += 30 + nameBuf.length + data.length;
  }
  const cd = Buffer.concat(central);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4); eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(cd.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  return Buffer.concat([Buffer.concat(chunks), cd, eocd]);
}
function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (~c) >>> 0;
}

/* ---------- Выбор изображения для распознавания ---------- */
ipcMain.handle('pick-image', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    title: 'Фото или скан счёта для распознавания',
    properties: ['openFile'],
    filters: [{
      name: 'Изображения',
      extensions: ['png', 'jpg', 'jpeg', 'bmp', 'tif', 'tiff', 'webp'],
    }, { name: 'Любой файл', extensions: ['*'] }],
  });
  if (canceled || !filePaths.length) return { canceled: true };
  return { canceled: false, filePath: filePaths[0] };
});

/* ---------- Распознавание текста на изображениях (OCR) ---------- */
/* Фото/скан счёта → текст → затем parseInvoiceText. Работает локально,
   без интернета, через Tesseract.js (ядро и языки в assets/ocr). */
ipcMain.handle('ocr-image', async (e, filePath) => {
  try {
    const raw = fs.readFileSync(filePath);
    const { recognizeImage } = require('./ocr.js');
    const result = await recognizeImage(raw, 'image');
    return { canceled: false, text: result.text, confidence: result.confidence };
  } catch (err) {
    return { canceled: false, text: '', confidence: 0, error: err.message };
  }
});

/* =====================================================================
   Чтение XLSX (Excel): распаковка zip + разбор XML.
   Без сторонних зависимостей. Возвращает массив рядов, каждый ряд —
   массив значений клеток (строки/числа/пустое).
   ===================================================================== */
const zlib = require('zlib');

function readZip(buf) {
  // Сканируем локальные заголовки файлов (подходит для большинства zip)
  // Локальный заголовок: sig(4) ver(2) flags(2) method(2) time(2) date(2)
  //   crc(4) compSize(4) uncompSize(4) nameLen(2) extraLen(2) name...
  const files = new Map();
  let i = 0;
  while (i + 4 <= buf.length) {
    if (buf.readUInt32LE(i) !== 0x04034b50) break;       // local file header
    const method = buf.readUInt16LE(i + 8);
    const compSize = buf.readUInt32LE(i + 18);
    const nameLen = buf.readUInt16LE(i + 26);
    const extraLen = buf.readUInt16LE(i + 28);
    const name = buf.slice(i + 30, i + 30 + nameLen).toString('utf8');
    const dataStart = i + 30 + nameLen + extraLen;
    const data = buf.slice(dataStart, dataStart + compSize);
    let content;
    try {
      content = method === 8 ? zlib.inflateRawSync(data) : data;
    } catch (e) {
      content = data;
    }
    files.set(name, content);
    i = dataStart + compSize;
  }
  return files;
}

function xmlText(s) {
  return s.replace(/<[^>]+>/g, '');
}

function parseSharedStrings(xml) {
  if (!xml) return [];
  const out = [];
  const re = /<si\b[^>]*>([\s\S]*?)<\/si>/g;
  let m;
  while ((m = re.exec(xml))) {
    // собрать все <t> в si (может быть несколько для rich text)
    const parts = [];
    const tre = /<t\b[^>]*>([\s\S]*?)<\/t>/g;
    let t;
    while ((t = tre.exec(m[1]))) parts.push(xmlText(t[1]));
    out.push(parts.join(''));
  }
  return out;
}

function colToIndex(ref) {
  const m = /^([A-Z]+)/.exec(ref);
  if (!m) return 0;
  let n = 0;
  for (const ch of m[1]) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}

function parseSheet(xml, shared) {
  const rows = [];
  const rowRe = /<row\b[^>]*>([\s\S]*?)<\/row>/g;
  let rm;
  while ((rm = rowRe.exec(xml))) {
    const cells = [];
    const cellRe = /<c\b([^>]*)>([\s\S]*?)<\/c>/g;
    let cm;
    while ((cm = cellRe.exec(rm[1]))) {
      const attrs = cm[1];
      const body = cm[2];
      const refM = /r="([A-Z]+\d+)"/.exec(attrs);
      const typeM = /t="([^"]+)"/.exec(attrs);
      const type = typeM ? typeM[1] : 'n';
      let val = '';
      const vM = /<v\b[^>]*>([\s\S]*?)<\/v>/.exec(body);
      const isM = /<is\b[^>]*>([\s\S]*?)<\/is>/.exec(body);
      if (type === 's' && vM) {
        val = shared[parseInt(vM[1], 10)] != null ? shared[parseInt(vM[1], 10)] : '';
      } else if (type === 'inlineStr' && isM) {
        val = xmlText(isM[1]);
      } else if (vM) {
        val = xmlText(vM[1]);
      }
      const idx = refM ? colToIndex(refM[1]) : cells.length;
      cells[idx] = val;
    }
    rows.push(cells);
  }
  return rows;
}

function readXlsx(filePath) {
  const buf = fs.readFileSync(filePath);
  const zip = readZip(buf);
  let shared = [];
  let sheetName = 'xl/worksheets/sheet1.xml';
  if (zip.has('xl/sharedStrings.xml')) shared = parseSharedStrings(zip.get('xl/sharedStrings.xml').toString('utf8'));
  // найти первый лист (sheet1, иначе первый по порядку)
  if (!zip.has(sheetName)) {
    const sheets = Array.from(zip.keys()).filter(k => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort();
    if (sheets.length) sheetName = sheets[0];
  }
  if (!zip.has(sheetName)) throw new Error('В файле нет листов');
  return parseSheet(zip.get(sheetName).toString('utf8'), shared);
}

/* ---------- Загрузка файла (PDF / Excel / CSV) ---------- */
ipcMain.handle('pick-file', async (e, kind) => {
  const isExcel = kind === 'excel';
  const filters = isExcel
    ? [{ name: 'Excel и CSV', extensions: ['xlsx', 'csv'] }, { name: 'Любой файл', extensions: ['*'] }]
    : [{ name: 'PDF', extensions: ['pdf'] }, { name: 'Любой файл', extensions: ['*'] }];
  const { canceled, filePaths } = await dialog.showOpenDialog({
    title: isExcel ? 'Загрузить КП из Excel' : 'Загрузить счёт из PDF',
    properties: ['openFile'],
    filters,
  });
  if (canceled || !filePaths.length) return { canceled: true };
  const filePath = filePaths[0];
  const ext = path.extname(filePath).toLowerCase();
  try {
    if (isExcel) {
      if (ext === '.csv') {
        return { canceled: false, filePath, kind: 'csv', text: fs.readFileSync(filePath, 'utf8') };
      }
      if (ext === '.xlsx') {
        const rows = readXlsx(filePath);
        return { canceled: false, filePath, kind: 'xlsx', rows };
      }
      // неизвестный расширение — попробуем как csv
      return { canceled: false, filePath, kind: 'csv', text: fs.readFileSync(filePath, 'utf8') };
    }
    // PDF
    const text = extractText(filePath);
    return { canceled: false, filePath, kind: 'pdf', text };
  } catch (err) {
    return { canceled: false, filePath, kind: 'error', error: err.message };
  }
});

/* ---------- Окно ---------- */
let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1320,
    height: 880,
    minWidth: 1024,
    minHeight: 700,
    title: 'Помощник по КП',
    backgroundColor: '#eef1f5',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });
  mainWindow.setMenuBarVisibility(false);
  if (isDev) {
    mainWindow.loadURL('http://127.0.0.1:8000/src/renderer/index.html');
  } else {
    mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  }
  // внешние ссылки (Google Sheets и т.п.) открываются в системе, а не в приложении
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  mainWindow.on('closed', () => { mainWindow = null; });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
