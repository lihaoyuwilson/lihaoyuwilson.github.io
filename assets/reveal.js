// Fades .reveal blocks in as they enter the viewport. Without JS they are simply visible.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      e.target.style.transitionDelay = i * 90 + 'ms';
      e.target.classList.remove('wait');
      seen.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight || !el.offsetParent) { el.classList.add('wait'); seen.observe(el); }
  });
}
