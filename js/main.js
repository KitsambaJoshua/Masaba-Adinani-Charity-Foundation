const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const theme = document.querySelector('#theme');

function setMenu(open) {
  nav.hidden = !open;
  menu.setAttribute('aria-expanded', String(open));
}

function setDark(enabled) {
  document.body.classList.toggle('dark', enabled);
  theme.setAttribute('aria-pressed', String(enabled));
}

menu.hidden = false;
theme.hidden = false;
setMenu(false);
try {
  setDark(localStorage.getItem('macf-theme') === 'dark');
} catch {
  setDark(false);
}

menu.addEventListener('click', () => setMenu(nav.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !nav.hidden) {
    setMenu(false);
    menu.focus();
  }
});

theme.addEventListener('click', () => {
  const enabled = !document.body.classList.contains('dark');
  setDark(enabled);
  try {
    localStorage.setItem('macf-theme', enabled ? 'dark' : 'light');
  } catch {
    // The theme still applies for this visit when storage is unavailable.
  }
});
