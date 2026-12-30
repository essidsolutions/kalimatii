# Native iOS and Android implementation

This is required work within the existing roadmap. On resume, map existing features to these steps, implement missing pieces in order and preserve working web routes. Keep a compact platform checklist in the handoff.

## W002 — Foundation
1. Inspect the existing pnpm setup. Use a single workspace and lockfile. Keep the existing Next.js project where it is. Add apps/mobile (Expo, React Native, TypeScript, Expo Router) and packages/shared (portable TypeScript). Check peer dependency compatibility before installing.
2. Share concept IDs, schema validation, activity logic, locale metadata, approved assets and design tokens. Keep DOM, Node, next-intl, service worker and native API imports out of shared runtime logic. Build screens with native controls and safe areas.
3. Add documented root scripts for mobile development, typecheck, component tests, local Android and iOS builds. Test the home screen and navigation. Verify web export still works. Use local simulators or emulators where available. Never initiate cloud builds, signing, paid accounts or store submission.

## W003–W005 — Language and navigation
Use ar, pt-PT, en, fr, es, de from one registry. Provide native labels including Deutsch. Test switching, restart persistence, RTL transitions and large German text. Use native screen reader labels, scalable fonts and platform back behavior. Package only cleared resources in release builds. Keep draft demos restricted to development.

## W006–W013 — Feature parity
Implement each child and adult journey on native alongside web. Test each screen with React Native Testing Library. Check touch, back navigation, rotation, text scaling and interruptions during audio. Make help and refusal immediately accessible. Verify AAC remains usable without sound or network. Never retain communication selections. Use native print or share for approved printable resources, initiated by an adult.

## W014–W015 — Privacy and offline
Use an opt-in local storage adapter such as SQLite on native and IndexedDB on web. Verify migrations, deletion, disabled storage and isolated preferences. Bundle the approved core board, pictures, labels and available local audio. Test a fresh installed build in airplane mode without Metro, including a full restart. Do not rely on browser cache for native access.

## W016–W018 — Evidence and release hold
For each platform record build type, device or simulator, locale, checks run, result and remaining steps. Test VoiceOver and TalkBack, reduced motion, large text, denied permissions and network isolation. Verify release bundles exclude drafts, secrets, analytics and unnecessary permissions. Run local debug builds and offline-capable builds where tooling allows. A JS bundle, Expo Go preview or responsive browser check alone does not establish an installable app. Record missing SDKs, devices or signing prerequisites as unverified. Keep distribution on hold pending human review and separate authorization.

## Host and container boundary
Follow [Docker instructions](DOCKER.md). Run Expo, Metro, Xcode, Android Studio and native builds on the host. Expose mobile:start, mobile:ios and mobile:android at the workspace root. Test that a shared package edit reaches both Metro and the Compose web service without sharing installed dependencies.
