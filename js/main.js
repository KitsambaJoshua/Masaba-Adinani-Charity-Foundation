const header = document.querySelector('header');
function reserveHeaderSpace() {
  document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
}
reserveHeaderSpace();
if ('ResizeObserver' in window) {
  new ResizeObserver(reserveHeaderSpace).observe(header);
} else {
  window.addEventListener('resize', reserveHeaderSpace);
}

const theme = document.querySelector('#theme');
// Keep the visual and keyboard order identical: theme, menu, donate.
const menuControl = document.querySelector('#site-menu');
if (theme && menuControl) menuControl.parentNode.insertBefore(theme, menuControl);

function setDark(enabled) {
  document.body.classList.toggle('dark', enabled);
  theme.setAttribute('aria-pressed', String(enabled));
}

theme.hidden = false;
try {
  setDark(localStorage.getItem('macf-theme') === 'dark');
} catch {
  setDark(false);
}

theme.addEventListener('click', () => {
  const enabled = !document.body.classList.contains('dark');
  setDark(enabled);
  try {
    localStorage.setItem('macf-theme', enabled ? 'dark' : 'light');
  } catch {
    // The theme still applies for this visit when storage is unavailable.
  }
});

const siteMenu = document.querySelector('#site-menu');
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && siteMenu.open) {
    siteMenu.open = false;
    siteMenu.querySelector('summary').focus();
  }
});
document.addEventListener('click', event => {
  if (siteMenu.open && !siteMenu.contains(event.target)) siteMenu.open = false;
});
siteMenu.addEventListener('focusout', event => {
  if (event.relatedTarget && !siteMenu.contains(event.relatedTarget)) siteMenu.open = false;
});
