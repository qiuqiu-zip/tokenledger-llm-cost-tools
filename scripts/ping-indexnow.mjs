#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const HOST = "tokens.modelport.eu.cc";
const KEY = "c8e1f4a29b7d4c63a5f2e8d10b4c7a95";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});
const text = await res.text();
console.log(`IndexNow [${HOST}] submitted ${urls.length} URLs -> HTTP ${res.status} ${res.statusText} ${text}`);
if (res.status !== 200 && res.status !== 202) process.exit(1);
