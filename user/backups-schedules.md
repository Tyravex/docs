---
title: "Backups and schedules"
lang: en
version: development
reviewed: 2026-12-20
---

# Backups and schedules

Service backups protect service data, not the panel database or an external application database. Check the archive scope and exclusions before relying on it; do not assume dependencies such as node_modules are excluded unless the selected backup policy states so.

Respect the readiness and stopped-server requirements shown for creation/restoration. Restoring a backup replaces data; review its date and scope and preserve a current snapshot when the operation supports it.

Schedules support the configured restart, shutdown and backup actions. Choose an explicit IANA timezone and inspect the next execution time. Disabling a schedule prevents future runs; an operation already dispatched may finish under its recorded settings.

Execution history is separate from the editor. Success, failure, skipped and unknown outcomes have different meanings. An unknown result must not be presented as a successful backup. Notifications identify the service and schedule; use the history for the final outcome.

Panel backup retention and service backup quotas are separate. A success-notification preference hides successes from the notification view without deleting the actual execution history.

## Optional deduplicated storage

When the node administrator configures Restic, the backup page offers Full archive and Deduplicated storage. Each service uses its own repository. Existing archive copies remain available. Full archive sizes, retained storage bytes, savings and temporary exports are shown separately; reported savings include compression and deduplication.

Restic copies download as tar; existing full archives download as tar.gz. Creation and restoration require a stopped service. The agent verifies the archived data before replacing files and creates the existing safety archive first. Deduplication reduces retained data, but temporary exports and safety copies still need free space.

Verify repository checks stored data. Reclaim unused space removes data not referenced by any retained snapshot and then checks the repository. This action requires backup deletion permission. Deleting one copy must not remove data needed by another. Node-local backups are not an off-site disaster recovery solution.

Interrupted deletion is recorded before removing backup data. Such copies are marked as pending deletion and cannot be downloaded or restored. Retry the deletion to finish it; an explicitly requested repository cleanup can also finish recorded deletions. Downloads are checked against the archive checksum before the first chunk; the panel validates stream length and digest when supplied by the agent, and aborts incomplete downloads.
