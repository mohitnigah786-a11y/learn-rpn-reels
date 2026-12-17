// Mobile question-flow capture: practice -> Continue -> unanswered question.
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
await sleep(900);

await page.goto("https://learnrpn.com/practice", { waitUntil: "networkidle" });
await sleep(800);
// Resume -> Continue lands on next unanswered question
await page.locator('a:has-text("Continue"), button:has-text("Continue")').first().click();
await page.waitForSelector('text=Check answer', { timeout: 15000 }).catch(() => {});
await sleep(1400);
await shot("m09-question");
await page.evaluate(() => window.scrollTo({ top: 480 }));
await sleep(400);
await shot("m10-question-lower");
await page.evaluate(() => window.scrollTo({ top: 0 }));
await sleep(400);

// dump option texts so I know what's on screen
const optTexts = await page.evaluate(() =>
  Array.from(document.querySelectorAll("main button, main [role=button]"))
    .map((b) => b.innerText.trim().slice(0, 90)).filter((t) => t.length > 25).slice(0, 8));
console.log("OPTIONS:", JSON.stringify(optTexts));

// vitals tab
await page.locator('[role="tab"]:has-text("Vital Signs"), button:has-text("Vital Signs")').first().click().catch(() => {});
await sleep(600);
await shot("m11-vitals");

// select first option (tap its row)
const o1 = page.locator('main button').filter({ hasText: /client|patient|nurse|find/i }).first();
if (await o1.count()) await o1.click().catch(() => {});
await sleep(500);
await shot("m12-selected");
// second option too (SATA)
const o2 = page.locator('main button').filter({ hasText: /client|patient|nurse|find/i }).nth(1);
if (await o2.count()) await o2.click().catch(() => {});
await sleep(400);
await shot("m12b-selected2");

// submit + rationale
await page.locator('button:has-text("Check answer")').first().click().catch(() => {});
await sleep(2400);
await shot("m13-graded");
for (const [n, y] of [["m14-rationale", 480], ["m15-rationale-lower", 1000], ["m15b-rationale-3", 1600]]) {
  await page.evaluate((yy) => window.scrollTo({ top: yy }), y);
  await sleep(450);
  await shot(n);
}

// tools drawer on mobile
const tools = page.locator('button:has-text("Tools"), button[aria-label*="tools" i]').first();
if (await tools.count()) {
  await tools.click().catch(() => {});
  await sleep(800);
  await shot("m20-tools");
}
await ctx.close();
await browser.close();
console.log("MQ_DONE");
