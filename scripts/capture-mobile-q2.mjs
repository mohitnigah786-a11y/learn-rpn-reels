// Mobile: go to question 2 (unanswered), answer it, capture graded + pearl.
import { chromium } from "playwright";
import { mkdirSync } from "fs";
const SHOTS = new URL("../public/mscreens/", import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const shot = (n) => page.screenshot({ path: `${SHOTS}${n}.png`, type: "png" });
const sleep = (ms) => page.waitForTimeout(ms);

await page.goto("https://learnrpn.com/sign-in", { waitUntil: "networkidle" });
await page.locator('input[type="email"]').first().fill(process.env.LEARNRPN_EMAIL);
await page.locator('input[type="password"]').first().fill(process.env.LEARNRPN_PASS);
await page.locator('button[type="submit"], button:has-text("Sign in")').first().click();
await page.waitForSelector('text=Welcome back', { timeout: 20000 }).catch(() => {});
await sleep(800);

await page.goto("https://learnrpn.com/practice", { waitUntil: "networkidle" });
await sleep(700);
await page.locator('a:has-text("Continue"), button:has-text("Continue")').first().click();
await sleep(1500);
// Q1 is graded -> Next to Q2
await page.locator('button:has-text("Next"), a:has-text("Next")').first().click().catch(() => {});
await sleep(1600);
await shot("m21-q2");
await page.evaluate(() => window.scrollTo({ top: 460 }));
await sleep(400);
await shot("m22-q2-lower");
await page.evaluate(() => window.scrollTo({ top: 0 }));
await sleep(300);

// tap first two option rows by letter badge text pattern
const rows = page.locator('main button').filter({ hasText: /^[A-E]\s/ });
const n = await rows.count();
console.log("ROWS:", n);
if (n >= 2) { await rows.nth(0).click(); await sleep(400); await rows.nth(1).click(); await sleep(400); }
await shot("m23-q2-selected");
await page.locator('button:has-text("Check answer"), button:has-text("Submit")').first().click().catch(() => {});
await sleep(2400);
await shot("m24-q2-graded");
// scroll down for pearl + analysis
for (const [nm, y] of [["m25-pearl", 500], ["m26-analysis", 1050], ["m27-analysis2", 1650], ["m28-analysis3", 2200]]) {
  await page.evaluate((yy) => window.scrollTo({ top: yy }), y);
  await sleep(450);
  await shot(nm);
}
await ctx.close();
await browser.close();
console.log("Q2_DONE");
