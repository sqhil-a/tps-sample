(() => {
  const root = document.getElementById('tps-identity');
  if (!root) return;
  const header = root.querySelector('.site-header');
  const menu = root.querySelector('.rv-menu');
  const nav = root.querySelector('.rv-nav');
  const mobile = matchMedia('(max-width: 680px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const label = menu.querySelector('.menu-label');
  root.classList.add('nav-enhanced');

  function closeMenu(returnFocus = false) {
    menu.setAttribute('aria-expanded', 'false');
    label.textContent = 'Menu';
    nav.classList.remove('is-open');
    nav.inert = mobile.matches;
    if (returnFocus) menu.focus({ preventScroll: true });
  }

  menu.addEventListener('click', () => {
    if (menu.getAttribute('aria-expanded') === 'true') return closeMenu();
    menu.setAttribute('aria-expanded', 'true');
    label.textContent = 'Close';
    nav.inert = false;
    nav.classList.add('is-open');
  });
  mobile.addEventListener('change', () => closeMenu());
  closeMenu();
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (menu.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) closeMenu();
  });
  nav.addEventListener('focusout', event => {
    if (menu.getAttribute('aria-expanded') === 'true' && event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu();
  });

  // Native URLs, browser history, and deep links keep working; only same-page anchors are enhanced.
  root.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const hash = link.getAttribute('href');
      const target = document.getElementById(hash.slice(1));
      if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      closeMenu();
      if (location.hash !== hash) history.pushState(null, '', hash);
      const focusTarget = target.querySelector('h1,h2') || target;
      if (!focusTarget.hasAttribute('tabindex')) focusTarget.setAttribute('tabindex', '-1');
      focusTarget.focus({ preventScroll: true });
      requestAnimationFrame(() => {
        const top = target.getBoundingClientRect().top + window.scrollY - 104;
        window.scrollTo({ top: Math.max(0, top), behavior: reduced.matches ? 'instant' : 'smooth' });
      });
    });
  });
  // A panel may be navigated away from while the mobile menu is open.
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    if (!link.getAttribute('href').startsWith('#')) closeMenu();
  }));

  let queued = false;
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
    queued = false;
  }
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(updateHeader); }
  }, { passive: true });
  updateHeader();

  // The unenhanced page exposes every program. Tabs add a stable, keyboard-accessible explorer.
  const explorer = root.querySelector('[data-program-explorer]');
  if (explorer) {
    const tablist = explorer.querySelector('.program-selectors');
    const tabs = [...tablist.querySelectorAll('button[data-program]')];
    const panels = tabs.map(tab => explorer.querySelector('#panel-' + tab.dataset.program));
    tablist.setAttribute('role', 'tablist');
    const updateOrientation = () => tablist.setAttribute('aria-orientation', mobile.matches ? 'horizontal' : 'vertical');
    updateOrientation();
    mobile.addEventListener('change', updateOrientation);
    tabs.forEach((tab, index) => {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panels[index].id);
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      panels[index].tabIndex = 0;
    });
    function selectProgram(index, focus = false) {
      tabs.forEach((tab, position) => {
        const selected = position === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[position].classList.toggle('is-active', selected);
        panels[position].setAttribute('aria-hidden', String(!selected));
        panels[position].inert = !selected;
      });
      if (focus) tabs[index].focus({ preventScroll: true });
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectProgram(index));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next === undefined) return;
        event.preventDefault();
        selectProgram(next, true);
      });
    });
    selectProgram(0);
    explorer.classList.add('is-enhanced');
  }

  if ('IntersectionObserver' in window) {
    const sections = ['rv-intro', 'rv-impact', 'rv-programs', 'rv-join'].map(id => document.getElementById(id)).filter(Boolean);
    const active = new Map();
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => active.set(entry.target.id, entry.isIntersecting));
      const current = sections.filter(section => active.get(section.id)).at(-1)?.id;
      nav.querySelectorAll('a').forEach(link => {
        if (link.getAttribute('href') === '#' + current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-100px 0px -55% 0px', threshold: 0 });
    sections.forEach(section => navObserver.observe(section));

  }
})();
