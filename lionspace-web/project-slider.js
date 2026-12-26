document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const panels = [...document.querySelectorAll('.experience-panel')];

  panels.forEach((panel) => {
    const lane = panel.querySelector('.project-track');
    const prev = panel.querySelector('.proj-prev');
    const next = panel.querySelector('.proj-next');
    const dots = panel.querySelector('.project-dots');
    const status = panel.querySelector('.project-page-status');
    if (!lane || !prev || !next || !dots || !status) return;

    const cards = [...lane.children];
    const visibleCount = () => Math.max(1, Number.parseInt(getComputedStyle(lane).getPropertyValue('--cards-visible'), 10) || 1);
    const stepSize = () => {
      const card = cards[0];
      if (!card) return lane.clientWidth;
      const gap = Number.parseFloat(getComputedStyle(lane).columnGap) || 0;
      return card.getBoundingClientRect().width + gap;
    };
    const pageCount = () => Math.max(1, cards.length - visibleCount() + 1);
    const currentPage = () => Math.max(0, Math.min(pageCount() - 1, Math.round(lane.scrollLeft / Math.max(stepSize(), 1))));

    function update() {
      const page = currentPage();
      const total = pageCount();
      prev.disabled = page === 0;
      next.disabled = page >= total - 1;
      status.textContent = `${String(page + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      dots.querySelectorAll('button').forEach((dot, index) => {
        const active = index === page;
        dot.setAttribute('aria-current', String(active));
      });
    }

    function goToPage(page) {
      const target = Math.max(0, Math.min(pageCount() - 1, page));
      lane.scrollTo({ left: Math.min(target * stepSize(), lane.scrollWidth - lane.clientWidth), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      update();
    }

    function renderDots() {
      const label = panel.id === 'panel-exams' ? 'examination' : 'technology';
      dots.replaceChildren(...Array.from({ length: pageCount() }, (_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'project-dot';
        dot.setAttribute('aria-label', `Show ${label} project page ${index + 1}`);
        dot.setAttribute('aria-current', String(index === currentPage()));
        dot.addEventListener('click', () => goToPage(index));
        return dot;
      }));
      update();
    }

    prev.addEventListener('click', () => goToPage(currentPage() - 1));
    next.addEventListener('click', () => goToPage(currentPage() + 1));
    lane.addEventListener('scroll', update, { passive: true });

    let dragStartX = 0;
    let dragStartScroll = 0;
    let dragging = false;
    lane.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      dragStartX = event.clientX;
      dragStartScroll = lane.scrollLeft;
      dragging = true;
      lane.classList.add('is-dragging');
      lane.setPointerCapture(event.pointerId);
    });
    lane.addEventListener('pointermove', (event) => {
      if (dragging) lane.scrollLeft = dragStartScroll - (event.clientX - dragStartX);
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      lane.classList.remove('is-dragging');
    };
    lane.addEventListener('pointerup', endDrag);
    lane.addEventListener('pointercancel', endDrag);
    lane.addEventListener('lostpointercapture', endDrag);

    const tab = document.querySelector(`[aria-controls="${panel.id}"]`);
    tab?.addEventListener('click', () => {
      lane.scrollLeft = 0;
      window.requestAnimationFrame(renderDots);
    });

    window.addEventListener('resize', renderDots, { passive: true });
    renderDots();
  });
});
