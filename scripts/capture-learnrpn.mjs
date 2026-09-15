// Capture LearnRPN app screens + a recorded walkthrough for reel production.
// Usage: LEARNRPN_EMAIL=... LEARNRPN_PASS=... node scripts/capture-learnrpn.mjs
// Outputs: recordings/*.webm (screen video), public/screens/*.png (still frames)
import { chromium } from "playwright";
import { mkdirSync } from "fs";

const EMAIL = process.env.LEARNRPN_EMAIL;
const PASS = process.env.LEARNRPN_PASS;
const BASE = process.env.LEARNRPN_URL || "https://learnrpn.com";
const OUT = new URL("../recordings/", import.meta.url).pathname;
const SHOTS = new URL("../public/screens/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
mkdirSync(SHOTS, { recursive: true });

const shot = (page, name) =>
  page.screenshot({ path: `${SHOTS}${name}.png`, type: "png" });

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({
  viewport: { width: 1600, height: 1000 },
  recordVideo: { dir: OUT, size: { width: 1600, height: 1000 } },
  deviceScaleFactor: 2,
});
const page = await ctx.newPage();
const sleep = (ms) => page.waitForTimeout(ms);

// --- Login ---
await page.goto(`${BASE}/sign-in`, { waitUntil: "networkidle" });
await shot(page, "01-signin");
await page.locator('input[type="email"], input[name="email"], input[autocomplete="email"]').first().fill(EMAIL);
await page.locator('input[type="password"]').first().fill(PASS);
await page.locator('button[type="submit"], button:has-text("Sign in"), button:has-text("Log in")').first().click();
await page.waitForURL(/dashboard|practice|learn/, { timeout: 15000 }).catch(() => {});
await page.waitForLoadState("networkidle");
await sleep(1200);
await shot(page, "02-dashboard");

// --- Dashboard scroll capture (top + lower sections) ---
await page.evaluate(() => window.scrollTo({ top: 700, behavior: "smooth" }));
await sleep(900);
await shot(page, "03-dashboard-lower");
await page.evaluate(() => window.scrollTo({ top: 0 }));
await sleep(500);

// --- Practice / question flow ---
await page.goto(`${BASE}/practice`, { waitUntil: "networkidle" });
await sleep(800);
await shot(page, "04-practice-hub");
const cont = page.locator('a:has-text("Continue"), button:has-text("Continue"), a:has-text("Start")').first();
if (await cont.count()) {
  await cont.click();
  await page.waitForLoadState("networkidle");
  await sleep(1500);
}
await shot(page, "05-question");

// Answer: click first option (SATA or single), then submit
const opt = page.locator('div:has(> [class*="letter"], [class*="option"]) , li:has-text("The client") , [role="option"], label:has-text("The client")').first();
const optBtn = page.locator('button:has-text("The client"), li:has-text("The client"), label:has-text("The client")').first();
if (await optBtn.count()) await optBtn.click();
await sleep(700);
await shot(page, "06-selected");
const check = page.locator('button:has-text("Check answer"), button:has-text("Submit"), button:has-text("Check")').first();
if (await check.count()) await check.click();
await sleep(1600);
await shot(page, "07-rationale");
// scroll to capture full rationale
await page.evaluate(() => window.scrollTo({ top: 500, behavior: "smooth" }));
await sleep(800);
await shot(page, "08-rationale-lower");

// --- Flashcards ---
await page.goto(`${BASE}/flashcards`, { waitUntil: "networkidle" });
await sleep(1200);
await shot(page, "09-flashcards");
const card = page.locator('main [class*="card"], main button, main a').first();
if (await card.count()) { await card.click().catch(() => {}); await sleep(900); await shot(page, "10-flashcard-flip"); }

// --- Mock exam / simulation ---
await page.goto(`${BASE}/learn?mode=simulation`, { waitUntil: "networkidle" });
await sleep(1200);
await shot(page, "11-mockexam");

// --- Landing (logged-out look, still signed in is fine) ---
await page.goto(BASE, { waitUntil: "networkidle" });
await sleep(1000);
await shot(page, "12-landing");

await ctx.close(); // flushes video
await browser.close();
console.log("CAPTURE_DONE");
