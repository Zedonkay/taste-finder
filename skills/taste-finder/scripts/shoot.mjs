#!/usr/bin/env node
// Screenshot every reference in a round's refs.js into thumbs/<id>.jpg.
// Usage: node shoot.mjs <round-folder> [--only id1,id2] [--width 1440 --height 900]
// Needs Playwright: `npm i -D playwright && npx playwright install chromium`, or run with `npx -p playwright node shoot.mjs ...`.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const dir = args[0];
if (!dir) { console.error("usage: node shoot.mjs <round-folder> [--only a,b] [--width W --height H]"); process.exit(1); }
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const only = opt("--only", "")?.split(",").filter(Boolean);
const width = +opt("--width", 1440), height = +opt("--height", 900);

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(dir, "refs.js"), "utf8"), ctx);
const items = ctx.window.REFS.groups.flatMap(g => g.items).filter(([k]) => !only?.length || only.includes(k));

const out = path.join(dir, "thumbs");
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
for (const [k, name, url] of items) {
  try {
    await page.goto(url, { waitUntil: "load", timeout: 30000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: path.join(out, `${k}.jpg`), type: "jpeg", quality: 80, timeout: 15000 });
    console.log("ok  ", k, name);
  } catch (e) {
    console.log("skip", k, name, "-", e.message.split("\n")[0]);
  }
}
await browser.close();
