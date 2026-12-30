# Docker implementation contract

These are instructions for Copilot. Commands are acceptance targets until verified against the actual application. Add results and troubleshooting here as implementation proceeds.

## Resume without restarting

Inspect git status and existing workspace manifests, scripts, lockfile, Docker files and current handoff. Preserve uncommitted changes. If W002 has passed, retrofit missing infrastructure now. Run the checks corresponding to already implemented features, then resume the current checkpoint. Track Docker, web, iOS and Android evidence separately. A missing daemon is a pending runtime check. Write and statically validate what is possible, run available host tests and keep developing.

## W002 • Development foundation

1. Use the existing pnpm workspace layout and one lockfile. Add a root Dockerfile with dependency, development, build and static runtime stages. Pin compatible Node and pnpm versions. Copy required manifests and workspace configuration before source, cache the package store and enforce frozen installs after initial lock creation. Include shared packages in the build. Avoid installing mobile SDKs or running Expo in containers.
2. Add .dockerignore excluding Git metadata, environment secrets, credentials, usage logs, host dependencies, generated caches, native build outputs and test artifacts. Keep required public assets. Provide .env.example with harmless defaults only. No required secrets for local startup. Never put secrets into layers, build arguments or browser bundles.
3. Create compose.yaml with project name kalimatii, service web, development target, configurable loopback port (default 3000), in-container listener on all interfaces and an HTTP health check. Mount or sync only required web and shared sources for hot reload. Isolate root and package node_modules, .next and Linux build outputs from host dependencies. Document how dependency changes trigger a fresh frozen install. Verify edits in both web and shared code reload without disrupting Metro.
4. Use non-root runtime users, writable cache paths, project-scoped resources and no fixed global container names. No privileged mode, Docker socket mounts, destructive cleanup, unrelated containers, external volumes or shared networks. Do not start a database, Redis or API for static features.
5. Keep pnpm mobile:start, pnpm mobile:ios and pnpm mobile:android as root host scripts. Share source, locale data and lockfile, never Linux dependency binaries. Document host setup separately.

## W003–W017 • Verification

Provide standalone compose.test.yaml using a distinct kalimatii-test project, no host port requirement, and a test runner with browsers matching the pinned Playwright version. Serve the production-style export internally with Caddy. Wait for healthy service, use the Compose service URL, propagate failures and retain concise diagnostics. Use a secure browser context for service-worker tests via localhost or trusted local HTTPS. Never weaken browser security to force a pass.

Run scoped tests during development. At integration checkpoints verify a clean build, lint, types, unit tests, browser tests, six locale deep links and reloads, correct missing-page status, RTL, approved assets, and absence of draft data. Use a separate fixture build for draft-only tests. Check service worker updates, offline AAC and stale caches. Test a genuine failure path. Keep native device checks separate. Reuse build layers and run the complete suite at release rehearsal.

## W018 • Production rehearsal only

Create standalone compose.production.yaml with a distinct kalimatii-preview project and loopback preview port 8080 by default. Supply Caddyfile and a minimal non-root Caddy runtime serving only the exported out directory on an unprivileged port. Match Next.js trailing slash settings, preserve 404 responses, revalidate HTML and service workers, and use immutable caching only for fingerprinted assets. Check response headers, route reloads, health, restart and rollback to a previous local image when available. Document future TLS termination without changing DNS, public ports or servers.

Support linux/arm64 and linux/amd64 without forcing emulation in development. Check available builder platforms, build each supported target separately locally and record exactly which images were built and which ran. No registry pushes, cloud builders or deployment. If a target is unavailable, record the missing evidence and continue.

## Command contract

Run from the repository root after implementation. Check the resolved project identity before lifecycle commands. Never stop pre-existing user services. Use plain down only for stacks started by this run, without volume removal.

```sh
docker compose config --quiet
docker compose -f compose.test.yaml config --quiet
docker compose -f compose.production.yaml config --quiet
docker compose up -d --build
docker compose ps
docker compose exec -T web pnpm lint
docker compose exec -T web pnpm typecheck
docker compose exec -T web pnpm test
docker compose -f compose.test.yaml up --build --abort-on-container-exit --exit-code-from tests
docker compose -f compose.test.yaml down
docker compose -f compose.production.yaml up -d --build
docker compose -f compose.production.yaml ps
docker compose -f compose.production.yaml down
docker compose down
```

Name the test runner tests. Capture its exit code before cleanup and propagate it in automation. Document ports, readiness probes, host mobile commands, recovery from missing Docker or occupied ports and any checks still pending.
