---
title: "Users, roles and security"
lang: en
version: development
reviewed: 2026-12-16
---

# Users, roles and security

Global administrative RBAC and per-service member permissions are separate systems. Owner is a protected administrative role. A service owner or authorized manager grants only the required per-service rights to collaborators.

The observer grant service:view exposes basic service identity and process state. It does not grant console, files, metrics, addresses, environment, worlds or database credentials. Action permissions require their explicit read prerequisites; API checks remain authoritative.

Use the role editor's grouped permissions and information tips. Plugin-owned roles follow the plugin lifecycle and protection rules; disabling the plugin removes their effective plugin access without deleting historical assignments.

Configure registration, default account role, session limits, idle logout and MFA through the appropriate settings. MFA is initially disabled and requires enrollment and recovery-code storage. Do not enable a policy before checking recovery access.

SMTP is unconfigured by default. Configure a verified sender and secure transport before enabling delivery. Protect PANEL_SECURITY_KEY, PANEL_BACKUP_KEY and JWT secrets, and preserve keys needed to decrypt existing data. The retired JOB_WORKER_ENABLED=true setting is rejected; service coordination uses the Agent command worker.

Use the [service permission matrix](permissions.md) to review collaborator grants.
See [runtime configuration](../installation/configuration.md) for key formats and
[backup planning](backups.md) for recovery dependencies.

Private vulnerability reports for the panel use [GitHub private reporting](https://github.com/Tyravex/panel/security/advisories/new).
The repository setting was enabled and read back on 2026-12-16; no synthetic
report was submitted. Do not put exploit details in public issues. Stable-release
acceptance and the planned patch policy remain separate from this configuration.

See [account credentials](../user/account-credentials.md) for email confirmation
and API/SSH key handling, and [release acceptance](../installation/release-acceptance.md)
for the final operator checks.
