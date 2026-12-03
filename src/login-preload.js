/* =====================================================================
   Preload окна входа в DeepSeek.
   Открывает chat.deepseek.com, добавляет кнопку «Готово — войти»,
   нажатие которой передаёт в главный процесс userToken из localStorage.
   Cookie считываются в главном процессе через session (включая HttpOnly).
   ===================================================================== */
const { ipcRenderer } = require('electron');

let btn = null;

function ensureButton() {
  if (btn && btn.isConnected) return;
  const host = document.body || document.documentElement;
  if (!host) return;
  btn = document.createElement('button');
  btn.textContent = 'Готово — войти в приложение';
  btn.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;' +
    'padding:10px 18px;font-size:14px;font-weight:bold;color:#fff;cursor:pointer;' +
    'border:1px solid #4a90d9;border-radius:8px;background:#2b6cb0;box-shadow:0 2px 8px rgba(0,0,0,.25);';
  btn.addEventListener('click', () => {
    let token = '';
    try { token = (localStorage.getItem('userToken') || '').trim(); } catch (e) { /* нет доступа */ }
    btn.disabled = true;
    btn.textContent = 'Вход…';
    ipcRenderer.send('ai-login-finish', token);
  });
  host.appendChild(btn);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', ensureButton);
} else {
  ensureButton();
}
// SPA может перерисовывать body — кнопку восстанавливаем, если её стерли
setInterval(ensureButton, 1000);
