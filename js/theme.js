// Theme toggle. The choice is saved so it survives a reload.
(function () {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem('wired-theme'); } catch (e) { /* storage blocked */ }
  root.dataset.theme = saved || 'dark';

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('themeBtn').addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('wired-theme', next); } catch (e) {}
    });
  });
})();
