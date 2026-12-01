import { MEDIA } from '../data/media.js';

const MANIFESTO_TEXT =
  'From abattoir intake and chilled storage to split production runs, sibling cuts, and final dispatch — every recipe, yield, and Halal record moves as one unbroken timeline.';

function renderIntroLine(text) {
  return text
    .split(' ')
    .map(
      (word) =>
        `<span class="hero-intro-word inline-block will-change-[opacity,filter,transform]">${word}</span>`,
    )
    .join(' ');
}

function renderManifestoChars() {
  return MANIFESTO_TEXT.split(' ')
    .map((word) => {
      const chars = Array.from(word)
        .map(
          (ch) =>
            `<span class="hero-char inline-block will-change-[opacity,filter]">${ch}</span>`,
        )
        .join('');
      return `<span class="inline-block whitespace-nowrap">${chars}</span>`;
    })
    .join(' ');
}

function renderDashedPillBar(count) {
  return Array.from({ length: count })
    .map(
      (_, i) =>
        `<span class="block h-[3px] rounded-full bg-white/${i % 3 === 0 ? '55' : '28'}" style="width:${i % 2 === 0 ? 18 : 10}px"></span>`,
    )
    .join('');
}

export function renderHero() {
  const mediaLayer = MEDIA.heroVideo
    ? `<video
        class="h-full w-full object-cover object-center"
        autoplay
        muted
        loop
        playsinline
        poster="${MEDIA.heroPoster}"
      >
        <source src="${MEDIA.heroVideo}" type="video/mp4" />
      </video>`
    : `<img
        id="hero-empty-img"
        src="${MEDIA.heroPoster}"
        alt="Modern stainless-steel Halal meat and poultry processing facility before shift start"
        class="h-full w-full object-cover object-center"
        decoding="async"
      />
      <img
        id="hero-active-img"
        src="${MEDIA.heroPosterActive}"
        alt="Halal meat processing team actively cutting beef and packing cartons on the production floor"
        class="absolute inset-0 h-full w-full object-cover object-center will-change-[clip-path]"
        style="clip-path: inset(0 50% 0 0);"
        decoding="async"
      />`;

  return `
  <section
    id="overview"
    data-chapter="1"
    data-chapter-title="Overview & Thesis"
    class="relative overflow-hidden bg-[#0f1b2d] text-white"
  >
    <div id="hero-pin-stage" class="relative flex min-h-screen w-full flex-col justify-center overflow-hidden">
      <!-- Crisp static full-bleed backdrop (empty hall -> populated hall via pure GPU opacity crossfade) -->
      <div class="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#182942]">
        ${mediaLayer}
        <div id="hero-scrim" class="absolute inset-0 bg-gradient-to-t from-[#0f1b2d]/55 via-[#0f1b2d]/12 to-[#0f1b2d]/28 will-change-[opacity]"></div>
      </div>

      <!-- 50/50 Dark Blue Grainy Frosted Curtain (expands smoothly across viewport on scroll) -->
      <div
        id="hph-blur"
        aria-hidden="true"
        class="pointer-events-none absolute inset-y-0 left-0 z-10 w-full md:w-1/2"
        style="--blur-edge: 100%; -webkit-mask-image: linear-gradient(to right, #000 0%, #000 var(--blur-edge), transparent 100%); mask-image: linear-gradient(to right, #000 0%, #000 var(--blur-edge), transparent 100%);"
      >
        <div
          id="hph-blur-fill"
          class="noise noise-strong h-full w-full bg-[#0b1627]/40 backdrop-blur-[40px]"
        ></div>
      </div>

      <!-- Hero Intro Foreground -->
      <div id="hero-intro-layer" class="relative z-30 flex min-h-screen items-center py-24">
        <div class="site-grid items-center">
          <div class="col-span-4 md:col-span-6 lg:pr-10">
            <!-- Horizontal dashed pill-bar + dark frosted telemetry pill above H1 -->
            <div id="hero-intro-meta" class="mb-7 flex items-center gap-3">
              <div class="flex items-center gap-1.5" aria-hidden="true">
                ${renderDashedPillBar(4)}
              </div>
              <div class="glass-frost-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
                <span class="amber-dot" style="width:6px;height:6px"></span>
                <span class="font-mono-tech text-[10.5px] uppercase tracking-[0.11em] text-white/95">
                  Halal Processing · Live Traceability
                </span>
              </div>
              <div class="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                ${renderDashedPillBar(5)}
              </div>
            </div>

            <!-- Concise 2-line wide Newsreader H1 -->
            <h1
              class="font-serif-display font-light text-white"
              style="font-size: clamp(2.5rem, 4.6vw, 4.25rem); line-height: 1.04; letter-spacing: -0.015em;"
            >
              <span class="block">${renderIntroLine('Clarity on the floor.')}</span>
              <span class="block">${renderIntroLine('Proof in every carton.')}</span>
            </h1>

            <!-- Single calm primary CTA pill -->
            <div id="hero-intro-ctas" class="mt-9 flex flex-wrap items-center">
              <a
                href="#difference"
                data-nav-jump="#difference"
                class="btn-pill bg-white text-[#0f1b2d] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] hover:bg-[#e8f3ff] hover:text-[#0f1b2d]"
              >
                <span>Explore the platform</span>
                <i data-lucide="arrow-down" class="h-4 w-4"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll-Scrubbed Character-by-Character Manifesto Layer -->
      <div
        id="hero-manifesto-layer"
        class="pointer-events-none absolute inset-0 z-30 flex items-center opacity-0"
        aria-hidden="true"
      >
        <div class="site-grid items-center">
          <div class="hidden md:col-span-2 md:flex md:items-center md:gap-4">
            <div class="relative h-40 w-px bg-white/20">
              <span
                id="hero-rail-thumb"
                class="absolute left-[-1px] top-0 block h-full w-[3px] origin-top rounded-full bg-[#3e97ff]"
                style="transform: scaleY(0)"
              ></span>
            </div>
            <div class="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/55">
              <div>01 · Thesis</div>
              <div class="mt-2 text-[#bfdfff]">Halal Chain</div>
            </div>
          </div>

          <div class="col-span-4 md:col-span-9">
            <p
              class="font-serif-display font-light text-white"
              style="font-size: clamp(1.8rem, 3.45vw, 3.25rem); line-height: 1.15; letter-spacing: -0.012em;"
            >
              ${renderManifestoChars()}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function initHero(gsap, ScrollTrigger) {
  const section = document.getElementById('overview');
  const stage = document.getElementById('hero-pin-stage');
  const blurCurtain = document.getElementById('hph-blur');
  const blurFill = document.getElementById('hph-blur-fill');
  const activeImg = document.getElementById('hero-active-img');
  const scrim = document.getElementById('hero-scrim');
  const introLayer = document.getElementById('hero-intro-layer');
  const introMeta = document.getElementById('hero-intro-meta');
  const introCtas = document.getElementById('hero-intro-ctas');
  const manifestoLayer = document.getElementById('hero-manifesto-layer');
  const railThumb = document.getElementById('hero-rail-thumb');

  if (!section || !stage || !gsap || !ScrollTrigger) return;

  const introWords = Array.from(section.querySelectorAll('.hero-intro-word'));
  const chars = Array.from(section.querySelectorAll('.hero-char'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced) {
    if (manifestoLayer) manifestoLayer.style.display = 'none';
    return;
  }

  // Initial state for character-by-character manifesto scrub
  gsap.set(chars, { opacity: 0.25, filter: 'blur(2px)' });

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: '(min-width: 768px)',
      isMobile: '(max-width: 767px)',
    },
    (context) => {
      const { isDesktop } = context.conditions;

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: isDesktop ? '+=2000' : '+=1250',
          pin: stage,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate(self) {
            if (introLayer) {
              introLayer.style.pointerEvents = self.progress > 0.2 ? 'none' : 'auto';
            }
          },
        },
      });

      // 1. Expand left grainy frosted glass curtain & wipe-reveal populated hall from 50% -> 100% in lockstep
      if (isDesktop && blurCurtain) {
        tl.fromTo(
          blurCurtain,
          { width: '50%', '--blur-edge': '100%' },
          { width: '150%', '--blur-edge': '70%', duration: 1.0 },
          0,
        );
      }
      if (activeImg) {
        tl.fromTo(
          activeImg,
          { clipPath: 'inset(0 50% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 0.85 },
          0,
        );
      }
      if (blurFill) {
        tl.to(blurFill, { backgroundColor: 'rgba(11, 22, 39, 0.56)', duration: 1.0 }, 0);
      }

      // 2. Blur out hero eyebrow, H1 words, and primary CTA smoothly
      const introTargets = [introMeta, ...introWords, introCtas].filter(Boolean);
      tl.to(
        introTargets,
        {
          opacity: 0,
          filter: 'blur(16px)',
          y: -14,
          duration: 0.55,
          stagger: 0.06,
        },
        0.04,
      );

      // 3. Reveal manifesto stage and scrub every character from blurred/muted to crisp white
      tl.to(manifestoLayer, { opacity: 1, duration: 0.35 }, 0.72);
      tl.to(
        chars,
        {
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.35,
          stagger: { amount: 2.5 },
        },
        0.95,
      );

      if (railThumb) {
        tl.to(railThumb, { scaleY: 1, duration: 2.85 }, 0.95);
      }

      // Brief breathing hold at full clarity before continuing normally into #difference
      tl.to({}, { duration: 0.45 });

      return () => {
        if (introLayer) introLayer.style.pointerEvents = 'auto';
      };
    },
  );
}
