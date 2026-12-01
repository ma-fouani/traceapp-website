import './styles/tokens.css';
import './styles/main.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Languages,
  Maximize2,
  Menu,
  MoveHorizontal,
  PenLine,
  Repeat,
  RotateCcw,
  Scale,
  ShieldCheck,
  X,
  createIcons,
} from 'lucide';

import { renderHeader, initHeader } from './components/header.js';
import { renderHero, initHero } from './sections/hero.js';
import { renderDifference, initDifference } from './sections/difference.js';
import { renderHowItWorks, initHowItWorks } from './sections/howItWorks.js';
import { renderBeforeAfter, initBeforeAfter } from './sections/beforeAfter.js';
import { renderWarehouseTwin, initWarehouseTwin } from './sections/warehouseTwin.js';
import { renderHalalAuthority, initHalalAuthority } from './sections/halalAuthority.js';
import { renderFooter, initFooter } from './sections/footer.js';
import { initPresenterMode } from './core/presenterMode.js';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });

window.gsap = gsap;
window.ScrollTrigger = ScrollTrigger;

const app = document.getElementById('app');
if (app) {
  app.innerHTML = [
    renderHeader(),
    '<main id="main-content">',
    renderHero(),
    renderDifference(),
    renderHowItWorks(),
    renderBeforeAfter(),
    renderWarehouseTwin(),
    renderHalalAuthority(),
    renderFooter(),
    '</main>',
  ].join('');
}

// Initialize sections and Guided Navigation Mode
initHeader();
initHero(gsap, ScrollTrigger);
initDifference(gsap, ScrollTrigger);
initHowItWorks(gsap, ScrollTrigger);
initBeforeAfter(gsap, ScrollTrigger);
initWarehouseTwin(gsap, ScrollTrigger);
initHalalAuthority(gsap, ScrollTrigger);
initFooter(gsap, ScrollTrigger);
initPresenterMode(gsap, ScrollTrigger);

// Unified smooth scroll for any hash links not already handled by [data-nav-jump]
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  if (link.hasAttribute('data-nav-jump')) return;
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    gsap.to(window, {
      duration: 0.9,
      ease: 'power2.inOut',
      scrollTo: target,
      autoKill: true,
    });
  });
});

// Hydrate Lucide icons across all rendered sections & presenter HUD
createIcons({
  icons: {
    ArrowDown,
    ArrowRight,
    ArrowUp,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Languages,
    Maximize2,
    Menu,
    MoveHorizontal,
    PenLine,
    Repeat,
    RotateCcw,
    Scale,
    ShieldCheck,
    X,
  },
});

// Recalculate ScrollTrigger positions once web fonts and images finish loading
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    ScrollTrigger.refresh();
  });
}
