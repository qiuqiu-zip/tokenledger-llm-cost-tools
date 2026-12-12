# TokenLedger — Browser-Only LLM API Token Counter, Multi-Model Cost Calculator & GPU Break-Even Toolbox

Static, zero-backend developer utility suite for estimating production LLM API token bills and self-hosted Cloud GPU break-even thresholds — **prompts and JSON schemas never leave your browser**.

- **Live Toolbox:** https://tokens.modelport.eu.cc/
- **Multi-Model Cost Calculator (20+ LLMs):** https://tokens.modelport.eu.cc/tools/token-cost-calculator.html
- **RAG & Multi-Turn Agent Estimator:** https://tokens.modelport.eu.cc/tools/rag-agent-estimator.html
- **JSON Schema & Prompt Token Minifier:** https://tokens.modelport.eu.cc/tools/prompt-minifier.html
- **Cloud GPU vs API Break-Even Calculator:** https://tokens.modelport.eu.cc/tools/gpu-vs-api-calculator.html

## Features
- 100% client-side vanilla HTML/CSS/JS — zero prompt logging, zero login, instant load.
- Side-by-side pricing across OpenAI (GPT-4o, GPT-4.1, o3), Anthropic (Claude Sonnet/Opus 4, Haiku), Google (Gemini 2.5 Pro/Flash), DeepSeek (V3, R1), Meta (Llama 4/3.3), Qwen 3, xAI Grok 3, and Mistral.
- Built-in Prompt Caching (50%–90%) and Batch API (50%) discount modeling + CSV & Markdown table export.
- Multi-turn agent context accumulation math + GPU hourly utilization break-even calculator.

## Run Locally
Serve the static directory with any HTTP server:
```bash
python3 -m http.server 8080
```
