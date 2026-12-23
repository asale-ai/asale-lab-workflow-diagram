import { writeFile } from 'node:fs/promises';
import config from './experiment.json' with { type: 'json' };

const key = process.env.ASALE_API_KEY;
if (!key) {
  console.error('Set ASALE_API_KEY in your terminal environment. This run uses your Asale balance.');
  process.exit(1);
}

const results = await Promise.all(config.models.map(async model => {
  try {
    const response = await fetch('https://gw.asale.ai/v1/responses', {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(45000),
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, input: config.prompt, max_output_tokens: config.max_output_tokens,
        reasoning: { effort: 'low' }, stream: false }),
    });
    if (!response.ok) return { model, error: 'Asale returned HTTP ' + response.status };
    const { output, usage } = await response.json();
    const content = (output ?? []).filter(item => item.type === 'message')
      .flatMap(item => item.content ?? []).filter(part => part.type === 'output_text' && typeof part.text === 'string')
      .map(part => part.text).join('');
    return content ? { model, content, usage } : { model, error: 'Empty response' };
  } catch {
    return { model, error: 'The request could not be completed.' };
  }
}));
await writeFile(new URL('./results.local.json', import.meta.url), JSON.stringify(results, null, 2), { mode: 0o600 });
console.log('Wrote results.local.json');
if (results.every(result => result.error)) process.exitCode = 1;
