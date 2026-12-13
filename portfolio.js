const picker = document.querySelector('.theme-picker');
const theme = picker.querySelector('select');
const root = document.documentElement;

theme.value = root.dataset.theme || 'system';
theme.addEventListener('change', () => {
  if (theme.value === 'system') {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = theme.value;
  }
  try {
    localStorage.setItem('portfolio-theme', theme.value);
  } catch {
    // The current page still respects the selection without storage.
  }
});
picker.hidden = false;

// Leave the content in its final position until a panel enters the viewport.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('arrived');
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll('.project').forEach(project => observer.observe(project));
}
