---
title: "Install and manage plugins"
lang: en
version: development
reviewed: 2026-12-13
---

# Install and manage plugins

Marketplace lists available packages and reviewed native integrations. Plugins lists registered installations. Source code present in a panel build does not itself mean a plugin is installed or enabled.

| Package | Installation model |
| --- | --- |
| Language | Validated ZIP with manifest and translation resources |
| Theme | Declarative palette ZIP; administrator publishes the palette afterwards |
| Native integration | Reviewed source compiled with the panel, then explicitly installed/enabled |

The plugin owns its English fallback and localized manifest presentation. Feature resources use plugin namespaces. IDs remain technical identifiers; visible names and descriptions come from metadata, not hardcoded panel translations.

A native source ZIP is not an executable Marketplace upload. To gain a newer native feature, first use a compatible reviewed panel build. Installation and updates may apply plugin-owned migrations in a separate PostgreSQL schema after explicit confirmation. Disabling preserves records and suspends effective plugin functionality; deletion and data removal are separate decisions.

Support Center controls tickets and consent-based temporary service access. Last login records successful authentication, not browser presence; missing dates mean no data. Their permissions and protected roles are plugin-owned.

Aurora is a local theme draft in tyravex-plugins/themes/aurora. Build its ZIP, upload through Plugins, then publish its palette in Themes. It is not automatically a published Marketplace release.
