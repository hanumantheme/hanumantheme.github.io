const toggle = document.getElementById('toggle');
const body = document.body;
let saved;
try { saved = localStorage.getItem('hanuman-theme'); } catch {}
function applyTheme(theme) {
  body.dataset.theme = theme;
  const dark = theme === 'dark';
  toggle.setAttribute('aria-checked', String(dark));
  toggle.title = `Switch to ${dark ? 'light' : 'dark'} mode`;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#202D3A' : '#F5F3ED');
}
function chooseTheme(theme) {
  applyTheme(theme);
  showPalette(theme);
  try { localStorage.setItem('hanuman-theme', theme); } catch {}
}

toggle.addEventListener('click', () => {
  chooseTheme(body.dataset.theme === 'dark' ? 'light' : 'dark');
});

const picker = document.querySelector('.palette-picker');

const preview = document.getElementById('syntax');
const chips = document.querySelectorAll('.chip');
const details = document.querySelector('.inspect');
const copyHex = details.querySelector('button');
let selected = chips[0];
let resetCopy;

function highlight(key) {
  for (const token of preview.querySelectorAll('[data-ink]')) {
    token.classList.toggle('marked', token.dataset.ink === key);
  }
  preview.dataset.highlight = key;
}

function inspectColor(chip) {
  selected.setAttribute('aria-pressed', 'false');
  selected = chip;
  selected.setAttribute('aria-pressed', 'true');
  const hex = chip.dataset[preview.dataset.mode];
  details.querySelector('.sample-dot').style.background = hex;
  details.querySelector('b').textContent = chip.querySelector('.chip-name').textContent;
  details.querySelector('code').textContent = hex;
  details.querySelector('small').textContent = chip.dataset.role;
  copyHex.textContent = 'Copy hex';
  highlight(chip.dataset.key);
}

function showPalette(mode) {
  preview.dataset.mode = mode;
  preview.querySelector('strong').textContent = 'Hanuman ' + (mode === 'dark' ? 'Dark' : 'Light');
  for (const button of picker.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  }
  for (const chip of chips) {
    chip.firstElementChild.style.backgroundColor = chip.dataset[mode];
    chip.querySelector('code').textContent = chip.dataset[mode];
    chip.title = chip.querySelector('.chip-name').textContent + ' ' + chip.dataset[mode];
    body.style.setProperty('--ink-' + chip.dataset.key, chip.dataset[mode]);
  }
  inspectColor(selected);
}
for (const chip of chips) {
  chip.addEventListener('click', () => inspectColor(chip));
  chip.addEventListener('mouseenter', () => highlight(chip.dataset.key));
  chip.addEventListener('mouseleave', () => highlight(selected.dataset.key));
}
copyHex.addEventListener('click', async () => {
  const code = details.querySelector('code');
  const hex = code.textContent;
  try {
    await navigator.clipboard.writeText(hex);
    if (hex !== code.textContent) return;
    copyHex.textContent = 'Copied!';
  } catch {
    if (hex !== code.textContent) return;
    window.getSelection().selectAllChildren(code);
    copyHex.textContent = 'Selected';
  }
  clearTimeout(resetCopy);
  resetCopy = setTimeout(() => { copyHex.textContent = 'Copy hex'; }, 1800);
});
for (const button of picker.querySelectorAll('button')) {
  button.addEventListener('click', () => chooseTheme(button.dataset.mode));
}
applyTheme(saved === 'light' ? 'light' : 'dark');
showPalette(body.dataset.theme);
picker.hidden = false;

// Fade in an opaque navigation surface once the page leaves the top.
const header = document.querySelector('.topbar');
function updateHeaderSurface() {
  header.classList.toggle('is-scrolled', window.scrollY > 16);
}
window.addEventListener('scroll', updateHeaderSurface, { passive: true });
window.addEventListener('pageshow', updateHeaderSurface);
updateHeaderSurface();

// Keep the shared backdrop aligned with the palette at every viewport size.
const paletteSection = document.getElementById('colors');
const landscape = document.querySelector('.himalayan-scene');
if (paletteSection && landscape) {
  const sizeLandscape = () => {
    const bottom = paletteSection.getBoundingClientRect().bottom + window.scrollY;
    landscape.style.setProperty('--landscape-height', `${bottom}px`);
    const heroBottom = document.querySelector('.hero').getBoundingClientRect().bottom + window.scrollY;
    landscape.style.setProperty('--hero-height', `${heroBottom + 100}px`);
  };
  sizeLandscape();
  window.addEventListener('resize', sizeLandscape, { passive: true });
  if ('ResizeObserver' in window) {
    const landscapeObserver = new ResizeObserver(sizeLandscape);
    landscapeObserver.observe(document.querySelector('.hero'));
    landscapeObserver.observe(paletteSection);
    landscapeObserver.observe(document.querySelector('.topbar'));
  }
  document.fonts?.ready.then(sizeLandscape);
}

// Filter by the product name and the editors listed in each card.
const portSearch = document.getElementById('port-search');
const portCards = [...document.querySelectorAll('#port-grid .port')];
const portStatus = document.getElementById('port-search-status');
const portEmpty = document.querySelector('.port-empty');
const portEntries = portCards.map(card => ({
  card,
  text: `${card.querySelector('h3').textContent} ${card.querySelector('p').textContent}`.toLowerCase()
}));
function filterPorts() {
  const terms = portSearch.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const { card, text } of portEntries) {
    card.hidden = !terms.every(term => text.includes(term));
    if (!card.hidden) count++;
  }
  portStatus.textContent = `${count} ${count === 1 ? 'port' : 'ports'}${terms.length ? ' found' : ''}`;
  portEmpty.hidden = count !== 0;
}
portSearch.addEventListener('input', filterPorts);
filterPorts();
