const root = document.querySelector('#top');
const mobile = matchMedia('(max-width: 760px)');
let menuOpen = false;

function setMenu(open) {
  menuOpen = open && mobile.matches;
  root.querySelector('.menu-toggle').setAttribute('aria-expanded', String(menuOpen));
  root.querySelector('.header').toggleAttribute('data-menu-open', menuOpen);
}

function selectView(key, focus = false) {
  for (const tab of root.querySelectorAll('[data-view]')) {
    const selected = tab.dataset.view === key;
    const panel = root.querySelector(`#view-${tab.dataset.view}`);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    const horizontal = panel.closest('.calendar-journey')?.hasAttribute('data-horizontal');
    panel.hidden = !horizontal && !selected;
    if (horizontal) panel.setAttribute('aria-hidden', String(!selected));
    else panel.removeAttribute('aria-hidden');
    panel.tabIndex = selected ? 0 : -1;
    if (selected || horizontal) {
      const img = panel.querySelector('[data-src]');
      if (img) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      }
      if (focus && selected) tab.focus({ preventScroll: true });
    }
  }
}

function initialize() {
  document.documentElement.classList.add('js');
  root.querySelector('.menu-toggle').hidden = false;
  const tabs = root.querySelector('[data-tabs]');
  tabs?.setAttribute('role', 'tablist');
  for (const tab of tabs?.querySelectorAll('[data-view]') ?? []) {
    const panel = root.querySelector(`#view-${tab.dataset.view}`);
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
  }
  const firstTab = tabs?.querySelector('[data-view]');
  if (firstTab) selectView(firstTab.dataset.view);
  for (const button of root.querySelectorAll('[data-step]')) {
    button.disabled = false;
    button.setAttribute('aria-pressed', String(button.dataset.step === '0'));
  }
  root.querySelector('.header').toggleAttribute('data-scrolled', scrollY > 12);
}

root.addEventListener('click', (event) => {
  if (event.target.closest('.menu-toggle')) setMenu(!menuOpen);
  if (event.target.closest('#site-nav a, .get')) setMenu(false);
  const step = event.target.closest('[data-step]');
  if (step) {
    selectStep(step.dataset.step);
    if (workflow?.hasAttribute('data-scroll-story')) {
      const { start, travel } = workflowRange();
      window.scrollTo({ top: scrollY + start + travel * Number(step.dataset.step) / (workflowSteps.length - 1), behavior: 'instant' });
    }
  }
  const tab = event.target.closest('[data-view]');
  if (tab && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    navigateView(tab);
  }
});

document.addEventListener('click', (event) => {
  if (menuOpen && !event.target.closest('.header')) setMenu(false);
});
root.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuOpen) {
    setMenu(false);
    root.querySelector('.menu-toggle').focus();
  }
  const tab = event.target.closest('[data-view]');
  if (!tab) return;
  const tabs = [...root.querySelectorAll('[data-view]')];
  const i = tabs.indexOf(tab);
  const target = { ArrowLeft: (i - 1 + tabs.length) % tabs.length, ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
  if (target !== undefined || event.key === ' ') {
    event.preventDefault();
    navigateView(tabs[target ?? i], true);
  }
});
function selectStep(key) {
  for (const button of root.querySelectorAll('[data-step]')) button.setAttribute('aria-pressed', String(button.dataset.step === key));
  for (const panel of root.querySelectorAll('[data-demo-frame]')) {
    panel.hidden = panel.dataset.demoFrame !== key;
    const image = panel.hidden ? null : panel.querySelector('[data-src]');
    if (image) {
      image.src = image.dataset.src;
      image.removeAttribute('data-src');
    }
  }
}

const hero = root.querySelector('.hero-window');
const motion = matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
const storyMotion = matchMedia('(min-width: 900px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)');
const calendar = root.querySelector('[data-calendar-journey]');
const calendarSticky = calendar?.querySelector('.calendar-sticky');
const calendarTabs = [...(calendar?.querySelectorAll('[data-view]') ?? [])];
const workflow = root.querySelector('.workflow-story');
const workflowSticky = workflow?.querySelector('.workflow-sticky');
const workflowHeading = workflow?.querySelector('.heading');
const workflowSteps = [...(workflow?.querySelectorAll('[data-step]') ?? [])];
const clamp = (value, max) => Math.max(0, Math.min(max, value));
const stickyTop = () => header.offsetHeight + 20;

function navigateView(tab, focus = false) {
  if (calendar?.hasAttribute('data-horizontal')) {
    const index = calendarTabs.indexOf(tab);
    const travel = calendar.offsetHeight - calendarSticky.offsetHeight;
    window.scrollTo({ top: scrollY + calendar.getBoundingClientRect().top - stickyTop() + travel * index / (calendarTabs.length - 1), behavior: 'instant' });
  }
  selectView(tab.dataset.view, focus);
  scrollPreview();
}

function updateStoryMode() {
  if (calendar) {
    calendar.toggleAttribute('data-horizontal', storyMotion.matches);
    const selected = calendarTabs.find((tab) => tab.getAttribute('aria-selected') === 'true') ?? calendarTabs[0];
    selectView(selected.dataset.view);
  }
  workflow?.toggleAttribute('data-scroll-story', storyMotion.matches);
  sizeWorkflow();
  scrollPreview();
}

function updateStories() {
  if (!storyMotion.matches) return;
  if (calendar) {
    const travel = Math.max(1, calendar.offsetHeight - calendarSticky.offsetHeight);
    const position = clamp((stickyTop() - calendar.getBoundingClientRect().top) / travel, 1) * (calendarTabs.length - 1);
    calendar.style.setProperty('--calendar-shift', `${-position * 100}%`);
    const selected = calendarTabs[Math.round(position)];
    if (selected.getAttribute('aria-selected') !== 'true' && !calendar.querySelector('.view-panel:focus-within')) selectView(selected.dataset.view);
  }
  if (workflow) {
    const { start, travel } = workflowRange();
    const progress = clamp(-start / travel, 1);
    workflow.style.setProperty('--workflow-nav-shift', `${(0.5 - progress) * 24}px`);
    const next = workflowSteps[Math.round(progress * (workflowSteps.length - 1))];
    if (next.getAttribute('aria-pressed') !== 'true') selectStep(next.dataset.step);
  }
}

function workflowRange() {
  const stickyTop = header.offsetHeight + 16;
  return {
    start: workflow.getBoundingClientRect().top - stickyTop,
    travel: Math.max(1, workflow.offsetHeight - workflowSticky.offsetHeight),
  };
}

function sizeWorkflow() {
  if (!workflow?.hasAttribute('data-scroll-story')) return;
  const afterHeading = innerHeight - header.offsetHeight - 16 - workflowHeading.offsetHeight
    - parseFloat(getComputedStyle(workflowHeading).marginBottom);
  workflow.style.setProperty('--workflow-body-height', `${Math.max(270, afterHeading - 22)}px`);
  workflow.style.setProperty('--workflow-image-height', `${Math.max(220, afterHeading - 52)}px`);
}

const header = root.querySelector('.header');
const scenes = [...root.querySelectorAll('.scroll-window, .workflow-preview, .showcase .view-panel .window')];
let tick = 0;
function scrollPreview() {
  if (tick) return;
  tick = requestAnimationFrame(() => {
    tick = 0;
    header.toggleAttribute('data-scrolled', scrollY > 12);
    updateStories();
    if (motion.matches) {
      const offsets = scenes.map((scene) => {
        if (!scene.getClientRects().length) return 0;
        const bounds = scene.parentElement.getBoundingClientRect();
        return Math.max(-14, Math.min(14, (innerHeight / 2 - bounds.top - bounds.height / 2) * .042));
      });
      scenes.forEach((scene, i) => scene.style.setProperty('--scene-shift', `${offsets[i]}px`));
    }
    if (hero && motion.matches) hero.style.setProperty('--window-shift', `${Math.min(Math.max(scrollY, 0) * .095, 27)}px`);
  });
}
window.addEventListener('scroll', scrollPreview, { passive: true });
window.addEventListener('resize', () => { sizeWorkflow(); scrollPreview(); }, { passive: true });
document.fonts?.ready.then(sizeWorkflow);
motion.addEventListener('change', scrollPreview);
storyMotion.addEventListener('change', updateStoryMode);
mobile.addEventListener('change', () => setMenu(false));
initialize();
updateStoryMode();
