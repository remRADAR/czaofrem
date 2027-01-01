(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const pages = [...document.querySelectorAll('.page[data-page]')];
  const chapterLinks = [...document.querySelectorAll('[data-page-link]')];
  const currentPage = document.getElementById('page-current');
  const progress = document.getElementById('reading-progress');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activePage = 1;
  let progressFrame = 0;

  function setActivePage(page) {
    const next = Number(page?.dataset.page || 1);
    if (!Number.isFinite(next) || next === activePage) return;
    activePage = next;
    if (currentPage) currentPage.textContent = String(activePage).padStart(2, '0');
    chapterLinks.forEach((link) => {
      if (Number(link.dataset.pageLink) === activePage) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateProgress() {
    progressFrame = 0;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progress) progress.value = ratio * 100;
  }

  function requestProgressUpdate() {
    if (!progressFrame) progressFrame = window.requestAnimationFrame(updateProgress);
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      }
    }, { threshold: 0.12 });
    pages.forEach((page) => revealObserver.observe(page));

    const currentObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActivePage(visible.target);
    }, { threshold: [0.2, 0.45, 0.7] });
    pages.forEach((page) => currentObserver.observe(page));
  } else if (pages.length) {
    pages.forEach((page) => page.classList.add('is-visible'));
  }

  window.addEventListener('scroll', requestProgressUpdate, { passive: true });
  window.addEventListener('resize', requestProgressUpdate, { passive: true });
  window.addEventListener('hashchange', () => {
    const target = document.querySelector(location.hash);
    if (target?.matches('.page')) setActivePage(target);
  });
  requestProgressUpdate();

  const demoScreen = document.getElementById('demo-screen');
  const demoButton = document.getElementById('demo-toggle');
  let demoAnimation = 0;
  let demoInView = false;
  let userPausedDemo = false;

  function setDemoState(playing) {
    if (!demoButton) return;
    demoButton.setAttribute('aria-pressed', String(playing));
    demoButton.textContent = playing ? 'Pause auto-scroll' : 'Play auto-scroll';
  }

  function stopDemo() {
    window.cancelAnimationFrame(demoAnimation);
    demoAnimation = 0;
    setDemoState(false);
  }

  function animateDemo() {
    if (!demoScreen || !demoInView) {
      stopDemo();
      return;
    }
    const maxScroll = demoScreen.scrollHeight - demoScreen.clientHeight;
    if (maxScroll <= 0 || demoScreen.scrollTop >= maxScroll - 1) {
      stopDemo();
      return;
    }
    demoScreen.scrollTop += 1;
    demoAnimation = window.requestAnimationFrame(animateDemo);
  }

  function startDemo() {
    if (!demoScreen || !demoInView || demoAnimation) return;
    if (demoScreen.scrollTop >= demoScreen.scrollHeight - demoScreen.clientHeight - 1) demoScreen.scrollTop = 0;
    setDemoState(true);
    demoAnimation = window.requestAnimationFrame(animateDemo);
  }

  if (demoButton && demoScreen) {
    demoButton.addEventListener('click', () => {
      if (demoAnimation) {
        userPausedDemo = true;
        stopDemo();
      } else {
        userPausedDemo = false;
        startDemo();
      }
    });

    if ('IntersectionObserver' in window) {
      const demoObserver = new IntersectionObserver((entries) => {
        const entry = entries[0];
        demoInView = Boolean(entry?.isIntersecting);
        if (!demoInView) stopDemo();
        else if (!motionPreference.matches && !userPausedDemo) startDemo();
      }, { threshold: 0.35 });
      demoObserver.observe(document.getElementById('p6'));
    }

    motionPreference.addEventListener?.('change', (event) => {
      if (event.matches) stopDemo();
    });
  }
})();
