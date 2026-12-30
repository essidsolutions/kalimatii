# Accessibility and privacy audit

## Automated evidence

- Playwright covers 320px and 768px layouts, keyboard focus, 200% text scaling, reduced motion and RTL/LTR routes.
- Offline reload and PWA manifest/service-worker behavior are tested locally.
- Zod and Vitest cover locale, content, stale review and privacy-safe history contracts.
- Static export privacy scans reject known draft markers and analytics/tracking markers.

## Manual evidence pending

- VoiceOver testing on iOS.
- TalkBack testing on Android.
- Independent screen-reader review for all six locales.
- Touch target, 200% zoom and 400% reflow review on real devices.
- Independent Arabic, Portuguese, English, French, Spanish and German language review.
- Human specialist and licensing review.

## Privacy findings

- Core web use has no account or backend.
- Communication selections are not persisted.
- IndexedDB history is opt-in and defaults off.
- Native SQLite history stores only local counts and routine IDs.
- Draft and private route content is excluded from the static export.

## Release blockers

Automated checks do not establish WCAG 2.2 conformance or clinical/specialist suitability. Release remains blocked until independent evidence is recorded.
