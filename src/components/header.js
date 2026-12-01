import gsap from 'gsap';
import { MEDIA } from '../data/media.js';

const PLATFORM_CARDS = [
  {
    label: 'Visual Traceability',
    thumb: MEDIA.cardColdChain,
    target: '#difference',
  },
  {
    label: 'Production & Branching',
    thumb: MEDIA.cardProcessing,
    target: '#how-it-works',
  },
  {
    label: 'Before & After',
    thumb: MEDIA.cardPackaging,
    target: '#before-after',
  },
  {
    label: '3D Twin & Forecast',
    thumb: MEDIA.heroPoster,
    target: '#warehouse-twin',
  },
  {
    label: 'Halal Standard',
    thumb: MEDIA.halalAuthorityImg,
    target: '#halal-ready',
  },
];

const MOBILE_LINKS = [
  { label: 'Overview', target: '#overview' },
  { label: 'The Difference', target: '#difference' },
  { label: 'Capabilities', target: '#how-it-works' },
  { label: 'Before / After', target: '#before-after' },
  { label: '3D & UI', target: '#warehouse-twin' },
  { label: 'Halal Standard', target: '#halal-ready' },
  { label: 'Book Walkthrough', target: '#contact' },
];

export function renderHeader() {
  const dropdownCards = PLATFORM_CARDS.map(
    (item) => `
      <a
        href="${item.target}"
        data-nav-jump="${item.target}"
        class="group flex items-center gap-4 rounded-[16px] bg-white/75 p-1.5 pr-6 shadow-[0_12px_30px_-16px_rgba(15,27,45,0.22)] backdrop-blur-[8px] transition-colors duration-300 hover:bg-white/95"
      >
        <div class="relative h-16 w-16 shrink-0 overflow-hidden rounded-[10px] bg-[#0f1b2d]">
          <img
            src="${item.thumb}"
            alt="${item.label}"
            class="h-full w-full object-cover object-center saturate-[0.85] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
          <span
            aria-hidden="true"
            class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0f1b2d]/35 via-[#0095ff]/12 to-transparent"
          ></span>
        </div>
        <span class="font-sans-ui text-[15px] font-normal tracking-[-0.005em] text-[#0f1b2d]">
          ${item.label}
        </span>
      </a>`,
  ).join('');

  const mobileLinksHtml = MOBILE_LINKS.map(
    (item) => `
      <a
        href="${item.target}"
        data-nav-jump="${item.target}"
        class="rounded-xl px-3.5 py-2.5 font-sans-ui text-[15px] font-normal text-white/90 transition-colors hover:bg-white/10 hover:text-white"
      >
        ${item.label}
      </a>`,
  ).join('');

  return `
  <header id="site-header" class="pointer-events-none fixed inset-x-0 top-0 z-50">
    <!-- Top floating frosted glass nav bar (centered at y=0, glides top-left on scroll > 5px) -->
    <div
      id="nav-pill-wrap"
      class="pointer-events-auto fixed left-3 right-3 top-3.5 z-50 will-change-transform md:left-5 md:right-auto md:top-5 md:w-max"
    >
      <nav
        aria-label="Primary"
        class="flex min-h-[48px] w-full items-center justify-between gap-2 whitespace-nowrap rounded-[16px] bg-gradient-to-r from-white/80 to-white/60 px-3 py-1.5 shadow-[0_14px_38px_-18px_rgba(15,27,45,0.22)] backdrop-blur-[10px] md:w-auto md:justify-start md:gap-5 md:px-4"
      >
        <a
          href="#overview"
          data-nav-jump="#overview"
          class="flex shrink-0 items-center gap-2.5 pl-0.5 pr-1 text-[#0f1b2d] transition-opacity duration-200 hover:opacity-85"
        >
          <img
            src="${MEDIA.screenshots.logo}"
            alt="TraceApp"
            class="h-7 w-7 rounded-full object-contain"
          />
          <span class="font-sans-ui text-[15px] font-semibold tracking-[-0.015em] text-[#0f1b2d]">TraceApp</span>
        </a>

        <div class="hidden items-center gap-4 md:flex lg:gap-5">
          <a
            href="#overview"
            data-nav-jump="#overview"
            class="text-[14px] font-normal text-[#0f1b2d] transition-[color,transform] duration-250 hover:scale-[1.02] hover:text-[#0095ff]"
          >
            Overview
          </a>

          <!-- Platform stacked frosted glass dropdown -->
          <div class="relative" id="platform-dropdown">
            <button
              type="button"
              id="platform-dropdown-btn"
              aria-expanded="false"
              aria-controls="platform-dropdown-menu"
              class="inline-flex items-center gap-1 text-[14px] font-normal text-[#0f1b2d] transition-[color,transform] duration-250 hover:scale-[1.02] hover:text-[#0095ff]"
            >
              <span>Platform</span>
              <i
                data-lucide="chevron-down"
                id="platform-chevron"
                class="h-3.5 w-3.5 opacity-70 transition-transform duration-300"
              ></i>
            </button>

            <div
              id="platform-dropdown-menu"
              class="pointer-events-none invisible absolute left-0 top-full z-50 flex w-[320px] translate-y-2 flex-col gap-1.5 pt-2.5 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              ${dropdownCards}
            </div>
          </div>

          <a
            href="#how-it-works"
            data-nav-jump="#how-it-works"
            class="text-[14px] font-normal text-[#0f1b2d] transition-[color,transform] duration-250 hover:scale-[1.02] hover:text-[#0095ff]"
          >
            Capabilities
          </a>
          <a
            href="#before-after"
            data-nav-jump="#before-after"
            class="text-[14px] font-normal text-[#0f1b2d] transition-[color,transform] duration-250 hover:scale-[1.02] hover:text-[#0095ff]"
          >
            Before / After
          </a>
          <a
            href="#warehouse-twin"
            data-nav-jump="#warehouse-twin"
            class="text-[14px] font-normal text-[#0f1b2d] transition-[color,transform] duration-250 hover:scale-[1.02] hover:text-[#0095ff]"
          >
            Live UI
          </a>
          <a
            href="#halal-ready"
            data-nav-jump="#halal-ready"
            class="text-[14px] font-normal text-[#0f1b2d] transition-[color,transform] duration-250 hover:scale-[1.02] hover:text-[#0095ff]"
          >
            Halal
          </a>
        </div>

        <!-- Mobile quick controls (<768px) -->
        <div class="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            data-presenter-toggle
            class="inline-flex items-center gap-1.5 rounded-full bg-[#0f1b2d]/90 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-white"
          >
            <span class="amber-dot" style="width:6px;height:6px"></span>
            <span data-presenter-label>Guided</span>
          </button>
          <button
            type="button"
            id="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="mobile-nav-drawer"
            class="grid h-9 w-9 place-items-center rounded-[12px] bg-white/75 text-[#0f1b2d] transition-colors hover:bg-white"
          >
            <i data-lucide="menu" class="h-4 w-4"></i>
          </button>
        </div>
      </nav>
    </div>

    <!-- Mobile Drawer (<768px) -->
    <div
      id="mobile-nav-drawer"
      class="pointer-events-none invisible fixed inset-x-3 top-[4.5rem] z-50 -translate-y-2 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden"
    >
      <div class="glass-frost-dark noise flex flex-col gap-2 rounded-[20px] p-4 shadow-2xl">
        <div class="flex items-center justify-between px-2 pb-1">
          <span class="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#bfdfff]">Navigation</span>
          <button
            type="button"
            id="mobile-menu-close"
            aria-label="Close menu"
            class="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <i data-lucide="x" class="h-4 w-4"></i>
          </button>
        </div>
        <div class="flex flex-col gap-0.5">
          ${mobileLinksHtml}
        </div>
      </div>
    </div>

    <!-- Persistent Floating Corner Card (bottom-right at y=0, glides to top-right on scroll > 5px) -->
    <aside
      id="sticky-hud-card"
      aria-label="TraceApp quick actions"
      class="pointer-events-auto fixed right-5 top-5 z-40 hidden will-change-transform md:block"
    >
      <div
        class="flex items-center gap-3 rounded-[16px] bg-gradient-to-r from-white/80 to-white/60 p-2 pl-2.5 shadow-[0_18px_46px_-20px_rgba(15,27,45,0.28)] backdrop-blur-[40px] transition-transform duration-250 hover:scale-[1.02]"
      >
        <div class="relative h-11 w-11 shrink-0 overflow-hidden rounded-[10px] bg-[#0f1b2d]">
          <img
            src="${MEDIA.cardColdChain}"
            alt="TraceApp Halal Suite"
            class="h-full w-full object-cover object-center saturate-[0.85]"
            loading="lazy"
            decoding="async"
          />
          <span
            aria-hidden="true"
            class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0f1b2d]/45 via-[#0095ff]/20 to-transparent"
          ></span>
        </div>

        <div class="min-w-[112px] pr-1">
          <div class="font-sans-ui text-[13.5px] font-semibold leading-tight tracking-[-0.01em] text-[#0f1b2d]">
            TraceApp™
          </div>
          <button
            type="button"
            data-presenter-toggle
            title="Toggle Guided Mode (Shortcut: P)"
            class="mt-1 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#182942]/75 transition-colors hover:text-[#0095ff]"
          >
            <span class="amber-dot" style="width:5px;height:5px"></span>
            <span data-presenter-label>Guided Mode</span>
          </button>
        </div>

        <a
          href="#contact"
          data-nav-jump="#contact"
          aria-label="Book a Live Walkthrough"
          title="Book a Live Walkthrough"
          class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0095ff] text-white shadow-sm transition-colors duration-250 hover:bg-[#1665d8]"
        >
          <i data-lucide="arrow-right" class="h-4 w-4"></i>
        </a>
      </div>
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

  let hasPositionedOnce = false;

  const applyScrollLayout = (instant = false) => {
    const scrolled = (window.scrollY || document.documentElement.scrollTop || 0) > 5;
    const isDesktop = window.innerWidth >= 768;

    if (navWrap) {
      if (instant) {
        navWrap.style.transition = 'none';
      } else {
        navWrap.style.transition = 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)';
      }

      if (isDesktop) {
        if (scrolled) {
          navWrap.style.transform = 'translate3d(0px, 0px, 0px)';
        } else {
          const navWidth = navWrap.offsetWidth;
          const centerShift = Math.max(0, Math.round((window.innerWidth - navWidth) / 2 - 20));
          navWrap.style.transform = `translate3d(${centerShift}px, 0px, 0px)`;
        }
      } else {
        navWrap.style.transform = 'translate3d(0px, 0px, 0px)';
      }
    }

    if (hudCard) {
      if (instant) {
        hudCard.style.transition = 'none';
      } else {
        hudCard.style.transition = 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)';
      }

      if (isDesktop) {
        if (scrolled) {
          hudCard.style.transform = 'translate3d(0px, 0px, 0px)';
        } else {
          const hudHeight = hudCard.offsetHeight || 60;
          const bottomShift = Math.max(0, window.innerHeight - hudHeight - 40);
          hudCard.style.transform = `translate3d(0px, ${bottomShift}px, 0px)`;
        }
      } else {
        hudCard.style.transform = '';
      }
    }

    if (instant && !hasPositionedOnce) {
      hasPositionedOnce = true;
      requestAnimationFrame(() => {
        if (navWrap) navWrap.style.transition = 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)';
        if (hudCard) hudCard.style.transition = 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)';
      });
    }
  };

  applyScrollLayout(true);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => applyScrollLayout(true));
  }
  window.addEventListener('scroll', () => applyScrollLayout(false), { passive: true });
  window.addEventListener('resize', () => applyScrollLayout(true), { passive: true });

  // Stacked glass Platform dropdown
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
      openTimer = setTimeout(() => setDropdown(true), 45);
    });
    dropdown.addEventListener('mouseleave', () => {
      clearTimeout(openTimer);
      closeTimer = setTimeout(() => setDropdown(false), 160);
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
      mobileDrawer.classList.remove('pointer-events-none', 'invisible', 'opacity-0', '-translate-y-2');
      mobileDrawer.classList.add('pointer-events-auto', 'visible', 'opacity-100', 'translate-y-0');
    } else {
      mobileDrawer.classList.add('pointer-events-none', 'invisible', 'opacity-0', '-translate-y-2');
      mobileDrawer.classList.remove('pointer-events-auto', 'visible', 'opacity-100', 'translate-y-0');
    }
  };

  mobileBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
    setMobile(!isOpen);
  });
  mobileClose?.addEventListener('click', () => setMobile(false));

  document.addEventListener('click', (e) => {
    if (
      mobileDrawer &&
      mobileBtn &&
      mobileBtn.getAttribute('aria-expanded') === 'true' &&
      !mobileDrawer.contains(e.target) &&
      !mobileBtn.contains(e.target)
    ) {
      setMobile(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDropdown(false);
      setMobile(false);
    }
  });

  // Smooth GSAP ScrollTo navigation (no Lenis)
  document.querySelectorAll('[data-nav-jump]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetSel = link.getAttribute('data-nav-jump');
      const target = targetSel ? document.querySelector(targetSel) : null;
      setDropdown(false);
      setMobile(false);
      if (!target) return;
      e.preventDefault();
      const g = window.gsap || gsap;
      if (g?.to) {
        try {
          g.to(window, {
            duration: 0.9,
            ease: 'power2.inOut',
            scrollTo: target,
            autoKill: true,
          });
          return;
        } catch {
          // Fallback to native smooth scroll if ScrollToPlugin is not yet registered
        }
      }
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}
