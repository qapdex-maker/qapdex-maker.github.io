#!/usr/bin/env node
// Schreibt sitemap.xml aus der festen Liste öffentlicher HTML-Seiten.
// lastmod kommt vom letzten Git-Commit der jeweiligen Datei.
// Aufruf: node scripts/build-sitemap.js
// Prüfung: node scripts/build-sitemap.js --check

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const ORIGIN = 'https://qapdex.com';
const OUT = path.join(ROOT, 'sitemap.xml');

// Nur echte öffentliche Seiten. Redirects mit noindex, Session-Notizen,
// Vendor-Dokumentation unter jsmol/j2s und Asset-HTML bleiben draußen.
const PAGES = [
  { file: 'index.html', loc: ORIGIN + '/' },
  { file: 'v2/index.html', loc: ORIGIN + '/v2/' },
  { file: 'v2/notes.html', loc: ORIGIN + '/v2/notes.html' },
  { file: 'v2/wetterkarte.html', loc: ORIGIN + '/v2/wetterkarte.html' },
  { file: 'nova/index.html', loc: ORIGIN + '/nova/' },
  { file: 'nova/docs/index.html', loc: ORIGIN + '/nova/docs/' },
  { file: 'exil/index.html', loc: ORIGIN + '/exil/' },
  { file: 'macrohard/index.html', loc: ORIGIN + '/macrohard/' },
  { file: 'idun/index.html', loc: ORIGIN + '/idun/' },
  { file: 'expo/index.html', loc: ORIGIN + '/expo/' },
  { file: 'msgraph/react/index.html', loc: ORIGIN + '/msgraph/react/' },
  { file: 'jsmol/index.html', loc: ORIGIN + '/jsmol/' },
  { file: 'jsmol/grid.html', loc: ORIGIN + '/jsmol/grid.html' },
  { file: 'jsmol/sandbox.html', loc: ORIGIN + '/jsmol/sandbox.html' },
  { file: 'jsmol/reaction.html', loc: ORIGIN + '/jsmol/reaction.html' },
  { file: 'catpop/index.html', loc: ORIGIN + '/catpop/' },
  { file: 'catpop/linktr/index.html', loc: ORIGIN + '/catpop/linktr/' },
  { file: 'rng/index.html', loc: ORIGIN + '/rng/' },
  { file: 'pepemem/index.html', loc: ORIGIN + '/pepemem/' },
  { file: 'pepememe/index.html', loc: ORIGIN + '/pepememe/' },
];

function lastmod(file) {
  const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], {
    cwd: ROOT,
    encoding: 'utf8',
  }).trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error('kein lastmod für ' + file + ': ' + date);
  }
  return date;
}

function render() {
  const urls = PAGES.map((page) => {
    const abs = path.join(ROOT, page.file);
    if (!fs.existsSync(abs)) throw new Error('fehlt: ' + page.file);
    return (
      '  <url>\n' +
      '    <loc>' + page.loc + '</loc>\n' +
      '    <lastmod>' + lastmod(page.file) + '</lastmod>\n' +
      '  </url>'
    );
  });
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join('\n') +
    '\n</urlset>\n'
  );
}

const xml = render();
if (process.argv.includes('--check')) {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (current !== xml) {
    console.error('sitemap.xml ist nicht aktuell. node scripts/build-sitemap.js ausführen.');
    process.exit(1);
  }
  console.log('sitemap.xml ist aktuell (' + PAGES.length + ' URLs)');
} else {
  fs.writeFileSync(OUT, xml);
  console.log('sitemap.xml geschrieben (' + PAGES.length + ' URLs)');
}
