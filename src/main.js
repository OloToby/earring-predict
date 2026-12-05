import './style.css';
import { analyse, demoSignal, envelope, mono } from './analyse.js';

const $ = (id) => document.getElementById(id);
const MAX_BYTES = 80 * 1024 * 1024;
const num = (x, d = 1) => (Number.isFinite(x) ? x.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d }) : '–');
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
let current;

function row(parent, tag, cells) {
  const el = document.createElement(tag);
  for (const [t, text] of cells) el.append(Object.assign(document.createElement(t), { textContent: text }));
  parent.append(el);
}

function draw() {
  const { signal, result } = current;
  const canvas = $('wave');
  const w = canvas.clientWidth, h = 160, ratio = window.devicePixelRatio || 1;
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  const g = canvas.getContext('2d');
  g.scale(ratio, ratio);
  const env = envelope(signal, Math.max(1, Math.floor(signal.length / Math.floor(w / 3))));
  const max = env.reduce((a, b) => Math.max(a, b), 1e-9);
  g.fillStyle = '#e8b04b';
  env.forEach((v, i) => {
    const bar = Math.max(1, (v / max) * (h - 24));
    g.fillRect((i * w) / env.length, (h - bar) / 2 + 8, 2, bar);
  });
  g.fillStyle = '#eef0e8';
  g.font = '12px ui-monospace, Consolas, monospace';
  result.sections.forEach((s, i) => {
    const x = (s.start / result.duration) * w;
    g.fillRect(x, 0, 1, h);
    g.fillText(String.fromCharCode(65 + (i % 26)), x + 5, 12);
  });
}

function advice(r) {
  const out = [];
  if (r.clipped > 0) out.push(`${r.clipped.toLocaleString('fr-FR')} échantillons à pleine échelle : écoutez les passages forts, ils peuvent saturer.`);
  else if (r.peakDb > -1) out.push('La crête dépasse −1 dBFS : la conversion en MP3 ou AAC peut créer de la saturation.');
  if (r.crestDb < 8) out.push('Peu d’écart entre crête et niveau moyen : le titre est très compressé.');
  if (r.sections[0]?.end > 15 && r.sections.length > 1) out.push(`Le premier changement arrive à ${clock(r.sections[0].end)} : l’introduction est-elle trop longue ?`);
  return out.length ? out : ['Aucune alerte sur les points mesurés.'];
}

function show(name, channels, sampleRate) {
  const r = analyse(channels, sampleRate);
  current = { name, result: r, signal: mono(channels) };
  $('sheet').hidden = false;
  $('name').textContent = name;
  $('measures').replaceChildren();
  [
    ['Tempo', r.tempo ? `${Math.round(r.tempo.bpm)}` : '–', r.tempo ? 'BPM' : 'non détecté'],
    ['Durée', clock(r.duration), 'min'],
    ['Crête', num(r.peakDb), 'dBFS'],
    ['Niveau moyen', num(r.rmsDb), 'dBFS RMS'],
    ['Facteur de crête', num(r.crestDb), 'dB'],
  ].forEach(([label, value, unit]) => row($('measures'), 'div', [['dt', label], ['dd', value], ['small', unit]]));
  $('parts').replaceChildren();
  r.sections.forEach((s, i) =>
    row($('parts'), 'tr', [['td', String.fromCharCode(65 + (i % 26))], ['td', clock(s.start)], ['td', `${Math.round(s.end - s.start)} s`], ['td', `${num(s.rmsDb)} dB`]]),
  );
  $('notes').replaceChildren(...advice(r).map((t) => Object.assign(document.createElement('li'), { textContent: t })));
  draw();
}

async function open(file) {
  if (!file) return;
  if (file.size > MAX_BYTES) return void ($('status').textContent = 'Fichier trop lourd (80 Mo au maximum).');
  $('status').textContent = 'Analyse en cours…';
  const ctx = new AudioContext();
  try {
    const audio = await ctx.decodeAudioData(await file.arrayBuffer());
    show(file.name, Array.from({ length: audio.numberOfChannels }, (_, i) => audio.getChannelData(i)), audio.sampleRate);
    $('status').textContent = 'Analyse terminée.';
  } catch {
    $('status').textContent = 'Ce fichier n’a pas pu être lu comme de l’audio.';
  } finally {
    ctx.close();
  }
}

$('file').addEventListener('change', (e) => open(e.target.files[0]));
$('demo').addEventListener('click', () => {
  show('Extrait de synthèse', [demoSignal()], 22050);
  $('status').textContent = 'Extrait analysé.';
});
for (const type of ['dragover', 'drop'])
  window.addEventListener(type, (e) => {
    e.preventDefault();
    if (type === 'drop') open(e.dataTransfer.files[0]);
  });
window.addEventListener('resize', () => current && draw());
$('export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify({ fichier: current.name, ...current.result }, null, 2)], { type: 'application/json' }));
  Object.assign(document.createElement('a'), { href: url, download: 'fiche-morceau.json' }).click();
  URL.revokeObjectURL(url);
});
