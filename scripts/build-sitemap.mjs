#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const BASE = "https://tokens.modelport.eu.cc";
const today = new Date().toISOString().slice(0, 10);

const urls = [];
function walk(dir, rel = "") {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "scripts" || entry.name === "config" || entry.name === "assets") continue;
    const full = path.join(dir, entry.name);
    const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      walk(full, nextRel);
    } else if (entry.name.endsWith(".html") && !/^google[a-f0-9]+\.html$/i.test(entry.name)) {
      const loc = nextRel === "index.html" ? `${BASE}/` : `${BASE}/${nextRel}`;
      const priority = nextRel === "index.html" ? "1.0" : nextRel.startsWith("tools/") ? "0.9" : "0.8";
      urls.push({ loc, priority });
    }
  }
}

walk(ROOT);
urls.sort((a, b) => a.loc.localeCompare(b.loc));

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`).join("\n") +
  `\n</urlset>\n`;

fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml);
console.log(`Generated TokenLedger sitemap.xml with ${urls.length} URLs.`);
