# Contributing to PetPulse

Thank you for your interest in improving **PetPulse**! Contributions of bug reports, documentation fixes, tests, and feature enhancements are welcome.

## Development Setup

1. Fork the repository and clone your fork:
   ```bash
   git clone https://github.com/vipin-dev3/PetPulse.git
   cd PetPulse
   ```
2. Install exact pinned dependencies:
   ```bash
   npm ci
   ```
3. Copy `.env.example` to `.env` if customizing build defaults (optional):
   ```bash
   cp .env.example .env
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```

## Quality Checks Before Opening a Pull Request

Run the full verification pipeline locally before committing:

```bash
npm run lint
npm run test:coverage
npm run build
```

Or run everything in one command:

```bash
npm run check
```

## Code & Commit Guidelines

- **Style:** Follow ESLint rules (`eslint.config.js`) and `.editorconfig` (2-space indentation, LF line endings, UTF-8). Zero lint warnings are enforced in CI.
- **UI Palette:** Use the warm `sand`, `forest`, `terracotta`, and `honey` design tokens defined in `tailwind.config.js` rather than cold generic `slate`/`emerald` classes.
- **Tests:** Add or update Vitest + Testing Library tests in `src/test/` for any new logic, state transitions, or UI flows.
- **Commits:** Follow [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat:` new user-facing capability
  - `fix:` bug fix or styling correction
  - `docs:` documentation or screenshot updates
  - `test:` adding or updating tests
  - `ci:` GitHub Actions or workflow changes
  - `chore:` maintenance, dependency pins, or tooling

## Pull Request Process

1. Create a focused branch (`git checkout -b feat/your-topic`).
2. Keep changes scoped and include a short explanation of **why** the change is needed.
3. Fill out `.github/PULL_REQUEST_TEMPLATE.md` when submitting your PR.
4. Ensure all CI checks (`lint`, `test:coverage`, `build`, `npm audit`) pass on Linux, macOS, and Windows.
