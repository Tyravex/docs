---
title: "linux"
lang: en
version: development
reviewed: 2026-12-13
search: false
---

::: info Technical reference (English)
This implementation reference was moved from docs/installation/linux.md at panel commit f84a4d6. Local activation records, prepared migrations and historical limitations describe their original context, not the state of another deployment. Use the reviewed [English handbook](../../../getting-started/overview.md) for operational guidance.
:::

﻿# Linux installation

The first-run installer supports a fresh Docker Compose deployment with
PostgreSQL, Redis and an HTTPS reverse proxy. It can also use dedicated external
PostgreSQL and Redis. Read [First installation and setup](first-run.md) for
prerequisites, the read-only plan, explicit apply, secrets and the browser wizard.

Docker installation, firewall rules and the node agent are configured separately.
Never expose the Docker socket or the agent's local diagnostics publicly.

Production readiness still requires validation on the target Linux host, DNS,
HTTPS, backups and the release acceptance criteria. Local Docker Desktop tests
alone do not certify every production environment.

Updates use the [release update procedure](../operations/panel-updates.md),
not the first-install command against an existing directory or database.
