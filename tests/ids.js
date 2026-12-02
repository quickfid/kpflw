const fs = require('fs');
const { JSDOM } = require('jsdom');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '../src/renderer/index.html'), 'utf8');
const dom = new JSDOM(html);
const doc = dom.window.document;
const ids = Array.from(doc.querySelectorAll('[id]')).map(e => e.id);
const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
console.log('elements with id:', ids.length, 'duplicates:', JSON.stringify(dup));

// скрипты теперь во внешних файлах — складываем все для проверки ссылок на $('#id')
const script = [
  fs.readFileSync(path.join(__dirname, '../src/renderer/core.js'), 'utf8'),
  fs.readFileSync(path.join(__dirname, '../src/renderer/doc-css.js'), 'utf8'),
  fs.readFileSync(path.join(__dirname, '../src/renderer/app.js'), 'utf8'),
].join('\n');

const wanted = new Set();
for (const m of script.matchAll(/\$\('#([a-zA-Z0-9_-]+)'(?:\s*\+[^)]*)?\)/g)) wanted.add(m[1]);
for (const m of script.matchAll(/\$\('#([a-zA-Z0-9_-]+)'\s*\+/g)) wanted.add(m[1]);
const missing = [...wanted].filter(id => !ids.includes(id));
console.log('ids referenced by script:', wanted.size, 'missing in markup:', JSON.stringify(missing));

const labels = Array.from(doc.querySelectorAll('label[for]')).map(l => l.getAttribute('for'));
const badLabels = labels.filter(f => !ids.includes(f));
console.log('labels:', labels.length, 'broken:', JSON.stringify(badLabels));

const opens = (html.match(/<(div|section|table|form|details|main|header)\b/g) || []).length;
const closes = (html.match(/<\/(div|section|table|form|details|main|header)>/g) || []).length;
console.log('block tags open/close:', opens, closes);
