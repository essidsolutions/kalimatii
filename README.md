# Kalimatii · كلماتي

كلمة صغيرة، عالم كبير

Free Arabic and European Portuguese communication resources for children and families. This repository starts with a Copilot implementation kit. The application is still to be built.

## Start in VS Code

1. Clone the repository and open its folder. For an existing checkout, preserve local changes and fast-forward main before starting.
2. Create a working branch with `git switch -c work/w000`. Copy the [usage template](docs/usage-template.csv) locally as described in [usage instructions](docs/USAGE.md).
3. Open Copilot Chat in Agent mode and paste the following.

```text
Read AGENTS.md, docs/PROJECT_STATUS.md, docs/USAGE.md and docs/tasks/W000.md. Execute W000 only. Verify the deliverables, update the handoff and stop. No app scaffolding, commits or pushes.
```

4. Review changed and untracked files with `git status --short` and inspect their contents. Record private usage. Review checks before committing and merging through your normal workflow.
5. For each new task start from updated main on its own branch. Replace W001 below with the selected ID. Stop at W018 unless deliberately exploring optional modules.

```text
Follow AGENTS.md. Read docs/PROJECT_STATUS.md, docs/USAGE.md and docs/tasks/W001.md. Execute only W001 including its checks and handoff. Stop before committing.
```

## Task index

| Prompt | Deliverable | Budget size |
|---|---|---|
| [W000](docs/tasks/W000.md) | Project brief and validation | S |
| [W001](docs/tasks/W001.md) | Visual identity | S |
| [W002](docs/tasks/W002.md) | Application foundation | L |
| [W003](docs/tasks/W003.md) | Arabic and Portuguese | M |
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

- W000–W005 establish the design, bilingual shell and reviewed content pipeline. Start human consultation early.
- W006–W009 demonstrate a picture, an activity and immediate communication without registration.
- W010–W015 add family resources and offline use.
- W016–W018 check accessibility, privacy, pilot readiness and rollback. Real reviews and deployment are separate actions.
- W019 and W020 are independent future experiments.

## Documentation

- [Project vision](docs/PROJECT_VISION.md)
- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Privacy](docs/PRIVACY.md)
- [Content model](docs/CONTENT_MODEL.md)
- [Content governance](docs/CONTENT_GOVERNANCE.md)
- [Validation plan](docs/VALIDATION_PLAN.md)
- [Decisions](docs/DECISIONS.md)

## Resume a partial run

```text
Read AGENTS.md and the current handoff. Open only the active task and relevant changes. Resume at the first unverified step within the remaining budget. Do not repeat completed work. Report the failing check if still blocked.
```

## Monorepo setup

```text
pnpm install --frozen-lockfile
pnpm dev
pnpm mobile:dev
pnpm build
pnpm test
pnpm lint
pnpm typecheck
pnpm test:e2e
```

- `apps/web` is the Next.js App Router static web/PWA target.
- `apps/mobile` is the Expo React Native iOS/Android target.
- `packages/shared` holds portable locale metadata and will hold shared content, validation and design tokens.
- Native SDK, simulator and signing evidence remains platform-specific and is not inferred from web tests.
