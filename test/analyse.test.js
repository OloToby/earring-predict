import test from 'node:test';
import assert from 'node:assert/strict';
import { analyse, demoSignal, levels, tempo } from '../src/analyse.js';

const SR = 22050;
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} attendu proche de ${b}`);

test('niveaux d’une sinusoïde pleine échelle à moitié', () => {
  const sine = Float32Array.from({ length: SR }, (_, i) => 0.5 * Math.sin((2 * Math.PI * 440 * i) / SR));
  const l = levels([sine]);
  near(l.peakDb, -6.02, 0.1);
  near(l.rmsDb, -9.03, 0.1);
  assert.equal(l.clipped, 0);
});

test('la saturation est comptée', () => assert.equal(levels([new Float32Array([1, -1, 0.2])]).clipped, 2));

for (const bpm of [80, 100, 124, 150]) {
  test(`tempo retrouvé à ${bpm} BPM`, () => near(tempo(demoSignal(SR, bpm), SR).bpm, bpm, 1.5));
}

test('le silence ne donne pas de tempo', () => assert.equal(tempo(new Float32Array(SR * 20), SR), null));

test('les trois parties de l’extrait sont repérées', () => {
  const r = analyse([demoSignal(SR)], SR);
  assert.equal(r.sections.length, 3);
  near(r.sections[1].start, 16, 1);
  near(r.sections[2].start, 32, 1);
});

test('un fichier très court ne plante pas', () => {
  const r = analyse([new Float32Array(100)], SR);
  assert.equal(r.tempo, null);
  assert.deepEqual(r.sections, []);
});
