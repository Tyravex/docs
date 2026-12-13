---
title: "Maintenance and panel reset"
lang: en
version: development
reviewed: 2026-12-13
---

# Maintenance and panel reset

Maintenance, security policy, backups and reset have separate effects. A scheduled service shutdown is not a panel reset. Keep a working Owner recovery path before changing maintenance or MFA policies.

Panel reset is Owner-only and offers selective retention or a full return to first-run setup. A reset requires a current plan, explicit confirmation phrase, password and enrolled MFA when applicable. The retention plan includes dependencies rather than silently deleting required related rows.

The offline executor runs after normal workers and agent transport close. It creates and verifies an emergency backup before database changes. A full reset is blocked when remote resources, uncertain commands or unknown plugin schemas would make it unsafe. It does not silently delete remote service containers or external databases.

Losing the response does not authorize replaying reset. Inspect its durable result and the recovery instructions. A database rollback and restoring service files are different operations.

Manual and automatic panel backups have separate configured limits. Keep retention disabled until a deliberate policy is chosen. Details and exclusions are described in the [reset reference](../reference/panel/installation/panel-reset.md).
