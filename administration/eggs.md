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

## Larger repositories and import batches

The Marketplace can preview up to **500 definitions** per repository index. Remote manifest reads are limited to **four concurrent requests**, while the existing HTTPS, public-address, response-size and timeout checks remain enforced. The official v2 catalog is read independently of the legacy catalog; a v2 failure leaves valid legacy definitions visible.

Imports remain limited to **50 selected definitions per request**. Import a larger selection in separate batches; existing definitions and running services are retained. Automatic checks import at most 50 new definitions per pass and defer the remainder to later checks. Previewing a catalog does not import definitions, install services or change workloads. A repository that exceeds the preview limit must split its index; this limit is independent of the number of Eggs already stored in the panel.
