# AI flowchart comparison: GPT-6.3 Astra vs Claude Fable 5.2

Turn a refund policy into a directed workflow and check whether both models preserve the review and rejection branches.

- [Open the Asale experiment](https://asale.ai/en/blog/labs/workflow-diagram)
- [Read the full comparison article](https://asale.ai/en/blog/ai-workflow-diagram-comparison-en)
- [Community reference](https://github.com/mermaid-js/mermaid)
- [Explore the Asale Labs directory](https://github.com/asale-ai/asale-labs)

## Reproduce the experiment

Use Node.js 22 or later. Set your own `ASALE_API_KEY` in your terminal environment and run `node run.mjs`. The command calls both models through the Asale Responses API and bills your account. It writes `results.local.json` locally. Run `python -m http.server 8000 --bind 127.0.0.1` in the repository and open [the HTML viewer](http://127.0.0.1:8000/). The viewer reads that file and can be used without a key in the browser.

[`experiment.json`](experiment.json) records the exact prompt, model IDs and output settings. The hosted experiment uses your Asale login and starts a new run when you select **Start comparison**.

## Challenge cases

36 scored fields across twelve policy-replay cases. The case file includes the expected values for reviewing outputs.
