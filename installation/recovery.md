---
title: "Update, backup and recovery"
lang: en
version: development
reviewed: 2026-12-16
---

# Update, backup and recovery

Keep database backups, private asset storage, deployment configuration and encryption keys together in the recovery plan. Store keys separately from the encrypted archives and verify restoration on isolated resources.

The panel checks official releases according to the selected stable/testing channel and retains the last known result when GitHub is unavailable. A development build is not presented as an outdated stable release. Installation uses the separate host executor, a signed package, a reviewed plan, a verified backup and health confirmation. See [Panel updates](../administration/updates.md); a tag alone is not an installable package.

## Planned update

1. Read compatibility information for panel, agent, helper and native plugins.
2. Verify backups and maintenance access; drain operations that change service files.
3. Prepare the reviewed release artifact. Signed release preparation requires a separately trusted public key.
4. Approve database migrations separately and activate the intended application directory/image.
5. Check login, API health, plugin state and agent connections. Do not stop unrelated service containers.

Switching code back is safe only when it supports the migrated schema. A world or database downgrade requires its own tested restore procedure.

For an unavailable panel, follow the [operator restore reference](../reference/panel/installation/restore.md). Reset is a different operation: see [Maintenance and reset](../administration/maintenance.md).

## Before activation

| Check | Evidence to collect |
| --- | --- |
| Source/release | Intended revision or release, verified artifact and compatibility notes |
| Data protection | Authenticated backup, required keys and isolated restore result |
| Database | Migration plan for the exact target and the expected rollback limits |
| Runtime | Matching agent/helpers and supported service capabilities |
| Optional plugins | Compatible reviewed composition and plugin migration/lifecycle plan |
| Transport | Intended public URL, proxy/TLS configuration and agent connectivity |

Keep the old artifact until acceptance, but do not assume it can read a newer
database schema. Avoid running two active sets of dispatchers against the same
service nodes during a cutover.

## After activation

Verify backend health, normal login and session behavior, role/membership checks,
private asset access, plugin state, agent connections and an authorized service
read. Check existing job results before testing new mutations. Inspect warnings
by component timing rather than attributing every delay to PostgreSQL.

If acceptance fails, stop new dispatch before deciding between a compatible code
rollback and a data restore. Record the chosen target and operation result.
See [panel backup planning](../administration/backups.md) and
[troubleshooting](../troubleshooting/index.md).
