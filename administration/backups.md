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

## Deduplicated service backups

Service backups support two local storage providers: full tar.gz archives and encrypted Restic snapshots. The existing backup count, stopped-service checks, access permissions and safety copy before restore still apply. The panel database does not need a migration.

### Configure the node

Obtain Restic from its official GitHub release, verify the release checksums, and use a static Linux executable matching the Docker Engine architecture. This also applies to Windows hosts using Docker Desktop. The integration was tested with Restic 0.20.0. Do not mount a Windows executable into a Linux helper.

Place the verified executable in an administrator-controlled directory. In config.yml:

```yaml
backups:
  provider: archive
  restic_binary: /opt/tyravex/restic-linux-amd64
```

On Windows, restic_binary is an absolute host path, for example C:/ProgramData/Tyravex/restic-linux-amd64. Keep provider set to archive to enable an optional choice for manual copies. Set provider to restic to use deduplication by default, including scheduled backup creation. Restart only the agent after changing configuration; existing service containers keep their state. The updated agent and its matching workspace helper must be installed together.

The provider is selected on the service Backups page. Clients cannot submit repository locations, binary paths, passwords or remote endpoints. Repository ownership is tied to the existing labeled per-service Docker backup volume. A missing or failing engine returns an explicit error and does not silently substitute an archive.

### Storage and recovery

Each service has its own Restic repository and generated private password file in its backup volume. Preserve the entire volume, including restic-password; keeping only the repository without its credentials is insufficient. Neither the password nor its host path is returned through the workspace API. Local deduplication does not protect against node disk failure. Remote repositories and cross-service deduplication are not enabled.

Snapshots store a plain tar stream to avoid gzip destroying useful deduplication boundaries. Downloads are .tar files; existing archive backups remain .tar.gz. SHA-256 covers the complete downloadable archive. The full archive is materialized only for restore, verification, or download, checked before restoration, and removed after completion. Interrupted download exports expire after 30 minutes and are cleaned on the next backup request.

The storage summary compares the sum of complete downloadable archive sizes with retained repository and archive file bytes. Savings include both compression and deduplication, not deduplication alone. Repository indexes count towards stored bytes. Temporary exports are shown separately. Creating/restoring may need space for a full temporary archive and the existing safety backup; deduplication does not remove that requirement. Existing per-copy input and count limits remain unchanged.

### Verification and maintenance

Verify repository runs Restic check with complete data verification. Reclaim unused space removes only unreferenced data, then verifies the repository. Explicit snapshot deletion and storage reclamation are separate operations. Maintenance also removes orphaned Tyravex-tagged snapshots only when their metadata is absent; it preserves existing or corrupt metadata rather than guessing. Restic is invoked directly without a shell or inherited credential environment.

An OS-backed lock serializes helper access and is released on process exit. Maintenance is a reserved service operation. Repository verification requires backup viewing permission; reclaiming data requires backup deletion permission. Network access stays disabled in backup helpers.

Full-volume software-change backups keep their existing scope restrictions and restoration workflow. Normal restore retains the archive-based safety copy so recovery remains available independently of a failed Restic operation. Services must remain stopped for consistent creation and restoration. Do not forcibly unlock or retry an uncertain operation before checking the recorded result.

Interrupted deletion is recorded before removing backup data. Such copies are marked as pending deletion and cannot be downloaded or restored. Retry the deletion to finish it; an explicitly requested repository cleanup can also finish recorded deletions. Downloads are checked against the archive checksum before the first chunk; the panel validates stream length and digest when supplied by the agent, and aborts incomplete downloads.
