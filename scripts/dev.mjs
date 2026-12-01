import { watch } from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from './server.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
let busy = false;
let pending = false;
function rebuild() {
  if (busy) { pending = true; return Promise.resolve(); }
  busy = true;
  return new Promise((resolve, reject) => {
    // Um processo limpo garante que data.mjs e os templates sejam recarregados.
    const child = spawn(process.execPath, ['scripts/build.mjs'], { cwd: root, stdio: 'inherit' });
    child.once('error', reject);
    child.once('close', code => {
      busy = false;
      if (pending) { pending = false; rebuild().catch(console.error); }
      if (code === 0) resolve(); else reject(new Error(`Build encerrado com código ${code}`));
    });
  });
}
await rebuild();
await serve();
let timer;
for (const directory of ['src', 'assets']) {
  watch(path.join(root, directory), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => rebuild().catch(error => console.error(error.message)), 150);
  });
}
console.log('Alterações em src/ e assets/ recompilam o site. Atualize a página para ver.');
