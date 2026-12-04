// Generate static publication markup using the same renderer as the website.
// Run this after editing documents/meta/<year>.json.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'content/publication.html');
const original = fs.readFileSync(pagePath, 'utf8');
const newline = original.includes('\r\n') ? '\r\n' : '\n';
const sections = {};
const renderer = vm.createContext({
  document: {
    getElementById: (id) => (sections[id] ||= { innerHTML: '' }),
  },
  console: { log() {} },
});
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/helper.js'), 'utf8'), renderer);

let count = 0;
const updated = original.replace(
  /<div id="(\d{4})">[\s\S]*?<\/div>(?=\r?\n\s*(?:<div id="\d{4}">|<!-- END GENERATED PUBLICATIONS -->))/g,
  (_, year) => {
    const papers = JSON.parse(fs.readFileSync(path.join(root, `documents/meta/${year}.json`), 'utf8'));
    renderer.embedJSONInHTML(papers, year);
    count += Object.keys(papers).length;
    return `<div id="${year}">${newline}${sections[year].innerHTML}${newline}              </div>`;
  }
);
if (!count) throw new Error('No publication sections found in publication.html');
fs.writeFileSync(pagePath, updated);
console.log(`Rendered ${count} publications in content/publication.html`);
