// Second pass: capture the answered/rationale state + marketing landing.
import { chromium } from "playwright";
import { mkdirSync } from "fs";

const EMAIL = process.env.LEARNRPN_EMAIL;
const PASS = process.env.LEARNRPN_PASS;
const BASE = process.env.LEARNRPN_URL || "https://learnrpn.com";
const SHOTS = new URL("../public/screens/", import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const shot = (n) => page.screenshot({ path: `${SHOTS}${n}.png`, type: "png" });
const sleep = (ms) => page.waitForTimeout(ms);

// Landing (logged out look) — open in fresh context later; first log in for app shots.
await page.goto(`${BASE}/sign-in`, { waitUntil: "networkidle" });
await page.locator('input[type="email"], input[name="email"]').first().fill(EMAIL);
await page.locator('input[type="password"]').first().fill(PASS);
await page.locator('button[type="submit"], button:has-text("Sign in")').first().click();
await page.waitForSelector('text=Welcome back', { timeout: 20000 }).catch(() => {});
await sleep(800);
await shot("02-dashboard"); // proper loaded dashboard

// Practice hub -> resume -> question
await page.goto(`${BASE}/practice`, { waitUntil: "networkidle" });
await page.waitForSelector('text=Pick up where you left off', { timeout: 15000 }).catch(() => {});
await sleep(500);
await page.locator('a:has-text("Continue"), button:has-text("Continue")').first().click();
await page.waitForSelector('text=Check answer', { timeout: 15000 }).catch(() => {});
await sleep(1000);
await shot("05-question");

// Select option C row (SATA) — click the option card, not the × button.
const optC = page.locator('text=The client is minimally responsive').first();
if (await optC.count()) await optC.click();
await sleep(600);
// Also select D for a multi-select look
const optD = page.locator('text=temperature of 100.9').first();
if (await optD.count()) await optD.click();
await sleep(600);
await shot("06-selected");

// Submit -> rationale
await page.locator('button:has-text("Check answer")').first().click();
await sleep(2500);
await shot("07-rationale");
await page.evaluate(() => window.scrollTo({ top: 600, behavior: "instant" }));
await sleep(400);
await shot("08-rationale-lower");

// Next question for variety
const next = page.locator('button:has-text("Next"), a:has-text("Next")').first();
if (await next.count()) { await next.click().catch(() => {}); await sleep(1500); await shot("13-question2"); }

// Review page
await page.goto(`${BASE}/review`, { waitUntil: "networkidle" }).catch(() => {});
await sleep(1200);
await shot("14-review");

// Notes page
await page.goto(`${BASE}/notes`, { waitUntil: "networkidle" }).catch(() => {});
await sleep(1200);
await shot("15-notes");

await ctx.close();

// Logged-out landing (fresh context)
const ctx2 = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
const p2 = await ctx2.newPage();
await p2.goto(BASE, { waitUntil: "networkidle" });
await sleep(1000);
await p2.screenshot({ path: `${SHOTS}12-landing.png`, type: "png" });
await p2.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
await sleep(500);
await p2.screenshot({ path: `${SHOTS}16-landing-features.png`, type: "png" });
await p2.evaluate(() => window.scrollTo({ top: 2200, behavior: "instant" }));
await sleep(500);
await p2.screenshot({ path: `${SHOTS}17-landing-lower.png`, type: "png" });
await ctx2.close();
await browser.close();
console.log("PASS2_DONE");
