---
title: "Configuration"
lang: en
version: development
reviewed: 2026-12-13
search: false
---

::: info Technical reference (English)
This implementation reference was moved from docs/configuration.md at panel commit f84a4d6. Local activation records, prepared migrations and historical limitations describe their original context, not the state of another deployment. Use the reviewed [English handbook](../../getting-started/overview.md) for operational guidance.
:::

# Runtime configuration

Use the deployment-generated private configuration and the current source templates. Never publish populated environment files, node tokens or encryption keys. PostgreSQL is the panel database; service database hosts and plugin schemas are separate concerns.

JWT_SECRET and JWT_REFRESH_SECRET must be distinct. Preserve PANEL_SECURITY_KEY and PANEL_BACKUP_KEY independently of encrypted archives. PANEL_PUBLIC_URL is the configured browser-facing origin. SMTP is disabled until configured with valid secure transport and authentication.

JOB_WORKER_ENABLED=true is retired and rejected by the current runtime configuration. Service execution uses the authenticated Agent command worker, not a configurable legacy server queue.

The root docker-compose.yml is development PostgreSQL/Redis infrastructure. The first-installation configurator generates a separate native or complete Compose deployment outside the checkout. See [First installation](installation/first-run.md), [System settings](operations/system-settings.md) and [Setup](../../installation/setup.md).
