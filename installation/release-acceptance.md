---
title: "Stable release acceptance checklist"
lang: en
version: development
reviewed: 2026-12-16
---

# Stable release acceptance checklist

This procedure prepares acceptance; it is not a declaration that 1.0.0 is
released. Record the exact panel/agent/helper/plugin/Egg revisions and evidence
for each advertised installation method. Fixture results do not certify another
host, configuration or third-party application.

## Automated source checks

Require green CI for the final source, complete migration/constraint tests,
reviewed plugin composition, builds with and without plugins, translation parity,
and the supported agent OS/architecture matrix. Run migration tests only in
disposable databases. The RC.5-to-current fixture must preserve existing users,
installed services, grants, sessions and node assignments.

Measure authenticated API load at 10/50/100/200 users with a separate load
client. Record percentiles, errors, database queries/pool waits, memory and
limitations. Short stages do not replace a 24–48-hour target-host observation.

## Target-host record

1. Prepare a separate Linux acceptance host with the intended runtime,
   PostgreSQL/Redis, storage, HTTPS/proxy, firewall and backup configuration.
2. Verify a clean install and one-time Owner setup. Restart the backend and
   verify that setup remains closed and persisted data remains available.
3. Prepare the accepted prior release with representative data. Back it up,
   apply the reviewed upgrade and verify login, sessions, permissions,
   credentials, assets, plugins and connected agent capabilities.
4. Verify the supported Minecraft/bot lifecycle, console, file transfer,
   allocated ports, schedules, collaborator denials and service backups.
   External bot-provider authentication needs real configuration.
5. Test configured SMTP delivery/confirmation, MFA enrollment/recovery, scoped
   API keys, real SFTP keys and revocation. Test unconfigured states as well.
6. Restore an authenticated encrypted backup into another empty target and
   verify keys, data, assets and revoked sessions. Prevent duplicate workers
   from dispatching against the same service nodes.
7. Interrupt an isolated update/agent connection. Check persisted state,
   reconnect, health confirmation, lock exclusion and compatible rollback.
   Never perform recovery testing on customer volumes or the working database.

## Observation and publication

Observe the final candidate for 24–48 hours. Record start/end, workloads,
resource trends, queue depth, retries/unknown outcomes, unexpected exits and any
changes during the window. A source change that affects acceptance needs review
and appropriate reruns. Do not mark the window complete merely because it started.

Confirm a private security reporting channel, the latest supported patch policy,
release notes, known limitations and the actual supported workload matrix.
Use a clean accepted tag and green exact-commit CI for signing. Publish matching
artifacts, checksums and trusted fingerprint information, then announce the
stable GitHub Release. Source pushes alone do not publish plugin ZIPs or a panel
update package. See [updates](../administration/updates.md),
[recovery](recovery.md) and [component revisions](../versions.md).
