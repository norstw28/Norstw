import fs from 'node:fs';

const target = process.argv[2] || 'www/index.html';
let html = fs.readFileSync(target, 'utf8');
const log = [];

if (html.includes('content="#1b5e20"')) {
  html = html.replace(
    /<meta\s+name="theme-color"\s+content="#1b5e20"\s*\/?>/i,
    '<meta name="theme-color" content="#0e2219">'
  );
  log.push('theme-color -> #0e2219');
}

if (!html.includes('href="icon.svg"')) {
  html = html.replace(
    /(<link\s+rel="manifest"[^>]*>)/i,
    '<link rel="icon" href="icon.svg" type="image/svg+xml">$1'
  );
  log.push('added icon.svg link');
}

html = html.replace(/<title>[^<]*<\/title>/i, '<title>LOTTO MOBILE — บันทึกโพย</title>');
log.push('updated <title>');

if (!html.includes('href="theme.css"')) {
  if (!/<\/style>/i.test(html)) {
    throw new Error('Could not find </style> tag to inject theme.css');
  }
  html = html.replace(/<\/style>/i, '</style><link rel="stylesheet" href="theme.css">');
  log.push('injected theme.css');
}

const markRe = /(<(?:div|span)\s+class="brand-mark"[^>]*>)([\s\S]*?)(<\/(?:div|span)>)/i;
if (markRe.test(html)) {
  html = html.replace(markRe, '$1LM$3');
  log.push('updated .brand-mark -> LM');
}

const brandTextRe = /(<div\s+class="brand-text"[^>]*>\s*<h1[^>]*>)([\s\S]*?)(<\/h1>\s*<p[^>]*>)([\s\S]*?)(<\/p>)/i;
if (brandTextRe.test(html)) {
  html = html.replace(brandTextRe, "$1LOTTO MOBILE$3บันทึกโพย • Rangsiman's$5");
  log.push("updated .brand-text -> LOTTO MOBILE / บันทึกโพย • Rangsiman's");
}

fs.writeFileSync(target, html, 'utf8');
console.log(`Applied brand theme to ${target}:`, log.join(', '));
