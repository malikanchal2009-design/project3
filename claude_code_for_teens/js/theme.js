// Theme management — persists to localStorage, applies to <html> data-theme attribute
const THEMES = [
  { id:'light',    label:'Light',    icon:'☀️', desc:'Clean & bright' },
  { id:'dark',     label:'Dark',     icon:'🌙', desc:'Easy on the eyes' },
  { id:'warm',     label:'Warm',     icon:'🍂', desc:'Cozy amber tones' },
  { id:'midnight', label:'Midnight', icon:'⚫', desc:'Pure OLED black' },
  { id:'aurora',   label:'Aurora',   icon:'🌊', desc:'Cool ocean blues' }
];

function getTheme() { return localStorage.getItem('wandr-theme') || 'light'; }

function applyTheme(id) {
  document.documentElement.setAttribute('data-theme', id);
  localStorage.setItem('wandr-theme', id);
  document.querySelectorAll('[data-theme-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeBtn === id);
  });
}

function buildThemeSwitcher(container) {
  if (!container) return;
  const current = getTheme();
  THEMES.forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'theme-btn' + (t.id === current ? ' active' : '');
    btn.dataset.themeBtn = t.id;
    btn.title = t.label + ' — ' + t.desc;
    btn.innerHTML = t.icon;
    btn.addEventListener('click', () => applyTheme(t.id));
    container.appendChild(btn);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(getTheme());
  buildThemeSwitcher(document.getElementById('theme-switcher'));
});
