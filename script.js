const theme = document.querySelector('#theme');
const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');

function setTheme(light) {
  document.body.classList.toggle('light', light);
  theme.textContent = light ? '☾' : '☀';
  theme.title = light ? 'Switch to dark mode' : 'Switch to light mode';
  theme.setAttribute('aria-label', theme.title);
}
try { setTheme(localStorage.getItem('ajay-theme') === 'light'); } catch {}
theme.onclick = () => {
  const light = !document.body.classList.contains('light');
  setTheme(light);
  try { localStorage.setItem('ajay-theme', light ? 'light' : 'dark'); } catch {}
};

function showMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  toggle.textContent = open ? '×' : '☰';
}
toggle.onclick = () => showMenu(!menu.classList.contains('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});

function showProject() {
  const card = document.getElementById(location.hash.slice(1));
  if (card?.matches('article')) card.querySelector('details').open = true;
}
showProject();
window.addEventListener('hashchange', showProject);
const message = document.querySelector('textarea');
if (message) message.oninput = () => message.setCustomValidity(
  message.value.trim() ? '' : 'Please enter a message.'
);
