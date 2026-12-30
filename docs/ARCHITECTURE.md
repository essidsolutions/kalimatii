# Architecture

## Initial boundary

The application should start as static, semantic web content with local state. No backend is required for MVP communication. Core data is a draft bilingual JSON/TypeScript-compatible record, distributed with the static build.

## Offline data flow

```text
Static content + bundled assets
        |
        v
Browser cache / local app storage
        |
        v
Communication UI
        |
        v
Selection, print or local saved preference
```

- The network is not consulted for core pages or communication choices.
- Personalization remains local; no remote account or telemetry endpoint is needed.
- Service-worker or cached-build details are implemented in W015, not invented here.
- External links, fonts or services must not block core use.

## Data boundaries

- Source records contain stable IDs, language text, draft status and license review metadata.
- The browser may remember simple interface preferences locally.
- Private family data must not enter source files, exports or public logs.
- Future cloud or therapist features are outside core architecture and require privacy review.

