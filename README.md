# PetPulse — Companion Health & Care Management Platform

[![CI](https://github.com/vipin-dev3/PetPulse/actions/workflows/ci.yml/badge.svg)](https://github.com/vipin-dev3/PetPulse/actions/workflows/ci.yml)
[![Deploy](https://github.com/vipin-dev3/PetPulse/actions/workflows/deploy.yml/badge.svg)](https://github.com/vipin-dev3/PetPulse/actions/workflows/deploy.yml)
[![Release](https://img.shields.io/github/v/release/vipin-dev3/PetPulse)](https://github.com/vipin-dev3/PetPulse/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-1E5E3E.svg)](LICENSE)

A local-first companion animal health passport, daily care tracker, scientific nutrition & symptom triage assistant, and 24/7 emergency locator built with React and Vite.

---

## 1. What Does It Do?

Pet guardians routinely juggle paper vaccination booklets, scattered vet invoices, manual feeding/medication schedules, and last-minute guesswork around toxic human foods or urgent symptoms. **PetPulse** consolidates those workflows into a single responsive web application backed by browser `LocalStorage` — no backend, account wall, or external database required.

### Visual Showcase

| Dashboard & Companion Profile | Daily Care & Routine Hub |
| :---: | :---: |
| ![PetPulse Dashboard](docs/screenshots/dashboard.png) | ![Daily Care & Routine](docs/screenshots/daily-routine.png) |

| Nutrition, Calorie & Symptom Triage | Digital Wallet Health ID Pass |
| :---: | :---: |
| ![Nutrition & Triage](docs/screenshots/nutrition-triage.png) | ![Digital Health ID Pass](docs/screenshots/digital-id-pass.png) |

| Weight Progression & Expenditure Analytics |
| :---: |
| ![Weight & Expense Analytics](docs/screenshots/analytics.png) |

> All screenshots above are generated directly from the running Vite production build via `npm run screenshots` ([`docs/generate-screenshots.mjs`](docs/generate-screenshots.mjs)).

---

## 2. How Does It Work?

PetPulse runs entirely in the browser. Initial seed data in `src/data/mockPetData.js` hydrates `PetProvider` (`src/context/PetContext.jsx`) on first launch; every mutation (adding a pet, logging a walk, toggling a vaccine, booking a visit, or recording an expense) immediately updates React state and syncs to `LocalStorage` under `petpulse_*` keys.

```mermaid
flowchart TD
    Data["src/data/mockPetData.js\n(Seed Pets, Vaccines, Routines, Foods, Triage)"] -->|Initial hydration| Ctx["PetProvider (src/context/PetContext.jsx)"]
    LS[("Browser LocalStorage\npetpulse_* keys")] <-->|Read / Sync on change| Ctx

    Ctx --> Nav["Navbar + Sidebar + ⌘K Command Palette"]
    Ctx --> Dash["Dashboard\n(PetHeroCard, QuickStatsRow, DailyCarePreview)"]
    Ctx --> Routine["Daily Care & Routine Hub\n(Feeding, Med Streaks, Walks, Grooming)"]
    Ctx --> Passport["Digital Pet Passport\n(Vaccines, Medical Log, Printable PDF)"]
    Ctx --> Nutrition["Nutrition & Triage\n(RER/MER Calculator, Toxic Foods, Triage)"]
    Ctx --> Booking["Appointment Booking Wizard & Ledger"]
    Ctx --> QR["Smart Collar Tag & Rescuer Mobile View"]
    Ctx --> Charts["Analytics (Recharts Weight & Expenses)"]
    Ctx --> SOS["24/7 Emergency ER Locator & First Aid"]
```

---

## 3. How Do I Run It?

### Quick Start (Under 60 Seconds)

**Prerequisites:** Node.js `>=20.0.0` and `npm`.

```bash
# 1. Clone the repository
git clone https://github.com/vipin-dev3/PetPulse.git
cd PetPulse

# 2. Install pinned dependencies
npm ci

# 3. Start the local dev server (http://localhost:3000)
npm run dev
```

To build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

### NPM Scripts Reference

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite development server on port `3000` |
| `npm run build` | Build production static bundle into `dist/` |
| `npm run preview` | Serve the `dist/` production build locally |
| `npm run lint` | Run ESLint across all `.js`, `.jsx`, and `.mjs` files (`--max-warnings 0`) |
| `npm run test` | Run Vitest unit and integration tests once |
| `npm run test:coverage` | Run Vitest suite and output V8 coverage report (`coverage/`) |
| `npm run check` | Run `lint`, `test:coverage`, and `build` sequentially |
| `npm run screenshots` | Capture updated UI PNGs into `docs/screenshots/` from `dist/` |

### Environment Variables Reference

PetPulse requires **zero secrets or API keys**. Optional build overrides are documented in [`.env.example`](.env.example):

| Variable | Default | Description |
| :--- | :--- | :--- |
| `VITE_APP_BASE` | `./` | Public base path for static assets (relative `./` supports GitHub Pages subpaths) |
| `VITE_APP_TITLE` | `PetPulse — Companion Health & Care Management` | Document title override |

### Keyboard Shortcuts & Sample Usage

| Shortcut / Action | Behavior |
| :--- | :--- |
| `Ctrl+K` / `⌘K` | Open global spotlight Command Palette to switch pets, search foods/vaccines, or jump tabs |
| `↑` / `↓` + `Enter` | Navigate and select items inside the Command Palette |
| `Esc` | Close active modal or Command Palette |
| Reset button (top-right navbar) | Restore `LocalStorage` to the realistic sample dataset |

---

## 4. What Did You Build It With?

All dependencies in [`package.json`](package.json) are pinned to exact versions and audited in CI:

### Production Dependencies

| Package | Version | Justification |
| :--- | :--- | :--- |
| `react` | `18.3.1` | Component model and concurrent UI rendering |
| `react-dom` | `18.3.1` | DOM bindings and portal/print rendering support |
| `framer-motion` | `11.18.2` | Accessible tab transitions, modal springs, and toast presence animations |
| `recharts` | `2.15.4` | Responsive SVG weight progression curves and stacked monthly expense charts |
| `lucide-react` | `0.468.0` | Tree-shakeable clinical, nutrition, and UI iconography |

### Development & Quality Dependencies

| Package | Version | Justification |
| :--- | :--- | :--- |
| `vite` | `6.4.6` | Fast ESM dev server, environment loading, and Rollup chunked production bundling |
| `@vitejs/plugin-react` | `4.7.0` | React Fast Refresh and JSX compilation |
| `tailwindcss` | `3.4.19` | Utility styling built around custom warm `sand`, `forest`, `terracotta`, and `honey` tokens |
| `postcss` | `8.5.28` | CSS transformation pipeline for Tailwind |
| `autoprefixer` | `10.6.1` | Vendor prefixing for cross-browser CSS compatibility |
| `eslint` (+ React plugins) | `9.39.5` | Static linting with zero-warning enforcement in CI |
| `vitest` + `@vitest/coverage-v8` | `5.1.2` | Fast Vite-native unit/integration test runner and V8 code coverage |
| `@testing-library/react` (+ `jest-dom`, `user-event`, `jsdom`) | `16.1.0` | DOM-level behavioral integration tests simulating real user interactions |
| `playwright-core` | `1.51.1` | Headless Chromium automation for regenerating real UI screenshots in `docs/` |

---

## Core Features

- **Care Dashboard & Companion Management:** Switch between multiple companions (*Max*, *Luna*, *Milo*, *Kiwi*), register new pets, edit vitals/allergies/insurance inline, and open a printable CR80 **Digital Health ID Pass**.
- **Daily Care & Routine Hub:** Live completion dial, morning/evening meal checkboxes, medication adherence streaks, walk & potty logger with thermal asphalt safety reminders, water bowl checks, and grooming/hygiene interval resets.
- **Nutrition, Calorie & Symptom Triage Hub:**
  - AAHA/WSAVA **RER/MER Calorie Calculator** ($\text{RER} = 70 \times \text{weight}_{\text{kg}}^{0.75}$) with morning/evening meal splits and Body Condition Score (BCS) gauge.
  - Searchable **15-item Toxic vs. Safe Foods Index** detailing toxic mechanisms, symptoms, and emergency steps.
  - Guided **Symptom Triage Engine** classifying digestive, respiratory, mobility, and ocular/ear symptoms into *Emergency ER*, *Vet Visit Soon*, or *Monitor at Home*.
- **Digital Pet Passport & Medical Records:** Filterable immunization ledger with batch numbers, searchable clinical records, and an A4/Letter printable veterinary handover document.
- **Appointment Booking Wizard:** 4-step service, specialist, date/slot, and confirmation flow with cancellation tracking.
- **Smart Collar Tag QR Simulator:** Side-by-side physical tag preview and mobile rescuer viewport with simulated GPS location ping.
- **Health & Expense Analytics:** Breed benchmark weight line chart and stacked monthly expenditure breakdown (`INR`).
- **24/7 Emergency SOS Locator:** Trauma center directory with triage wait times, poison control hotline, and first-aid protocols (toxicity, CPR, heatstroke).

---

## Repository Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/        # Bug report & feature request templates
│   ├── workflows/
│   │   ├── ci.yml             # Cross-OS (Ubuntu/macOS/Windows) & Node (20/22) CI + audit
│   │   ├── deploy.yml         # Automated GitHub Pages static deployment
│   │   └── release.yml        # Tag-triggered build packaging & GitHub Release publishing
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml         # Weekly npm & GitHub Actions dependency updates
├── docs/
│   ├── generate-screenshots.mjs # Reproducible Playwright screenshot generator
│   └── screenshots/           # Captured UI PNGs embedded in this README
├── src/
│   ├── components/
│   │   ├── analytics/         # Weight progression & expense charts + modals
│   │   ├── booking/           # Multi-step appointment wizard & bookings list
│   │   ├── common/            # Badge, Modal, Toast, CommandPaletteModal
│   │   ├── dashboard/         # Hero card, stats row, routine preview, ID card, pet modals
│   │   ├── layout/            # Navbar, Sidebar tabs, Footer
│   │   ├── lostfound/         # Smart collar QR simulator
│   │   ├── nutrition/         # RER/MER calculator, toxic food index, symptom triage
│   │   ├── passport/          # Vaccination timeline, medical log, printable passport
│   │   ├── routine/           # Daily routine, meds, walks & grooming tracker
│   │   └── sos/               # 24/7 ER locator & first-aid guide modal
│   ├── context/PetContext.jsx # Global state & LocalStorage persistence
│   ├── data/mockPetData.js    # Decoupled realistic seed datasets
│   ├── test/                  # Vitest setup, unit tests, and integration tests
│   ├── utils/                 # INR formatter & AAHA/WSAVA nutrition calculator
│   ├── App.jsx                # Root layout & tab router
│   ├── index.css              # Tailwind directives & print stylesheet
│   └── main.jsx               # Entry point
├── .editorconfig              # Consistent UTF-8, LF, and 2-space formatting
├── .env.example               # Documented optional Vite build variables
├── .pre-commit-config.yaml    # Local hygiene & ESLint pre-commit hooks
├── CHANGELOG.md               # Keep a Changelog release history
├── CONTRIBUTING.md            # Development setup & PR guidelines
├── LICENSE                    # MIT License
├── SECURITY.md                # Vulnerability disclosure policy
├── eslint.config.js           # ESLint 9 flat configuration
├── package.json               # Pinned dependencies & npm scripts
├── tailwind.config.js         # Custom warm design tokens & shadows
└── vite.config.js             # Vite build chunks & Vitest V8 coverage config
```

---

## Reproducible Demo Assets

To regenerate every screenshot in `docs/screenshots/` after UI changes:

```bash
npm run build
# Install Chromium once if not already cached by Playwright:
npx playwright-core install chromium
npm run screenshots
```

---

## Roadmap

- [ ] JSON/CSV backup export and import for multi-device companion record portability
- [ ] Configurable currency localization (`INR`, `USD`, `EUR`, `GBP`) alongside unit toggles (`kg` / `lbs`)
- [ ] Optional browser Notification API reminders for upcoming medication doses and vaccine boosters
- [ ] PWA offline manifest and service worker caching for field emergency access

---

## Contributing & Security

- Read [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, code standards, and commit conventions.
- See [SECURITY.md](SECURITY.md) for reporting vulnerabilities privately.
- Track release changes in [CHANGELOG.md](CHANGELOG.md).

## License

Licensed under the [MIT License](LICENSE) © 2026 Vipin B B.
