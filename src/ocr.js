// OCR модуль — распознавание текста на изображениях через Tesseract.js.
// Работает полностью локально, без интернета: ядро (wasm) и языковые данные
// хранятся в assets/ocr. Используется из основного процесса Electron.
'use strict';

const path = require('path');
const { createWorker } = require('tesseract.js');

let workerPromise = null;

function ocrAssetsDir() {
  // assets/ocr лежит рядом с main.js: src/ -> ../assets/ocr
  return path.join(__dirname, '..', 'assets', 'ocr');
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
  return workerPromise;
}

// Распознать текст на изображении. Возвращает { text, confidence }.
async function recognizeImage(imageBuffer, mimeType) {
  const worker = await getWorker();
  // Tesseract.js может принять Buffer или data URL; для Buffer без dataURL
  // передадим как есть — worker умеет читать Buffer.
  const { data } = await worker.recognize(imageBuffer, {}, {
    text: true,
    blocks: false,
  });
  return { text: data.text || '', confidence: data.confidence || 0 };
}

async function terminateWorker() {
  if (workerPromise) {
    try {
      const worker = await workerPromise;
      await worker.terminate();
    } catch (_) { /* ignore */ }
    workerPromise = null;
  }
}

module.exports = { recognizeImage, terminateWorker, getWorker };
