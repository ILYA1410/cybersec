'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const vm = require('node:vm');
const { chromium } = require(process.env.CYBERSEC_PLAYWRIGHT || 'playwright');

const root = path.resolve(__dirname, '..');
const web = path.join(root, 'web');
const output = path.join(root, '.verify');
const content = ['missions.js', 'missions.en.js'].map(file => fs.readFileSync(path.join(web, file), 'utf8'));
const courses = JSON.parse(vm.runInNewContext(content.join('\n') + '\nJSON.stringify(courses)'));
const missions = courses.en.missions;
const selectors = {
  submit: '[data-action="submit"]',
  choice: index => `[data-choice="${index}"]`,
  sort: (index, value) => `[data-sort="${index}"][data-value="${value}"]`
};

async function verifyTheme(page) {
  const fonts = await page.evaluate(async () => {
    const load = async name => (await document.fonts.load(`600 18px "${name}"`, 'CyberSec АБВ')).map(font => font.status);
    return Promise.all([load('Tektur'), load('Golos Text')]);
  });
  assert.deepEqual(fonts, [['loaded'], ['loaded']]);
  assert.doesNotMatch(await page.locator('.hero').textContent(), /щит начинается|тренировочный центр/i);
  assert.match(await page.locator('.hero').evaluate(element => getComputedStyle(element, '::before').backgroundImage), /shield\.webp/);
  const backdrop = await page.locator('.workspace').evaluate(element => getComputedStyle(element).backgroundImage);
  assert.match(backdrop, /honeycomb\.svg/);
  assert.doesNotMatch(backdrop, /gradient/);
  for (const selector of ['.hero', '.hero .button', '.mission-card', '.tile-icon']) {
    const shape = await page.locator(selector).first().evaluate(element => getComputedStyle(element).clipPath);
    assert.match(shape, /^polygon\(/);
    assert.equal((shape.match(/,/g) ?? []).length, 7);
  }
}

async function openMission(page, id) {
  await page.locator('#nav [data-page=missions]').click();
  await page.locator('[data-category=all]').click();
  await page.locator(`[data-mission="${id}"]`).click();
}

async function solve(page, play, expected = 'Mission complete') {
  if (play.type === 'inspect') {
    for (const [index, [, correct]] of play.clues.entries()) {
      if (correct) await page.locator(selectors.choice(index)).click();
    }
  } else if (play.type === 'sort') {
    for (const [index, [, value]] of play.items.entries()) {
      await page.locator(selectors.sort(index, value)).click();
    }
  } else if (play.type === 'order') {
    const order = play.items.map(([, position], index) => ({ index, position }));
    for (let target = 1; target <= order.length; target++) {
      let current = order.findIndex(item => item.position === target);
      while (current > target - 1) {
        await page.locator(`[data-item="${order[current].index}"][data-move="-1"]`).click();
        [order[current - 1], order[current]] = [order[current], order[current - 1]];
        current--;
      }
    }
  } else {
    await page.locator(selectors.choice(play.options.findIndex(([, correct]) => correct))).click();
  }
  await page.locator(selectors.submit).click();
  assert.equal(await page.locator('#result h2').textContent(), expected);
}

async function testDesktop(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 }, locale: 'ru-RU' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(pathToFileURL(path.join(web, 'index.html')).href);
  await page.locator('h1').waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  assert.match(await page.title(), /^CyberSec \(CyberSecurity\)/);
  await verifyTheme(page);
  await page.screenshot({ path: path.join(output, 'desktop.png') });

  await page.getByRole('button', { name: 'Start training' }).click();
  await page.locator(selectors.choice(3)).click();
  await page.locator(selectors.submit).click();
  assert.equal(await page.locator('#result h2').textContent(), 'Review the answer');
  await page.getByRole('switch').click();
  assert.equal(await page.locator('#result h2').textContent(), 'Разберём решение');
  assert.match(await page.locator('#result .review').textContent(), /Признаки/);
  assert.equal(await page.getByRole('switch').getAttribute('aria-checked'), 'true');
  await page.getByRole('switch').click();
  assert.equal(await page.locator('#result h2').textContent(), 'Review the answer');
  assert.equal((await page.locator('#top-score').textContent()).trim(), '0 XP');
  await page.getByRole('button', { name: 'Try again' }).click();
  assert.equal(await page.locator('[aria-pressed=true]').count(), 0);
  await page.screenshot({ path: path.join(output, 'mission.png') });

  for (const mission of missions) {
    await openMission(page, mission.id);
    assert.equal(await page.locator('.game-page h1').textContent(), mission.title);
    assert.equal(await page.locator('#question').textContent(), mission.play.prompt);
    await solve(page, mission.play);
  }
  const xp = await page.locator('#top-score').textContent();
  assert.equal(xp.trim(), new Intl.NumberFormat('en-US').format(missions.length * 100) + ' XP');
  await page.getByRole('switch').click();
  for (const mission of courses.ru.missions) {
    await openMission(page, mission.id);
    assert.equal(await page.locator('.game-page h1').textContent(), mission.title);
    assert.equal(await page.locator('#question').textContent(), mission.play.prompt);
    await solve(page, mission.play, 'Миссия пройдена');
  }
  await page.getByRole('switch').click();
  assert.equal(await page.locator('#top-score').textContent(), xp);
  await page.reload();
  assert.equal(await page.locator('#top-score').textContent(), xp);
  await page.locator('#nav [data-page=progress]').click();
  assert.equal(await page.locator('.stat').last().locator('strong').textContent(), 'Expert');
  await page.getByRole('button', { name: 'Reset progress' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  assert.equal(await page.locator('#top-score').textContent(), xp);
  await page.getByRole('button', { name: 'Reset progress' }).click();
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await page.reload();
  assert.equal((await page.locator('#top-score').textContent()).trim(), '0 XP');
  await page.evaluate(() => localStorage.setItem('cybershield.progress.v1', '["inbox"]'));
  await page.reload();
  assert.equal((await page.locator('#top-score').textContent()).trim(), '100 XP');
  assert.deepEqual(errors, []);
  await page.close();
}

async function testMobile(browser) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1
  });
  await page.goto(pathToFileURL(path.join(web, 'index.html')).href);
  await page.locator('h1').waitFor();
  await verifyTheme(page);
  await page.screenshot({ path: path.join(output, 'mobile.png') });
  for (const language of ['en', 'ru']) {
    assert.equal(await page.locator('html').getAttribute('lang'), language);
    for (const width of [280, 320, 390, 580]) {
      await page.setViewportSize({ width, height: 844 });
      for (const section of ['home', 'missions', 'progress', 'glossary']) {
        await page.locator(`#nav [data-page="${section}"]`).tap();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      }
    }
    await page.getByRole('switch').tap();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#nav [data-page=missions]').tap();
  await page.locator('[data-category=web]').tap();
  assert.equal(await page.locator('.mission-card').count(), missions.filter(mission => mission.category === 'web').length);
  await page.locator('[data-mission=sql]').tap();
  await page.locator(selectors.choice(0)).tap();
  assert.match(await page.locator('.simulation').textContent(), /The boundary breaks down/);
  await page.getByRole('switch').tap();
  assert.equal(await page.locator(selectors.choice(0)).getAttribute('aria-pressed'), 'true');
  assert.match(await page.locator('.simulation').textContent(), /Граница стирается/);
  await page.locator(selectors.choice(1)).tap();
  assert.match(await page.locator('.simulation').textContent(), /заранее заданную операцию/);
  await page.locator(selectors.submit).tap();
  assert.equal(await page.locator('#result h2').textContent(), 'Миссия пройдена');
  assert.equal(await page.evaluate(() => window.cyberBack()), true);
  assert.equal(await page.locator('[data-category=web]').getAttribute('aria-pressed'), 'true');
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ru');
  assert.equal((await page.locator('#top-score').textContent()).trim(), '100 XP');
  await page.screenshot({ path: path.join(output, 'mobile-ru.png') });
  await page.close();
}

async function testOffline(browser) {
  const types = {
    '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
    '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp',
    '.ttf': 'font/ttf'
  };
  const server = http.createServer(async (request, response) => {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    const file = path.resolve(web, '.' + (pathname === '/' ? '/index.html' : pathname));
    const type = types[path.extname(file)];
    if (!file.startsWith(web + path.sep) || !type) return response.writeHead(404).end();
    try {
      const content = await fsp.readFile(file);
      response.writeHead(200, { 'Content-Type': type }).end(content);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();
    await verifyTheme(page);
    await page.getByRole('switch').click();
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('lang'), 'ru');
    await page.getByRole('button', { name: 'Начать тренировку' }).click();
    await solve(page, courses.ru.missions[0].play, 'Миссия пройдена');
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
}

(async () => {
  assert.equal(missions.length, new Set(missions.map(mission => mission.id)).size);
  assert.doesNotMatch(JSON.stringify(courses.en), /[А-ЯЁа-яё]/u);
  assert.deepEqual(courses.en.missions.map(mission => mission.id), courses.ru.missions.map(mission => mission.id));
  await fsp.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ timeout: 15000 });
  try {
    await testDesktop(browser);
    await testMobile(browser);
    await testOffline(browser);
    console.log(`Verified ${missions.length} missions in both languages, live switching, language persistence, old progress, mobile layout and offline mode.`);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
