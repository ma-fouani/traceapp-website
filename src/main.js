import './styles/tokens.css';
import './styles/main.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Languages,
  Maximize2,
  Menu,
  MoveHorizontal,
  PenLine,
  Play,
  Printer,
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
import { renderProductTour, initProductTour } from './sections/productTour.js';
import { renderBeforeAfter, initBeforeAfter } from './sections/beforeAfter.js';
import { renderScaleDemo, initScaleDemo } from './sections/scaleDemo.js';
import { renderHalalAuthority, initHalalAuthority } from './sections/halalAuthority.js';
import { renderFooter, initFooter } from './sections/footer.js';
import { initPresenterMode } from './core/presenterMode.js';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const app = document.getElementById('app');
if (app) {
  app.innerHTML = [
    renderHeader(),
    '<main id="main-content">',
    renderHero(),
    renderDifference(),
    renderHowItWorks(),
    renderProductTour(),
    renderBeforeAfter(),
    renderScaleDemo(),
    renderHalalAuthority(),
    renderFooter(),
    '</main>',
  ].join('');
}

// Smooth Lenis scrolling synchronized directly with GSAP ScrollTrigger
const lenis = new Lenis({
  duration: 1.25,
  smoothWheel: true,
  wheelMultiplier: 0.95,
});
window.lenis = lenis;
window.__lenis = lenis;

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Initialize sections and CEO Presentation Mode
initHeader();
initHero(gsap, ScrollTrigger);
initDifference(gsap, ScrollTrigger);
initHowItWorks(gsap, ScrollTrigger);
initProductTour(gsap, ScrollTrigger);
initBeforeAfter(gsap, ScrollTrigger);
initScaleDemo(gsap, ScrollTrigger);
initHalalAuthority(gsap, ScrollTrigger);
initFooter(gsap, ScrollTrigger);
initPresenterMode(lenis, gsap);

// Hydrate Lucide icons across all rendered sections & presenter HUD
createIcons({
  icons: {
    ArrowDown,
    ArrowDownRight,
    ArrowRight,
    ArrowUp,
    ArrowUpRight,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Languages,
    Maximize2,
    Menu,
    MoveHorizontal,
    PenLine,
    Play,
    Printer,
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
