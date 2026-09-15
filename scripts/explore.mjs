// Full app exploration: screenshots + text dump of every reachable page.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "fs";

const EMAIL = process.env.LEARNRPN_EMAIL;
const PASS = process.env.LEARNRPN_PASS;
const BASE = process.env.LEARNRPN_URL || "https://learnrpn.com";
const SHOTS = new URL("../public/explore/", import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });
const notes = [];
const log = (s) => { notes.push(s); console.log(s); };

const browser = await chromium.launch({ headless: true });

// ---------- PASS 1: marketing site, logged out ----------
const pub = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
const pp = await pub.newPage();
const pubPages = ["/", "/features", "/simulator", "/pricing", "/faq", "/learn", "/sign-in", "/sign-up"];
for (const p of pubPages) {
  try {
    await pp.goto(`${BASE}${p}`, { waitUntil: "networkidle", timeout: 20000 });
    await pp.waitForTimeout(900);
    const title = await pp.title();
    log(`\n===== PUBLIC ${p} | ${title} | final URL: ${pp.url()} =====`);
    const txt = await pp.evaluate(() => document.body.innerText.slice(0, 3500));
    log(txt);
    await pp.screenshot({ path: `${SHOTS}pub${p.replace(/\//g, "_") || "_home"}.png` });
    // scroll captures
    for (const [i, y] of [1200, 2600, 4200].entries()) {
      await pp.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
      await pp.waitForTimeout(400);
      await pp.screenshot({ path: `${SHOTS}pub${p.replace(/\//g, "_") || "_home"}_s${i + 1}.png` });
    }
  } catch (e) { log(`PUBLIC ${p} FAILED: ${e.message.slice(0, 120)}`); }
}
await pub.close();

// ---------- PASS 2: authenticated app ----------
const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const shot = (n) => page.screenshot({ path: `${SHOTS}${n}.png` });
const dump = async (name, sel = "body", n = 3500) => {
  const txt = await page.evaluate(([s, m]) => (document.querySelector(s)?.innerText || "").slice(0, m), [sel, n]);
  log(`\n===== ${name} | ${page.url()} =====\n${txt}`);
};

await page.goto(`${BASE}/sign-in`, { waitUntil: "networkidle" });
await page.locator('input[type="email"], input[name="email"]').first().fill(EMAIL);
await page.locator('input[type="password"]').first().fill(PASS);
await page.locator('button[type="submit"], button:has-text("Sign in")').first().click();
await page.waitForSelector('text=Welcome back', { timeout: 20000 }).catch(() => {});
await page.waitForTimeout(1200);

// Dashboard full scroll
await dump("dashboard");
await shot("app-dashboard-top");
for (const [i, y] of [700, 1400, 2200].entries()) {
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
  await page.waitForTimeout(500);
  await shot(`app-dashboard-s${i + 1}`);
}
await page.evaluate(() => window.scrollTo({ top: 0 }));

// Exam-track chip
const chip = page.locator('text=NCLEX-RN Candidate').first();
if (await chip.count()) {
  await chip.click().catch(() => {});
  await page.waitForTimeout(800);
  await shot("app-track-switcher");
  const sw = await page.evaluate(() => document.body.innerText.slice(0, 2000));
  log(`\n===== track switcher =====\n${sw}`);
  await page.keyboard.press("Escape");
}

// Practice hub + question internals (Tools, Question map)
await page.goto(`${BASE}/practice`, { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await dump("practice-hub");
await page.locator('a:has-text("Continue"), button:has-text("Continue")').first().click();
await page.waitForSelector('text=Check answer', { timeout: 15000 }).catch(() => {});
await page.waitForTimeout(1000);
await dump("question");

// Tools menu
const tools = page.locator('button:has-text("Tools")').first();
if (await tools.count()) {
  await tools.click(); await page.waitForTimeout(700);
  await shot("app-question-tools");
  log(`\n===== tools menu =====\n${(await page.evaluate(() => document.body.innerText)).slice(0, 1800)}`);
  await page.keyboard.press("Escape"); await page.waitForTimeout(300);
}
// Question map
const qmap = page.locator('button:has-text("Question map"), a:has-text("Question map")').first();
if (await qmap.count()) {
  await qmap.click(); await page.waitForTimeout(700);
  await shot("app-question-map");
  await page.keyboard.press("Escape"); await page.waitForTimeout(300);
}
// Scenario tabs
for (const tab of ["Vital Signs", "History and Physical", "Laborat"]) {
  const t = page.locator(`button:has-text("${tab}"), [role="tab"]:has-text("${tab}")`).first();
  if (await t.count()) { await t.click().catch(() => {}); await page.waitForTimeout(500); await shot(`app-tab-${tab.split(" ")[0].toLowerCase()}`); }
}

// All app routes
for (const r of ["/flashcards", "/notes", "/study", "/settings", "/support", "/learn?mode=simulation", "/dashboard"]) {
  try {
    await page.goto(`${BASE}${r}`, { waitUntil: "networkidle", timeout: 20000 });
    await page.waitForTimeout(1100);
    await dump(`route ${r}`);
    await shot(`app${r.replace(/[/?=&]/g, "_")}`);
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
    await page.waitForTimeout(400);
    await shot(`app${r.replace(/[/?=&]/g, "_")}_s1`);
    await page.evaluate(() => window.scrollTo({ top: 0 }));
  } catch (e) { log(`route ${r} FAILED: ${e.message.slice(0, 100)}`); }
}

// Mock exam internals: calculator + mark
await page.goto(`${BASE}/learn?mode=simulation`, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
const calc = page.locator('button:has-text("Calculator")').first();
if (await calc.count()) { await calc.click(); await page.waitForTimeout(700); await shot("app-exam-calculator"); await page.keyboard.press("Escape"); }
const mark = page.locator('button:has-text("Mark")').first();
if (await mark.count()) { await mark.click(); await page.waitForTimeout(600); await shot("app-exam-marked"); }

await ctx.close();
await browser.close();
writeFileSync(new URL("../explore-notes.txt", import.meta.url).pathname, notes.join("\n"));
console.log("EXPLORE_DONE");
