// Capture interactive states at 2x PNG for video use.
import { chromium } from "playwright";
import { mkdirSync } from "fs";
const SHOTS = new URL("../public/screens/", import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const shot = (n) => page.screenshot({ path: `${SHOTS}${n}.png`, type: "png" });
const sleep = (ms) => page.waitForTimeout(ms);

await page.goto("https://learnrpn.com/sign-in", { waitUntil: "networkidle" });
await page.locator('input[type="email"]').first().fill(process.env.LEARNRPN_EMAIL);
await page.locator('input[type="password"]').first().fill(process.env.LEARNRPN_PASS);
await page.locator('button[type="submit"], button:has-text("Sign in")').first().click();
await page.waitForSelector('text=Welcome back', { timeout: 20000 }).catch(() => {});
await sleep(1000);

// Study/Review hub
await page.goto("https://learnrpn.com/study", { waitUntil: "networkidle" });
await sleep(1000);
await shot("22-study-hub");

// Question with vitals tab + tools drawer
await page.goto("https://learnrpn.com/practice", { waitUntil: "networkidle" });
await sleep(800);
await page.locator('a:has-text("Continue"), button:has-text("Continue")').first().click();
await page.waitForSelector('text=Check answer', { timeout: 15000 }).catch(() => {});
await sleep(900);
// vitals tab
await page.locator('[role="tab"]:has-text("Vital Signs"), button:has-text("Vital Signs")').first().click().catch(() => {});
await sleep(600);
await shot("23-question-vitals");
// cross out A and B
for (const L of ["A", "B"]) {
  await page.locator(`[data-testid="eliminate-${L}"], button[aria-label*="Cross out option ${L}"]`).first().click().catch(() => {});
  await sleep(300);
}
await shot("24-crossout");
// select C and D
await page.locator('text=The client is minimally responsive').first().click().catch(() => {});
await sleep(300);
await page.locator('text=temperature of 100.9').first().click().catch(() => {});
await sleep(400);
await shot("25-selected2");
// tools drawer - labs
await page.locator('button:has-text("Tools")').first().click();
await sleep(800);
await shot("26-tools-labs");
// calculator
await page.locator('button:has-text("Calculator")').first().click().catch(() => {});
await sleep(500);
await shot("27-tools-calc");
// review tab
await page.locator('button:has-text("Review")').first().click().catch(() => {});
await sleep(500);
await shot("28-tools-review");
// close tools, submit, rationale
await page.locator('button:has-text("Close tools"), button[aria-label*="Close"]').first().click().catch(() => {});
await sleep(400);
await page.locator('button:has-text("Check answer")').first().click();
await sleep(2200);
await shot("07-rationale");
await page.evaluate(() => window.scrollTo({ top: 620 }));
await sleep(400);
await shot("08-rationale-lower");

// mock exam + calculator inside exam
await page.goto("https://learnrpn.com/learn?mode=simulation", { waitUntil: "networkidle" });
await sleep(1400);
await shot("11-mockexam");
await page.locator('button:has-text("Calculator")').first().click().catch(() => {});
await sleep(600);
await shot("29-exam-calc");

await ctx.close();
await browser.close();
console.log("STATES_DONE");
