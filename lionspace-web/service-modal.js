const serviceDetails = {
  exam: {
    eyebrow: 'EXAM CONDUCTION · SERVICE OVERVIEW',
    title: 'Examination Services',
    intro: 'A connected assessment toolkit for public and private examination programmes, from test-centre operations and candidate access to evaluation, security and result workflows.',
    contactLabel: 'Discuss exam requirements',
    sections: [
      { title: 'CBT (Computer Based Test)', description: 'Deliver centre-based digital exams with coordinated candidate seating, ready devices and on-site technical support. These visuals cover the candidate experience, secure testing software and the wider test-centre environment.', images: [
        { src: 'media/services/cbt-candidate-lab.webp', alt: 'Candidate seated at a workstation in a computer-based examination lab', label: 'Candidate experience' },
        { src: 'media/services/cbt-secure-interface.webp', alt: 'Secure computer-based exam interface displayed on a workstation', label: 'Secure exam interface' },
        { src: 'media/exam/exam-hall.webp', alt: 'Candidates writing an examination in a supervised hall', label: 'Examination hall' },
      ] },
      { title: 'OMR', description: 'Support paper-based assessments with OMR sheet design, printing and controlled handling. Scanning and evaluation workflows help turn marked response sheets into structured results for review and processing.', images: [
        { src: 'media/services/omr-scanning-evaluation.webp', alt: 'OMR answer sheets being scanned and evaluated in an assessment operations room', caption: 'OMR sheet scanning and evaluation' },
      ] },
      { title: 'IBT (Internet Based Test)', description: 'Guide candidates through a clear online assessment journey: sign in, verify identity, complete the live exam and submit responses. The visual presents these four stages as one connected process.', images: [
        { src: 'media/services/ibt-process.webp', alt: 'Four-stage internet-based test journey showing login, identity check, live exam and submission', caption: 'Login → identity check → live exam → submission' },
      ] },
      { title: 'OSM (On-Screen Marking)', description: 'Review scanned answer scripts digitally with a structured marking workflow. Compare an AI-assisted review approach with a conventional on-screen marking software workflow.', images: [
        { src: 'media/services/osm-ai-based.webp', alt: 'AI-assisted on-screen marking workspace with a scanned answer sheet and reviewer panel', label: 'AI-based OSM', caption: 'AI-assisted review surfaces suggested scoring cues for an examiner to verify and approve.' },
        { src: 'media/services/osm-normal-software.webp', alt: 'Conventional on-screen marking software showing a scanned script and examiner scoring tools', label: 'Normal OSM Software', caption: 'A digital marking interface lets examiners review scripts and enter marks using configured criteria.' },
      ] },
      { title: 'QP Management (Question Paper Management)', description: 'Manage question-paper preparation, review and controlled release through defined programme workflows. Keep authorised teams aligned on paper versions, exam schedules and readiness milestones.', images: [
        { src: 'media/exam/exam-paper-logistics.webp', alt: 'Examination staff sorting and preparing bundles of answer papers', caption: 'Paper handling and examination logistics' },
      ] },
      { title: 'Admit Card Generation', description: 'Prepare candidate admit cards from verified application and schedule data. Clear candidate details, assigned venue information and exam instructions help each person know where and when to report.', images: [
        { src: 'media/exam/exam-centre-coordination.webp', alt: 'Exam coordinators reviewing candidate documents and centre schedules', caption: 'Candidate documents and centre coordination' },
      ] },
      { title: 'Digital Campus ERP', description: 'Connect academic administration with digital campus workflows. A shared system can bring programme records, schedules, evaluation updates and result information into a more organised operating view.', images: [
        { src: 'media/services/digital-campus-erp.webp', alt: 'Digital campus ERP dashboard connecting academic programmes, schedules and result workflows', caption: 'Connected academic administration' },
      ] },
      { title: 'AI Proctoring', description: 'Add configurable digital monitoring to online assessments, with review cues routed to authorised supervisors. Proctoring decisions remain subject to the organisation’s exam policy and human review.', images: [
        { src: 'media/services/ai-proctoring.webp', alt: 'Online assessment proctoring dashboard with a candidate video tile and supervisor review cues', caption: 'Remote assessment monitoring and review' },
      ] },
      { title: 'Biometric Verification', description: 'Verify candidate identity at defined assessment checkpoints using biometric-enabled capture and matching workflows. Clear operator steps support consistent check-in and escalation when a match needs review.', images: [
        { src: 'media/services/biometric-verification.webp', alt: 'Candidate identity verification checkpoint using a biometric scanner at an exam centre', caption: 'Candidate identity check at the centre' },
      ] },
    ],
  },
  it: {
    eyebrow: 'TECHNOLOGY SERVICES · SERVICE OVERVIEW',
    title: 'Technology that keeps work moving.',
    intro: 'A practical IT service portfolio spanning infrastructure discovery, network and server delivery, secure connectivity, hands-on support and technology training.',
    contactLabel: 'Discuss your project',
    sections: [
      { title: 'Infrastructure Assessment', description: 'Review sites, networks and server environments before work begins. Document current assets, dependencies and operational constraints to shape a clear deployment or improvement plan.', images: [
        { src: 'media/it/it-network-engineer.webp', alt: 'Network engineer inspecting equipment in a server room', caption: 'Site, network and server environment review' },
      ] },
      { title: 'Network Deployment', description: 'Plan and implement network infrastructure with structured installation, configuration and connectivity checks. Coordinate equipment, site readiness and technical teams through delivery.', images: [
        { src: 'media/it/it-network-engineer.webp', alt: 'Network engineer checking structured cabling and switches in a data centre', caption: 'Install, configure and validate network links' },
      ] },
      { title: 'Device Upgrades', description: 'Upgrade network devices and endpoints with careful configuration and change planning. Stage updates, verify compatibility and confirm services after each transition.', images: [
        { src: 'media/it/it-digital-collaboration.webp', alt: 'Two IT colleagues reviewing software at a workstation', caption: 'Planned device upgrades and configuration' },
      ] },
      { title: 'Firewall Migration', description: 'Move firewall infrastructure through a controlled transition plan. Review current rules, prepare the target setup, validate access paths and monitor services after cutover.', images: [
        { src: 'media/it/it-network-engineer.webp', alt: 'Network engineer reviewing server and network equipment during a site change', caption: 'Controlled firewall transition and validation' },
      ] },
      { title: 'Server Installation', description: 'Install and prepare server environments for business workloads. Coordinate rack placement, system configuration, connectivity and handover checks with the organisation’s technical team.', images: [
        { src: 'media/it/it-network-engineer.webp', alt: 'Engineer configuring rack-mounted server systems in a data centre', caption: 'Server setup, configuration and handover' },
      ] },
      { title: 'Software Licensing', description: 'Support software licensing requirements with technical assessment, entitlement coordination and installation assistance. Keep the system configuration and license records aligned with the intended use.', images: [
        { src: 'media/it/it-digital-collaboration.webp', alt: 'IT colleagues reviewing software together at a computer', caption: 'License review and technical assistance' },
      ] },
      { title: 'SCADA Connectivity', description: 'Connect operational sites through planned SCADA and network links. Coordinate communications paths, site requirements and connectivity validation across distributed environments.', images: [
        { src: 'media/it/it-team-planning.webp', alt: 'IT team planning a technical workflow together at a whiteboard', caption: 'Multi-site operational connectivity' },
      ] },
      { title: 'Technical Support', description: 'Provide engineering and end-user support for infrastructure and workplace technology. Triage issues, coordinate field resources and help teams restore reliable day-to-day operations.', images: [
        { src: 'media/it/it-service-desk.webp', alt: 'IT support professional responding to a query from a multi-monitor workstation', caption: 'Responsive field and workplace support' },
      ] },
      { title: 'ICT Lab Training', description: 'Set up ICT learning environments and support practical technology training. Prepare lab equipment, assist facilitators and help learners gain confidence using digital tools.', images: [
        { src: 'media/it/it-team-planning.webp', alt: 'Instructor and colleagues discussing a technical workflow around a table', caption: 'Technology-enabled learning and lab support' },
      ] },
    ],
  },
};

const dialog = document.querySelector('#service-details-modal');
const eyebrow = document.querySelector('#service-modal-eyebrow');
const heading = document.querySelector('#service-modal-title');
const modalIntro = document.querySelector('#service-modal-intro');
const sectionList = document.querySelector('#service-section-list');
const closeButton = document.querySelector('.service-modal-close');
const contactLink = document.querySelector('#service-modal-contact');
let activeTrigger = null;
let closeTimer;
let previousOverflow = '';

function createVisual(visual) {
  const figure = document.createElement('figure');
  figure.className = 'service-detail-visual';
  const image = document.createElement('img');
  image.src = visual.src;
  image.alt = visual.alt;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.width = 960;
  image.height = 540;
  image.addEventListener('error', () => {
    const fallback = document.createElement('div');
    fallback.className = 'service-visual-fallback';
    fallback.setAttribute('role', 'img');
    fallback.setAttribute('aria-label', visual.alt);
    fallback.innerHTML = '<span aria-hidden="true">✳</span><small>Visual coming soon</small>';
    image.replaceWith(fallback);
  }, { once: true });
  figure.append(image);

  if (visual.label || visual.caption) {
    const caption = document.createElement('figcaption');
    if (visual.label) {
      const label = document.createElement('strong');
      label.textContent = visual.label;
      caption.append(label);
    }
    if (visual.caption) {
      const detail = document.createElement('span');
      detail.textContent = visual.caption;
      caption.append(detail);
    }
    figure.append(caption);
  }
  return figure;
}

function renderService(service) {
  const details = serviceDetails[service];
  eyebrow.textContent = details.eyebrow;
  heading.textContent = details.title;
  modalIntro.textContent = details.intro;
  contactLink.firstChild.textContent = `${details.contactLabel} `;
  contactLink.setAttribute('aria-label', details.contactLabel);
  sectionList.replaceChildren(...details.sections.map((section, index) => {
    const row = document.createElement('article');
    row.className = `service-detail-row${index % 2 ? ' is-reversed' : ''}`;

    const copy = document.createElement('div');
    copy.className = 'service-detail-copy';
    const number = document.createElement('span');
    number.className = 'service-detail-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const title = document.createElement('h3');
    title.textContent = section.title;
    const description = document.createElement('p');
    description.textContent = section.description;
    copy.append(number, title, description);

    const visuals = document.createElement('div');
    visuals.className = `service-detail-visuals${section.images.length > 1 ? ' has-multiple' : ''}`;
    visuals.append(...section.images.map(createVisual));
    row.append(copy, visuals);
    return row;
  }));
}

function openService(service, trigger) {
  if (!dialog || !serviceDetails[service]) return;
  activeTrigger = trigger;
  renderService(service);
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  dialog.classList.remove('is-closing');
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('.service-modal-scroll').scrollTop = 0;
  closeButton.focus();
}

function finishClose() {
  if (!dialog?.open) return;
  window.clearTimeout(closeTimer);
  dialog.classList.remove('is-closing');
  dialog.close();
}

function closeService() {
  if (!dialog?.open || dialog.classList.contains('is-closing')) return;
  dialog.classList.add('is-closing');
  const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200;
  closeTimer = window.setTimeout(finishClose, delay);
}

document.querySelectorAll('[data-service-modal]').forEach((trigger) => {
  trigger.addEventListener('click', () => openService(trigger.dataset.serviceModal, trigger));
});

closeButton?.addEventListener('click', closeService);
dialog?.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeService();
});
dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) closeService();
});
dialog?.addEventListener('close', () => {
  document.body.style.overflow = previousOverflow;
  if (activeTrigger?.isConnected) activeTrigger.focus();
  activeTrigger = null;
});
contactLink?.addEventListener('click', () => finishClose());
