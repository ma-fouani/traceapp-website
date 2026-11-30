import { MEDIA } from '../data/media.js';

const DIFFERENCE_CARDS = [
  {
    eyebrow: '01 · GOLDEN LOT RULE',
    pin: 'KILL DATE BASIS · EXPIRY AUTO-CALC',
    title: 'PO Number = Lot Number. Biological expiry starts at slaughter.',
    body: 'For fresh primal beef, lamb, and poultry, the shelf-life clock starts on Kill Date — not the day a truck happens to arrive. Processed and cooked items switch seamlessly to Production Date basis.',
    photo: MEDIA.cardColdChain,
    screenshot: MEDIA.screenshots.receiving,
    alt: 'Cold storage cartons and TraceApp receiving register',
  },
  {
    eyebrow: '02 · COLD-CHAIN GATEKEEPER',
    pin: '2.1°C PROBE · BLOCKS > 4.0°C',
    title: 'Blocks warm deliveries & mismatched supplier codes at the dock.',
    body: 'Receiving clerks probe core temperatures before unloading. Readings above 4.0°C fresh (or -18.0°C frozen) block receipt automatically, while GS1-128 scans validate vendor SKU codes and issue signed GRN PDFs.',
    photo: MEDIA.cardProcessing,
    screenshot: MEDIA.screenshots.receiving,
    alt: 'Halal cuts and temperature-enforced dock receiving',
  },
  {
    eyebrow: '03 · ZERO-CLICK FLOOR LABELS',
    pin: 'TCP :9100 · ZPL II IN 174ms',
    title: 'Place box on scale. Press SEND. Thermal barcode prints instantly.',
    body: 'Our dedicated TraceApp.ScalesListener Windows Service speaks RS-232 COM and Ethernet TCP directly to plant scales, deducts container tare automatically, and pushes ZPL II labels straight to Zebra printers.',
    photo: MEDIA.cardPackaging,
    screenshot: MEDIA.screenshots.scaleBindings,
    alt: 'Halal poultry box weighed on scale with GS1-128 thermal label',
  },
  {
    eyebrow: '04 · INSTANT AUDIT & RECALL',
    pin: 'RECALL TRACE · 0.8 SEC',
    title: 'One-click backward & forward trace with quarantine bin locking.',
    body: 'When a Halal auditor or wholesale buyer calls, trace any carton back to the exact abattoir PO and forward to every pallet and customer ASN — locking affected bins in quarantine with PDF & Excel exports.',
    photo: MEDIA.cardColdChain,
    screenshot: MEDIA.screenshots.recalls,
    alt: 'TraceApp customer recall & lot quarantine workspace',
  },
];

function renderSlide(card, idx) {
  return `
    <div
      data-diff-slide="${idx}"
      class="diff-slide ${idx === 0 ? 'is-active' : ''} w-[88%] shrink-0 cursor-pointer sm:w-[72%] lg:w-[50%] xl:w-[45%]"
    >
      <div class="flex h-full flex-col gap-2.5">
        <!-- Top visual card -->
        <article class="card-white flex flex-1 flex-col overflow-hidden p-3.5 sm:p-4">
          <div class="relative aspect-[16/9] max-h-[28vh] w-full overflow-hidden rounded-[16px] bg-[#201f1a]">
            <img
              src="${card.photo}"
              alt="${card.alt}"
              class="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#201f1a]/65 via-transparent to-[#201f1a]/15"></div>

            <!-- Floating grainy-frost telemetry pin -->
            <div class="glass-frost-dark absolute left-3 top-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-white">
              <span class="amber-dot relative z-[2]" style="width:7px;height:7px"></span>
              <span class="relative z-[2] font-mono-tech text-[10px] uppercase tracking-[0.1em]">${card.pin}</span>
            </div>

            <!-- Real TraceApp UI inset preview -->
            <div class="glass-frost absolute bottom-2.5 right-2.5 hidden w-[42%] overflow-hidden rounded-xl p-1 shadow-xl sm:block">
              <img
                src="${card.screenshot}"
                alt="TraceApp screen preview"
                class="aspect-[16/10] w-full rounded-lg object-cover object-left-top"
                loading="lazy"
              />
            </div>
          </div>

          <h3 class="mt-3.5 px-1 font-serif-display text-[clamp(1.25rem,1.75vw,1.65rem)] leading-[1.14] text-[#201f1a]">
            ${card.title}
          </h3>
        </article>

        <!-- Detached bottom explanation card -->
        <div class="card-white p-4 sm:p-5">
          <span class="mono-pill mono-pill--sage">${card.eyebrow}</span>
          <p class="mt-2.5 text-[13.5px] leading-relaxed text-[#413f32]/85 sm:text-[14px]">
            ${card.body}
          </p>
        </div>
      </div>
    </div>`;
}

export function renderDifference() {
  return `
  <section
    id="difference"
    data-chapter="2"
    data-chapter-title="The Difference"
    class="relative flex min-h-screen flex-col justify-center overflow-hidden bg-gradient-to-b from-[#f5f5f5] via-[#eef1e6] to-[#e3e9d5] pb-8 pt-24 text-[#201f1a] lg:pb-9 lg:pt-28"
  >
    <style>
      #difference .diff-slide {
        filter: blur(5px);
        opacity: 0.62;
        transform: scale(0.95);
        transition:
          filter 650ms var(--ease-out-expo),
          opacity 650ms var(--ease-out-expo),
          transform 650ms var(--ease-out-expo);
      }
      #difference .diff-slide.is-active {
        filter: none;
        opacity: 1;
        transform: scale(1);
      }
      #difference .diff-slide:hover:not(.is-active) {
        opacity: 0.82;
      }
    </style>

    <div class="site-grid">
      <!-- 3-zone header -->
      <header class="diff-reveal col-span-4 grid grid-cols-1 gap-4 md:col-span-12 md:grid-cols-12 md:items-start">
        <div class="md:col-span-3">
          <span class="mono-pill mono-pill--dark">
            <span class="amber-dot" style="width:6px;height:6px"></span>
            The Difference
          </span>
        </div>

        <div class="md:col-span-6">
          <h2 class="h2-editorial text-[#201f1a]">
            Most ERPs give you yesterday’s spreadsheet. TraceApp gives you live factory truth.
          </h2>
          <p class="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-[#413f32]/80">
            Generic inventory software fails the moment a carcass splits into twenty cuts, a box varies by catch weight, or an auditor demands Halal provenance in five minutes.
          </p>
        </div>

        <div class="md:col-span-3 md:flex md:justify-end">
          <a href="#how-it-works" data-nav-jump="#how-it-works" class="cta-dots text-[#201f1a]">
            <span>See 5-step plant flow</span>
            <i data-lucide="arrow-right" class="cta-arrow"></i>
          </a>
        </div>
      </header>
    </div>

    <!-- Blur-focus GSAP Horizontal Track (zero-clamp slide-by-slide scroll) -->
    <div class="site-container mt-7 lg:mt-9">
      <div class="overflow-visible">
        <div id="diff-track" class="flex items-stretch gap-5 will-change-transform lg:gap-7">
          ${DIFFERENCE_CARDS.map(renderSlide).join('')}
        </div>
      </div>

      <!-- Controls + Horizontal Scroll Progress Bar -->
      <div class="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <button type="button" id="diff-prev" class="btn-circle" aria-label="Previous feature card" disabled>
            <i data-lucide="chevron-left" class="h-4 w-4"></i>
          </button>
          <button type="button" id="diff-next" class="btn-circle" aria-label="Next feature card">
            <i data-lucide="chevron-right" class="h-4 w-4"></i>
          </button>
        </div>

        <div class="hidden h-[3px] w-48 overflow-hidden rounded-full bg-[#413f32]/15 sm:block">
          <span
            id="diff-progress-fill"
            class="block h-full w-full origin-left rounded-full bg-[#413f32] transition-transform duration-150"
            style="transform: scaleX(0)"
          ></span>
        </div>

        <div class="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#413f32]/75">
          <span id="diff-counter">01</span> / 0${DIFFERENCE_CARDS.length} · SCROLL OR CLICK
        </div>
      </div>
    </div>
  </section>`;
}

export function initDifference(gsap, ScrollTrigger) {
  const section = document.getElementById('difference');
  const track = document.getElementById('diff-track');
  const counterEl = document.getElementById('diff-counter');
  const prevBtn = document.getElementById('diff-prev');
  const nextBtn = document.getElementById('diff-next');
  const progressFill = document.getElementById('diff-progress-fill');
  if (!section || !track) return;

  const slides = Array.from(track.querySelectorAll('[data-diff-slide]'));
  const lastIdx = slides.length - 1;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIdx = 0;
  let pinTrigger = null;

  const syncControls = (idx) => {
    if (counterEl) {
      counterEl.textContent = String(idx + 1).padStart(2, '0');
    }
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= lastIdx;
  };

  const setActiveSlide = (idx, immediate = false) => {
    const clamped = Math.max(0, Math.min(lastIdx, idx));
    activeIdx = clamped;

    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === clamped);
    });
    syncControls(clamped);

    const targetX = -(slides[clamped]?.offsetLeft || 0);
    if (gsap) {
      gsap.to(track, {
        x: targetX,
        duration: immediate || reduced ? 0 : 0.65,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    } else {
      track.style.transform = `translateX(${targetX}px)`;
    }
  };

  setActiveSlide(0, true);

  if (!reduced && gsap && ScrollTrigger) {
    gsap.from(section.querySelectorAll('.diff-reveal > *'), {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 78%', once: true },
    });

    pinTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${slides.length * 600}`,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate(self) {
        if (progressFill) {
          progressFill.style.transform = `scaleX(${self.progress.toFixed(4)})`;
        }
        const targetIdx = Math.min(lastIdx, Math.floor(self.progress * (slides.length - 0.001)));
        if (targetIdx !== activeIdx) {
          setActiveSlide(targetIdx);
        }
      },
    });
  }

  const goToSlide = (targetIdx) => {
    const clamped = Math.max(0, Math.min(lastIdx, targetIdx));
    if (pinTrigger && pinTrigger.end > pinTrigger.start) {
      const bandRatio =
        clamped === 0 ? 0 : clamped === lastIdx ? 0.92 : (clamped + 0.5) / slides.length;
      const targetY = pinTrigger.start + bandRatio * (pinTrigger.end - pinTrigger.start);
      const lenis = window.lenis || window.__lenis;
      if (lenis && typeof lenis.scrollTo === 'function') {
        lenis.scrollTo(targetY, { duration: 0.75 });
      } else if (gsap?.plugins?.scrollTo) {
        gsap.to(window, { duration: 0.75, ease: 'power2.out', scrollTo: targetY });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
      return;
    }

    setActiveSlide(clamped);
    if (progressFill) {
      progressFill.style.transform = `scaleX(${(clamped / lastIdx).toFixed(4)})`;
    }
  };

  prevBtn?.addEventListener('click', () => goToSlide(activeIdx - 1));
  nextBtn?.addEventListener('click', () => goToSlide(activeIdx + 1));

  slides.forEach((slide, i) => {
    slide.addEventListener('click', () => {
      if (i !== activeIdx) goToSlide(i);
    });
  });

  // Touch swipe support on mobile/tablet
  let touchStartX = 0;
  track.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX || 0;
    },
    { passive: true },
  );
  track.addEventListener(
    'touchend',
    (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(dx) > 42) {
        goToSlide(dx < 0 ? activeIdx + 1 : activeIdx - 1);
      }
    },
    { passive: true },
  );

  window.addEventListener('resize', () => {
    setActiveSlide(activeIdx, true);
  });
}
