#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SITE_URL = "https://tokens.modelport.eu.cc";

// Load models array safely from assets/js/models-data.js
const dataSrc = fs.readFileSync(path.join(ROOT, "assets/js/models-data.js"), "utf8");
const sandbox = { window: {} };
new Function("window", dataSrc)(sandbox.window);
const MODELS = sandbox.window.TOKENLEDGER_MODELS;

const fmt = (n) => (n < 1 ? "$" + n.toFixed(3) : "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

function layout({ title, desc, canonical, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${desc.replace(/"/g, "&quot;")}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc.replace(/"/g, "&quot;")}" />
  <link rel="stylesheet" href="/assets/css/style.css" />
</head>
<body>
  <div id="sponsor-bar" class="sponsor-bar"></div>
  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand" href="/"><span class="brand-dot"></span>TokenLedger</a>
      <nav class="main-nav">
        <a href="/tools/token-cost-calculator.html">API Cost Calculator</a>
        <a href="/tools/rag-agent-estimator.html">RAG &amp; Agent Cost</a>
        <a href="/tools/prompt-minifier.html">JSON/Prompt Minifier</a>
        <a href="/tools/gpu-vs-api-calculator.html">GPU vs API</a>
        <a href="/compare/index.html">Model Comparisons</a>
        <a href="/guides/index.html">Guides</a>
        <a class="nav-cta" href="/advertise.html">Sponsor</a>
      </nav>
    </div>
  </header>
  <main class="container">
    ${body}
    <section class="featured-strip">
      <div id="featured-partners"></div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div><strong>TokenLedger</strong> · Free browser-only LLM API cost engineering tools.</div>
      <div class="footer-links">
        <a href="/">Home</a>
        <a href="/tools/token-cost-calculator.html">Calculator</a>
        <a href="/models/index.html">Model Pricing</a>
        <a href="/compare/index.html">Comparisons</a>
        <a href="/guides/index.html">Guides</a>
        <a href="/advertise.html">Advertise</a>
        <a href="/privacy.html">Privacy</a>
      </div>
    </div>
  </footer>
  <script src="/assets/js/site.js"></script>
</body>
</html>
`;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

// 1. Model Pricing Deep-Dive Pages (20 pages)
ensureDir(path.join(ROOT, "models"));
for (const m of MODELS) {
  const workloads = [
    { name: "MVP Chatbot (10M in / 3M out)", inM: 10, outM: 3 },
    { name: "Production SaaS (50M in / 15M out)", inM: 50, outM: 15 },
    { name: "Coding / RAG Agent (200M in / 30M out)", inM: 200, outM: 30 },
    { name: "High-Scale Pipeline (1B in / 150M out)", inM: 1000, outM: 150 },
  ];
  const rows = workloads
    .map((w) => {
      const std = w.inM * m.inputPer1M + w.outM * m.outputPer1M;
      const cached = w.inM * (m.inputPer1M * 0.4 + m.cachedInputPer1M * 0.6) + w.outM * m.outputPer1M;
      const batch = m.batchDiscount > 0 ? std * (1 - m.batchDiscount) : std;
      return `<tr><td>${w.name}</td><td class="num">${fmt(std)}</td><td class="num">${fmt(cached)}</td><td class="num">${fmt(batch)}</td></tr>`;
    })
    .join("");

  const peers = MODELS.filter((x) => x.id !== m.id).slice(0, 6);
  const peerLinks = peers
    .map((p) => {
      const pair = [m.id, p.id].sort();
      return `<a class="card hoverable" href="/models/${p.id}-api-pricing.html"><strong>${p.name} Pricing</strong><p style="color:var(--muted);font-size:13px;margin:6px 0 0;">$${p.inputPer1M}/1M in · $${p.outputPer1M}/1M out</p></a>`;
    })
    .join("");

  const html = layout({
    title: `${m.name} API Pricing & Monthly Cost Breakdown (2026) — TokenLedger`,
    desc: `Calculate ${m.name} (${m.provider}) API token costs: $${m.inputPer1M}/1M input, $${m.outputPer1M}/1M output, $${m.cachedInputPer1M}/1M cached input, and ${m.contextK}k context window.`,
    canonical: `${SITE_URL}/models/${m.id}-api-pricing.html`,
    body: `
      <div class="breadcrumbs"><a href="/">Home</a> / <a href="/models/index.html">Model Pricing</a> / ${m.name}</div>
      <h1>${m.name} API Pricing &amp; Cost Calculator Breakdown</h1>
      <p class="lead">${m.notes}</p>
      <div class="kpi-grid">
        <div class="kpi"><div class="label">Input Price</div><div class="value accent num">$${m.inputPer1M}/1M</div><div class="sub">Uncached tokens</div></div>
        <div class="kpi"><div class="label">Cached Input</div><div class="value green num">$${m.cachedInputPer1M}/1M</div><div class="sub">Prompt cache hit</div></div>
        <div class="kpi"><div class="label">Output Price</div><div class="value num">$${m.outputPer1M}/1M</div><div class="sub">Generated tokens</div></div>
        <div class="kpi"><div class="label">Context Window</div><div class="value num">${m.contextK >= 1000 ? "1M" : m.contextK + "k"}</div><div class="sub">${m.openWeights ? "Open Weights" : m.provider}</div></div>
      </div>
      <h2>Monthly Cost Scenarios for ${m.name}</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Monthly Token Volume</th><th>Standard API</th><th>60% Cached Input</th><th>Batch API</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="btn-row" style="margin-top:18px;">
        <a class="btn" href="/tools/token-cost-calculator.html">Customize With Your Own Prompt -&gt;</a>
        <a class="btn btn-secondary" href="/tools/rag-agent-estimator.html">Simulate Multi-Turn Agent Loops</a>
      </div>
      <h2>Other Model Pricing Guides</h2>
      <div class="grid-3">${peerLinks}</div>
    `,
  });
  fs.writeFileSync(path.join(ROOT, "models", `${m.id}-api-pricing.html`), html);
}

fs.writeFileSync(
  path.join(ROOT, "models/index.html"),
  layout({
    title: "LLM API Pricing Directory (20+ Models Compared) — TokenLedger",
    desc: "Compare per-million-token input, output, cached, and batch pricing across OpenAI, Anthropic, Google Gemini, DeepSeek, Meta Llama, Qwen, Grok, and Mistral.",
    canonical: `${SITE_URL}/models/index.html`,
    body: `
      <div class="breadcrumbs"><a href="/">Home</a> / Model Pricing Directory</div>
      <h1>LLM API Pricing Directory (2026)</h1>
      <p class="lead">Select any model below for full monthly workload scenarios, prompt-caching discounts, and batch API math.</p>
      <div class="grid-3">
        ${MODELS.map(
          (m) => `<a class="card hoverable" href="/models/${m.id}-api-pricing.html">
            <strong>${m.name}</strong> <span class="tag ${m.openWeights ? "open" : "flagship"}">${m.provider}</span>
            <p class="num" style="margin:8px 0 4px;color:#fff;">In: $${m.inputPer1M} · Out: $${m.outputPer1M} / 1M</p>
            <p style="color:var(--muted);font-size:13px;margin:0;">${m.notes}</p>
          </a>`
        ).join("")}
      </div>
    `,
  })
);

// 2. High-Intent Model-vs-Model Comparison Pages (45 curated pairs!)
const PAIRS = [
  ["gpt-4o", "claude-sonnet-4"],
  ["gpt-4o", "gemini-2-5-pro"],
  ["gpt-4o", "deepseek-v3"],
  ["gpt-4o", "gpt-4-1"],
  ["gpt-4o", "grok-3"],
  ["gpt-4o", "llama-4-maverick"],
  ["gpt-4o", "mistral-large-2"],
  ["gpt-4o-mini", "gemini-2-5-flash"],
  ["gpt-4o-mini", "deepseek-v3"],
  ["gpt-4o-mini", "claude-3-5-haiku"],
  ["gpt-4o-mini", "gpt-4-1-mini"],
  ["gpt-4o-mini", "gemini-2-0-flash-lite"],
  ["gpt-4o-mini", "llama-3-3-70b"],
  ["gpt-4o-mini", "grok-3-mini"],
  ["claude-sonnet-4", "gemini-2-5-pro"],
  ["claude-sonnet-4", "deepseek-v3"],
  ["claude-sonnet-4", "deepseek-r1"],
  ["claude-sonnet-4", "gpt-4-1"],
  ["claude-sonnet-4", "claude-opus-4"],
  ["claude-sonnet-4", "claude-3-5-haiku"],
  ["claude-sonnet-4", "grok-3"],
  ["claude-sonnet-4", "qwen-3-235b"],
  ["claude-opus-4", "o3"],
  ["claude-opus-4", "gemini-2-5-pro"],
  ["claude-opus-4", "deepseek-r1"],
  ["claude-3-5-haiku", "gemini-2-5-flash"],
  ["claude-3-5-haiku", "deepseek-v3"],
  ["claude-3-5-haiku", "gpt-4-1-mini"],
  ["deepseek-v3", "gemini-2-5-flash"],
  ["deepseek-v3", "llama-4-maverick"],
  ["deepseek-v3", "qwen-3-235b"],
  ["deepseek-v3", "gpt-4-1-mini"],
  ["deepseek-v3", "deepseek-r1"],
  ["deepseek-v3", "llama-3-3-70b"],
  ["deepseek-r1", "o3-mini"],
  ["deepseek-r1", "o3"],
  ["deepseek-r1", "gemini-2-5-pro"],
  ["deepseek-r1", "grok-3-mini"],
  ["gemini-2-5-pro", "o3"],
  ["gemini-2-5-pro", "gpt-4-1"],
  ["gemini-2-5-pro", "gemini-2-5-flash"],
  ["gemini-2-5-flash", "gpt-4-1-mini"],
  ["gemini-2-5-flash", "llama-4-maverick"],
  ["llama-4-maverick", "qwen-3-235b"],
  ["llama-3-3-70b", "qwen-3-235b"],
];

ensureDir(path.join(ROOT, "compare"));
const compareIndexCards = [];

for (const [idA, idB] of PAIRS) {
  const a = MODELS.find((m) => m.id === idA);
  const b = MODELS.find((m) => m.id === idB);
  if (!a || !b) continue;
  const slug = `${a.id}-vs-${b.id}-api-cost`;
  const costA50 = 50 * a.inputPer1M + 15 * a.outputPer1M;
  const costB50 = 50 * b.inputPer1M + 15 * b.outputPer1M;
  const cheaper = costA50 <= costB50 ? a : b;
  const pricier = costA50 <= costB50 ? b : a;
  const cheaperBill = Math.min(costA50, costB50);
  const pricierBill = Math.max(costA50, costB50);
  const savePct = pricierBill > 0 ? (((pricierBill - cheaperBill) / pricierBill) * 100).toFixed(1) : "0.0";

  compareIndexCards.push(
    `<a class="card hoverable" href="/compare/${slug}.html"><strong>${a.name} vs ${b.name}</strong><p style="color:var(--muted);font-size:13px;margin:6px 0 0;">${cheaper.name} is ${savePct}% cheaper at 50M in / 15M out tokens.</p></a>`
  );

  const scenarios = [
    { label: "Startup (10M in / 3M out)", i: 10, o: 3 },
    { label: "Growth SaaS (50M in / 15M out)", i: 50, o: 15 },
    { label: "Agent Heavy (200M in / 40M out)", i: 200, o: 40 },
    { label: "With 70% Prompt Caching (200M in / 40M out)", i: 200, o: 40, cache: 0.7 },
  ];

  const rows = scenarios
    .map((s) => {
      const rA = s.cache ? a.inputPer1M * (1 - s.cache) + a.cachedInputPer1M * s.cache : a.inputPer1M;
      const rB = s.cache ? b.inputPer1M * (1 - s.cache) + b.cachedInputPer1M * s.cache : b.inputPer1M;
      const cA = s.i * rA + s.o * a.outputPer1M;
      const cB = s.i * rB + s.o * b.outputPer1M;
      const diff = Math.abs(cA - cB);
      const winner = cA <= cB ? a.name : b.name;
      return `<tr><td>${s.label}</td><td class="num">${fmt(cA)}</td><td class="num">${fmt(cB)}</td><td class="num" style="color:#4ade80;">${winner} saves ${fmt(diff)}</td></tr>`;
    })
    .join("");

  const html = layout({
    title: `${a.name} vs ${b.name} API Cost Comparison (2026) — TokenLedger`,
    desc: `Compare ${a.name} ($${a.inputPer1M}/$${a.outputPer1M}) vs ${b.name} ($${b.inputPer1M}/$${b.outputPer1M}) monthly API costs with prompt caching, batch discounts, and real workload tables.`,
    canonical: `${SITE_URL}/compare/${slug}.html`,
    body: `
      <div class="breadcrumbs"><a href="/">Home</a> / <a href="/compare/index.html">Comparisons</a> / ${a.name} vs ${b.name}</div>
      <h1>${a.name} vs ${b.name}: API Cost &amp; Caching Comparison</h1>
      <p class="lead">At a typical production volume (50M input + 15M output tokens/month), <strong>${cheaper.name}</strong> costs <strong>${fmt(cheaperBill)}/mo</strong> vs <strong>${fmt(pricierBill)}/mo</strong> for <strong>${pricier.name}</strong> — a <strong>${savePct}% cost difference</strong>.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Spec</th><th>${a.name} (${a.provider})</th><th>${b.name} (${b.provider})</th></tr></thead>
          <tbody>
            <tr><td>Input Price / 1M</td><td class="num">$${a.inputPer1M}</td><td class="num">$${b.inputPer1M}</td></tr>
            <tr><td>Cached Input / 1M</td><td class="num">$${a.cachedInputPer1M}</td><td class="num">$${b.cachedInputPer1M}</td></tr>
            <tr><td>Output Price / 1M</td><td class="num">$${a.outputPer1M}</td><td class="num">$${b.outputPer1M}</td></tr>
            <tr><td>Context Window</td><td class="num">${a.contextK >= 1000 ? "1M" : a.contextK + "k"}</td><td class="num">${b.contextK >= 1000 ? "1M" : b.contextK + "k"}</td></tr>
            <tr><td>Open Weights</td><td>${a.openWeights ? "Yes (self-hostable / serverless)" : "Proprietary API"}</td><td>${b.openWeights ? "Yes (self-hostable / serverless)" : "Proprietary API"}</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Monthly Cost Across 4 Real Workloads</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Workload</th><th>${a.name}</th><th>${b.name}</th><th>Cost Winner</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="card" style="margin-top:20px;">
        <h3 style="margin-top:0;">Engineering Decision Rule</h3>
        <p style="color:var(--muted);">Route high-volume classification, extraction, and first-draft steps to <strong>${cheaper.name}</strong>, and reserve <strong>${pricier.name}</strong> strictly for high-leverage escalations or tasks where its specific strengths justify the ${fmt(pricierBill - cheaperBill)}/mo delta. Enable prompt caching whenever your system prompt + RAG context exceeds 1,024 tokens.</p>
        <div class="btn-row">
          <a class="btn" href="/tools/token-cost-calculator.html">Run Custom Token Volume -&gt;</a>
          <a class="btn btn-secondary" href="/tools/rag-agent-estimator.html">Model Multi-Step Agent Loops</a>
        </div>
      </div>
    `,
  });
  fs.writeFileSync(path.join(ROOT, "compare", `${slug}.html`), html);
}

fs.writeFileSync(
  path.join(ROOT, "compare/index.html"),
  layout({
    title: "45+ LLM API Cost Comparisons (OpenAI, Claude, Gemini, DeepSeek, Llama) — TokenLedger",
    desc: "Side-by-side LLM API cost comparisons with real monthly token volumes and prompt caching math.",
    canonical: `${SITE_URL}/compare/index.html`,
    body: `
      <div class="breadcrumbs"><a href="/">Home</a> / Model Comparisons</div>
      <h1>LLM API Cost Comparisons (2026)</h1>
      <p class="lead">Head-to-head monthly cost breakdowns across 45 popular model pairs — including 70% prompt caching and production workload tables.</p>
      <div class="grid-3">${compareIndexCards.join("")}</div>
    `,
  })
);

// 3. Engineering Playbook Guides (10 deep practical guides)
const GUIDES = [
  {
    slug: "llm-prompt-caching-math-guide",
    title: "Prompt Caching Cost Math: How to Cut LLM Input Bills by 75–90%",
    desc: "Practical engineering breakdown of prompt caching across Claude, OpenAI, Gemini, and DeepSeek, including prefix ordering rules and cache TTL math.",
    sections: [
      ["Why Prompt Caching Matters Most for Agents", "In multi-turn agents and RAG pipelines, 70%–92% of every request is identical prefix text: system instructions, JSON tool schemas, and retrieved documents. Without caching you pay full input price on every single loop iteration."],
      ["Prefix Ordering Rule (Non-Negotiable)", "Prompt caches match strictly from token index 0. Always place static system rules first, tool schemas second, semi-static reference documents third, and dynamic timestamps or user queries at the very end. Putting a changing timestamp on line 1 invalidates 100% of your cache."],
      ["Real Savings Example", "On Claude Sonnet 4 ($3.00/1M standard vs $0.30/1M cached read), a 10,000-token static coding context repeated 100,000 times/month drops from $3,000/mo to roughly $330/mo — a 89% savings with zero quality degradation."],
    ],
  },
  {
    slug: "self-host-gpu-vs-api-break-even",
    title: "Self-Hosting Cloud GPUs vs Serverless LLM APIs: Exact Break-Even Math",
    desc: "When does renting an H100, A100, L40S, or RTX 4090 with vLLM beat paying per-token APIs? Complete utilization and break-even guide.",
    sections: [
      ["The Hidden Idle-Tax Trap", "A single H100 at $2.49/hr costs $1,793/month running 24/7. If your app only consumes 5% of its throughput during daytime traffic spikes and sits idle overnight, your effective cost per 1M tokens is often 3x higher than a pay-per-token API."],
      ["When Self-Hosting Wins", "Dedicated GPUs beat APIs cleanly once your sustained daily volume crosses 25–40% of GPU batch capacity (typically >15M output tokens/day for an H100 running 70B FP8 models) or when strict data residency requires isolated VPC inference."],
      ["The Hybrid Middle Ground", "Before committing to 24/7 reserved GPUs, run open-weights models (DeepSeek V3/R1, Llama 4, Qwen 3) on pay-per-token serverless GPU clouds — you get 80–90% savings vs closed flagships with zero idle GPU burn."],
    ],
  },
  {
    slug: "reduce-json-schema-token-overhead",
    title: "How to Cut JSON Schema & Function-Calling Token Costs by 35%",
    desc: "Strip pretty-printed whitespace, shorten redundant descriptions, and batch tool definitions to slash LLM API input token waste.",
    sections: [
      ["Pretty-Printed JSON Is Silent Token Waste", "Spaces, newlines, and indentation in JSON tool definitions and structured context can add 20–35% pure whitespace tokens on every single API request. Minifying JSON before injection is completely lossless for the model."],
      ["Trim Verbose Tool Descriptions", "An agent with 18 tools often burns 2,500–4,500 tokens before the user types a word. Keep parameter descriptions under 10 words, remove redundant examples, and load rare tools dynamically via a lightweight router."],
      ["Measure Before Shipping", "Drop your raw schema into our free browser-only JSON & Prompt Token Minifier to see exact before/after token counts and annual USD savings."],
    ],
  },
  {
    slug: "rag-chunk-size-cost-tradeoff",
    title: "RAG Chunk Size & Top-K Cost Optimization Guide",
    desc: "Balance retrieval accuracy against monthly LLM token spend by tuning chunk size, top-k, and lightweight reranking.",
    sections: [
      ["Why Top-K = 20 Destroys Margins", "Stuffing 20 chunks of 800 tokens (16,000 tokens/query) into a frontier model costs $48/1,000 queries on a $3/1M input API — wiping out margin on a $19/mo SaaS seat."],
      ["Retrieve Broad, Rerank Narrow", "Fetch top-25 candidates from your vector database, pass them through a cheap cross-encoder reranker, and feed only the top 4–5 highest-signal chunks (~2,000 tokens) into the LLM."],
      ["Model Your Unit Economics First", "Always compute Cost per DAU per Month in the RAG & Agent Estimator so LLM spend stays under 15–20% of your SaaS ARPU."],
    ],
  },
  {
    slug: "batch-api-50-percent-discount-guide",
    title: "Using LLM Batch APIs to Cut Offline Pipeline Bills by 50%",
    desc: "How OpenAI, Anthropic, and Google Batch APIs slash costs by half for classification, enrichment, evals, and nightly summarization.",
    sections: [
      ["What Qualifies for Batch Processing", "Any job that does not need a live streaming UI response within 3 seconds — lead enrichment, document tagging, nightly digests, synthetic evals, and bulk translation — belongs on a Batch API."],
      ["Stacking Batch + Model Routing", "Moving an enrichment job from synchronous GPT-4o ($2.50/$10) to Batch GPT-4o mini ($0.075/$0.30) or DeepSeek V3 cuts total pipeline spend by over 95%."],
    ],
  },
  {
    slug: "model-routing-architecture-cost-savings",
    title: "LLM Model Routing: Save 65% Without Hurting Output Quality",
    desc: "Build a two-tier cascade (fast cheap router + frontier escalation) to keep latency low and API bills predictable.",
    sections: [
      ["The 80/20 Complexity Split", "In most production SaaS apps, 75–85% of user prompts are routine formatting, FAQ answers, or simple extractions that fast/open-weights models solve identically to frontier flagships."],
      ["Two-Tier Cascade Pattern", "Use a sub-$0.30/1M model (DeepSeek V3, Gemini 2.5 Flash, or GPT-4o mini) as the default responder and escalate only when confidence checks fail or the task explicitly requires deep reasoning."],
    ],
  },
  {
    slug: "reasoning-model-hidden-token-costs",
    title: "Hidden Thinking Tokens: Budgeting for o3, DeepSeek R1 & Reasoning Models",
    desc: "Why reasoning models bill internal chain-of-thought tokens as output tokens — and how to budget accurately.",
    sections: [
      ["Why Actual Output Is 3x–8x Visible Output", "Even if a reasoning model shows a 150-token final answer, it may generate 1,200 internal thinking tokens — all billed at the higher output token rate."],
      ["Control Effort Parameters", "Set reasoning effort to low/medium for routine code fixes and reserve high-effort reasoning strictly for complex architecture, math, or multi-file debugging."],
    ],
  },
  {
    slug: "ai-saas-unit-economics-margin-guide",
    title: "AI SaaS Unit Economics: Keeping Gross Margin Above 80%",
    desc: "How to price AI features, cap runaway agent loops, and monitor per-user token burn before scaling paid acquisition.",
    sections: [
      ["Set Hard Loop & Context Caps", "Unbounded agent loops are the #1 cause of negative-margin power users. Enforce max step limits, sliding-window conversation summaries, and per-workspace soft alerts."],
      ["Target <= 15% COGS on Token Spend", "If your subscription is $29/mo, budget at most $4.35/user/month in LLM + embedding spend. Test worst-case power-user behavior in the RAG & Agent Cost Estimator before launch."],
    ],
  },
];

ensureDir(path.join(ROOT, "guides"));
for (const g of GUIDES) {
  const body = `
    <div class="breadcrumbs"><a href="/">Home</a> / <a href="/guides/index.html">Guides</a> / ${g.title}</div>
    <article class="prose">
      <h1>${g.title}</h1>
      <p class="lead">${g.desc}</p>
      ${g.sections.map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join("")}
      <div class="card" style="margin-top:24px;">
        <h3 style="margin-top:0;">Run the Numbers on Your Own Workload</h3>
        <div class="btn-row">
          <a class="btn" href="/tools/token-cost-calculator.html">Multi-Model Cost Calculator</a>
          <a class="btn btn-secondary" href="/tools/gpu-vs-api-calculator.html">GPU vs API Break-Even</a>
          <a class="btn btn-secondary" href="/tools/prompt-minifier.html">JSON/Prompt Minifier</a>
        </div>
      </div>
    </article>
  `;
  fs.writeFileSync(
    path.join(ROOT, "guides", `${g.slug}.html`),
    layout({ title: `${g.title} — TokenLedger`, desc: g.desc, canonical: `${SITE_URL}/guides/${g.slug}.html`, body })
  );
}

fs.writeFileSync(
  path.join(ROOT, "guides/index.html"),
  layout({
    title: "LLM API Cost Optimization & Token Engineering Guides — TokenLedger",
    desc: "Practical engineering guides on prompt caching math, GPU self-hosting break-even, JSON schema minification, RAG chunk sizing, and AI SaaS unit economics.",
    canonical: `${SITE_URL}/guides/index.html`,
    body: `
      <div class="breadcrumbs"><a href="/">Home</a> / Engineering Guides</div>
      <h1>LLM Cost Engineering Playbooks</h1>
      <p class="lead">Concise, math-backed engineering guides for cutting production LLM API bills without sacrificing answer quality.</p>
      <div class="grid-2">
        ${GUIDES.map((g) => `<a class="card hoverable" href="/guides/${g.slug}.html"><strong>${g.title}</strong><p style="color:var(--muted);font-size:13px;margin:6px 0 0;">${g.desc}</p></a>`).join("")}
      </div>
    `,
  })
);

console.log(`Generated ${MODELS.length} model pages, ${PAIRS.length} comparison pages, ${GUIDES.length} guides + 3 hub indexes.`);
