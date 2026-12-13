---
title: "Plugin and Egg authoring"
lang: en
version: development
reviewed: 2026-12-13
---

# Plugin and Egg authoring

Own a plugin's manifest, English name/description, EN/PL/DE presentation and feature translations in the plugin repository. The panel owns generic package validation, lifecycle, authentication and SDK boundaries. Theme palettes are declarative; native source is reviewed before compilation.

Use plugin-owned schemas/migrations and explicit lifecycle decisions for integrations. Disabling a plugin suspends its functionality but must not silently erase assignments or data. Source synchronization checks reviewed inventories and local conflicts; it is not a package install or database migration.

Eggs define supported installers, runtime parameters, required variables and network/disk contracts. Profiles describe compatible application presets rather than granting a new installer capability. Banner/icon files have repository-relative paths and checksums; preserve old immutable packages and declare new versions for updates.

Check the current manifest validators and source locks in the owning repositories before implementing a feature. A catalog entry cannot grant arbitrary code execution or make an unsupported engine installable. See the [native SDK reference](../reference/panel/operations/native-plugin-sdk.md).

## Practical examples

- [Plugin manifest and reviewed source workflow](plugin-example.md)
- [Egg definition and application profile workflow](egg-example.md)
