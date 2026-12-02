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
