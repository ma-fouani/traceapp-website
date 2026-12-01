// Chapter 7: Halal Integrity & Enterprise Suite
// Based on traced.life's "Our Expertise" section: a hairline connector, a centered
// serif statement, an elliptical studio visual and a wide white "science" callout card.
import { MEDIA } from '../data/media.js';

const STATEMENT_LINES = [
  'No clipboards on the cutting line or the loading dock.',
  'Every recipe step, labor hour, and kilogram of yield accounted for live.',
  'Auditable Halal provenance, from intake through final delivery.',
];

const EXTRAS = [
  { icon: 'pen-line', label: 'Digital iForms & e-Signatures' },
  { icon: 'scale', label: 'Live Yield & Waste Variance' },
  { icon: 'repeat', label: 'Mid-Production Lot Branching' },
  { icon: 'shield-check', label: 'Smart FEFO & Forecasting' },
  { icon: 'languages', label: 'Bilingual EN / FR' },
];

const CERT_TICKS = ['HMA', 'ISNA', 'HQC'];

function renderConnector() {
  return `
    <div class="ha-connector relative mx-auto flex h-28 w-px flex-col items-center justify-between lg:h-36" aria-hidden="true">
      <span class="ha-connector-line absolute inset-0 w-px origin-top bg-[#182942]/25"></span>
      <span class="ha-tick relative z-[1] block h-[6px] w-[18px] rounded-full border border-[#182942]/25 bg-[#f5f8fa]"></span>
      <span class="ha-tick relative z-[1] block h-[6px] w-[18px] rounded-full border border-[#182942]/25 bg-[#f5f8fa]"></span>
      <span class="ha-tick relative z-[1] block h-[6px] w-[18px] rounded-full bg-[#3e97ff] shadow-[0_0_14px_rgba(62,151,255,0.75)]"></span>
    </div>`;
}

function renderOvalVisual() {
  return `
    <div class="ha-visual relative mx-auto mt-14 w-[min(88vw,640px)] lg:mt-20">
      <!-- Soft blue studio halo, blurred with a grain edge -->
      <div class="ha-halo noise-overlay pointer-events-none absolute -inset-[9%] rounded-[50%] bg-[radial-gradient(closest-side,#bfdfff_0%,#d6eaff_55%,rgba(232,243,255,0)_100%)] opacity-90 blur-[6px]" aria-hidden="true"></div>
      <div class="ha-halo-ring pointer-events-none absolute -inset-[3.5%] rounded-[50%] border border-[#182942]/10" aria-hidden="true"></div>

      <figure class="oval-mask relative aspect-[16/10] w-full overflow-hidden rounded-[50%] bg-[#bfdfff] shadow-[0_40px_80px_-40px_rgba(15,27,45,0.55)]">
        <img
          class="ha-oval-img absolute inset-0 h-full w-full scale-[1.08] object-cover"
          src="${MEDIA.halalAuthorityImg}"
          alt="Halal-certified meat preparation in a clean, temperature-controlled processing room"
          loading="lazy"
          decoding="async"
        />
        <!-- Fallback composition, shown if the photo cannot load -->
        <div class="ha-oval-fallback absolute inset-0 hidden items-center justify-center bg-[radial-gradient(120%_90%_at_30%_25%,#e8f3ff_0%,#bfdfff_38%,#5b6d85_78%,#182942_100%)]" aria-hidden="true">
          <div class="flex items-end gap-[7px] opacity-80">
            ${[38, 62, 46, 84, 54, 70, 42].map((h) => `<span class="block w-[5px] rounded-full bg-white/80" style="height:${h}px"></span>`).join('')}
          </div>
          <span class="absolute bottom-[18%] font-serif-display text-5xl text-white/90 lg:text-6xl" lang="ar" dir="rtl">حلال</span>
        </div>
        <div class="pointer-events-none absolute inset-0 rounded-[50%] shadow-[inset_0_0_60px_rgba(15,27,45,0.28)]" aria-hidden="true"></div>
      </figure>

      <!-- Floating telemetry pin -->
      <div class="ha-pin glass-frost-dark absolute bottom-[6%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-white" style="position:absolute">
        <span class="relative z-[2] block h-2 w-2 rounded-full bg-[#3e97ff] shadow-[0_0_10px_#3e97ff]"></span>
        <span class="relative z-[2] font-mono-tech text-[10px] uppercase tracking-[0.14em] sm:text-[11px]">Lot 22034.01 · Halal verified · 2.1°C</span>
      </div>

      <!-- Certifier ticks orbiting the oval -->
      <div class="pointer-events-none absolute inset-x-0 -top-5 hidden justify-between px-[6%] sm:flex" aria-hidden="true">
        ${CERT_TICKS.map((c) => `<span class="ha-cert mono-pill rounded-full border border-[#182942]/15 bg-white px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#182942] shadow-[0_8px_20px_-12px_rgba(15,27,45,0.4)]">${c} ready</span>`).join('')}
      </div>
    </div>`;
}

function renderExtrasCard() {
  return `
    <article class="ha-card relative mx-auto mt-16 w-full max-w-[72rem] overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_30px_70px_-40px_rgba(15,27,45,0.45)] sm:p-8 lg:mt-24 lg:rounded-[36px] lg:p-10">
      <div class="grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-12">
        <!-- Overlapping circular screenshot thumbnails -->
        <div class="flex items-center gap-5">
          <div class="flex -space-x-5">
            <span class="ha-thumb relative block h-16 w-16 overflow-hidden rounded-full border-[3px] border-white bg-[#e8f3ff] shadow-[0_10px_24px_-10px_rgba(15,27,45,0.5)] lg:h-20 lg:w-20">
              <img src="${MEDIA.screenshots.digitalForms}" alt="TraceApp Digital iForms builder" class="h-full w-full object-cover object-left-top" loading="lazy" decoding="async" />
            </span>
            <span class="ha-thumb relative block h-16 w-16 overflow-hidden rounded-full border-[3px] border-white bg-[#e8f3ff] shadow-[0_10px_24px_-10px_rgba(15,27,45,0.5)] lg:h-20 lg:w-20">
              <img src="${MEDIA.screenshots.demandForecast}" alt="TraceApp demand forecasting dashboard" class="h-full w-full object-cover object-left-top" loading="lazy" decoding="async" />
            </span>
            <span class="ha-thumb relative flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-white bg-[#182942] font-mono-tech text-xs text-[#3e97ff] shadow-[0_10px_24px_-10px_rgba(15,27,45,0.5)] lg:h-20 lg:w-20">+5</span>
          </div>
          <span class="mono-pill rounded-full border border-[#182942]/15 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#182942] lg:hidden">Smart Operations Extras</span>
        </div>

        <div>
          <span class="mono-pill hidden rounded-full border border-[#182942]/15 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#182942] lg:inline-flex">Smart Operations Extras</span>
          <h3 class="h3-editorial font-serif-display mt-0 text-[#0f1b2d] lg:mt-4">Built for the people running compliance, purchasing, and margins.</h3>
          <ul class="mt-5 flex flex-wrap gap-2">
            ${EXTRAS.map(
              (x) => `
              <li class="ha-extra inline-flex items-center gap-2 rounded-full bg-[#f1f7fe] px-3 py-1.5 font-sans-ui text-[13px] font-medium text-[#182942]">
                <i data-lucide="${x.icon}" class="h-3.5 w-3.5 text-[#475569]"></i>${x.label}
              </li>`,
            ).join('')}
          </ul>
        </div>

        <a
          href="#contact"
          data-nav-jump="#contact"
          class="ha-cta group inline-flex items-center justify-center gap-3 self-start rounded-full bg-[#0f1b2d] py-2 pl-6 pr-2 font-sans-ui text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#182942] lg:self-center"
        >
          Schedule a Walkthrough
          <span class="flex h-9 w-9 items-center justify-center rounded-full bg-[#3e97ff] text-[#0f1b2d] transition-transform duration-300 group-hover:translate-x-0.5">
            <i data-lucide="arrow-right" class="h-4 w-4"></i>
          </span>
        </a>
      </div>

      <div class="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#182942]/10 pt-5 text-left">
        <span class="mono-pill mono-pill--sage">NEXT HORIZON</span>
        <p class="text-[13.5px] text-[#475569]">
          Structured plant data prepares your operation for supplier invoice OCR and private, offline operational AI.
        </p>
      </div>
    </article>`;
}

export function renderHalalAuthority() {
  return `
  <section id="halal-ready" data-chapter="7" data-chapter-title="Halal Standard" class="relative overflow-hidden bg-[#f5f8fa] pb-24 text-[#182942] lg:pb-36">
    ${renderConnector()}

    <div class="mx-auto flex w-[min(calc(100%-2.5rem),72rem)] flex-col items-center text-center">
      <span class="ha-reveal mono-pill mt-8 rounded-full border border-[#182942]/15 bg-white px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#182942]">HALAL INTEGRITY</span>

      <h2 class="ha-reveal h2-editorial font-serif-display mx-auto mt-7 max-w-[22ch] text-[#0f1b2d]">
        Built for HMA, ISNA &amp; HQC standards <em class="text-[#5b6d85]">—</em> at full plant speed.
      </h2>

      <div class="ha-reveal mt-7 flex items-center gap-3 font-sans-ui text-[13px] text-[#475569]">
        <img src="${MEDIA.screenshots.logo}" alt="" class="h-6 w-6 rounded-full bg-white object-contain p-0.5 shadow-[0_4px_10px_-4px_rgba(15,27,45,0.4)]" />
        <span><strong class="font-semibold text-[#182942]">TraceApp Food-Tech Engineering</strong> · Built for Halal Abattoirs &amp; Further Processors</span>
      </div>

      ${renderOvalVisual()}

      <div class="ha-statement mx-auto mt-16 max-w-[40rem] space-y-2 lg:mt-20">
        ${STATEMENT_LINES.map(
          (line) => `<p class="ha-line font-serif-display font-light text-[clamp(1.35rem,2.1vw,1.9rem)] leading-[1.25] text-[#0f1b2d] will-change-[opacity,filter,transform]">${line}</p>`,
        ).join('')}
      </div>

      ${renderExtrasCard()}
    </div>
  </section>`;
}

export function initHalalAuthority(gsap, ScrollTrigger) {
  const section = document.querySelector('#halal-ready');
  if (!section) return;

  // Show the fallback composition if the authority photo is missing.
  const img = section.querySelector('.ha-oval-img');
  const fallback = section.querySelector('.ha-oval-fallback');
  const showFallback = () => {
    if (img) img.style.display = 'none';
    if (fallback) {
      fallback.classList.remove('hidden');
      fallback.classList.add('flex');
    }
  };
  if (img) {
    img.addEventListener('error', showFallback, { once: true });
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) showFallback();
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !gsap || !ScrollTrigger) return;

  // Draw the hairline connector as the section enters.
  gsap.fromTo(
    section.querySelector('.ha-connector-line'),
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top 95%', end: 'top 45%', scrub: true },
    },
  );
  gsap.from(section.querySelectorAll('.ha-tick'), {
    scale: 0,
    opacity: 0,
    stagger: 0.12,
    duration: 0.5,
    ease: 'back.out(2)',
    scrollTrigger: { trigger: section, start: 'top 85%', toggleActions: 'play none none reverse' },
  });

  gsap.from(section.querySelectorAll('.ha-reveal'), {
    y: 28,
    opacity: 0,
    filter: 'blur(6px)',
    duration: 0.9,
    stagger: 0.12,
    ease: 'power3.out',
    clearProps: 'filter',
    scrollTrigger: { trigger: section, start: 'top 70%', toggleActions: 'play none none none' },
  });

  // Oval visual: soft scale-in plus a slow parallax inside the mask.
  const visual = section.querySelector('.ha-visual');
  gsap.from(visual.querySelector('.oval-mask'), {
    scale: 0.88,
    opacity: 0,
    duration: 1.2,
    ease: 'expo.out',
    scrollTrigger: { trigger: visual, start: 'top 80%', toggleActions: 'play none none none' },
  });
  gsap.from(visual.querySelector('.ha-halo'), {
    scale: 0.7,
    opacity: 0,
    duration: 1.6,
    ease: 'power2.out',
    scrollTrigger: { trigger: visual, start: 'top 80%', toggleActions: 'play none none none' },
  });
  gsap.fromTo(
    visual.querySelector('.ha-oval-img'),
    { yPercent: -5 },
    {
      yPercent: 5,
      ease: 'none',
      scrollTrigger: { trigger: visual, start: 'top bottom', end: 'bottom top', scrub: true },
    },
  );
  gsap.from(visual.querySelectorAll('.ha-pin, .ha-cert'), {
    y: 16,
    opacity: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power3.out',
    delay: 0.35,
    scrollTrigger: { trigger: visual, start: 'top 70%', toggleActions: 'play none none none' },
  });

  // Executive statement: smooth scroll blur-in reveal from muted & blurred to crisp.
  gsap.fromTo(
    section.querySelectorAll('.ha-line'),
    { opacity: 0.2, filter: 'blur(4px)', y: 12 },
    {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      stagger: 0.35,
      ease: 'none',
      scrollTrigger: {
        trigger: section.querySelector('.ha-statement'),
        start: 'top 85%',
        end: 'bottom 55%',
        scrub: true,
      },
    },
  );

  // Callout card and its thumbnails.
  const card = section.querySelector('.ha-card');
  gsap.from(card, {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' },
  });
  gsap.from(card.querySelectorAll('.ha-thumb'), {
    x: -18,
    opacity: 0,
    stagger: 0.1,
    duration: 0.6,
    ease: 'power3.out',
    delay: 0.25,
    scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' },
  });
  gsap.from(card.querySelectorAll('.ha-extra'), {
    y: 10,
    opacity: 0,
    stagger: 0.06,
    duration: 0.5,
    ease: 'power2.out',
    delay: 0.35,
    scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' },
  });
}
