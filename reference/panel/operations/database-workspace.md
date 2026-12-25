---
title: "Service database workspace"
lang: en
version: development
reviewed: 2026-12-21
search: false
---

# Service database workspace

The service database catalog links to separate detail screens: Connection, Users,
Data, Backups and History. It supports administrator-managed PostgreSQL, MySQL,
MariaDB and MongoDB hosts. These are workload databases, separate from the panel's
PostgreSQL database, plugin schemas and service filesystem backups.

## Deployment prerequisites

Apply panel migration `20261221020000_database_workspace` after isolated testing
and deploy the corresponding backend and frontend. It adds backup, operation,
schedule and quota tables and preserves the existing database-delete capability
of collaborators and pending invitations that already had database management.
It does not export or modify workload databases. No agent upgrade is needed for
these database features.

Native backup clients must be installed on the **backend host**, including inside
the backend container when deployed with Docker. They must support the configured
server version. The panel does not install them or run commands inside database
server containers. The provider container harness is only an isolated test tool.

| Engine | Export tool | Restore tool | Native archive |
| --- | --- | --- | --- |
| PostgreSQL | pg_dump | pg_restore | Custom-format dump |
| MySQL | mysqldump | mysql | SQL |
| MariaDB | mariadb-dump | mariadb | SQL |
| MongoDB | mongodump | mongorestore | Gzip archive |

Executable names are resolved through the backend process PATH. Alternatively,
set an absolute executable path through these environment variables and restart
the backend:

- `SERVICE_DATABASE_PG_DUMP_PATH`, `SERVICE_DATABASE_PG_RESTORE_PATH`
- `SERVICE_DATABASE_MYSQLDUMP_PATH`, `SERVICE_DATABASE_MYSQL_PATH`
- `SERVICE_DATABASE_MARIADB_DUMP_PATH`, `SERVICE_DATABASE_MARIADB_PATH`
- `SERVICE_DATABASE_MONGODUMP_PATH`, `SERVICE_DATABASE_MONGORESTORE_PATH`

On Windows, use actual executable paths rather than shell aliases or batch files.
On Linux/container deployments, install clients in the image and make them
executable by the backend service account. Configure trusted CA roots and matching
hostnames when TLS is enabled; certificate verification remains enabled. MySQL
without TLS may require the administrator-configured pinned server public key.
Do not bypass TLS verification to make an operation pass.

The browser and account screens do not require native tools. Backup controls
explain a missing client prerequisite. Native tool availability is cached for
30 seconds. Set `SERVICE_DATABASE_WORKER_ENABLED=false` to disable the local
worker deliberately; queued operations then need an enabled backend worker.

## Permissions and connections

Database catalog visibility does not grant data, credentials or backup access.
Separate per-service grants control management, deletion, credentials, data
preview, export, import, and backup view/create/download/restore/delete/scheduling.
Administrative routes recheck current global `service:manage:any` access.
Queued work rechecks the active actor, current grants and service owner before
execution and before subsequent steps. A role name alone is not authorization.

Choose a managed database account for previews and backups. These operations use
that tenant's credentials, never the host provisioning account. The selected
account determines which objects can be exported. Overwrite requires its
single-database administrative grant. Credentials, URI and .env examples are
shown only after a separate reveal action and hidden after 30 seconds; copying
does not write to the application's .env file.

## Read-only data preview

SQL sessions are read-only and use quoted, verified identifiers and bound filters.
The preview shows at most 200 objects, 50 rows per page and 64 columns, with query
timeouts, bounded cells and a response size limit. MongoDB text filtering matches
the `name` field. Binary and deeply nested values are not expanded. Pagination
is a bounded preview, not a transactionally stable export of a changing dataset.
There is no raw SQL console or record editor in this release.

## Backups, upload and restore

Backups and exports are durable queued tasks. The history shows actual phases,
processed bytes and terminal outcomes. Uploading an archive stores it for review;
it never starts an import. Upload is limited to 32 MiB; generated plaintext dumps
are capped at 512 MiB and the remaining storage allowance. Use the engine's native
archive format. MongoDB imports must use the selected source database namespace.

The recommended restore creates a new database and dedicated account on the same
host within the service's allocation limits. It leaves the source unchanged and
records a link to the destination in History. Changing an application's connection
to that destination is a separate operator/user action.

Advanced overwrite requires an administrative database account, typing the exact
database name and acknowledging that application writes are stopped. The worker
creates and verifies a safety backup before mutation. The safety backup consumes
a manual slot. MySQL/MariaDB and MongoDB restores can be partially applied on
failure; the result then requires review and the safety backup is retained.

Stop application writes for consistent MongoDB or non-transactional SQL backups,
and for every overwrite. This module does not automatically stop external
applications. Separate-database restore is safer for validating imported data.

## Storage, quotas and retention

The default private archive directory is
`local-data/service-database-backups` relative to the backend working directory.
Override it using `SERVICE_DATABASE_BACKUP_DIRECTORY`. Persist this directory
and the existing service-environment encryption key across backend replacements.
Restrict the directory to the backend account; on Windows also configure NTFS
ACLs, since POSIX mode flags alone are not a complete Windows access policy.

Archives are encrypted at rest using authenticated encryption and bound to the
database/archive identity. They are decrypted and verified against the stored
digest and length before download or restore. Downloads are plaintext native
archives: recipients must protect them. Temporary plaintext is removed after
normal completion/failure. An idle worker reconciles generated orphan files older
than 24 hours, retaining registered archives and its live temporary leases.

Defaults are five manual slots and seven automatic slots **per database**, plus
1 GiB of aggregate archive storage **per service**. Manual slots include uploads,
exports and safety copies. Administrators can increase limits; lowering storage
below current usage is rejected. Automatic retention removes only old automatic
copies after a new copy is verified. Capacity must accommodate that new copy
before retention can free old ones. No existing copies are silently removed when
limits change. Download/remove retained backups before deleting their database.

Automatic schedules run once daily at an explicit UTC hour and minute, with an
enabled switch and retained-copy count. A blocked occurrence is recorded as
SKIPPED; missed occurrences do not trigger repeated catch-up attempts. They use
the current rights of the actor who saved the schedule and its selected account.

## Reservations and uncertain outcomes

Only one active database operation may own a service. Start/restart, software and
other operations using the common reservation cannot race that task; stop/kill
remain available to stop application writes. Database CRUD/credential changes and
backup deletion also respect active reservations. Expensive reads and multipart
uploads have independent admission limits; authorization runs before buffering
an upload. No archive bytes, passwords or native client stderr are audit content.

After a worker crash, a stale running task becomes UNKNOWN after 15 minutes. It
keeps its reservation. An administrator must inspect the database and stop any
orphaned native client before entering the operation ID to mark it reviewed.
That action releases the reservation; it does not retry or undo any changes.
For a failed new-database restore, inspect the recorded destination as well.

## Isolated verification

Run the guarded temporary database harness from the panel repository:

`pnpm --filter backend test:database:temporary`

For real native-client round trips across all four provider engines:

`node apps/backend/scripts/database/run-service-database-providers.cjs`

The provider runner owns labelled disposable containers and data. It tests tenant
isolation, read-only browsing, encrypted archive verification, overwrite restore
and new-database restore without accessing configured production workload hosts.
Never set its test URLs to the live panel or customer databases.
