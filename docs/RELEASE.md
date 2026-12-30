# Local release rehearsal

## Decision

**HOLD — no production distribution.**

Missing evidence: language, specialist and licensing reviews; real pilot consent; manual WCAG/VoiceOver/TalkBack evidence; Android SDK evidence; native fresh-install offline validation.

## Reproducible web artifact

```text
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm scan:privacy
pnpm test:e2e
```

The static artifact is `apps/web/out`. The W016 privacy scan currently reports zero forbidden draft/tracking markers.

## Proposed hosting

- Static host or object storage with HTTPS.
- Cache immutable hashed assets for one year.
- Cache HTML for a short period and revalidate.
- Serve `manifest.webmanifest`, `sw.js` and `icon.svg` with HTTPS.
- Do not enable accounts, analytics or remote font dependencies in core paths.

## Rollback

- Preserve the prior known static artifact.
- Replace only after a separate approved deployment action.
- Roll back by restoring the prior artifact and known service-worker cache version.
- Run the smoke suite against both routes and offline reload.

## Native rehearsal

- iOS: Expo Debug build and iPhone 17 launch succeeded at W002/W003/W004.
- Android: unavailable (`adb` and `emulator` not on PATH).
- Native fresh-install offline and store/signing evidence remain pending.
