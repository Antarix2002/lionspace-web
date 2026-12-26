(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero-slider-section');
  const slides = [...(hero?.querySelectorAll('.hero-slide') || [])];
  const heroDots = hero?.querySelector('.hero-dots');
  const playButton = hero?.querySelector('.hero-play');
  let activeSlide = 0;
  let manuallyPaused = reducedMotion.matches;
  let hoverPaused = false;
  let focusPaused = false;
  let tabPaused = document.hidden;
  let timer;

  function canAutoplay() {
    return !manuallyPaused && !hoverPaused && !focusPaused && !tabPaused && slides.length > 1;
  }

  function updatePlayButton() {
    if (!playButton) return;
    const paused = manuallyPaused;
    playButton.hidden = reducedMotion.matches;
    playButton.setAttribute('aria-pressed', String(manuallyPaused));
    playButton.setAttribute('aria-label', paused ? 'Play automatic slide rotation' : 'Pause automatic slide rotation');
    playButton.querySelector('span').textContent = paused ? '▶' : 'Ⅱ';
  }

  function scheduleSlide() {
    window.clearTimeout(timer);
    updatePlayButton();
    if (!canAutoplay()) return;
    timer = window.setTimeout(() => showSlide(activeSlide + 1), 4500);
  }

  function makeDots() {
    if (!heroDots) return;
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Show slide ' + (index + 1));
      dot.setAttribute('aria-current', String(index === activeSlide));
      dot.addEventListener('click', () => showSlide(index));
      heroDots.append(dot);
    });
  }

  function showSlide(index) {
    if (!slides.length) return;
    const previous = activeSlide;
    const next = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const selected = slideIndex === next;
      slide.classList.remove('is-exiting-left');
      slide.classList.toggle('is-active', selected);
      if (!selected && slideIndex === previous) slide.classList.add('is-exiting-left');
      slide.setAttribute('aria-hidden', String(!selected));
      slide.querySelectorAll('a,button').forEach((control) => {
        if (selected) control.removeAttribute('tabindex');
        else control.setAttribute('tabindex', '-1');
      });
    });
    if (previous !== next) window.setTimeout(() => slides[previous]?.classList.remove('is-exiting-left'), 700);
    heroDots?.querySelectorAll('.slider-dot').forEach((dot, dotIndex) => {
      dot.setAttribute('aria-current', String(dotIndex === next));
    });
    activeSlide = next;
    scheduleSlide();
  }

  if (hero && slides.length) {
    makeDots();
    hero.querySelector('.hero-prev')?.addEventListener('click', () => showSlide(activeSlide - 1));
    hero.querySelector('.hero-next')?.addEventListener('click', () => showSlide(activeSlide + 1));
    playButton?.addEventListener('click', () => {
      if (reducedMotion.matches) return;
      manuallyPaused = !manuallyPaused;
      scheduleSlide();
    });
    hero.addEventListener('mouseenter', () => { hoverPaused = true; scheduleSlide(); });
    hero.addEventListener('mouseleave', () => { hoverPaused = false; scheduleSlide(); });
    hero.addEventListener('focusin', () => { focusPaused = true; scheduleSlide(); });
    hero.addEventListener('focusout', (event) => {
      if (!hero.contains(event.relatedTarget)) {
        focusPaused = false;
        scheduleSlide();
      }
    });
    hero.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); showSlide(activeSlide - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); showSlide(activeSlide + 1); }
    });
    let touchStartX = null;
    hero.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0]?.clientX ?? null; }, { passive: true });
    hero.addEventListener('touchend', (event) => {
      if (touchStartX === null) return;
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 45) showSlide(activeSlide + (delta < 0 ? 1 : -1));
      touchStartX = null;
    }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      tabPaused = document.hidden;
      scheduleSlide();
    });
    reducedMotion.addEventListener?.('change', (event) => {
      if (event.matches) manuallyPaused = true;
      scheduleSlide();
    });
    scheduleSlide();
  }

  const panels = [...document.querySelectorAll('.experience-panel')];
  function initProjectSlider(panel) {
    const lane = panel.querySelector('.project-slider');
    const dots = panel.querySelector('.project-dots');
    const prev = panel.querySelector('.project-prev');
    const next = panel.querySelector('.project-next');
    if (!lane || !dots) return;

    let activePage = 0;
    let resizeFrame = 0;
    const pageCount = () => { const visible = Number(getComputedStyle(lane).getPropertyValue('--visible-cards')) || 1; return Math.max(1, Math.ceil(lane.children.length / visible)); };

    function renderDots() {
      const count = pageCount();
      dots.replaceChildren(...Array.from({ length: count }, (_, index) => {
        const dot = document.createElement('button');
        dot.className = 'slider-dot';
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Show project page ' + (index + 1));
        dot.setAttribute('aria-current', String(index === activePage));
        dot.addEventListener('click', () => scrollPage(index));
        return dot;
      }));
      activePage = Math.min(activePage, count - 1);
      updateControls();
    }

    function updateControls() {
      const max = Math.max(0, lane.scrollWidth - lane.clientWidth);
      activePage = Math.max(0, Math.min(pageCount() - 1, Math.round(lane.scrollLeft / Math.max(lane.clientWidth, 1))));
      dots.querySelectorAll('.slider-dot').forEach((dot, index) => dot.setAttribute('aria-current', String(index === activePage)));
      if (prev) prev.disabled = lane.scrollLeft <= 4;
      if (next) next.disabled = max <= 4 || lane.scrollLeft >= max - 4;
    }

    function scrollPage(page) {
      activePage = Math.max(0, Math.min(pageCount() - 1, page));
      lane.scrollTo({ left: Math.min(activePage * lane.clientWidth, lane.scrollWidth - lane.clientWidth), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      updateControls();
    }

    prev?.addEventListener('click', () => scrollPage(activePage - 1));
    next?.addEventListener('click', () => scrollPage(activePage + 1));
    lane.addEventListener('scroll', updateControls, { passive: true });

    let pointerStart = 0;
    let scrollStart = 0;
    let dragging = false;
    lane.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      pointerStart = event.clientX;
      scrollStart = lane.scrollLeft;
      dragging = true;
      lane.classList.add('is-dragging');
    });
    lane.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      lane.scrollLeft = scrollStart - (event.clientX - pointerStart);
    });
    const stopDragging = () => {
      dragging = false;
      lane.classList.remove('is-dragging');
    };
    lane.addEventListener('pointerup', stopDragging);
    lane.addEventListener('pointercancel', stopDragging);
    lane.addEventListener('pointerleave', stopDragging);

    document.querySelector('#' + panel.id.replace('panel-', 'tab-'))?.addEventListener('click', () => {
      window.setTimeout(() => {
        lane.scrollTo({ left: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
        activePage = 0;
        renderDots();
        updateControls();
      }, 80);
    });

    renderDots();
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        window.cancelAnimationFrame(resizeFrame);
        resizeFrame = window.requestAnimationFrame(renderDots);
      }).observe(lane);
    }
    window.addEventListener('resize', renderDots, { passive: true });
  }
  panels.forEach(initProjectSlider);

  const industrySlider = document.querySelector('.industry-grid');
  industrySlider?.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const card = industrySlider.querySelector('.industry-tile');
    const gap = parseFloat(getComputedStyle(industrySlider).columnGap) || 0;
    industrySlider.scrollBy({
      left: ((card?.getBoundingClientRect().width || industrySlider.clientWidth) + gap) * (event.key === 'ArrowRight' ? 1 : -1),
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
    });
  });

  const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        const current = link.getAttribute('href') === '#' + visible.target.id;
        if (current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
        link.classList.toggle('is-current', current);
      });
    }, { rootMargin: '-28% 0px -58% 0px', threshold: [0, .15, .35, .6] });
    sections.forEach((section) => navObserver.observe(section));
  }

  const counters = [...document.querySelectorAll('[data-count]')];
  function countUp(element) {
    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix || '';
    const start = performance.now();
    const duration = reducedMotion.matches ? 1 : 850;
    const animate = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - ((1 - progress) ** 3);
      element.textContent = String(Math.round(target * eased)) + suffix;
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }
  if ('IntersectionObserver' in window && counters.length) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        countObserver.unobserve(entry.target);
      });
    }, { threshold: .6 });
    counters.forEach((counter) => countObserver.observe(counter));
  }

  const revealTargets = document.querySelectorAll('.industry-tile,.project-card,.client-logo-panel,.story-mission,.story-reliability,.proof-item');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    revealTargets.forEach((target) => target.classList.add('reveal'));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -20px 0px' });
    revealTargets.forEach((target) => revealObserver.observe(target));
  }
})();

