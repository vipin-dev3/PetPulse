/**
 * Reproducible Demo Screenshot Generator for PetPulse
 *
 * Usage:
 *   npm run build
 *   npm run screenshots
 *
 * Optional env override:
 *   PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/path/to/chrome
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright-core';

const PREVIEW_PORT = 4173;
const PREVIEW_URL = `http://127.0.0.1:${PREVIEW_PORT}/`;
const OUT_DIR = path.resolve('docs/screenshots');

function findCachedChromium() {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  }

  const cacheRoots = [
    path.join(process.env.LOCALAPPDATA || '', 'ms-playwright'),
    path.join(os.homedir(), '.cache', 'ms-playwright'),
    path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright'),
  ];

  for (const root of cacheRoots) {
    if (!root || !fs.existsSync(root)) continue;
    const entries = fs
      .readdirSync(root)
      .filter((d) => d.startsWith('chromium-'))
      .sort()
      .reverse();

    for (const dir of entries) {
      const candidates = [
        path.join(root, dir, 'chrome-win64', 'chrome.exe'),
        path.join(root, dir, 'chrome-win', 'chrome.exe'),
        path.join(root, dir, 'chrome-linux', 'chrome'),
        path.join(root, dir, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate)) return candidate;
      }
    }
  }

  return undefined;
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

async function main() {
  if (!fs.existsSync(path.resolve('dist/index.html'))) {
    throw new Error('dist/index.html not found. Run "npm run build" before "npm run screenshots".');
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const viteBin = path.resolve('node_modules/vite/bin/vite.js');
  const server = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(PREVIEW_PORT), '--strictPort'], {
    stdio: 'ignore',
    detached: false,
  });

  let browser;
  try {
    await waitForServer(PREVIEW_URL);
    const executablePath = findCachedChromium();
    browser = await chromium.launch({
      ...(executablePath ? { executablePath } : {}),
      headless: true,
    });

    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    await page.goto(PREVIEW_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    // 1. Dashboard Overview
    await page.screenshot({ path: path.join(OUT_DIR, 'dashboard.png'), fullPage: false });
    console.log('Captured docs/screenshots/dashboard.png');

    // 2. Digital ID Pass Modal
    await page.getByRole('button', { name: /Digital ID Pass/i }).click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, 'digital-id-pass.png'), fullPage: false });
    console.log('Captured docs/screenshots/digital-id-pass.png');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);

    // 3. Daily Care & Routine Hub
    await page.getByRole('button', { name: /Daily Care & Routine/i }).click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, 'daily-routine.png'), fullPage: false });
    console.log('Captured docs/screenshots/daily-routine.png');

    // 4. Nutrition & Triage
    await page.getByRole('button', { name: /Nutrition & Triage/i }).click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, 'nutrition-triage.png'), fullPage: false });
    console.log('Captured docs/screenshots/nutrition-triage.png');

    // 5. Health & Weight Analytics
    await page.getByRole('button', { name: /Health & Weight Charts/i }).click();
    await page.waitForTimeout(1600);
    await page.screenshot({ path: path.join(OUT_DIR, 'analytics.png'), fullPage: false });
    console.log('Captured docs/screenshots/analytics.png');
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
