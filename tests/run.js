/* Прогон всех тестовых suite: ядро, интерфейс, парсер и правила, функции, разметка. */
const { execFileSync } = require('child_process');
const path = require('path');

const suites = [
  ['core.test.js', 'ядро расчёта'],
  ['ui.test.js', 'интерфейс'],
  ['parser.test.js', 'парсер счёта и правила'],
  ['features.test.js', 'дополнительные функции'],
  ['deepseek.test.js', 'клиент DeepSeek'],
  ['xlsx.test.js', 'парсер xlsx'],
  ['xls.test.js', 'парсер xls'],
  ['export.test.js', 'экспорт в Excel'],
  ['ids.js', 'разметка и id'],
];

let failed = 0;
for (const [file, label] of suites) {
  const p = path.join(__dirname, file);
  try {
    const out = execFileSync(process.execPath, [p], { encoding: 'utf8' });
    const pass = (out.match(/^ok/gm) || []).length;
    console.log('PASS  ' + label + ' (' + file + '): ' + pass + ' тестов');
  } catch (e) {
    failed++;
    console.log('FAIL  ' + label + ' (' + file + ')');
    const out = (e.stdout || '') + (e.stderr || '');
    console.log(out.split('\n').slice(-25).join('\n'));
  }
}

console.log(failed ? '\nЕСТЬ ОШИБКИ: ' + failed + ' suite провалено' : '\nВСЕ TEST-SUITE ПРОХОДЯТ');
process.exit(failed ? 1 : 0);
