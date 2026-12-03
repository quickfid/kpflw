/* Тесты чистых функций клиента DeepSeek web-API (без сети). */
const assert = require('assert');
const {
  BASE_URL, COMPLETION_PATH, APP_VERSION, WASM_CDN,
  messagesToPrompt, normalizeToken, cookieHeaderFromArray, extractJson, parseSse, baseHeaders,
} = require('../src/deepseek.js');

let pass = 0;
function ok(name, cond) {
  assert.ok(cond, name);
  pass++;
  console.log('ok ' + name);
}

/* константы */
ok('BASE_URL — chat.deepseek.com', BASE_URL === 'https://chat.deepseek.com');
ok('COMPLETION_PATH', COMPLETION_PATH === '/api/v0/chat/completion');
ok('APP_VERSION задан', typeof APP_VERSION === 'string' && APP_VERSION.length > 0);
ok('WASM_CDN', String(WASM_CDN).includes('sha3_wasm_bg'));

/* messagesToPrompt */
const prompt = messagesToPrompt([
  { role: 'system', content: 'Ты помощник' },
  { role: 'user', content: 'Счёт № 8628' },
  { role: 'assistant', content: 'Хорошо' },
]);
ok('messagesToPrompt объединяет блоки Role:', prompt.includes('User: Ты помощник'));
ok('messagesToPrompt включает User:', prompt.includes('User: Счёт № 8628'));
ok('messagesToPrompt включает Assistant:', prompt.includes('Assistant: Хорошо'));
ok('messagesToPrompt завершается Assistant:', prompt.trimEnd().endsWith('Assistant:'));
ok('messagesToPrompt для пустого — только Assistant:', messagesToPrompt([]).trim() === 'Assistant:');
ok('messagesToPrompt не ломается на строку', messagesToPrompt('abc').trim() === 'Assistant:');

/* normalizeToken */
ok('normalizeToken обрабатывает undefined', normalizeToken(undefined) === '');
ok('normalizeToken обрабатывает null', normalizeToken(null) === '');
ok('normalizeToken обрабатывает строку', normalizeToken('abc') === 'abc');
ok('normalizeToken обрабатывает число', normalizeToken(123) === '123');

/* cookieHeaderFromArray */
ok('cookieHeaderFromArray: массив cookie', cookieHeaderFromArray([
  { name: 'ds_session_id', value: 'sid' },
  { name: 'ab_test_cookie', value: 'x' },
]) === 'ds_session_id=sid; ab_test_cookie=x');
ok('cookieHeaderFromArray: пустое — бросает', typeof (() => { try { cookieHeaderFromArray(null); } catch (e) { return e.message; } })() === 'string');
ok('cookieHeaderFromArray: нет ds_session_id — бросает', (() => { try { cookieHeaderFromArray([{ name: 'a', value: '1' }]); } catch (e) { return e.message; } })().includes('ds_session_id'));

/* extractJson */
ok('extractJson — чистый объект', JSON.stringify(extractJson('{"a":1}')) === '{"a":1}');
ok('extractJson — с обёрткой', JSON.stringify(extractJson('Вот ответ:\n```json\n{"a":1}\n```')) === '{"a":1}');
ok('extractJson — в тексте', JSON.stringify(extractJson('some text {"b":2} tail')) === '{"b":2}');
ok('extractJson — массив', JSON.stringify(extractJson('[1,2,3]')) === '[1,2,3]');
ok('extractJson — null на бесполезный', extractJson('нет json') === null);
ok('extractJson — null на пустое', extractJson('') === null);

/* parseSse */
const sse = 'data: {"choices":[{"delta":{"content":"привет"}}]}\n\ndata: [DONE]\n\n';
const sseParsed = parseSse(sse);
ok('parseSse выделает delta.content', sseParsed.length === 1 && sseParsed[0].choices[0].delta.content === 'привет');
ok('parseSse пропускает [DONE]', sseParsed.length === 1);
const multi = parseSse('data: {"choices":[{"delta":{"content":"а"}}]}\n\ndata: {"choices":[{"delta":{"content":"б"}}]}\n\n');
ok('parseSse объединяет несколько chunks', multi.length === 2 && multi[1].choices[0].delta.content === 'б');
ok('parseSse на пустом — пустой массив', parseSse('').length === 0);

/* baseHeaders */
const h = baseHeaders('cookie-val', 'token-val');
ok('baseHeaders — Cookie', h.Cookie === 'cookie-val');
ok('baseHeaders — Authorization', h.Authorization === 'Bearer token-val');
ok('baseHeaders — Content-Type', h['Content-Type'] === 'application/json');
ok('baseHeaders — Origin', h.Origin === BASE_URL);

console.log('\n' + pass + ' тестов');
if (pass < 25) { console.error('FAIL'); process.exit(1); }
