import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSearch, searchPages } from '../src/search.mjs';

const entries = [
  { label: 'Nossa equipe', path: '/equipe/', description: 'Professores, direção e coordenações.', keywords: 'Alysson Luiz Hamilton Vinícius' },
  { label: 'Rotina de Redação', path: '/materiais/rotina-de-redacao/', description: 'Escrita, revisão e correção do texto.', keywords: 'modelo professor' },
  { label: 'Redação e Matemática', path: '/turmas/redacao-matematica/', description: 'Cursos específicos de preparação.', keywords: 'professor aulas ao vivo' },
];

test('a busca entende acentos e letras maiúsculas', () => {
  assert.equal(normalizeSearch('  REDAÇÃO e coordenações  '), 'redacao e coordenacoes');
  assert.equal(searchPages(entries, 'coordenações')[0].path, '/equipe/');
  assert.equal(searchPages(entries, 'HAMILTON VINICIUS')[0].path, '/equipe/');
});

test('o título tem prioridade e todos os termos precisam corresponder', () => {
  assert.equal(searchPages(entries, 'redacao')[0].path, '/turmas/redacao-matematica/');
  assert.equal(searchPages(entries, 'redação revisão')[0].path, '/materiais/rotina-de-redacao/');
  assert.deepEqual(searchPages(entries, 'redação Hamilton'), []);
});

test('a busca limita resultados e responde a consultas vazias sem erro', () => {
  assert.equal(searchPages(entries, 'redacao', 1).length, 1);
  assert.deepEqual(searchPages(entries, ''), []);
  assert.deepEqual(searchPages(null, 'redacao'), []);
  assert.deepEqual(searchPages(entries, '<script>'), []);
});

test('itens com apenas título continuam pesquisáveis', () => {
  const items = [{ title: 'Redação semanal', description: 'Escrita' }, { title: 'Redação em prática', description: 'Escrita' }];
  assert.equal(searchPages(items, 'redação').length, 2);
});
