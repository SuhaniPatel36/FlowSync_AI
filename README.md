# FlowSync AI - Intelligent Data Automation Platform

FlowSync AI is a premium, competition-ready, responsive React-driven SaaS landing page built from the ground up for a fictional, advanced AI-powered data automation platform. It is designed with clean visual structures, an elegant obsidian theme, accessible design, and meticulous state management.

---

## 🚀 Live Demo & Assets
- **Live Demo Link:** *[https://flowsync-ai-demo.vercel.app](https://flowsync-ai-demo.vercel.app)*
- **Demo Video Presentation:** *[https://flowsync-ai-demo.vercel.app/video](https://flowsync-ai-demo.vercel.app/video)*

---

## 🛠️ Technology Stack
- **Framework:** React 19, Vite (Vite-powered environment)
- **Styling:** Tailwind CSS v4, custom utility CSS animations
- **Icons:** Lucide React (feather-light customizable vector icons)
- **Language:** TypeScript & modern ES6 modules
- **Accessibility:** Semantic HTML5 headers, role/aria specifications, and strict keyboard focus indicators
- **SEO Optimization:** Open Graph metadata, JSON-LD application schema, and structured preconnect indicators

---

## 📁 Project Folder Structure

The project has been organized following clean architectural boundaries:

```text
src/
├── assets/                  # Local brand and image assets
├── data/                    # Unified static datasets
│   ├── features.ts          # Consolidated capability data
│   ├── pricing.ts           # Multi-dimensional plan models
│   ├── testimonials.ts      # Social proof metrics
│   └── faq.ts               # Semantic question banks
├── hooks/                   # Custom reactivity triggers
│   ├── useMediaQuery.js     # Responsive listener hook
│   └── useResponsiveLayout.js # MD viewport match indicators
├── utils/                   # Pure business logic functions
│   ├── calculatePrice.ts    # Mathematical pricing formula
│   └── formatCurrency.ts    # Localized formatter using Intl
├── components/              # Reusable UI Blocks
│   ├── common/              # Global atoms
│   │   ├── Container.tsx    # Responsive grid constraint
│   │   └── SectionHeading.tsx # Semantic typography badge
│   ├── layout/              # Navbars & footnotes
│   │   ├── Header.tsx       # Sticky navbar and accessible mobile menu
│   │   └── Footer.tsx       # Footers and legal compliance links
│   ├── hero/                # Landing entrance
│   │   ├── Hero.tsx         # Hero copy & triggers
│   │   └── AutomationVisual.tsx # Live pipeline telemetry dashboard
│   ├── features/            # Feature grid controls
│   │   ├── FeatureShowcase.tsx # Showcase orchestrator (Bento/Accordion)
│   │   ├── BentoGrid.tsx    # Desktop Asymmetrical Bento layout
│   │   └── FeatureAccordion.tsx # Scratch-built mobile accordion panel
│   ├── analytics/           # Analytics visualization
│   │   └── AnalyticsSection.tsx # Ingestion charts & AI Advisor
│   ├── pricing/             # Subscription matrices
│   │   └── PricingSection.tsx # Currency toggler with memoized cards
│   ├── testimonials/        # Brand trust grids
│   │   └── TestimonialsSection.tsx # Review cards
│   ├── faq/                 # Independent FAQ blocks
│   │   └── FaqSection.tsx   # Self-contained accordion
│   └── cta/                 # Conversions
│       └── FinalCta.tsx     # Convergent sales blocks
├── App.tsx                  # Root entry point
└── main.tsx                 # Mounting script
```

---

## 🧮 Multi-Dimensional Pricing Calculation

The pricing in FlowSync AI is calculated dynamically from a configuration matrix. **No values are hardcoded in the JSX markup.**

### The Formula:
$$Price = Base\ Rate \times Currency\ Rate \times Regional\ Tariff \times Billing\ Cycle\ Months \times Cycle\ Discount$$

### Matrix Configuration (Excerpt from `src/data/pricing.ts`):
- **Base Rates (USD):** Starter ($19), Professional ($49), Enterprise ($99)
- **Currency Conversions:**
  - `USD`: Rate: 1.0, Tariff: 1.0
  - `INR`: Rate: 83.0, Tariff: 0.72 (Purchasing Power Parity Regional Tariff)
  - `EUR`: Rate: 0.92, Tariff: 1.05
- **Billing Durations:**
  - `Monthly`: Months: 1, Discount: 1.0 (0% off)
  - `Annual`: Months: 12, Discount: 0.8 (Save 20%)

The calculation handles formatting with `Intl.NumberFormat` locally inside the memoized cards. If Annual is selected, it presents the discounted monthly equivalent along with the annual total in fine print.

---

## 🔒 Bento-to-Accordion Context Lock

To maintain a consistent experience when resizing between desktop (Bento Grid) and mobile (Accordion), the active state is managed inside a unified state source:

```typescript
const [activeIndex, setActiveIndex] = useState(0);
```

- When the browser size crosses the **768px** threshold, `useResponsiveLayout` matches a media query event listener in real-time.
- The browser doesn't execute dirty loop polls. It uses a high-performance `window.matchMedia` change handler.
- The open accordion panel on mobile corresponds **exactly** to the highlighted hovered/clicked card on desktop, ensuring zero cognitive friction for users on convertible tablets and screens.

---

## ⚡ Performance Optimizations

1. **Local Pricing States:** All currency selectors and cycle switchers are stored locally in the `PricingSection`. Changing a plan, currency, or billing type will **never** trigger a re-render of the surrounding `Hero`, `Features`, or `Testimonials` layouts.
2. **Component Memoization:** Children cards (like `PricingCard`) are wrapped in `React.memo` with carefully isolated dependency vectors.
3. **No heavy render libraries:** High-fidelity diagrams and system activity lines are constructed purely out of native inline SVGs, preserving SEO accessibility. No heavy chart or 3D canvas runtimes were added.
4. **Animation constraints:** Transitions only animate transform offsets and opacity. Layout-heavy values like width, height, or margin are avoided to safeguard against frame drops.
5. **Reduced Motion support:** Standard CSS queries listen for `@media (prefers-reduced-motion: reduce)` to gracefully bypass transition steps for users with motor sensitivities.

---

## ♿ Accessibility & SEO

- **Keyboard Navigation:** Every interactive element has been assigned a semantic tag (`<button>`, `<a>`) with native focus indicators. Accordions support strict sequential keyboard tabs.
- **ARIA Specifications:** Panels are labeled with `aria-controls` referencing their specific targets, and buttons utilize `aria-expanded` values.
- **SEO Meta Targets:** Full Open Graph (OG), Twitter Card templates, canonical anchors, crawler instructions, and organization JSON-LD schemas are baked right into the header of `index.html` for instant indexing.

---

## ⚙️ Development Commands

Ensure you have [Node.js](https://nodejs.org) installed on your system.

```bash
# 1. Install all dependency vectors
npm install

# 2. Spin up local high-performance server (Vite)
npm run dev

# 3. Compile assets into production bundle (dist/)
npm run build

# 4. Preview locally compiled production bundle
npm run preview
```

---

## 🌐 Deployment Instructions

### Vercel / Netlify Setup
1. Fork or push the folder contents to a secure GitHub repository.
2. Log into [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
3. Connect your repository.
4. Set the Build Command to `npm run build` and output directory to `dist` (Vite's default).
5. Deploy.
