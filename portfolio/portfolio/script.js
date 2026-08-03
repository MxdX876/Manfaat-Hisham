const links = {
  linkedin: 'https://www.linkedin.com/in/manfaat-hisham-4966b329/',
  github: 'https://github.com/MxdX876',
};

const industryProjects = [
  {
    title: 'Könsul',
    subtitle: 'Agentic AI Operating System',
    role: 'Lead Analyst | Framework Engineering & System Design',
    description: 'Helped design an agentic AI operating system by turning professional service workflows into multi-agent architectures with Human-in-the-Loop control for reliability and governance.',
    highlights: ['Mapped manual workflows into AI-driven processes', 'Designed multi-agent interaction frameworks', 'Built Human-in-the-Loop checkpoints for quality control', 'Contributed to scalable systems and process optimization'],
    tags: ['AI Systems', 'Workflow Engineering', 'Systems Design', 'Process Mapping', 'Strategic Analysis'],
    websiteUrl: 'https://konsul.one/',
  },
  {
    title: 'TEDxPalm Jumeirah',
    subtitle: 'Event Support',
    role: 'Operations | Event Experience | Team Coordination',
    description: 'Supported the execution of a TEDx conference experience at Palm Jumeirah, contributing to event operations, attendee journey, and on-the-day coordination across teams and stakeholders.',
    highlights: ['Supported live event operations and logistics', 'Coordinated attendee and speaker experience on event day', 'Collaborated with cross-functional event teams', 'Helped deliver a smooth, high-quality conference experience'],
    tags: ['Event Operations', 'Community Engagement', 'Public Speaking Events', 'Team Coordination'],
    websiteUrl: 'https://tedxpalmjumeirah.com/',
  },
  {
    title: 'Bitcoin Rails Dubai',
    subtitle: 'Event Director / Project Lead',
    role: 'Event Director / Project Lead',
    description: 'Joined mid-project to lead Bitcoin Rails Dubai, driving growth, partnerships, financial planning, and operations for a large-scale Bitcoin ecosystem event.',
    highlights: ['Directed execution across business development and operations', 'Built B2B pipelines contributing to AED 195K+ in revenue', 'Automated outreach workflows to improve lead generation', 'Coordinated cross-functional teams and external stakeholders'],
    tags: ['Project Management', 'Business Development', 'Financial Modeling', 'Sales Operations', 'Automation', 'Stakeholder Management'],
  },
  {
    title: 'Humanity in AI',
    subtitle: 'Convening Platform',
    role: 'Full-Stack Designer & Architect',
    description: 'Designed a web platform for AI events, combining branding, UI/UX, and interactive functionality into a modern, conversion-focused experience.',
    highlights: ['Designed end-to-end user experience and responsive interfaces', 'Built hybrid event ticketing workflows', 'Developed interactive JavaScript components', 'Optimized user journeys and conversion funnels'],
    tags: ['UI/UX Design', 'Web Architecture', 'JavaScript', 'User Experience', 'Front-End Development'],
    websiteUrl: 'https://www.humanityinai.org/',
  },
];

const engineeringProjects = [
  {
    title: 'Digital Electronics System Design',
    subtitle: 'Digital Electronics | Logic Design | Circuit Simulation',
    role: 'Digital Electronics | Logic Design | Circuit Simulation',
    description: 'Designed and analyzed digital electronic circuits by applying combinational and sequential logic principles. The project focused on implementing and verifying digital systems using logic gates, multiplexers, decoders, flip-flops, counters, and registers while ensuring correct functionality through simulation and testing.',
    highlights: ['Designed digital logic circuits using combinational and sequential logic', 'Implemented multiplexers, decoders, flip-flops, counters, and registers', 'Verified circuit functionality through simulation and testing', 'Applied Boolean algebra and logic simplification techniques', 'Analyzed circuit performance and troubleshooting methods'],
    tags: ['Digital Electronics', 'Logic Circuit Design', 'Combinational Logic', 'Sequential Logic', 'Circuit Simulation'],
  },
  {
    title: 'Analogue Electronics Circuit Analysis',
    subtitle: 'Analog Electronics | Circuit Design | Electronic Analysis',
    role: 'Analog Electronics | Circuit Design | Electronic Analysis',
    description: 'Designed and analyzed analog electronic circuits to understand the behavior of fundamental electronic components and signal-processing circuits. The project involved circuit analysis, simulation, and performance evaluation using standard electronic design principles.',
    highlights: ['Designed and analyzed analog circuits using fundamental electronic components', 'Studied amplifier, diode, transistor, and operational amplifier (Op-Amp) circuits', 'Evaluated voltage, current, gain, and frequency response characteristics', 'Performed circuit simulation and troubleshooting', 'Applied theoretical concepts to practical electronic system design'],
    tags: ['Analog Electronics', 'Circuit Analysis', 'Operational Amplifiers', 'Transistors', 'Electronic Design', 'Circuit Simulation'],
  },
  {
    title: 'Java Object-Oriented Application',
    subtitle: 'Java | Object-Oriented Programming | Software Development',
    role: 'Java | Object-Oriented Programming | Software Development',
    description: 'Developed a Java application by applying object-oriented programming principles to create a structured and maintainable software solution. The project emphasized modular design, reusable code, and efficient problem-solving using core Java concepts.',
    highlights: ['Designed applications using object-oriented programming principles', 'Implemented classes, objects, inheritance, encapsulation, and polymorphism', 'Developed interactive program functionality with user input validation', 'Applied exception handling and debugging techniques', 'Improved software organization through modular programming practices'],
    tags: ['Java', 'Object-Oriented Programming', 'Software Development', 'Problem Solving', 'Debugging'],
  },
  {
    title: 'FM Modulation & Demodulation System',
    subtitle: 'MATLAB Simulink | Signal Processing | Communication Systems',
    role: 'MATLAB Simulink | Signal Processing | Communication Systems',
    description: 'Designed and simulated an FM communication system in MATLAB Simulink, modeling modulation, demodulation, and AWGN noise to analyze performance across SNR levels.',
    highlights: ['Built an FM modulation and demodulation model in Simulink', 'Integrated AWGN noise to evaluate system performance', 'Analyzed signal quality across different SNR levels', 'Visualized waveform behavior across the communication pipeline'],
    tags: ['MATLAB Simulink', 'Signal Processing', 'Communication Systems', 'Noise Analysis', 'System Simulation'],
  },
  {
    title: 'VHDL Priority Encoder & DEMUX',
    subtitle: 'VHDL | Digital Logic Design | EDA Playground',
    role: 'VHDL | Digital Logic Design | EDA Playground',
    description: 'Designed and verified digital logic in VHDL, implementing a priority encoder and demultiplexer with simulation-based testbench validation.',
    highlights: ['Developed VHDL architectures for priority encoder and demux', 'Created testbenches for functional verification', 'Analyzed simulation waveforms to validate outputs', 'Applied combinational logic and hardware modeling principles'],
    tags: ['VHDL', 'Digital Logic Design', 'FPGA Concepts', 'Hardware Description Languages', 'Simulation & Verification'],
  },
  {
    title: 'RIP vs OSPF Performance Analysis',
    subtitle: 'NetSim | Computer Networks | Routing Protocols',
    role: 'NetSim | Computer Networks | Routing Protocols',
    description: 'Compared RIP and OSPF in simulated network environments, evaluating how routing algorithms affect efficiency, scalability, and reliability.',
    highlights: ['Designed and configured network topologies in NetSim', 'Implemented RIP and OSPF for side-by-side comparison', 'Evaluated convergence time, routing efficiency, and packet delivery', 'Documented performance differences between distance-vector and link-state routing'],
    tags: ['Computer Networking', 'Routing Protocols', 'RIP', 'OSPF', 'Network Simulation', 'Performance Analysis'],
  },
];

const experience = [
  {
    organization: 'Konsälidön', role: 'Analyst', websiteUrl: 'https://www.konsalidon.com/',
    highlights: ['Research, analysis, and business support work', 'Synthesized findings into actionable recommendations', 'Supported cross-functional project delivery'],
  },
  {
    organization: 'TEDxPalm Jumeirah', role: 'Event Support', websiteUrl: 'https://tedxpalmjumeirah.com/',
    highlights: ['Supported live event operations and logistics', 'Coordinated attendee and speaker experience on event day', 'Collaborated with cross-functional event teams'],
  },
  {
    organization: 'Singularity University', role: 'Admissions Support', websiteUrl: 'https://www.su.org/',
    highlights: ['Supported prospective student outreach and inquiries', 'Coordinated admissions workflows and documentation', 'Collaborated with the admissions team on applicant experience'],
  },
  {
    organization: 'Könsul', role: 'Lead Analyst', websiteUrl: 'https://konsul.one/',
    highlights: ['Designed AI workflow architectures for agentic systems', 'Mapped manual processes into autonomous multi-agent loops', 'Developed Human-in-the-Loop automation frameworks'],
  },
];

const modal = document.querySelector('#info-modal');
const modalTitle = document.querySelector('#modal-title');
const modalSubtitle = document.querySelector('#modal-subtitle');
const modalRole = document.querySelector('#modal-role');
const modalLink = document.querySelector('#modal-link');
const modalContent = document.querySelector('#modal-content');
let lastFocusedElement;

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
}

function openModal(item, kind) {
  lastFocusedElement = document.activeElement;
  const isExperience = kind === 'experience';
  modalTitle.textContent = isExperience ? item.organization : item.title;
  modalSubtitle.textContent = isExperience ? '' : item.subtitle || '';
  modalRole.textContent = item.role || '';
  modalSubtitle.hidden = !modalSubtitle.textContent;
  modalRole.hidden = !modalRole.textContent;

  if (item.websiteUrl && item.websiteUrl !== '#') {
    modalLink.href = item.websiteUrl;
    modalLink.textContent = item.websiteUrl.toLowerCase().endsWith('.pdf') ? 'View documentation ↗' : 'Visit site ↗';
    modalLink.hidden = false;
  } else {
    modalLink.hidden = true;
    modalLink.removeAttribute('href');
  }

  const description = isExperience ? '' : `<p class="modal-description">${escapeHtml(item.description)}</p>`;
  const highlights = `<div class="modal-block"><h3>Key work</h3><ul>${item.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join('')}</ul></div>`;
  const tags = isExperience || !item.tags ? '' : `<div class="modal-block"><h3>Skills</h3><div class="modal-tags">${item.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div></div>`;
  modalContent.innerHTML = `${description}${highlights}${tags}`;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
}

function closeModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

document.querySelectorAll('[data-modal-kind]').forEach((card) => {
  const openCard = () => {
    const kind = card.dataset.modalKind;
    const index = Number(card.dataset.modalIndex);
    const source = kind === 'industry' ? industryProjects : kind === 'engineering' ? engineeringProjects : experience;
    openModal(source[index], kind);
  };
  card.addEventListener('click', openCard);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openCard();
    }
  });
});

document.querySelector('.modal-close').addEventListener('click', closeModal);
document.querySelector('.modal-backdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
  mobileMenu.hidden = true;
}
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  mobileMenu.hidden = isOpen;
});
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

const sections = ['home', 'about', 'experience', 'industry-projects', 'engineering-projects', 'contact'].map((id) => document.getElementById(id));
const navLinks = [...document.querySelectorAll('[data-nav-link]')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
sections.forEach((section) => section && sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}, { rootMargin: '-8% 0px -8% 0px', threshold: 0 });
document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * .025, .24)}s`;
  revealObserver.observe(element);
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  const heroName = document.querySelector('.display-name');
  const parallaxItems = document.querySelectorAll('[data-distance]');
  let ticking = false;
  const updateScrollMotion = () => {
    const scrollY = window.scrollY;
    const heroHeight = document.querySelector('#home').offsetHeight;
    const heroProgress = Math.min(Math.max(scrollY / heroHeight, 0), 1);
    heroName.style.transform = `translateY(${heroProgress * 88}px) scale(${1 - heroProgress * .04})`;
    heroName.style.opacity = String(1 - Math.max(0, heroProgress - .78) / .22);
    parallaxItems.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const distance = Number(element.dataset.distance || 18);
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      element.style.transform = `translateY(${(0.5 - progress) * distance * 2}px)`;
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollMotion);
      ticking = true;
    }
  }, { passive: true });
  updateScrollMotion();
}

function formatTimezoneOffset(timeZone) {
  return new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'shortOffset' }).formatToParts(new Date()).find((part) => part.type === 'timeZoneName')?.value || timeZone;
}
function formatRegionFromLocale() {
  try {
    const locale = new Intl.Locale(navigator.language);
    if (!locale.region) return null;
    return new Intl.DisplayNames([navigator.language], { type: 'region' }).of(locale.region) || null;
  } catch {
    return null;
  }
}
function formatRegionFromTimezone(timeZone) {
  const localeRegion = formatRegionFromLocale();
  if (localeRegion) return localeRegion;
  return (timeZone.split('/').at(-1) || timeZone).replace(/_/g, ' ');
}
function formatDeviceTime(timeZone) {
  const time = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date());
  return `${time} (${formatTimezoneOffset(timeZone)})`;
}
function updateLocale() {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  document.querySelectorAll('.region-label').forEach((element) => { element.textContent = formatRegionFromTimezone(timeZone); });
  document.querySelectorAll('.time-label').forEach((element) => { element.textContent = formatDeviceTime(timeZone); });
}
updateLocale();
window.setInterval(updateLocale, 30000);
if ('geolocation' in navigator) {
  navigator.geolocation.getCurrentPosition(async (position) => {
    try {
      const params = new URLSearchParams({ lat: String(position.coords.latitude), lon: String(position.coords.longitude), format: 'json' });
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params.toString()}`, { headers: { 'Accept-Language': navigator.language } });
      if (!response.ok) return;
      const data = await response.json();
      const address = data.address || {};
      const resolvedRegion = address.state && address.country ? `${address.state}, ${address.country}` : address.country || address.state;
      if (resolvedRegion) document.querySelectorAll('.region-label').forEach((element) => { element.textContent = resolvedRegion; });
    } catch {
      // Timezone-derived region remains visible when lookup fails.
    }
  }, () => {}, { enableHighAccuracy: false, maximumAge: 300000, timeout: 10000 });
}

document.querySelector('#copyright-year').textContent = String(new Date().getFullYear());

function cropLayer(pixels, width, height, keepPixel) {
  const output = new ImageData(new Uint8ClampedArray(pixels.data), width, height);
  const bounds = { minX: width, minY: height, maxX: 0, maxY: 0 };
  for (let index = 0; index < output.data.length; index += 4) {
    const red = output.data[index];
    const green = output.data[index + 1];
    const blue = output.data[index + 2];
    const pixel = index / 4;
    const x = pixel % width;
    const y = Math.floor(pixel / width);
    if (!keepPixel(red, green, blue, x, y)) {
      output.data[index + 3] = 0;
      continue;
    }
    bounds.minX = Math.min(bounds.minX, x);
    bounds.minY = Math.min(bounds.minY, y);
    bounds.maxX = Math.max(bounds.maxX, x);
    bounds.maxY = Math.max(bounds.maxY, y);
  }
  if (bounds.minX > bounds.maxX || bounds.minY > bounds.maxY) return null;
  const layer = document.createElement('canvas');
  layer.width = width;
  layer.height = height;
  layer.getContext('2d')?.putImageData(output, 0, 0);
  const padding = 8;
  const cropX = Math.max(0, bounds.minX - padding);
  const cropY = Math.max(0, bounds.minY - padding);
  const cropWidth = Math.min(width - cropX, bounds.maxX - bounds.minX + padding * 2);
  const cropHeight = Math.min(height - cropY, bounds.maxY - bounds.minY + padding * 2);
  const cropped = document.createElement('canvas');
  cropped.width = cropWidth;
  cropped.height = cropHeight;
  cropped.getContext('2d')?.drawImage(layer, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);
  return cropped.toDataURL('image/png');
}

function renderLogoLayers(spinner, source) {
  if (!spinner || !source) return;
  spinner.replaceChildren();
  const layers = Array.from({ length: 17 }, (_, index) => index - 8);

  layers.forEach((depth) => {
    const layer = document.createElement('img');
    layer.className = 'logo-3d-layer';
    layer.src = source;
    layer.alt = '';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.transform = `translateZ(${depth * 1.5}px)`;
    layer.style.filter = Math.abs(depth) === 8 ? 'brightness(1)' : 'brightness(0.58) saturate(1.15)';
    spinner.appendChild(layer);
  });
}

function setupLogo(scene) {
  const image = new Image();
  const source = scene.dataset.logoSrc;
  const spinner = scene.querySelector('.logo-3d-spinner');
  const label = scene.querySelector('.stationary-label');

  image.onload = () => {
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = image.naturalWidth;
    sourceCanvas.height = image.naturalHeight;
    const context = sourceCanvas.getContext('2d', { willReadFrequently: true });
    if (!context) return;
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height);
    const isRed = (red, green, blue) => red > 45 && red > green * 1.15 && red > blue * 1.05;
    const isVisible = (red, green, blue) => Math.max(red, green, blue) > 28;
    const isNeutralText = (red, green, blue) => isVisible(red, green, blue) && Math.max(red, green, blue) - Math.min(red, green, blue) < 38;
    const isLeftMark = (red, green, blue, x) => isVisible(red, green, blue) && x < sourceCanvas.width * .25;
    const isRightLabel = (red, green, blue, x) => isVisible(red, green, blue) && x >= sourceCanvas.width * .25;
    const isolate = scene.dataset.isolate || 'all';

    try {
      const logoUrl = cropLayer(pixels, sourceCanvas.width, sourceCanvas.height, isolate === 'red' ? isRed : isolate === 'left' ? isLeftMark : isVisible);
      const labelUrl = isolate === 'red' || isolate === 'left'
        ? cropLayer(pixels, sourceCanvas.width, sourceCanvas.height, isolate === 'red' ? isNeutralText : isRightLabel)
        : null;
      renderLogoLayers(spinner, logoUrl || source);
      if (labelUrl && label) label.src = labelUrl;
    } catch {
      renderLogoLayers(spinner, source);
    }
  };

  image.onerror = () => renderLogoLayers(spinner, source);
  image.src = source;
}

document.querySelectorAll('.logo-3d-scene').forEach(setupLogo);
