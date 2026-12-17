// Mobile-viewport capture: 390x844 @3x — legible UI for 9:16 reels.
import { chromium } from "playwright";
import { mkdirSync } from "fs";
const SHOTS = new URL("../public/mscreens/", import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true, hasTouch: true,
});
const page = await ctx.newPage();
const shot = (n) => page.screenshot({ path: `${SHOTS}${n}.png`, type: "png" });
const sleep = (ms) => page.waitForTimeout(ms);

// ---- Logged-out marketing ----
const pub = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const pp = await pub.newPage();
await pp.goto("https://learnrpn.com", { waitUntil: "networkidle" });
await pp.waitForTimeout(900);
await pp.screenshot({ path: `${SHOTS}m01-landing.png` });
for (const [n, sel] of [["m02-cat", "#simulator"], ["m03-features", "#features"], ["m04-pricing", "#pricing"]]) {
  const el = pp.locator(sel).first();
  if (await el.count()) { await el.scrollIntoViewIfNeeded(); await pp.waitForTimeout(700); await pp.screenshot({ path: `${SHOTS}${n}.png` }); }
}
await pub.close();

// ---- Login ----
await page.goto("https://learnrpn.com/sign-in", { waitUntil: "networkidle" });
await page.locator('input[type="email"]').first().fill(process.env.LEARNRPN_EMAIL);
await page.locator('input[type="password"]').first().fill(process.env.LEARNRPN_PASS);
await page.locator('button[type="submit"], button:has-text("Sign in")').first().click();
await page.waitForSelector('text=Welcome back', { timeout: 20000 }).catch(() => {});
await sleep(1200);
await shot("m05-dashboard");
await page.evaluate(() => window.scrollTo({ top: 750 }));
await sleep(500);
await shot("m06-dashboard-lower");
await page.evaluate(() => window.scrollTo({ top: 1500 }));
await sleep(500);
await shot("m07-dashboard-lower2");

// ---- New practice session (fresh unanswered question) ----
await page.goto("https://learnrpn.com/practice", { waitUntil: "networkidle" });
await sleep(900);
await shot("m08-practice-hub");
const startNew = page.locator('a:has-text("New"), button:has-text("New"), a:has-text("Start")').first();
if (await startNew.count()) await startNew.click().catch(() => {});
await page.waitForSelector('text=Check answer', { timeout: 15000 }).catch(() => {});
await sleep(1200);
await shot("m09-question");
// scenario/exhibit area scroll
await page.evaluate(() => window.scrollTo({ top: 500 }));
await sleep(400);
await shot("m10-question-lower");
await page.evaluate(() => window.scrollTo({ top: 0 }));
await sleep(300);
// vitals tab
await page.locator('[role="tab"]:has-text("Vital Signs"), button:has-text("Vital Signs")').first().click().catch(() => {});
await sleep(600);
await shot("m11-vitals");
// back to notes, select an option
await page.locator('[role="tab"]:has-text("Nurses"), button:has-text("Nurses")').first().click().catch(() => {});
await sleep(300);
// click first option row (whatever it is)
const opt = page.locator('main button:has-text("The client"), main [role="button"]:has-text("client")').first();
if (await opt.count()) await opt.click().catch(() => {});
await sleep(500);
await shot("m12-selected");
// submit
await page.locator('button:has-text("Check answer")').first().click().catch(() => {});
await sleep(2200);
await shot("m13-graded");
await page.evaluate(() => window.scrollTo({ top: 550 }));
await sleep(400);
await shot("m14-rationale");
await page.evaluate(() => window.scrollTo({ top: 1100 }));
await sleep(400);
await shot("m15-rationale-lower");

// ---- Study / Review hub ----
await page.goto("https://learnrpn.com/study", { waitUntil: "networkidle" });
await sleep(1000);
await shot("m16-study");

// ---- Mock exam ----
await page.goto("https://learnrpn.com/learn?mode=simulation", { waitUntil: "networkidle" });
await sleep(1500);
await shot("m17-mockexam");

// ---- Notes + Settings ----
await page.goto("https://learnrpn.com/notes", { waitUntil: "networkidle" });
await sleep(1000);
await shot("m18-notes");
await page.goto("https://learnrpn.com/settings", { waitUntil: "networkidle" });
await sleep(1000);
await shot("m19-settings");

await ctx.close();
await browser.close();
console.log("MOBILE_DONE");
