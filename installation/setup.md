---
title: "First-run setup and installation codes"
lang: en
version: development
reviewed: 2026-12-13
---

# First-run setup and installation codes

Two codes have separate purposes:

| Code | Where to obtain it | Purpose |
| --- | --- | --- |
| Host installer code | Host launcher output and its temporary protected file | Unlock the local host configuration form |
| Panel installation code | Active setup backend startup logs and protected setup-token/runtime file | Authorize creation of the first Owner |

For Docker, read the current backend startup logs from the deployment directory:

```sh
docker compose logs --tail 100 backend
```

Do not post logs containing the code publicly. Use the latest active startup, not a code copied from an unrelated container, old deployment or host configuration session.

## Wizard

1. **Environment:** enter the panel code, check PostgreSQL, migrations, Redis, writable storage, runtime and transport.
2. **Owner:** choose username, email and a private password. There is no default administrator password.
3. **Panel:** choose name, language and IANA timezone.
4. **Access:** choose registration and optional follow-up tasks.
5. **Review:** check the summary and explicitly finish configuration.

SMTP, MFA, official plugins and Eggs selected as follow-ups do not become active just by selecting the task. Configure and confirm them after login. Setup refuses takeover of an already initialized installation; do not seed a fresh database before this wizard.

## Errors

HTTP 401 means the setup code was rejected. HTTP 429 means a rate limit; respect Retry-After. A connection error means the backend cannot be reached. Refreshing the page does not justify deleting volumes, clearing the database or rerunning the first installer over an existing directory.

For a blocked check, use [Troubleshooting](../troubleshooting/index.md).
