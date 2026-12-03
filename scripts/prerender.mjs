// Erzeugt nach dem Bauen für jede Seite eine fertige HTML-Datei mit Inhalt, Titel und Beschreibung (für Google).
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://software.beatehauk.de';
const { render } = await import(path.resolve('dist-server/entry-server.js'));
const template = fs.readFileSync('dist/index.html', 'utf8');

const pages = [
  { url: '/', file: 'index.html', title: 'HEXE – Eine Software. Unendlich individuell.',
    description: 'Kundenverwaltung, automatische Rechnungen und Angebote in einer Software – individuell abgestimmt auf dein Unternehmen.' },
  { url: '/preis', file: 'preis/index.html', title: 'Preis-Modelle – HEXE Software',
    description: 'Vier Wege, HEXE zu nutzen: Rollen-Lösung, vorkonfigurierte Kauf-Version, freie Web-Version oder Sonderlösung. Keine versteckten Kosten.' },
  { url: '/kontakt', file: 'kontakt/index.html', title: 'Kontakt – HEXE Software',
    description: 'Lust auf einen einfacheren Arbeitsalltag? Schreib uns – wir besprechen persönlich, wie HEXE zu deinem Unternehmen passt.' },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
for (const p of pages) {
  const url = SITE + (p.url === '/' ? '/' : p.url);
  const html = template
    .replace('<div id="root"></div>', `<div id="root">${render(p.url)}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(p.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(p.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(p.description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  const out = path.join('dist', p.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`vorab erzeugt: ${p.url}`);
}
fs.rmSync('dist-server', { recursive: true, force: true });
