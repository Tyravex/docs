---
title: "Collaborators, databases and SFTP"
lang: en
version: development
reviewed: 2026-12-13
---

# Collaborators, databases and SFTP

Invite collaborators with only the required per-service grants. Accepting an invitation does not grant full administration. Reading files, changing files, sending console input, exposing secrets and restoring backups are separate capabilities.

Database access requires an administrator-configured database host and allocation limits. Creating a database, reading credentials and managing access are distinct operations. A service database is separate from the panel's PostgreSQL database and from a plugin schema. Supported host adapters depend on the configured host; do not point workload credentials at the panel database.

SFTP is optional and disabled until configured by the operator. It needs a compatible agent/helper, persistent verified host key, a reachable endpoint and per-service rights. Validate the fingerprint before connecting. It exposes the service filesystem, not a host shell or the Docker socket.

When using Support Center, time-limited consent grants only the requested service scope. Closing/revoking or expiring consent must remove effective access; the existence of a support ticket or staff role is not consent to inspect files.

See [Database workspace](../reference/panel/operations/database-workspace.md) for
read-only browsing, native backups, schedules, restore, permissions and deployment
prerequisites. Database backups are separate from service file backups.
