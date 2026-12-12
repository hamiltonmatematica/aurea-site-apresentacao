import test from 'node:test';
import assert from 'node:assert/strict';
import { getProfile, questions, campaignActive, contactUrl } from '../src/data.mjs';

const base = { goal: 'enem', stage: 'starting', hours: '2', challenge: 'planning', format: 'digital', focus: 'all' };

test('cada objetivo indica uma preparação compatível', () => {
  for (const [goal, expected] of [['enem', 'enem-med'], ['unimontes', 'unimontes-pro'], ['mix', 'mix-enem-unimontes'], ['ufvjm', 'ufvjm-pro'], ['specific', 'redacao']]) {
    assert.equal(getProfile({ ...base, goal }).course.id, expected);
  }
  assert.equal(getProfile({ ...base, goal: 'specific', focus: 'math' }).course.id, 'matematica');
});

test('todas as combinações mantêm um bloco diário possível, sem nota ou previsão de aprovação', () => {
  let checked = 0;
  function visit(index, answers) {
    if (index === questions.length) {
      const p = getProfile(answers);
      const maximum = { '1': 60, '2': 120, '4': 240, '6': 300 }[answers.hours];
      assert.ok(p.minutes <= maximum);
      assert.equal(p.blocks.reduce((sum, [, minutes]) => sum + minutes, 0), p.minutes);
      assert.ok(p.blocks.every(([, minutes]) => Number.isInteger(minutes) && minutes > 0));
      assert.ok(p.steps.every(step => typeof step === 'string' && step.length > 25));
      assert.ok(!Object.hasOwn(p, 'score') && !Object.hasOwn(p, 'approvalChance'));
      assert.match(p.note, /sem avaliação de conhecimento/);
      checked += 1;
      return;
    }
    const q = questions[index];
    for (const [value] of q.options) visit(index + 1, { ...answers, [q.id]: value });
  }
  visit(0, {});
  assert.equal(checked, 2880); // 5 objetivos (com UFVJM) × 3 × 4 × 4 × 3 × 4
});

test('dados incompletos ou manipulados não geram relatório', () => {
  assert.throws(() => getProfile({}), TypeError);
  assert.throws(() => getProfile({ ...base, hours: '<script>' }), TypeError);
  assert.throws(() => getProfile({ ...base, goal: '__proto__' }), TypeError);
});

test('a campanha expira no prazo de Brasília', () => {
  assert.equal(campaignActive(new Date('2026-12-31T23:59:59-03:00')), true);
  assert.equal(campaignActive(new Date('2027-01-01T00:00:00-03:00')), false);
});

test('o contato usa o número informado e codifica a mensagem sem alterar o destino', () => {
  const url = new URL(contactUrl('Enem & Unimontes? Quero <mais> informações.'));
  assert.equal(url.hostname, 'wa.me');
  assert.equal(url.pathname, '/553832133244');
  assert.equal(url.searchParams.get('text'), 'Enem & Unimontes? Quero <mais> informações.');
});
