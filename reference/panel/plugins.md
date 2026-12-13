---
title: "Tyravex Plugin System"
lang: en
version: development
reviewed: 2026-12-13
search: false
---

::: info Technical reference (English)
This implementation reference was moved from docs/plugins.md at panel commit f84a4d6. Local activation records, prepared migrations and historical limitations describe their original context, not the state of another deployment. Use the reviewed [English handbook](../../getting-started/overview.md) for operational guidance.
:::

# Plugin system

The panel implements validated language/theme ZIP installation and reviewed native integrations. Native code is compiled into a compatible panel build; a remote catalog cannot install arbitrary executable source.

For the operator workflow, see [Manage plugins](../../administration/plugins.md). For reviewed composition, SDK boundaries and owned translations, see [Native plugin SDK](operations/native-plugin-sdk.md). The earlier design-only plugin description is superseded by these implemented contracts.
