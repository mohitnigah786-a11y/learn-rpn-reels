// Landscape (1920x1080 @2x) capture v3 — verified DOM mechanics:
//   resume session → Q1 graded SATA (per-option analysis) → Q2 graded matrix → Q3 cloze.
//   Matrix radios are sr-only (JS .click()); page scrolls via document.scrollingElement.
// Usage: LEARNRPN_EMAIL=... LEARNRPN_PASS=... node scripts/capture-landscape-rationale.mjs
import { chromium } from "playwright";
import { mkdirSync } from "fs";

const EMAIL = process.env.LEARNRPN_EMAIL;
const PASS = process.env.LEARNRPN_PASS;
const BASE = process.env.LEARNRPN_URL || "https://learnrpn.com";
const SHOTS = new URL("../public/lscreens/", import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });

const shot = (page, name) =>
  page.screenshot({ path: `${SHOTS}${name}.png`, type: "png" });
const sleep = (ms) => page.waitForTimeout(ms);
const scrollTo = (page, y) =>
  page.evaluate((v) => { document.scrollingElement.scrollTop = v; }, y);
const pageH = (page) =>
  page.evaluate(() => document.scrollingElement.scrollHeight);

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 2,
});
const page = await ctx.newPage();

// --- Login ---
await page.goto(`${BASE}/sign-in`, { waitUntil: "networkidle" });
await page.locator('input[type="email"], input[name="email"]').first().fill(EMAIL);
await page.locator('input[type="password"]').first().fill(PASS);
await page.locator('button[type="submit"]').first().click();
await page.waitForURL(/dashboard|practice|learn/, { timeout: 15000 }).catch(() => {});
await page.waitForLoadState("networkidle");
await sleep(1500);
await shot(page, "l01-dashboard");

// --- Practice → Continue → Q1 graded SATA ---
await page.goto(`${BASE}/practice`, { waitUntil: "networkidle" });
await sleep(1000);
const cont = page.locator('a:has-text("Continue"), button:has-text("Continue")').first();
if (await cont.count()) await cont.click();
// options render as buttons containing "The client" — present in graded + unanswered states
await page.locator('article').first().waitFor({ state: "visible", timeout: 30000 });
await page.waitForLoadState("networkidle").catch(() => {});
await sleep(2000);
await scrollTo(page, 0);
await shot(page, "l02-q1-graded");

// rationale sections at measured scroll offsets
const sh1 = await pageH(page);
console.log("Q1 pageH", sh1);
for (const [i, y] of [Math.round(sh1 * 0.27), Math.round(sh1 * 0.53), sh1 - 1080].entries()) {
  await scrollTo(page, y);
  await sleep(700);
  await shot(page, `l03-q1-rat${i + 1}`);
}

// --- Next → Q2 graded matrix ---
await page.getByTestId("next-question-btn").click();
await page.locator('article').first().waitFor({ state: "visible", timeout: 20000 });
await sleep(1500);
await scrollTo(page, 0);
await shot(page, "l04-q2-graded");
await scrollTo(page, 560);
await sleep(600);
await shot(page, "l05-q2-rat");

// --- Next → Q3 cloze (unanswered) ---
await page.getByTestId("next-question-btn").click();
await page.locator('article').first().waitFor({ state: "visible", timeout: 20000 });
await sleep(1500);
await scrollTo(page, 0);
await shot(page, "l06-q3-cloze");

// --- Landing (logged out) ---
await ctx.clearCookies();
await page.goto(BASE, { waitUntil: "networkidle" });
await sleep(1500);
await shot(page, "l07-landing");

await browser.close();
console.log("DONE_LANDSCAPE");
