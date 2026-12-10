'use strict';

const shapes = {
  home: '<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  chart: '<path d="M3 3v18h18M8 16v-4m5 4V8m5 8V5"/>',
  book: '<path d="M12 5c-3-3-8-3-10-2v16c3-1 7-1 10 2 3-3 7-3 10-2V3c-2-1-7-1-10 2v16"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8 2 2-2 2 1 1-2 2"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
  scan: '<path d="M8 3H3v5m13-5h5v5m0 8v5h-5M3 16v5h5M8 8h3v3H8zm5 5h3v3h-3zm0-5h3m-8 6v2"/>',
  shield: '<path d="m12 2 8 4v6c0 4-3 7-8 10-5-3-8-6-8-10V6z"/><path d="m8 12 3 3 5-6"/>',
  phone: '<path d="M7 3H4c-1 0-1 2-1 3 0 7 8 15 15 15 1 0 3 0 3-1v-4l-5-2-2 2a12 12 0 0 1-6-6l2-2z"/>',
  coins: '<circle cx="9" cy="9" r="6"/><path d="M15 9a6 6 0 1 1-6 6m0-9v6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  git: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 7v10m12-10c-1 6-6 4-12 7"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2c0-6 16-6 16 0v2"/>',
  pulse: '<path d="M2 12h5l3-7 4 14 3-7h5"/>',
  terminal: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 8 4 4-4 4m7 0h4"/>',
  repeat: '<path d="M4 10V6h15l-3-3m3 3-3 3M20 14v4H5l3-3m-3 3 3 3"/>',
  upload: '<path d="M4 16v5h16v-5m-8 0V3L7 8m5-5 5 5"/>',
  folder: '<path d="M3 5h7l2 3h9v12H3z"/>',
  finger: '<path d="M4 13V10a8 8 0 1 1 16 0v5m-4 4c1-2 1-5 1-9a5 5 0 0 0-10 0v5c0 1 0 2-1 3m4 2c1-2 1-5 1-10m2 12c1-2 1-4 1-8"/>',
  link: '<path d="M9 7l3-3a5 5 0 0 1 7 7l-3 3m-1 3-3 3a5 5 0 0 1-7-7l3-3m1 5 6-6"/>',
  share: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 11 6-4m-6 6 6 4"/>',
  usb: '<path d="M12 3v16m-3-13 3-3 3 3m-3 8 5-4V7m-5 10-5-3v-3"/><circle cx="12" cy="20" r="2"/><path d="M15 5h4v3h-4zM5 8h4v3H5z"/>',
  flag: '<path d="M5 22V3m0 1c5-4 9 4 15 0v11c-6 4-10-4-15 0"/>',
  paper: '<path d="M7 12v5a5 5 0 0 0 10 0V6a3 3 0 0 0-6 0v10a1 1 0 0 0 2 0V7"/>',
  wifi: '<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/>',
  archive: '<path d="M3 4h18v5H3zm2 5v12h14V9m-10 5h6"/>',
  arrow: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
  back: '<path d="M21 12H4m6 6-6-6 6-6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  zap: '<path d="m13 2-8 12h6l-1 8 9-12h-6z"/>',
  trophy: '<path d="M7 3h10v8a5 5 0 0 1-10 0zm0 2H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4m-5 4v5m-4 0h8"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  cross: '<path d="m6 6 12 12M6 18 18 6"/>',
  play: '<path d="m8 5 12 7-12 7z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  filter: '<path d="M4 6h16M7 12h10m-7 6h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  refresh: '<path d="M20 9a8 8 0 1 0 0 6M20 3v6h-6"/>'
};

function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
}

const appName = 'CyberSec (CyberSecurity)';
const navigationIcons = { home: 'home', missions: 'grid', progress: 'chart', glossary: 'book' };
const pointsPerMission = 100;
const storageKey = 'cybershield.progress.v1';
const languageKey = 'cybersec.language.v1';
const nativeStore = window.cyberNative;
const main = document.getElementById('main');
const announce = document.getElementById('announce');
const languageSwitch = document.querySelector('[data-action="language"]');

function readLanguage() {
  try {
    const stored = nativeStore ? nativeStore.readLanguage() : localStorage.getItem(languageKey);
    return stored === 'ru' ? 'ru' : 'en';
  } catch {
    return 'en';
  }
}

let language = readLanguage();
let ui = interfaceText[language];
let course = courses[language];

function toggleLanguage() {
  language = language === 'en' ? 'ru' : 'en';
  ui = interfaceText[language];
  course = courses[language];
  try {
    if (nativeStore) nativeStore.writeLanguage(language);
    else localStorage.setItem(languageKey, language);
  } catch {
    // The current view still switches if the device blocks persistent storage.
  }
  if (state.mission) {
    state.mission = byId(state.mission.id);
    const result = state.run.result;
    if (result) state.run.result = { ...score(state.mission.play, state.run), newPoints: result.newPoints };
  }
  render();
}

function readProgress() {
  try {
    const raw = nativeStore ? nativeStore.read() : localStorage.getItem(storageKey);
    const parsed = JSON.parse(raw);
    return new Set(course.missions.map(mission => mission.id).filter(id => Array.isArray(parsed) && parsed.includes(id)));
  } catch {
    return new Set();
  }
}

const state = {
  page: 'home', previous: 'home', category: 'all', mission: null, run: null,
  completed: readProgress(), storageError: false, confirmingReset: false
};

function persist() {
  try {
    const data = JSON.stringify([...state.completed]);
    if (nativeStore) nativeStore.write(data);
    else localStorage.setItem(storageKey, data);
    state.storageError = false;
  } catch {
    state.storageError = true;
  }
}

const safe = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const byId = id => course.missions.find(mission => mission.id === id);
const nextMission = () => course.missions.find(mission => !state.completed.has(mission.id));
const rank = () => ui.ranks[state.completed.size === course.missions.length ? 3 :
  state.completed.size >= 16 ? 2 : state.completed.size >= 6 ? 1 : 0];
const percent = () => Math.round(state.completed.size / course.missions.length * 100);
const number = value => new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US').format(value);

function primary(label, attributes, symbol = 'arrow') {
  return `<button class="button primary" type="button" ${attributes}>${safe(label)} ${icon(symbol, 18)}</button>`;
}

function routing() {
  const { names } = ui;
  const active = state.page === 'game' ? 'missions' : state.page;
  document.documentElement.lang = language;
  languageSwitch.setAttribute('aria-checked', String(language === 'ru'));
  document.getElementById('sidebar').setAttribute('aria-label', ui.navigation);
  document.getElementById('brand').setAttribute('aria-label', `${appName}, ${names.home}`);
  document.getElementById('nav-label').textContent = ui.menu;
  document.getElementById('offline-label').textContent = ui.offline;
  document.getElementById('nav').innerHTML = Object.entries(names).map(([page, label]) => `
    <button class="nav-item${active === page ? ' active' : ''}" type="button" data-page="${page}"
      ${active === page ? 'aria-current="page"' : ''}><span class="nav-icon">${icon(navigationIcons[page], 15)}</span><span>${label}</span></button>`).join('');
  document.getElementById('location').textContent =
    state.page === 'game' ? `${names.missions} / ${state.mission.title}` : names[state.page];
  document.getElementById('top-score').innerHTML =
    `${icon('zap', 17)} <strong>${number(state.completed.size * pointsPerMission)} XP</strong>`;
  document.title = `${appName} — ${state.page === 'game' ? state.mission.title : names[state.page]}`;
}

function missionCard(mission) {
  const category = course.categories[mission.category];
  const done = state.completed.has(mission.id);
  return `<article class="mission-card ${category.color}">
    <div class="card-top">
      <span class="tile-icon">${icon(mission.icon, 20)}</span>
      ${done ? `<span class="done-mark" title="${ui.completed}">${icon('check', 16)}<span class="sr-only">${ui.completed}</span></span>` : ''}
    </div>
    <h3>${safe(mission.title)}</h3>
    <p>${safe(mission.intro)}</p>
    <div class="card-bottom">
      <span class="category-label">${category.name}</span>
      <span class="card-arrow">${icon('arrow', 16)}</span>
    </div>
    <button class="card-hit" type="button" data-mission="${mission.id}" aria-label="${safe(mission.title)} · ${done ? ui.replay : ui.begin}, ${mission.minutes} ${ui.minute}"></button>
  </article>`;
}

function progressPanel() {
  const total = course.missions.length;
  return `<section class="panel progress-panel" aria-labelledby="mini-progress">
    <div class="panel-heading"><span class="tile-icon lime">${icon('target', 19)}</span><h2 id="mini-progress">${ui.yourProgress}</h2></div>
    <p class="panel-note">${ui.completedMissions}</p>
    <div class="progress-numbers"><strong>${state.completed.size}<span> /${total}</span></strong><span>${percent()}%</span></div>
    <progress value="${state.completed.size}" max="${total}" aria-label="${ui.completedMissions}"></progress>
    <div class="rank"><span class="tile-icon amber">${icon('trophy', 18)}</span><div><small>${ui.rank.toUpperCase()}</small><strong>${rank()}</strong></div></div>
    <button class="text-button" type="button" data-page="progress">${ui.viewProgress} ${icon('arrow', 16)}</button>
  </section>`;
}

function home() {
  const { hints } = ui;
  const { missions } = course;
  const next = nextMission();
  const today = new Date();
  const day = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000;
  const [hint, related] = hints[((day % hints.length) + hints.length) % hints.length];
  const featured = state.completed.size === 0 ? missions.slice(0, 6) :
    [...missions.filter(mission => !state.completed.has(mission.id)), ...missions.filter(mission => state.completed.has(mission.id))].slice(0, 6);
  return `<div class="dashboard">
    <div class="dashboard-main">
      <section class="hero" aria-label="${ui.training}">
        <div class="hero-content">
          <h1 class="sr-only">${appName}</h1>
          <p>${ui.hero}</p>
          ${next ? primary(state.completed.size ? ui.resume : ui.start, `data-mission="${next.id}"`, 'play') :
            primary(ui.replayMissions, 'data-page="missions" data-show-all')}
        </div>
      </section>
      <section class="featured" aria-labelledby="featured-title">
        <div class="section-heading"><div><h2 id="featured-title">${ui.featured}</h2><p>${ui.featuredIntro}</p></div>
          <button class="text-button" type="button" data-page="missions" data-show-all>${ui.allMissions} ${icon('arrow', 17)}</button></div>
        <div class="card-grid">${featured.map(missionCard).join('')}</div>
      </section>
    </div>
    <aside class="dashboard-rail">
      ${progressPanel()}
      <section class="panel memo">
        <div class="panel-heading"><span class="tile-icon cyan">${icon('shield', 19)}</span><h2>${ui.dailyTip}</h2></div>
        <blockquote>${safe(hint)}</blockquote>
        <button class="text-button" type="button" data-mission="${related}">${ui.tryTip} ${icon('arrow', 16)}</button>
      </section>
    </aside>
  </div>`;
}

function catalog() {
  const { missions, categories } = course;
  const selections = [['all', { name: ui.allMissions, icon: 'grid' }], ...Object.entries(categories)];
  const list = state.category === 'all' ? missions : missions.filter(mission => mission.category === state.category);
  return `<section class="page-content">
    <div class="page-intro"><h1>${ui.names.missions}</h1><p>${ui.catalogIntro(missions.length)}</p></div>
    <div class="filters" aria-label="${ui.topics}">${selections.map(([id, category]) => `
      <button class="filter${id === state.category ? ' selected' : ''}" type="button" data-category="${id}"
        aria-pressed="${id === state.category}">${icon(category.icon, 16)} ${category.name}</button>`).join('')}</div>
    <div class="card-grid catalog-grid">${list.map(missionCard).join('')}</div>
  </section>`;
}

function profile() {
  const { missions, categories } = course;
  return `<section class="page-content">
    <div class="page-intro"><h1>${ui.names.progress}</h1><p>${ui.profileIntro}</p></div>
    <div class="stat-grid">
      <div class="panel stat"><span class="tile-icon lime">${icon('target')}</span><small>${ui.completedMissions}</small><strong>${state.completed.size} / ${missions.length}</strong></div>
      <div class="panel stat"><span class="tile-icon violet">${icon('zap')}</span><small>${ui.experience}</small><strong>${number(state.completed.size * pointsPerMission)} XP</strong></div>
      <div class="panel stat"><span class="tile-icon amber">${icon('trophy')}</span><small>${ui.rank}</small><strong>${rank()}</strong></div>
    </div>
    <div class="panel breakdown">
      <h2>${ui.topicProgress}</h2>
      ${Object.entries(categories).map(([key, category]) => {
        const list = missions.filter(mission => mission.category === key);
        const count = list.filter(mission => state.completed.has(mission.id)).length;
        return `<div class="breakdown-row"><span class="tile-icon ${category.color}">${icon(category.icon, 19)}</span>
          <div><div class="breakdown-title"><strong>${category.name}</strong><span>${count} / ${list.length}</span></div>
            <progress class="${category.color}" value="${count}" max="${list.length}" aria-label="${category.name}"></progress></div></div>`;
      }).join('')}
    </div>
    ${state.completed.size ? `<div class="reset-row">
      ${state.confirmingReset ?
        `<p>${ui.confirmReset}</p><button class="button danger" type="button" data-action="reset">${ui.delete}</button><button class="button secondary" type="button" data-action="cancel-reset">${ui.cancel}</button>` :
        `<button class="text-button muted-button" type="button" data-action="confirm-reset">${ui.reset}</button>`}
    </div>` : ''}
  </section>`;
}

function reference() {
  return `<section class="page-content">
    <div class="page-intro"><h1>${ui.names.glossary}</h1><p>${ui.glossaryIntro}</p></div>
    <div class="glossary-grid">${course.glossary.map(([term, definition, id]) => `
      <article class="panel term"><h2>${safe(term)}</h2><p>${safe(definition)}</p>
      <button class="text-button" type="button" data-mission="${id}" aria-label="${ui.relatedMission} · ${safe(term)}">${ui.relatedMission} ${icon('arrow', 15)}</button></article>`).join('')}</div>
  </section>`;
}

function choice(text, position, selected, locked, symbol = '') {
  return `<button class="choice${selected ? ' selected' : ''}" type="button" data-choice="${position}"
    aria-pressed="${selected}" ${locked ? 'disabled' : ''}><span class="choice-icon">${symbol}</span><span>${safe(text)}</span></button>`;
}

function scene(play, run) {
  const locked = Boolean(run.result);
  if (play.type === 'inspect') {
    const message = play.message;
    return `<div class="sample mail-sample">
      <div>${icon('mail', 19)} <strong>${ui.sampleEmail}</strong></div>
      <dl><dt>${ui.sender}</dt><dd>${safe(message.from)}</dd><dt>${ui.subject}</dt><dd>${safe(message.subject)}</dd></dl>
      <p>${safe(message.body)}</p><small>${icon('paper', 15)} ${safe(message.attachment)}</small>
    </div>
    <p class="instruction">${ui.inspectInstruction}</p>
    <div class="choices">${play.clues.map(([text], index) => choice(text, index, run.marked.has(index), locked,
      run.marked.has(index) ? icon('check', 16) : '')).join('')}</div>`;
  }
  if (play.type === 'sort') {
    return `<p class="instruction">${ui.sortInstruction}</p>
      <div class="sort-list">${play.items.map(([text], index) => `
        <div class="sort-row"><span id="sort-label-${index}">${safe(text)}</span>
          <div class="sort-options" role="group" aria-labelledby="sort-label-${index}">
            ${play.labels.map((label, value) => `<button class="filter${run.sorted[index] === value ? ' selected' : ''}"
              type="button" data-sort="${index}" data-value="${value}" aria-pressed="${run.sorted[index] === value}" ${locked ? 'disabled' : ''}>${safe(label)}</button>`).join('')}
          </div>
        </div>`).join('')}</div>`;
  }
  if (play.type === 'order') {
    return `<p class="instruction">${ui.orderInstruction}</p>
      <ol class="order-list">${run.sequence.map((item, index) => `
        <li><span class="order-index">${index + 1}</span><span>${safe(play.items[item][0])}</span>
          <div class="order-buttons">
            <button class="icon-button" type="button" data-item="${item}" data-move="-1" aria-label="${ui.moveUp} · ${safe(play.items[item][0])}" ${locked || index === 0 ? 'disabled' : ''}>${icon('up', 18)}</button>
            <button class="icon-button" type="button" data-item="${item}" data-move="1" aria-label="${ui.moveDown} · ${safe(play.items[item][0])}" ${locked || index === run.sequence.length - 1 ? 'disabled' : ''}>${icon('down', 18)}</button>
          </div></li>`).join('')}</ol>`;
  }
  const selected = play.options[run.chosen];
  return `${play.type === 'compare' ? `<div class="sample system-sample">${icon('terminal', 22)} <span>${safe(play.label)}</span></div>` : ''}
    <div class="choices">${play.options.map(([text], index) => choice(text, index, run.chosen === index,
      locked, String.fromCharCode(65 + index))).join('')}</div>
    ${play.type === 'compare' && selected ? `<div class="simulation"><strong>${icon('pulse', 18)} ${ui.simulationResult}</strong><p>${safe(selected[2])}</p></div>` : ''}`;
}

function ready(play, run) {
  if (play.type === 'inspect') return run.marked.size > 0;
  if (play.type === 'sort') return run.sorted.every(value => value !== null);
  if (play.type === 'order') return true;
  return run.chosen !== null;
}

function score(play, run) {
  if (play.type === 'inspect') {
    const right = play.clues.every(([, expected], index) => run.marked.has(index) === expected);
    return { right, review: `${ui.redFlags} — ${play.clues.filter(([, expected]) => expected).map(([text]) => text.toLowerCase()).join(', ')}.` };
  }
  if (play.type === 'sort') return {
    right: play.items.every(([, expected], index) => run.sorted[index] === expected),
    review: play.labels.map((label, value) =>
      `${label}: ${play.items.filter(([, expected]) => expected === value).map(([text]) => text).join(' · ')}`).join('. ')
  };
  if (play.type === 'order') return {
    right: run.sequence.every((item, index) => play.items[item][1] === index + 1),
    review: [...play.items].sort((a, b) => a[1] - b[1]).map(([text], index) => `${index + 1}. ${text}`).join(' → ')
  };
  return { right: play.options[run.chosen][1], review: `${ui.correctChoice} — ${play.options.find(([, right]) => right)[0]}.` };
}

function resultView(result, mission) {
  const upcoming = nextMission();
  return `<div class="result ${result.right ? 'correct' : 'incorrect'}" id="result" tabindex="-1">
    <div class="result-heading">${icon(result.right ? 'check' : 'info', 23)}
      <h2>${result.right ? ui.passed : ui.review}</h2>
      ${result.newPoints ? `<span>+${pointsPerMission} XP</span>` : ''}</div>
    ${result.right ? '' : `<p class="review">${safe(result.review)}</p>`}
    <p>${safe(mission.lesson)}</p>
  </div>
  <div class="game-actions">
    ${result.right && upcoming ? primary(ui.nextMission, `data-mission="${upcoming.id}"`) : ''}
    ${result.right && !upcoming ? primary(ui.viewProgress, 'data-page="progress"') : ''}
    ${result.right ? '' : primary(ui.retry, 'data-action="retry"', 'refresh')}
    <button class="button secondary" type="button" data-page="missions" data-show-all>${ui.allMissions}</button>
  </div>`;
}

function game() {
  const { mission, run } = state;
  const category = course.categories[mission.category];
  const { play } = mission;
  return `<section class="page-content game-page">
    <button class="text-button game-back" type="button" data-action="back">${icon('back', 17)} ${ui.back}</button>
    <div class="page-intro">
      <div class="mission-meta"><span class="topic ${category.color}">${icon(mission.icon, 17)} ${category.name}</span>
        <span>${icon('clock', 16)} ${mission.minutes} ${ui.minute}</span><span>${ui.modes[play.type]}</span></div>
      <h1>${safe(mission.title)}</h1><p>${safe(mission.intro)}</p>
    </div>
    <div class="panel game-box">
      <h2 id="question">${safe(play.prompt)}</h2>
      ${scene(play, run)}
      ${run.result ? resultView(run.result, mission) :
        `<div class="game-actions"><button class="button primary" type="button" data-action="submit" ${ready(play, run) ? '' : 'disabled'}>${ui.submit} ${icon('arrow', 18)}</button></div>`}
    </div>
  </section>`;
}

const pages = { home, missions: catalog, progress: profile, glossary: reference, game };

function render({ start = false, focus = '' } = {}) {
  routing();
  main.innerHTML = pages[state.page]() +
    (state.storageError ? `<p class="storage-error" role="alert">${ui.storageError}</p>` : '');
  if (start) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  } else if (focus) {
    main.querySelector(focus)?.focus({ preventScroll: focus !== '#result' });
  }
}

function visit(page) {
  if (!Object.prototype.hasOwnProperty.call(ui.names, page)) return;
  state.page = page;
  state.mission = null;
  state.run = null;
  state.confirmingReset = false;
  render({ start: true });
}

function playMission(id) {
  const mission = byId(id);
  if (!mission) return;
  if (state.page !== 'game') state.previous = state.page;
  state.page = 'game';
  state.mission = mission;
  state.run = {
    chosen: null, marked: new Set(), sorted: Array(mission.play.items?.length ?? 0).fill(null),
    sequence: (mission.play.items ?? []).map((_, index) => index), result: null
  };
  render({ start: true });
}

window.cyberBack = () => {
  if (state.page === 'home') return false;
  visit(state.page === 'game' ? state.previous : 'home');
  return true;
};

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  const { page, mission, category, choice, sort, value, move, item, action } = button.dataset;
  if (page) {
    if (button.hasAttribute('data-show-all')) state.category = 'all';
    return visit(page);
  }
  if (mission) return playMission(mission);
  if (category) {
    state.category = category;
    render({ focus: `[data-category="${category}"]` });
    announce.textContent = ui.shownMissions(main.querySelectorAll('.mission-card').length);
    return;
  }
  if (action === 'language') return toggleLanguage();
  if (action === 'back') return window.cyberBack();
  if (action === 'confirm-reset' || action === 'cancel-reset') {
    state.confirmingReset = action === 'confirm-reset';
    render({ focus: state.confirmingReset ? '[data-action="cancel-reset"]' : '[data-action="confirm-reset"]' });
    return;
  }
  if (action === 'reset') {
    state.completed.clear();
    state.confirmingReset = false;
    persist();
    announce.textContent = ui.resetAnnounced;
    return render({ start: true });
  }
  const run = state.run;
  if (!run || run.result) {
    if (action === 'retry' && state.mission) playMission(state.mission.id);
    return;
  }
  if (choice !== undefined) {
    const index = Number(choice);
    if (state.mission.play.type === 'inspect') {
      if (run.marked.has(index)) run.marked.delete(index);
      else run.marked.add(index);
    } else run.chosen = index;
    render({ focus: `[data-choice="${index}"]` });
  } else if (sort !== undefined) {
    run.sorted[Number(sort)] = Number(value);
    render({ focus: `[data-sort="${sort}"][data-value="${value}"]` });
  } else if (move !== undefined) {
    const index = run.sequence.indexOf(Number(item));
    const neighbor = index + Number(move);
    [run.sequence[index], run.sequence[neighbor]] = [run.sequence[neighbor], run.sequence[index]];
    const direction = neighbor === 0 ? 1 : neighbor === run.sequence.length - 1 ? -1 : Number(move);
    render({ focus: `[data-item="${item}"][data-move="${direction}"]` });
  } else if (action === 'submit' && ready(state.mission.play, run)) {
    const result = score(state.mission.play, run);
    result.newPoints = result.right && !state.completed.has(state.mission.id);
    if (result.newPoints) {
      state.completed.add(state.mission.id);
      persist();
    }
    run.result = result;
    render({ focus: '#result' });
  }
});

render();
if ('serviceWorker' in navigator &&
    (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
