---
title: "Manage Eggs"
lang: en
version: development
reviewed: 2026-12-13
---

# Manage Eggs

An Egg defines a supported workload environment and installation contract. Application profiles provide compatible presets inside that environment. An Egg version is separate from a Minecraft/game/application version.

Administrators create/import Eggs and repositories. Ordinary users select enabled compatible Eggs and profiles made available for their service; they do not create Eggs.

In the official catalog, review the installed/version indicator and supported capability requirements, then add or update the definition. Enable the Egg to make it available for assignment. Availability is controlled by enable/disable, rather than a separate approval step. Unsupported definitions must remain visibly unavailable instead of bypassing compatibility checks.

Automatic compatible definition updates do not authorize a game-engine replacement, runtime mutation or reinstall. Environment changes still need a reviewed plan and verified backup. Keep old operation history and inspect unknown outcomes before retrying.

Import artwork separately when offered by an Egg. Repository banners/icons are provided by the owning Egg package; custom administrator variants survive catalog updates. See [Appearance](appearance.md).
