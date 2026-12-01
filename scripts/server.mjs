import http from 'node:http';
import { readFile, stat, realpath } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const defaultRoot = fileURLToPath(new URL('../dist/', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.csv': 'text/csv; charset=utf-8', '.ics': 'text/calendar; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.ico': 'image/x-icon' };
export const securityHeaders = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' https://connect.facebook.net; style-src 'self'; img-src 'self' data: https://www.facebook.com; font-src 'self'; connect-src 'self' https://www.facebook.com https://connect.facebook.net; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

export async function resolvePublicFile(requestTarget, publicRoot = defaultRoot) {
  let pathname;
  try { pathname = decodeURIComponent(requestTarget.split('?')[0]); } catch { return { status: 400 }; }
  if (!pathname.startsWith('/') || pathname.includes('\0') || pathname.includes('\\')) return { status: 400 };
  // Bloqueia segmentos ocultos, traversal e acesso a arquivos de configuração.
  const segments = pathname.split('/');
  if (segments.some(segment => segment.startsWith('.') || segment.startsWith('_'))) return { status: 404 };
  const root = await realpath(publicRoot);
  let file = path.resolve(root, `.${pathname}`);
  if (!file.startsWith(`${root}${path.sep}`) && file !== root) return { status: 404 };
  try {
    const info = await stat(file);
    if (info.isDirectory()) {
      if (!pathname.endsWith('/')) return { status: 308, location: `${pathname}/${requestTarget.includes('?') ? `?${requestTarget.split('?').slice(1).join('?')}` : ''}` };
      file = path.join(file, 'index.html');
    }
    const actual = await realpath(file);
    if (!actual.startsWith(`${root}${path.sep}`)) return { status: 404 };
    const type = types[path.extname(actual).toLowerCase()];
    if (!type || !(await stat(actual)).isFile()) return { status: 404 };
    return { status: 200, file: actual, type };
  } catch { return { status: 404 }; }
}

export function createServer(publicRoot = defaultRoot) {
  return http.createServer(async (request, response) => {
    for (const [key, value] of Object.entries(securityHeaders)) response.setHeader(key, value);
    response.setHeader('Cache-Control', 'no-cache');
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Método não permitido.');
      return;
    }
    try {
      const result = await resolvePublicFile(request.url, publicRoot);
      if (result.location) { response.writeHead(result.status, { Location: result.location }); response.end(); return; }
      if (result.status === 200) {
        const content = await readFile(result.file);
        response.writeHead(200, { 'Content-Type': result.type, 'Content-Length': content.length });
        response.end(request.method === 'HEAD' ? undefined : content);
        return;
      }
      if (result.status === 404) {
        try {
          const content = await readFile(path.join(publicRoot, '404.html'));
          response.writeHead(404, { 'Content-Type': types['.html'], 'Content-Length': content.length });
          response.end(request.method === 'HEAD' ? undefined : content);
          return;
        } catch { /* O servidor também funciona com uma pasta mínima nos testes. */ }
      }
      response.writeHead(result.status, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end(request.method === 'HEAD' ? undefined : result.status === 400 ? 'Requisição inválida.' : 'Página não encontrada.');
    } catch {
      response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Não foi possível carregar a página.');
    }
  });
}

export async function serve(options = {}) {
  const port = Number(options.port ?? process.env.AUREA_PORT ?? process.env.PORT ?? 4173);
  const server = createServer(options.root ?? defaultRoot);
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(port, '127.0.0.1', resolve); });
  console.log(`Local: http://localhost:${server.address().port}/`);
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => server.close(() => process.exit(0)));
  return server;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await serve();
