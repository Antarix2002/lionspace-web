const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');

function closeMenu() {
  if (!menuToggle || !siteNav) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  siteNav.classList.remove('is-open');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  siteNav?.classList.toggle('is-open', !isOpen);
});

siteNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const experienceTabs = [...document.querySelectorAll('.experience-tab')];
const experiencePanels = [...document.querySelectorAll('.experience-panel')];

function activateTab(selectedTab, moveFocus = false) {
  experienceTabs.forEach((tab) => {
    const selected = tab === selectedTab;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });

  experiencePanels.forEach((panel) => {
    const selected = panel.id === selectedTab.getAttribute('aria-controls');
    panel.hidden = !selected;
    panel.classList.toggle('is-active', selected);
  });

  if (moveFocus) selectedTab.focus();
}

experienceTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? experienceTabs.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : -1) + experienceTabs.length) % experienceTabs.length;
    activateTab(experienceTabs[nextIndex], true);
  });
});

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const submitButton = form?.querySelector('.form-submit');

const fieldConfig = [
  { name: 'name', error: '#name-error', message: 'Please enter your name.' },
  { name: 'email', error: '#email-error', message: 'Enter a valid email address.' },
  { name: 'message', error: '#message-error', message: 'Tell us briefly what you need.' },
];

function validateContactForm() {
  let firstInvalid = null;

  fieldConfig.forEach(({ name, error, message }) => {
    const field = form.elements.namedItem(name);
    const errorElement = document.querySelector(error);
    const value = field.value.trim();
    let invalid = value.length === 0;

    if (name === 'email' && value) {
      invalid = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    field.setAttribute('aria-invalid', String(invalid));
    errorElement.textContent = invalid ? message : '';
    if (invalid && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}

fieldConfig.forEach(({ name }) => {
  const field = form?.elements.namedItem(name);
  field?.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') validateContactForm();
  });
});

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  formStatus.classList.remove('is-error');
  formStatus.textContent = '';
  if (!validateContactForm()) {
    formStatus.textContent = 'Check the highlighted fields and try again.';
    formStatus.classList.add('is-error');
    return;
  }

  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const message = String(data.get('message') || '').trim();
  const subject = `LionSpace enquiry from ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    '',
    'Requirement:',
    message,
  ].join('\n');
  const mailto = `mailto:connect@lionspace.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  submitButton.disabled = true;
  submitButton.querySelector('.submit-label').textContent = 'Preparing draft…';
  formStatus.textContent = 'Opening your email app…';
  await new Promise((resolve) => window.setTimeout(resolve, 300));
  window.location.href = mailto;
  submitButton.disabled = false;
  submitButton.querySelector('.submit-label').textContent = 'Prepare email';
  formStatus.textContent = 'Your email app should open with a draft addressed to connect@lionspace.in. Send it there to complete your enquiry.';
});

const currentYear = document.querySelector('#current-year');
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

const revealTargets = document.querySelectorAll('.hero-copy, .hero-visual, .proof-item, .service-block, .story-heading, .story-copy, .story-timeline, .story-photo, .reliability-row, .project-row, .contact-copy, .contact-form');
revealTargets.forEach((element) => element.classList.add('reveal'));

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
}
