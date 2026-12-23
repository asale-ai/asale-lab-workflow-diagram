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
        const checks = config.cases.flatMap(case_ => Object.entries(case_.expected).map(([field, expected]) => ({
          label: case_.id + ' · ' + field, expected, actual: value[case_.id]?.[field],
        })));
        const score = document.createElement('p');
        score.textContent = checks.filter(row => row.actual === row.expected).length + ' / ' + checks.length + ' matching fields';
        panel.append(score);
        const mismatches = document.createElement('ul');
        for (const row of checks.filter(row => row.actual !== row.expected)) {
          const item = document.createElement('li');
          item.textContent = row.label + ', expected ' + JSON.stringify(row.expected) + ', got ' + (JSON.stringify(row.actual) ?? 'missing');
          mismatches.append(item);
        }
        panel.append(mismatches);
      }
    } catch { /* The original response below includes formatting errors. */ }
    panel.append(raw);
    list.append(panel);
  }
} else {
  status.textContent = 'Run node run.mjs to generate your own results, or open the hosted experiment.';
}
