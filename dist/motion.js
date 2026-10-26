(() => {
  const root = document.getElementById('tps-identity');
  if (!root || !('IntersectionObserver' in window)) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  const targets = new Set();
  let observer;
  let heroObserver;
  const hero = root.querySelector('.rv-cover');

  // Static content is the fallback. Every early exit settles the decorative layer.
  function settle() {
    observer?.disconnect();
    heroObserver?.disconnect();
    root.classList.add('motion-settled');
    root.classList.remove('motion-ready');
    targets.forEach(element => {
      element.classList.remove('is-pending');
      element.classList.add('is-in', 'motion-complete');
    });
    hero?.classList.remove('hero-is-past');
  }

  function reveal(element, instant = false) {
    if (!targets.has(element)) return;
    if (instant) element.classList.add('motion-complete');
    if (element.classList.contains('is-in')) return;
    element.classList.remove('is-pending');
    element.classList.add('is-in');
    observer?.unobserve(element);
  }

  function register(selector, kind = 'rise', stagger = 0, groupSize = 1) {
    root.querySelectorAll(selector).forEach((element, index) => {
      if (targets.has(element)) return;
      element.dataset.motion = kind;
      element.style.setProperty('--motion-delay', `${(index % groupSize) * stagger}ms`);
      targets.add(element);
    });
  }


  try {
    register('.rv-the', 'rise');
    register('.rv-pink', 'ink');
    register('.rv-stairs', 'slide');
    register('.rv-hero-note', 'fade');
    root.querySelector('.rv-pink')?.style.setProperty('--motion-delay', '100ms');
    root.querySelector('.rv-stairs')?.style.setProperty('--motion-delay', '210ms');
    root.querySelector('.rv-hero-note')?.style.setProperty('--motion-delay', '350ms');
    register('.rv-intro h2', 'heading');
    register('.rv-intro-copy > p', 'rise', 90, 2);
    register('.rv-intro-media', 'photo');
    register('.rv-impact h2', 'heading');
    register('.rv-stats > div', 'metric', 55, 4);
    register('.partners-heading h2', 'heading');
    register('.partners-heading > a', 'fade');
    register('.partner-logos > li', 'logo', 45, 6);
    register('.rv-section-heading > p', 'fade');
    register('.rv-section-heading > h2', 'heading');
    register('.program-selectors > button', 'selector', 60, 4);
    // Inactive tab panels are deliberately excluded: tab changes own their transitions.
    register('.program-features', 'feature');
    root.querySelectorAll('.join-path').forEach(path => {
      [...path.children].forEach((element, index) => {
        element.dataset.motion = index === 0 ? 'heading' : 'rise';
        element.style.setProperty('--motion-delay', `${index * 65}ms`);
        targets.add(element);
      });
    });
    register('.rv-footer .rv-brand, .rv-footer > div > a', 'fade', 65, 3);
    register('.back-link', 'fade');
    register('.detail-hero h1', 'heading');
    register('.detail-hero > p', 'rise');
    register('.detail-section h2, .detail-section p, .detail-section li', 'rise', 45, 3);
    register('.detail-action > h2, .detail-action > a', 'rise', 65, 3);
    register('.related-programs h2, .related-programs a', 'rise', 55, 3);

    // Each strip makes one short rotation, then lands on its final digit.
    // Em-based rows keep their exact stop positions through font loads and resizing.
    root.querySelectorAll('[data-roll-number]').forEach(number => {
      const finalValue = number.textContent.trim();
      const accessible = document.createElement('span');
      accessible.className = 'motion-sr';
      accessible.textContent = finalValue;
      const visual = document.createElement('span');
      visual.className = 'metric-reels';
      visual.setAttribute('aria-hidden', 'true');
      let digitIndex = 0;
      for (const character of finalValue) {
        const cell = document.createElement('span');
        if (/\d/.test(character)) {
          const stop = 10 + Number(character);
          cell.className = 'metric-digit';
          cell.style.setProperty('--digit-stop', stop);
          cell.style.setProperty('--reel-duration', `${900 + digitIndex * 75}ms`);
          cell.style.setProperty('--reel-delay', `${60 + digitIndex * 40}ms`);
          const track = document.createElement('span');
          track.className = 'metric-track';
          for (let row = 0; row <= stop; row++) {
            const glyph = document.createElement('span');
            glyph.textContent = String(row % 10);
            track.append(glyph);
          }
          cell.append(track);
          digitIndex++;
        } else {
          cell.className = 'metric-punctuation';
          cell.textContent = character;
        }
        visual.append(cell);
      }
      number.replaceChildren(accessible, visual);
    });

    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) reveal(entry.target);
        // A fling or direct anchor can cross a target without dwelling at its threshold.
        else if (entry.boundingClientRect.bottom <= 0) reveal(entry.target, true);
      });
    }, { rootMargin: '0px 0px -36px 0px', threshold: .04 });

    // Read positions together, before making any style changes. Already-painted
    // content stays visible; only content below the viewport waits for an entrance.
    const positions = [...targets].map(element => ({ element, rect: element.getBoundingClientRect() }));
    const viewportBottom = innerHeight;
    positions.forEach(({ element, rect }) => {
      if (rect.top < viewportBottom) {
        element.classList.add('is-in', 'motion-complete');
      } else {
        element.classList.add('is-pending');
        observer.observe(element);
      }
    });
    root.classList.add('motion-ready');

    // Focus must never land on an invisible link or heading.
    root.addEventListener('focusin', event => {
      targets.forEach(element => {
        if (element === event.target || element.contains(event.target)) reveal(element, true);
      });
      if (hero?.contains(event.target)) hero.classList.remove('hero-is-past');
    });
    reduced.addEventListener('change', event => { if (event.matches) settle(); });
    window.addEventListener('beforeprint', settle);
    window.addEventListener('pageshow', event => { if (event.persisted) settle(); });

    if (hero) {
      // A threshold crossing replaces the previous per-scroll-frame layout read
      // and inherited style update. The large gradient remains static.
      const marker = document.createElement('span');
      marker.className = 'hero-exit-marker';
      marker.setAttribute('aria-hidden', 'true');
      hero.append(marker);
      heroObserver = new IntersectionObserver(entries => {
        const entry = entries[0];
        const above = entry.boundingClientRect.top < (entry.rootBounds?.top || 100);
        hero.classList.toggle('hero-is-past', !entry.isIntersecting && above && !hero.contains(document.activeElement));
      }, { rootMargin: '-100px 0px 0px 0px', threshold: 0 });
      heroObserver.observe(marker);
    }

  } catch {
    settle();
  }
})();
