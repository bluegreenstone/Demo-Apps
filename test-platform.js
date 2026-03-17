const puppeteer = require('puppeteer');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = __dirname;
const MANIFEST_PATH = path.join(ROOT, 'manifest.json');
const results = [];
let totalPassed = 0, totalFailed = 0;

function assert(condition, testName, details = '') {
  const pass = !!condition;
  results.push({ pass, test: testName, message: pass ? 'PASS' : `FAIL${details ? ': ' + details : ''}` });
  if (pass) totalPassed++; else totalFailed++;
  // Print immediately for debugging
  console.log(`  ${pass ? '\u2705' : '\u274C'} ${testName}`);
}

const server = http.createServer((req, res) => {
  let fp = path.join(ROOT, decodeURIComponent(req.url === '/' ? '/index.html' : req.url));
  if (!fs.existsSync(fp)) { res.writeHead(404); res.end(); return; }
  if (fs.statSync(fp).isDirectory()) fp = path.join(fp, 'index.html');
  const types = {'.html':'text/html','.js':'application/javascript','.json':'application/json','.md':'text/plain'};
  res.writeHead(200, {'Content-Type': types[path.extname(fp)] || 'text/plain'});
  fs.createReadStream(fp).pipe(res);
});

async function runTest(name, fn) {
  try { await fn(); }
  catch (e) { assert(false, name, `Error: ${e.message}`); }
}

const wait = ms => new Promise(r => setTimeout(r, ms));

// Use page.evaluate for clicks that may trigger iframe loads
function evalClick(page, selector) {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (el) el.click();
  }, selector);
}

// ============================================================
// PART 1: Manifest Generator Tests
// ============================================================
function testManifestGenerator() {
  console.log('\n--- Manifest Generator Tests ---\n');
  assert(fs.existsSync(path.join(ROOT, 'generate-manifest.js')), 'T-M1 generate-manifest.js exists');
  try {
    const output = execSync('node generate-manifest.js', { cwd: ROOT, encoding: 'utf-8' });
    assert(/manifest generated/i.test(output), 'T-M2 Generator runs');
  } catch (e) { assert(false, 'T-M2 Generator runs', e.message); return; }
  assert(fs.existsSync(MANIFEST_PATH), 'T-M3 manifest.json exists');
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'));
  assert(manifest.generated, 'T-M4 Has timestamp');
  assert(Array.isArray(manifest.apps), 'T-M5 Has apps array');
  assert(manifest.apps.length === 6, 'T-M6 6 apps');
  const ids = manifest.apps.map(a => a.id);
  for (const id of ['flashcards','language-learning','pomodoro-timer','sleep-tracker','touch-typing','trivia-game']) {
    assert(ids.includes(id), `T-M7 "${id}" present`);
  }
  manifest.apps.forEach(app => {
    assert(app.name, `T-M8 ${app.id} has name`);
    assert(app.versions.length > 0, `T-M9 ${app.id} has versions`);
  });
  const ev = { flashcards:3, 'language-learning':3, 'pomodoro-timer':3, 'sleep-tracker':3, 'touch-typing':2, 'trivia-game':2 };
  Object.entries(ev).forEach(([id,c]) => {
    assert(manifest.apps.find(a=>a.id===id).versions.length === c, `T-M10 ${id} has ${c} versions`);
  });
  manifest.apps.forEach(app => app.versions.forEach(v => {
    assert(fs.existsSync(path.join(ROOT, v.entryPoint)), `T-M11 ${app.id}/${v.id} entryPoint exists`);
  }));
  manifest.apps.forEach(app => Object.entries(app.metadata).forEach(([k,p]) => {
    assert(fs.existsSync(path.join(ROOT, p)), `T-M12 ${app.id} meta "${k}" exists`);
  }));
  const fc = manifest.apps.find(a=>a.id==='flashcards');
  for (const k of ['learning-spec','prd','prompts-learner','instructor-guide']) assert(fc.metadata[k], `T-M13 FC has ${k}`);
  const pm = manifest.apps.find(a=>a.id==='pomodoro-timer');
  for (const k of ['spec','prompt-log']) assert(pm.metadata[k], `T-M14 Pom has ${k}`);
  const before = JSON.stringify(JSON.parse(fs.readFileSync(MANIFEST_PATH,'utf-8')).apps);
  execSync('node generate-manifest.js', { cwd: ROOT });
  const after = JSON.stringify(JSON.parse(fs.readFileSync(MANIFEST_PATH,'utf-8')).apps);
  assert(before === after, 'T-M15 Idempotent');
}

// ============================================================
// PART 2: UI Tests
// ============================================================
(async () => {
  testManifestGenerator();
  console.log('\n--- Platform UI Tests ---\n');
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;

  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'], protocolTimeout: 60000 });
  const page = await browser.newPage();
  page.setDefaultTimeout(10000);
  await page.setViewport({ width: 1280, height: 800 });

  try {
    await page.goto(`http://localhost:${port}`, { waitUntil: 'domcontentloaded', timeout: 10000 });
    await page.waitForFunction(() => document.querySelectorAll('[data-testid="app-item"]').length > 0, { timeout: 10000 });

    // T1: Page title
    await runTest('T-UI-1 Page title', async () => {
      const t = await page.title();
      assert(t === 'FITA Course Apps', 'T-UI-1 Page title');
    });

    // T2: Sidebar apps
    await runTest('T-UI-2 Sidebar', async () => {
      const count = await page.$$eval('[data-testid="app-item"]', els => els.length);
      assert(count === 6, 'T-UI-2 Sidebar has 6 apps');
    });

    // T3: App IDs
    await runTest('T-UI-3 App IDs', async () => {
      const ids = await page.$$eval('[data-testid="app-item"]', els => els.map(e => e.getAttribute('data-app')));
      for (const id of ['flashcards', 'language-learning', 'pomodoro-timer', 'sleep-tracker', 'touch-typing', 'trivia-game']) {
        assert(ids.includes(id), `T-UI-3 "${id}" in sidebar`);
      }
    });

    // T4: Badges
    await runTest('T-UI-4 Badges', async () => {
      const badges = await page.$$eval('[data-testid="app-item"] .badge', els =>
        els.map(e => ({ app: e.closest('[data-app]').getAttribute('data-app'), n: e.textContent.trim() })));
      assert(badges.find(b => b.app === 'flashcards')?.n === '3', 'T-UI-4a Flashcards=3');
      assert(badges.find(b => b.app === 'touch-typing')?.n === '2', 'T-UI-4b TouchTyping=2');
    });

    // T5: Empty state
    await runTest('T-UI-5 Empty state', async () => {
      const vis = await page.$eval('#empty-state', el => getComputedStyle(el).display !== 'none');
      assert(vis, 'T-UI-5 Empty state visible');
    });

    // T6: Core elements
    await runTest('T-UI-6 Elements', async () => {
      assert(await page.$('[data-testid="preview-btn"]'), 'T-UI-6a Preview btn');
      assert(await page.$('[data-testid="docs-btn"]'), 'T-UI-6b Docs btn');
      assert(await page.$('[data-testid="sidebar"]'), 'T-UI-6c Sidebar');
      assert(await page.$('[data-testid="preview-frame"]'), 'T-UI-6d Frame');
      assert(await page.$('[data-testid="loading-spinner"]'), 'T-UI-6e Spinner');
    });

    // T7: Click flashcards
    await runTest('T-UI-7 Click app', async () => {
      await evalClick(page, '[data-testid="app-item"][data-app="flashcards"]');
      await wait(300);
      const t = await page.$eval('[data-testid="app-title"]', el => el.textContent);
      assert(t === 'Flashcards', 'T-UI-7 Title=Flashcards');
    });

    // T8: Version tabs
    await runTest('T-UI-8 Version tabs', async () => {
      const tabs = await page.$$eval('[data-testid="version-tab"]', els => els.map(e => e.getAttribute('data-version')));
      assert(tabs.length === 3, 'T-UI-8a 3 tabs');
      assert(tabs.includes('v1') && tabs.includes('v3'), 'T-UI-8b v1+v3');
    });

    // T9: Latest version
    await runTest('T-UI-9 Latest version', async () => {
      const v = await page.$eval('[data-testid="version-tab"].active', el => el.getAttribute('data-version'));
      assert(v === 'v3', 'T-UI-9 v3 active');
    });

    // T10: Active sidebar
    await runTest('T-UI-10 Active sidebar', async () => {
      const a = await page.$eval('[data-testid="app-item"].active', el => el.getAttribute('data-app'));
      assert(a === 'flashcards', 'T-UI-10 flashcards active');
    });

    // T11: Frame src
    await runTest('T-UI-11 Frame src', async () => {
      const src = await page.$eval('[data-testid="preview-frame"]', el => el.getAttribute('src'));
      assert(src?.includes('flashcards/v3'), 'T-UI-11 src=flashcards/v3');
    });

    // T12: Preview visible
    await runTest('T-UI-12 Preview visible', async () => {
      const vis = await page.$eval('[data-testid="preview-frame"]', el => getComputedStyle(el).display !== 'none');
      assert(vis, 'T-UI-12a Frame visible');
      const docs = await page.$eval('[data-testid="docs-viewer"]', el => el.classList.contains('active'));
      assert(!docs, 'T-UI-12b Docs hidden');
    });

    // T13: Switch version
    await runTest('T-UI-13 Switch version', async () => {
      await evalClick(page, '[data-testid="version-tab"][data-version="v1"]');
      await wait(300);
      const v = await page.$eval('[data-testid="version-tab"].active', el => el.getAttribute('data-version'));
      assert(v === 'v1', 'T-UI-13a v1 active');
      const src = await page.$eval('[data-testid="preview-frame"]', el => el.getAttribute('src'));
      assert(src?.includes('v1'), 'T-UI-13b src=v1');
    });

    // T14: Switch to Docs
    await runTest('T-UI-14 Docs mode', async () => {
      await evalClick(page, '[data-testid="docs-btn"]');
      await wait(300);
      const active = await page.$eval('[data-testid="docs-viewer"]', el => el.classList.contains('active'));
      assert(active, 'T-UI-14a Docs active');
      const hidden = await page.$eval('[data-testid="preview-frame"]', el => getComputedStyle(el).display === 'none');
      assert(hidden, 'T-UI-14b Frame hidden');
    });

    // T15: Doc nav items
    await runTest('T-UI-15 Doc nav', async () => {
      const files = await page.$$eval('[data-testid="doc-item"]', els => els.map(e => e.getAttribute('data-file')));
      assert(files.length > 0, 'T-UI-15a Has items');
      assert(files.includes('prd'), 'T-UI-15b PRD');
      assert(files.includes('learning-spec'), 'T-UI-15c Spec');
      assert(files.includes('build-log'), 'T-UI-15d BuildLog');
    });

    // T16: Doc content loads
    await runTest('T-UI-16 Doc loads', async () => {
      await page.waitForFunction(() => document.getElementById('doc-content-inner')?.innerHTML.length > 10, { timeout: 5000 });
      assert(true, 'T-UI-16 Content loaded');
    });

    // T17: Click PRD
    await runTest('T-UI-17 Click PRD', async () => {
      await evalClick(page, '[data-testid="doc-item"][data-file="prd"]');
      await wait(500);
      await page.waitForFunction(() => document.getElementById('doc-content-inner')?.textContent.length > 50, { timeout: 5000 });
      assert(true, 'T-UI-17 PRD loaded');
    });

    // T18: JSON rendering
    await runTest('T-UI-18 JSON render', async () => {
      await evalClick(page, '[data-testid="doc-item"][data-file="learning-spec"]');
      await wait(500);
      await page.waitForFunction(() => document.getElementById('doc-content-inner')?.querySelector('pre'), { timeout: 5000 });
      assert(true, 'T-UI-18 JSON in <pre>');
    });

    // T19: Hash routing
    await runTest('T-UI-19 Hash', async () => {
      const h = await page.evaluate(() => window.location.hash);
      assert(h.includes('app=flashcards'), 'T-UI-19a app=flashcards');
      assert(h.includes('view=docs'), 'T-UI-19b view=docs');
    });

    // T20: Hash navigation
    await runTest('T-UI-20 Hash nav', async () => {
      await page.evaluate(() => { window.location.hash = '#app=pomodoro-timer&v=v2&view=docs'; });
      await wait(500);
      const t = await page.$eval('[data-testid="app-title"]', el => el.textContent);
      assert(t === 'Pomodoro Timer', 'T-UI-20a Title');
      const v = await page.$eval('[data-testid="version-tab"].active', el => el.getAttribute('data-version'));
      assert(v === 'v2', 'T-UI-20b v2');
    });

    // T21: Switch app
    await runTest('T-UI-21 Switch app', async () => {
      await evalClick(page, '[data-testid="app-item"][data-app="touch-typing"]');
      await wait(300);
      const t = await page.$eval('[data-testid="app-title"]', el => el.textContent);
      assert(t === 'Touch Typing', 'T-UI-21a Title');
      const tabs = await page.$$eval('[data-testid="version-tab"]', els => els.length);
      assert(tabs === 2, 'T-UI-21b 2 tabs');
    });

    // T22: Pomodoro docs
    await runTest('T-UI-22 Pomodoro docs', async () => {
      await page.evaluate(() => { window.location.hash = '#app=pomodoro-timer&v=v3&view=docs'; });
      await wait(500);
      const files = await page.$$eval('[data-testid="doc-item"]', els => els.map(e => e.getAttribute('data-file')));
      assert(files.includes('spec'), 'T-UI-22a spec');
      assert(files.includes('prompt-log'), 'T-UI-22b prompt-log');
    });

    // T23: Preview toggle
    await runTest('T-UI-23 Preview toggle', async () => {
      await evalClick(page, '[data-testid="preview-btn"]');
      await wait(200);
      const vis = await page.$eval('[data-testid="preview-frame"]', el => getComputedStyle(el).display !== 'none');
      assert(vis, 'T-UI-23 Frame visible');
    });

    // T24: Label formatting
    await runTest('T-UI-24 Labels', async () => {
      await page.evaluate(() => { window.location.hash = '#app=flashcards&v=v1&view=docs'; });
      await wait(500);
      const labels = await page.$$eval('[data-testid="doc-item"]', els => els.map(e => e.textContent));
      assert(labels.includes('PRD'), 'T-UI-24a PRD');
      assert(labels.includes('Learning Spec'), 'T-UI-24b Learning Spec');
      assert(labels.includes('Build Log'), 'T-UI-24c Build Log');
    });

    // T25: Markdown rendering
    await runTest('T-UI-25 Markdown', async () => {
      await evalClick(page, '[data-testid="doc-item"][data-file="prd"]');
      await page.waitForFunction(() => document.getElementById('doc-content-inner')?.querySelector('h1, h2, h3'), { timeout: 5000 });
      const hasH = await page.$eval('#doc-content-inner', el => !!el.querySelector('h1, h2, h3'));
      assert(hasH, 'T-UI-25a Headings');
      const hasL = await page.$eval('#doc-content-inner', el => !!el.querySelector('ul, ol'));
      assert(hasL, 'T-UI-25b Lists');
    });

    // T26: Empty state hidden
    await runTest('T-UI-26 Empty hidden', async () => {
      const h = await page.$eval('#empty-state', el => getComputedStyle(el).display === 'none');
      assert(h, 'T-UI-26 Hidden');
    });

    // T27: Mobile
    await runTest('T-UI-27 Mobile', async () => {
      assert(await page.$('[data-testid="mobile-menu-btn"]'), 'T-UI-27 Menu btn');
    });

    // T28: Mobile responsive
    await runTest('T-UI-28 Responsive', async () => {
      await page.setViewport({ width: 400, height: 800 });
      await wait(200);
      const fixed = await page.$eval('[data-testid="sidebar"]', el => getComputedStyle(el).position === 'fixed');
      assert(fixed, 'T-UI-28a Fixed on mobile');

      await page.evaluate(() => document.querySelector('[data-testid="mobile-menu-btn"]').click());
      await wait(200);
      const open = await page.$eval('[data-testid="sidebar"]', el => el.classList.contains('open'));
      assert(open, 'T-UI-28b Opens');

      await page.evaluate(() => document.getElementById('overlay').click());
      await wait(200);
      const closed = await page.$eval('[data-testid="sidebar"]', el => !el.classList.contains('open'));
      assert(closed, 'T-UI-28c Closes');
      await page.setViewport({ width: 1280, height: 800 });
    });

    // T29: Sandbox
    await runTest('T-UI-29 Sandbox', async () => {
      const sb = await page.$eval('[data-testid="preview-frame"]', el => el.getAttribute('sandbox'));
      assert(sb?.includes('allow-scripts'), 'T-UI-29 allow-scripts');
    });

    // T30: Version switch updates hash
    await runTest('T-UI-30 Version hash', async () => {
      await page.evaluate(() => { window.location.hash = '#app=flashcards&v=v1&view=docs'; });
      await wait(300);
      await evalClick(page, '[data-testid="version-tab"][data-version="v2"]');
      await wait(300);
      const h = await page.evaluate(() => window.location.hash);
      assert(h.includes('v=v2'), 'T-UI-30 v=v2 in hash');
    });

  } finally {
    await browser.close();
    server.close();
  }

  // Summary
  console.log(`\n${'='.repeat(60)}`);
  console.log(`PLATFORM TEST RESULTS: ${totalPassed} passed, ${totalFailed} failed, ${results.length} total`);
  console.log('='.repeat(60));
  if (totalFailed > 0) {
    results.filter(r => !r.pass).forEach(r => console.log(`  \u274C ${r.test} \u2014 ${r.message}`));
  }
  process.exit(totalFailed > 0 ? 1 : 0);
})().catch(e => { console.error('FATAL:', e.message); process.exit(1); });
