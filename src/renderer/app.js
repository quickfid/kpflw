(function () {
  'use strict';

  /* Ядро работает и в браузере (window.KPCore), и в Node; здесь берём
     из него все функции расчёта и парсинга. */
  const KP = window.KPCore || {};
  /* 3.9: чистые хелперы вынесены в util.js (window.KPUtil).
     Если util.js не загружен — используются локальные аналоги. */
  const U = window.KPUtil || {};
  const { CATEGORIES, DEFAULT_RULES, toCents, lineSumCents, vatFromTotalCents, fmtCents,
    parseDisplayed, fmtQty, parseNum, isNumLike, plural, wordsToInt, detectCategory,
    isPriority, calculate, parseInvoiceText } = KP;

  const DEFAULT_SUPPLIER = {
    name: 'ООО "Компания "Приоритет"',
    inn: '7810483172',
    kpp: '781101001',
    address: '192148, Санкт-Петербург, Железнодорожный пр-кт, д. 40 Литер 3',
    phone: '(812) 449-26-12; 449-26-21; бухгалтерия 449-70-91',
    bank: 'ФИЛИАЛ ПАО "БАНК УРАЛСИБ" В Г.САНКТ-ПЕТЕРБУРГ',
    bik: '044030706',
    ks: '30101810800000000706',
    rs: '40702810322120001587',
  };
  const DEFAULT_SIGNERS = { director: 'Пазюк А. М.', accountant: 'Шпак Е. В.', manager: 'Пономарев А. А.' };
  const LS = {
    draft: 'kp-assistant.draft.v1', last: 'kp-assistant.lastNumber.v1', suppliers: 'kp-assistant.suppliers.v1',
    rules: 'kp-assistant.rules.v1', profiles: 'kp-assistant.profiles.v1', templates: 'kp-assistant.templates.v1',
    registry: 'kp-assistant.registry.v1', sheetUrl: 'kp-assistant.sheetUrl.v1',
    responsible: 'kp-assistant.responsible.v1',
  };
  /* Таблица реестра в Google Sheets (можно заменить в окне реестра) */
  const DEFAULT_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1C9-9oIB-64Hu3PTFzKivmqMKjP8ok-TRYn2jFds8qK4/edit';
  const REG_HEADERS = ['№ КП', 'Дата', 'Покупатель', 'Позиций', 'Наценка, %', 'Итого с НДС, ₽', 'В т.ч. НДС, ₽', 'Поставщики', 'Доставка', 'Срок поставки', 'Оплата'];

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  let uidSeq = 0;
  function uid() {
    if (U.uid) return U.uid();
    uidSeq += 1;
    return 'i' + Date.now().toString(36) + uidSeq.toString(36) + Math.random().toString(36).slice(2, 6);
  }
  function esc(s) {
    if (U.esc) return U.esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function todayISO() {
    if (U.todayISO) return U.todayISO();
    const d = new Date(), p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function isoToRu(iso) {
    if (U.isoToRu) return U.isoToRu(iso);
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? m[3] + '.' + m[2] + '.' + m[1] : (iso || '');
  }
  /* Хранилище: в приложении данные лежат в файле рядом с программой
     (через IPC), в браузере — в localStorage. */
  function lsGet(key, fallback) {
    try {
      if (window.kp && window.kp.storeGet) {
        const v = window.kp.storeGet(key);
        return v == null ? fallback : JSON.parse(v);
      }
      const v = localStorage.getItem(key);
      return v == null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  }
  function lsSet(key, value) {
    try {
      if (window.kp && window.kp.storeSet) return window.kp.storeSet(key, value);
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) { return false; }
  }
  function lastNumber() { const n = parseInt(lsGet(LS.last, 0), 10); return Number.isFinite(n) ? n : 0; }
  function nextNumber() { return String(lastNumber() + 1); }

  /* ---------- Состояние ---------- */
  function newRow() { return { id: uid(), name: '', qty: '', unit: '', price: '', priceKind: '', category: '', sum: '' }; }
  function newInvoice() { return { id: uid(), supplier: '', markup: '', rows: [newRow()] }; }
  function defaultState() {
    return {
      number: nextNumber(), date: todayISO(),
      supplier: Object.assign({}, DEFAULT_SUPPLIER),
      buyer: '',
      delivery: { included: '', cost: '', where: '', term: '', asLine: false },
      payment: { type: '', percent: '', term: '', rest: '' },
      signers: Object.assign({}, DEFAULT_SIGNERS, getResponsible() ? { manager: getResponsible() } : {}),
      invoices: [newInvoice()],
    };
  }
  function loadDraft() {
    const d = lsGet(LS.draft, null);
    if (!d || typeof d !== 'object' || !Array.isArray(d.invoices)) return null;
    const st = defaultState();
    st.number = String(d.number == null ? st.number : d.number);
    st.date = d.date || st.date;
    st.buyer = String(d.buyer || '');
    st.supplier = Object.assign({}, DEFAULT_SUPPLIER, d.supplier || {});
    st.delivery = Object.assign({}, st.delivery, d.delivery || {});
    st.payment = Object.assign({}, st.payment, d.payment || {});
    st.signers = Object.assign({}, DEFAULT_SIGNERS, d.signers || {});
    st.invoices = d.invoices.map(inv => ({
      id: inv.id || uid(),
      supplier: String(inv.supplier || ''),
      rows: (Array.isArray(inv.rows) ? inv.rows : []).map(r => ({
        id: r.id || uid(), name: String(r.name || ''), qty: String(r.qty == null ? '' : r.qty),
        unit: String(r.unit || ''), price: String(r.price == null ? '' : r.price),
        priceKind: String(r.priceKind || ''),
        category: r.category == null ? '' : String(r.category),
      })),
    }));
    if (!st.invoices.length) st.invoices = [newInvoice()];
    return st;
  }

  let state = loadDraft() || defaultState();
  let generated = null;   // результат последнего расчёта
  let stale = false;
  let pdfTarget = null;
  let saveTimer = null;
  let toastTimer = null;

  /* ---------- Правила расчёта (наценки, порог, НДС) ---------- */
  function sanitizeRules(raw) {
    const num = (v, def, min, max) => { const n = parseNum(v); return Number.isFinite(n) && n >= min && n <= max ? n : def; };
    const r = raw || {};
    return {
      markup: num(r.markup, DEFAULT_RULES.markup, 0, 1000),
      markupAlt: num(r.markupAlt, DEFAULT_RULES.markupAlt, 0, 1000),
      threshold: num(r.threshold, DEFAULT_RULES.thresholdCents / 100, 0, 1e12),
      vat: num(r.vat, DEFAULT_RULES.vat, 0, 100),
      thresholdEnabled: !!(r && r.thresholdEnabled),
      categoryRules: Array.isArray(r && r.categoryRules) ? r.categoryRules.map(c => ({
        category: String(c && c.category != null ? c.category : ''),
        keywords: Array.isArray(c && c.keywords) ? c.keywords.map(k => String(k).toLowerCase()).filter(Boolean) : [],
      })).filter(c => c.category) : [],
    };
  }
  let rules = sanitizeRules(lsGet(LS.rules, null));
  function coreRules() {
    return { markup: rules.markup, markupAlt: rules.markupAlt, thresholdCents: Math.round(rules.threshold * 100), vat: rules.vat, thresholdEnabled: rules.thresholdEnabled, categoryRules: rules.categoryRules || [] };
  }
  function rate(v) { return String(v).replace('.', ','); }
  function openSettings() {
    $('#rule-markup').value = rate(rules.markup);
    $('#rule-markup-alt').value = rate(rules.markupAlt);
    $('#rule-threshold').value = rate(rules.threshold);
    $('#rule-vat').value = rate(rules.vat);
    $('#rule-threshold-enabled').checked = !!rules.thresholdEnabled;
    // AI-auth: загружаем из хранилища
    aiLoadAuth();
    $('#settings-overlay').hidden = false;
  }
  function closeSettings() { $('#settings-overlay').hidden = true; }
  function saveSettings() {
    rules = sanitizeRules({
      markup: $('#rule-markup').value, markupAlt: $('#rule-markup-alt').value,
      threshold: $('#rule-threshold').value, vat: $('#rule-vat').value,
      thresholdEnabled: $('#rule-threshold-enabled').checked,
      categoryRules: (rules.categoryRules || []),
    });
    lsSet(LS.rules, rules);
    // AI-auth сохраняем
    aiSaveAuth();
    closeSettings();
    renderInvoices();
    if (generated) { stale = true; $('#stale').hidden = false; }
    toast('Настройки расчёта сохранены');
  }
  /* ---------- AI-помощник (DeepSeek) ---------- */
  let aiAuth = { cookieHeader: '', token: '', apiKey: '', model: 'deepseek-reasoner' };

  async function aiLoadAuth() {
    try {
      const a = await window.kp.aiGetAuth();
      aiAuth.cookieHeader = a.cookieHeader || '';
      aiAuth.token = a.token || '';
      aiAuth.apiKey = a.apiKey || '';
    } catch (e) { /* не в приложении — браузере */ }
    $('#ai-cookie').value = aiAuth.cookieHeader;
    $('#ai-token').value = aiAuth.token;
    $('#ai-apikey').value = aiAuth.apiKey;
    $('#ai-model').value = aiAuth.model;
    aiUpdateStatus();
  }
  function aiUpdateStatus() {
    const el = $('#ai-status');
    if (!el) return;
    if ((aiAuth.cookieHeader && aiAuth.token) || aiAuth.apiKey) {
      el.textContent = 'настроено';
      el.className = 'static ok';
    } else {
      el.textContent = 'не настроено';
      el.className = 'static';
    }
  }
  async function aiSaveAuth() {
    aiAuth.cookieHeader = $('#ai-cookie').value.trim();
    aiAuth.token = $('#ai-token').value.trim();
    aiAuth.apiKey = $('#ai-apikey').value.trim();
    aiAuth.model = $('#ai-model').value;
    try { await window.kp.aiSetAuth(aiAuth.cookieHeader, aiAuth.token, aiAuth.apiKey); } catch (e) { /* браузер */ }
    aiUpdateStatus();
  }
  /* окно входа в DeepSeek: открывает chat.deepseek.com,
     пользователь входит и нажимает «Готово» — IPC сохраняет cookie+токен */
  async function aiLogin() {
    if (!window.kp || typeof window.kp.aiLogin !== 'function') {
      toast('Окно входа доступно только в приложении');
      return;
    }
    const btn = $('#ai-login');
    if (btn) { btn.disabled = true; btn.textContent = 'Вход…'; }
    try {
      const res = await window.kp.aiLogin();
      if (res && res.ok) {
        toast('Вход в DeepSeek выполнен — авторизация сохранена');
      } else {
        toast('Вход не выполнен: ' + ((res && res.error) || 'закрыто без авторизации'));
      }
    } catch (e) {
      toast('Ошибка входа: ' + (e && e.message ? e.message : 'неизвестно'));
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Войти в DeepSeek'; }
      await aiLoadAuth();
    }
  }

  /* вызов модели; cb(err, text) */
  async function aiCall(messages, cb) {
    if (!aiAuth.cookieHeader || !aiAuth.token) {
      cb(new Error('Не настроена авторизация DeepSeek. Откройте «Настройки → AI-помощник» и укажите cookie + токен.'));
      return;
    }
    if (!window.kp || typeof window.kp.aiComplete !== 'function') {
      cb(new Error('AI-соединение недоступно. Запущите приложение в портативной сборке (где AI встроена).'));
      return;
    }
    const busy = $('#ai-busy');
    if (busy) { busy.textContent = 'AI работает…'; }
    try {
      const res = await window.kp.aiComplete(messages, { model: aiAuth.model });
      if (res.ok) cb(null, res.text);
      else cb(new Error(res.error || 'Ошибка AI'));
    } catch (e) {
      cb(e);
    } finally {
      if (busy) { busy.textContent = ''; }
    }
  }

  function aiCollectPositions() {
    const out = [];
    state.invoices.forEach((inv, invIdx) => {
      inv.rows.forEach((r, idx) => {
        if (isBlankRow(r)) return;
        out.push({ key: invIdx + ':' + idx, invoice: invIdx + 1, row: idx + 1, name: r.name, qty: r.qty, unit: r.unit, price: r.price, category: r.category });
      });
    });
    return out;
  }

  /* AI: подбор категорий для всех позиций */
  function aiCategorize() {
    const positions = aiCollectPositions();
    if (!positions.length) { toast('Нет позиций для анализа'); return; }
    const list = positions.map((p, i) => (i + 1) + '. ' + (p.name || '(пустое)')).join('\n');
    const cr = rules.categoryRules || [];
    const catList = cr.map(c => c.category).filter(Boolean);
    const msg = 'Ты помощник по формированию коммерческих предложений (КП).' +
      (catList.length ? ' Есть список категорий для сортировки: ' + catList.join('; ') + '.' +
        'Проанализируй список позиций и для каждой выбери одну категорию из этого списка (точное совпадение).' +
        'Если позицию нельзя однозначно отнести — выбери «Без категории».' :
        'Категоризация выключена — можно не указывать категории.') +
      'Возвращай ТОЛЬКО JSON: {"items":[{"i":номер,"category":"название категории"}]} без пояснений.\n\nПозиции:\n' + list;
    aiCall([{ role: 'user', content: msg }], (err, text) => {
      if (err) { aiResult(err.message, true); return; }
      const json = aiExtract(text);
      if (!json || !Array.isArray(json.items)) { aiResult('AI вернул некорректный JSON: ' + String(text).slice(0, 200), true); return; }
      // применим категории — по позиции по номеру в списке
      let applied = 0;
      positions.forEach((p, i) => {
        const item = json.items.find((it) => Number(it.i) === i + 1);
        if (item && item.category && catList.indexOf(item.category) >= 0) {
          const [invIdx, rowIdx] = p.key.split(':').map(Number);
          state.invoices[invIdx].rows[rowIdx].category = item.category;
          applied++;
        }
      });
      renderInvoices();
      aiResult('Категории применены к ' + applied + ' позиций.', false);
    });
  }

  /* AI: проверка формулировок */
  function aiCheck() {
    const positions = aiCollectPositions();
    if (!positions.length) { toast('Нет позиций для анализа'); return; }
    const list = positions.map((p, i) => (i + 1) + '. ' + (p.name || '(пустое)')).join('\n');
    const msg = 'Ты помощник по формированию коммерческого предложения (КП). Проверь формулировки позиций:' +
      'они должны быть чёткими, без опечаток, с указанием размера/типа/производителя где уместно.' +
      'Исправь неясные или сбитые формулировки. Возвращай ТОЛЬКО JSON: {"items":[{"i":номер,"name":"исправленное наименование"}]} без пояснений.' +
      'Если наименование уже корректно — оставь без изменений.\n\nПозиции:\n' + list;
    aiCall([{ role: 'user', content: msg }], (err, text) => {
      if (err) { aiResult(err.message, true); return; }
      const json = aiExtract(text);
      if (!json || !Array.isArray(json.items)) { aiResult('AI вернул некорректный JSON: ' + String(text).slice(0, 200), true); return; }
      let applied = 0;
      positions.forEach((p, i) => {
        const item = json.items.find((it) => Number(it.i) === i + 1);
        if (item && item.name && item.name !== p.name) {
          const [invIdx, rowIdx] = p.key.split(':').map(Number);
          state.invoices[invIdx].rows[rowIdx].name = item.name;
          applied++;
        }
      });
      renderInvoices();
      aiResult('Формулировки обновлены в ' + applied + ' позиций.', false);
    });
  }

  function aiResult(msg, isError) {
    const el = $('#ai-result');
    el.hidden = false;
    el.innerHTML = '<div class="check-line ' + (isError ? 'warn' : 'ok') + '">' + esc(msg) + '</div>';
    toast(isError ? 'Ошибка AI' : 'AI: ' + msg);
  }

  function aiExtract(text) {
    if (window.KPCore && typeof window.KPCore.extractJson === 'function') return window.KPCore.extractJson(text);
    // fallback в простой парсер
    try { return JSON.parse(String(text).trim()); } catch (e) { return null; }
  }

  /* AI: распознавание позиций из текста счёта (в PDF-overlay) */
  async function aiParsePdfText() {
    const text = ($('#pdf-text').value || '').trim();
    if (!text) { toast('Сначала вставьте текст счёта'); return; }
    $('#pdf-info').textContent = 'AI распознаёт позиции…';
    const msg = 'Ты помощник по обработке счетов поставщиков. Из текста счёта выдели позиции (товары/работы/услуги).' +
      'Для каждой позиции: наименование, количество, единицу измерения, цену, сумму.' +
      'Игнорируй реквизиты (ИНН, банк, подписи, итоговые строки, номера). Возвращай ТОЛЬКО JSON: {"supplier":"название","items":[{"name":"…","qty":…,"unit":"…","price":…,"sum":…}]} без пояснений.' +
      'Числа — как числа (с плавающей точкой). Если единицу не определить — оставь "".\n\nТекст счёта:\n' + text;
    aiCall([{ role: 'user', content: msg }], (err, out) => {
      if (err) {
        $('#pdf-info').textContent = '';
        aiResult(err.message, true);
        return;
      }
      const json = aiExtract(out);
      if (!json || !Array.isArray(json.items)) { aiResult('AI вернул некорректный JSON: ' + String(out).slice(0, 200), true); return; }
      // показываем результат в таблице pdf
      renderPdfAiResult(json);
    });
  }

  function renderPdfAiResult(json) {
    const tbody = $('#pdf-table tbody');
    tbody.innerHTML = json.items.map((it, i) =>
      '<tr>' +
      '<td><input type="checkbox" data-f="use" checked></td>' +
      '<td>' + (i + 1) + '</td>' +
      '<td><input type="text" data-f="name" value="' + esc(it.name || '') + '"></td>' +
      '<td><input type="text" data-f="qty" value="' + esc(it.qty || '') + '"></td>' +
      '<td><input type="text" data-f="unit" value="' + esc(it.unit || '') + '"></td>' +
      '<td><input type="text" data-f="price" value="' + esc(it.price || '') + '"></td>' +
      '<td data-f="sum">' + esc(it.sum || '') + '</td>' +
      '</tr>'
    ).join('');
    if (json.supplier) { $('#pdf-supplier').value = json.supplier; }
    $('#pdf-result').hidden = false;
    $('#pdf-info').textContent = 'AI-распознавание: ' + json.items.length + ' позиций';
    $('#pdf-warn').textContent = 'Проверьте строки: исправьте или снимите галочку, затем нажмите «Добавить выбранные».';
    $('#pdf-skipped').innerHTML = '';
  }
  function resetSettings() {
    $('#rule-markup').value = String(DEFAULT_RULES.markup);
    $('#rule-markup-alt').value = String(DEFAULT_RULES.markupAlt);
    $('#rule-threshold').value = String(DEFAULT_RULES.thresholdCents / 100);
    $('#rule-vat').value = String(DEFAULT_RULES.vat);
  }

  /* ---------- Реестр КП ---------- */
  function loadRegistry() {
    const list = lsGet(LS.registry, []);
    return Array.isArray(list) ? list : [];
  }
  function saveRegistry(list) {
    if (lsSet(LS.registry, list)) return true;
    return lsSet(LS.registry, list.map(e => Object.assign({}, e, { snapshot: null })));   // не хватило места — без черновиков
  }
  /* Папка реестра КП на рабочем столе: <рабочий стол>/Реестр КП */
  const REGISTRY_DIR_NAME = 'Реестр КП';
  async function registryFolder() {
    let desk = '';
    if (window.kp && window.kp.desktop) {
      const r = await window.kp.desktop();
      if (r && r.ok && r.path) desk = r.path;
    }
    if (!desk) desk = '';
    return desk ? (desk.replace(/[\\/]+$/, '') + '/' + REGISTRY_DIR_NAME) : '';
  }
  /* Выгрузить готовый документ в папку реестра (без диалога). */
  async function exportKpToDesktop() {
    if (!generated) return;
    if (!window.kp || !window.kp.saveToFolder) return;
    const folder = await registryFolder();
    if (!folder) return;
    const html = buildDocHtml();
    if (!html) return;
    const fname = 'КП-' + state.number + '_' + isoToRu(state.date).replace(/\./g, '-') + '.html';
    const res = await window.kp.saveToFolder(folder, fname, html);
    if (res && res.ok) toast('КП выгружено в папку реестра');
  }
  function oneLine(s) { return U.oneLine ? U.oneLine(s) : String(s == null ? '' : s).replace(/[\t\r\n]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function plainMoney(cents) { return U.plainMoney ? U.plainMoney(cents) : (Math.round(cents) / 100).toFixed(2).replace('.', ','); }
  function upsertRegistry(res) {
    const entry = {
      number: state.number, date: state.date, buyer: state.buyer.trim(), count: res.count, pct: res.pct,
      totalCents: res.totalCents, vatCents: res.vatCents,
      suppliers: res.bySupplier.map(g => g.supplier).join(', '),
      delivery: deliveryText(state.delivery), term: state.delivery.term.trim(), payment: paymentText(state.payment),
      snapshot: JSON.parse(JSON.stringify(state)),
    };
    const list = loadRegistry();
    const i = list.findIndex(e => String(e.number) === String(entry.number));
    if (i >= 0) list[i] = entry; else list.push(entry);
    list.sort((a, b) => (parseInt(a.number, 10) || 0) - (parseInt(b.number, 10) || 0));
    saveRegistry(list);
    updateRegistryButton();
  }
  function updateRegistryButton() { $('#btn-registry').textContent = 'Реестр КП (' + loadRegistry().length + ')'; }
  function regRowValues(e) {
    return [e.number, isoToRu(e.date), oneLine(e.buyer), e.count, rate(e.pct), plainMoney(e.totalCents), plainMoney(e.vatCents),
      oneLine(e.suppliers), oneLine(e.delivery), oneLine(e.term), oneLine(e.payment)];
  }
  function renderRegistry() {
    const q = $('#registry-search').value.trim().toLowerCase();
    const list = loadRegistry().filter(e => !q || [e.number, e.buyer, e.suppliers]
      .some(v => String(v == null ? '' : v).toLowerCase().includes(q)));
    $('#registry-body').innerHTML = list.length ? list.map(e =>
      '<tr data-num="' + esc(e.number) + '">' +
        '<td>' + esc(e.number) + '</td>' +
        '<td>' + esc(isoToRu(e.date)) + '</td>' +
        '<td>' + esc(oneLine(e.buyer)) + '</td>' +
        '<td class="num">' + e.count + '</td>' +
        '<td class="num">' + rate(e.pct) + '%</td>' +
        '<td class="num">' + fmtCents(e.totalCents) + '</td>' +
        '<td class="acts">' +
          '<button class="btn small" type="button" data-act="reg-open"' + (e.snapshot ? '' : ' disabled title="Черновик не сохранён"') + '>Открыть</button>' +
          '<button class="btn small" type="button" data-act="reg-copy">Строка</button>' +
          '<button class="btn small danger" type="button" data-act="reg-del">Удалить</button>' +
        '</td></tr>').join('')
      : '<tr><td colspan="7" class="empty">Пока нет сформированных КП</td></tr>';
  }
  function openRegistry() {
    $('#registry-search').value = '';
    $('#sheet-url').value = lsGet(LS.sheetUrl, DEFAULT_SHEET_URL) || '';
    renderRegistry();
    $('#registry-overlay').hidden = false;
  }
  function closeRegistry() { $('#registry-overlay').hidden = true; }
  function openFromRegistry(num) {
    const e = loadRegistry().find(x => String(x.number) === String(num));
    if (!e || !e.snapshot) { toast('Черновик этого КП не сохранён'); return; }
    state = JSON.parse(JSON.stringify(e.snapshot));
    closeRegistry();
    resetView();
    if (generate(true)) {
      $('#preview').scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast('КП № ' + num + ' открыто');
    }
  }
  function copyRegRow(num) {
    const e = loadRegistry().find(x => String(x.number) === String(num));
    if (e) copyText(regRowValues(e).join('\t'), 'Строка скопирована — вставьте в Google Sheets');
  }
  function copyText(text, okMsg) {
    const done = () => toast(okMsg || 'Скопировано');
    if (window.kp && window.kp.copy) { window.kp.copy(text, done); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('Не удалось скопировать'); }
    ta.remove();
  }
  function deleteRegEntry(num) {
    saveRegistry(loadRegistry().filter(e => String(e.number) !== String(num)));
    renderRegistry(); updateRegistryButton();
    toast('КП № ' + num + ' удалено из реестра');
  }
  function onRegistryClick(e) {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const tr = btn.closest('[data-num]');
    if (!tr) return;
    const num = tr.dataset.num, act = btn.dataset.act;
    if (act === 'reg-open') openFromRegistry(num);
    else if (act === 'reg-copy') copyRegRow(num);
    else if (act === 'reg-del') {
      if (btn.dataset.armed) { deleteRegEntry(num); return; }
      btn.dataset.armed = '1'; btn.textContent = 'Точно удалить?';
      setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.textContent = 'Удалить'; } }, 3000);
    }
  }

  /* ---------- CSV ---------- */
  function csvCell(v) {
    if (U.csvCell) return U.csvCell(v);
    const s = String(v == null ? '' : v);
    return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCsv(rows) { return U.toCsv ? U.toCsv(rows) : '\uFEFF' + rows.map(r => r.map(csvCell).join(';')).join('\r\n'); }
  function exportRegistryCsv() {
    download('Реестр-КП.csv', toCsv([REG_HEADERS].concat(loadRegistry().map(regRowValues))), 'text/csv;charset=utf-8');
  }
  /* Экспорт в Excel (.xlsx): лист «КП» — полноценный документ (как на экране),
     лист «Позиции» — расширенная таблица. В приложении вызывает нативное
     сохранение через основной процесс; в браузере отключается. */
  function exportExcel() {
    if (!generated) return;
    if (stale && !generate(true)) return;
    if (!window.kp || !window.kp.exportXlsx) {
      toast('Excel-сохранение доступно только в приложении');
      return;
    }
    const res = generated.res;
    const s = state.supplier;
    const dateRu = isoToRu(state.date);
    const supParts = [s.name, s.inn ? 'ИНН ' + s.inn : '', s.kpp ? 'КПП ' + s.kpp : '', s.address, s.phone ? 'тел.: ' + s.phone : '']
      .map(x => (x || '').trim()).filter(Boolean);
    const buyer = state.buyer.trim();

    // ---- лист «КП»: документ в виде ячеек со стилями ----
    const T = 3, H = 1, M = 4, TOT = 2, B = 6, NORM = 0, SIG = 5;
    const rows = [];
    // заголовок (объединяем по 6 колонкам)
    rows.push([{ v: 'Коммерческое предложение № ' + state.number.trim() + ' от ' + dateRu, s: T, m: 6 }]);
    rows.push([]);
    // банковские реквизиты — если заполнены
    if (s.bank || s.bik || s.ks || s.rs) {
      rows.push([{ v: 'Банк получателя', s: B, m: 6 }]);
      rows.push([{ v: s.bank, s: B }, { v: 'БИК', s: B }, { v: s.bik, s: B }]);
      rows.push([{ v: '', s: B }, { v: 'Сч. №', s: B }, { v: s.ks, s: B }]);
      rows.push([{ v: 'Получатель', s: B }, { v: 'р/с', s: B }, { v: s.rs, s: B }]);
      rows.push([{ v: s.name + (s.inn ? '  |  ИНН ' + s.inn : '') + (s.kpp ? '  |  КПП ' + s.kpp : ''), s: B, m: 6 }]);
      rows.push([]);
    }
    // стороны
    if (supParts.length || buyer) {
      const partyRows = [];
      if (supParts.length) partyRows.push([{ v: 'Поставщик: ' + supParts.join(', '), s: NORM, m: 6 }]);
      if (buyer) partyRows.push([{ v: 'Покупатель: ' + buyer.replace(/\n/g, ', '), s: NORM, m: 6 }]);
      rows.push(...partyRows);
      rows.push([]);
    }
    // таблица позиций
    rows.push([{ v: '№', s: H }, { v: 'Наименование', s: H }, { v: 'Кол-во', s: H }, { v: 'Ед.', s: H }, { v: 'Цена с НДС', s: H }, { v: 'Сумма с НДС', s: H }]);
    res.items.forEach(it => {
      rows.push([
        { v: it.no, s: B },
        { v: it.name, s: B },
        { v: fmtQty(it.qty), s: B },
        { v: it.unit, s: B },
        { v: plainMoney(it.priceCents), s: M },
        { v: plainMoney(it.sumCents), s: M },
      ]);
    });
    rows.push([]);
    // условия
    const condParts = [];
    const delText = deliveryText(state.delivery);
    if (delText) condParts.push('Доставка: ' + delText);
    if (state.delivery.term.trim()) condParts.push('Срок поставки: ' + state.delivery.term.trim());
    const payText = paymentText(state.payment);
    if (payText) condParts.push('Оплата: ' + payText);
    if (condParts.length) {
      rows.push([{ v: 'Условия поставки и оплаты', s: H, m: 6 }]);
      condParts.forEach(c => rows.push([{ v: c, s: NORM, m: 6 }]));
      rows.push([]);
    }
    // итоги
    rows.push([{ v: 'Итого с НДС:', s: TOT }, { v: '', s: TOT, m: 4 }, { v: plainMoney(res.totalCents), s: M }]);
    rows.push([{ v: 'В том числе НДС (' + rate(res.rules.vat) + '%):', s: TOT }, { v: '', s: TOT, m: 4 }, { v: plainMoney(res.vatCents), s: M }]);
    rows.push([]);
    rows.push([{ v: 'Сумма прописью: ' + res.words.text, s: NORM, m: 6 }]);
    rows.push([{ v: 'Всего наименований ' + res.count + ', на сумму ' + fmtCents(res.totalCents) + ' руб.', s: NORM, m: 6 }]);
    rows.push([]);
    // подписи
    rows.push([{ v: 'Руководитель', s: SIG }, { v: state.signers.director, s: SIG }, { v: 'Бухгалтер', s: SIG }, { v: state.signers.accountant, s: SIG }, { v: 'Менеджер', s: SIG }, { v: state.signers.manager, s: SIG }]);

    // ---- лист «Позиции» ----
    const posRows = [[{ v: '№', s: H }, { v: 'Наименование', s: H }, { v: 'Кол-во', s: H }, { v: 'Ед.', s: H }, { v: 'Цена с НДС', s: H }, { v: 'Сумма с НДС', s: H }, { v: 'Поставщик', s: H }, { v: 'Категория', s: H }]];
    res.items.forEach(it => posRows.push([
      { v: it.no, s: B }, { v: it.name, s: B }, { v: fmtQty(it.qty), s: B }, { v: it.unit, s: B },
      { v: plainMoney(it.priceCents), s: M }, { v: plainMoney(it.sumCents), s: M },
      { v: it.origin === 'delivery' ? 'Доставка' : it.supplier, s: B }, { v: it.category || '', s: B },
    ]));

    window.kp.exportXlsx('КП-' + state.number + '_' + isoToRu(state.date).replace(/\./g, '-') + '.xlsx',
      [{ name: 'КП', rows }, { name: 'Позиции', rows: posRows }]);
  }

  /* ---------- Разбор счёта из PDF (текст, без ИИ) ---------- */
  function openPdf(invId) {
    pdfTarget = invId;
    $('#pdf-text').value = '';
    $('#pdf-info').textContent = '';
    $('#pdf-warn').textContent = '';
    $('#pdf-result').hidden = true;
    // ползунок наценки: предзаполняем текущей наценкой счёта или глобальной
    const cur = pdfTarget && findInvoice(pdfTarget);
    const mp0 = Number.isFinite(parseNum(cur && cur.markup)) && parseNum(cur && cur.markup) >= 0 ? parseNum(cur.markup) : rules.markup;
    $('#pdf-markup').value = String(mp0);
    $('#pdf-markup-val').textContent = rate(mp0) + '%';
    $('#pdf-overlay').hidden = false;
    setTimeout(() => $('#pdf-text').focus(), 30);
  }
  function closePdf() { $('#pdf-overlay').hidden = true; pdfTarget = null; }
  function bindPdfMarkup() {
    const el = $('#pdf-markup');
    if (!el) return;
    el.addEventListener('input', () => {
      const v = parseNum(el.value);
      $('#pdf-markup-val').textContent = rate(Number.isFinite(v) ? v : 0) + '%';
    });
  }
  /* Нативный выбор PDF-файла: текст извлекается в основном процессе
     (без сторонних зависимостей) и ложится в поле для проверки. */
  async function pickPdfFile() {
    if (!window.kp || !window.kp.pickPdf) {
      toast('Откройте PDF-счёт и вставьте текст вручную');
      return;
    }
    const res = await window.kp.pickPdf();
    if (res && res.canceled) return;
    const text = (res && res.text) || '';
    $('#pdf-text').value = text;
    $('#pdf-info').textContent = res.filePath ? 'Файл: ' + res.filePath : '';
    if (!text.trim()) {
      $('#pdf-warn').textContent = 'В этом PDF нет текста — вероятно, это скан. Разобрать нельзя.';
    } else {
      $('#pdf-warn').textContent = '';
      runPdfParse();
    }
  }
  /* Распознать фото/скан счёта через Tesseract.js (локально, без интернета).
     Результат ложится в поле #pdf-text, затем обычный разбор строк. */
  async function pickImageForOcr() {
    if (!window.kp || !window.kp.pickImage || !window.kp.ocrImage) {
      toast('Распознавание фото доступно только в приложении');
      return;
    }
    const picked = await window.kp.pickImage();
    if (!picked || picked.canceled) return;
    toast('Распознаю изображение…');
    const res = await window.kp.ocrImage(picked.filePath);
    if (res && res.error) { toast('Ошибка распознавания: ' + res.error); return; }
    const text = (res && res.text) || '';
    $('#pdf-text').value = text;
    $('#pdf-info').textContent = 'Изображение: ' + picked.filePath +
      (res && res.confidence != null ? ' · уверенность ' + Math.round(res.confidence) + '%' : '');
    if (!text.trim()) {
      $('#pdf-warn').textContent = 'Текст на изображении не распознан. Снимите фото чётко, при необходимости увеличьте разборчивость и попробуйте ещё раз.';
    } else {
      $('#pdf-warn').textContent = '';
      runPdfParse();
      // runPdfParse перезаписывает #pdf-info — добавляем источник к результату
      const srcInfo = 'Изображение: ' + picked.filePath +
        (res && res.confidence != null ? ' · уверенность ' + Math.round(res.confidence) + '%' : '');
      $('#pdf-info').textContent = (($('#pdf-info').textContent || '') + ' · ' + srcInfo).trim();
      toast('Текст распознан, проверяйте строки');
    }
  }

  async function pickExcelFile(invId) {
    if (!window.kp || !window.kp.pickFile) {
      toast('Загрузка из файла доступна только в приложении');
      return;
    }
    const res = await window.kp.pickFile('excel');
    if (!res || res.canceled) return;
    if (res.kind === 'error') { toast('Ошибка файла: ' + (res.error || 'не удалось прочитать')); return; }
    let text;
    if (res.kind === 'xlsx' || res.kind === 'xls') {
      // rows — массив массивов строк; превращаем в TSV для общего parsePasted
      text = (res.rows || []).map(r => (r || []).map(c => c == null ? '' : String(c)).join('\t')).join('\n');
    } else {
      text = res.text || '';
    }
    if (!text.trim()) { toast('В файле нет данных для загрузки'); return; }
    const parsed = parsePasted(text);
    if (!parsed.rows.length) {
      // диагностика: что в файле и какие столбцы видны
      const lines = text.split('\n').filter(l => l.trim()).slice(0, 3);
      const preview = lines.map(l => l.replace(/\t/g, ' | ').slice(0, 80)).join('\n');
      toast('Не удалось распознать позиции в файле. Проверьте, что есть столбцы «Наименование / Кол-во / Ед. / Цена». Прелюдий файла: ' + preview);
      return;
    }
    const inv = findInvoice(invId);
    if (!inv) return;
    const all = parsed.rows.map(r => Object.assign(newRow(), r));
    if (inv.rows.length === 1 && isBlankRow(inv.rows[0])) inv.rows = [];
    const { rows: merged, mergedCount } = mergeRows(inv.rows, all);
    inv.rows = merged;
    renderInvoices(); touch();
    toast('Загружено позиций: ' + all.length + (parsed.skipped ? ', пропущено: ' + parsed.skipped : '') + (mergedCount ? ', складывано в одну: ' + mergedCount : ''));
  }

  function runPdfParse() {
    const parsed = parseInvoiceText($('#pdf-text').value);
    const bad = parsed.rows.filter(r => !r.ok).length;
    $('#pdf-table tbody').innerHTML = parsed.rows.map((r, i) =>
      '<tr data-i="' + i + '" data-kind="' + esc(r.priceKind) + '">' +
        '<td class="w-chk"><input type="checkbox" data-f="use" checked></td>' +
        '<td class="no">' + (i + 1) + '</td>' +
        '<td><input type="text" data-f="name" value="' + esc(r.name) + '"></td>' +
        '<td class="w-qty"><input type="text" data-f="qty" value="' + esc(fmtQty(r.qty)) + '"></td>' +
        '<td class="w-unit"><input type="text" data-f="unit" value="' + esc(r.unit) + '"></td>' +
        '<td class="w-price"><input type="text" data-f="price" value="' + esc(plainMoney(toCents(r.price))) + '"></td>' +
        '<td class="w-kind">' + (r.priceKind === 'incl' ? 'с НДС' : (r.priceKind === 'excl' ? 'без НДС' : '')) + '</td>' +
        '<td class="w-sum" data-f="sum">' + (r.sum == null ? '—' : fmtCents(toCents(r.sum))) +
          (r.ok ? '' : ' <span class="tag-warn" title="Кол-во × цена не совпадает с суммой в счёте">⚠</span>') + '</td>' +
      '</tr>').join('');
    $('#pdf-supplier').value = parsed.supplier || '';
    $('#pdf-info').textContent = 'Найдено позиций: ' + parsed.rows.length +
      (parsed.skipped ? ', не разобрано строк: ' + parsed.skipped : '') +
      (bad ? ', с несовпадением суммы: ' + bad : '');
    // список строк, которые не распознались — чтобы пользователь мог увидеть и вручную добавить
    const sk = parsed.skippedLines || [];
    $('#pdf-skipped').innerHTML = sk.length
      ? '<b>Не разобрано (' + sk.length + '):</b><ul class="skip-list">' + sk.map(s => '<li>' + esc(s) + '</li>').join('') + '</ul>'
      : '';
    $('#pdf-warn').textContent = parsed.rows.length
      ? 'Проверьте строки: исправьте или снимите галочку, затем нажмите «Добавить выбранные».'
      : 'Строки вида «наименование — кол-во — цена» не найдены. Попробуйте вставить текст счёта целиком.';
    $('#pdf-result').hidden = false;
  }
  function addPdfRows() {
    const inv = findInvoice(pdfTarget);
    if (!inv) { closePdf(); return; }
    const rows = $$('#pdf-table tbody tr').filter(tr => $('input[data-f="use"]', tr).checked).map(tr => {
      const v = f => $('input[data-f="' + f + '"]', tr).value;
      const sumCell = $('td[data-f="sum"]', tr);
      const sum = sumCell ? (sumCell.textContent || '').replace(/[^\d.,]/g, '') : '';
      return Object.assign(newRow(), { name: v('name').trim(), qty: String(parseNum(v('qty'))), unit: v('unit').trim(), price: String(parseNum(v('price'))), priceKind: tr.getAttribute('data-kind') || '', category: '', sum: sum });
    }).filter(r => r.name && parseNum(r.qty) > 0 && parseNum(r.price) >= 0);
    if (!rows.length) { toast('Не выбрано ни одной корректной строки'); return; }
    const sup = $('#pdf-supplier').value.trim();
    if (sup && !inv.supplier.trim()) inv.supplier = sup;
    const mp = parseNum($('#pdf-markup').value);
    if (Number.isFinite(mp) && mp >= 0) inv.markup = String(mp);
    if (inv.rows.length === 1 && isBlankRow(inv.rows[0])) inv.rows = [];
    const { rows: merged, mergedCount } = mergeRows(inv.rows, rows);
    inv.rows = merged;
    closePdf();
    renderInvoices(); touch();
    toast('Добавлено позиций: ' + rows.length + (mergedCount ? ', складывано в одну: ' + mergedCount : ''));
  }

  /* ---------- Уведомления ---------- */
  function toast(msg) {
    if (undoStack.length === 0) { const el = $('#undo-toast'); if (el) el.hidden = true; }
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function autosave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      const ok = lsSet(LS.draft, state);
      $('#autosave-note').textContent = ok ? 'Черновик сохранён в браузере' : 'Автосохранение недоступно — пользуйтесь «Сохранить черновик»';
    }, 400);
  }
  /* 3.14: undo-буфер — последний удалённый элемент (строка или счёт)
     можно восстановить кнопкой «Отменить» (Ctrl+Z или тап по тосту). */
  let undoStack = [];   // { kind, invId, rowId?, invoice? }
  function pushUndo(entry) { undoStack.push(entry); if (undoStack.length > 20) undoStack.shift(); }
  function undoLast() {
    const entry = undoStack.pop();
    if (!entry) { toast('Nothing to undo'); return; }
    if (entry.kind === 'row') {
      const inv = findInvoice(entry.invId);
      if (inv) {
        const r = entry.row;
        if (!r) return;
        // восстанавливаем в исходную позицию
        const at = Math.max(0, Math.min(entry.rowIndex, inv.rows.length));
        inv.rows.splice(at, 0, r);
        renderInvoices(); touch();
        toast('Строка восстановлена');
      }
    } else if (entry.kind === 'invoice') {
      const inv = entry.invoice;
      if (inv && !findInvoice(inv.id)) {
        state.invoices.splice(entry.index, 0, inv);
        renderInvoices(); touch();
        toast('Счёт восстановлен');
      }
    }
  }
  function showUndoToast() {
    const el = $('#undo-toast');
    if (!el) return;
    el.hidden = false;
    el.textContent = 'Отменить последнее действие (Ctrl+Z)';
    clearTimeout(el._timer);
    el._timer = setTimeout(() => { el.hidden = true; }, 5000);
  }

  function touch() {
    if (generated) { stale = true; $('#stale').hidden = false; }
    $('#errors').hidden = true;
    updateLive();
    autosave();
  }

  /* ---------- Живой промежуточный итог (без полной валидации) ---------- */
  function updateLive() {
    const el = $('#sec-live');
    if (!el) return;
    let total = 0;
    let cnt = 0;
    for (const inv of state.invoices) {
      for (const r of inv.rows) {
        if (isBlankRow(r)) continue;
        cnt += 1;
        total += lineSumCents(toCents(parseNum(r.price)), parseNum(r.qty));
      }
    }
    if (!cnt) { el.hidden = true; return; }
    el.hidden = false;
    $('#live-count').textContent = String(cnt);
    $('#live-total').textContent = fmtCents(total);
    $('#live-vat').textContent = fmtCents(vatFromTotalCents(total, coreRules().vat));
    const R = coreRules();
    const base = total; // без учёта наценки — итоги по ценам счёта
    $('#live-note').textContent = 'Сумма по ценам счёта. Наценка и порог применяются при формировании КП.';
  }

  /* ---------- Форма ---------- */
  const SUP_FIELDS = ['name', 'inn', 'kpp', 'address', 'phone', 'bank', 'bik', 'ks', 'rs'];
  const SIGN_FIELDS = ['director', 'accountant', 'manager'];

  function syncFormFromState() {
    $('#number').value = state.number;
    $('#date').value = state.date;
    $('#buyer').value = state.buyer;
    $('#delivery-cost').value = state.delivery.cost;
    $('#delivery-where').value = state.delivery.where;
    $('#delivery-term').value = state.delivery.term;
    $$('input[name="delivery-included"]').forEach(r => { r.checked = r.value === state.delivery.included; });
    $('#payment-type').value = state.payment.type;
    $('#payment-percent').value = state.payment.percent;
    $('#payment-term').value = state.payment.term;
    $('#payment-rest').value = state.payment.rest;
    SUP_FIELDS.forEach(k => { $('#sup-' + k).value = state.supplier[k] || ''; });
    SIGN_FIELDS.forEach(k => { $('#sign-' + k).value = state.signers[k] || ''; });
    updateVisibility();
  }
  function updateVisibility() {
    const yes = state.delivery.included === 'yes';
    $('#f-delivery-cost').hidden = !yes;
    $('#f-delivery-where').hidden = !yes;
    const t = state.payment.type;
    $('#f-payment-percent').hidden = !(t === 'prepay' || t === 'partial');
    $('#f-payment-rest').hidden = t !== 'partial';
    $('#f-payment-term').hidden = !t;
  }
  function bindStatic() {
    $('#number').addEventListener('input', e => { state.number = e.target.value; touch(); });
    $('#date').addEventListener('input', e => { state.date = e.target.value; touch(); });
    $('#buyer').addEventListener('input', e => { state.buyer = e.target.value; touch(); });
    $('#delivery-included').addEventListener('change', e => {
      if (e.target.name !== 'delivery-included') return;
      state.delivery.included = e.target.value;
      updateVisibility(); touch();
    });
    $('#delivery-cost').addEventListener('input', e => { state.delivery.cost = e.target.value; touch(); });
    $('#delivery-where').addEventListener('input', e => { state.delivery.where = e.target.value; touch(); });
    $('#delivery-term').addEventListener('input', e => { state.delivery.term = e.target.value; touch(); });
    $('#payment-type').addEventListener('change', e => {
      state.payment.type = e.target.value;
      if (e.target.value === 'prepay' && !state.payment.percent.trim()) state.payment.percent = '100';
      if (e.target.value === 'partial' && !state.payment.percent.trim()) state.payment.percent = '50';
      if (e.target.value === 'postpay') state.payment.percent = '';
      $('#payment-percent').value = state.payment.percent;
      updateVisibility(); touch();
    });
    $('#payment-percent').addEventListener('input', e => { state.payment.percent = e.target.value; touch(); });
    $('#payment-term').addEventListener('input', e => { state.payment.term = e.target.value; touch(); });
    $('#payment-rest').addEventListener('input', e => { state.payment.rest = e.target.value; touch(); });
    SUP_FIELDS.forEach(k => $('#sup-' + k).addEventListener('input', e => { state.supplier[k] = e.target.value; touch(); }));
    SIGN_FIELDS.forEach(k => $('#sign-' + k).addEventListener('input', e => { state.signers[k] = e.target.value; touch(); }));
    $('#btn-reset-supplier').addEventListener('click', () => {
      state.supplier = Object.assign({}, DEFAULT_SUPPLIER);
      state.signers = Object.assign({}, DEFAULT_SIGNERS);
      syncFormFromState(); touch();
    });
  }

  /* ---------- Счета ---------- */
  function isBlankRow(r) { return U.isBlankRow ? U.isBlankRow(r) : !r.name.trim() && !r.qty.trim() && !r.unit.trim() && !r.price.trim(); }

  // Сложение одинаковых позиций внутри одного счёта: если по наименованию и цене
  // уже есть строка, к её количеству прибавляем новое (и сумму, если обе есть).
  function mergeRows(existing, incoming) {
    if (U.mergeRows) return U.mergeRows(existing, incoming);
    const rows = existing.slice();
    let merged = 0;
    for (const r of incoming) {
      const key = (r.name || '').trim().toLowerCase() + '|' + parseNum(r.price);
      const found = rows.find(x => (x.name || '').trim().toLowerCase() + '|' + parseNum(x.price) === key);
      if (found) {
        if (!found.priceKind && r.priceKind) found.priceKind = r.priceKind;
        found.qty = String(parseNum(found.qty) + parseNum(r.qty));
        if (found.sum !== '' && r.sum !== '') found.sum = String(parseNum(found.sum) + parseNum(r.sum));
        merged += 1;
      } else {
        rows.push(r);
      }
    }
    return { rows, merged };
  }

  function rowHtml(r, j) {
    // Категории — пользовательские данные (rules.categoryRules), не константы ядра.
    const cr = rules.categoryRules || [];
    const auto = detectCategory(r.name, cr);
    const catName = (r.category === '' || r.category == null) ? auto : r.category;
    const opts = ['<option value="">' + esc(catName ? 'Авто: ' + catName : 'Без категории') + '</option>']
      .concat(cr.map((c, k) =>
        '<option value="' + esc(c.category) + '"' + (String(r.category) === String(c.category) ? ' selected' : '') + '>' + esc(c.category) + '</option>')).join('');
    // ⚠ если из счёта есть сумма, а кол-во × цена не совпадает
    const q = parseNum(r.qty), p = parseNum(r.price), s = parseNum(r.sum);
    const sumBad = (r.sum != null && r.sum !== '' && Number.isFinite(q) && Number.isFinite(p) && Number.isFinite(s)
      && Math.abs(q * p - s) > 0.02);
    return '<tr data-row="' + r.id + '">' +
      '<td class="no">' + (j + 1) + '</td>' +
      '<td><input type="text" data-f="name" value="' + esc(r.name) + '" placeholder="Наименование"></td>' +
      '<td class="w-qty"><input type="text" inputmode="decimal" data-f="qty" value="' + esc(r.qty) + '" placeholder="1"></td>' +
      '<td class="w-unit"><input type="text" data-f="unit" value="' + esc(r.unit) + '" placeholder="шт."></td>' +
      '<td class="w-price"><input type="text" inputmode="decimal" data-f="price" value="' + esc(r.price) + '" placeholder="0,00">' +
        (sumBad ? ' <span class="tag-warn" title="Кол-во × цена не совпадает со суммой из счёта">⚠</span>' : '') + '</td>' +
      '<td class="w-cat"><select data-f="category">' + opts + '</select></td>' +
      '<td class="w-del"><button class="btn icon danger" type="button" data-act="row-del" title="Удалить строку">✕</button></td>' +
      '</tr>';
  }
  function invoiceHtml(inv, i) {
    return '<div class="invoice" data-inv="' + inv.id + '">' +
      '<div class="invoice-head">' +
        '<div class="field"><label>Счёт ' + (i + 1) + ' · поставщик</label>' +
          '<input type="text" list="supplier-list" data-f="supplier" value="' + esc(inv.supplier) + '" placeholder="по желанию"></div>' +
        '<div class="field markup-field"><label>Наценка: <span data-role="markup-val"></span></label>' +
          '<input type="range" min="0" max="100" step="0.5" data-f="markup" value="' + (Number.isFinite(parseNum(inv.markup)) && parseNum(inv.markup) >= 0 ? parseNum(inv.markup) : rules.markup) + '"></div>' +
        '<span class="badge" data-role="badge"></span>' +
        (i === 0
          ? '<label class="priority-mark" title="Отметить как поставщик приоритета (без наценки)"><input type="checkbox" data-act="inv-priority"' + (inv.priority ? ' checked' : '') + '> Приоритет</label>'
          : '') +
        '<button class="btn" type="button" data-act="inv-pdf" title="Загрузить PDF-счёт и разобрать позиции">Загрузить PDF</button>' +
        '<button class="btn" type="button" data-act="inv-excel" title="Загрузить позиции из файла .xlsx/.csv">Загрузить Excel</button>' +
        '<button class="btn danger" type="button" data-act="inv-del">Удалить счёт</button>' +
      '</div>' +
      '<div class="rows-wrap"><table class="rows"><thead><tr>' +
        '<th>№</th><th>Наименование</th><th>Кол-во</th><th>Ед.</th><th>Цена с НДС</th><th>Категория (для сортировки)</th><th></th>' +
      '</tr></thead><tbody>' + inv.rows.map(rowHtml).join('') + '</tbody></table></div>' +
      '<div class="invoice-foot"><button class="btn" type="button" data-act="row-add">+ Позиция</button>' +
        '<span data-role="meta"></span></div>' +
      '</div>';
  }
  function renderInvoices() {
    $('#invoices').innerHTML = state.invoices.map(invoiceHtml).join('') +
      '<button class="btn" type="button" data-act="inv-add">+ Добавить счёт</button>';
    state.invoices.forEach(inv => {
      const el = $('.invoice[data-inv="' + inv.id + '"]');
      if (el) updateInvoiceMeta(el, inv);
    });
    renderSupplierList();
    updateLive();
  }
  function updateInvoiceMeta(invEl, inv) {
    let n = 0, sum = 0;
    inv.rows.forEach(r => {
      if (isBlankRow(r)) return;
      n += 1;
      const p = parseNum(r.price), q = parseNum(r.qty);
      if (p >= 0 && q > 0) sum += lineSumCents(toCents(p), q);
    });
    const badge = $('[data-role="badge"]', invEl);
    const mpVal = $('[data-role="markup-val"]', invEl);
    if (mpVal) {
      const mp = parseNum(inv.markup);
      mpVal.textContent = (Number.isFinite(mp) && mp >= 0 ? rate(mp) : rate(rules.markup)) + '%';
    }
    if (!inv.supplier.trim()) { badge.className = 'badge'; badge.textContent = 'поставщик не указан'; }
    else if (isPriority(inv.supplier)) { badge.className = 'badge prio'; badge.textContent = 'Приоритет — без наценки'; }
    else {
      const mp = parseNum(inv.markup);
      const mpOk = Number.isFinite(mp) && mp >= 0;
      badge.className = 'badge markup';
      badge.textContent = 'наценка +' + (mpOk ? rate(mp) : rate(rules.markup)) + '%';
    }
    $('[data-role="meta"]', invEl).textContent = 'Позиций: ' + n + ' · Сумма по счёту: ' + fmtCents(sum) + ' ₽';
  }
  function findInvoice(id) { return state.invoices.find(x => x.id === id); }
  function focusField(invId, rowId, f) {
    const invEl = $('.invoice[data-inv="' + invId + '"]');
    if (!invEl) return;
    const rowEl = rowId ? $('.invoice[data-inv="' + invId + '"] [data-row="' + rowId + '"]') : invEl;
    const el = rowEl && $('[data-f="' + f + '"]', rowEl);
    if (el) { el.focus(); if (el.select) el.select(); }
  }
  function addRow(invId) {
    const inv = findInvoice(invId);
    if (!inv) return;
    // если последняя строка пустая — просто переводим на неё фокус
    const last = inv.rows[inv.rows.length - 1];
    if (last && isBlankRow(last)) { focusField(invId, last.id, 'name'); return; }
    const r = newRow();
    inv.rows.push(r);
    renderInvoices(); touch();
    focusField(invId, r.id, 'name');
  }
  function removeRow(invId, rowId) {
    const inv = findInvoice(invId);
    if (!inv) return;
    const idx = inv.rows.findIndex(r => r.id === rowId);
    const row = idx >= 0 ? inv.rows[idx] : null;
    inv.rows = inv.rows.filter(r => r.id !== rowId);
    if (!inv.rows.length) inv.rows.push(newRow());
    if (row) { pushUndo({ kind: 'row', invId, row, rowIndex: idx }); showUndoToast(); }
    renderInvoices(); touch();
  }
  function addInvoice() {
    const inv = newInvoice();
    state.invoices.push(inv);
    renderInvoices(); touch();
    focusField(inv.id, null, 'supplier');
  }
  function removeInvoice(invId) {
    const idx = state.invoices.findIndex(x => x.id === invId);
    const inv = idx >= 0 ? state.invoices[idx] : null;
    state.invoices = state.invoices.filter(x => x.id !== invId);
    if (!state.invoices.length) state.invoices.push(newInvoice());
    if (inv) { pushUndo({ kind: 'invoice', invId, invoice: inv, index: idx }); showUndoToast(); }
    renderInvoices(); touch();
  }
  function renderSupplierList() {
    const names = new Set(lsGet(LS.suppliers, []));
    names.add(DEFAULT_SUPPLIER.name);
    state.invoices.forEach(inv => { if (inv.supplier.trim()) names.add(inv.supplier.trim()); });
    $('#supplier-list').innerHTML = Array.from(names).map(n => '<option value="' + esc(n) + '"></option>').join('');
  }

  function onInvoicesInput(e) {
    const t = e.target, f = t.dataset.f;
    if (!f) return;
    const invEl = t.closest('[data-inv]');
    const inv = invEl && findInvoice(invEl.dataset.inv);
    if (!inv) return;
    if (f === 'supplier') {
      inv.supplier = t.value;
      updateInvoiceMeta(invEl, inv);
    } else if (f === 'markup') {
      const mp = parseNum(t.value);
      inv.markup = (Number.isFinite(mp) && mp >= 0 && mp <= 1000) ? String(mp) : '';
      updateInvoiceMeta(invEl, inv);
    } else {
      const rowEl = t.closest('[data-row]');
      const row = rowEl && inv.rows.find(r => r.id === rowEl.dataset.row);
      if (!row) return;
      row[f] = t.value;
      if (f === 'name' && row.category === '') {
        const opt = $('select[data-f="category"] option[value=""]', rowEl);
        if (opt) { const ac = detectCategory(row.name, rules.categoryRules || []); opt.textContent = ac ? 'Авто: ' + ac : 'Без категории'; }
      }
      updateInvoiceMeta(invEl, inv);
    }
    touch();
  }
  function onInvoicesClick(e) {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    const invEl = btn.closest('[data-inv]');
    const inv = invEl && findInvoice(invEl.dataset.inv);
    if (act === 'inv-add') addInvoice();
    else if (act === 'inv-del' && inv) removeInvoice(inv.id);
    else if (act === 'inv-priority' && inv) {
      inv.priority = e.target.type === 'checkbox' ? e.target.checked : !inv.priority;
      if (inv.priority) inv.supplier = DEFAULT_SUPPLIER.name;
      else if (isPriority(inv.supplier)) inv.supplier = '';
      renderInvoices(); touch();
      const rows = inv.rows;
      if (rows.length) focusField(inv.id, rows[0].id, 'name');
    }
    else if (act === 'inv-excel' && inv) pickExcelFile(inv.id);
    else if (act === 'inv-pdf' && inv) openPdf(inv.id);
    else if (act === 'row-add' && inv) addRow(inv.id);
    else if (act === 'row-del' && inv) {
      const rowEl = btn.closest('[data-row]');
      if (rowEl) removeRow(inv.id, rowEl.dataset.row);
    }
  }
  function onInvoicesKeydown(e) {
    if (e.key === 'z' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); undoLast(); return; }
    if (e.key !== 'Enter') return;
    const t = e.target;
    if (!t.dataset || !t.dataset.f || t.tagName === 'SELECT') return;
    const invEl = t.closest('[data-inv]');
    if (!invEl) return;
    e.preventDefault();
    const inv = findInvoice(invEl.dataset.inv);
    if (!inv) return;
    const rowEl = t.closest('[data-row]');
    if (!rowEl) {                                   // Enter в поле поставщика — к первой позиции
      const first = $('[data-row] input[data-f="name"]', invEl);
      if (first) first.focus(); else addRow(inv.id);
      return;
    }
    const inputs = $$('input', rowEl);              // наименование, кол-во, ед., цена
    const i = inputs.indexOf(t);
    if (i >= 0 && i < inputs.length - 1) { inputs[i + 1].focus(); inputs[i + 1].select(); return; }
    const isLast = inv.rows.length && inv.rows[inv.rows.length - 1].id === rowEl.dataset.row;
    if (isLast) { addRow(inv.id); return; }         // Enter в цене последней строки — новая строка
    const next = rowEl.nextElementSibling;
    const el = next && $('input[data-f="name"]', next);
    if (el) el.focus();
  }
  function onInvoicesPaste(e) {
    const t = e.target;
    if (!t.dataset || t.dataset.f !== 'name') return;
    const text = (e.clipboardData || window.clipboardData).getData('text');
    if (!/[\n\t]/.test(text)) return;
    e.preventDefault();
    const parsed = parsePasted(text);
    if (!parsed.rows.length) { toast('Не удалось распознать строки'); return; }
    const invEl = t.closest('[data-inv]');
    const rowEl = t.closest('[data-row]');
    const inv = findInvoice(invEl.dataset.inv);
    const idx = inv.rows.findIndex(r => r.id === rowEl.dataset.row);
    const newRows = parsed.rows.map(r => Object.assign(newRow(), r));
    if (isBlankRow(inv.rows[idx])) inv.rows.splice(idx, 1, ...newRows);
    else inv.rows.splice(idx + 1, 0, ...newRows);
    renderInvoices(); touch();
    toast('Добавлено позиций: ' + parsed.rows.length + (parsed.skipped ? ', пропущено: ' + parsed.skipped : ''));
  }

  /* ---------- Разбор вставки из Excel ---------- */
  function parsePasted(text) {
    if (U.parsePasted) return U.parsePasted(text);
    const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n').filter(l => l.trim() !== '');
    const split = line => {
      if (line.indexOf('\t') >= 0) return line.split('\t');
      if (line.indexOf(';') >= 0) return line.split(';');
      if (line.indexOf(',') >= 0) return line.split(',');
      if (line.indexOf('|') >= 0) return line.split('|');
      if (line.indexOf('.') >= 0 && /[.,]\s/.test(line)) return line.split(/\s[.,]\s/);
      return line.split(/\s{2,}|;/);
    };
    let table = lines.map(split);
    const out = [];
    let skipped = 0;
    if (!table.length) return { rows: out, skipped };

    // ищем строку-заголовок таблицы в любой позиции: сверху могут быть
    // реквизиты (банк, № счёта) — header узнаём по ключевым словам
    let headIdx = -1;
    for (let i = 0; i < table.length; i++) {
      const h = table[i].map(c => c.toLowerCase().trim());
      if (h.some(c => /наименован|товар|позици/.test(c)) &&
          (h.some(c => /кол-?во|количеств/.test(c)) || h.some(c => /цена|стоимост/.test(c)))) {
        headIdx = i;
        break;
      }
    }
    // ведущий столбец «№» в шапке — убираем его из всех строк
    if (headIdx >= 0 && table[headIdx].length >= 2 && /^(№|n|#)$/i.test(table[headIdx][0].trim())) {
      table = table.map(cols => cols.slice(1));
    }

    let head, hasHeader = false;
    let idx = { name: 0, qty: 1, unit: 2, price: 3 };
    if (headIdx >= 0) {
      head = table[headIdx].map(c => c.toLowerCase().trim());
      hasHeader = true;
      table = table.slice(headIdx + 1);
    } else {
      head = table[0].map(c => c.toLowerCase().trim());
      hasHeader = head.some(c => /наименован|товар|позици|кол-?во|количеств|цена|ед\.?\s*изм|единиц/.test(c));
    }
    if (hasHeader) {
      idx = { name: -1, qty: -1, unit: -1, price: -1 };
      head.forEach((c, i) => {
        if (idx.name < 0 && /наименован|товар|позици|описан/.test(c)) idx.name = i;
        else if (idx.qty < 0 && /кол-?во|количеств|^кол\.?$/.test(c)) idx.qty = i;
        else if (idx.unit < 0 && /ед\.?\s*изм|единиц|^ед\.?$/.test(c)) idx.unit = i;
        else if (idx.price < 0 && /цена|за\s*ед|стоимост/.test(c)) idx.price = i;
      });
      if (idx.name < 0) idx.name = 0;
      table = table.slice(0);
    }

    for (const cols of table) {
      let cells = cols.map(c => c.trim());
      // ведущий столбец «№» — пропускаем (только без заголовка:
      // при заголовке индексы уже учитывают все колонки)
      if (!hasHeader && cells.length >= 5 && /^\d{1,4}$/.test(cells[0])) cells = cells.slice(1);
      if (cells.length < 2) { skipped += 1; continue; }
      // строки «ИТОГ/Всего/итоговая сумма» — не позиции
      if (/^(итог|всего|итоговая|итоговая сумма|в сумме|суммарно|общая|подпись)/i.test(cells.join(' '))) { skipped += 1; continue; }
      let name = cells[idx.name] || '';
      let qty = '', unit = '', price = '';
      if (hasHeader && idx.qty >= 0 && idx.price >= 0) {
        qty = cells[idx.qty] || '';
        unit = idx.unit >= 0 ? (cells[idx.unit] || '') : '';
        price = cells[idx.price] || '';
      } else {
        const rest = cells.slice(1);
        const numIdx = [];
        rest.forEach((c, i) => { if (isNumLike(c)) numIdx.push(i); });
        if (!numIdx.length) { skipped += 1; continue; }
        qty = rest[numIdx[0]];
        price = rest[numIdx[numIdx.length - 1]];
        const unitCand = rest.slice(numIdx[0] + 1, numIdx[numIdx.length - 1]).find(c => c && !isNumLike(c));
        if (unitCand) unit = unitCand;
      }
      if (!name || !isNumLike(price)) { skipped += 1; continue; }
      if (!isNumLike(qty)) qty = '1';
      out.push({ name, qty: String(parseNum(qty)), unit, price: String(parseNum(price)), category: '' });
    }
    return { rows: out, skipped };
  }

  /* ---------- Проверка заполнения ---------- */
  function validate() {
    const errs = [];
    if (!/^\d+$/.test(state.number.trim())) errs.push({ id: 'number', msg: 'Номер КП' });
    if (!state.date) errs.push({ id: 'date', msg: 'Дата КП' });
    // Покупатель, условия поставки/оплаты/доставки и название поставщика — опциональны.

    const d = state.delivery;
    if (d.included === 'yes' && d.asLine && !(parseNum(d.cost) > 0)) {
      errs.push({ id: 'delivery-cost', msg: 'Для отдельной строки доставки укажите стоимость числом' });
    }

    let filled = 0;
    state.invoices.forEach((inv, i) => {
      const rows = inv.rows.filter(r => !isBlankRow(r));
      if (!rows.length) return;                       // пустой счёт-заготовка не считается
      filled += rows.length;
      const n = 'Счёт ' + (i + 1);
      rows.forEach(r => {
        const m = n + ', строка ' + (inv.rows.indexOf(r) + 1);
        if (!r.name.trim()) errs.push({ inv: inv.id, row: r.id, f: 'name', msg: m + ': наименование' });
        if (!(parseNum(r.qty) > 0)) errs.push({ inv: inv.id, row: r.id, f: 'qty', msg: m + ': количество' });
        const pr = parseNum(r.price);
        if (!(pr >= 0)) errs.push({ inv: inv.id, row: r.id, f: 'price', msg: m + ': цена' });
      });
    });
    if (!filled) errs.push({ id: 'sec-invoices', msg: 'Добавьте хотя бы одну позицию из счёта' });
    return errs;
  }
  function clearInvalid() {
    $$('.invalid').forEach(el => el.classList.remove('invalid'));
    $$('.section-invalid').forEach(el => el.classList.remove('section-invalid'));
  }
  function showErrors(errs) {
    const box = $('#errors');
    box.innerHTML = '<b>Без этих данных КП не формируется:</b><ul>' + errs.map(e => '<li>' + esc(e.msg) + '</li>').join('') + '</ul>';
    box.hidden = false;
    let first = null;
    errs.forEach(e => {
      let el = null;
      if (e.inv) {
        const rowSel = e.row ? ' [data-row="' + e.row + '"]' : '';
        el = $('.invoice[data-inv="' + e.inv + '"]' + rowSel + ' [data-f="' + e.f + '"]');
      } else {
        el = document.getElementById(e.id);
      }
      if (!el) return;
      if (el.tagName === 'SECTION') el.classList.add('section-invalid');
      else el.classList.add('invalid');
      if (!first) first = el;
    });
    if (first) {
      if (first.closest && first.closest('details')) first.closest('details').open = true;
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    toast('Заполните обязательные поля');
  }

  /* ---------- Тексты условий ---------- */
  function deliveryText(d) {
    if (d.included === 'yes') {
      const num = parseNum(d.cost);
      let s = 'включена';
      if (d.cost.trim()) s += ', стоимость — ' + (Number.isFinite(num) ? fmtCents(toCents(num)) + ' руб.' : d.cost.trim());
      if (d.asLine) s += ' (указана в таблице)';
      if (d.where.trim()) s += ', до объекта: ' + d.where.trim();
      return s;
    }
    if (d.included === 'no') return 'не включена';
    return '';
  }
  function paymentText(p) {
    const term = p.term.trim();
    const pc = p.percent.trim();
    if (p.type === 'prepay') return 'Предоплата ' + pc + '% ' + term + '.';
    if (p.type === 'postpay') return 'Оплата по факту поставки ' + term + '.';
    if (p.type === 'partial') return 'Частичная оплата: предоплата ' + pc + '% ' + term + '; остаток ' + p.rest.trim() + '.';
    return '';
  }

  /* ---------- Документ ---------- */
  function buildModel() {
    const d = state.delivery;
    return {
      invoices: state.invoices.map(inv => ({
        supplier: inv.supplier,
        rows: inv.rows.filter(r => !isBlankRow(r)).map(r => ({
          name: r.name, qty: parseNum(r.qty), unit: r.unit, price: parseNum(r.price), priceKind: r.priceKind, category: r.category,
        })),
      })),
      deliveryLine: (d.included === 'yes' && d.asLine && parseNum(d.cost) > 0) ? { cost: parseNum(d.cost) } : null,
    };
  }
  function renderDoc(res) {
    const s = state.supplier;
    const dateRu = isoToRu(state.date);
    const supParts = [s.name, s.inn ? 'ИНН ' + s.inn : '', s.kpp ? 'КПП ' + s.kpp : '', s.address, s.phone ? 'тел.: ' + s.phone : '']
      .map(x => (x || '').trim()).filter(Boolean);
    const buyer = state.buyer.trim();

    // строки таблицы позиций
    const rows = res.items.map(it =>
      '<tr>' +
        '<td class="c">' + it.no + '</td>' +
        '<td>' + esc(it.name) + '</td>' +
        '<td class="c">' + esc(fmtQty(it.qty)) + '</td>' +
        '<td class="c">' + esc(it.unit) + '</td>' +
        '<td class="money">' + fmtCents(it.priceCents) + '</td>' +
        '<td class="money">' + fmtCents(it.sumCents) + '</td>' +
      '</tr>').join('');

    // блок банковских реквизитов — только если что-то заполнено
    const bankBlock = (s.bank || s.bik || s.ks || s.rs) ? (
      '<table class="bank">' +
        '<tr><td class="b-name" rowspan="2">Банк получателя<br><b>' + esc(s.bank) + '</b></td>' +
            '<td class="b-lbl">БИК</td><td class="b-val">' + esc(s.bik) + '</td></tr>' +
        '<tr><td class="b-lbl">Сч. №</td><td class="b-val">' + esc(s.ks) + '</td></tr>' +
        '<tr><td class="b-name">Получатель<br><b>' + esc(s.name) + '</b><br>' +
              esc([s.inn ? 'ИНН ' + s.inn : '', s.kpp ? 'КПП ' + s.kpp : ''].filter(Boolean).join('&nbsp;&nbsp;&nbsp;')) + '</td>' +
            '<td class="b-lbl">р/с</td><td class="b-val">' + esc(s.rs) + '</td></tr>' +
      '</table>') : '';

    // блок сторон — только если есть хотя бы что-то
    const parties = (supParts.length || buyer)
      ? '<div class="parties">' +
        (supParts.length ? '<p><b>Поставщик:</b> ' + esc(supParts.join(', ')) + '</p>' : '') +
        (buyer ? '<p><b>Покупатель:</b> ' + esc(buyer).replace(/\n/g, '<br>') + '</p>' : '') +
        '</div>'
      : '';

    // условия — только заполненные пункты
    const condParts = [];
    const delText = deliveryText(state.delivery);
    if (delText) condParts.push('<p><b>Доставка:</b> ' + esc(delText) + '</p>');
    if (state.delivery.term.trim()) condParts.push('<p><b>Срок поставки:</b> ' + esc(state.delivery.term.trim()) + '</p>');
    const payText = paymentText(state.payment);
    if (payText) condParts.push('<p><b>Оплата:</b> ' + esc(payText) + '</p>');
    const condBlock = condParts.length
      ? '<div class="cond"><h2>Условия поставки и оплаты</h2>' + condParts.join('') + '</div>'
      : '';

    const sign = (role, name) => '<td><div class="sign"><span>' + role + '</span> <span class="line"></span> <span>' + esc(name) + '</span></div></td>';

    return '<h1 class="doc-title">Коммерческое предложение № ' + esc(state.number.trim()) + ' от ' + esc(dateRu) + '</h1>' +
      bankBlock +
      parties +
      '<table class="items">' +
        '<colgroup><col style="width:6%"><col style="width:42%"><col style="width:9%"><col style="width:8%"><col style="width:17.5%"><col style="width:17.5%"></colgroup>' +
        '<thead><tr><th>№</th><th>Наименование</th><th>Кол-во</th><th>Ед.</th><th>Цена с НДС</th><th>Сумма с НДС</th></tr></thead>' +
        '<tbody>' + rows + '</tbody>' +
      '</table>' +
      condBlock +
      '<div class="totals">' +
        '<div class="t-row grand"><span>Итого с НДС:</span><span data-total>' + fmtCents(res.totalCents) + '</span></div>' +
        '<div class="t-row"><span>В том числе НДС (' + rate(res.rules.vat) + '%):</span><span data-vat>' + fmtCents(res.vatCents) + '</span></div>' +
      '</div>' +
      '<p class="words">Сумма прописью: <b data-words>' + esc(res.words.text) + '</b></p>' +
      '<p class="count">Всего наименований ' + res.count + ', на сумму ' + fmtCents(res.totalCents) + ' руб.</p>' +
      '<table class="signs"><tr>' +
        sign('Руководитель', state.signers.director) +
        sign('Бухгалтер', state.signers.accountant) +
        sign('Менеджер', state.signers.manager) +
      '</tr></table>';
  }

  /* ---------- Самопроверка по готовому документу ---------- */
  function verifyDoc(docEl, res) {
    const lines = [];
    const trs = $$('.items tbody tr', docEl);   // только строки таблицы позиций
    const totalCents = parseDisplayed($('[data-total]', docEl).textContent);
    const vatCents = parseDisplayed($('[data-vat]', docEl).textContent);
    const wordsTxt = $('[data-words]', docEl).textContent;
    let sum = 0;
    trs.forEach(tr => { sum += parseDisplayed(tr.lastElementChild.textContent); });

    lines.push({ ok: trs.length === res.count && res.count === res.expectedCount,
      text: 'Позиции: ' + trs.length + ' из ' + res.expectedCount + ' — все на месте (счетов: ' + res.invoiceCount + ')' });
    lines.push({ ok: sum === totalCents && totalCents === res.totalCents,
      text: 'Сумма строк ' + fmtCents(sum) + ' = «Итого с НДС» ' + fmtCents(totalCents) });

    const vatExp = vatFromTotalCents(totalCents, res.rules.vat);
    lines.push({ ok: vatCents === vatExp && vatCents === res.vatCents,
      text: 'НДС ' + rate(res.rules.vat) + '%: ' + fmtCents(totalCents) + ' × ' + rate(res.rules.vat) + ' / ' + (100 + res.rules.vat) + ' = ' + fmtCents(vatExp) });

    const tokens = wordsTxt.trim().split(/\s+/);
    const ri = tokens.findIndex(w => /^рубл/.test(w));
    let wordsOk = false;
    if (ri > 0) {
      const rub = wordsToInt(tokens.slice(0, ri).join(' '));
      const kop = parseInt(tokens[ri + 1], 10);
      wordsOk = rub === Math.floor(totalCents / 100) && kop === totalCents % 100 &&
        tokens[ri] === plural(rub, 'рубль', 'рубля', 'рублей');
    }
    lines.push({ ok: wordsOk, text: 'Прописью: «' + wordsTxt + '» — ' + (wordsOk ? 'совпадает' : 'НЕ совпадает') });

    const R = res.rules;
    const thr = fmtCents(R.thresholdCents).replace(/,00$/, '') + ' ₽';   // 150 000 ₽ без копеек
    const cmp = res.total15Cents < R.thresholdCents ? '<' : '≥';
    const t15 = fmtCents(res.total15Cents);
    let mark;
    if (!res.hasMarkupItems) {
      mark = 'Наценка не применяется: все позиции от «Компании Приоритет». Итог: ' + t15 + ' ₽ ' + cmp + ' ' + thr + '.';
    } else {
      const marks = res.bySupplier.filter(g => !g.priority).map(g => g.supplier + ' +' + rate(g.markup) + '%');
      const marksTxt = marks.length ? marks.join('; ') : '';
      if (res.useAlt) {
        mark = 'Наценка по счёту (Приоритет — без изменений): ' + marksTxt + '. Промежуточный итог: ' + t15 + ' ₽ ' + cmp + ' ' + thr + ' → пересчитали по порогу с ' + rate(R.markupAlt) + '%.';
      } else {
        mark = 'Наценка по счёту (Приоритет — без изменений): ' + marksTxt + '. Промежуточный итог: ' + t15 + ' ₽ ' + cmp + ' ' + thr + ' → оставили без пересчёта.';
      }
    }
    lines.push({ ok: true, text: mark });

    // Повторы одной позиции в разных счетах — предупреждение (берём из одного)
    if (res.warnings && res.warnings.length) {
      const w = res.warnings.map(x => '«' + x.name + '» × ' + fmtQty(x.qty) + ' по цене ' + fmtCents(x.priceCents) + ' ₽ — есть в «' + x.invA + '» и «' + x.invB + '»').join('; ');
      lines.push({ ok: true, warn: true, text: 'Повторы позиций в разных счетах (' + res.warnings.length + '): ' + w + ' — в КП позицию взяли из одного счёта.' });
    }

    const sup = res.bySupplier.map(g =>
      '<div>' + esc(g.supplier) + ' — ' + g.count + ' поз., ' + (g.priority ? 'без наценки' : '+' + rate(g.effMarkup) + '%') +
      ', ' + fmtCents(g.finalCents) + ' ₽</div>').join('');
    const dl = res.items.find(it => it.origin === 'delivery');
    return { lines, sup: sup + (dl ? '<div>Доставка — ' + fmtCents(dl.sumCents) + ' ₽</div>' : '') };
  }
  function renderChecks(v) {
    return '<h3>Проверка</h3>' +
      v.lines.map(l => '<div class="check-line' + (l.ok ? '' : ' bad') + (l.warn ? ' warn' : '') + '"><span class="ico">' + (l.ok ? (l.warn ? '⚠' : '✓') : '✗') + '</span><span>' + esc(l.text) + '</span></div>').join('') +
      '<div class="check-sup">' + v.sup + '</div>';
  }
  function checksAsText() {
    const v = generated && generated.verify;
    if (!v) return '';
    return 'ПРОВЕРКА\n' + v.lines.map(l => (l.ok ? (l.warn ? '⚠ ' : '✓ ') : '✗ ') + l.text).join('\n');
  }

  /* ---------- Формирование ---------- */
  function generate(silent) {
    clearInvalid();
    const errs = validate();
    if (errs.length) {
      if (generated) { stale = true; $('#stale').hidden = false; }
      showErrors(errs);
      return false;
    }
    state.number = state.number.trim();
    const res = calculate(buildModel(), coreRules());
    const docEl = $('#doc');
    docEl.innerHTML = renderDoc(res);
    const verify = verifyDoc(docEl, res);
    $('#checks').innerHTML = renderChecks(verify);
    generated = { res, verify };
    stale = false;
    $('#stale').hidden = true;
    $('#preview').hidden = false;
    $('#doc-wrap').hidden = false;
    $('#errors').hidden = true;

    const n = parseInt(state.number, 10);
    if (n > lastNumber()) lsSet(LS.last, n);
    const known = new Set(lsGet(LS.suppliers, []));
    state.invoices.forEach(i => { if (i.supplier.trim()) known.add(i.supplier.trim()); });
    lsSet(LS.suppliers, Array.from(known).slice(-200));
    upsertRegistry(res);
    exportKpToDesktop();   // выгружаем документ в папку «Реестр КП» на рабочем столе
    document.title = 'КП № ' + state.number + ' от ' + isoToRu(state.date);
    $('#btn-next').textContent = 'Новое КП № ' + (n + 1) + ' →';
    autosave();
    if (!silent) {
      $('#preview').scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast('КП № ' + state.number + ' сформировано');
    }
    return true;
  }

  /* ---------- Файлы ---------- */
  function download(filename, content, mime) {
    if (window.kp && window.kp.saveFile) { window.kp.saveFile(filename, content); return; }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function docFileName(ext) {
    return 'КП-' + state.number + '_' + isoToRu(state.date).replace(/\./g, '-') + '.' + ext;
  }
  function buildDocHtml() {
    if (!generated) return '';
    const css = (typeof window.__DOC_CSS === 'string' && window.__DOC_CSS) || ($('#doc-css') ? $('#doc-css').textContent : '');
    const title = 'КП № ' + state.number + ' от ' + isoToRu(state.date);
    return '<!DOCTYPE html>\n<html lang="ru">\n<head>\n<meta charset="utf-8">\n<title>' + esc(title) + '</title>\n<style>\n' +
      css + '\nbody { margin: 0; background: #eaeff7; font-family: Arial, Helvetica, sans-serif; }\n' +
      '.toolbar { max-width: 210mm; margin: 0 auto; padding: 12px 0; }\n' +
      '.toolbar button { font: bold 14px Arial, sans-serif; padding: 9px 18px; border: 0; border-radius: 8px; background: #2257d4; color: #fff; cursor: pointer; }\n' +
      '@media print { .toolbar { display: none !important; } body { background: #fff; } }\n' +
      '</style>\n</head>\n<body>\n<div class="toolbar"><button onclick="window.print()">Печать / Сохранить в PDF</button></div>\n' +
      '<div class="page">' + $('#doc').innerHTML + '</div>\n</body>\n</html>';
  }
  /* Сохранение КП в PDF без диалога печати: документ печатается в основной
     процесс и сохраняется в файл (имя предлагается, можно поменять). */
  function saveDocPdf() {
    const html = buildDocHtml();
    if (!html) return;
    if (window.kp && window.kp.printToPdf) window.kp.printToPdf(html, docFileName('pdf'));
    else { toast('PDF-сохранение доступно только в приложении'); }
  }

  /* ---------- Новое КП ---------- */
  function resetView() {
    generated = null; stale = false;
    $('#preview').hidden = true;
    $('#doc-wrap').hidden = true;
    $('#doc').innerHTML = '';
    $('#errors').hidden = true;
    document.title = 'Помощник по КП';
    clearInvalid();
    syncFormFromState();
    renderInvoices();
    autosave();
  }
  function newKp() {
    const keep = { supplier: state.supplier, signers: state.signers };
    state = defaultState();
    state.supplier = keep.supplier;
    state.signers = keep.signers;
    resetView();
    $('#number').focus();
    toast('Новое КП № ' + state.number);
  }
  function clearInvoices() {
    state.invoices = [newInvoice()];
    renderInvoices(); touch();
    focusField(state.invoices[0].id, null, 'supplier');
  }

  /* ---------- Ответственный (фамилия при запуске) ---------- */
  function getResponsible() { return String(lsGet(LS.responsible, '') || '').trim(); }
  function applyResponsible(surname) {
    const v = (surname || '').trim();
    if (v) state.signers.manager = v;   // заменяем «Пономарёв А. А.» на указанную фамилию
    syncFormFromState();
  }
  function openResponsibleModal() {
    $('#resp-input').value = getResponsible();
    $('#resp-overlay').hidden = false;
    setTimeout(() => $('#resp-input').focus(), 30);
  }
  function closeResponsibleModal() { $('#resp-overlay').hidden = true; }

  /* ---------- Запуск ---------- */
  // подставляем сохранённую фамилию ответственного вместо дефолтного менеджера
  applyResponsible(getResponsible());
  bindStatic();
  syncFormFromState();
  renderInvoices();
  updateRegistryButton();
  // при запуске предлагаем вписать фамилию ответственного (если ещё не указана)
  if (!getResponsible()) openResponsibleModal();

  $('#invoices').addEventListener('input', onInvoicesInput);
  $('#invoices').addEventListener('change', onInvoicesInput);
  $('#invoices').addEventListener('click', onInvoicesClick);
  $('#invoices').addEventListener('keydown', onInvoicesKeydown);
  $('#invoices').addEventListener('paste', onInvoicesPaste);

  $('#btn-generate').addEventListener('click', () => generate(false));
  const undoEl = $('#undo-toast');
  if (undoEl) undoEl.addEventListener('click', () => undoLast());
  // 3.13: уведомление о доступной новейшей версии
  if (window.kp && typeof window.kp.onUpdateAvailable === 'function') {
    window.kp.onUpdateAvailable((info) => {
      toast('Доступна новая версия v' + (info && info.version ? info.version : '') + ' — обновите приложение');
    });
  }
  $('#btn-clear').addEventListener('click', clearInvoices);
  $('#btn-new').addEventListener('click', newKp);
  $('#btn-next').addEventListener('click', newKp);
  $('#btn-print').addEventListener('click', () => {
    if (stale && !generate(true)) return;   // не печатаем устаревший документ
    window.print();
  });
  $('#btn-pdf').addEventListener('click', () => {
    if (stale && !generate(true)) return;
    saveDocPdf();
  });
  $('#btn-excel').addEventListener('click', () => {
    exportExcel();
  });

  /* Настройки расчёта */
  $('#btn-settings').addEventListener('click', openSettings);
  $('#settings-cancel').addEventListener('click', closeSettings);
  $('#settings-reset').addEventListener('click', resetSettings);
  $('#settings-ok').addEventListener('click', saveSettings);
  $('#settings-overlay').addEventListener('click', e => { if (e.target === $('#settings-overlay')) closeSettings(); });

  /* Запрос фамилии ответственного при запуске */
  $('#resp-ok').addEventListener('click', () => {
    const v = $('#resp-input').value.trim();
    if (v) lsSet(LS.responsible, v);
    applyResponsible(v);
    closeResponsibleModal();
    toast(v ? 'Фамилия ответственного: ' + v : 'Фамилия не указана');
  });
  $('#resp-skip').addEventListener('click', () => { closeResponsibleModal(); });
  $('#resp-overlay').addEventListener('click', e => { if (e.target === $('#resp-overlay')) closeResponsibleModal(); });

  /* Реестр */
  $('#btn-registry').addEventListener('click', openRegistry);
  $('#registry-close').addEventListener('click', closeRegistry);
  $('#registry-search').addEventListener('input', renderRegistry);
  $('#registry-csv').addEventListener('click', exportRegistryCsv);
  $('#registry-body').addEventListener('click', onRegistryClick);
  $('#sheet-url').addEventListener('change', () => {
    const url = $('#sheet-url').value.trim();
    lsSet(LS.sheetUrl, url || DEFAULT_SHEET_URL);
    if (!url) $('#sheet-url').value = DEFAULT_SHEET_URL;
  });
  $('#registry-sheet').addEventListener('click', () => {
    const url = $('#sheet-url').value.trim() || DEFAULT_SHEET_URL;
    lsSet(LS.sheetUrl, url);
    if (window.kp && window.kp.openExternal) window.kp.openExternal(url);
    else window.open(url, '_blank', 'noopener');
  });
  $('#registry-overlay').addEventListener('click', e => { if (e.target === $('#registry-overlay')) closeRegistry(); });

  /* Открыть папку реестра КП на рабочем столе */
  $('#registry-open-folder').addEventListener('click', async () => {
    if (!window.kp || !window.kp.openFolder) return;
    const folder = await registryFolder();
    if (!folder) { toast('Не удалось определить папку реестра'); return; }
    const res = await window.kp.openFolder(folder);
    if (!res || !res.ok) toast('Не удалось открыть папку: ' + ((res && res.error) || ''));
  });

  /* Разбор PDF-счёта */
  $('#pdf-cancel').addEventListener('click', closePdf);
  bindPdfMarkup();
  $('#pdf-pick').addEventListener('click', pickPdfFile);
  $('#pdf-ocr').addEventListener('click', pickImageForOcr);
  $('#pdf-parse').addEventListener('click', runPdfParse);
  $('#pdf-ai').addEventListener('click', aiParsePdfText);
  $('#pdf-add').addEventListener('click', addPdfRows);

  $('#ai-categorize').addEventListener('click', aiCategorize);
  $('#ai-check').addEventListener('click', aiCheck);
  $('#ai-login').addEventListener('click', aiLogin);
  $('#pdf-overlay').addEventListener('click', e => { if (e.target === $('#pdf-overlay')) closePdf(); });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!$('#settings-overlay').hidden) closeSettings();
    else if (!$('#registry-overlay').hidden) closeRegistry();
    else if (!$('#pdf-overlay').hidden) closePdf();
  });
})();