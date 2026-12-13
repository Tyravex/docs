---
title: "Minecraft management"
lang: en
version: development
reviewed: 2026-12-13
---

# Minecraft management

Minecraft modules are enabled by workload capabilities and separate grants. Players, worlds, configuration, MOTD/icon, version/engine, extensions and diagnostics do not all follow from basic service viewing.

## Version and engine

Use the version/engine workflow to choose a supported engine and game version, inspect the plan and pinned artifact, then confirm the verified backup and operation. Unknown or recovery-required operations block another mutation. Restoring an operation snapshot is different from selecting an older JAR.

Vanilla, plugin engines and mod loaders have different world/content compatibility. Custom JAR detection is advisory; replacing a file manually must not trigger an automatic engine replacement. An unsupported adapter remains unavailable instead of promising an installation.

## Worlds and players

Create/import and activate worlds through the allowed actions. Skyblock-style worlds require a compatible world/template or generator; changing a label does not install a Skyblock plugin or invent a compatible world. Keep a backup before changing active worlds or deleting data.

Player reading, moderation, OP/deOP and world deletion have separate rights. Controls that require a running server need configured private Minecraft controls. The number of players is an observed status, not proof of console permission.

Configuration and MOTD edits must read the active configuration and preserve the panel's assigned address/port. A server-icon change can update the service presentation after the next supported observation. Network allocations remain administrator-owned.
