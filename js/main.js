const theme = document.querySelector('#theme');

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
