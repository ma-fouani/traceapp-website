/**
 * Chapter 04 — Core Capabilities (How It Works).
 * Sticky grainy blue-mesh SVG showcase (left) synced to 6 scroll-to-reveal blur
 * capability rows (right) in TraceApp Blue with Newsreader serif.
 */

const STEPS = [
  {
    id: '01',
    badge: 'TRACEABILITY',
    pill: 'ALL LEVELS · SIBLINGS LINKED',
    sentence: 'Every carton connects backward to its supplier, sideways to sibling cuts, and forward to each customer.',
    note: 'Complete lot provenance resolved in under a second.',
  },
  {
    id: '02',
    badge: 'PRODUCTION',
    pill: 'RECIPES · LABOR · YIELD',
    sentence: 'Standard recipes guide every step while labor, trim waste, and yield update live.',
    note: 'True batch margins visible before the shift closes.',
  },
  {
    id: '03',
    badge: 'BRANCHING',
    pill: 'LIVE LOT SPLIT',
    sentence: 'When floor priorities shift, split an active lot into parallel branches without losing history.',
    note: 'Every new SKU inherits full recipe cost and origin.',
  },
  {
    id: '04',
    badge: '3D INVENTORY',
    pill: '3D WAREHOUSE MAP',
    sentence: 'Model your coolers, freezers, and racks once in 3D to locate any pallet on sight.',
    note: 'Exact zone, aisle, bay, and shelf from any desk.',
  },
  {
    id: '05',
    badge: 'SMART FEFO',
    pill: 'EXPIRY-FIRST PICKING',
    sentence: 'Before a run begins, FEFO ranks cold-room lots by shelf life and suggests the exact pick order.',
    note: 'Turns forgotten corners into zero expired write-offs.',
  },
  {
    id: '06',
    badge: 'FORECAST',
    pill: 'DEMAND & PURCHASING',
    sentence: 'Open customer orders surface upcoming production shortages alongside the exact ingredients to buy.',
    note: 'From live demand to scheduled runs and purchase orders.',
  },
];

function renderVisualSvg(index, prefix) {
  const p = `${prefix}-${index}`;

  if (index === 0) {
    // 01 · TRACEABILITY: Multi-level traceability (SUPPLIER -> COLD STORAGE -> MASTER LOT -> 3 BEEF PRIMAL SIBLINGS -> CUSTOMER) + +32.4% PROFIT ring
    const siblings = [
      { y: 292, label: 'SIBLING A · RIBEYE' },
      { y: 344, label: 'SIBLING B · STRIPLOIN' },
      { y: 396, label: 'SIBLING C · CHUCK ROLL' },
    ];
    return `
    <svg viewBox="0 0 668 655" class="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="bg-${p}" cx="70%" cy="32%" r="86%">
          <stop offset="0%" stop-color="#3e97ff" stop-opacity="0.88"/>
          <stop offset="46%" stop-color="#14325e" stop-opacity="0.96"/>
          <stop offset="100%" stop-color="#0b1526"/>
        </radialGradient>
        <linearGradient id="spine-${p}" gradientUnits="userSpaceOnUse" x1="0" y1="108" x2="0" y2="260">
          <stop offset="0%" stop-color="#bfdfff" stop-opacity="0.45"/>
          <stop offset="50%" stop-color="#ffffff" stop-opacity="1"/>
          <stop offset="100%" stop-color="#3e97ff" stop-opacity="0.85"/>
        </linearGradient>
        <filter id="glow-${p}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="988" height="975">
          <feGaussianBlur stdDeviation="5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="668" height="655" fill="url(#bg-${p})"/>

      <!-- Main spine: SUPPLIER -> COLD STORAGE -> MASTER LOT -->
      <line x1="126" y1="108" x2="126" y2="260" stroke="url(#spine-${p})" stroke-width="2.4" filter="url(#glow-${p})"/>

      <!-- Fan out from MASTER LOT (126,260) to 3 BEEF PRIMAL SIBLINGS (248, y) and converge to CUSTOMER (126,468) -->
      ${siblings
        .map(
          (s) => `
        <path d="M 126 260 C 126 ${s.y}, 182 ${s.y}, 248 ${s.y}" fill="none" stroke="#8cc8ff" stroke-opacity="0.65" stroke-width="1.8" filter="url(#glow-${p})"/>
        <path d="M 248 ${s.y} C 182 ${s.y}, 126 ${s.y + 34}, 126 468" fill="none" stroke="#bfdfff" stroke-opacity="0.32" stroke-width="1.4"/>
        <g transform="translate(248 ${s.y})">
          <circle r="11" fill="#0f1b2d" fill-opacity="0.68" stroke="#8cc8ff" stroke-width="1.4"/>
          <circle r="4" fill="#ffffff" filter="url(#glow-${p})"/>
          <text x="20" y="4" fill="#e8f3ff" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="1.4">${s.label}</text>
        </g>`,
        )
        .join('')}

      <!-- Primary vertical nodes -->
      <g transform="translate(126 108)">
        <circle r="16" fill="#0f1b2d" fill-opacity="0.65" stroke="#ffffff" stroke-opacity="0.72" stroke-width="1.5"/>
        <circle r="5.5" fill="#ffffff" filter="url(#glow-${p})"/>
        <text x="30" y="-2" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12" font-weight="500" letter-spacing="1.8">SUPPLIER</text>
        <text x="30" y="14" fill="#bfdfff" fill-opacity="0.76" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.2">HALAL CERT · KILL DATE</text>
      </g>

      <g transform="translate(126 184)">
        <circle r="16" fill="#0f1b2d" fill-opacity="0.65" stroke="#ffffff" stroke-opacity="0.72" stroke-width="1.5"/>
        <circle r="5.5" fill="#ffffff" filter="url(#glow-${p})"/>
        <text x="30" y="-2" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12" font-weight="500" letter-spacing="1.8">COLD STORAGE</text>
        <text x="30" y="14" fill="#bfdfff" fill-opacity="0.76" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.2">BIN CHL-A01 · 1.9°C</text>
      </g>

      <g transform="translate(126 260)">
        <circle r="18" fill="#0f1b2d" fill-opacity="0.72" stroke="#ffffff" stroke-width="1.8"/>
        <circle r="6" fill="#3e97ff" filter="url(#glow-${p})"/>
        <text x="30" y="-2" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12" font-weight="500" letter-spacing="1.8">MASTER LOT</text>
        <text x="30" y="14" fill="#bfdfff" fill-opacity="0.82" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.2">LOT 22023.00 · BEEF PRIMAL CUTS</text>
      </g>

      <g transform="translate(126 468)">
        <circle r="16" fill="#0f1b2d" fill-opacity="0.7" stroke="#ffffff" stroke-opacity="0.92" stroke-width="1.6"/>
        <circle r="5.5" fill="#ffffff" filter="url(#glow-${p})"/>
        <text x="30" y="-2" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12" font-weight="500" letter-spacing="1.8">CUSTOMER</text>
        <text x="30" y="14" fill="#bfdfff" fill-opacity="0.78" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.2">0.8s FULL AUDIT GRAPH</text>
      </g>

      <!-- +32.4% PROFIT Ring -->
      <g transform="translate(524 236)">
        <circle r="84" fill="#0f1b2d" fill-opacity="0.42" stroke="#bfdfff" stroke-opacity="0.22" stroke-width="1.4"/>
        <circle r="66" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="6"/>
        <circle r="66" fill="none" stroke="#8cc8ff" stroke-width="6" stroke-linecap="round"
          stroke-dasharray="310 420" transform="rotate(-90)" filter="url(#glow-${p})" class="hiw-ring-pulse"/>
        <text y="6" text-anchor="middle" fill="#ffffff" font-family="Newsreader, Georgia, serif" font-size="33" font-weight="300">+32.4%</text>
        <text y="27" text-anchor="middle" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="2">PROFIT</text>
      </g>
    </svg>`;
  }

  if (index === 1) {
    // 02 · PRODUCTION: Honest recipe math (379 KG input = 334 KG yield [88.1%] + 45 KG trim/waste [11.9%]) + $71 labor
    return `
    <svg viewBox="0 0 668 655" class="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="bg-${p}" cx="28%" cy="24%" r="88%">
          <stop offset="0%" stop-color="#3a8ef0" stop-opacity="0.88"/>
          <stop offset="46%" stop-color="#173866" stop-opacity="0.96"/>
          <stop offset="100%" stop-color="#0b1628"/>
        </radialGradient>
        <radialGradient id="orb-${p}" cx="82%" cy="76%" r="52%">
          <stop offset="0%" stop-color="#7ec2ff" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#0b1628" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="bar-${p}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#3e97ff"/>
          <stop offset="100%" stop-color="#e8f3ff"/>
        </linearGradient>
        <linearGradient id="waste-${p}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#fcd34d"/>
        </linearGradient>
        <filter id="glow-${p}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="988" height="975">
          <feGaussianBlur stdDeviation="4.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="668" height="655" fill="url(#bg-${p})"/>
      <rect width="668" height="655" fill="url(#orb-${p})"/>

      <!-- Yield circular gauge upper-right (334 / 379 = 88.1%) -->
      <g transform="translate(494 176)">
        <circle r="84" fill="#0f1b2d" fill-opacity="0.38" stroke="#bfdfff" stroke-opacity="0.22" stroke-width="1.5"/>
        <circle r="66" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="7"/>
        <circle r="66" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"
          stroke-dasharray="365 420" transform="rotate(-90)" filter="url(#glow-${p})" class="hiw-ring-pulse"/>
        <text y="6" text-anchor="middle" fill="#ffffff" font-family="Newsreader, Georgia, serif" font-size="35" font-weight="300">88.1%</text>
        <text y="28" text-anchor="middle" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="2">LIVE YIELD</text>
      </g>

      <!-- Live production step, yield/trim breakdown & labor meter -->
      <g transform="translate(64 256)">
        <text y="-24" fill="#bfdfff" fill-opacity="0.82" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2">PREDEFINED RECIPE · LIVE COSTING</text>

        <!-- Row 1: Recipe Input (100%) -->
        <g transform="translate(0 0)">
          <text y="0" fill="#ffffff" fill-opacity="0.92" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.8">RECIPE INPUT</text>
          <text x="344" y="0" text-anchor="end" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">379 KG</text>
          <rect y="12" width="344" height="12" rx="6" fill="#ffffff" fill-opacity="0.13"/>
          <rect y="12" width="344" height="12" rx="6" fill="url(#bar-${p})" filter="url(#glow-${p})"/>
        </g>

        <!-- Row 2: Output Yield (88.1% = 303px) -->
        <g transform="translate(0 68)">
          <text y="0" fill="#ffffff" fill-opacity="0.92" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.8">OUTPUT YIELD</text>
          <text x="344" y="0" text-anchor="end" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">334 KG · 88.1%</text>
          <rect y="12" width="344" height="12" rx="6" fill="#ffffff" fill-opacity="0.13"/>
          <rect y="12" width="303" height="12" rx="6" fill="url(#bar-${p})" filter="url(#glow-${p})"/>
        </g>

        <!-- Row 3: Trim & Waste Loss (11.9% = 41px subtracted from right edge of input) -->
        <g transform="translate(0 136)">
          <text y="0" fill="#ffffff" fill-opacity="0.92" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.8">TRIM &amp; WASTE</text>
          <text x="344" y="0" text-anchor="end" fill="#fcd34d" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">-45 KG · 11.9%</text>
          <rect y="12" width="344" height="12" rx="6" fill="#ffffff" fill-opacity="0.10"/>
          <rect y="12" width="303" height="12" rx="6" fill="#3e97ff" fill-opacity="0.18"/>
          <rect x="303" y="12" width="41" height="12" rx="6" fill="url(#waste-${p})" filter="url(#glow-${p})"/>
        </g>

        <!-- Row 4: Labor Cost -->
        <g transform="translate(0 204)">
          <text y="0" fill="#ffffff" fill-opacity="0.92" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.8">LABOR COST</text>
          <text x="344" y="0" text-anchor="end" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">$71 · $0.21/KG</text>
          <rect y="12" width="344" height="12" rx="6" fill="#ffffff" fill-opacity="0.13"/>
          <rect y="12" width="212" height="12" rx="6" fill="url(#bar-${p})" filter="url(#glow-${p})"/>
        </g>
      </g>
    </svg>`;
  }

  if (index === 2) {
    // 03 · BRANCHING: Horizontal flow-fork diagram (LOT 22026.00 -> MID-RUN SPLIT -> 3 curved branches)
    const branches = [
      { y: 184, tag: 'BRANCH A · SPICY', share: '140 KG' },
      { y: 328, tag: 'BRANCH B · GARLIC', share: '112 KG' },
      { y: 472, tag: 'BRANCH C · PLAIN', share: '82 KG' },
    ];
    return `
    <svg viewBox="0 0 668 655" class="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="bg-${p}" cx="44%" cy="50%" r="82%">
          <stop offset="0%" stop-color="#3e97ff" stop-opacity="0.86"/>
          <stop offset="48%" stop-color="#16396b" stop-opacity="0.96"/>
          <stop offset="100%" stop-color="#0b1526"/>
        </radialGradient>
        <linearGradient id="fork-${p}" gradientUnits="userSpaceOnUse" x1="238" y1="0" x2="424" y2="0">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#7cc4ff"/>
        </linearGradient>
        <filter id="glow-${p}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="988" height="975">
          <feGaussianBlur stdDeviation="5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="668" height="655" fill="url(#bg-${p})"/>

      <!-- Subtle horizontal reference lines -->
      <g stroke="#bfdfff" stroke-opacity="0.1" stroke-width="1">
        <line x1="48" y1="184" x2="620" y2="184"/>
        <line x1="48" y1="328" x2="620" y2="328"/>
        <line x1="48" y1="472" x2="620" y2="472"/>
      </g>

      <!-- Primary incoming spine -->
      <line x1="56" y1="328" x2="238" y2="328" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" filter="url(#glow-${p})"/>
      <g transform="translate(56 276)">
        <rect width="144" height="32" rx="16" fill="#0f1b2d" fill-opacity="0.58" stroke="#bfdfff" stroke-opacity="0.38"/>
        <text x="72" y="20" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="1.4">LOT 22026.00</text>
      </g>

      <!-- 3 Glowing Curved Output Branches -->
      ${branches
        .map(
          (b) => `
        <path d="M 238 328 C 326 328, 336 ${b.y}, 424 ${b.y}" fill="none" stroke="url(#fork-${p})" stroke-width="3" stroke-linecap="round" filter="url(#glow-${p})"/>
        <g transform="translate(424 ${b.y})">
          <circle r="11" fill="#0f1b2d" fill-opacity="0.72" stroke="#ffffff" stroke-width="1.6"/>
          <circle r="4.5" fill="#ffffff" filter="url(#glow-${p})"/>
          <rect x="20" y="-22" width="184" height="44" rx="14" fill="#0f1b2d" fill-opacity="0.54" stroke="#bfdfff" stroke-opacity="0.34"/>
          <text x="34" y="-3" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="500" letter-spacing="1.2">${b.tag}</text>
          <text x="34" y="13" fill="#bfdfff" fill-opacity="0.82" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.2">${b.share} · LINKED</text>
        </g>`,
        )
        .join('')}

      <!-- Center Pulsing MID-RUN SPLIT Junction Node -->
      <g transform="translate(238 328)">
        <circle r="54" fill="#3e97ff" fill-opacity="0.14" stroke="#bfdfff" stroke-opacity="0.28" stroke-dasharray="4 6"/>
        <circle r="36" fill="#0f1b2d" fill-opacity="0.74" stroke="#ffffff" stroke-width="1.8" class="hiw-ring-pulse"/>
        <circle r="7" fill="#ffffff" filter="url(#glow-${p})"/>
        <text y="-64" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="500" letter-spacing="1.8">MID-RUN SPLIT</text>
        <text y="72" text-anchor="middle" fill="#bfdfff" fill-opacity="0.82" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.4">ZERO RESTART</text>
      </g>
    </svg>`;
  }

  if (index === 3) {
    // 04 · 3D INVENTORY: Isometric 3D rack with glowing active bin CHL-A01-B05 + 36m × 24m · 112 BINS
    return `
    <svg viewBox="0 0 668 655" class="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="bg-${p}" cx="64%" cy="32%" r="82%">
          <stop offset="0%" stop-color="#3b94fa" stop-opacity="0.86"/>
          <stop offset="46%" stop-color="#14325c" stop-opacity="0.96"/>
          <stop offset="100%" stop-color="#0a1425"/>
        </radialGradient>
        <linearGradient id="bin-top-${p}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#7ec4ff"/>
        </linearGradient>
        <linearGradient id="bin-left-${p}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3e97ff"/>
          <stop offset="100%" stop-color="#1558b8"/>
        </linearGradient>
        <linearGradient id="bin-right-${p}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6eb9ff"/>
          <stop offset="100%" stop-color="#1e6bd6"/>
        </linearGradient>
        <filter id="glow-${p}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="988" height="975">
          <feGaussianBlur stdDeviation="6" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="668" height="655" fill="url(#bg-${p})"/>

      <!-- Spatial spec badge top-left -->
      <g transform="translate(48 86)">
        <rect width="218" height="32" rx="16" fill="#0f1b2d" fill-opacity="0.54" stroke="#bfdfff" stroke-opacity="0.34"/>
        <text x="109" y="20" text-anchor="middle" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="1.4">36m × 24m · 112 BINS</text>
      </g>

      <!-- Isometric floor grid -->
      <g stroke="#bfdfff" stroke-opacity="0.16" stroke-width="1" fill="none">
        <polygon points="334,536 578,414 334,292 90,414"/>
        <line x1="151" y1="444" x2="395" y2="322"/>
        <line x1="212" y1="475" x2="456" y2="353"/>
        <line x1="273" y1="505" x2="517" y2="383"/>
        <line x1="151" y1="383" x2="395" y2="505"/>
        <line x1="212" y1="353" x2="456" y2="475"/>
        <line x1="273" y1="322" x2="517" y2="444"/>
      </g>

      <!-- Isometric 3-tier cold-room rack wireframe -->
      <g stroke="#bfdfff" stroke-opacity="0.42" stroke-width="1.4" fill="#ffffff" fill-opacity="0.06">
        <line x1="170" y1="394" x2="170" y2="214"/>
        <line x1="278" y1="448" x2="278" y2="268"/>
        <line x1="386" y1="502" x2="386" y2="322"/>
        <line x1="494" y1="448" x2="494" y2="268"/>
        <line x1="278" y1="340" x2="278" y2="160"/>
        <line x1="386" y1="394" x2="386" y2="214"/>

        <polygon points="170,394 386,502 494,448 278,340"/>
        <polygon points="170,304 386,412 494,358 278,250"/>
        <polygon points="170,214 386,322 494,268 278,160"/>
      </g>

      <!-- Neighboring pallets -->
      <g fill="#bfdfff" fill-opacity="0.16" stroke="#bfdfff" stroke-opacity="0.34" stroke-width="1">
        <polygon points="196,374 250,401 292,380 238,353"/>
        <polygon points="196,374 250,401 250,431 196,404"/>
        <polygon points="250,401 292,380 292,410 250,431"/>

        <polygon points="354,326 408,353 450,332 396,305"/>
        <polygon points="354,326 408,353 408,383 354,356"/>
        <polygon points="408,353 450,332 450,362 408,383"/>
      </g>

      <!-- Glowing active bin CHL-A01-B05 -->
      <g filter="url(#glow-${p})" class="hiw-ring-pulse">
        <polygon points="274,280 344,315 398,288 328,253" fill="url(#bin-top-${p})"/>
        <polygon points="274,280 344,315 344,361 274,326" fill="url(#bin-left-${p})"/>
        <polygon points="344,315 398,288 398,334 344,361" fill="url(#bin-right-${p})"/>
      </g>

      <!-- Downward beacon & bin callout cleanly positioned below rack -->
      <path d="M 344 361 L 344 494 L 484 494 L 484 522" fill="none" stroke="#ffffff" stroke-opacity="0.72" stroke-dasharray="3 5" stroke-width="1.4"/>
      <circle cx="344" cy="361" r="5.5" fill="#ffffff" filter="url(#glow-${p})"/>
      <g transform="translate(362 522)">
        <rect width="244" height="44" rx="22" fill="#0f1b2d" fill-opacity="0.68" stroke="#bfdfff" stroke-opacity="0.48"/>
        <circle cx="22" cy="22" r="4.5" fill="#3e97ff"/>
        <text x="38" y="26" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="1.4">CHL-A01-B05 · 1.9°C</text>
      </g>
    </svg>`;
  }

  if (index === 4) {
    // 05 · SMART FEFO: Smart FEFO Expiry Priority Queue
    return `
    <svg viewBox="0 0 668 655" class="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="bg-${p}" cx="52%" cy="32%" r="82%">
          <stop offset="0%" stop-color="#3e97ff" stop-opacity="0.88"/>
          <stop offset="48%" stop-color="#173a6b" stop-opacity="0.96"/>
          <stop offset="100%" stop-color="#0b1526"/>
        </radialGradient>
        <linearGradient id="fefo-${p}" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="464" y2="0">
          <stop offset="0%" stop-color="#3e97ff"/>
          <stop offset="100%" stop-color="#ffffff"/>
        </linearGradient>
        <filter id="glow-${p}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="988" height="975">
          <feGaussianBlur stdDeviation="4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="668" height="655" fill="url(#bg-${p})"/>

      <!-- Queue Header -->
      <text x="56" y="122" fill="#bfdfff" fill-opacity="0.82" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.8">SMART INGREDIENT QUEUE · SORTED BY EXPIRY</text>

      <!-- Card 1: Highlighted Active Pick -->
      <g transform="translate(56 150)">
        <rect width="556" height="114" rx="20" fill="#0f1b2d" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.95" stroke-width="1.6" filter="url(#glow-${p})" class="hiw-ring-pulse"/>
        <rect x="20" y="18" width="132" height="24" rx="12" fill="#3e97ff"/>
        <text x="86" y="33.5" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" letter-spacing="1.2">01 · PICK FIRST</text>
        <text x="536" y="34" text-anchor="end" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">EXP IN 2 DAYS</text>
        <text x="20" y="68" fill="#ffffff" font-family="Newsreader, Georgia, serif" font-size="22" font-weight="400">LOT 22014 · BEEF CHUCK ROLL</text>
        <text x="20" y="88" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.3">180 KG · BIN CHL-A01-B02 · AUTO-SUGGESTED</text>
        <rect x="20" y="100" width="516" height="4" rx="2" fill="#ffffff" fill-opacity="0.14"/>
        <rect x="20" y="100" width="444" height="4" rx="2" fill="url(#fefo-${p})"/>
      </g>

      <!-- Card 2: Next Up -->
      <g transform="translate(56 286)" opacity="0.72">
        <rect width="556" height="94" rx="18" fill="#0f1b2d" fill-opacity="0.50" stroke="#bfdfff" stroke-opacity="0.28" stroke-width="1.2"/>
        <rect x="20" y="16" width="96" height="22" rx="11" fill="#ffffff" fill-opacity="0.12"/>
        <text x="68" y="30.5" text-anchor="middle" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.2">02 · NEXT</text>
        <text x="536" y="31" text-anchor="end" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="1.4">EXP IN 6 DAYS</text>
        <text x="20" y="62" fill="#ffffff" font-family="Newsreader, Georgia, serif" font-size="17" font-weight="400">LOT 22019 · BEEF CHUCK ROLL</text>
        <text x="536" y="62" text-anchor="end" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.2">240 KG · CHL-A03-B01</text>
        <rect x="20" y="78" width="516" height="4" rx="2" fill="#ffffff" fill-opacity="0.12"/>
        <rect x="20" y="78" width="248" height="4" rx="2" fill="#7cc4ff"/>
      </g>

      <!-- Card 3: Hold in Cooler -->
      <g transform="translate(56 402)" opacity="0.48">
        <rect width="556" height="94" rx="18" fill="#0f1b2d" fill-opacity="0.38" stroke="#bfdfff" stroke-opacity="0.2" stroke-width="1.2"/>
        <rect x="20" y="16" width="96" height="22" rx="11" fill="#ffffff" fill-opacity="0.1"/>
        <text x="68" y="30.5" text-anchor="middle" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.2">03 · HOLD</text>
        <text x="536" y="31" text-anchor="end" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="1.4">EXP IN 14 DAYS</text>
        <text x="20" y="62" fill="#ffffff" font-family="Newsreader, Georgia, serif" font-size="17" font-weight="400">LOT 22024 · BEEF CHUCK ROLL</text>
        <text x="536" y="62" text-anchor="end" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.2">310 KG · CHL-B02-B04</text>
        <rect x="20" y="78" width="516" height="4" rx="2" fill="#ffffff" fill-opacity="0.1"/>
        <rect x="20" y="78" width="104" height="4" rx="2" fill="#bfdfff"/>
      </g>

      <!-- Bottom-right quiet metric -->
      <text x="612" y="542" text-anchor="end" fill="#bfdfff" fill-opacity="0.85" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="1.5">AUTO-ALLOCATED · 0% EXPIRED</text>
    </svg>`;
  }

  // 06 · FORECAST: Actual vs. 21-day projected demand & stock depletion forecast chart with TODAY horizon & shortage gap
  return `
  <svg viewBox="0 0 668 655" class="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="bg-${p}" cx="74%" cy="24%" r="86%">
        <stop offset="0%" stop-color="#4ba8ff" stop-opacity="0.88"/>
        <stop offset="42%" stop-color="#183f73" stop-opacity="0.96"/>
        <stop offset="100%" stop-color="#0b1628"/>
      </radialGradient>
      <linearGradient id="forecast-zone-${p}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#3e97ff" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#3e97ff" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="gap-fill-${p}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fcd34d" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.06"/>
      </linearGradient>
      <filter id="glow-${p}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="988" height="975">
        <feGaussianBlur stdDeviation="4.5" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <rect width="668" height="655" fill="url(#bg-${p})"/>

    <!-- Header & Legend -->
    <text x="58" y="114" fill="#bfdfff" fill-opacity="0.88" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2">21-DAY DEMAND &amp; STOCK FORECAST</text>
    <g transform="translate(58 136)" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.2">
      <line x1="0" y1="5" x2="18" y2="5" stroke="#ffffff" stroke-width="2.4"/>
      <text x="24" y="8" fill="#ffffff" fill-opacity="0.86">ACTUAL</text>
      <line x1="94" y1="5" x2="112" y2="5" stroke="#7cc4ff" stroke-width="2.4" stroke-dasharray="4 3"/>
      <text x="118" y="8" fill="#bfdfff">PROJECTED DEMAND</text>
      <line x1="262" y1="5" x2="280" y2="5" stroke="#bfdfff" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="3 4"/>
      <text x="286" y="8" fill="#bfdfff" fill-opacity="0.78">STOCK ON HAND</text>
    </g>

    <!-- Forecast window shading (right of TODAY at x=296) -->
    <rect x="296" y="168" width="314" height="292" rx="10" fill="url(#forecast-zone-${p})" stroke="#bfdfff" stroke-opacity="0.12"/>
    <text x="598" y="188" text-anchor="end" fill="#8cc8ff" fill-opacity="0.78" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.6">FORECAST HORIZON</text>

    <!-- Horizontal grid lines + Y-axis labels -->
    <g stroke="#bfdfff" stroke-opacity="0.13" stroke-width="1">
      <line x1="92" y1="204" x2="610" y2="204"/>
      <line x1="92" y1="268" x2="610" y2="268"/>
      <line x1="92" y1="332" x2="610" y2="332"/>
      <line x1="92" y1="396" x2="610" y2="396"/>
      <line x1="92" y1="460" x2="610" y2="460" stroke-opacity="0.28"/>
    </g>
    <g fill="#bfdfff" fill-opacity="0.58" font-family="JetBrains Mono, monospace" font-size="9.5" text-anchor="end">
      <text x="82" y="207">600</text>
      <text x="82" y="271">400</text>
      <text x="82" y="335">200</text>
      <text x="82" y="399">100</text>
      <text x="82" y="463">0 KG</text>
    </g>

    <!-- Vertical TODAY divider -->
    <line x1="296" y1="168" x2="296" y2="460" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="4 5"/>

    <!-- Shortage Gap Area between Projected Demand (top) and Projected Stock (bottom) -->
    <path d="M 296 306 C 378 278, 466 236, 608 198 L 608 424 C 470 388, 378 342, 296 306 Z" fill="url(#gap-fill-${p})"/>

    <!-- Historical Actual Line (solid) -->
    <path d="M 94 344 C 148 332, 212 318, 296 306" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" filter="url(#glow-${p})"/>
    <circle cx="94" cy="344" r="3.5" fill="#ffffff"/>
    <circle cx="195" cy="322" r="3.5" fill="#ffffff"/>
    <circle cx="296" cy="306" r="6" fill="#0f1b2d" stroke="#ffffff" stroke-width="2" filter="url(#glow-${p})"/>

    <!-- Projected Demand Curve (glowing dashed ascending) -->
    <path d="M 296 306 C 378 278, 466 236, 608 198" fill="none" stroke="#8cc8ff" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 6" filter="url(#glow-${p})"/>
    <circle cx="446" cy="249" r="5" fill="#ffffff" filter="url(#glow-${p})"/>
    <circle cx="608" cy="198" r="4.5" fill="#8cc8ff"/>

    <!-- Projected Stock Depletion Curve (dashed descending) -->
    <path d="M 296 306 C 378 342, 470 388, 608 424" fill="none" stroke="#bfdfff" stroke-opacity="0.65" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 6"/>
    <circle cx="446" cy="365" r="4.5" fill="#fcd34d" filter="url(#glow-${p})"/>

    <!-- Shortage Delta Bracket at +7D (x=446) -->
    <line x1="446" y1="256" x2="446" y2="358" stroke="#fcd34d" stroke-opacity="0.85" stroke-width="1.6" stroke-dasharray="3 4"/>
    <g transform="translate(362 290)">
      <rect width="168" height="32" rx="16" fill="#0f1b2d" fill-opacity="0.78" stroke="#fcd34d" stroke-opacity="0.68"/>
      <circle cx="18" cy="16" r="3.5" fill="#fcd34d" class="hiw-ring-pulse"/>
      <text x="92" y="20" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.2">3 SHORTAGES · +7D</text>
    </g>

    <!-- X-Axis Timeline Labels -->
    <g fill="#bfdfff" fill-opacity="0.68" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="middle">
      <text x="108" y="484">W-2</text>
      <text x="198" y="484">W-1</text>
      <text x="296" y="484" fill="#ffffff" font-weight="600">TODAY</text>
      <text x="446" y="484">+7D</text>
      <text x="530" y="484">+14D</text>
      <text x="598" y="484">+21D</text>
    </g>

    <!-- Compact Smart PO Summary Card (bottom-right, zero chart overlap) -->
    <g transform="translate(370 518)">
      <rect width="240" height="58" rx="16" fill="#0f1b2d" fill-opacity="0.66" stroke="#8cc8ff" stroke-opacity="0.42"/>
      <text x="18" y="24" fill="#bfdfff" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="1.4">SUGGESTED REPLENISHMENT</text>
      <text x="18" y="45" fill="#ffffff" font-family="Newsreader, Georgia, serif" font-size="20" font-weight="400">2 Smart POs · $9.5K</text>
    </g>
  </svg>`;
}

function renderStickyShowcase() {
  const layers = STEPS.map(
    (step, i) => `
      <div
        data-hiw-visual="${i}"
        class="absolute inset-0 h-full w-full"
        style="opacity:${i === 0 ? 1 : 0}; pointer-events:none;"
      >
        ${renderVisualSvg(i, 'd')}
      </div>`,
  ).join('');

  return `
    <div class="relative aspect-[668/655] w-full overflow-hidden rounded-[28px] bg-[#0b1526] shadow-[0_40px_90px_-42px_rgba(15,27,45,0.65)] lg:rounded-[32px]">
      <div class="relative h-full w-full">
        ${layers}
      </div>

      <!-- Visible film grain layered over blue SVG mesh -->
      <div class="noise noise-strong pointer-events-none inset-0 z-10 rounded-[inherit]" style="position:absolute" aria-hidden="true"></div>

      <!-- Top-right quiet counter -->
      <div class="pointer-events-none absolute right-5 top-5 z-20 rounded-full border border-white/20 bg-[#0f1b2d]/45 px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-white/90 backdrop-blur-md">
        <span data-hiw-counter>01</span> / 06
      </div>

      <!-- Bottom-left translucent grainy frost pill -->
      <div class="glass-frost-dark pointer-events-none bottom-5 left-5 z-20 inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-white" style="position:absolute">
        <span class="amber-dot relative z-[2]" style="width:7px;height:7px"></span>
        <span data-hiw-pill class="relative z-[2] font-mono-tech text-[11px] uppercase tracking-[0.11em]">${STEPS[0].pill}</span>
      </div>
    </div>`;
}

function renderStepRow(step, index) {
  return `
    <article
      class="hiw-step group relative cursor-pointer py-10 outline-none lg:flex lg:min-h-[60vh] lg:flex-col lg:justify-center lg:py-16 focus-visible:ring-2 focus-visible:ring-[#3e97ff]/50"
      data-hiw-step="${index}"
      tabindex="0"
      role="button"
      aria-label="Capability ${step.id}: ${step.badge}"
      aria-pressed="${index === 0 ? 'true' : 'false'}"
    >
      <div class="flex flex-wrap items-center gap-2">
        <span class="mono-pill mono-pill--outline border-[#182942]/30 text-[#182942]">${step.id}</span>
        <span class="mono-pill mono-pill--outline border-[#182942]/30 text-[#182942]">${step.badge}</span>
      </div>

      <h3 class="font-serif-display mt-6 max-w-[26ch] text-[clamp(1.65rem,2.45vw,2.35rem)] font-light leading-[1.14] tracking-[-0.015em] text-[#0f1b2d]">
        ${step.sentence}
      </h3>

      <p class="mt-4 text-[14.5px] font-normal text-[#182942]/65">
        ${step.note}
      </p>

      <!-- Mobile inline grainy blue SVG card -->
      <div class="relative mt-6 aspect-[668/655] w-full overflow-hidden rounded-[22px] bg-[#0b1526] shadow-[0_20px_50px_-28px_rgba(15,27,45,0.55)] lg:hidden">
        ${renderVisualSvg(index, 'm')}
        <div class="noise noise-strong pointer-events-none inset-0 z-10 rounded-[inherit]" style="position:absolute" aria-hidden="true"></div>
        <div class="glass-frost-dark pointer-events-none bottom-3.5 left-3.5 z-20 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-white" style="position:absolute">
          <span class="amber-dot relative z-[2]" style="width:6px;height:6px"></span>
          <span class="relative z-[2] font-mono-tech text-[10px] uppercase tracking-[0.1em]">${step.pill}</span>
        </div>
      </div>
    </article>`;
}

export function renderHowItWorks() {
  return `
  <section
    id="how-it-works"
    data-chapter="4"
    data-chapter-title="Capabilities"
    class="overflow-x-clip relative z-10 rounded-b-[48px] bg-[#e8f3ff] pb-20 pt-24 text-[#0f1b2d] lg:rounded-b-[80px] lg:pb-32 lg:pt-32"
  >
    <style>
      #how-it-works .hiw-step {
        transition: opacity 500ms cubic-bezier(0.4, 0, 0.2, 1), filter 500ms cubic-bezier(0.4, 0, 0.2, 1);
      }
      @media (min-width: 1024px) {
        #how-it-works .hiw-step {
          opacity: 0.28;
          filter: blur(5px);
        }
        #how-it-works .hiw-step:hover {
          opacity: 0.62;
          filter: blur(1.5px);
        }
        #how-it-works .hiw-step.is-active {
          opacity: 1;
          filter: blur(0px);
        }
      }
      #how-it-works .hiw-ring-pulse {
        animation: hiw-ring-glow 3.2s ease-in-out infinite;
      }
      @keyframes hiw-ring-glow {
        0%, 100% { opacity: 0.85; }
        50% { opacity: 1; }
      }
      @media (prefers-reduced-motion: reduce) {
        #how-it-works .hiw-ring-pulse {
          animation: none;
        }
        #how-it-works .hiw-step {
          filter: none !important;
          opacity: 1 !important;
        }
      }
    </style>

    <div class="site-grid">
      <!-- Concise 3-zone header -->
      <header class="hiw-header col-span-4 grid grid-cols-1 items-center gap-6 md:col-span-12 md:grid-cols-12">
        <div class="flex justify-center md:col-span-3 md:justify-start">
          <span class="mono-pill mono-pill--outline border-[#182942]/30 text-[#182942]">
            <span class="amber-dot" style="width:6px;height:6px"></span>
            HOW IT WORKS
          </span>
        </div>

        <div class="text-center md:col-span-6">
          <h2 class="h2-editorial font-light text-[#0f1b2d]">
            One system, from intake to forecast.
          </h2>
        </div>

        <div class="hidden md:col-span-3 md:flex md:justify-end">
          <span class="font-mono-tech text-[11px] uppercase tracking-[0.11em] text-[#182942]/55">
            HALAL PLANT FLOOR
          </span>
        </div>
      </header>

      <!-- Sticky 2-column split -->
      <div class="col-span-4 mt-14 grid grid-cols-1 gap-10 md:col-span-12 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-14">
        <!-- Left sticky grainy blue visual showcase -->
        <div class="hidden lg:col-span-6 lg:block lg:sticky lg:top-28 xl:col-span-6">
          ${renderStickyShowcase()}
        </div>

        <!-- Right scroll-to-reveal blur steps + thin hairline rail -->
        <div class="relative lg:col-span-6 xl:col-span-6">
          <div
            class="pointer-events-none absolute bottom-10 left-0 top-10 hidden border-l border-[#182942]/20 lg:block lg:bottom-[calc(42vh+2.5rem)]"
            data-hiw-rail
            aria-hidden="true"
          >
            <span
              data-hiw-thumb
              class="absolute -left-[4.5px] top-0 block h-10 w-2 rounded-full bg-[#3e97ff] shadow-[0_0_16px_rgba(62,151,255,0.55)]"
            ></span>
          </div>

          <div class="flex flex-col divide-y divide-[#182942]/10 lg:divide-y-0 lg:pl-10 lg:pb-[42vh]" data-hiw-steps>
            ${STEPS.map(renderStepRow).join('')}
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
  const visuals = Array.from(section.querySelectorAll('[data-hiw-visual]'));
  const pillEl = section.querySelector('[data-hiw-pill]');
  const counterEl = section.querySelector('[data-hiw-counter]');
  const railEl = section.querySelector('[data-hiw-rail]');
  const thumbEl = section.querySelector('[data-hiw-thumb]');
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

    visuals.forEach((layer, i) => {
      if (i === index) {
        if (gsap) {
          gsap.fromTo(
            layer,
            { opacity: prev === -1 ? 1 : 0, scale: reduced ? 1 : 1.03 },
            { opacity: 1, scale: 1, duration: reduced ? 0 : 0.6, ease: 'power2.out', overwrite: true },
          );
        } else {
          layer.style.opacity = '1';
        }
      } else if (gsap) {
        gsap.to(layer, { opacity: 0, duration: reduced ? 0 : 0.55, ease: 'power2.out', overwrite: true });
      } else {
        layer.style.opacity = '0';
      }
    });

    const step = STEPS[index];
    if (pillEl) {
      if (gsap && !reduced && prev !== -1) {
        gsap.to(pillEl, {
          opacity: 0,
          y: -4,
          duration: 0.16,
          onComplete: () => {
            pillEl.textContent = step.pill;
            gsap.fromTo(pillEl, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' });
          },
        });
      } else {
        pillEl.textContent = step.pill;
      }
    }
    if (counterEl) counterEl.textContent = step.id;
  }

  setActive(0);

  if (gsap && ScrollTrigger) {
    // Sync each step as it passes viewport center (keep final step active cleanly through center)
    steps.forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 58%',
        end: i === steps.length - 1 ? 'bottom 15%' : 'bottom 58%',
        onToggle: (self) => {
          if (self.isActive) setActive(i);
        },
      });
    });

    // Smooth scroll-synced pill thumb along vertical hairline rail
    if (railEl && thumbEl && steps.length) {
      gsap.to(thumbEl, {
        y: () => Math.max(0, railEl.clientHeight - thumbEl.offsetHeight),
        ease: 'none',
        scrollTrigger: {
          trigger: steps[0],
          start: 'top 56%',
          endTrigger: steps[steps.length - 1],
          end: 'center 56%',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    }

    // Gentle entrance reveal for header
    if (!reduced) {
      gsap.from(section.querySelectorAll('.hiw-header > *'), {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 82%', once: true },
      });
    }
  }

  // Click / keyboard to preview & scroll smoothly to any step on desktop
  function jumpToStep(i) {
    setActive(i);
    const target = steps[i];
    if (!target || !window.matchMedia('(min-width: 1024px)').matches) return;
    const offsetY = Math.round(window.innerHeight * 0.22);
    if (gsap && gsap.plugins && gsap.plugins.scrollTo) {
      gsap.to(window, {
        duration: 0.85,
        ease: 'power2.inOut',
        scrollTo: { y: target, offsetY },
        autoKill: true,
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  steps.forEach((el, i) => {
    el.addEventListener('click', () => jumpToStep(i));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        jumpToStep(i);
      }
    });
  });
}
