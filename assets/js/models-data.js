window.TOKENLEDGER_MODELS = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    tier: "flagship",
    inputPer1M: 2.50,
    cachedInputPer1M: 1.25,
    outputPer1M: 10.00,
    batchDiscount: 0.50,
    contextK: 128,
    openWeights: false,
    notes: "Balanced multimodal flagship for general production apps."
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    provider: "OpenAI",
    tier: "fast",
    inputPer1M: 0.15,
    cachedInputPer1M: 0.075,
    outputPer1M: 0.60,
    batchDiscount: 0.50,
    contextK: 128,
    openWeights: false,
    notes: "High-volume classification, routing, and structured JSON extraction."
  },
  {
    id: "gpt-4-1",
    name: "GPT-4.1",
    provider: "OpenAI",
    tier: "flagship",
    inputPer1M: 2.00,
    cachedInputPer1M: 0.50,
    outputPer1M: 8.00,
    batchDiscount: 0.50,
    contextK: 1000,
    openWeights: false,
    notes: "1M context window coding & long-document instruction model."
  },
  {
    id: "gpt-4-1-mini",
    name: "GPT-4.1 mini",
    provider: "OpenAI",
    tier: "fast",
    inputPer1M: 0.40,
    cachedInputPer1M: 0.10,
    outputPer1M: 1.60,
    batchDiscount: 0.50,
    contextK: 1000,
    openWeights: false,
    notes: "Strong instruction following with 1M context at low cost."
  },
  {
    id: "o3-mini",
    name: "OpenAI o3-mini",
    provider: "OpenAI",
    tier: "reasoning",
    inputPer1M: 1.10,
    cachedInputPer1M: 0.55,
    outputPer1M: 4.40,
    batchDiscount: 0.50,
    contextK: 200,
    openWeights: false,
    notes: "STEM & code reasoning model with adjustable reasoning effort."
  },
  {
    id: "o3",
    name: "OpenAI o3",
    provider: "OpenAI",
    tier: "reasoning",
    inputPer1M: 2.00,
    cachedInputPer1M: 0.50,
    outputPer1M: 8.00,
    batchDiscount: 0.50,
    contextK: 200,
    openWeights: false,
    notes: "Deep multi-step analytical and software engineering reasoning."
  },
  {
    id: "claude-sonnet-4",
    name: "Claude Sonnet 4",
    provider: "Anthropic",
    tier: "flagship",
    inputPer1M: 3.00,
    cachedInputPer1M: 0.30,
    outputPer1M: 15.00,
    batchDiscount: 0.50,
    contextK: 200,
    openWeights: false,
    notes: "Developer favorite for agentic coding and nuanced writing; 90% cache reads."
  },
  {
    id: "claude-opus-4",
    name: "Claude Opus 4",
    provider: "Anthropic",
    tier: "flagship",
    inputPer1M: 15.00,
    cachedInputPer1M: 1.50,
    outputPer1M: 75.00,
    batchDiscount: 0.50,
    contextK: 200,
    openWeights: false,
    notes: "Frontier-grade architecture, hard debugging, and long-horizon agents."
  },
  {
    id: "claude-3-5-haiku",
    name: "Claude 3.5 Haiku",
    provider: "Anthropic",
    tier: "fast",
    inputPer1M: 0.80,
    cachedInputPer1M: 0.08,
    outputPer1M: 4.00,
    batchDiscount: 0.50,
    contextK: 200,
    openWeights: false,
    notes: "Fast, low-latency Anthropic model with aggressive 90% prompt caching."
  },
  {
    id: "gemini-2-5-pro",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    tier: "reasoning",
    inputPer1M: 1.25,
    cachedInputPer1M: 0.31,
    outputPer1M: 10.00,
    batchDiscount: 0.50,
    contextK: 1000,
    openWeights: false,
    notes: "1M+ context multimodal reasoning powerhouse (<=200k prompt tier)."
  },
  {
    id: "gemini-2-5-flash",
    name: "Gemini 2.5 Flash",
    provider: "Google",
    tier: "fast",
    inputPer1M: 0.30,
    cachedInputPer1M: 0.075,
    outputPer1M: 2.50,
    batchDiscount: 0.50,
    contextK: 1000,
    openWeights: false,
    notes: "Ultra-fast 1M-context workhorse for RAG, extraction, and summaries."
  },
  {
    id: "gemini-2-0-flash-lite",
    name: "Gemini 2.0 Flash-Lite",
    provider: "Google",
    tier: "fast",
    inputPer1M: 0.075,
    cachedInputPer1M: 0.02,
    outputPer1M: 0.30,
    batchDiscount: 0.50,
    contextK: 1000,
    openWeights: false,
    notes: "Lowest-cost 1M-context hosted API for massive batch pipelines."
  },
  {
    id: "deepseek-v3",
    name: "DeepSeek V3",
    provider: "DeepSeek / Open",
    tier: "open",
    inputPer1M: 0.27,
    cachedInputPer1M: 0.07,
    outputPer1M: 1.10,
    batchDiscount: 0.50,
    contextK: 128,
    openWeights: true,
    notes: "Open-weights MoE powerhouse matching frontier chat quality at ~1/10th cost."
  },
  {
    id: "deepseek-r1",
    name: "DeepSeek R1",
    provider: "DeepSeek / Open",
    tier: "reasoning",
    inputPer1M: 0.55,
    cachedInputPer1M: 0.14,
    outputPer1M: 2.19,
    batchDiscount: 0.50,
    contextK: 128,
    openWeights: true,
    notes: "Open-weights chain-of-thought reasoning at a fraction of closed models."
  },
  {
    id: "llama-4-maverick",
    name: "Llama 4 Maverick",
    provider: "Meta / Open",
    tier: "open",
    inputPer1M: 0.22,
    cachedInputPer1M: 0.11,
    outputPer1M: 0.88,
    batchDiscount: 0.00,
    contextK: 1000,
    openWeights: true,
    notes: "Open-weights multimodal MoE hosted cheaply on serverless GPU providers."
  },
  {
    id: "llama-3-3-70b",
    name: "Llama 3.3 70B",
    provider: "Meta / Open",
    tier: "open",
    inputPer1M: 0.20,
    cachedInputPer1M: 0.10,
    outputPer1M: 0.60,
    batchDiscount: 0.00,
    contextK: 128,
    openWeights: true,
    notes: "Battle-tested 70B open model ideal for self-hosting or serverless inference."
  },
  {
    id: "qwen-3-235b",
    name: "Qwen 3 235B MoE",
    provider: "Alibaba / Open",
    tier: "open",
    inputPer1M: 0.25,
    cachedInputPer1M: 0.10,
    outputPer1M: 0.95,
    batchDiscount: 0.00,
    contextK: 128,
    openWeights: true,
    notes: "Strong multilingual, coding & hybrid thinking open-weights MoE."
  },
  {
    id: "grok-3",
    name: "Grok 3",
    provider: "xAI",
    tier: "flagship",
    inputPer1M: 3.00,
    cachedInputPer1M: 0.75,
    outputPer1M: 15.00,
    batchDiscount: 0.00,
    contextK: 131,
    openWeights: false,
    notes: "High-capacity enterprise reasoning & real-time knowledge model."
  },
  {
    id: "grok-3-mini",
    name: "Grok 3 Mini",
    provider: "xAI",
    tier: "reasoning",
    inputPer1M: 0.30,
    cachedInputPer1M: 0.075,
    outputPer1M: 0.50,
    batchDiscount: 0.00,
    contextK: 131,
    openWeights: false,
    notes: "Very inexpensive reasoning model for logic, math, and extraction."
  },
  {
    id: "mistral-large-2",
    name: "Mistral Large 2",
    provider: "Mistral",
    tier: "flagship",
    inputPer1M: 2.00,
    cachedInputPer1M: 2.00,
    outputPer1M: 6.00,
    batchDiscount: 0.50,
    contextK: 128,
    openWeights: true,
    notes: "EU-friendly multilingual flagship with strong JSON & function calling."
  }
];

window.estimateTokens = function estimateTokens(text) {
  if (!text || !text.trim()) return 0;
  // Calibrated client-side BPE estimator (handles English, code punctuation, and CJK cleanly)
  const cjk = (text.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
  const nonCjk = text.length - cjk;
  const symbols = (text.match(/[{}[\]():;,."'`<>\\/=+*&|!?@#$%^~-]/g) || []).length;
  return Math.max(1, Math.ceil(nonCjk / 4 + symbols * 0.25 + cjk * 1.45));
};

window.formatUSD = function formatUSD(val) {
  if (!isFinite(val)) return "$0.00";
  if (val === 0) return "$0.00";
  if (val < 0.01) return "$" + val.toFixed(5);
  if (val < 1) return "$" + val.toFixed(4);
  if (val < 1000) return "$" + val.toFixed(2);
  return "$" + val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};
