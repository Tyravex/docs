---
title: "Runtime configuration reference"
lang: en
version: development
reviewed: 2026-12-13
---

# Runtime configuration reference

Use the host configurator for a new deployment and its generated private runtime
configuration afterwards. The source `apps/backend/.env.example` describes local
development; it is not a populated production configuration. The root Compose
file starts development PostgreSQL/Redis, not the complete installed panel.

Backend environment changes require a backend restart to be applied consistently.
Plan any operation that enables dispatching separately from changing its flag.

## Core backend variables

| Name | Default or format | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Required PostgreSQL URL | Panel database connection; never substitute a service database |
| `REDIS_URL` | Deployment-specific; `redis:` or `rediss:` URL | Runtime Redis connection |
| `PORT` | `3000`; integer 1–65535 | Backend listener port |
| `HTTP_BIND_HOST` | Optional IP address | Explicit backend listening address |
| `NODE_ENV` | Valid values: development, test, production | Runtime mode; use production for a production deployment |
| `CORS_ORIGIN` | Local example: `http://localhost:5173` | Allowed browser origin configuration |
| `TRUSTED_PROXY_IPS` | Empty in source example | Explicit proxies allowed to assert HTTPS; do not trust arbitrary client headers |
| `JWT_SECRET`, `JWT_REFRESH_SECRET` | Independent private values | Authentication keys; do not reuse them for storage encryption or agent API tokens |
| `SERVICE_AGENT_COMMANDS_ENABLED` | Off unless explicitly `true` | Enables the current service command worker and schedule dispatch path |
| `JOB_WORKER_ENABLED` | Retired; leave unset or `false` | `true` is rejected; it does not enable service installation |

## Storage, encryption and optional features

| Name | Requirement | Purpose |
| --- | --- | --- |
| `SERVICE_ENVIRONMENT_KEY` | Independent 32-byte key encoded as 64 hexadecimal characters | Encrypts saved service environment values; preserve it to read existing records |
| `SERVICE_PROJECT_FILES_DIRECTORY` | Optional private persistent path | Uploaded project storage |
| `PANEL_BRANDING_DIRECTORY` | Optional private persistent path | Normalized branding images |
| `PANEL_SECURITY_KEY` | Independent key; source example specifies 32 bytes encoded as base64 | Protected account/system security data |
| `PANEL_BACKUP_KEY` | Separate backup encryption key | Encrypted panel backup operations; preserve it separately from archives |
| `PANEL_BACKUP_DIRECTORY` | Private directory | Panel backup storage; quota/retention is configured separately |
| `PANEL_PUBLIC_URL` | Actual browser-facing URL | Public links and mail operations |
| `SMTP_PASSWORD`, `SMTP_AUTH_HOST` | Only for a deliberately configured mail transport | Protected SMTP credentials; mail remains subject to panel settings |
| `DOMAIN_CLOUDFLARE_API_TOKEN` | Restricted provider credential | Optional DNS automation; domain policy and zones still need configuration |

Do not rotate encryption keys by replacing them with new random values while
keeping encrypted records. Restore planning must include the appropriate old
keys. Never copy real values into documentation or support messages.

## Database pool and diagnostics

| Name | Default | Accepted pool range or purpose |
| --- | --- | --- |
| `DATABASE_POOL_MAX` | `10` | 1–100 connections per backend process |
| `DATABASE_POOL_CONNECTION_TIMEOUT_MS` | `5000` | 100–60000 ms |
| `DATABASE_POOL_IDLE_TIMEOUT_MS` | `30000` | 1000–600000 ms |
| `DATABASE_SLOW_QUERY_MS` | Source example: `250` | Database timing diagnostics |
| `PERFORMANCE_SLOW_HTTP_MS` | Source example: `1000` | Slow HTTP warning threshold |

Budget the sum of pools across all backend processes. Increasing the pool is not
a general cure for slow requests. Compare database time with agent round-trip,
queue and workspace timings before changing limits.

## Agent and tests

Agent configuration belongs to its private `config.yml`; see the
[agent guide](../agent/index.md). Node credentials, local API credentials, panel
installation codes and host installer codes are different secrets.

`TEST_DATABASE_URL` and `REDIS_TEST_URL` are testing inputs, not application
fallbacks. The temporary test runner supplies isolated targets itself. See the
[code-local testing guide](https://github.com/Tyravex/panel/blob/main/docs/testing/README.md).
