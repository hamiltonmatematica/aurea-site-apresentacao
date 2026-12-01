import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, mkdir, symlink, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { resolvePublicFile, securityHeaders } from './server.mjs';

test('o servidor publica apenas páginas e assets permitidos, com erros reais', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'aurea-server-'));
  const publicRoot = path.join(directory, 'public');
  try {
    await mkdir(path.join(publicRoot, 'turmas'), { recursive: true });
    await writeFile(path.join(publicRoot, 'index.html'), 'Áurea');
    await writeFile(path.join(publicRoot, 'turmas', 'index.html'), 'Turmas');
    await writeFile(path.join(publicRoot, '.env'), 'test fixture');
    await writeFile(path.join(publicRoot, 'briefing.docx'), 'test fixture');
    await writeFile(path.join(directory, 'private.txt'), 'test fixture');
    await symlink(path.join(directory, 'private.txt'), path.join(publicRoot, 'escape.txt'));
    assert.equal((await resolvePublicFile('/', publicRoot)).status, 200);
    assert.equal((await resolvePublicFile('/?turma=enem-med', publicRoot)).status, 200);
    assert.equal((await resolvePublicFile('/turmas/', publicRoot)).status, 200);
    assert.deepEqual(await resolvePublicFile('/turmas?pacote=smart', publicRoot), { status: 308, location: '/turmas/?pacote=smart' });
    for (const target of ['/.env', '/%2eenv', '/../private.txt', '/%2e%2e/private.txt', '/escape.txt', '/briefing.docx', '/inexistente/', '/_headers']) {
      assert.equal((await resolvePublicFile(target, publicRoot)).status, 404, target);
    }
    for (const target of ['/%zz', '/%00', '/a%5cb']) assert.equal((await resolvePublicFile(target, publicRoot)).status, 400, target);
    assert.match(securityHeaders['Content-Security-Policy'], /script-src 'self'/);
    assert.ok(!securityHeaders['Content-Security-Policy'].includes('unsafe-inline'));
  } finally { await rm(directory, { recursive: true, force: true }); }
});
