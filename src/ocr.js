// OCR модуль — распознавание текста на изображениях через Tesseract.js.
// Работает полностью локально, без интернета: ядро (wasm) и языковые данные
// хранятся в assets/ocr. Используется из основного процесса Electron.
//
// Оптимизация памяти: worker создаётся лениво (по первому вызову) и
// **автоматически завершается** через ИДЛЕ секунд бездействия. Wasm-ядро
// и языковые данные занимают десятки МБ ОЗУ — при сворачивании worker
// память полностью освобождается. При повторном вызове worker создаётся
// заново (~0.5–1.5 с), что оправдано, если OCR используется редко.
'use strict';

const path = require('path');
const { createWorker } = require('tesseract.js');

const IDLE_MS = 60 * 1000; // завершаем worker, если 60 с не было распознавания

let workerPromise = null;
let idleTimer = null;

function ocrAssetsDir() {
  // assets/ocr лежит рядом с main.js: src/ -> ../assets/ocr
  return path.join(__dirname, '..', 'assets', 'ocr');
}

function clearIdle() {
  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }
}

// Запустить таймер бездействия: через IDLE_MS освободить worker.
function armIdle() {
  clearIdle();
  idleTimer = setTimeout(() => { terminateWorker(); }, IDLE_MS);
  // не держи процесс из-за таймера: timer не удерживает EventLoop, но
  // в Electron-основном-процессе он живёт всё время жизни приложения.
}

async function getWorker() {
  if (!workerPromise) {
    workerPromise = createWorker(['rus', 'eng'], 1, {
      corePath: path.join(ocrAssetsDir(), 'core'),
      langPath: path.join(ocrAssetsDir(), 'lang'),
      // несжимаемая кэшировка не нужна; убираем кеширование, чтобы не писать в userData
      cacheMethod: 'none',
      logger: () => {},
    });
  }
  armIdle();
  return workerPromise;
}

// Распознать текст на изображении. Возвращает { text, confidence }.
async function recognizeImage(imageBuffer) {
  const worker = await getWorker();
  // Tesseract.js может принять Buffer или data URL; для Buffer без dataURL
  // передадим как есть — worker умеет читать Buffer.
  const { data } = await worker.recognize(imageBuffer, {}, {
    text: true,
    blocks: false,
  });
  armIdle(); // продлеваем «активность» после распознавания
  return { text: data.text || '', confidence: data.confidence || 0 };
}

async function terminateWorker() {
  clearIdle();
  if (workerPromise) {
    const w = workerPromise;
    workerPromise = null;
    try {
      const worker = await w;
      await worker.terminate();
    } catch (_) { /* ignore */ }
  }
}

module.exports = { recognizeImage, terminateWorker, getWorker };
