import { MEDIA } from '../data/media.js';

const MANIFESTO_TEXT =
  'From the abattoir dock to the final retail carton — every cut, every spice blend, every degree Celsius, and every Halal certificate stays unbroken in one living timeline.';

const TRUST_SIGNALS = [
  { label: 'Halal Audits', value: 'HMA · ISNA · HQC Ready' },
  { label: 'Floor Labeling', value: '< 200ms Scale-to-ZPL' },
  { label: 'Cold-Chain Gate', value: '≤ 4.0°C Probe Enforcement' },
  { label: 'Recall Speed', value: '1-Click Backward & Forward' },
];

function renderManifestoWords() {
  return MANIFESTO_TEXT.split(' ')
    .map((word) => `<span class="hero-word inline-block opacity-20 transition-none">${word}&nbsp;</span>`)
    .join('');
}

export function renderHero() {
  const mediaLayer = MEDIA.heroVideo
    ? `<video
        class="hero-bg-media frost-abs inset-0 h-full w-full object-cover"
        autoplay
        muted
        loop
        playsinline
        poster="${MEDIA.heroPoster}"
      >
        <source src="${MEDIA.heroVideo}" type="video/mp4" />
      </video>`
    : `<img
        src="${MEDIA.heroPoster}"
        alt="Clean, sunlit Halal meat and poultry processing floor with stainless steel worktables"
        class="hero-bg-media frost-abs inset-0 h-full w-full object-cover object-center will-change-transform"
        decoding="async"
      />`;

  return `
  <section
    id="overview"
    data-chapter="1"
    data-chapter-title="Hero & Manifesto"
    class="relative overflow-hidden bg-[#201f1a] text-white"
  >
    <div id="hero-pin-stage" class="relative flex min-h-screen w-full flex-col justify-between overflow-hidden">
      <!-- Ambient Backdrop (Pixabay/Generated Editorial Image or Video with Ken Burns drift) -->
      <div class="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#615e50]">
        ${mediaLayer}
        <div class="absolute inset-0 bg-gradient-to-t from-[#201f1a]/75 via-[#201f1a]/20 to-[#201f1a]/35"></div>
      </div>

      <!-- 50/50 Dark Grainy Frosted Curtain (expands to 100% on scroll) -->
      <div
        id="hero-frost-curtain"
        class="glass-frost-dark noise-strong pointer-events-none absolute inset-y-0 left-0 z-10 w-full md:w-1/2"
        style="border-radius: 0; border-top: 0; border-bottom: 0; border-left: 0; border-right: 1px solid rgba(255,255,255,0.18);"
        aria-hidden="true"
      ></div>

      <!-- Horizontal Halal Chain-of-Custody Timeline (spans across the 50/50 split) -->
      <div
        id="hero-timeline"
        class="pointer-events-none absolute inset-x-0 top-[54%] z-20 hidden -translate-y-1/2 items-center md:flex"
        aria-hidden="true"
      >
        <div class="h-px flex-1 bg-gradient-to-r from-white/15 via-white/45 to-white/60"></div>
        <div class="glass-frost-dark mx-4 inline-flex items-center gap-3 rounded-full px-4 py-2 text-white shadow-2xl">
          <span class="amber-dot relative z-[2]"></span>
          <span class="relative z-[2] font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-white/95">
            SLAUGHTER DATE · 2.1°C DOCK PROBE · HMA VERIFIED · GS1-128 PRINTED
          </span>
        </div>
        <div class="h-px w-[12vw] bg-gradient-to-r from-white/60 to-white/15"></div>
      </div>

      <!-- Initial Hero Foreground Layer -->
      <div id="hero-intro-layer" class="relative z-30 flex min-h-screen flex-col justify-between pb-8 pt-24 md:pt-28">
        <div class="site-grid items-start">
          <div class="col-span-4 md:col-span-6 lg:pr-12">
            <span class="mono-pill mono-pill--glass">
              <span class="amber-dot" style="width:6px;height:6px"></span>
              Halal Meat &amp; Poultry Traceability
            </span>

            <h1 class="h1-editorial mt-7 max-w-[13ch] text-white">
              Every kilogram. Verified Halal. Traced in seconds.
            </h1>

            <p class="mt-6 max-w-[44ch] text-[16px] leading-relaxed text-white/80 md:text-[17px]">
              Built for Muslim abattoirs, cutting plants, and further processors. Enforce cold-chain gatekeeping, automate scale-to-thermal labels in under 200ms, and answer any audit or recall in one click.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                data-presenter-start
                class="btn-pill shadow-xl"
              >
                <span class="amber-dot" style="width:7px;height:7px"></span>
                <span>Start CEO Presentation</span>
                <i data-lucide="play" class="h-3.5 w-3.5 fill-current"></i>
              </button>

              <a
                href="#scale-demo"
                data-nav-jump="#scale-demo"
                class="btn-pill btn-pill--ghost border-white/35 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
              >
                <span>Live Scale Simulator</span>
                <i data-lucide="arrow-down-right" class="h-4 w-4"></i>
              </a>
            </div>
          </div>

          <!-- Right-half subtle floating live plant summary pill on desktop -->
          <div class="hidden md:col-span-6 md:flex md:justify-end">
            <div class="glass-frost-dark rounded-2xl px-4 py-3 text-right">
              <div class="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#ebab66]">Plant Floor Telemetry</div>
              <div class="mt-1 font-serif-display text-xl text-white">Lot #22034.01 · 100% Halal Verified</div>
              <div class="mt-0.5 font-mono-tech text-[10px] text-white/65">REC-01 2.1°C · ZPL :9100 ONLINE</div>
            </div>
          </div>
        </div>

        <!-- Bottom 4-Column Trust Strip -->
        <div class="site-grid mt-12">
          <div class="col-span-4 grid grid-cols-2 gap-4 border-t border-white/20 pt-5 md:col-span-12 md:grid-cols-4 md:gap-6">
            ${TRUST_SIGNALS.map(
              (item) => `
              <div>
                <div class="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-white/55">${item.label}</div>
                <div class="mt-1 text-[13.5px] font-semibold text-white/95 md:text-[14.5px]">${item.value}</div>
              </div>`,
            ).join('')}
          </div>
        </div>
      </div>

      <!-- Scroll-Scrubbed CEO Manifesto Layer (fades in once frost curtain expands to 100%) -->
      <div
        id="hero-manifesto-layer"
        class="pointer-events-none absolute inset-0 z-30 flex items-center opacity-0"
        aria-hidden="true"
      >
        <div class="site-grid items-center">
          <!-- Left vertical scroll progress rail -->
          <div class="hidden md:col-span-2 md:flex md:items-center md:gap-4">
            <div class="relative h-44 w-px bg-white/20">
              <span
                id="hero-rail-thumb"
                class="absolute left-[-1px] top-0 block h-full w-[3px] origin-top rounded-full bg-[#ebab66]"
                style="transform: scaleY(0)"
              ></span>
            </div>
            <div class="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/60">
              <div>01 · Thesis</div>
              <div class="mt-2 text-white">Halal Chain</div>
            </div>
          </div>

          <div class="col-span-4 md:col-span-9">
            <span class="mono-pill mono-pill--glass mb-6">
              <span class="amber-dot" style="width:6px;height:6px"></span>
              Why TraceApp Exists
            </span>
            <p class="font-serif-display text-[clamp(1.75rem,3.4vw,3.35rem)] leading-[1.16] tracking-[-0.01em] text-white">
              ${renderManifestoWords()}
            </p>
            <div class="mt-8 flex items-center gap-4 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-white/60">
              <span>Scroll to see the difference</span>
              <span class="h-px w-12 bg-white/35"></span>
              <span class="text-[#c7d2ac]">PO# = Lot# · Zero Spreadsheets</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function initHero(gsap, ScrollTrigger) {
  const section = document.getElementById('overview');
  const stage = document.getElementById('hero-pin-stage');
  const curtain = document.getElementById('hero-frost-curtain');
  const intro = document.getElementById('hero-intro-layer');
  const timeline = document.getElementById('hero-timeline');
  const manifesto = document.getElementById('hero-manifesto-layer');
  const railThumb = document.getElementById('hero-rail-thumb');
  const bgMedia = section?.querySelector('.hero-bg-media');
  const words = section ? Array.from(section.querySelectorAll('.hero-word')) : [];

  if (!section || !stage || !gsap || !ScrollTrigger) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.matchMedia('(min-width: 768px)').matches;

  // Ambient Ken Burns motion on the generated Halal plant poster
  if (!reduced && bgMedia) {
    gsap.fromTo(
      bgMedia,
      { scale: 1.02, xPercent: -1.2 },
      { scale: 1.1, xPercent: 1.2, duration: 18, repeat: -1, yoyo: true, ease: 'sine.inOut' },
    );
  }

  if (reduced) {
    if (manifesto) manifesto.style.display = 'none';
    return;
  }

  // Hero -> Manifesto pinned scrub sequence on desktop/tablet
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: isDesktop ? '+=1550' : '+=950',
      pin: stage,
      scrub: 0.7,
      anticipatePin: 1,
    },
  });

  // 1. Expand 50% grainy frost curtain to 100%, fade/blur initial hero copy
  tl.to(
    curtain,
    { width: '100%', duration: 0.35, ease: 'power2.inOut' },
    0,
  )
    .to(
      [intro, timeline],
      { opacity: 0, filter: 'blur(8px)', y: -24, duration: 0.28, ease: 'power2.in' },
      0.04,
    )
    .to(
      manifesto,
      { opacity: 1, duration: 0.18, ease: 'power1.out' },
      0.28,
    )
    .to(
      words,
      { opacity: 1, stagger: 0.018, duration: 0.45, ease: 'none' },
      0.34,
    )
    .to(
      railThumb,
      { scaleY: 1, duration: 0.6, ease: 'none' },
      0.32,
    );
}
