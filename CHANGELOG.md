# Changelog

All notable changes to **PetPulse** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-14

### Added
- **Warm Editorial UI System**: Custom `sand`, `forest`, `terracotta`, and `honey` design tokens with unified warm paper surfaces across all views, modals, and printable documents.
- **Care Dashboard & Companion Management**: Companion hero card (`PetHeroCard`), quick stats row (`QuickStatsRow`), daily care completion preview (`DailyCarePreview`), companion switcher dropdown, registration modal (`AddPetModal`), and inline profile editor (`EditPetModal`).
- **Daily Care & Routine Hub**: Real-time completion dial, morning/evening feeding checklist, medication adherence streaks, outdoor walk & potty logger with thermal paw-safety reminders, water bowl refill toggle, and recurring grooming/hygiene cycles.
- **Nutrition, Calories & Symptom Triage Hub**: AAHA/WSAVA metabolic energy calculator (`RER = 70 × weight^0.75` and `MER`), searchable database of 15 toxic vs. safe foods, and a 3-tier guided veterinary symptom triage engine.
- **Companion Digital Health ID Pass & Printable Passport**: Wallet-sized CR80 ID card modal with RFID barcode simulation and full A4/Letter printable veterinary handover passport.
- **Global Spotlight Command Palette (`⌘K` / `Ctrl+K`)**: Keyboard-accessible search across companions, navigation tabs, vaccines, medical records, and food safety profiles.
- **Appointment Booking Wizard, Smart Collar QR Simulator, Weight & Expense Charts, and 24/7 Emergency ER Locator** with `LocalStorage` persistence.
- **Open-Source Tooling & Automation**: ESLint flat config, Vitest + React Testing Library test suite with V8 coverage, cross-platform GitHub Actions CI matrix (Ubuntu, macOS, Windows × Node 20, 22), Dependabot, tag-triggered GitHub Release workflow, `.env.example`, `.editorconfig`, `.pre-commit-config.yaml`, `MIT` license, `CONTRIBUTING.md`, `SECURITY.md`, and reproducible screenshot script (`docs/generate-screenshots.mjs`).

### Removed
- Unreferenced legacy Flutter scaffolding (`lib/`, `android/`, `ios/`, `linux/`, `macos/`, `windows/`, `web/`, `pubspec.*`) and unused dependencies (`clsx`, `tailwind-merge`).

[Unreleased]: https://github.com/vipin-dev3/PetPulse/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/vipin-dev3/PetPulse/releases/tag/v0.1.0
