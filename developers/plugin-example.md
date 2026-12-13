---
title: "Plugin manifest and development workflow"
lang: en
version: development
reviewed: 2026-12-13
---

# Plugin manifest and development workflow

Choose the plugin type before creating files. Language/theme packages are
validated data ZIPs. A native integration is reviewed code compiled with the
panel and explicitly installed afterwards. Uploading a native source archive
does not make it executable.

## Manifest presentation

The plugin owns its fallback name/description and localized presentation. This
fragment illustrates the relationship; it is not a complete installable manifest:

```json
{
  "name": "Example integration",
  "description": "Adds a reviewed example feature to Tyravex.",
  "presentation": {
    "defaultLanguage": "en",
    "locales": {
      "en": {
        "name": "Example integration",
        "description": "Adds a reviewed example feature to Tyravex."
      }
    }
  }
}
```

Keep the top-level English values consistent with the English presentation.
Additional localized entries belong in the same plugin manifest. Feature
translations belong to the plugin's namespace and declared files, not a new
hardcoded entry in the panel's core language resources.

## Start from a complete owning example

| Type | Source to inspect | What to keep consistent |
| --- | --- | --- |
| Language | [German manifest](https://github.com/Tyravex/tyravex-plugins/blob/main/languages/german/manifest.json) | Language metadata, declared locale files, English fallback/presentation and coverage tests |
| Theme | [Aurora source](https://github.com/Tyravex/tyravex-plugins/tree/main/themes/aurora) | Supported palette tokens, metadata and archive validation; no arbitrary executable code |
| Native integration | [Last login source](https://github.com/Tyravex/tyravex-plugins/tree/main/integrations/user-last-seen) | Compatibility, namespace, owned database schema/migrations, permissions and reviewed source inventory |

Source presence does not prove a release archive is published. Verify the actual
registry entry and release asset before advertising an installable version.

## Native workflow

1. Implement business logic and translations in the plugin repository. Keep
   generic authentication, installation, transport and SDK boundaries in the panel.
2. Declare the actual plugin API/minimum panel version and owned permissions.
   Keep plugin business tables in its own schema; disabling is not data deletion.
3. Validate the manifest and source inventory with the owning repository's checks.
4. In the panel, review and plan source synchronization before applying it.
   Resolve unknown local edits instead of overwriting them.
5. Regenerate the reviewed composition, run relevant tests/builds and verify that
   a core-only build still works when the optional integration is absent.
6. Explicitly install/enable the compatible integration. Review any plugin
   database migration separately from source synchronization.

The exact composition commands are maintained in the
[panel's source-composition instructions](https://github.com/Tyravex/panel/blob/main/scripts/plugins/README.md).
Do not replace declared source checksums or archive hashes to hide a mismatch.
See [plugin management](../administration/plugins.md).
