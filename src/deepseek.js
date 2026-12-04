/* =====================================================================
   Клиент DeepSeek (бесплатный, через web-API chat.deepseek.com).
   Встроен в приложение напрямую — без отдельного прокси-сервера.

   Протокол (эмулирует deepseek-free-api / Ametist298):
   1. Авторизация: cookie + Bearer-токен (userToken из localStorage).
   2. Создание сессии: POST /api/v0/chat_session/create.
   3. Proof-of-Work: POST /api/v0/chat/create_pow_challenge → решаем
      SHA3-WASM → base64-ответ в заголовке X-DS-PoW-Response.
   4. Completion: POST /api/v0/chat/completion → SSE-стрим.

   Модель по умолчанию: deepseek-reasoner.
   ===================================================================== */
'use strict';

const fs = require('fs');
const path = require('path');
const http = require('http');

const BASE_URL = 'https://chat.deepseek.com';
const COMPLETION_PATH = '/api/v0/chat/completion';
const SESSION_PATH = '/api/v0/chat_session/create';
const POW_PATH = '/api/v0/chat/create_pow_challenge';
const APP_VERSION = '2.0.0';
// 3.7: официальный API DeepSeek (api.deepseek.com) — простой, без PoW/WAF.
const OFFICIAL_BASE_URL = 'https://api.deepseek.com';
const OFFICIAL_COMPLETION_PATH = '/chat/completions';
// WASM-модуль PoW. На сборке скачиваем в assets/deepseek/; при отсутствии
// — качаем из CDN при первом использовании.
const WASM_CDN = 'https://fe-static.deepseek.com/chat/static/sha3_wasm_bg.7b9ca65ddd.wasm';

/* ---------- чистые вспомогательные функции (тестируемые) ---------- */

/* messages OpenAI → промпту DeepSeek (User/Assistant) */
function messagesToPrompt(messages) {
  const list = Array.isArray(messages) ? messages : [];
  return list
    .map((m) => {
      if (!m || typeof m !== 'object') return '';
      const role = m.role === 'assistant' ? 'Assistant' : 'User';
      let content = '';
      if (typeof m.content === 'string') content = m.content;
      else if (Array.isArray(m.content))
        content = m.content.filter((c) => c && c.type === 'text').map((c) => c.text).join('\n');
      return `${role}: ${content}`;
    })
    .filter(Boolean)
    .join('\n\n') + '\n\nAssistant:';
}

/* нормализация токена: может приходить как строка, {"value": "..."}, JSON-строка */
function normalizeToken(inputToken) {
  const token = String(inputToken || '').trim();
  if (!token) return '';
  try {
    const parsed = JSON.parse(token);
    if (typeof parsed === 'string') return parsed.trim();
    if (parsed && typeof parsed.value === 'string') return parsed.value.trim();
  } catch (e) { /* не JSON — оставляем как есть */ }
  return token;
}

/* cookie-массив → заголовок Cookie */
function cookieHeaderFromArray(parsed) {
  if (!Array.isArray(parsed)) throw new Error('Cookie data must be a JSON array.');
  const usable = parsed.filter((cookie) => cookie && cookie.name && 'value' in cookie);
  if (!usable.some((cookie) => cookie.name === 'ds_session_id'))
    throw new Error('Cookie file does not contain ds_session_id.');
  return usable.map((cookie) => `${cookie.name}=${cookie.value}`).join('; ');
}

/* извлечь JSON из текстового ответа модели (маркировка, обёртки и т.п.) */
function extractJson(text) {
  if (!text) return null;
  const s = String(text).trim();
  // 1) чистый JSON
  try { return JSON.parse(s); } catch (e) { /* не чистый */ }
  // 2) JSON в ```json ... ``` или ``` ... ```
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) {
    try { return JSON.parse(fence[1].trim()); } catch (e) { /* не parse */ }
  }
  // 3) первый {...} или [...] по порядку
  const start = s.search(/[[{]/);
  if (start >= 0) {
    // найдём парную скобку
    let depth = 0, inStr = false, esc = false, end = -1;
    const open = s[start];
    const close = open === '{' ? '}' : ']';
    for (let i = start; i < s.length; i++) {
      const ch = s[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === '\\') esc = true;
        else if (ch === '"') inStr = false;
      } else {
        if (ch === '"') inStr = true;
        else if (ch === open) depth++;
        else if (ch === close) { depth--; if (depth === 0) { end = i; break; } }
      }
    }
    if (end > start) {
      try { return JSON.parse(s.slice(start, end + 1)); } catch (e) { /* не parse */ }
    }
  }
  return null;
}

/* разбор SSE-текста в массив чанков (data: ...) */
function parseSse(text) {
  const out = [];
  for (const line of String(text || '').split('\n')) {
    const t = line.trim();
    if (!t || !t.startsWith('data:')) continue;
    const data = t.slice(5).trim();
    if (data === '[DONE]') continue;
    try { out.push(JSON.parse(data)); } catch (e) { /* игнорируем битые чанки */ }
  }
  return out;
}

/* ---------- SHA3-WASM PoW-solver ---------- */

let wasmSolverPromise = null;

async function loadWasmSolver(wasmPath, cachePath) {
  if (wasmSolverPromise) return wasmSolverPromise;
  wasmSolverPromise = (async () => {
    let wasmBuffer;
    if (wasmPath && fs.existsSync(wasmPath)) {
      wasmBuffer = fs.readFileSync(wasmPath);
    } else {
      // качаем из CDN при отсутствии локального файла
      const res = await fetch(WASM_CDN);
      if (!res.ok) throw new Error(`Failed to load PoW WASM: HTTP ${res.status}`);
      wasmBuffer = Buffer.from(await res.arrayBuffer());
      // кэшируем в пользовательской директории (гарантирована запись)
      try {
        const dir = cachePath ? path.dirname(cachePath) : path.dirname(wasmPath || path.join(process.cwd(), 'deepseek-wasm'));
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'sha3_wasm_bg.wasm'), wasmBuffer);
      } catch (e) { /* кэш невозможен — продолжаем */ }
    }
    const { instance } = await WebAssembly.instantiate(wasmBuffer, { wbg: {} });
    return new DeepSeekHash(instance.exports);
  })();
  return wasmSolverPromise;
}

class DeepSeekHash {
  constructor(wasmInstance) {
    this.wasmInstance = wasmInstance;
    this.offset = 0;
    this.cachedUint8Memory = null;
    this.cachedTextEncoder = new TextEncoder();
  }
  getCachedUint8Memory() {
    if (this.cachedUint8Memory === null || this.cachedUint8Memory.byteLength === 0)
      this.cachedUint8Memory = new Uint8Array(this.wasmInstance.memory.buffer);
    return this.cachedUint8Memory;
  }
  encodeString(text, allocate, reallocate) {
    if (!reallocate) {
      const encoded = this.cachedTextEncoder.encode(text);
      const ptr = allocate(encoded.length, 1) >>> 0;
      this.getCachedUint8Memory().subarray(ptr, ptr + encoded.length).set(encoded);
      this.offset = encoded.length;
      return ptr;
    }
    const strLength = text.length;
    let ptr = allocate(strLength, 1) >>> 0;
    const memory = this.getCachedUint8Memory();
    let asciiLength = 0;
    for (; asciiLength < strLength; asciiLength += 1) {
      const charCode = text.charCodeAt(asciiLength);
      if (charCode > 127) break;
      memory[ptr + asciiLength] = charCode;
    }
    if (asciiLength !== strLength) {
      if (asciiLength > 0) text = text.slice(asciiLength);
      ptr = reallocate(ptr, strLength, asciiLength + text.length * 3, 1) >>> 0;
      const result = this.cachedTextEncoder.encodeInto(
        text,
        this.getCachedUint8Memory().subarray(ptr + asciiLength, ptr + asciiLength + text.length * 3),
      );
      asciiLength += result.written;
      ptr = reallocate(ptr, asciiLength + text.length * 3, asciiLength, 1) >>> 0;
    }
    this.offset = asciiLength;
    return ptr;
  }
  calculateHash(algorithm, challenge, salt, difficulty, expireAt) {
    if (algorithm !== 'DeepSeekHashV1') throw new Error(`Unsupported algorithm: ${algorithm}`);
    const prefix = `${salt}_${expireAt}_`;
    const retptr = this.wasmInstance.__wbindgen_add_to_stack_pointer(-16);
    try {
      const ptr0 = this.encodeString(challenge, this.wasmInstance.__wbindgen_export_0, this.wasmInstance.__wbindgen_export_1);
      const len0 = this.offset;
      const ptr1 = this.encodeString(prefix, this.wasmInstance.__wbindgen_export_0, this.wasmInstance.__wbindgen_export_1);
      const len1 = this.offset;
      this.wasmInstance.wasm_solve(retptr, ptr0, len0, ptr1, len1, difficulty);
      const dataView = new DataView(this.wasmInstance.memory.buffer);
      const status = dataView.getInt32(retptr, true);
      const value = dataView.getFloat64(retptr + 8, true);
      return status === 0 ? undefined : value;
    } finally {
      this.wasmInstance.__wbindgen_add_to_stack_pointer(16);
    }
  }
}

async function solvePow(challenge, wasmPath, cachePath) {
  if (challenge.algorithm !== 'DeepSeekHashV1')
    throw new Error(`Unsupported PoW algorithm: ${challenge.algorithm}`);
  const expireAt = challenge.expire_at ?? challenge.expireAt;
  if (typeof expireAt !== 'number') throw new Error('PoW challenge is missing expire_at.');
  const solver = await loadWasmSolver(wasmPath, cachePath);
  const answer = solver.calculateHash(challenge.algorithm, challenge.challenge, challenge.salt, Number(challenge.difficulty), expireAt);
  if (!Number.isInteger(answer)) throw new Error('PoW solver did not return a valid integer answer.');
  return answer;
}

/* ---------- HTTP-клиент ---------- */

function baseHeaders(cookieHeader, token) {
  const headers = {
    'User-Agent':
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',
    Accept: '*/*',
    'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
    'Accept-Encoding': 'gzip, deflate, br',
    'Content-Type': 'application/json',
    Origin: BASE_URL,
    Referer: `${BASE_URL}/`,
    Cookie: cookieHeader || '',
    // браузерные Sec-Fetch-* и client-hints: без них CloudFront/WAF DeepSeek
    // отклоняет запрос из Node-fetch как «не браузер»
    'Sec-Fetch-Dest': 'empty',
    'Sec-Fetch-Mode': 'cors',
    'Sec-Fetch-Site': 'same-origin',
    'Sec-Fetch-User': '?1',
    'sec-ch-ua': '"Chromium";v="148", "Google Chrome";v="148", "Not?A_Brand";v="99"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"macOS"',
    'X-App-Version': APP_VERSION,
    'x-client-platform': 'web',
    'x-client-version': APP_VERSION,
    'x-client-locale': 'ru',
    'x-client-timezone-offset': String(-new Date().getTimezoneOffset() * 60),
  };
  const tok = normalizeToken(token);
  if (tok) headers.Authorization = `Bearer ${tok}`;
  return headers;
}

/* 3.7: официальный API DeepSeek — POST /chat/completions с Bearer apiKey.
   Stream-режим: SSE (stream=true) или обычный JSON при stream=false.
   onText(text) — по частям. Возвращает полный текст. */
async function completeOfficial({ apiKey, prompt, modelType = 'deepseek-chat', onText = null, stream = true, transport = null }) {
  const doFetch = transport || ((url, opts) => fetch(url, opts));
  const body = {
    model: modelType,
    messages: [{ role: 'user', content: prompt }],
    stream,
  };
  const res = await doFetch(`${OFFICIAL_BASE_URL}${OFFICIAL_COMPLETION_PATH}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch (e) {
    throw new Error(`Expected JSON from DeepSeek official API, got HTTP ${res.status}: ${text.slice(0, 200)}`);
  }
  if (res.status === 401 || res.status === 403) {
    const err = new Error('Неверный или отсутствующий API-ключ DeepSeek (официальный API).');
    err.isAuthError = true;
    throw err;
  }
  if (!res.ok) {
    throw new Error(`DeepSeek official API error: HTTP ${res.status}, ${JSON.stringify(json).slice(0, 200)}`);
  }
  if (json.error) {
    const err = new Error(`DeepSeek official API error: ${json.error.message || JSON.stringify(json.error)}`);
    err.isAuthError = json.error.code === 'authentication_error';
    throw err;
  }
  if (stream && json.choices && json.choices[0] && json.choices[0].delta) {
    // упакованный SSE: данные уже разобраны fetch-ом, но тут — JSON, читаем content
    let full = '';
    const delta = json.choices[0].delta && json.choices[0].delta.content;
    if (delta) { full += delta; if (onText) onText(delta); }
    return full;
  }
  const full = (json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content) || '';
  if (onText) onText(full);
  return full;
}

class DeepSeekClient {
  constructor({ cookieHeader, token, wasmPath, cachePath = null, debug = false, transport = null }) {
    this.cookieHeader = cookieHeader || '';
    this.token = normalizeToken(token || '');
    this.wasmPath = wasmPath || null;
    this.cachePath = cachePath || null;
    this.debug = debug;
    // transport: функция request(url, {method, headers, body}) → { status, ok, text(), headers }
    // По умолчанию — global fetch. В Electron-приложении передаётся
    // transport через Chromium-сетевой стек (net) — это даёт browser TLS
    // fingerprint и пропускает CloudFront/WAF, блокирующий Node-fetch.
    this.transport = transport || ((url, opts) => fetch(url, opts));
  }

  _headers() { return baseHeaders(this.cookieHeader, this.token); }

  async _request(reqPath, { method = 'GET', body } = {}) {
    const res = await this.transport(`${BASE_URL}${reqPath}`, {
      method,
      headers: this._headers(),
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await res.text();
    // CloudFront/WAF иногда блокирует запрос ещё до DeepSeek
    if (res.status === 403 && /CloudFront|request could not be satisfied|AccessDenied/i.test(text)) {
      const err = new Error('Запрос к DeepSeek отклонён защитой (CloudFront/WAF). Проверьте, что авторизация корректна и возможно потребуется перезалогиниться.');
      err.isCloudFrontBlock = true;
      throw err;
    }
    let json;
    try { json = JSON.parse(text); } catch (e) {
      if (res.status === 401 || res.status === 403) {
        const err = new Error(`Auth required: HTTP ${res.status}`);
        err.isAuthError = true;
        throw err;
      }
      throw new Error(`Expected JSON from ${reqPath}, got HTTP ${res.status}: ${text.slice(0, 180)}`);
    }
    if (res.status === 401 || res.status === 403 || (json && (json.code === 40002 || json.code === 40003))) {
      const err = new Error(`Auth required: code ${json && json.code}`);
      err.isAuthError = true;
      throw err;
    }
    if (!res.ok || (json.code !== undefined && json.code !== 0))
      throw new Error(`DeepSeek API error at ${reqPath}: HTTP ${res.status}, code ${json.code}, msg ${json.msg || ''}`);
    return json;
  }

  async createSession() {
    const json = await this._request(SESSION_PATH, { method: 'POST', body: {} });
    const session = json && json.data && json.data.biz_data && json.data.biz_data.chat_session;
    if (!session || !session.id)
      throw new Error(`Cannot read chat session id: ${JSON.stringify(json).slice(0, 300)}`);
    return session.id;
  }

  async createPowHeader(targetPath) {
    const json = await this._request(POW_PATH, { method: 'POST', body: { target_path: targetPath } });
    const challenge = json && json.data && json.data.biz_data && json.data.biz_data.challenge;
    if (!challenge) throw new Error(`Cannot read PoW challenge: ${JSON.stringify(json).slice(0, 300)}`);
    const answer = await solvePow(challenge, this.wasmPath, this.cachePath);
    const payload = {
      algorithm: challenge.algorithm,
      challenge: challenge.challenge,
      salt: challenge.salt,
      answer,
      signature: challenge.signature,
      target_path: targetPath,
    };
    return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64');
  }

  /* вызов модели. onText(text) — по частям (SSE). Возвращает полный текст. */
  async complete({ prompt, modelType = 'deepseek-reasoner', onText = null, thinkingEnabled = false, searchEnabled = false }) {
    const sessionId = await this.createSession();
    const pow = await this.createPowHeader(COMPLETION_PATH);
    const body = {
      chat_session_id: sessionId,
      parent_message_id: null,
      model_type: modelType,
      preempt: false,
      prompt,
      ref_file_ids: [],
      thinking_enabled: thinkingEnabled,
      search_enabled: searchEnabled,
    };
    const res = await this.transport(`${BASE_URL}${COMPLETION_PATH}`, {
      method: 'POST',
      headers: { ...this._headers(), Accept: 'text/event-stream', 'X-DS-PoW-Response': pow },
      body: JSON.stringify(body),
    });
    const contentType = String((res.headers && res.headers.get && res.headers.get('content-type')) || '');
    if (!res.ok || !contentType.includes('text/event-stream')) {
      const text = await res.text();
      if (res.status === 403 && /CloudFront|request could not be satisfied|AccessDenied/i.test(text)) {
        const err = new Error('Запрос к DeepSeek отклонён защитой (CloudFront/WAF). Проверьте авторизацию или перезалогиньтесь.');
        err.isCloudFrontBlock = true;
        throw err;
      }
      if (res.status === 401 || res.status === 403) {
        const err = new Error('Auth required during completion');
        err.isAuthError = true;
        throw err;
      }
      throw new Error(`Completion failed: HTTP ${res.status}: ${text.slice(0, 1000)}`);
    }
    let full = '';
    let buffer = '';
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const parts = buffer.split('\n');
      buffer = parts.pop();
      for (const part of parts) {
        const t = part.trim();
        if (!t || !t.startsWith('data:')) continue;
        const data = t.slice(5).trim();
        if (data === '[DONE]') continue;
        try {
          const chunk = JSON.parse(data);
          const delta = chunk.choices && chunk.choices[0] && chunk.choices[0].delta && chunk.choices[0].delta.content;
          if (delta) {
            full += delta;
            if (onText) onText(delta);
          }
        } catch (e) { /* игнорируем битые чанки */ }
      }
    }
    return full;
  }
}

module.exports = {
  BASE_URL,
  COMPLETION_PATH,
  APP_VERSION,
  WASM_CDN,
  DeepSeekClient,
  completeOfficial,
  DeepSeekHash,
  messagesToPrompt,
  normalizeToken,
  cookieHeaderFromArray,
  extractJson,
  parseSse,
  solvePow,
  loadWasmSolver,
  baseHeaders,
};
