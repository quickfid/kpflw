/* =====================================================================
   Основной процесс приложения «Помощник по КП».
   - открывает и хранит окно,
   - хранит данные в файле рядом с программой,
   - открывает PDF-счета и сохраняет КП в PDF без диалога печати.
   ===================================================================== */
const { app, BrowserWindow, ipcMain, dialog, shell, Menu, session, net } = require('electron');
const path = require('path');
const fs = require('fs');

/* ---------- HTTP-transport через Chromium-сетевой стек (net) ----------
   CloudFront/WAF на chat.deepseek.com блокирует Node-fetch по TLS
   fingerprint. Electron `net` использует Chromium-сеть — запрос проходит
   как настоящий браузер. Возвращает объект, совместимый с fetch-Response
   (имеет status, ok, headers.get, text() и body.getReader() для SSE). */
function makeNetTransport() {
  return async function netTransport(url, { method = 'GET', headers, body } = {}) {
    return new Promise((resolve, reject) => {
      const req = net.request(url);
      const respHeaders = {};
      let collected = '';
      const reader = {
        _resolve: null,
        _chunks: [],
        _done: false,
        async read() {
          if (this._chunks.length) return { value: this._chunks.shift(), done: false };
          if (this._done) return { value: undefined, done: true };
          return new Promise((res) => { this._resolve = res; });
        },
        _push(chunk) {
          if (this._resolve) { this._resolve({ value: chunk, done: false }); this._resolve = null; }
          else this._chunks.push(chunk);
        },
        _finish() {
          this._done = true;
          if (this._resolve) { this._resolve({ value: undefined, done: true }); this._resolve = null; }
        },
      };
      req.on('response', (response) => {
        response.headers.forEach((value, key) => { respHeaders[key] = value; });
        let controller = null;
        const stream = new ReadableStream({
          start(c) { controller = c; },
        });
        response.on('data', (chunk) => {
          collected += chunk.toString('utf8');
          if (controller) controller.enqueue(chunk);
        });
        response.on('end', () => {
          if (controller) controller.close();
          resolve({
            status: response.statusCode,
            ok: response.statusCode >= 200 && response.statusCode < 300,
            headers: { get: (k) => respHeaders[k.toLowerCase()] || respHeaders[k] || null },
            text: async () => collected,
            body: stream,
          });
        });
        response.on('error', (err) => { if (controller) controller.error(err); reject(err); });
      });
      req.on('error', (err) => { reader._finish(); reject(err); });
      if (headers) for (const [k, v] of Object.entries(headers)) req.setHeader(k, v);
      if (body !== undefined && body !== null) req.write(body);
      req.end();
    });
  };
}

const isDev = !app.isPackaged && process.env.KP_DEV === '1';

/* ---------- Оптимизация запуска и ОЗУ ----------
   Приложение — форма без графических нагрузок. GPU-акселерация Chromium
   тратит время на инициализацию подсистемы и дольше держит ОЗУ.
   Печать/PDF используют software-render, поэтому отключение безопасно и
   ускоряет старт, снижая пороговое потребление памяти. */
if (!isDev) {
  app.disableHardwareAcceleration();
}
app.commandLine.appendSwitch('disable-gpu-compositing');

/* ---------- Хранилище ---------- */
/* 3.11: хранилище разделено по зонам — не один крупный store.json,
   а отдельные файлы: settings, draft, registry, deepseek, others.
   API store:get/store:set остаётся прежним; чтение объединяет зоны. */
let storeFiles = null;

function dataDir() {
  // в инсталляции/портативной сборке — рядом с приложением; в разработке — в профилях
  try {
    return path.join(app.getPath('userData'), 'kp-data');
  } catch (e) {
    return path.join(process.cwd(), 'kp-data');
  }
}

// зона по ключу: настройки/реестр/черновик/DeepSeek
const ZONE_KEYS = {
  'kp-assistant.rules.v1': 'settings',
  'kp-assistant.profiles.v1': 'settings',
  'kp-assistant.templates.v1': 'settings',
  'kp-assistant.suppliers.v1': 'settings',
  'kp-assistant.lastNumber.v1': 'settings',
  'kp-assistant.sheetUrl.v1': 'settings',
  'kp-assistant.responsible.v1': 'settings',
  'kp-assistant.draft.v1': 'draft',
  'kp-assistant.registry.v1': 'registry',
  'kp-assistant.deepseek.v1': 'deepseek',
};
function zoneOf(key) { return ZONE_KEYS[key] || 'others'; }

function storePaths() {
  if (storeFiles) return storeFiles;
  const dir = dataDir();
  fs.mkdirSync(dir, { recursive: true });
  storeFiles = {
    settings: path.join(dir, 'settings.json'),
    draft: path.join(dir, 'draft.json'),
    registry: path.join(dir, 'registry.json'),
    deepseek: path.join(dir, 'deepseek.json'),
    others: path.join(dir, 'store.json'),
  };
  return storeFiles;
}

function storeReadZone(zone) {
  try {
    const p = storePaths()[zone];
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) { return {}; }
}

function storeWriteZone(zone, obj) {
  const p = storePaths()[zone];
  const tmp = p + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2), 'utf8');
  fs.renameSync(tmp, p);
}

function storeLoad() {
  const paths = storePaths();
  const data = {};
  for (const zone of Object.keys(paths)) {
    const zoneData = storeReadZone(zone);
    for (const k of Object.keys(zoneData)) data[k] = zoneData[k];
  }
  return data;
}

function storeSave(obj) {
  // запись — по зонам: каждая зона сохраняется в свой файл
  const byZone = {};
  for (const k of Object.keys(obj)) {
    const z = zoneOf(k);
    (byZone[z] = byZone[z] || {})[k] = obj[k];
  }
  for (const zone of Object.keys(byZone)) {
    // дописываем в зону те ключи, которые уже есть в файле
    const existing = storeReadZone(zone);
    const merged = Object.assign(existing, byZone[zone]);
    storeWriteZone(zone, merged);
  }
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

/* Сохранение в указанную папку без диалога (реестр КП на рабочем столе).
   Создаёт папку, если её нет, перезаписывает файл с таким именем. */
ipcMain.handle('save-to-folder', async (e, folder, filename, content) => {
  try {
    if (!folder) return { ok: false, error: 'нет папки' };
    fs.mkdirSync(folder, { recursive: true });
    const filePath = path.join(folder, filename);
    fs.writeFileSync(filePath, content, 'utf8');
    return { ok: true, filePath };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

/* Открытие папки в файловом explorer'е */
ipcMain.handle('open-folder', async (e, folder) => {
  try { if (folder) shell.openPath(folder); return { ok: true }; }
  catch (err) { return { ok: false, error: err.message }; }
});

/* Путъ к папке «Рабочий стол» */
ipcMain.handle('desktop-path', () => {
  try { return { ok: true, path: app.getPath('desktop') }; }
  catch (e) { return { ok: false, path: '' }; }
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
/* =====================================================================
   Извлечение текста из PDF.
   Поддерживает:
   - простые шрифты (WinAnsi/Simple) — строки в скобках () и hex <>;
   - составные шрифты Type0/CID с Encoding /Identity-H и ToUnicode CMap:
     текст — это 2-байтные CID-коды, которые переводятся в символы через
     CMap, привязанный к текущему шрифту (оператор Tf).
   ===================================================================== */

/* 3.8: лимит размера PDF (50 МБ). 3.10: защита от ошибок разбора —
   некорректный файл даёт читаемую ошибку, а не падение приложения. */
const PDF_MAX_BYTES = 50 * 1024 * 1024;
function extractText(filePath) {
  let raw;
  try {
    const st = fs.statSync(filePath);
    if (st.size > PDF_MAX_BYTES) {
      const err = new Error('Файл PDF слишком большой (более 50 МБ) — разбор отменён.');
      err.isTooLarge = true;
      throw err;
    }
    raw = fs.readFileSync(filePath);
  } catch (e) {
    if (e.isTooLarge) throw e;
    const err = new Error('Не удалось прочитать PDF-файл: ' + e.message);
    err.isReadError = true;
    throw err;
  }
  if (!raw || raw.length === 0) {
    const err = new Error('PDF-файл пустой.');
    err.isReadError = true;
    throw err;
  }

  // ---- 1. Разобрали объекты PDF ----
  let objs;
  try {
    objs = parsePdfObjects(raw);
  } catch (e) {
    const err = new Error('Не удалось разобрать PDF (некорректный файл): ' + e.message);
    err.isParseError = true;
    throw err;
  }

  // ---- 2. Собрать CMap для каждого шрифта ----
  // cmapsByFont: {fontObjNum -> Map(cid -> char)}
  const cmapsByFont = new Map();
  for (const [num, body] of Object.entries(objs)) {
    const tu = /\/ToUnicode\s+(\d+)\s+0\s+R/.exec(body);
    if (!tu) continue;
    const cmapObj = objs[tu[1]];
    if (!cmapObj) continue;
    const stream = objStream(cmapObj);
    if (!stream) continue;
    const text = inflateIfZlib(stream).toString('latin1');
    if (text.includes('beginbfchar') || text.includes('beginbfrange')) {
      cmapsByFont.set(Number(num), parseCMap(text));
    }
  }

  // ---- 3. Собрать mapping: шрифт-имя (F1/F2/…) → CMap ----
  // Для этого ищем в объектах страницы /Font << /F1 9 0 R … >>,
  // затем по номеру шрифта-объекта берём его CMap.
  const fontCmaps = {}; // { "F1": Map, ... }
  for (const [num, body] of Object.entries(objs)) {
    const fm = /\/Font\s*<<([^>]*)>>/.exec(body);
    if (!fm) continue;
    const refRe = /\/(F\d+)\s+(\d+)\s+0\s+R/g;
    let rm;
    while ((rm = refRe.exec(fm[1]))) {
      const fontObjNum = rm[2];
      if (cmapsByFont.has(Number(fontObjNum))) {
        fontCmaps[rm[1]] = cmapsByFont.get(Number(fontObjNum));
      }
    }
  }

  // Декодировщик строки для шрифта: 2-байтные коды → символы через CMap.
  // Если CMap отсутствует — как UTF-16BE, если печатно, иначе latin1.
  const decodeForFont = (cmap) => (bytes) => {
    if (!cmap) return decodeGeneric(bytes);
    let out = '';
    for (let i = 0; i + 1 < bytes.length; i += 2) {
      const code = (bytes[i] << 8) | bytes[i + 1];
      out += cmap.get(code) || '';
    }
    return out;
  };

  // ---- 4. Разобрали content-потоки (только с Tf/Tj/TJ) ----
  const streams = collectStreams(raw);
  const out = [];
  for (const st of streams) {
    const data = inflateIfZlib(st);
    if (!data) continue;
    const s = data.toString('latin1');
    // пропускаем не-content-стримы (font-программы, изображения и т.п.)
    if (!/\bTf\b/.test(s) && !/\bT[jJ]\b/.test(s)) continue;
    const text = parseContentStream(s, fontCmaps, decodeForFont);
    if (text) out.push(text);
  }
  return out.join('\n');
}

/* ---- утилиты ---- */
function inflateIfZlib(bytes) {
  const b = Buffer.from(bytes);
  try {
    if (b[0] === 0x78 || (b[0] === 0x1f && b[1] === 0x8b)) {
      return zlib.inflateSync(b);
    }
  } catch (e) { /* не zlib — оставляем как есть */ }
  return b;
}

function inflate(bytes) {
  const zlib = require('zlib');
  return zlib.inflateSync(Buffer.from(bytes));
}

/* собрать все stream-потоки из PDF (нативный Buffer.indexOf — быстрый) */
function collectStreams(raw) {
  const streams = [];
  let i = 0;
  while (i < raw.length) {
    const idx = raw.indexOf('stream', i);
    if (idx < 0) break;
    let s = idx + 6;
    if (raw[s] === 0x0d && raw[s + 1] === 0x0a) s += 2;
    else if (raw[s] === 0x0a) s += 1;
    let e = raw.indexOf('endstream', s);
    if (e < 0) break;
    streams.push(raw.subarray(s, e));
    i = e + 9;
  }
  return streams;
}

/* разобрать объекты PDF: {num: bodyText}.
   Ищем «N 0 obj», объект заканчивается на «endobj». */
function parsePdfObjects(raw) {
  const objs = {};
  const latin = raw.toString('latin1');
  const pat = /\d+\s+0\s+obj/g;
  let m;
  while ((m = pat.exec(latin))) {
    const num = m[0].split(/\s+/)[0];
    const objStart = m.index + m[0].length;
    const endTag = raw.indexOf('endobj', objStart);
    if (endTag < 0) break;
    objs[num] = latin.slice(objStart, endTag);
  }
  return objs;
}

/* вытащить содержимое stream из объекта (если есть) */
function objStream(body) {
  const sm = /stream\r?\n?/.exec(body);
  if (!sm) return null;
  const start = sm.index + sm[0].length;
  const end = body.indexOf('endstream', start);
  if (end < 0) return null;
  return Buffer.from(body.slice(start, end), 'latin1');
}

/* разобрать ToUnicode CMap: извлекаем beginbfchar/beginbfrange пары.
   Пропускаем begincodespacerange (это диапазон кодов, а не mapping). */
function parseCMap(cmapText) {
  const map = new Map();
  // убираем блок codespacerange, чтобы не перехватить <0000> <FFFF>
  const body = cmapText.replace(/begincodespacerange[\s\S]*?endcodespacerange/g, '');
  const re = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g;
  let m;
  while ((m = re.exec(body))) {
    const cid = parseInt(m[1], 16);
    const uni = parseInt(m[2], 16);
    map.set(cid, String.fromCharCode(uni));
  }
  return map;
}

/* разобрать content-стрим: следить за Tf (текущий шрифт), декодировать Tj/TJ.
   В TJ-массиве [ (str) num (str) ... ] все строки — части одной строки,
   их нужно конкатенировать; числовые элементы — регулировка интервала.
   Блок BT ... ET — одна печатная строка (в типичных счетах в нём один Td
   и один TJ); поэтому разбиваем по BT/ET и конкатенируем всё внутри блока.
   Также учитываем Td/TD/T* как перенос строки для более сложных документов. */
function parseContentStream(s, fontCmaps, decodeForFont) {
  const lines = [];
  let curFont = null;
  let curLine = [];   // чарки текущей строки

  const flush = () => {
    if (curLine.length) {
      lines.push(curLine.join(''));
      curLine = [];
    }
  };

  // разобьём на BT...ET блоки; всё вне блоков (предоператоры) пропускаем,
  // но ловим Tf, чтобы знать шрифт.
  const blockRe = /BT([\s\S]*?)ET/g;
  let bm;
  while ((bm = blockRe.exec(s))) {
    const block = bm[1];
    // текущий шрифт: ищем Tf в блоке
    const tfm = /(\/(F\d+)\s+[\d.]+\s+Tf)/.exec(block);
    if (tfm) curFont = tfm[2];

    // TJ-массивы: все (...) и <...> внутри — части одной строки
    const tjRe = /\[([^\]]*)\]\s*TJ/g;
    let tm;
    while ((tm = tjRe.exec(block))) {
      const inner = tm[1];
      const dec = decodeForFont(fontCmaps[curFont]);
      const subRe = /(?:\((?:[^()\\]|\\.|(?:\((?:[^()\\]|\\.)*\)))*\)|<[0-9a-fA-F]+>)/g;
      let sm;
      while ((sm = subRe.exec(inner))) {
        const piece = decodePiece(sm[0], dec);
        if (piece) curLine.push(piece);
      }
      continue;
    }
    // Tj: одна строка (литерная или hex)
    const tj2Re = /((?:\([^()\\]|\\.)*\)|<[0-9a-fA-F]+>)\s*Tj/g;
    let t2m;
    while ((t2m = tj2Re.exec(block))) {
      const dec = decodeForFont(fontCmaps[curFont]);
      const piece = decodePiece(t2m[1], dec);
      if (piece) curLine.push(piece);
    }
    // в этом PDF каждый BT..ET — одна строка, поэтому после блока flush
    flush();
  }
  flush();
  return lines.filter(l => l && l.trim()).join('\n');
}

/* декодировать одну строку-фрагмент ((…) или <…>) через dec(bytes) */
function decodePiece(str, dec) {
  let bytes;
  if (str[0] === '(') {
    const raw = unEscape(str.slice(1, str.length - 1));
    // unEscape возвращает строку по кодам (latin1); переведём в массив байт
    bytes = [];
    for (let i = 0; i < raw.length; i++) bytes.push(raw.charCodeAt(i) & 0xff);
  } else {
    const clean = str.slice(1, -1).replace(/[^0-9a-fA-F]/g, '');
    bytes = [];
    for (let i = 0; i + 1 < clean.length; i += 2) {
      bytes.push(parseInt(clean.slice(i, i + 2), 16));
    }
  }
  return dec(bytes);
}

/* декодировать строку без CMap: UTF-16BE если печатно, иначе latin1 */
function decodeGeneric(bytes) {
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
        // октальный escape: до 3 значащих цифр (\001, \377)
        const oct = s.slice(i + 1, i + 4).match(/^[0-7]{1,3}/);
        out += String.fromCharCode(parseInt(oct ? oct[0] : n, 8));
        i += (oct ? oct[0].length : 1); // +1 не нужен: for-цикл уже сделает i++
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

/* 3.5: все листы (arr), не только первый. 3.6: форматирование —
   жирный заголовок, ширина колонок, числовые форматы, итоговые строки. */
function buildXlsx(sheets) {
  const arr = (Array.isArray(sheets) ? sheets : [sheets]).filter(sh => sh && Array.isArray(sh.rows));
  const parts = [];
  const n = arr.length;
  /* стили: 0 — обычное, 1 — заголовок таблицы, 2 — итог, 3 — заголовок документа,
     4 — деньги (справа), 5 — подпись, 6 — реквизит (обычное с рамкой) */
  const STYLES = [
    { font: 0, fill: 0, border: 0, numFmt: 0, align: 'l' },
    { font: 1, fill: 2, border: 1, numFmt: 0, align: "c" }, // header
    { font: 2, fill: 0, border: 1, numFmt: 0, align: 'l' }, // total
    { font: 3, fill: 0, border: 0, numFmt: 0, align: 'c' }, // title
    { font: 0, fill: 0, border: 1, numFmt: 4, align: 'r' }, // money
    { font: 0, fill: 0, border: 0, numFmt: 0, align: 'l' }, // signature
    { font: 0, fill: 0, border: 1, numFmt: 0, align: 'l' }, // cell border
  ];
  // нормализовать ячейку: строка/число/{v,s,m}
  function cellVal(c) {
    if (c == null) return { v: '', s: 0, m: 0 };
    if (typeof c === 'object') return { v: c.v, s: (c.s != null ? c.s : 0), m: (c.m || 0) };
    return { v: c, s: 0, m: 0 };
  }

  // [Content_Types].xml
  let ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
    '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>';
  for (let i = 0; i < n; i++) {
    ct += '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
  }
  ct += '</Types>';
  parts.push(['[Content_Types].xml', ct]);
  parts.push(['_rels/.rels',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
    '</Relationships>']);
  // workbook.xml
  const sheetNames = arr.map((sh, i) => {
    const raw = String(sh.name || 'Лист' + (i + 1)).replace(/[\\/*?\[\]:]/g, ' ').slice(0, 31) || 'Лист' + (i + 1);
    return { name: raw, id: i + 1 };
  });
  const used = new Set();
  sheetNames.forEach(sn => { let v = sn.name, k = 2; while (used.has(v.toLowerCase())) { v = sn.name.slice(0, 29) + '(' + k + ')'; k++; } used.add(v.toLowerCase()); sn.name = v; });
  parts.push(['xl/workbook.xml',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
    '<sheets>' + sheetNames.map((sn, i) => '<sheet name="' + escXml(sn.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>']);
  let rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">';
  for (let i = 0; i < n; i++) {
    rels += '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>';
  }
  rels += '</Relationships>';
  parts.push(['xl/_rels/workbook.xml.rels', rels]);

  // styles.xml — 7 стилей, 3 шрифта, 2 заливки, 2 границы, числовые форматы
  // numFmt: 4 = #,##0.00 (деньги)
  parts.push(['xl/styles.xml',
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00"/></numFmts>' +
    '<fonts count="4">' +
    '<font><sz val="11"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="11"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="12"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="14"/><name val="Calibri"/></font>' +
    '</fonts>' +
    '<fills count="3">' +
    '<fill><patternFill patternType="none"/></fill>' +
    '<fill><patternFill patternType="gray125"/></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFE6E6E6"/><bgColor indexed="64"/></patternFill></fill>' +
    '</fills>' +
    '<borders count="2">' +
    '<border><left/><right/><top/><bottom/><diagonal/></border>' +
    '<border><left style="thin"><color rgb="FF000000"/></left><right style="thin"><color rgb="FF000000"/></right>' +
    '<top style="thin"><color rgb="FF000000"/></top><bottom style="thin"><color rgb="FF000000"/></bottom><diagonal/></border>' +
    '</borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
    '<cellXfs count="' + STYLES.length + '">' +
    STYLES.map(st => {
      const align = st.align === 'c' ? 'center' : (st.align === 'r' ? 'right' : 'left');
      return '<xf numFmtId="' + st.numFmt + '" fontId="' + st.font + '" fillId="' + st.fill + '" borderId="' + st.border + '" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="' + align + '" vertical="center" wrapText="1"/></xf>';
    }).join('') +
    '</cellXfs></styleSheet>']);

  for (let si = 0; si < n; si++) {
    const sheet = arr[si];
    const merges = [];
    const rowsXml = sheet.rows.map((row, ri) => {
      const cells = [];
      let ci = 0;
      for (const raw of row) {
        const c = cellVal(raw);
        const span = c.m > 1 ? ' span="' + c.m + '"' : '';
        const ref = colRef(ci) + (ri + 1);
        if (c.m > 1) merges.push('<mergeCell ref="' + ref + ':' + colRef(ci + c.m - 1) + (ri + 1) + '"/>');
        let style = c.s ? ' s="' + c.s + '"' : '';
        if (c.v == null || c.v === '') { cells.push('<c r="' + ref + '"' + style + span + '/>'); }
        else if (typeof c.v === 'number' && Number.isFinite(c.v)) {
          cells.push('<c r="' + ref + '"' + style + span + '><v>' + c.v + '</v></c>');
        } else {
          cells.push('<c r="' + ref + '"' + style + span + ' t="inlineStr"><is><t xml:space="preserve">' + escXml(String(c.v)) + '</t></is></c>');
        }
        ci += c.m || 1;
      }
      return '<row r="' + (ri + 1) + '">' + cells.join('') + '</row>';
    }).join('');
    // ширина колонок по максимальной длине
    const colMax = [];
    sheet.rows.forEach(r => { let ci = 0; for (const raw of r) { const c = cellVal(raw); const len = String(c.v == null ? '' : c.v).length; if (len > (colMax[ci] || 0)) colMax[ci] = len; ci += c.m || 1; } });
    const colsXml = colMax.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + Math.min(46, Math.max(10, (w || 10) + 3)) + '" customWidth="1"/>').join('');
    parts.push(['xl/worksheets/sheet' + (si + 1) + '.xml',
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<cols>' + colsXml + '</cols>' +
      '<sheetData>' + rowsXml + '</sheetData>' +
      (merges.length ? '<mergeCells count="' + merges.length + '">' + merges.join('') + '</mergeCells>' : '') +
      '</worksheet>']);
  }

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
    const result = await recognizeImage(raw);
    return { canceled: false, text: result.text, confidence: result.confidence };
  } catch (err) {
    return { canceled: false, text: '', confidence: 0, error: err.message };
  }
});

/* =====================================================================
   AI-помощник на базе DeepSeek (бесплатный web-API).
   Авторизация хранится в store: { cookieHeader, token }.
   ===================================================================== */
const DEEPSEEK_AUTH_KEY = 'kp-assistant.deepseek.v1';

function deepseekAuth() {
  const data = storeReadZone('deepseek');
  return data[DEEPSEEK_AUTH_KEY] || null;
}

function deepseekWasmPath() {
  // assets/deepseek/sha3_wasm_bg.wasm — в сборке; fallback — cwd
  try {
    return path.join(app.getAppPath(), 'assets', 'deepseek', 'sha3_wasm_bg.wasm');
  } catch (e) {
    return path.join(process.cwd(), 'assets', 'deepseek', 'sha3_wasm_bg.wasm');
  }
}

function deepseekWasmCachePath() {
  // пользовательская директория — там гарантирована запись (портативная сборка)
  try {
    return path.join(dataDir(), 'deepseek', 'sha3_wasm_bg.wasm');
  } catch (e) {
    return path.join(process.cwd(), 'kp-data', 'deepseek', 'sha3_wasm_bg.wasm');
  }
}

ipcMain.handle('ai-get-auth', async () => {
  const auth = deepseekAuth();
  return { cookieHeader: auth ? auth.cookieHeader : '', token: auth ? auth.token : '', apiKey: auth ? auth.apiKey : '' };
});

ipcMain.handle('ai-set-auth', async (e, cookieHeader, token, apiKey) => {
  const data = storeLoad();
  data[DEEPSEEK_AUTH_KEY] = {
    cookieHeader: String(cookieHeader || ''),
    token: String(token || ''),
    apiKey: String(apiKey || '').trim(),
  };
  storeSave(data);
  return { ok: true };
});

/* вызов модели. messages — массив сообщений или строка.
   При наличии API-ключа (ds-...) — официальный API, иначе веб-клиент. */
ipcMain.handle('ai-complete', async (e, messages, opts) => {
  try {
    const auth = deepseekAuth();
    const modelType = (opts && opts.model) || 'deepseek-reasoner';
    const msgList = Array.isArray(messages) ? messages : [{ role: 'user', content: String(messages || '') }];
    // 3.7: официальный API гипотетически поддерживает model deepseek-chat
    const apiKey = auth && auth.apiKey ? String(auth.apiKey).trim() : '';
    if (apiKey) {
      const { completeOfficial } = require('./deepseek.js');
      const text = await completeOfficial({
        apiKey, prompt: msgList.map(m => (m && m.role === 'assistant' ? 'Assistant: ' : 'User: ') + String((m && m.content) || '')).join('\n\n'),
        modelType: modelType === 'deepseek-reasoner' ? 'deepseek-chat' : modelType,
        transport: makeNetTransport(),
      });
      return { ok: true, text };
    }
    if (!auth || !auth.cookieHeader || !auth.token) {
      return { ok: false, error: 'Не настроена авторизация DeepSeek (cookie + токен) или API-ключ.' };
    }
    const { DeepSeekClient, messagesToPrompt } = require('./deepseek.js');
    const prompt = messagesToPrompt(msgList);
    const client = new DeepSeekClient({
      cookieHeader: auth.cookieHeader,
      token: auth.token,
      wasmPath: deepseekWasmPath(),
      cachePath: deepseekWasmCachePath(),
      transport: makeNetTransport(),
    });
    const text = await client.complete({ prompt, modelType, thinkingEnabled: false, searchEnabled: false });
    return { ok: true, text };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

/* Окно входа в DeepSeek.
   Открывает chat.deepseek.com во вложенном окне с прелоадом, который
   добавляет кнопку «Готово — войти». При нажатии собираем cookie
   (через session — ловим и HttpOnly) и userToken из localStorage,
   сохраняем авторизацию и закрываем окно. */
let loginWindow = null;

ipcMain.handle('ai-login', async () => {
  try {
    if (loginWindow && !loginWindow.isDestroyed()) { loginWindow.close(); loginWindow = null; }
    const win = new BrowserWindow({
      width: 1080,
      height: 740,
      title: 'Вход в DeepSeek',
      parent: mainWindow || undefined,
      modal: false,
      webPreferences: {
        preload: path.join(__dirname, 'login-preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: false,
      },
    });
    loginWindow = win;
    win.setMenuBarVisibility(false);
    // CloudFront/WAF на chat.deepseek.com блокирует Electron-User-Agent —
    // подменяем на стандартный Chrome. 3.12: UA — по платформе, не хардкод Windows.
    const platformTag = { win32: 'Windows NT 10.0; Win64; x64', darwin: 'Macintosh; Intel Mac OS X 10_15_7', linux: 'X11; Linux x86_64' }[process.platform] || 'Windows NT 10.0; Win64; x64';
    win.webContents.setUserAgent('Mozilla/5.0 (' + platformTag + ') AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36');
    let loadFailed = null;
    win.webContents.on('did-fail-load', (e, code, desc, url) => {
      if (url === 'https://chat.deepseek.com/' || url.startsWith('https://chat.deepseek.com')) {
        loadFailed = 'Не удалось загрузить chat.deepseek.com (' + (desc || code) + '). Проверьте интернет или блокировку CloudFront.';
      }
    });
    // внешние ссылки ( если DeepSeek открывает их ) — в систему, а не в приложение
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
      return { action: 'deny' };
    });
    win.loadURL('https://chat.deepseek.com/');

    const finish = new Promise((resolve) => {
      win.webContents.on('ipc-message', async (event, channel, token) => {
        if (channel !== 'ai-login-finish') return;
        try {
          // cookie для домена chat.deepseek.com
          const cookies = await session.defaultSession.cookies.get({ domain: 'chat.deepseek.com' });
          const cookieHeader = cookies.map(c => c.name + '=' + c.value).join('; ');
          const data = storeLoad();
          data[DEEPSEEK_AUTH_KEY] = { cookieHeader: cookieHeader, token: String(token || '') };
          storeSave(data);
          resolve({ ok: true, cookieHeader: cookieHeader, token: String(token || '') });
        } catch (err) {
          resolve({ ok: false, error: err.message });
        } finally {
          try { win.close(); } catch (e) { /* уже закрыто */ }
          loginWindow = null;
        }
      });
    });

    return await Promise.race([
      finish,
      new Promise((resolve) => win.once('closed', () => resolve({
        ok: false,
        error: loadFailed || 'Окно входа закрыто без авторизации',
      }))),
    ]);
  } catch (err) {
    loginWindow = null;
    return { ok: false, error: err.message };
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
    // ячейки: <c ...>...</c> и самозакрывающиеся <c .../>
    // (пустые ячейки Excel записываются именно как <c r="B1"/>)
    const cellRe = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
    let cm;
    let autoIdx = 0;
    while ((cm = cellRe.exec(rm[1]))) {
      const attrs = cm[1];
      const body = cm[2] || '';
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
      const idx = refM ? colToIndex(refM[1]) : autoIdx;
      cells[idx] = val;
      autoIdx = Math.max(autoIdx, idx) + 1;
    }
    rows.push(cells);
  }
  return rows;
}

function readXlsx(filePath) {
  const buf = fs.readFileSync(filePath);
  const zip = readZip(buf);
  let shared = [];
  if (zip.has('xl/sharedStrings.xml')) shared = parseSharedStrings(zip.get('xl/sharedStrings.xml').toString('utf8'));
  // найти все листы (sheet1, sheet2, ...) в порядке файла
  const sheetNames = Array.from(zip.keys()).filter(k => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort((a, b) => {
    const na = parseInt(/sheet(\d+)\.xml$/.exec(a)[1], 10);
    const nb = parseInt(/sheet(\d+)\.xml$/.exec(b)[1], 10);
    return na - nb;
  });
  if (!sheetNames.length) {
    // Детальная диагностика: что вообще найдено в архиве.
    // Помогает понять, почему нет листов: ODS (content.xml), двойной ZIP,
    // нестандартная структура папок, повреждённый архив и т.д.
    const keys = Array.from(zip.keys());
    const hints = [];
    if (keys.some(k => k === 'content.xml' || k.startsWith('META-INF/'))) {
      hints.push('Файл — не XLSX, а ODS (OpenDocument): листы лежат в content.xml. ' +
        'Откройте в Excel/LibreOffice и сохраните как .xlsx.');
    }
    if (keys.some(k => /\.xlsx$/i.test(k))) {
      hints.push('Внутри архива есть файл .xlsx — это двойной ZIP. ' +
        'Извлеките внутренний .xlsx и загрузите его.');
    }
    if (keys.some(k => k.startsWith('xl/worksheets/'))) {
      hints.push('В папке xl/worksheets есть файлы, но они не подходят по названию ' +
        '(ожидается xl/worksheets/sheetN.xml). Файл создан не Excel.');
    }
    const list = keys.slice(0, 12).join(', ') || 'архив пуст';
    const extra = hints.length ? ' ' + hints.join(' ') : '';
    throw new Error('В файле нет листов (в архиве найдено: ' + list + ').' + extra);
  }
  // собрать все листы в один массив строк
  const allRows = [];
  for (const name of sheetNames) {
    const sheetRows = parseSheet(zip.get(name).toString('utf8'), shared);
    for (const r of sheetRows) {
      // пустые строки (все ячейки пустые) не идут в выход —
      // иначе они плодят пустые строки при загрузке таблицы
      if (!r || !r.length) continue;
      const has = r.some(c => c != null && String(c).trim() !== '');
      if (has) allRows.push(r);
    }
  }
  return allRows;
}

/* авто-определение формата по сигнатуре: ZIP (xlsx) или OLE2 (старый .xls) */
function detectFormat(buf) {
  if (buf.length >= 4 && buf[0] === 0x50 && buf[1] === 0x4b) return 'zip';
  if (buf.length >= 8 && buf[0] === 0xd0 && buf[1] === 0xcf && buf[2] === 0x11 && buf[3] === 0xe0) return 'ole2';
  return 'unknown';
}


/* ---------- Чтение старого бинарного формата .xls (BIFF8 в OLE2-контейнере) ---------- */
/* .xls (Excel 97-2003) — OLE2 compound file, внутри поток "Workbook" (BIFF8).
   Парсим без зависимостей: OLE2-контейнер -> поток Workbook -> BIFF8-records. */

function rkToNumber(rk) {
  const f = rk & 0x01;          // 1 = значение / 100
  const isInt = (rk & 0x02) !== 0; // 1 = 16-bit integer, 0 = 30-bit float
  const v = rk & 0xfffc;
  let num;
  if (isInt) {
    num = (v >>> 2) & 0xffff;
    if (rk & 0x80000000) num = -num;
  } else {
    // 30 bits (bits 2-31) = верхние 30 бит 64-bit IEEE double; сдвиг влево 32
    const buf = Buffer.alloc(8);
    buf.writeBigUInt64LE((BigInt(v) << 32n), 0);
    num = buf.readDoubleLE(0);
  }
  if (f) num /= 100;
  return num;
}

function numStr(n) {
  if (!Number.isFinite(n)) return '';
  return Number.isInteger(n) ? String(n) : String(n);
}

/* таблица cp1251 → unicode (стандартная для русского Excel .xls 8-битных строк) */
const CP1251 = (function () {
  const t = new Array(256);
  for (let i = 0; i < 256; i++) t[i] = String.fromCharCode(i); // fallback latin1
  const map = {
    0x80: 0x0402, 0x81: 0x0403, 0x82: 0x201A, 0x83: 0x0453, 0x84: 0x201E, 0x85: 0x2022,
    0x86: 0x2020, 0x87: 0x2021, 0x88: 0x20AC, 0x89: 0x2039, 0x8A: 0x203A, 0x8B: 0x0452,
    0x8C: 0x2018, 0x8D: 0x2019, 0x8E: 0x201C, 0x8F: 0x201D, 0x90: 0x2012, 0x91: 0x2013,
    0x92: 0x2014, 0x93: 0x2026, 0x94: 0x2025, 0x95: 0x2023, 0x96: 0x2015, 0x97: 0x2017,
    0x98: 0x2019, 0x99: 0x2018, 0x9A: 0x201C, 0x9B: 0x201D, 0x9C: 0x201E, 0x9D: 0x2022,
    0x9E: 0x2020, 0x9F: 0x2021, 0xA0: 0x00A0, 0xA1: 0x040E, 0xA2: 0x045E, 0xA3: 0x0408,
    0xA4: 0x00A4, 0xA5: 0x0451, 0xA6: 0x00A6, 0xA7: 0x00A7, 0xA8: 0x0401, 0xA9: 0x00A9,
    0xAA: 0x0407, 0xAB: 0x00AB, 0xAC: 0x00AC, 0xAD: 0x00AD, 0xAE: 0x00AE, 0xAF: 0x00AF,
    0xB0: 0x00B0, 0xB1: 0x045E, 0xB2: 0x0408, 0xB3: 0x00B3, 0xB4: 0x00B4, 0xB5: 0x0451,
    0xB6: 0x00B6, 0xB7: 0x00B7, 0xB8: 0x0459, 0xB9: 0x00B9, 0xBA: 0x045A, 0xBB: 0x00BB,
    0xBC: 0x00BC, 0xBD: 0x045C, 0xBE: 0x040F, 0xBF: 0x00BF,
    0xC0: 0x0410, 0xC1: 0x0411, 0xC2: 0x0412, 0xC3: 0x0413, 0xC4: 0x0414, 0xC5: 0x0415,
    0xC6: 0x0416, 0xC7: 0x0417, 0xC8: 0x0418, 0xC9: 0x0419, 0xCA: 0x041A, 0xCB: 0x041B,
    0xCC: 0x041C, 0xCD: 0x041D, 0xCE: 0x041E, 0xCF: 0x041F, 0xD0: 0x0420, 0xD1: 0x0421,
    0xD2: 0x0422, 0xD3: 0x0423, 0xD4: 0x0424, 0xD5: 0x0425, 0xD6: 0x0426, 0xD7: 0x0427,
    0xD8: 0x00D8, 0xD9: 0x0428, 0xDA: 0x0429, 0xDB: 0x042A, 0xDC: 0x042B, 0xDD: 0x042C,
    0xDE: 0x042D, 0xDF: 0x042E,
    0xE0: 0x0430, 0xE1: 0x0431, 0xE2: 0x0432, 0xE3: 0x0433, 0xE4: 0x0434, 0xE5: 0x0435,
    0xE6: 0x0436, 0xE7: 0x0437, 0xE8: 0x0438, 0xE9: 0x0439, 0xEA: 0x043A, 0xEB: 0x043B,
    0xEC: 0x043C, 0xED: 0x043D, 0xEE: 0x043E, 0xEF: 0x043F, 0xF0: 0x0440, 0xF1: 0x0441,
    0xF2: 0x0442, 0xF3: 0x0443, 0xF4: 0x0444, 0xF5: 0x0445, 0xF6: 0x0446, 0xF7: 0x0447,
    0xF8: 0x0448, 0xF9: 0x0449, 0xFA: 0x044A, 0xFB: 0x044B, 0xFC: 0x044C, 0xFD: 0x044D,
    0xFE: 0x044E, 0xFF: 0x044F,
  };
  for (const k in map) t[Number(k)] = String.fromCharCode(map[k]);
  return t;
})();

/* расшифровка 8-битного символа (cp1251 для кириллицы, latin1 иначе) */
function cp1251Char(b) { return CP1251[b]; }

/* XLUnicodeString: charCount(2) + flags(1) + chars (1 или 2 байта) */
function readXLUnicodeString(buf, off) {
  const charCount = buf.readUInt16LE(off);
  const flags = buf[off + 2];
  const wide = (flags & 0x01) !== 0;
  off += 3;
  let s = '';
  for (let i = 0; i < charCount; i++) {
    if (wide) { s += String.fromCharCode(buf.readUInt16LE(off)); off += 2; }
    else { s += cp1251Char(buf[off]); off += 1; }
  }
  return s;
}

/* Разбор SST (shared strings). records = [SST data, CONTINUE data...] */
function parseSST(records) {
  const unique = records[0].readUInt32LE(4);
  const strings = [];
  let rec = 0, pos = 8; // сSkip totalCount(4) + uniqueCount(4)
  function ensure() { while (rec < records.length && pos >= records[rec].length) { rec++; pos = 0; } }
  for (let i = 0; i < unique; i++) {
    ensure();
    const charCount = records[rec].readUInt16LE(pos); pos += 2;
    let flags = records[rec][pos]; pos++;
    let wide = (flags & 0x01) !== 0;
    if (flags & 0x08) { pos += 2; } // rich text run count
    if (flags & 0x04) { pos += 4; } // phonetic size
    let s = '';
    for (let c = 0; c < charCount; c++) {
      if (pos >= records[rec].length) {
        // CONTINUE: первый байт — флаг продолжения (ширина символов)
        rec++; pos = 0;
        wide = (records[rec][pos] & 0x01) !== 0; pos++;
      }
      if (wide) { s += String.fromCharCode(records[rec].readUInt16LE(pos)); pos += 2; }
      else { s += cp1251Char(records[rec][pos]); pos += 1; }
      if (pos >= records[rec].length) { rec++; pos = 0; }
    }
    strings.push(s);
  }
  return strings;
}

/* Проход BIFF8-records от off до EOF */
function walkBiff(buf, start) {
  const records = [];
  let off = start;
  while (off + 4 <= buf.length) {
    const type = buf.readUInt16LE(off);
    const len = buf.readUInt16LE(off + 2);
    const data = buf.subarray(off + 4, off + 4 + len);
    records.push({ type, data, off });
    off += 4 + len;
    if (type === 0x000a) break; // EOF
  }
  return records;
}

/* Разбор одного листа (worksheet substream) в строки */
function parseBiffSheet(buf, start, sst) {
  const rows = [];
  function setCell(row, col, val) {
    if (!rows[row]) rows[row] = [];
    if (rows[row][col] == null) rows[row][col] = '';
    rows[row][col] = val;
  }
  const records = walkBiff(buf, start);
  for (const rec of records) {
    const { type, data } = rec;
    if (type === 0x00fd) { // LABELSST
      const row = data.readUInt16LE(0), col = data.readUInt16LE(2);
      const idx = data.readUInt32LE(6);
      setCell(row, col, sst[idx] != null ? sst[idx] : '');
    } else if (type === 0x0203) { // NUMBER
      const row = data.readUInt16LE(0), col = data.readUInt16LE(2);
      setCell(row, col, numStr(data.readDoubleLE(6)));
    } else if (type === 0x027e) { // RK
      const row = data.readUInt16LE(0), col = data.readUInt16LE(2);
      setCell(row, col, numStr(rkToNumber(data.readUInt32LE(6))));
    } else if (type === 0x00bd) { // MULRK
      const row = data.readUInt16LE(0), colFirst = data.readUInt16LE(2);
      let p = 4, col = colFirst;
      while (p + 6 <= data.length - 2) {
        setCell(row, col, numStr(rkToNumber(data.readUInt32LE(p + 2))));
        p += 6; col++;
      }
    } else if (type === 0x0204) { // LABEL (BIFF5)
      const row = data.readUInt16LE(0), col = data.readUInt16LE(2);
      setCell(row, col, readXLUnicodeString(data, 6));
    } else if (type === 0x0006) { // FORMULA — используем cached result
      const row = data.readUInt16LE(0), col = data.readUInt16LE(2);
      const res = data.readDoubleLE(6);
      if (Number.isFinite(res)) setCell(row, col, numStr(res));
    } else if (type === 0x0205) { // BOOLERR
      const row = data.readUInt16LE(0), col = data.readUInt16LE(2);
      if (data[7] === 0) setCell(row, col, data[6] ? 'TRUE' : 'FALSE');
    }
  }
  // преобразовать в массив массивов, отбросить пустые строки
  const out = [];
  for (const r of rows) {
    if (!r) continue;
    const has = r.some(c => c != null && String(c).trim() !== '');
    if (has) out.push(r);
  }
  return out;
}

/* OLE2 compound file: получить поток Workbook/Book */
function readOle2Workbook(buf) {
  const sig = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
  for (let i = 0; i < 8; i++) if (buf[i] !== sig[i]) throw new Error('Не корректный OLE2-файл');
  const sectorSize = 1 << buf.readUInt16LE(30);
  const miniSectorSize = 1 << buf.readUInt16LE(32);
  const majorVer = buf.readUInt16LE(28) & 0xff;
  const numFatSectors = buf.readUInt32LE(44);
  const firstDirSector = buf.readUInt32LE(48);
  const miniCutoff = buf.readUInt32LE(56);
  const firstMiniFat = buf.readUInt32LE(60);
  const numMiniFat = buf.readUInt32LE(64);
  const firstDifat = buf.readUInt32LE(68);
  const numDifat = buf.readUInt32LE(72);
  const ENDOFCHAIN = 0xfffffffe, FREESECT = 0xffffffff, FATSECT = 0xfffffffd;

  // DIFAT: 109 записей в заголовке + цепочка DIFAT-секторов
  const difat = [];
  for (let i = 0; i < 109; i++) difat.push(buf.readUInt32LE(76 + i * 4));
  let df = firstDifat, dn = numDifat;
  while (df !== ENDOFCHAIN && dn > 0) {
    const off = (df + 1) * sectorSize;
    const cnt = sectorSize / 4;
    for (let i = 0; i < cnt - 1; i++) difat.push(buf.readUInt32LE(off + i * 4));
    df = buf.readUInt32LE(off + (cnt - 1) * 4); // следующий DIFAT-сектор
    dn--;
  }

  // FAT
  const fat = [];
  for (let i = 0; i < difat.length && i < numFatSectors; i++) {
    const fs = difat[i];
    if (fs === ENDOFCHAIN || fs === FREESECT) continue;
    const off = (fs + 1) * sectorSize;
    const cnt = sectorSize / 4;
    for (let j = 0; j < cnt; j++) fat.push(buf.readUInt32LE(off + j * 4));
  }

  // мини-FAT
  const miniFat = [];
  {
    let ms = firstMiniFat, mn = numMiniFat;
    while (ms !== ENDOFCHAIN && mn > 0) {
      const off = (ms + 1) * sectorSize;
      const cnt = sectorSize / 4;
      for (let j = 0; j < cnt; j++) miniFat.push(buf.readUInt32LE(off + j * 4));
      ms = fat[ms]; mn--;
    }
  }

  // цепочка секторов через FAT
  function readChain(startSector, size) {
    const parts = [];
    let sec = startSector, total = 0;
    while (sec !== ENDOFCHAIN && sec !== FREESECT && total < size) {
      const off = (sec + 1) * sectorSize;
      parts.push(buf.subarray(off, off + sectorSize));
      total += sectorSize;
      sec = fat[sec];
    }
    return Buffer.concat(parts).subarray(0, size);
  }
  // цепочка через мини-FAT (внутри мини-потока)
  function readMiniChain(startSector, size, miniBuf) {
    const parts = [];
    let sec = startSector, total = 0;
    while (sec !== ENDOFCHAIN && total < size) {
      const off = sec * miniSectorSize;
      parts.push(miniBuf.subarray(off, off + miniSectorSize));
      total += miniSectorSize;
      sec = miniFat[sec];
    }
    return Buffer.concat(parts).subarray(0, size);
  }

  // Directory
  const dirEntries = [];
  {
    let sec = firstDirSector;
    while (sec !== ENDOFCHAIN && sec !== FREESECT) {
      const off = (sec + 1) * sectorSize;
      const sector = buf.subarray(off, off + sectorSize);
      const count = sectorSize / 128;
      for (let i = 0; i < count; i++) {
        const e = sector.subarray(i * 128, i * 128 + 128);
        const nameLen = e.readUInt16LE(64);
        const type = e[66];
        const startSec = e.readUInt32LE(116);
        let size;
        if (majorVer >= 4) size = e.readUInt32LE(120) | (e.readUInt32LE(124) << 32);
        else size = e.readUInt32LE(120);
        let name = '';
        const charCount = Math.floor((nameLen - 2) / 2); // без завершающего NUL
        for (let i = 0; i < charCount; i++) name += String.fromCharCode(e.readUInt16LE(i * 2));
        dirEntries.push({ name, type, startSec, size });
      }
      sec = fat[sec];
    }
  }

  const root = dirEntries[0];
  const miniStream = root && root.startSec !== ENDOFCHAIN && root.size > 0
    ? readChain(root.startSec, root.size) : Buffer.alloc(0);

  // найти Workbook (BIFF8) или Book (BIFF5)
  const entry = dirEntries.find(d => d.type === 2 && (d.name === 'Workbook' || d.name === 'Book'));
  if (!entry) throw new Error('В файле .xls нет потока Workbook');

  if (entry.size < miniCutoff && miniStream.length) {
    return readMiniChain(entry.startSec, entry.size, miniStream);
  }
  return readChain(entry.startSec, entry.size);
}

/* Разбор .xls: OLE2 -> Workbook stream -> BIFF8 -> строки (как readXlsx) */
function readXls(buf) {
  const wb = readOle2Workbook(buf);
  // глобальный субпоток: BOF(globals) ... BOUNDSHEET, SST ... EOF
  const globals = walkBiff(wb, 0);
  let sst = [];
  const sheets = [];
  for (const rec of globals) {
    if (rec.type === 0x00fc) { // SST
      const cont = [];
      let off = rec.off + 4 + rec.data.length;
      while (off + 4 <= wb.length && wb.readUInt16LE(off) === 0x003c) { // CONTINUE
        const len = wb.readUInt16LE(off + 2);
        cont.push(wb.subarray(off + 4, off + 4 + len));
        off += 4 + len;
      }
      sst = parseSST([rec.data].concat(cont));
    } else if (rec.type === 0x0085) { // BOUNDSHEET
      const sheetOff = rec.data.readUInt32LE(0);
      const name = readXLUnicodeString(rec.data, 6);
      sheets.push({ off: sheetOff, name });
    }
  }
  const allRows = [];
  for (const sh of sheets) {
    const sheetRows = parseBiffSheet(wb, sh.off, sst);
    for (const r of sheetRows) allRows.push(r);
  }
  return allRows;
}


/* ---------- Загрузка файла (PDF / Excel / CSV) ---------- */
ipcMain.handle('pick-file', async (e, kind) => {
  const isExcel = kind === 'excel';
  const filters = isExcel
    ? [{ name: 'Excel и CSV', extensions: ['xlsx', 'xls', 'csv'] }, { name: 'Любой файл', extensions: ['*'] }]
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
      if (ext === '.xlsx' || ext === '.xls' || ext === '') {
        const buf = fs.readFileSync(filePath);
        const fmt = detectFormat(buf);
        if (fmt === 'zip') {
          const rows = readXlsx(filePath);
          return { canceled: false, filePath, kind: 'xlsx', rows };
        }
        if (fmt === 'ole2') {
          const rows = readXls(buf);
          return { canceled: false, filePath, kind: 'xls', rows };
        }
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

/* 3.13: проверка обновлений — при старте опрашиваем GitHub Releases
   latest и сравниваем с текущей версией. При новейшей версии — уведомление. */
function appVersion() {
  try { return require('../package.json').version; } catch (e) { return '0.0.0'; }
}
function checkForUpdates() {
  const https = require('https');
  const cur = appVersion();
  const req = https.get({
    hostname: 'api.github.com', path: '/repos/quickfid/kpflw/releases/latest',
    headers: { 'User-Agent': 'kpflw-app', 'Accept': 'application/vnd.github+json' },
    timeout: 6000,
  }, (res) => {
    let body = '';
    res.on('data', (d) => { body += d; });
    res.on('end', () => {
      try {
        const data = JSON.parse(body);
        const tag = String(data.tag_name || '').replace(/^v/, '');
        if (tag && tag !== cur && compareVersions(tag, cur) > 0) {
          const main = BrowserWindow.getAllWindows()[0];
          if (main) {
            main.webContents.send('update-available', { version: tag, url: data.html_url });
          }
        }
      } catch (e) { /* ignore */ }
    });
  });
  req.on('error', () => {});
  req.on('timeout', () => { req.destroy(); });
}
function compareVersions(a, b) {
  const pa = String(a).split('.').map(x => parseInt(x, 10) || 0);
  const pb = String(b).split('.').map(x => parseInt(x, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const da = pa[i] || 0, db = pb[i] || 0;
    if (da !== db) return da - db;
  }
  return 0;
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
  // проверка обновлений — без задержки при старте, но в фоне
  setTimeout(checkForUpdates, 2500);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
