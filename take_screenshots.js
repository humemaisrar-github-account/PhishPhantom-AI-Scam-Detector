const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const screenshotsDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  console.log('Navigating to app...');
  await page.goto('http://localhost:3003/', { waitUntil: 'networkidle' });

  // 1. Hero & Homepage
  console.log('Taking screenshot 1: Homepage');
  await page.screenshot({ path: path.join(screenshotsDir, '01_homepage.png'), fullPage: false });

  // 2. Scroll to Scanner
  console.log('Scrolling to scanner...');
  await page.locator('#scanner').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  console.log('Taking screenshot 2: Scanner');
  await page.screenshot({ path: path.join(screenshotsDir, '02_scanner.png'), fullPage: false });

  // 3. Click sample message
  console.log('Clicking sample message...');
  const sampleBtn = page.locator('button').filter({ hasText: 'Urgent Bank Alert' }).first();
  if (await sampleBtn.count() > 0) {
    await sampleBtn.click();
    await page.waitForTimeout(500);
  }
  console.log('Taking screenshot 3: Sample loaded');
  await page.screenshot({ path: path.join(screenshotsDir, '03_sample_loaded.png'), fullPage: false });

  // 4. Click Scan for threats
  console.log('Clicking scan button...');
  const scanBtn = page.locator('button', { hasText: 'Scan for threats' });
  await scanBtn.click();

  // Wait for report to appear
  console.log('Waiting for scan report...');
  await page.waitForSelector('#report', { timeout: 10000 });
  await page.waitForTimeout(800);

  console.log('Taking screenshot 4: Scan Report Result');
  await page.screenshot({ path: path.join(screenshotsDir, '04_scan_report.png'), fullPage: false });

  // 5. Scroll to Archives
  console.log('Scrolling to archives...');
  await page.locator('#archives').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  console.log('Taking screenshot 5: Haunted Archives');
  await page.screenshot({ path: path.join(screenshotsDir, '05_archives.png'), fullPage: false });

  // 6. Scroll to Survival Guide
  console.log('Scrolling to survival guide...');
  await page.locator('#survival').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  console.log('Taking screenshot 6: Survival Guide');
  await page.screenshot({ path: path.join(screenshotsDir, '06_survival_guide.png'), fullPage: false });

  await browser.close();
  console.log('All screenshots captured successfully in /screenshots folder!');
})();
