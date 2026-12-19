---
title: "Requirements and compatibility"
lang: en
version: development
reviewed: 2026-12-13
---

# Requirements and compatibility

The table records the reviewed source configuration, not a universal production
certification. See [reviewed component revisions](../versions.md) and validate the
intended host before deployment.

| Component | Reviewed configuration | Operational requirement |
| --- | --- | --- |
| Panel build/runtime | CI and installation images use Node.js 22.12 or newer; pnpm is pinned by packageManager | Use the lockfile and deployment tooling for the chosen revision |
| Panel database | PostgreSQL; development and disposable test infrastructure use `postgres:15` | Apply the reviewed migrations to the intended database; other engines are not panel database replacements |
| Redis | Development and disposable tests use `redis:7-alpine` | Use a separate instance/target for tests; protect runtime access |
| Host installer | Node.js 22.12 or newer; Docker/Compose for Docker deployments | A new deployment directory and suitable persistent storage |
| Native installation | Existing PostgreSQL and Redis; pnpm/Corepack; Caddy when selected for automatic HTTPS | Operator-managed processes, transport and permissions |
| Node agent | Separate Go application; reviewed `go.mod` declares Go 1.27.0 for source builds | Matching host executable, Docker access and Linux helpers for the engine architecture |
| Service runtime | Defined by the enabled Egg, selected profile and provisioning adapter | Compatible image, application files, resources, network and supported agent capabilities |

Linux is the deployment target. Windows with Docker Desktop is used for local
validation; validate filesystem access, helper architecture and network routing
on the actual target rather than treating a local result as production acceptance.

## Before the first service

- Preserve private configuration, encryption keys, database backups and uploaded
  assets in the recovery plan. Do not place writable private storage in a public
  web directory.
- Configure HTTPS or explicit local mode. Browser API, agent transport, host
  configurator, local agent API and game ports serve different purposes.
- Budget host resources across services, installer containers and backups.
  Disk monitoring/stopping is different from a filesystem quota that blocks writes.
- Verify database migrations and native plugin composition for the chosen panel
  build. A plugin source change may require rebuilding; an uploaded ZIP cannot
  grant arbitrary executable capabilities.

## Upgrade compatibility

Check panel, agent, helper, Egg contract and plugin compatibility together.
An updated Egg definition does not by itself upgrade Java, replace a game engine
or reinstall a service. A heartbeat does not prove that every advertised operation
is available with the currently installed helpers.

Continue with [installation](index.md), [configuration](configuration.md) and
[update/recovery](recovery.md).
