# Kalimatii · كلماتي

كلمة صغيرة، عالم كبير

Free Arabic (ar), European Portuguese (pt-PT), English (en), French (fr), Spanish (es) and German (de) communication resources for children and families. This repository starts with a Copilot implementation kit. The application is still to be built.

## Delivery targets

- Web and PWA with Next.js App Router.
- Native iOS and Android apps with React Native and Expo. Follow the [mobile implementation and test plan](docs/MOBILE.md) alongside W002–W018.
- Six locales across all three targets, including Deutsch. On an existing checkout, audit earlier work for missing mobile or translation coverage before continuing.

## Docker workflow

The [Docker implementation plan](docs/DOCKER.md) covers web development, isolated tests and local Caddy release rehearsal. Native mobile development stays on the host. On resume, close outstanding Docker gaps before continuing the active task. Treat commands as planned until verified.

## Start in VS Code

Open the repository in Copilot Agent mode. Preserve existing local edits. Paste once per session.

```text
Follow AGENTS.md continuous development and docs/DOCKER.md. Resume from the working tree and handoff, implement through W020 and verify each checkpoint. Continue past pending external reviews. Keep work local.
```

See [usage controls](docs/USAGE.md). Checkpoints are for continuity and cost tracking. Only explicit budget limits stop spending. A host interruption may require resuming the session with the same prompt.

## Task index

| Prompt | Deliverable | Budget size |
|---|---|---|
| [W000](docs/tasks/W000.md) | Project brief and validation | S |
| [W001](docs/tasks/W001.md) | Visual identity | S |
| [W002](docs/tasks/W002.md) | Application and Docker foundation | L |
| [W003](docs/tasks/W003.md) | all six languages | M |
| [W004](docs/tasks/W004.md) | Home and navigation | M |
| [W005](docs/tasks/W005.md) | Content library | L |
| [W006](docs/tasks/W006.md) | Vocabulary | M |
| [W007](docs/tasks/W007.md) | Comprehension | M |
| [W008](docs/tasks/W008.md) | Sentence builder | M |
| [W009](docs/tasks/W009.md) | Communication board | L |
| [W010](docs/tasks/W010.md) | Stories and emotions | M |
| [W011](docs/tasks/W011.md) | Visual schedules | M |
| [W012](docs/tasks/W012.md) | Printable resources | S |
| [W013](docs/tasks/W013.md) | Parent resources | M |
| [W014](docs/tasks/W014.md) | Local activity history | L |
| [W015](docs/tasks/W015.md) | Offline access | L |
| [W016](docs/tasks/W016.md) | Accessibility and privacy audit | L |
| [W017](docs/tasks/W017.md) | Specialist and family pilot | M |
| [W018](docs/tasks/W018.md) | Release preparation | L |
| [W019](docs/tasks/W019.md) | Optional content factory | L |
| [W020](docs/tasks/W020.md) | Optional therapist portal | L |

## Milestones

- W000–W005 establish the design, multilingual shell and reviewed content pipeline. Start human consultation early.
- W006–W009 demonstrate a picture, an activity and immediate communication without registration.
- W010–W015 add family resources and offline use.
- W016–W018 check accessibility, privacy, pilot readiness and rollback. Real reviews and deployment are separate actions.
- W019 and W020 are independent future experiments.
