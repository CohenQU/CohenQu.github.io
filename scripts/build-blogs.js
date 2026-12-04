// Generate static blog markup using the same renderer as the website.
// Run this after editing documents/meta/blog_<year>.json.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'content/blog.html');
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
  /<div id="(\d{4})">[\s\S]*?<\/div>(?=\r?\n\s*(?:<div id="\d{4}">|<!-- END GENERATED BLOGS -->))/g,
  (_, year) => {
    const posts = JSON.parse(fs.readFileSync(path.join(root, `documents/meta/blog_${year}.json`), 'utf8'));
    renderer.embedBlogInHTML(posts, year);
    count += Object.keys(posts).length;
    return `<div id="${year}">${newline}${sections[year].innerHTML}${newline}              </div>`;
  }
);
if (!count) throw new Error('No blog sections found in blog.html');
fs.writeFileSync(pagePath, updated);
console.log(`Rendered ${count} blog posts in content/blog.html`);
