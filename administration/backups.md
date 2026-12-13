---
title: "Panel backup and recovery checklist"
lang: en
version: development
reviewed: 2026-12-13
---

# Panel backup and recovery checklist

Panel backups, service file backups and application database backups protect
different resources. A successful archive of one does not prove the others are
recoverable. Record their scope and recovery dependencies before setting retention.

## What belongs in the recovery plan

| Resource | Preserve or verify |
| --- | --- |
| Panel PostgreSQL | Consistent backup, migration state and compatible restore tooling |
| Private panel files | Branding/artwork assets, uploaded project storage and other configured persistent files according to the actual backup scope |
| Deployment configuration | Private runtime settings, public URL, proxy and storage paths |
| Encryption/authentication material | Keys required to decrypt existing records and backups, stored separately from archives |
| Plugin data | Included plugin schemas and compatible reviewed plugin code/migrations |
| Service runtime data | Separate service backups/worlds and the node-side recovery procedure |
| Workload databases | Separate database-host backups and credentials needed by the workload |

Read the actual archive inventory rather than assuming it includes external
databases, all node volumes or every optional storage path. Do not copy a live
deployment's private files into Git as a backup method.

## Limits and retention

Manual and automatic panel backups have separate configured limits. Increasing
one does not increase the other. Check available disk space and the recorded
retention behavior before enabling an automatic schedule or deleting archives.
Keep at least one independently verified recovery point according to your policy.

## Recovery exercise

1. Select the intended backup and verify its integrity/authentication using the
   supported recovery workflow. Record its timestamp and component versions.
2. Prepare a separate empty target deployment and database. Do not test a restore
   by overwriting the working application database.
3. Supply the correct protected encryption keys and required private storage.
4. Review the restore plan and explicitly apply it to the new target.
5. Check login, settings, plugin data, assets, agent transport and the expected
   service records. Avoid duplicate background dispatchers against the same nodes.
6. Document the result and only then plan activation/cutover.

A restored panel record does not restore a remote service volume by itself.
Resetting the panel is a separate operation and must not be used as an update or
routine restore step.

See [update and recovery](../installation/recovery.md),
[operator restore details](../reference/panel/installation/restore.md) and
[service backups](../user/backups-schedules.md).
