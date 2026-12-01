import { MEDIA } from '../data/media.js';

/**
 * Chapter 03 — How It Works.
 * Sticky two-column split: a crossfading real-UI showcase frame (left) synced
 * to five scroll-driven, clickable operational steps (right).
 */

const STEPS = [
  {
    id: '01',
    badge: 'RECEIVE & PROBE',
    shot: 'receiving',
    alt: 'TraceApp receiving list with temperature probe and Halal certificate checks',
    telemetry: 'STEP 01 · 2.1°C VERIFIED · REC-01',
    title: 'Every delivery passes a Halal & cold-chain gate at the dock.',
    copy:
      'Receivers scan the supplier GS1-128 case label and TraceApp auto-fills product, weight and kill date. A mandatory probe reading blocks anything above 4.0°C, and the Halal certificate number is validated before a single box enters the plant.',
    savers: ['Purchasing Profiles 1-click repeat POs', 'Auto Kill-Date Expiry'],
  },
  {
    id: '02',
    badge: 'DISASSEMBLE & PROCESS',
    shot: 'disassembly',
    alt: 'TraceApp carcass and primal disassembly plans',
    telemetry: 'STEP 02 · YIELD 92.4% · LOT 22034.01',
    title: 'Carcass to primal to retail cut, without losing the thread.',
    copy:
      'A guided 4-stage production wizard with rolling 2-step floor tracking breaks each beef, lamb or poultry lot into its expected cuts. Recipe Versioning protects past audits, while dynamic labor costing and yield variance surface live on the floor instead of on next month\u2019s P&L.',
    savers: ['4-Stage Progressive Wizard', 'Recipe Versioning & Live Labor Cost'],
  },
  {
    id: '03',
    badge: 'WEIGH & INSTANT LABEL',
    shot: 'scaleBindings',
    alt: 'TraceApp scale and printer binding settings',
    telemetry: 'STEP 03 · NET 14.35 KG · ZPL 174 MS',
    title: 'The scale settles, and the label prints itself.',
    copy:
      'Each floor scale is bound to a Zebra printer. When the weight is stable, TraceApp removes the tare, saves the produced unit, and prints a GS1-128 label with lot, net weight and best-before date in under 200 ms. Nobody types anything.',
    savers: ['Zero-click RS-232/TCP Scale Listener'],
  },
  {
    id: '04',
    badge: '3D WAREHOUSE DIGITAL TWIN',
    shot: 'warehouseLayout',
    alt: 'TraceApp Three.js 3D warehouse digital twin and cold-room layout',
    telemetry: 'STEP 04 · 3D RACK C-04 · −18.0°C HOLD',
    title: 'Inspect every rack and pallet in a live 3D warehouse twin.',
    copy:
      'Our Three.js 3D Warehouse Builder & Product Finder gives instant spatial awareness of every cooler and freezer from any desk. Pickers follow strict FEFO guidance, and quarantined lots lock in place so they can never ship by mistake.',
    savers: ['3D Warehouse Digital Twin', 'Strict FEFO Dispatch & Quarantine Bins'],
  },
  {
    id: '05',
    badge: 'SHIP & TRACE IN 1 CLICK',
    shot: 'traceabilityTree',
    alt: 'TraceApp parent-child traceability genealogy tree',
    telemetry: 'STEP 05 · RECALL TRACE · 0.8 SEC',
    title: 'From one retail carton back to the abattoir in seconds.',
    copy:
      'Sales orders are allocated FEFO and shipped with an ASN. If an auditor or a customer asks, a single click walks the parent-child tree backward to the supplier and kill date, and forward to every customer who received that lot.',
    savers: ['1-Click Backward & Forward Recall', 'Audit-ready PDF & Excel'],
  },
];

const ICON_CHECK =
  '<svg aria-hidden="true" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg>';

const ICON_ARROW =
  '<svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

function renderSaver(text) {
  return `
    <li class="inline-flex items-center gap-2 rounded-full border border-[#413f32]/15 bg-white/70 px-3 py-1.5 text-[12.5px] font-medium text-[#413f32]">
      <span class="grid h-4 w-4 place-items-center rounded-full bg-[#c7d2ac] text-[#413f32]">${ICON_CHECK}</span>
      ${text}
    </li>`;
}

function renderStep(step, index) {
  const src = MEDIA.screenshots[step.shot];
  return `
    <article
      class="hiw-step group relative cursor-pointer rounded-[28px] px-5 py-7 outline-none transition-colors duration-500 md:px-7 lg:min-h-[62vh] lg:py-10 focus-visible:ring-2 focus-visible:ring-[#413f32]/40"
      data-hiw-step="${index}"
      tabindex="0"
      role="button"
      aria-label="Preview step ${step.id}: ${step.badge}"
      aria-pressed="${index === 0 ? 'true' : 'false'}">
      <div class="flex flex-wrap items-center gap-2">
        <span class="mono-pill hiw-num inline-flex items-center rounded-full bg-[#413f32] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-white">${step.id}</span>
        <span class="mono-pill inline-flex items-center rounded-full border border-[#413f32]/25 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#413f32]">${step.badge}</span>
      </div>
      <h4 class="font-serif-display mt-5 max-w-[30ch] text-[clamp(1.55rem,2.2vw,2.15rem)] leading-[1.12] text-[#201f1a]" style="font-family: var(--font-serif);">
        ${step.title}
      </h4>
      <p class="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[#413f32]/80">${step.copy}</p>
      <ul class="mt-5 flex flex-wrap gap-2">${step.savers.map(renderSaver).join('')}</ul>

      <figure class="mt-6 overflow-hidden rounded-[22px] border border-white/60 bg-[#201f1a] shadow-[0_18px_40px_-24px_rgba(32,31,26,0.55)] lg:hidden">
        <img src="${src}" alt="${step.alt}" loading="lazy" decoding="async" class="block aspect-[16/10] w-full object-cover object-left-top" />
        <figcaption class="flex items-center gap-2 bg-[#201f1a] px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/80">
          <span class="h-1.5 w-1.5 rounded-full bg-[#ebab66] shadow-[0_0_10px_#ebab66]"></span>${step.telemetry}
        </figcaption>
      </figure>
    </article>`;
}

function renderShowcase() {
  const frames = STEPS.map(
    (step, i) => `
      <img
        src="${MEDIA.screenshots[step.shot]}"
        alt="${step.alt}"
        data-hiw-frame="${i}"
        decoding="async"
        ${i === 0 ? '' : 'loading="lazy"'}
        class="absolute inset-0 h-full w-full object-cover object-left-top"
        style="opacity:${i === 0 ? 1 : 0}" />`
  ).join('');

  const bars = Array.from({ length: 7 }, (_, i) => `<span class="hiw-bar" style="animation-delay:${(i * 0.18).toFixed(2)}s"></span>`).join('');

  return `
    <div class="hiw-frame relative overflow-hidden rounded-[32px] border border-white/70 bg-[#201f1a] shadow-[0_40px_80px_-40px_rgba(32,31,26,0.6)]">
      <div class="relative aspect-[4/3] w-full xl:aspect-[16/12]">
        ${frames}
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#201f1a]/55 via-transparent to-[#201f1a]/10"></div>
        <div class="hiw-bars pointer-events-none absolute right-5 top-5 bottom-20 flex items-stretch gap-[5px]" aria-hidden="true">${bars}</div>

        <div class="absolute left-4 top-4 flex items-center gap-2">
          <span class="mono-pill inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#413f32] backdrop-blur">
            <span class="h-1.5 w-1.5 rounded-full bg-[#7a9a3a]"></span>LIVE · TRACEAPP UI
          </span>
        </div>

        <div class="glass-frost-dark absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:right-auto">
          <span class="relative z-[2] flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white">
            <span class="hiw-dot h-2 w-2 shrink-0 rounded-full bg-[#ebab66]"></span>
            <span data-hiw-telemetry>${STEPS[0].telemetry}</span>
          </span>
        </div>
      </div>
    </div>
    <div class="mt-4 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#413f32]/70">
      <span><span data-hiw-counter>01</span> / 05</span>
      <span data-hiw-badge>${STEPS[0].badge}</span>
    </div>`;
}

export function renderHowItWorks() {
  return `
  <section
    id="how-it-works"
    data-chapter="3"
    data-chapter-title="How It Works"
    class="relative z-10 rounded-b-[48px] bg-[#e3e9d5] pb-20 pt-24 text-[#201f1a] lg:rounded-b-[80px] lg:pb-32 lg:pt-32">
    <style>
      #how-it-works .hiw-bar{display:block;width:2px;border-radius:2px;background:linear-gradient(to bottom,rgba(255,255,255,0),rgba(255,255,255,.85),rgba(255,255,255,0));transform-origin:center;animation:hiw-trace 2.4s ease-in-out infinite;opacity:.75}
      @keyframes hiw-trace{0%,100%{transform:scaleY(.25);opacity:.25}50%{transform:scaleY(1);opacity:.9}}
      #how-it-works .hiw-dot{box-shadow:0 0 0 0 rgba(235,171,102,.7);animation:hiw-pulse 1.8s ease-out infinite}
      @keyframes hiw-pulse{0%{box-shadow:0 0 0 0 rgba(235,171,102,.65)}100%{box-shadow:0 0 0 10px rgba(235,171,102,0)}}
      #how-it-works .hiw-step{opacity:.5}
      #how-it-works .hiw-step.is-active{opacity:1;background:rgba(255,255,255,.55)}
      #how-it-works .hiw-step:hover{opacity:1}
      @media (prefers-reduced-motion: reduce){#how-it-works .hiw-bar,#how-it-works .hiw-dot{animation:none}}
    </style>

    <div class="site-grid mx-auto w-[min(calc(100%-2.5rem),105rem)]">
      <!-- 3-zone header -->
      <header class="col-span-full grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
        <div class="md:col-span-3">
          <span class="mono-pill inline-flex items-center gap-2 rounded-full border border-[#413f32]/25 bg-white/50 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#413f32]">
            <span class="h-1.5 w-1.5 rounded-full bg-[#ebab66]"></span>HOW IT WORKS
          </span>
        </div>
        <div class="md:col-span-6">
          <h2 class="h2-editorial font-serif-display text-[clamp(2rem,3.3vw,3.1rem)] leading-[1.08] text-[#201f1a]" style="font-family: var(--font-serif);">
            Small box scan. Complete plant control.
          </h2>
          <p class="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-[#413f32]/80">
            Five moves run your entire Halal operation, from the receiving dock to the customer\u2019s door. Each one is captured automatically, linked to its lot, and ready for an auditor the moment it happens.
          </p>
        </div>
        <div class="md:col-span-3 md:flex md:justify-end">
          <a href="#scale-demo" class="cta-dots inline-flex items-center gap-2 text-[14px] font-semibold text-[#201f1a]" data-hiw-cta>
            <span>Launch live scale demo</span>${ICON_ARROW}
          </a>
        </div>
      </header>

      <!-- Sticky 2-column split -->
      <div class="col-span-full mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
        <div class="hidden lg:col-span-6 lg:block xl:col-span-7">
          <div class="lg:sticky lg:top-28">${renderShowcase()}</div>
        </div>

        <div class="relative lg:col-span-6 xl:col-span-5">
          <!-- progress rail -->
          <div class="pointer-events-none absolute bottom-6 left-0 top-6 hidden w-px bg-[#413f32]/15 md:block" aria-hidden="true">
            <span data-hiw-thumb class="absolute left-[-1px] top-0 block h-full w-[3px] origin-top rounded-full bg-[#413f32]" style="transform:scaleY(0)"></span>
          </div>
          <div class="flex flex-col gap-3 md:pl-6" data-hiw-steps>
            ${STEPS.map(renderStep).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function initHowItWorks(gsap, ScrollTrigger) {
  const section = document.getElementById('how-it-works');
  if (!section) return;

  const steps = Array.from(section.querySelectorAll('[data-hiw-step]'));
  const frames = Array.from(section.querySelectorAll('[data-hiw-frame]'));
  const telemetry = section.querySelector('[data-hiw-telemetry]');
  const counter = section.querySelector('[data-hiw-counter]');
  const badge = section.querySelector('[data-hiw-badge]');
  const thumb = section.querySelector('[data-hiw-thumb]');
  const stepsWrap = section.querySelector('[data-hiw-steps]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let active = -1;

  function setActive(index) {
    if (index === active || index < 0 || index >= STEPS.length) return;
    const prev = active;
    active = index;

    steps.forEach((el, i) => {
      el.classList.toggle('is-active', i === index);
      el.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });

    frames.forEach((img, i) => {
      if (i === index) {
        gsap.fromTo(
          img,
          { opacity: prev === -1 ? 1 : 0, scale: reduced ? 1 : 1.035 },
          { opacity: 1, scale: 1, duration: reduced ? 0 : 0.8, ease: 'power2.out', overwrite: true }
        );
      } else {
        gsap.to(img, { opacity: 0, duration: reduced ? 0 : 0.6, ease: 'power2.out', overwrite: true });
      }
    });

    const step = STEPS[index];
    if (telemetry) {
      gsap.to(telemetry, {
        opacity: 0,
        y: -4,
        duration: reduced ? 0 : 0.18,
        onComplete: () => {
          telemetry.textContent = step.telemetry;
          gsap.fromTo(telemetry, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: reduced ? 0 : 0.3 });
        },
      });
    }
    if (counter) counter.textContent = step.id;
    if (badge) badge.textContent = step.badge;
  }

  setActive(0);

  // Scroll-sync: each step activates as it crosses the viewport centre.
  steps.forEach((el, i) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => {
        if (self.isActive) setActive(i);
      },
    });
  });

  // Progress rail thumb.
  if (thumb && stepsWrap) {
    gsap.to(thumb, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: stepsWrap, start: 'top 55%', end: 'bottom 55%', scrub: 0.4 },
    });
  }

  // Entrance reveal for header + steps.
  if (!reduced) {
    gsap.from(section.querySelectorAll('header > *'), {
      y: 28,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%', once: true },
    });
  }

  // Click / keyboard: jump to and preview a step.
  function jumpTo(i) {
    setActive(i);
    const target = steps[i];
    if (!target) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop) return; // mobile: steps carry their own inline screenshot; just highlight.
    const offset = -Math.round(window.innerHeight * 0.3);
    const lenis = window.lenis || window.__lenis;
    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo(target, { offset, duration: 1.1 });
    } else if (gsap.plugins && gsap.plugins.scrollTo) {
      gsap.to(window, { duration: 1, ease: 'power2.inOut', scrollTo: { y: target, offsetY: -offset } });
    } else {
      const y = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  steps.forEach((el, i) => {
    el.addEventListener('click', () => jumpTo(i));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        jumpTo(i);
      }
    });
  });

  // Keep the CTA smooth with Lenis when available.
  const cta = section.querySelector('[data-hiw-cta]');
  const lenisRef = () => window.lenis || window.__lenis;
  if (cta) {
    cta.addEventListener('click', (e) => {
      const lenis = lenisRef();
      const dest = document.getElementById('scale-demo');
      if (lenis && dest) {
        e.preventDefault();
        lenis.scrollTo(dest, { offset: 0, duration: 1.3 });
      }
    });
  }

  // Refresh once screenshots are decoded so trigger positions stay exact.
  frames.concat(Array.from(section.querySelectorAll('figure img'))).forEach((img) => {
    if (!img.complete) img.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  });
}
