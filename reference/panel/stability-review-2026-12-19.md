---
title: "Panel RC stability review"
lang: en
version: development
reviewed: 2026-12-19
search: false
---

# Tyravex stability, performance and defensive security review

Date: 2026-12-19 (Europe/Warsaw). Sources: local panel and agent workspaces, including existing uncommitted changes. This is a bounded engineering review, not a guarantee that every possible defect has been excluded.

## Changes made in this review

- Updated development-only glob/minimatch dependencies through explicit parent-scoped overrides. Verified Jest execution, coverage instrumentation, Nest CLI and the frozen lockfile. Runtime and development dependency audits now report zero known advisories.
- Database service view: abort unfinished HTTP requests on navigation/unmount, retain scope-generation checks and clear credential state only from completed asynchronous operations. Added a regression test preventing a late access response from requesting another overview after unmount.
- Moved the host configurator translation contract test into frontend i18n tests. The dependency-free CI structure job must not require TypeScript from uninstalled frontend dependencies.
- Browser passkey fixture: replaced uncancelled shutdown races with a bounded helper that removes its timeout and exit listener. Four unit regressions cover early exit, deadline expiry, normal termination and signal termination.
- Built and started the actual agent 0.4.4 (revision 7175ab6), with its current Linux workspace helper. Its local HTTP API uses 127.0.0.1:8082, avoiding the Docker preview port; the existing verified HTTPS panel connection remains 127.0.0.1:8443. Credentials were preserved.

## Validation evidence

| Check | Result | Evidence |
|---|---|---|
| Backend unit/HTTP suites after dependency update | 420 suites / 3653 tests passed | stability-backend-final.log |
| Browser process cleanup regressions | 4 passed | stability-browser-cleanup-tests.log |
| PostgreSQL/Redis open-handle tracing | 65 suites / 327 tests passed; no lingering-handle warning in the traced run | stability-database-handles.log |
| Frontend | 308 suites / 1469 tests passed | stability-frontend-final.log |
| Shared contracts | 27 passed | stability-shared-tests.log |
| PostgreSQL/Redis integration after dependency update | 65 suites / 327 tests passed; all 90 migrations applied to a disposable database | stability-database-final.log |
| Install/update/composition/release safeguards | 133 passed; two opt-in Compose checks initially skipped, then executed separately | stability-operations-tests.log |
| Actual Compose configuration validation | 2 passed | stability-compose-tests.log |
| Isolated Docker update and rollback | Passed; verified data preservation and rollback of an unhealthy candidate | stability-updater-docker.log |
| Agent Go tests without cached results | Passed | stability-agent-test-fresh.log |
| Agent static analysis | go vet passed | stability-agent-vet.log |
| Real Docker console and revocable SFTP | Both passed on owned temporary resources | stability-agent-docker.log |
| Real Docker project-file installation and workspace | Passed on owned temporary resources | stability-agent-files-docker.log |
| Frontend/backend builds and type checks | Passed | stability-frontend-build.log; stability-backend-build.log; stability-frontend-types.log; stability-backend-types-final.log |
| Dependency advisory audit | Zero known advisories across 1183 resolved packages | stability-dependencies-all-final.json |
| Real browser login smoke test | 1440x900 and 390x844: form rendered, no uncaught JavaScript errors, no horizontal overflow | stability-browser-results/result.json |
| Live read-only environment checks | Agent READY, node ONLINE, recent heartbeat, 90 applied migrations, three existing services retained; protected API rejects anonymous requests | stability-live-result.json |

The 100% coverage figure in the backend log applies only to the selected cookie-mutation-origin policy, not the entire backend.

## Short isolated load test

Fixtures: 200 users, 1000 services, 40000 notifications. Each measured stage lasted approximately 30 seconds with a two-second simulated think time. Real JWT/session/ownership checks and PostgreSQL were used.

| Concurrent users | Requests | p95, rounded | Request errors | Peak waiting pool clients |
|---|---:|---:|---:|---:|
| 10 | 158 | 14 ms | 0 | 0 |
| 50 | 759 | 14 ms | 0 | 4 |
| 100 | 1500 | 15 ms | 0 | 6 |
| 200 | 2997 | 15 ms | 0 | 8 |

Evidence: performance/performance-2026-12-19T09-52-26.384Z.json. The API, database and generator shared the host. This excludes real game/bot workloads, agent round trips, uploads, support workflows and background workers; it is not a soak test or a production capacity guarantee.

## Remaining work and limits

1. Full-repository lint is not green. Frontend: 73 errors and one warning, primarily effect/state patterns, render-time ref access, mixed exports and test typing. Backend baseline: 28246 errors and 478 warnings, including 27011 formatting findings. These findings are not interchangeable with confirmed security vulnerabilities. Avoid a blind whole-repository formatter rewrite; clean up by module with its tests and reviewed native-plugin composition.
2. The initial production JavaScript bundle remains about 3.07 MB (about 863 KB gzip). Route-level splitting and moving rarely used admin/editor code out of the initial bundle should be a separate measured improvement.
3. The pg driver emitted a warning about concurrent queries on one active client in integration tests. Current suites pass; keep the driver on its supported major and revalidate the Prisma adapter before a future pg major upgrade.
4. An additional database run with open-handle tracing passed all 327 tests without a lingering-handle warning. A concrete uncancelled browser-cleanup timeout was fixed and covered by four regressions; the transient original warning was not independently attributed to that timer alone.
5. Race detection was not executed: the native Windows toolchain has CGO disabled and no C compiler on PATH. Regular Go tests, go vet and isolated Docker functionality passed. Linux race/soak testing remains useful before a stable release.
6. External Google/Discord login, actual SMTP deliveries and public DNS were not exercised using real external credentials. Disabled/unconfigured features and authorization boundaries were tested through local and isolated suites.

No application database migration was introduced or applied during this review. Existing Docker panel containers and the running Minecraft service were not upgraded or restarted. Temporary database/update/console/SFTP/file resources were owned by their test runs and cleaned up. The agent intentionally remains running. No commit, push or release tag was created.
