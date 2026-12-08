// Kopiert die Web-Version (index.html, Manifest, Icons) aus dem Hauptordner nach desktop/web/,
// damit die App genau dasselbe Spiel enthaelt. Laeuft automatisch vor "npm start" und den Builds.
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(__dirname, '..', 'web');
const FILES = ['index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const f of FILES) fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f));
fs.copyFileSync(path.join(ROOT, 'icon-512.png'), path.join(__dirname, '..', 'build', 'icon.png'));
console.log('Web-Version nach desktop/web kopiert:', FILES.join(', '));
