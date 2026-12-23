import { checkScene, checkTickets } from './cases.mjs';
import { drawScene } from './render.mjs';

const config = await fetch('./experiment.json').then(response => response.json());
const list = document.querySelector('#results');
const status = document.querySelector('#status');
document.querySelector('#prompt').textContent = config.prompt;
const response = await fetch('./results.local.json', { cache: 'no-store' });
if (response.ok) {
  const results = await response.json();
  for (const result of results) {
    const panel = document.createElement('article');
    const label = document.createElement('h2');
    label.textContent = result.model;
    panel.append(label);
    const raw = document.createElement('pre');
    raw.textContent = result.content || result.error;
    try {
      const value = JSON.parse(result.content);
      if (config.renderer === 'scene') {
        const scene = checkScene(value);
        const canvas = document.createElement('canvas');
        canvas.width = 440;
        canvas.height = 256;
        canvas.setAttribute('aria-label', result.model + ' orbital scene');
        panel.append(canvas);
        drawScene(canvas, scene, .7);
      } else if (config.renderer === 'tickets') {
        const cases = checkTickets(value);
        const score = document.createElement('p');
        score.textContent = cases.filter(item => item.mismatches.length === 0).length + ' / ' + cases.length + ' exact matches';
        panel.append(score);
      } else {
        const score = document.createElement('p');
        score.textContent = Object.entries(config.expected).map(([name, expected]) => {
          const actual = value[name];
          const same = Array.isArray(expected) && Array.isArray(actual)
            ? JSON.stringify([...expected].sort()) === JSON.stringify([...actual].sort()) : actual === expected;
          return name + ' ' + (same ? '✓' : '✗');
        }).join(' · ');
        panel.append(score);
      }
    } catch { /* The original response below includes formatting errors. */ }
    panel.append(raw);
    list.append(panel);
  }
} else {
  status.textContent = 'Run node run.mjs to generate your own results, or open the hosted experiment.';
}
