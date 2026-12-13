---
title: "Architecture and development"
lang: en
version: development
reviewed: 2026-12-13
---

# Architecture and development

Panel code is a modular React/NestJS application with shared domain contracts. The agent remains in its Go repository. Eggs and plugin source packages have their own repositories. This docs repository is the canonical home for operator/user guides.

Frontend pages compose features/widgets. Feature hooks own data loading and operations; shared controls do not import feature or app state. The footer, dialog lifecycle and language selector have shared presentation owners. Local UI props stay with their feature; cross-application contracts belong in packages/types.

Backend controllers validate/authorize, services coordinate domain transitions, Prisma persists state and command coordination dispatches supported operations to authenticated agent sessions. Unknown outcomes are reconciled, not automatically repeated.

Architecture rules, migration notes and validation reports tied to a code revision remain near that code. See the [technical reference index](../reference/index.md). Historical local test reports do not certify another host, database or production release.

For a panel checkout, use its pinned manager and lockfile. Tests with PostgreSQL/Redis must use isolated resources; ordinary unit tests do not justify touching the panel database. The legacy JOB_WORKER_ENABLED=true queue setting is retired.

## Documentation contributions

Keep English Markdown guides directly in their topic folders: installation,
administration, user, agent, developers and reference. Use relative Markdown
links so readers can follow them both on GitHub and on the documentation site.
Website navigation and reviewed component revisions belong to .vitepress/config.
Scripts and tests are tooling, not published documentation pages.

From the documentation repository, run:

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm docs:build
```

Start a local server explicitly with pnpm docs:dev, then open
http://127.0.0.1:4174/. CI validates and builds the documentation without
publishing it. Do not copy deployment secrets into examples or test fixtures.
