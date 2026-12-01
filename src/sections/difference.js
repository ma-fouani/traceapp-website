import { MEDIA } from '../data/media.js';

const DIFFERENCE_CARDS = [
  {
    pin: 'SUPPLIER · STORAGE · SIBLINGS · CLIENT',
    title: 'Every cut remembers where it came from.',
    body: 'Move backward to the supplier, sideways to sibling cuts from the same carcass, and forward to every delivered pallet.',
    photo: MEDIA.cardColdChain,
    alt: 'Temperature-controlled Halal cold chain storage cartons with end-to-end lot visibility',
  },
  {
    pin: 'LIVE LOT BRANCHING',
    title: 'Split a batch mid-shift without starting over.',
    body: 'Divert an active production run into parallel cuts or marinades while keeping labor, recipes, and lot history intact.',
    photo: MEDIA.cardProcessing,
    alt: 'Halal meat processing line branching live production lots without restart',
  },
  {
    pin: 'FEFO ALLOCATION',
    title: 'Soonest-to-expire stock, chosen before the knife moves.',
    body: 'Production opens with exact ingredient suggestions ordered by shelf life, stopping forgotten cold-room write-offs.',
    photo: MEDIA.cardPackaging,
    alt: 'Halal cold-room inventory allocated by shelf life before cutting begins',
  },
  {
    pin: 'DEMAND & PURCHASING',
    title: 'Tomorrow’s shortages, resolved today.',
    body: 'Open orders translate directly into scheduled runs and calculated ingredient purchases from a single workspace.',
    photo: MEDIA.heroPoster,
    alt: 'Modern Halal food production hall guided by live demand and purchase planning',
  },
];

function renderSlide(card, idx) {
  return `
    <div
      data-diff-slide="${idx}"
      class="diff-slide ${idx === 0 ? 'is-active' : ''} w-[84vw] max-w-[490px] shrink-0 cursor-pointer sm:w-[64vw] md:w-[42vw] lg:w-[36vw] xl:w-[34vw]"
    >
      <article class="diff-card-surface flex h-full flex-col overflow-hidden rounded-[22px] bg-white p-3 shadow-[0_14px_40px_-24px_rgba(15,27,45,0.2)] sm:p-3.5">
        <div class="relative aspect-[16/9.6] w-full overflow-hidden rounded-[15px] bg-[#0f1b2d]">
          <img
            src="${card.photo}"
            alt="${card.alt}"
            class="h-full w-full object-cover object-center saturate-[0.88] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            loading="lazy"
            decoding="async"
          />
          <div
            aria-hidden="true"
            class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1b2d]/60 via-[#0095ff]/10 to-[#0f1b2d]/15"
          ></div>

          <!-- Single floating dark grainy-frost pill -->
          <div class="pointer-events-none absolute left-3 top-3 z-10">
            <div class="glass-frost-dark inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-white">
              <span class="amber-dot" style="width:6px;height:6px"></span>
              <span class="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-white/95">
                ${card.pin}
              </span>
            </div>
          </div>
        </div>

        <div class="px-1.5 pb-1 pt-3">
          <h3
            class="font-serif-display font-light text-[#0f1b2d]"
            style="font-size: clamp(1.25rem, 1.65vw, 1.6rem); line-height: 1.14; letter-spacing: -0.012em;"
          >
            ${card.title}
          </h3>

          <!-- Smooth grid-template-rows expanding drawer on active card -->
          <div class="diff-drawer">
            <div>
              <p class="text-[13.5px] leading-snug text-[#3f516b]">
                ${card.body}
              </p>
            </div>
          </div>
        </div>
      </article>
    </div>`;
}

export function renderDifference() {
  return `
  <section
    id="difference"
    data-chapter="2"
    data-chapter-title="The Difference"
    class="relative overflow-x-clip bg-gradient-to-b from-[#f5f8fa] via-[#f1f7fe] to-[#e8f3ff] py-16 text-[#0f1b2d] md:flex md:h-screen md:min-h-[680px] md:max-h-[960px] md:flex-col md:justify-between md:pb-8 md:pt-24"
  >
    <style>
      #difference .diff-slide {
        opacity: 0.6;
        filter: blur(10px);
        transform: scale(0.95);
        transition:
          opacity 500ms cubic-bezier(0.4, 0, 0.2, 1),
          filter 500ms cubic-bezier(0.4, 0, 0.2, 1),
          transform 500ms cubic-bezier(0.4, 0, 0.2, 1);
      }

      #difference .diff-slide:not(.is-active):hover {
        opacity: 0.85;
        filter: blur(3px);
        transform: scale(0.98);
      }

      #difference .diff-slide.is-active {
        opacity: 1;
        filter: none;
        transform: scale(1);
        z-index: 10;
      }

      #difference .diff-slide.is-active:hover {
        transform: scale(1.028);
      }

      #difference .diff-card-surface {
        transition: box-shadow 500ms cubic-bezier(0.4, 0, 0.2, 1);
      }

      #difference .diff-slide.is-active:hover .diff-card-surface {
        box-shadow: 0 28px 64px -22px rgba(15, 27, 45, 0.28);
      }

      #difference .diff-slide.is-active:hover img {
        transform: scale(1.04);
      }

      #difference .diff-drawer {
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        margin-top: 0;
        transition:
          grid-template-rows 500ms cubic-bezier(0.4, 0, 0.2, 1),
          opacity 420ms cubic-bezier(0.4, 0, 0.2, 1),
          margin-top 500ms cubic-bezier(0.4, 0, 0.2, 1);
      }

      #difference .diff-slide.is-active .diff-drawer {
        grid-template-rows: 1fr;
        opacity: 1;
        margin-top: 0.45rem;
      }

      #difference .diff-drawer > div {
        overflow: hidden;
      }
    </style>

    <div class="site-grid shrink-0">
      <!-- Centered 3-zone header -->
      <header class="diff-reveal col-span-4 grid grid-cols-1 items-center gap-3.5 md:col-span-12 md:grid-cols-12 md:gap-4">
        <div class="flex justify-center md:col-span-3 md:justify-start">
          <span class="mono-pill mono-pill--dark">
            <span class="amber-dot" style="width:6px;height:6px"></span>
            The Difference
          </span>
        </div>

        <div class="text-center md:col-span-6">
          <h2 class="h2-editorial font-light text-[#0f1b2d]">
            TraceApp runs the floor.
          </h2>
          <p class="mx-auto mt-2.5 max-w-[54ch] text-[14.5px] leading-relaxed text-[#3f516b] md:text-[15px]">
            Designed for the physical realities of meat processing — shifting cuts, tightening shelf life, and live shift economics.
          </p>
        </div>

        <div class="flex justify-center md:col-span-3 md:justify-end">
          <span class="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#3f516b]/80">
            Beef · Lamb · Poultry
          </span>
        </div>
      </header>
    </div>

    <!-- Full-viewport horizontally centered Blur-Focus Carousel -->
    <div id="diff-viewport" class="mt-7 w-full overflow-visible py-2 md:mt-0">
      <div id="diff-track" class="relative flex items-start gap-5 will-change-transform lg:gap-7">
        ${DIFFERENCE_CARDS.map(renderSlide).join('')}
      </div>
    </div>

    <!-- Bottom Controls + Progress Bar + Counter (visible inside 100vh on Slide 1–4) -->
    <div id="diff-controls" class="site-container mt-5 shrink-0 md:mt-0">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-2.5">
          <button
            type="button"
            id="diff-prev"
            class="btn-circle"
            aria-label="Previous feature card"
            disabled
          >
            <i data-lucide="chevron-left" class="h-4 w-4"></i>
          </button>
          <button
            type="button"
            id="diff-next"
            class="btn-circle"
            aria-label="Next feature card"
          >
            <i data-lucide="chevron-right" class="h-4 w-4"></i>
          </button>
        </div>

        <div class="hidden h-[3px] w-48 overflow-hidden rounded-full bg-[#182942]/15 sm:block">
          <span
            id="diff-progress-fill"
            class="block h-full w-full origin-left rounded-full bg-[#0095ff] transition-transform duration-150"
            style="transform: scaleX(0)"
          ></span>
        </div>

        <div class="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#3f516b]">
          <span id="diff-counter">01</span> / 0${DIFFERENCE_CARDS.length}
        </div>
      </div>
    </div>
  </section>`;
}

export function initDifference(gsap, ScrollTrigger) {
  const section = document.getElementById('difference');
  const viewport = document.getElementById('diff-viewport');
  const track = document.getElementById('diff-track');
  const counterEl = document.getElementById('diff-counter');
  const prevBtn = document.getElementById('diff-prev');
  const nextBtn = document.getElementById('diff-next');
  const progressFill = document.getElementById('diff-progress-fill');

  if (!section || !viewport || !track) return;

  const slides = Array.from(track.querySelectorAll('[data-diff-slide]'));
  const lastIdx = slides.length - 1;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIdx = 0;
  let pinTrigger = null;

  const getSlideCenterX = (idx) => {
    const slide = slides[idx];
    if (!slide || !viewport) return 0;
    return Math.round(viewport.clientWidth / 2 - (slide.offsetLeft + slide.offsetWidth / 2));
  };

  const findCenteredSlideIdx = () => {
    if (!viewport) return 0;
    const vpRect = viewport.getBoundingClientRect();
    const vpCenter = vpRect.left + vpRect.width / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    slides.forEach((slide, i) => {
      const r = slide.getBoundingClientRect();
      const dist = Math.abs(r.left + r.width / 2 - vpCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    });
    return bestIdx;
  };

  const syncUi = (idx, progressRatio = null) => {
    const clamped = Math.max(0, Math.min(lastIdx, idx));
    activeIdx = clamped;

    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === clamped);
    });

    if (counterEl) {
      counterEl.textContent = String(clamped + 1).padStart(2, '0');
    }
    if (prevBtn) prevBtn.disabled = clamped <= 0;
    if (nextBtn) nextBtn.disabled = clamped >= lastIdx;

    if (progressFill && progressRatio !== null) {
      progressFill.style.transform = `scaleX(${Math.max(0, Math.min(1, progressRatio)).toFixed(4)})`;
    }
  };

  const animateTrackDirect = (idx, immediate = false) => {
    const clamped = Math.max(0, Math.min(lastIdx, idx));
    syncUi(clamped, lastIdx > 0 ? clamped / lastIdx : 0);
    const targetX = getSlideCenterX(clamped);
    if (gsap) {
      gsap.to(track, {
        x: targetX,
        duration: immediate || reduced ? 0 : 0.6,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    } else {
      track.style.transform = `translate3d(${targetX}px, 0, 0)`;
    }
  };

  syncUi(0, 0);

  if (reduced || !gsap || !ScrollTrigger) {
    animateTrackDirect(0, true);
  } else {
    gsap.from(section.querySelectorAll('.diff-reveal > *'), {
      y: 22,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%', once: true },
    });

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      gsap.set(track, { x: getSlideCenterX(0) });

      const tween = gsap.fromTo(
        track,
        { x: () => getSlideCenterX(0) },
        {
          x: () => getSlideCenterX(lastIdx),
          ease: 'none',
          onUpdate() {
            syncUi(findCenteredSlideIdx(), this.progress());
          },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () =>
              `+=${Math.max(1500, Math.abs(getSlideCenterX(0) - getSlideCenterX(lastIdx)) * 1.45)}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        },
      );

      pinTrigger = tween.scrollTrigger;

      return () => {
        pinTrigger = null;
        gsap.set(track, { clearProps: 'transform' });
      };
    });

    mm.add('(max-width: 767px)', () => {
      pinTrigger = null;
      animateTrackDirect(activeIdx, true);
      return () => {
        gsap.set(track, { clearProps: 'transform' });
      };
    });
  }

  const goToSlide = (targetIdx) => {
    const clamped = Math.max(0, Math.min(lastIdx, targetIdx));
    if (pinTrigger && pinTrigger.end > pinTrigger.start) {
      const ratio = lastIdx > 0 ? clamped / lastIdx : 0;
      const targetY = pinTrigger.start + ratio * (pinTrigger.end - pinTrigger.start);
      if (gsap?.to) {
        try {
          gsap.to(window, {
            duration: 0.85,
            ease: 'power2.inOut',
            scrollTo: { y: targetY, autoKill: true },
          });
          return;
        } catch {
          // Fallback below
        }
      }
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    animateTrackDirect(clamped);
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
      if (Math.abs(dx) > 40) {
        goToSlide(dx < 0 ? activeIdx + 1 : activeIdx - 1);
      }
    },
    { passive: true },
  );

  window.addEventListener(
    'resize',
    () => {
      if (!pinTrigger) {
        animateTrackDirect(activeIdx, true);
      }
    },
    { passive: true },
  );
}
