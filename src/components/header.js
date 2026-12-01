import { MEDIA } from '../data/media.js';

const PLATFORM_CARDS = [
  {
    title: 'Receiving Gatekeeper',
    tag: 'REC-01 · ≤ 4.0°C',
    thumb: MEDIA.screenshots.receiving,
    target: '#how-it-works',
  },
  {
    title: 'Disassembly & Yield',
    tag: 'BOM · LIVE YIELD',
    thumb: MEDIA.screenshots.disassembly,
    target: '#smart-floor',
  },
  {
    title: 'Scale-to-Label',
    tag: '< 200ms ZPL II',
    thumb: MEDIA.screenshots.scaleBindings,
    target: '#scale-demo',
  },
  {
    title: '3D Warehouse Twin',
    tag: '3D RACKS · FEFO',
    thumb: MEDIA.screenshots.warehouseLayout,
    target: '#smart-floor',
  },
  {
    title: '1-Click Recall',
    tag: 'LOT GENEALOGY',
    thumb: MEDIA.screenshots.recalls,
    target: '#difference',
  },
];

function renderTraceMark() {
  const heights = [10, 17, 13, 21, 15, 19, 11];
  return `
    <span class="inline-flex items-center gap-[2.5px]" aria-hidden="true">
      ${heights
        .map(
          (h, idx) =>
            `<span class="w-[2.5px] rounded-full transition-all duration-300 ${
              idx === 3 ? 'bg-[#ebab66]' : 'bg-[#413f32]'
            }" style="height:${h}px"></span>`,
        )
        .join('')}
    </span>`;
}

export function renderHeader() {
  const dropdownCards = PLATFORM_CARDS.map(
    (item) => `
      <a
        href="${item.target}"
        data-nav-jump="${item.target}"
        class="glass-frost group flex items-center gap-3 rounded-2xl p-2 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
      >
        <div class="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/60 bg-[#e3e9d5]">
          <img
            src="${item.thumb}"
            alt="${item.title}"
            class="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div class="min-w-0 flex-1">
          <div class="font-mono-tech text-[9.5px] uppercase tracking-[0.11em] text-[#7a7970]">${item.tag}</div>
          <div class="truncate text-[13.5px] font-semibold text-[#201f1a]">${item.title}</div>
        </div>
        <i data-lucide="arrow-up-right" class="h-3.5 w-3.5 shrink-0 text-[#6d6c64] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
      </a>`,
  ).join('');

  return `
  <header id="site-header" class="pointer-events-none fixed inset-x-0 top-0 z-50">
    <!-- Top floating grainy-frost nav pill (centered at y=0, slides to top-left on scroll) -->
    <div
      id="nav-pill-wrap"
      class="pointer-events-auto fixed left-1/2 top-4 z-50 w-[calc(100vw-1.5rem)] -translate-x-1/2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:top-5 md:w-max"
    >
      <nav
        aria-label="Primary"
        class="glass-frost flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-full px-3 py-2 md:w-auto md:justify-start md:gap-5 md:px-4"
      >
        <a href="#overview" data-nav-jump="#overview" class="flex shrink-0 items-center gap-2 pl-1 pr-2 text-[#201f1a] md:gap-2.5">
          <img src="${MEDIA.screenshots.logo}" alt="TraceApp Logo" class="h-6 w-6 rounded-md object-contain" />
          ${renderTraceMark()}
          <span class="font-sans-ui text-[15px] font-bold tracking-tight">TraceApp</span>
        </a>

        <div class="hidden items-center gap-1 md:flex">
          <a href="#overview" data-nav-jump="#overview" class="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-[#413f32] transition-colors hover:bg-white/60 hover:text-[#201f1a]">
            Overview
          </a>

          <!-- Platform stacked cards dropdown -->
          <div class="relative" id="platform-dropdown">
            <button
              type="button"
              id="platform-dropdown-btn"
              aria-expanded="false"
              aria-controls="platform-dropdown-menu"
              class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13.5px] font-medium text-[#413f32] transition-colors hover:bg-white/60 hover:text-[#201f1a]"
            >
              <span>Platform</span>
              <i data-lucide="chevron-down" class="h-3.5 w-3.5 transition-transform duration-300" id="platform-chevron"></i>
            </button>

            <div
              id="platform-dropdown-menu"
              class="pointer-events-none invisible absolute left-0 top-[calc(100%+0.75rem)] z-50 flex w-72 flex-col gap-2 opacity-0 translate-y-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              ${dropdownCards}
            </div>
          </div>

          <a href="#smart-floor" data-nav-jump="#smart-floor" class="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-[#413f32] transition-colors hover:bg-white/60 hover:text-[#201f1a]">
            Smart Floor
          </a>
          <a href="#before-after" data-nav-jump="#before-after" class="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-[#413f32] transition-colors hover:bg-white/60 hover:text-[#201f1a]">
            Before / After
          </a>
          <a href="#scale-demo" data-nav-jump="#scale-demo" class="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-[#413f32] transition-colors hover:bg-white/60 hover:text-[#201f1a]">
            Scale Lab
          </a>
          <a href="#halal-ready" data-nav-jump="#halal-ready" class="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-[#413f32] transition-colors hover:bg-white/60 hover:text-[#201f1a]">
            Halal Ready
          </a>
        </div>

        <!-- Mobile hamburger + quick Present pill -->
        <div class="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            data-presenter-toggle
            class="inline-flex items-center gap-1.5 rounded-full bg-[#201f1a] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-white"
          >
            <span class="amber-dot" style="width:6px;height:6px"></span>
            Present
          </button>
          <button
            type="button"
            id="mobile-menu-btn"
            aria-label="Open menu"
            aria-expanded="false"
            class="grid h-9 w-9 place-items-center rounded-full bg-white/75 text-[#201f1a]"
          >
            <i data-lucide="menu" class="h-4 w-4"></i>
          </button>
        </div>
      </nav>
    </div>

    <!-- Mobile Drawer -->
    <div
      id="mobile-nav-drawer"
      class="glass-frost-dark pointer-events-none fixed inset-x-4 top-20 z-50 flex flex-col gap-3 rounded-[28px] p-5 opacity-0 -translate-y-3 transition-all duration-300 md:hidden"
    >
      <div class="flex items-center justify-between">
        <span class="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#ebab66]">Navigation</span>
        <button type="button" id="mobile-menu-close" class="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white">
          <i data-lucide="x" class="h-4 w-4"></i>
        </button>
      </div>
      <div class="grid gap-1.5 text-[15px] font-medium">
        <a href="#overview" data-nav-jump="#overview" class="rounded-xl px-3 py-2 text-white hover:bg-white/10">01 · Overview &amp; Manifesto</a>
        <a href="#difference" data-nav-jump="#difference" class="rounded-xl px-3 py-2 text-white hover:bg-white/10">02 · The TraceApp Difference</a>
        <a href="#how-it-works" data-nav-jump="#how-it-works" class="rounded-xl px-3 py-2 text-white hover:bg-white/10">03 · 5-Step Plant Workflow</a>
        <a href="#smart-floor" data-nav-jump="#smart-floor" class="rounded-xl px-3 py-2 text-white hover:bg-white/10">04 · Smart Factory Screens</a>
        <a href="#before-after" data-nav-jump="#before-after" class="rounded-xl px-3 py-2 text-white hover:bg-white/10">05 · Legacy vs. TraceApp</a>
        <a href="#scale-demo" data-nav-jump="#scale-demo" class="rounded-xl px-3 py-2 text-white hover:bg-white/10">06 · Live Scale-to-GS1 Lab</a>
        <a href="#halal-ready" data-nav-jump="#halal-ready" class="rounded-xl px-3 py-2 text-white hover:bg-white/10">07 · Halal Standard &amp; Suite</a>
        <a href="#contact" data-nav-jump="#contact" class="rounded-xl px-3 py-2 text-white hover:bg-white/10">08 · Book Plant Walkthrough</a>
      </div>
    </div>

    <!-- Persistent Floating Corner HUD Card (bottom-right at y=0, slides to top-right on scroll) -->
    <aside
      id="sticky-hud-card"
      aria-label="Quick Presentation & Demo Actions"
      class="glass-frost pointer-events-auto fixed bottom-5 right-5 z-40 hidden items-center gap-3 rounded-[22px] p-2.5 pl-3 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex"
    >
      <div class="h-12 w-14 shrink-0 overflow-hidden rounded-xl border border-white/60 bg-[#201f1a] shadow-sm">
        <img
          src="${MEDIA.screenshots.dashboard}"
          alt="TraceApp Dashboard Preview"
          class="h-full w-full object-cover object-left-top"
        />
      </div>

      <div class="min-w-[148px] pr-1">
        <div class="text-[13px] font-bold leading-tight text-[#201f1a]">TraceApp™ Halal Suite</div>
        <div class="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.09em] text-[#6d6c64]">HMA · ISNA · HQC Ready</div>
        <div class="mt-1.5 flex items-center gap-1.5">
          <button
            type="button"
            data-presenter-toggle
            class="inline-flex items-center gap-1.5 rounded-full bg-[#201f1a] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#413f32]"
            title="Toggle CEO Presentation Mode (Shortcut: P)"
          >
            <span class="amber-dot" style="width:6px;height:6px"></span>
            <span data-presenter-label>Present (P)</span>
          </button>
        </div>
      </div>

      <a
        href="#contact"
        data-nav-jump="#contact"
        aria-label="Book a Live Plant Walkthrough"
        title="Book a Live Plant Walkthrough"
        class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[#201f1a] shadow-sm transition-transform duration-300 hover:scale-105 hover:bg-[#ebab66]"
      >
        <i data-lucide="arrow-right" class="h-4 w-4"></i>
      </a>
    </aside>
  </header>`;
}

export function initHeader() {
  const navWrap = document.getElementById('nav-pill-wrap');
  const hudCard = document.getElementById('sticky-hud-card');
  const dropdown = document.getElementById('platform-dropdown');
  const dropdownBtn = document.getElementById('platform-dropdown-btn');
  const dropdownMenu = document.getElementById('platform-dropdown-menu');
  const chevron = document.getElementById('platform-chevron');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const mobileClose = document.getElementById('mobile-menu-close');

  // Scroll choreography: centered nav -> top-left; bottom-right HUD -> top-right.
  const applyScrollLayout = () => {
    const scrolled = (window.scrollY || document.documentElement.scrollTop || 0) > 16;
    const isDesktop = window.innerWidth >= 768;

    if (navWrap) {
      navWrap.style.left = '';
      navWrap.style.transform = '';
      if (scrolled && isDesktop) {
        navWrap.classList.remove('left-1/2', '-translate-x-1/2');
        navWrap.classList.add('left-5', 'translate-x-0');
      } else {
        navWrap.classList.remove('left-5', 'translate-x-0');
        navWrap.classList.add('left-1/2', '-translate-x-1/2');
      }
    }

    if (hudCard) {
      if (scrolled) {
        hudCard.style.bottom = 'auto';
        hudCard.style.top = '1.15rem';
        hudCard.style.right = '1.25rem';
      } else {
        hudCard.style.top = 'auto';
        hudCard.style.bottom = '1.25rem';
        hudCard.style.right = '1.25rem';
      }
    }
  };

  applyScrollLayout();
  window.addEventListener('scroll', applyScrollLayout, { passive: true });

  // Stacked cards dropdown hover + click support.
  let openTimer = null;
  let closeTimer = null;

  const setDropdown = (open) => {
    if (!dropdownMenu || !dropdownBtn) return;
    dropdownBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      dropdownMenu.classList.remove('pointer-events-none', 'invisible', 'opacity-0', 'translate-y-2');
      dropdownMenu.classList.add('pointer-events-auto', 'visible', 'opacity-100', 'translate-y-0');
      if (chevron) chevron.style.transform = 'rotate(180deg)';
    } else {
      dropdownMenu.classList.add('pointer-events-none', 'invisible', 'opacity-0', 'translate-y-2');
      dropdownMenu.classList.remove('pointer-events-auto', 'visible', 'opacity-100', 'translate-y-0');
      if (chevron) chevron.style.transform = 'rotate(0deg)';
    }
  };

  if (dropdown && dropdownBtn) {
    dropdown.addEventListener('mouseenter', () => {
      clearTimeout(closeTimer);
      openTimer = setTimeout(() => setDropdown(true), 60);
    });
    dropdown.addEventListener('mouseleave', () => {
      clearTimeout(openTimer);
      closeTimer = setTimeout(() => setDropdown(false), 180);
    });
    dropdownBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = dropdownBtn.getAttribute('aria-expanded') === 'true';
      setDropdown(!isOpen);
    });
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) setDropdown(false);
    });
  }

  // Mobile drawer
  const setMobile = (open) => {
    if (!mobileDrawer || !mobileBtn) return;
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      mobileDrawer.classList.remove('pointer-events-none', 'opacity-0', '-translate-y-3');
      mobileDrawer.classList.add('pointer-events-auto', 'opacity-100', 'translate-y-0');
    } else {
      mobileDrawer.classList.add('pointer-events-none', 'opacity-0', '-translate-y-3');
      mobileDrawer.classList.remove('pointer-events-auto', 'opacity-100', 'translate-y-0');
    }
  };

  mobileBtn?.addEventListener('click', () => {
    const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
    setMobile(!isOpen);
  });
  mobileClose?.addEventListener('click', () => setMobile(false));

  // Smooth anchor scrolling via Lenis when available
  document.querySelectorAll('[data-nav-jump]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetSel = link.getAttribute('data-nav-jump');
      const target = targetSel ? document.querySelector(targetSel) : null;
      setDropdown(false);
      setMobile(false);
      if (!target) return;
      const lenis = window.lenis || window.__lenis;
      if (lenis && typeof lenis.scrollTo === 'function') {
        e.preventDefault();
        lenis.scrollTo(target, { duration: 1.25 });
      }
    });
  });
}
