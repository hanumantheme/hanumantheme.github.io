const toggle = document.getElementById('toggle');
const body = document.body;
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let saved;
try { saved = localStorage.getItem('hanuman-theme'); } catch {}
let followsSystem = saved !== 'light' && saved !== 'dark';
function applyTheme(theme) {
  body.dataset.theme = theme;
  const dark = theme === 'dark';
  toggle.setAttribute('aria-checked', String(dark));
  toggle.title = `Switch to ${dark ? 'light' : 'dark'} mode`;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#202D3A' : '#F5F3ED');
}
applyTheme(followsSystem ? (systemTheme.matches ? 'dark' : 'light') : saved);
toggle.addEventListener('click', () => {
  followsSystem = false;
  applyTheme(body.dataset.theme === 'dark' ? 'light' : 'dark');
  try { localStorage.setItem('hanuman-theme', body.dataset.theme); } catch {}
});
systemTheme.addEventListener('change', event => {
  if (followsSystem) applyTheme(event.matches ? 'dark' : 'light');
});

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
