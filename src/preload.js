/* =====================================================================
   Preload: единственный мост между интерфейсом и основным процессом.
   Интерфейс видит только эти методы через window.kp.
   ===================================================================== */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('kp', {
  storeGet: (key) => ipcRenderer.invoke('store:get', key),
  storeSet: (key, value) => ipcRenderer.invoke('store:set', key, value),
  saveFile: (filename, content) => ipcRenderer.invoke('save-file', filename, content),
  saveToFolder: (folder, filename, content) => ipcRenderer.invoke('save-to-folder', folder, filename, content),
  openFolder: (folder) => ipcRenderer.invoke('open-folder', folder),
  desktop: () => ipcRenderer.invoke('desktop-path'),
  pickPdf: () => ipcRenderer.invoke('pick-pdf'),
  pickFile: (kind) => ipcRenderer.invoke('pick-file', kind),
  pickImage: () => ipcRenderer.invoke('pick-image'),
  ocrImage: (filePath) => ipcRenderer.invoke('ocr-image', filePath),
  aiGetAuth: () => ipcRenderer.invoke('ai-get-auth'),
  aiSetAuth: (cookieHeader, token, apiKey) => ipcRenderer.invoke('ai-set-auth', cookieHeader, token, apiKey),
  aiLogin: () => ipcRenderer.invoke('ai-login'),
  aiComplete: (messages, opts) => ipcRenderer.invoke('ai-complete', messages, opts),
  printToPdf: (html, suggestedName) => ipcRenderer.invoke('print-to-pdf', html, suggestedName),
  copy: (text, done) => ipcRenderer.invoke('copy-text', text).then((ok) => { if (done) done(); }, () => { if (done) done(); }),
  openExternal: (url) => ipcRenderer.invoke('open-external', url),
  exportXlsx: (filename, sheets) => ipcRenderer.invoke('export-xlsx', filename, sheets),
  onUpdateAvailable: (cb) => {
    const listener = (e, data) => cb(data);
    ipcRenderer.on('update-available', listener);
    return () => ipcRenderer.removeListener('update-available', listener);
  },
});
