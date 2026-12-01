import test from 'node:test';
import assert from 'node:assert/strict';
import { pages } from '../src/render.mjs';
import { navigation } from '../src/navigation.mjs';
import { courses, pricing } from '../src/data.mjs';
import { materials } from '../src/materials.mjs';
import { escapeHTML } from '../src/components.mjs';

test('as áreas principais levam a páginas próprias e todas as rotas são únicas', () => {
  const paths = new Set(pages.map(page => page.path));
  assert.equal(paths.size, pages.length);
  for (const link of navigation) {
    assert.ok(link.path.startsWith('/') && !link.path.includes('#'), link.path);
    assert.ok(paths.has(link.path), link.path);
  }
  for (const route of ['/turmas/', '/sobre/', '/quem-somos/', '/equipe/', '/materiais/', '/metodologia/', '/calendario/']) assert.ok(paths.has(route));
});

test('a reorganização das turmas preserva todos os recursos aprovados', () => {
  for (const course of courses) {
    const html = pages.find(page => page.key === `course-${course.id}`).render();
    for (const resource of course.features.flatMap(group => group.items)) assert.ok(html.includes(escapeHTML(resource)), `${course.name}: ${resource}`);
    assert.ok(html.includes('data-tab-history'));
    for (const id of ['visao-geral', 'conteudos', 'simulados', 'acompanhamento', 'calendario']) assert.ok(html.includes(`id="${id}"`));
  }
});

test('a inicial leva a turmas, pacotes e condições e mostra a tabela 2027', () => {
  const home = pages.find(page => page.key === 'home').render();
  for (const anchor of ['turmas', 'pacotes', 'condicoes']) {
    assert.ok(home.includes(`href="#${anchor}"`), anchor);
    assert.ok(home.includes(`id="${anchor}"`), anchor);
  }
  for (const course of courses) {
    assert.ok(home.includes(`href="/turmas/${course.id}/"`), course.id);
    for (const [cash, part] of Object.values(pricing[course.id])) assert.ok(home.includes(`R$ ${cash}`) && home.includes(`6x R$ ${part}`), `${course.id} ${cash}`);
  }
  assert.ok(!home.includes('R$ 15'));
});

test('os modelos para baixar têm nomes únicos e tabelas consistentes', () => {
  assert.equal(new Set(materials.map(material => material.download.filename)).size, materials.length);
  for (const material of materials) {
    assert.ok(material.sections.length >= 3);
    assert.ok(material.download.content.length > 100);
    if (!material.download.filename.endsWith('.csv')) continue;
    const rows = material.download.content.trim().split('\n');
    const width = rows[0].split(';').length;
    for (const row of rows) assert.equal(row.split(';').length, width, material.download.filename);
  }
});
