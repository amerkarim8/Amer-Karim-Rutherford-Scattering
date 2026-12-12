import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import r from '../lib.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

test('a 5 MeV alpha gets within 45.5 fm of a gold nucleus', () => {
  const a = r.closestApproach(5, 79);
  assert.ok(Math.abs(a.distanceFm - 45.503) < 0.01);
  assert.ok(Math.abs(a.energyJ - 8.010883e-13) < 1e-18);
});

test('twice the energy halves the closest approach', () => {
  const five = r.closestApproach(5, 79);
  const ten = r.closestApproach(10, 79);
  assert.ok(Math.abs(five.distanceFm / ten.distanceFm - 2) < 1e-9);
});

test('the same alpha gets nearer to a light nucleus', () => {
  const gold = r.closestApproach(5, 79);
  const alu = r.closestApproach(5, 13);
  assert.ok(Math.abs(alu.distanceFm - 7.4878) < 0.01);
  assert.ok(alu.distanceFm < gold.distanceFm);
});

test('the energy for a given closest approach is the reverse', () => {
  const back = r.energyForDistance(r.closestApproach(5, 79).distanceFm, 79);
  assert.ok(Math.abs(back.energyMev - 5) < 1e-6);
});

test('a 5 MeV alpha moves at 1.55e7 metres per second', () => {
  const s = r.alphaSpeed(5);
  assert.ok(Math.abs(s.speed - 1.55281e7) < 1e4);
  assert.ok(Math.abs(s.fractionOfC - 0.0518) < 0.001);
});

test('the four targets are ordered by their charge', () => {
  const rows = r.compare(5);
  assert.equal(rows.length, 4);
  assert.equal(rows[0].key, 'gold');
  for (let i = 1; i < rows.length; i++) {
    assert.ok(rows[i].distanceFm < rows[i - 1].distanceFm);
  }
});

test('nonsense is refused with an Arabic message', () => {
  assert.throws(() => r.closestApproach(0, 79), /الطاقة الحركية لازم يكون أكبر من صفر/);
  assert.throws(() => r.closestApproach(5, 0), /العدد الذري لازم يكون أكبر من صفر/);
  assert.throws(() => r.closestApproach('abc', 79), /لازم يكون رقم/);
  assert.throws(() => r.energyForDistance(0, 79), /المسافة لازم يكون أكبر من صفر/);
  assert.throws(() => r.target('uranium'), /عنصر غير معروف/);
});

test('the library defines its global in a bare context with no module object', () => {
  const source = readFileSync(path.join(root, 'lib.js'), 'utf8');
  const sandbox = { globalThis: {} };
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox);
  assert.equal(typeof sandbox.globalThis.Rutherford.closestApproach, 'function');
  assert.ok(Math.abs(sandbox.globalThis.Rutherford.closestApproach(5, 79).distanceFm - 45.503) < 0.01);
});

test('the page loads the same library the tests run and holds no second copy of the constants', () => {
  const page = readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(page, /<script src="lib\.js\?v=\d{8}"><\/script>/);
  assert.match(page, /Rutherford\.closestApproach/);
  assert.match(page, /Rutherford\.compare/);
  assert.doesNotMatch(page, /8\.8541878128e-12/);
});
