import { readFile, stat, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../src/render.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const errors = [];
const documents = new Map();
let linkCount = 0;
const routeFile = pathname => pathname.endsWith('/') ? path.join(dist, pathname, 'index.html') : path.join(dist, pathname);
for (const page of pages) {
  const file = routeFile(page.path);
  const html = await readFile(file, 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (ids.length !== new Set(ids).size) errors.push(`IDs duplicados em ${page.path}`);
  if (!html.includes('lang="pt-BR"') || !html.includes('name="description"') || !html.includes('<h1>')) errors.push(`Metadados incompletos em ${page.path}`);
  if ((html.match(/<h1(?:>|\s)/g) || []).length !== 1) errors.push(`Hierarquia de H1 inválida em ${page.path}`);
  for (const image of html.matchAll(/<img\s[^>]*>/g)) if (!image[0].includes('alt=')) errors.push(`Imagem sem alternativa em ${page.path}`);
  if (/javascript:|href="#"|lorem ipsum|COLOQUE AQUI|AQUI INSERIR|<script(?! type="module" src=)/i.test(html)) errors.push(`Conteúdo temporário ou script inline em ${page.path}`);
  documents.set(file, { html, ids: new Set(ids) });
}
for (const [file, { html }] of documents) {
  const ownRoute = pages.find(p => routeFile(p.path) === file).path;
  for (const [, raw] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = raw.replaceAll('&amp;', '&');
    if (/^(https?:|mailto:|tel:|data:)/.test(value)) continue;
    const url = new URL(value, `https://check.local${ownRoute}`);
    const target = routeFile(url.pathname);
    try {
      if (!(await stat(target)).isFile()) throw new Error('não é um arquivo');
      if (url.hash && documents.has(target) && !documents.get(target).ids.has(decodeURIComponent(url.hash.slice(1)))) errors.push(`Âncora ausente: ${ownRoute} → ${value}`);
    } catch { errors.push(`Destino ausente: ${ownRoute} → ${value}`); }
    linkCount += 1;
  }
}
const css = await readFile(path.join(dist, 'styles.css'), 'utf8');
for (const [, font] of css.matchAll(/url\(['"]?([^)'" ]+)/g)) {
  try { await stat(path.join(dist, font)); } catch { errors.push(`Asset CSS ausente: ${font}`); }
}
async function auditFiles(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) errors.push(`Arquivo oculto no pacote público: ${entry.name}`);
    if (/\.(?:docx|pdf|ai|eps|env)$/i.test(entry.name)) errors.push(`Arquivo fonte no pacote público: ${entry.name}`);
    if (entry.isDirectory()) await auditFiles(path.join(directory, entry.name));
  }
}
await auditFiles(dist);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Verificação concluída: ${pages.length} páginas, ${linkCount} links e assets internos, âncoras, metadados e pacote público válidos.`);
