/* =====================================================================
   Ядро: расчёт, категории, сортировка, форматирование, сумма прописью,
   разбор текста счёта. Не обращается к странице: работает и в браузере
   (window.KPCore), и в Node (require) — поэтому тестируется без браузера.
   ===================================================================== */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.KPCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
'use strict';
/* =====================================================================
   Ядро: расчёт, категории, сортировка, форматирование, сумма прописью.
   Чистые функции без обращения к странице.
   ===================================================================== */

const CATEGORIES = [
  'Воздуховоды круглые',
  'Воздуховоды прямоугольные',
  'Отводы',
  'Переходы',
  'Тройники',
  'Шумоглушители',
  'Дроссель-клапаны',
  'Клапаны',
  'Решётки',
  'Диффузоры',
  'Изоляция трубная',
  'Изоляция рулонная',
  'Прочее',
];
const THRESHOLD_CENTS = 15000000;   // 150 000,00 ₽
const MARKUP_DEFAULT = 15;          // % для поставщиков, кроме «Компании Приоритет»
const MARKUP_ALT = 20;              // % при пересчёте, если итог с 15% меньше порога
const VAT_RATE = 22;                // НДС, %
/* Правила расчёта можно менять в настройках — это значения по умолчанию.
   thresholdEnabled — включает скрытую автозамену наценки по порогу (по умолчанию выключена:
   наценка всегда остаётся той, что явно задал пользователь).
   categoryRules — пользовательские категории ([] = категории выключены). */
const DEFAULT_RULES = { markup: MARKUP_DEFAULT, markupAlt: MARKUP_ALT, thresholdCents: THRESHOLD_CENTS, vat: VAT_RATE, thresholdEnabled: false, categoryRules: [] };

/* ---------- Деньги в копейках (целые), округление «половина вверх» ---------- */
function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
function toCents(n) { return Math.round((Number(n) + Number.EPSILON) * 100); }
function markupCents(baseCents, pct) { return Math.floor(baseCents * (100 + pct) / 100 + 0.5 + 1e-9); }
function lineSumCents(priceCents, qty) { return Math.floor(priceCents * qty + 0.5 + 1e-9); }
function vatFromTotalCents(totalCents, rate) {
  const r = rate == null ? VAT_RATE : Number(rate);
  if (!(r > 0)) return 0;
  const den = 100 + r;
  return Math.floor((totalCents * r * 2 + den) / (2 * den));
}

/* Цена из счёта: priceKind — из какой колонки взята цена.
   'incl' — «цена с НДС»: переводим в базу (без НДС) по ставке rate.
   'excl'/'' — «цена без НДС» (или не указано): база = цена. */
function priceKindToBase(priceCents, kind, rate) {
  const c = toCents(priceCents);
  if (kind === 'incl') {
    const r = rate == null ? VAT_RATE : Number(rate);
    if (r > 0) return Math.round(c * 100 / (100 + r));
  }
  return c;
}

/* ---------- Форматирование: 1 234,56 ---------- */
function fmtCents(cents) {
  const neg = cents < 0;
  const abs = Math.abs(Math.round(cents));
  const rub = Math.floor(abs / 100);
  const kop = abs % 100;
  const rubStr = String(rub).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return (neg ? '−' : '') + rubStr + ',' + String(kop).padStart(2, '0');
}
function parseDisplayed(str) {
  const s = String(str || '').replace(/[\s\u00A0\u202F]/g, '').replace(',', '.');
  const n = Number(s);
  return Number.isFinite(n) ? Math.round(n * 100) : NaN;
}
function fmtQty(q) {
  if (!Number.isFinite(q)) return '';
  return String(Math.round(q * 1000) / 1000).replace('.', ',');
}
function parseNum(v) {
  if (typeof v === 'number') return v;
  let s = String(v == null ? '' : v).replace(/[\s\u00A0\u202F]/g, '').replace(/(?:руб\.?|₽|р\.)$/i, '');
  if (!s) return NaN;
  const commas = (s.match(/,/g) || []).length;
  const dots = (s.match(/\./g) || []).length;
  if (commas && dots) {
    s = s.lastIndexOf(',') > s.lastIndexOf('.')
      ? s.replace(/\./g, '').replace(',', '.')
      : s.replace(/,/g, '');
  } else if (commas > 1) {
    s = s.replace(/,/g, '');
  } else if (dots > 1) {
    s = s.replace(/\./g, '');
  } else if (commas === 1) {
    s = s.replace(',', '.');
  }
  return Number(s);
}
function isNumLike(v) {
  const s = String(v == null ? '' : v).trim();
  return s !== '' && Number.isFinite(parseNum(s));
}

/* ---------- Сумма прописью ---------- */
const W_ONES_M = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
const W_ONES_F = ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
const W_TEENS = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать',
  'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
const W_TENS = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
const W_HUND = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];

function plural(n, one, two, five) {
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return five;
  if (b > 1 && b < 5) return two;
  if (b === 1) return one;
  return five;
}
function tripletToWords(n, female) {
  const out = [];
  const h = Math.floor(n / 100) % 10;
  const t = Math.floor(n / 10) % 10;
  const u = n % 10;
  if (h) out.push(W_HUND[h]);
  if (t === 1) out.push(W_TEENS[u]);
  else {
    if (t) out.push(W_TENS[t]);
    if (u) out.push((female ? W_ONES_F : W_ONES_M)[u]);
  }
  return out.join(' ');
}
function intToWords(n) {
  if (n === 0) return 'ноль';
  const parts = [];
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor(n / 1e3) % 1000;
  const rest = n % 1000;
  if (millions) parts.push(tripletToWords(millions, false), plural(millions, 'миллион', 'миллиона', 'миллионов'));
  if (thousands) parts.push(tripletToWords(thousands, true), plural(thousands, 'тысяча', 'тысячи', 'тысяч'));
  if (rest) parts.push(tripletToWords(rest, false));
  return parts.join(' ');
}
function moneyToWords(totalCents) {
  const rub = Math.floor(totalCents / 100);
  const kop = totalCents % 100;
  const rubWords = intToWords(rub);
  const rubWord = plural(rub, 'рубль', 'рубля', 'рублей');
  const kopWord = plural(kop, 'копейка', 'копейки', 'копеек');
  const kopStr = String(kop).padStart(2, '0');
  return {
    rub, kop, rubWord, kopWord, kopStr,
    text: rubWords.charAt(0).toUpperCase() + rubWords.slice(1) + ' ' + rubWord + ' ' + kopStr + ' ' + kopWord,
  };
}
/* Обратный разбор прописи — для самопроверки */
function wordsToInt(words) {
  const map = { 'ноль': 0 };
  W_ONES_M.forEach((w, i) => { if (w) map[w] = i; });
  W_ONES_F.forEach((w, i) => { if (w && !(w in map)) map[w] = i; });
  W_TEENS.forEach((w, i) => { map[w] = 10 + i; });
  W_TENS.forEach((w, i) => { if (w) map[w] = i * 10; });
  W_HUND.forEach((w, i) => { if (w) map[w] = i * 100; });
  let total = 0, cur = 0, seen = false;
  for (const raw of String(words || '').toLowerCase().split(/\s+/)) {
    const w = raw.trim();
    if (!w) continue;
    if (w in map) { cur += map[w]; seen = true; }
    else if (/^тысяч/.test(w)) { total += cur * 1000; cur = 0; seen = true; }
    else if (/^миллион/.test(w)) { total += cur * 1e6; cur = 0; seen = true; }
    else return null;
  }
  return seen ? total + cur : null;
}

/* ---------- Категории (опционально; пользовательские данные, не ядро) ----------
   categoryRules — массив { category, keywords }, задаётся в настройках UI.
   Без правил — нет категорий (null), а не фиктивное «Прочее». */
function detectCategory(name, categoryRules) {
  const s = String(name || '').toLowerCase().replace(/ё/g, 'е');
  if (!categoryRules || !categoryRules.length) return null;
  if (!s.trim()) return null;
  for (let i = 0; i < categoryRules.length; i++) {
    const rule = categoryRules[i];
    if (!rule || rule.category == null) continue;
    const kws = rule.keywords || [];
    const hit = kws.some(function (k) {
      const kk = String(k || '').toLowerCase();
      return kk && s.indexOf(kk) >= 0;
    });
    if (hit) return rule.category;
  }
  return null;
}
/* Сортировка корректно работает и без категорий (null) */

/* ---------- Сортировка по типоразмеру ---------- */
function sizeKey(name) {
  const s = String(name || '').toLowerCase().replace(/,/g, '.');
  return (s.match(/\d+(?:\.\d+)?/g) || []).map(Number);
}
function compareItems(a, b, categoryRules) {
  if (!!a.last !== !!b.last) return a.last ? 1 : -1;
  // Сортировка по категории: порядок — по правилам категорий (categoryRules).
  // category — либо индекс (число), либо название (строка) или null (без категории).
  const orderIdx = (cat) => {
    if (cat == null) return null;
    if (categoryRules && categoryRules.length) {
      const i = categoryRules.findIndex(r => r && r.category === cat);
      if (i >= 0) return i;
    }
    return typeof cat === 'number' ? cat : null;
  };
  const ca = orderIdx(a.category), cb = orderIdx(b.category);
  // Без категории — в начале; категории — по порядку в правилах.
  if (ca == null && cb != null) return -1;
  if (cb == null && ca != null) return 1;
  if (ca != null && cb != null && ca !== cb) return ca - cb;
  const ka = sizeKey(a.name), kb = sizeKey(b.name);
  if (!ka.length && !kb.length) return a.name.localeCompare(b.name, 'ru', { numeric: true });
  if (!ka.length) return 1;
  if (!kb.length) return -1;
  const len = Math.min(ka.length, kb.length);
  for (let i = 0; i < len; i++) if (ka[i] !== kb[i]) return ka[i] - kb[i];
  if (ka.length !== kb.length) return ka.length - kb.length;
  return a.name.localeCompare(b.name, 'ru', { numeric: true });
}

/* ---------- «Своя компания» (приоритетный поставщик, без наценки) ----------
   Профиль компании — пользовательские данные (название + ИНН), не константы.
   При вызове без аргумента myCompany — откат к разумному значению по умолчанию (сохраняет
   старое поведение), чтобы ядро оставалось универсальным. */
const DEFAULT_MY_COMPANY = { name: 'Компания Приоритет', inn: '7810483172' };
function normName(s) {
  return String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/[«»"'()\s.,\-]+/g, ' ').trim();
}
function isPriority(supplier, myCompany) {
  const raw = String(supplier || '');
  const company = (myCompany && (myCompany.inn || myCompany.name)) ? myCompany : null;
  const base = company || DEFAULT_MY_COMPANY;
  // 1) по ИНН — точное совпадение (10–12 цифр)
  if (base.inn) {
    const inn = String(base.inn).replace(/[^\d]/g, '');
    if (inn && /\d/.test(raw)) {
      const m = String(raw).match(/\d{10,12}/);
      if (m && m[0] === inn) return true;
    }
  }
  // 2) по нормализованному названию
  const n = normName(raw);
  if (base.name && n) {
    const cn = normName(base.name);
    if (cn && (n === cn || n.indexOf(cn) === 0 || n.indexOf(' ' + cn) >= 0)) return true;
  }
  // откат без явного профиля — старое поведение по названию «Приоритет»
  if (!company) {
    if (/(^|\s)компания приоритет(\s|$)/.test(n)) return true;
    const core = n.replace(/^(ооо|оао|зао|пао|ип)\s+/, '').replace(/^компания\s+/, '');
    if (core === 'приоритет') return true;
  }
  return false;
}

/* ---------- Расчёт КП ---------- */
function calculate(model, rules) {
  const R = Object.assign({}, DEFAULT_RULES, rules || {});
  const items = [];
  const invoiceIdx = new Set();
  (model.invoices || []).forEach((inv, ii) => {
    const supplier = String(inv.supplier || '').trim();
    const priority = isPriority(supplier);
    (inv.rows || []).forEach((r, ri) => {
      const name = String(r.name || '').trim();
      if (!name && !r.qty && !r.price && !r.unit) return;        // пустая строка
      invoiceIdx.add(ii);
      items.push({
        origin: 'invoice', invIndex: ii, rowIndex: ri,
        supplier, priority, fixed: !!r.fixed, last: false,
        name, qty: Number(r.qty), unit: String(r.unit || '').trim(),
        baseCents: priceKindToBase(r.price, r.priceKind, R.vat),

        category: (r.category === '' || r.category == null) ? detectCategory(name, R.categoryRules) : (typeof r.category === 'number' ? r.category : String(r.category)),
      });
    });
  });
  const sourceRows = items.length;
  const dl = model.deliveryLine;
  if (dl && Number(dl.cost) > 0) {
    items.push({
      origin: 'delivery', supplier: '', priority: false, fixed: true, last: true,
      name: String(dl.name || 'Доставка'), qty: 1, unit: 'усл.',
      baseCents: toCents(dl.cost), category: (R.categoryRules && R.categoryRules.length) ? R.categoryRules.length : null,
    });
  }

  const priceAt = (pct, it) => (it.fixed || it.priority) ? it.baseCents : markupCents(it.baseCents, pct);
  const sumAt = prices => items.map((it, i) => lineSumCents(prices[i], it.qty));
  const totalOf = sums => sums.reduce((a, b) => a + b, 0);

  // Наценка: у каждого счёта (поставщика) — собственная (per-invoice).
  // Если для счёта не задано, берётся глобальная R.markup. «Приоритет» — без наценки.
  const invMarkup = new Map();
  (model.invoices || []).forEach((inv, ii) => {
    const m = Number(inv.markup);
    invMarkup.set(ii, Number.isFinite(m) && m >= 0 ? m : R.markup);
  });
  items.forEach(it => { if (it.origin === 'invoice') it.markup = invMarkup.get(it.invIndex); });

  // Шаг 1: всё КП с наценкой каждого счёта («Приоритет» — без изменений)
  const pBase = items.map(it => priceAt(it.markup, it));
  const sBase = sumAt(pBase);
  const totalBase = totalOf(sBase);

  // Шаг 2: порог, пересчёт один раз — глобальная наценка-замена для всех не-приоритетных
  // Примерно по умолчанию выключен: наценка остаётся явно заданной пользователем.
  const thresholdEnabled = !!R.thresholdEnabled;
  const useAlt = thresholdEnabled && totalBase < R.thresholdCents;
  const pct = useAlt ? R.markupAlt : R.markup;
  const prices = useAlt ? items.map(it => priceAt(R.markupAlt, it)) : pBase;
  const sums = useAlt ? sumAt(prices) : sBase;
  items.forEach((it, i) => { it.priceCents = prices[i]; it.sumCents = sums[i]; });

  // разбивка по поставщикам — в порядке счетов
  const bySupplier = [];
  const map = new Map();
  items.forEach(it => {
    if (it.origin !== 'invoice') return;
    if (!map.has(it.supplier)) {
      // markup — базовая пер-индивидуальная; effMarkup — реально применённая (порог может заменить)
      const g = { supplier: it.supplier, priority: it.priority, count: 0, baseCents: 0, finalCents: 0,
        markup: it.markup, effMarkup: useAlt ? R.markupAlt : it.markup };
      map.set(it.supplier, g); bySupplier.push(g);
    }
    const g = map.get(it.supplier);
    g.count += 1;
    g.baseCents += lineSumCents(it.baseCents, it.qty);
    g.finalCents += it.sumCents;
  });

  items.sort(function (a, b) { return compareItems(a, b, R.categoryRules); });
  items.forEach((it, i) => { it.no = i + 1; });

  // Повторы одной позиции в разных счетах (наименование + кол-во + цена).
  // Берём такую позицию из одного счёта и даём предупреждение.
  const warnings = [];
  const byPos = new Map();   // ключ: наименование|кол-во|цена -> { invIndex, supplier }
  items.forEach(it => {
    if (it.origin !== 'invoice') return;
    const key = it.name.trim().toLowerCase() + '|' + it.qty + '|' + it.baseCents;
    const first = byPos.get(key);
    if (first) {
      warnings.push({
        name: it.name, qty: it.qty, priceCents: it.baseCents,
        invA: first.supplier, invB: it.supplier,
      });
    } else {
      byPos.set(key, { invIndex: it.invIndex, supplier: it.supplier });
    }
  });

  const totalCents = totalOf(sums);

  return {
    items, sourceRows, expectedCount: sourceRows + (items.length - sourceRows),
    invoiceCount: invoiceIdx.size,
    count: items.length,
    totalCents, total15Cents: totalBase, vatCents: vatFromTotalCents(totalCents, R.vat),
    warnings,
    pct, useAlt, bySupplier, rules: R,
    hasMarkupItems: items.some(it => !it.fixed && !it.priority),
    invMarkup, words: moneyToWords(totalCents),
  };
}

/* =====================================================================
   Разбор текста счёта без ИИ: ищем строки вида
   «наименование … кол-во [ед.] цена [сумма]» и сверяем кол-во × цену с суммой.
   ===================================================================== */
const SEP_GROUP = '\u00A0';   // неразрывный пробел — разделитель тысяч внутри числа
const SEP_HARD = '\u2007';    // табуляция или два пробела — граница столбцов
const SEP_CLASS = ' \\u00A0\\u2007';   // эти же разделители внутри набора символов RegExp
const SEP_ONE = new RegExp('^[' + SEP_CLASS + ']$');
const INV_NUM = '(?:\\d{1,3}(?:[ \\u00A0]\\d{3})+(?:[.,]\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)';
const INV_UNIT = '(?:шт|штук|м2|м²|м3|м³|мм|см|м|кг|г|т|л|компл|комплекта|усл|ед|пог\\.? м|рул|упак|пар|м/п|м\\.п\\.?|кв\\.? м|баллон)\\.?';
const INV_SKIP = /^(итого|всего|в том числе|ндс|сумма|к оплате|руководител|главный бухгалтер|бухгалтер|менеджер|директор|генеральный директор|президент|зам|заместитель|поставщик|покупатель|заказчик|грузополучатель|получатель|основание|комментар|банк|бик|инн|кпп|р\/с|к\/с|адрес|тел|факс|e-?mail|сайт|www|договор|счет|счёт|оплата|условия|гарантия|срок|подпис|печать|дата|реквизиты|реквизи|наименование|заголовок|примечан|примечание|номер|страна|город)/i;
const INV_UNIT_ONLY = /^(?:шт|м2|м²|м3|м³|мм|см|м|кг|г|т|л|компл|усл|ед|рул|упак|пар)\.?$/i;

/* Пробелы в строке счёта: одиночный пробел неоднозначен (может быть и тысячным разделителем, и границей столбцов),
   неразрывный пробел — тысячный разделитель, табуляция или два пробела — граница столбцов */
function invNormalize(line) {
  return String(line || '')
    .replace(/[\u202F\u2009]/g, SEP_GROUP)
    .replace(/\t/g, SEP_HARD)
    .replace(/ {2,}/g, SEP_HARD)
    .replace(/ +/g, ' ')
    .trim();
}
/* Все разбиения строки чисел на отдельные числа: пробел может быть разделителем тысяч или чисел */
function invNumberSplits(str, offset, maxParts) {
  const out = [];
  const parts = [];
  const re = new RegExp('^' + INV_NUM + '$');
  const n = str.length;
  (function rec(pos) {
    if (pos >= n) { if (parts.length) out.push(parts.slice()); return; }
    if (parts.length >= maxParts) return;
    for (let end = pos + 1; end <= n; end++) {
      if (end < n && !SEP_ONE.test(str[end])) continue;
      const piece = str.slice(pos, end);
      if (!re.test(piece)) continue;
      parts.push({ raw: piece, value: parseNum(piece), start: offset + pos, end: offset + end, sep: end < n ? str[end] : '' });
      rec(end + 1);
      parts.pop();
    }
  })(0);
  return out;
}
function invCountNums(str) {
  const m = String(str).match(new RegExp(INV_NUM, 'g'));
  return m ? m.length : 0;
}
/* Штраф за «разрыв» тысячной группы: «3 200,00» — это 3 200,00, а не «3» и «200,00».
   Граница столбцов (табуляция, два пробела) числом не считается; между кол-вом и ценой разрыв не штрафуется. */
function invGroupBreak(a, b) {
  if (a.sep === SEP_HARD) return 0;
  if (/[.,]/.test(a.raw) || a.raw.length > 3) return 0;
  if (!/^\d{3}(?:[.,]|$)/.test(b.raw)) return 0;
  return a.sep === SEP_GROUP ? 1.5 : 0.8;
}
/* Кандидат на позицию. rank: 0 — сумма сошлась, 0.5 — сошлась не первым числом, 1 — расхождение до 10%,
   2 — сошлось плохо, 3 — суммы нет. score = rank + штраф за разорванные тысячные группы */
function invCandidate(name, qty, unit, pieces, anchored, start, parts) {
  if (!(qty > 0) || !pieces.length || pieces.length > 4) return null;
  const nums = pieces.map(x => x.value);
  const price = nums[0];
  if (!(price >= 0)) return null;
  const rest = nums.slice(1);
  const target = qty * price;
  let sum = null, ok = false, rank;
  const hitIdx = rest.findIndex(v => Math.abs(v - target) <= 0.02);
  if (hitIdx === 0) { sum = rest[0]; ok = true; rank = 0; }
  else if (hitIdx > 0) { sum = rest[hitIdx]; ok = true; rank = 0.5; }
  else if (rest.length) {
    sum = rest[0];
    const err = Math.abs(target - sum) / Math.max(Math.abs(sum), 0.01);
    if (err <= 0.1) { ok = false; rank = 1; }
    else if (anchored) { ok = false; rank = 2; }
    else return null;
  } else {
    ok = true; rank = anchored ? 0 : 3;
  }
  let score = rank;
  for (let i = 0; i + 1 < pieces.length; i++) score += invGroupBreak(pieces[i], pieces[i + 1]);
  name = String(name || '').replace(/^[\s.,;:)\-–]+/, '').replace(/[\s.,;:\-–]+$/, '');
  if (name.length < 3 || INV_UNIT_ONLY.test(name) || INV_SKIP.test(name)) return null;
  return { name: name, qty: qty, unit: unit || '', price: price, sum: sum, ok: ok, rank: rank, score: score, start: start || 0, parts: parts || nums.length };
}
function parsePositionLine(line) {
  let body = invNormalize(line).replace(/\s*(?:руб\.?|₽)\s*$/i, '');
  const lead = /^(\d{1,4})[.)]?\s+(?=\S)/.exec(body);
  if (lead && invCountNums(body.slice(lead[0].length)) >= 2) body = body.slice(lead[0].length);

  const cands = [];
  // 1) строка с единицей измерения: «… кол-во ед. цена [сумма …]»
  const unitRe = new RegExp('\\s(' + INV_UNIT + ')(?=\\s|$)', 'gi');
  const headRe = new RegExp('^(.*?)\\s+(' + INV_NUM + ')$');
  const tailRe = new RegExp('^[\\d.,' + SEP_CLASS + ']+$');
  let um;
  while ((um = unitRe.exec(body)) !== null) {
    const hm = headRe.exec(body.slice(0, um.index));
    if (!hm) continue;
    const tail = body.slice(um.index + um[0].length).trim();
    if (!tail || !tailRe.test(tail)) continue;
    invNumberSplits(tail, body.length - tail.length, 4).forEach(split => {
      const c = invCandidate(hm[1], parseNum(hm[2]), um[1], split, true, um.index, split.length);
      if (c) cands.push(c);
    });
  }
  // 2) без единицы: последние числа — кол-во, цена, [сумма …]
  const sm = new RegExp('\\d[\\d.,' + SEP_CLASS + ']*$').exec(body);
  if (sm) {
    const suffix = sm[0].replace(/[\s.,]+$/, '');
    invNumberSplits(suffix, sm.index, 7).forEach(split => {
      [4, 3, 2].forEach(k => {
        if (split.length < k) return;
        const first = split[split.length - k];
        if (first.start === 0 || !/\s/.test(body[first.start - 1])) return;   // число должно отделяться пробелом
        const name = body.slice(0, first.start).trim();
        if (!name) return;
        const c = invCandidate(name, first.value, '', split.slice(split.length - k + 1), false, first.start, k);
        if (c) cands.push(c);
      });
    });
  }
  cands.sort((a, b) => a.score - b.score || a.parts - b.parts || a.start - b.start);
  return cands[0] || null;
}
function invCleanSupplier(s) {
  return String(s || '')
    .replace(/\s*,?\s*(?:ИНН|КПП|ОГРН|Адрес|р\/с|БИК|тел\.?|факс|e-?mail)(?=\s|$).*$/i, '')
    .replace(/[.,;:\-–]+$/, '').trim();
}
/* Объединить ячейки таблицы, выведенной по одной ячейке на строку (как в типичных
   счетах из PDF: №, Код, наименование, кол-во, ед., цена, ставка НДС, сумма НДС,
   сумма — каждая в своей строке). Возвращает новые строки: строки таблицы склеены
   в одну с разделителем SEP_HARD, остальное без изменений. */
function groupCellRows(lines) {
  // начало таблицы: строка «№» или заголовок со «Сумма» + «Количество»/«Цена»
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^№$/.test(lines[i]) ||
        (/сумм/i.test(lines[i]) && (/кол-?во/i.test(lines[i]) || /цен/i.test(lines[i])))) {
      start = i;
      break;
    }
  }
  if (start < 0) return lines;
  // область данных: от первой строки-номера до «Итого».
  // Заголовок (между «№» и первым номером) оставляем как есть.
  let dataStart = start + 1;
  while (dataStart < lines.length && !/^\d{1,4}$/.test(lines[dataStart])) dataStart++;
  if (dataStart >= lines.length) return lines;   // нет данных — только заголовок
  // граница таблицы: «Итого»/«Всего» — ищем уже после данных, чтобы не
  // перехватить заголовочную строку «НДС»
  let end = lines.length;
  for (let i = dataStart; i < lines.length; i++) {
    if (/^(итого|всего|в том числе)/i.test(lines[i])) { end = i; break; }
  }
  const out = lines.slice(0, dataStart);
  const region = lines.slice(dataStart, end);
  const moneyRe = new RegExp(INV_NUM, 'g');
  const unitRe2 = new RegExp('\\b(' + INV_UNIT + ')\\b', 'i');
  const isPureInt = l => /^\d{1,4}$/.test(l);
  const complete = b => {
    const joined = b.join(' ');
    const hasUnit = unitRe2.test(joined);
    const moneyCount = (joined.match(moneyRe) || []).length;
    return moneyCount >= 2 || (hasUnit && moneyCount >= 1);
  };
  let buf = [];
  for (let i = 0; i < region.length; i++) {
    const line = region[i];
    // отбрось стоящие отдельно проценты («22%» — колонка «Ставка НДС»)
    if (/^\d{1,3}%$/.test(line)) continue;
    const next = region[i + 1] || '';
    // чистое целое — кандидат на номер строки. Но если следующая строка —
    // единица измерения, это кол-во в текущей строке, а не новый номер.
    const isRowNum = isPureInt(line) && !INV_UNIT_ONLY.test(next);
    if (isRowNum && (buf.length === 0 || complete(buf))) {
      if (buf.length) out.push(buf.join(SEP_HARD));
      buf = [line];
    } else {
      buf.push(line);
    }
  }
  if (buf.length) out.push(buf.join(SEP_HARD));
  out.push.apply(out, lines.slice(end));
  return out;
}

/* =====================================================================
   Разбор по заголовкам колонок (пункт «разбор по заголовкам»).
   Находим строку-заголовок таблицы счёта, по ней строим схему колонок
   (номер, наименование, кол-во, ед., цена без НДС / с НДС, ставка НДС,
   сумма НДС, сумма) и по схеме распределяем значения в строках данных —
   вместо «первое число = цена».
   ===================================================================== */
const SCH_KEYWORDS = [
  { key: 'no',     re: /№|номер/i, kind: 'text' },
  { key: 'name',   re: /наименование|наимен|название|наим\./i, kind: 'text' },
  { key: 'qty',    re: /кол-?\s*во|колличество|количество|кол\./i, kind: 'num' },
  { key: 'unit',   re: /ед\.?\s*(?:изм|единиц)?|единиц/i, kind: 'text' },
  { key: 'excl',   re: /без\s*ндс/i, kind: 'num' },
  { key: 'incl',   re: /(?<![\w])с\s*ндс/i, kind: 'num' },
  { key: 'vatRate',re: /ставка\s*ндс|ставк[аи]\s*н/i, kind: 'num' },
  { key: 'vatSum', re: /сумма\s*ндс/i, kind: 'num' },
  { key: 'sum',    re: /(?<![\w])сумма(?!\s*ндс)|итог(?: по строк|ной)?/i, kind: 'num' },
];

/* Определить строку-заголовок и построить схему колонок в порядке следования. */
function detectColumnSchema(lines) {
  let best = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const hits = [];
    for (const kw of SCH_KEYWORDS) {
      const m = kw.re.exec(line);
      if (m) hits.push({ key: kw.key, kind: kw.kind, pos: m.index });
    }
    if (hits.length < 3) continue;
    // должна быть наименование + хотя бы два числовых колонки (или кол-во + цена/сумма)
    const hasName = hits.some(h => h.key === 'name');
    const numHits = hits.filter(h => h.kind === 'num');
    if (!hasName || numHits.length < 2) continue;
    hits.sort((a, b) => a.pos - b.pos);
    // объединим «цена» (без/с НДС) — если оба, оставляем в порядке появления
    const cols = [];
    const seen = new Set();
    for (const h of hits) {
      if (seen.has(h.key)) continue;
      // «с НДС» не должна претендовать на колонку, если уже есть «без НДС» в разных местах —
      // но оба важны; пропускаем только точное дублирование того же ключа
      seen.add(h.key);
      cols.push({ key: h.key, kind: h.kind });
    }
    const score = hits.length + numHits.length;
    if (!best || score > best.score) best = { index: i, cols, score };
  }
  if (!best) return null;
  // после-единичные числовые колонки: цена(без/с), ставка, сумма НДС, сумма — по порядку
  const afterUnit = best.cols.filter(c => c.key !== 'no' && c.key !== 'name' && c.key !== 'qty' && c.key !== 'unit');
  const numericAfter = afterUnit.filter(c => c.kind === 'num');
  const sumIdx = numericAfter.findIndex(c => c.key === 'sum');
  return { headerIndex: best.index, cols: best.cols, numericAfter, sumIdx,
    hasPrice: numericAfter.some(c => c.key === 'excl' || c.key === 'incl') };
}

/* По схеме разобрать строку данных. Возвращает кандидат позиции или null.
   Базовая цена — из колонки «без НДС» (если есть), иначе «с НДС».
   Сверка «кол-во × цена = сумма» — по цене с НДС (сумма всегда с НДС). */
function parseRowBySchema(line, schema) {
  const unitRe = new RegExp('(' + INV_UNIT + ')(?=\\s|$)', 'gi');
  let um = unitRe.exec(line);
  if (!um) return null;                       // нет единицы — пускаем на геуристику
  const unit = um[1].replace(/\.$/, '');
  const before = line.slice(0, um.index).trim();
  const after = line.slice(um.index + um[0].length).trim();

  // все числа до единицы; последнее — кол-во (оно прямо перед единицей)
  const numRe = new RegExp(INV_NUM, 'g');
  const beforeNums = [];
  let bm;
  while ((bm = numRe.exec(before)) !== null) beforeNums.push({ value: parseNum(bm[0]), start: bm.index });
  if (!beforeNums.length) return null;
  const qty = beforeNums[beforeNums.length - 1].value;
  if (!(qty > 0)) return null;
  const qtyStart = beforeNums[beforeNums.length - 1].start;
  let nameText = before.slice(0, qtyStart).replace(/^[\s.,;:)\-–]+/, '').replace(/[\s.,;:\-–]+$/, '');
  if (schema.cols.some(c => c.key === 'no')) nameText = nameText.replace(/^\d{1,4}\s*/, '');
  if (!nameText || INV_SKIP.test(nameText) || INV_UNIT_ONLY.test(nameText)) return null;

  const numCols = schema.numericAfter;          // [excl?, incl?, vatRate?, vatSum?, sum]
  const want = numCols.length;
  if (!want) return null;
  const splits = invNumberSplits(after, 0, want + 1);
  let best = null;
  for (const sp of splits) {
    if (sp.length !== want) continue;
    const nums = sp.map(x => x.value);
    // индексы колонок
    const exclIdx = numCols.findIndex(c => c.key === 'excl');
    const inclIdx = numCols.findIndex(c => c.key === 'incl');
    const sumIdx = numCols.findIndex(c => c.key === 'sum');
    const priceIdx = exclIdx >= 0 ? exclIdx : (inclIdx >= 0 ? inclIdx : 0);
    const basePrice = nums[priceIdx];
    if (!(basePrice >= 0)) continue;
    // цена для сверки: с НДС, если есть, иначе база
    const checkIdx = inclIdx >= 0 ? inclIdx : priceIdx;
    const checkPrice = nums[checkIdx];
    const sum = sumIdx >= 0 ? nums[sumIdx] : null;
    const target = qty * checkPrice;
    let ok = false, rank;
    if (sum != null && Math.abs(target - sum) <= 0.02) { ok = true; rank = 0; }
    else {
      const err = sum != null ? Math.abs(target - sum) / Math.max(Math.abs(sum), 0.01) : 0;
      if (err <= 0.1) { ok = false; rank = 1; }
      else { ok = false; rank = 2; }
    }
    let score = rank;
    for (let i = 0; i + 1 < sp.length; i++) score += invGroupBreak(sp[i], sp[i + 1]);
    const priceKind = priceIdx === exclIdx ? 'excl' : (priceIdx === inclIdx ? 'incl' : '');
    const c = { name: nameText, qty: qty, unit: unit, price: basePrice, sum: sum,
      ok: ok, rank: rank, score: score, start: um.index, parts: nums.length, priceKind: priceKind };
    if (!best || c.score < best.score) best = c;
  }
  return best;
}

function parseInvoiceText(text) {
  const lines = groupCellRows(String(text || '').replace(/\r\n?/g, '\n').split('\n').map(invNormalize).filter(Boolean));
  const tailOnly = new RegExp('^' + INV_NUM + '(?:\\s+' + INV_UNIT + ')?\\s+' + INV_NUM + '(?:\\s+' + INV_NUM + ')*$', 'i');
  const rows = [];
  let skipped = 0;
  const skippedLines = [];
  const labelRe = /^(?:поставщик|продавец|исполнитель)\s*[:\-–]\s*(.+)$/i;
  let supplier = '';
  for (let i = 0; i < lines.length && !supplier; i++) {       // сначала ищем подпись «Поставщик:»
    const pm = labelRe.exec(lines[i]);
    if (pm) supplier = invCleanSupplier(pm[1]);
  }
  const schema = detectColumnSchema(lines);                 // разбор по заголовкам колонок
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (labelRe.test(line)) continue;
    if (schema && i === schema.headerIndex) continue;        // строка-заголовок
    // реквизиты без подписи «Поставщик:»: «ООО «…» ИНН …» или «ООО «…»» + строка «ИНН …»
    if (!supplier && /^(?:ООО|АО|ОАО|ЗАО|ПАО|ИП)\s+\S/i.test(line) &&
        (/(?:\s|^)(?:ИНН|КПП|ОГРН)(?=\s|$|\d)/i.test(line) || /^(?:ИНН|КПП|ОГРН)(?=\s|$|\d)/i.test(lines[i + 1] || ''))) {
      supplier = invCleanSupplier(line);
      continue;
    }
    if (INV_SKIP.test(line)) continue;
    if (tailOnly.test(line)) continue;                    // «12 шт. 980,00 11 760,00» — хвост без наименования
    let c = null;
    if (schema && i > schema.headerIndex) c = parseRowBySchema(line, schema);   // приоритет — по колонкам
    if (!c) c = parsePositionLine(line);                   // откат — геуристика
    if (!c && i + 1 < lines.length && tailOnly.test(lines[i + 1])) {   // наименование и числа на разных строках
      c = parsePositionLine(line + SEP_HARD + lines[i + 1]);
      if (c) i += 1;
    }
    if (c) rows.push(c);
    else if (invCountNums(line) >= 2 && /[a-zа-яё]/i.test(line)) {
      skipped += 1;
      skippedLines.push(line.slice(0, 80));
    }
  }
  return { supplier: supplier, rows: rows, skipped: skipped, skippedLines: skippedLines };
}

/* извлечь JSON из текстового ответа модели (обёртки, ```json, первый блок) */
function extractJson(text) {
  if (!text) return null;
  const s = String(text).trim();
  try { return JSON.parse(s); } catch (e) { /* не чистый */ }
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) { try { return JSON.parse(fence[1].trim()); } catch (e) { /* не parse */ } }
  const start = s.search(/[[{]/);
  if (start >= 0) {
    let depth = 0, inStr = false, esc = false, end = -1;
    const open = s[start], close = open === '{' ? '}' : ']';
    for (let i = start; i < s.length; i++) {
      const ch = s[i];
      if (inStr) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') inStr = false; }
      else { if (ch === '"') inStr = true; else if (ch === open) depth++; else if (ch === close) { depth--; if (depth === 0) { end = i; break; } } }
    }
    if (end > start) { try { return JSON.parse(s.slice(start, end + 1)); } catch (e) { /* не parse */ } }
  }
  return null;
}

  return {
    CATEGORIES,
    THRESHOLD_CENTS,
    MARKUP_DEFAULT,
    MARKUP_ALT,
    VAT_RATE,
    DEFAULT_RULES,
    round2,
    toCents,
    markupCents,
    lineSumCents,
    vatFromTotalCents,
    priceKindToBase,
    fmtCents,
    parseDisplayed,
    fmtQty,
    parseNum,
    isNumLike,
    W_ONES_M,
    W_ONES_F,
    W_TEENS,
    W_TENS,
    W_HUND,
    plural,
    tripletToWords,
    intToWords,
    moneyToWords,
    wordsToInt,
    detectCategory,
    sizeKey,
    compareItems,
    normName,
    isPriority,
    DEFAULT_MY_COMPANY,
    calculate,
    SEP_GROUP,
    SEP_HARD,
    SEP_CLASS,
    SEP_ONE,
    INV_NUM,
    INV_UNIT,
    INV_SKIP,
    INV_UNIT_ONLY,
    invNormalize,
    invNumberSplits,
    invCountNums,
    invGroupBreak,
    invCandidate,
    parsePositionLine,
    invCleanSupplier,
    detectColumnSchema,
    parseRowBySchema,
    parseInvoiceText,
    extractJson,
  };
});
