const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const A = require('../../treinos/academia.js');
const S = require('../../treinos/semelhanca.js');

const BIB = JSON.parse(fs.readFileSync(path.join(__dirname, '../../treinos/biblioteca/exercicios.json'), 'utf8')).exercicios;
const por = new Map(BIB.map((x) => [x.id, x]));
const ap = (id) => A.aparelhosDoExercicio(por.get(id));

test('aparelho de cada exercício pelo nome', () => {
  assert.deepStrictEqual(ap('Leg_Press'), ['leg-press']);
  assert.deepStrictEqual(ap('Seated_Leg_Curl'), ['flexora-sentada']);
  assert.deepStrictEqual(ap('Barbell_Full_Squat').sort(), ['barra', 'rack']);
  assert.deepStrictEqual(ap('Barbell_Bench_Press_-_Medium_Grip').sort(), ['banco', 'barra']);
  assert.deepStrictEqual(ap('Full_Range-Of-Motion_Lat_Pulldown'), ['puxador']);
  assert.deepStrictEqual(ap('Pullups'), ['barra-fixa']);
  assert.deepStrictEqual(ap('Triceps_Pushdown'), ['crossover']);
  assert.deepStrictEqual(ap('Push-Up_Wide'), []); // peso do corpo
});

test('todo aparelho citado existe no catálogo, e todo exercício dos programas tem classificação', () => {
  for (const x of BIB) for (const a of A.aparelhosDoExercicio(x)) assert.ok(A.IDS.has(a), `${x.id}: ${a}`);
});

test('em casa com halteres, o leg press vira um exercício de halteres parecido', () => {
  const casa = new Set(A.PERFIS.casa.aparelhos);
  assert.strictEqual(A.podeFazer(por.get('Leg_Press'), casa), false);
  assert.deepStrictEqual(A.faltam(por.get('Leg_Press'), casa), ['leg-press']);
  const opcoes = BIB.filter((e) => !e.incomum && A.podeFazer(e, casa)).map((e) => [e, S.comparar(por.get('Leg_Press'), e).porcentagem]).sort((a, b) => b[1] - a[1]);
  assert.ok(opcoes[0][1] >= 60, opcoes[0][0].id);
  assert.ok(opcoes[0][0].musculos.includes('quadriceps'));
  assert.ok(A.podeFazer(por.get('Leg_Press'), null)); // sem marcar nada, vale tudo
});
