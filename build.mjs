// Construiește dist/casa-3d-card.js: un singur fișier cu cardul, scena 3D și Three.js.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`./src/${f}`, import.meta.url), 'utf8');
const inline = (f) => `<script>${read(f)}</script>`;

let scene = read('scene.html');
for (const f of ['three.min.js', 'OrbitControls.js']) {
  const tag = `<script src="${f}"></script>`;
  if (!scene.includes(tag)) throw new Error(`lipsește ${tag} din src/scene.html`);
  scene = scene.replace(tag, () => inline(f));
}

const MARK = "/*__SCENE__*/''";
let card = read('casa-3d-card.js');
if (!card.includes(MARK)) throw new Error('lipsește marcajul scenei din src/casa-3d-card.js');
card = card.replace(MARK, () => JSON.stringify(scene));

mkdirSync(new URL('./dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('./dist/casa-3d-card.js', import.meta.url), card);
console.log(`dist/casa-3d-card.js: ${(card.length / 1024).toFixed(0)} KB`);
