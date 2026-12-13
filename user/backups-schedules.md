---
title: "Backups and schedules"
lang: en
version: development
reviewed: 2026-12-13
---

# Backups and schedules

Service backups protect service data, not the panel database or an external application database. Check the archive scope and exclusions before relying on it; do not assume dependencies such as node_modules are excluded unless the selected backup policy states so.

Respect the readiness and stopped-server requirements shown for creation/restoration. Restoring a backup replaces data; review its date and scope and preserve a current snapshot when the operation supports it.

Schedules support the configured restart, shutdown and backup actions. Choose an explicit IANA timezone and inspect the next execution time. Disabling a schedule prevents future runs; an operation already dispatched may finish under its recorded settings.

Execution history is separate from the editor. Success, failure, skipped and unknown outcomes have different meanings. An unknown result must not be presented as a successful backup. Notifications identify the service and schedule; use the history for the final outcome.

Panel backup retention and service backup quotas are separate. A success-notification preference hides successes from the notification view without deleting the actual execution history.
