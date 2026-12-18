---
title: "Administrative alerts"
lang: en
version: development
reviewed: 2026-12-18
---

# Administrative alerts

Administrative alerts and personal service events have separate scopes. The administration bell and history expose only records permitted for the signed-in account. The important-alert badge in the user panel links to administration; it does not grant access or acknowledge records.

## Rules and recipients

Open System settings, then Notifications and Administrative alerts. The overview shows the global state, monitoring rules and configured thresholds. A configured rule remains inactive while global alert generation is disabled. Editing a switch changes a draft until the preview and password confirmation are accepted.

Rules cover node availability, service jobs, panel backups, email failures, disk space, agent certificates and backup storage. Recipient groups, role/user selections, channel settings, escalation and silence policies use their dedicated sections. Permissions still restrict delivery and record visibility. A rule or group cannot grant access to a service or administrative resource.

Preview changes as a readable before/after comparison. Technical JSON is collapsed separately. Saving checks the configuration revision so another administrator's newer changes are not silently overwritten. A test alert is an explicit action; previewing settings does not send one.

## Repeated observations and history

For error and critical alerts, an eligible repeated observation coalesces with an unread notification. If that notification was read, the next eligible observation may create a fresh unread reminder. The reminder interval still applies, and retries of the same source revision are idempotent. Reading a notification, acknowledging an incident and silencing a rule are separate operations.

Use the incident and delivery history to inspect actual outcomes. A queued email or webhook is not a successful delivery. Optional providers must be installed, enabled and configured; selecting a channel alone does not provide credentials or a destination. Retention remains disabled until configured deliberately.

## Optional plugin diagnostics

The Discord plugin requires a valid host-owned PANEL_SECURITY_KEY for encrypted webhook storage and delivery. A missing or malformed key means this optional channel is unavailable. It does not prevent login or the panel inbox from working. Do not generate a replacement key for an existing deployment: restore the original key when encrypted data already exists. Never send keys or webhook URLs in support messages.

Genuine optional-hook failures are logged with the event optional_plugin_hook_unavailable, pluginId, hook and a sanitized code. Each hook has its own diagnostic cooldown. Arbitrary provider exception text, SQL parameters and webhook URLs are excluded. Timeouts bound the caller's wait and the host caps actual unfinished work; authorization providers continue to fail closed.

See [personal delivery preferences](../user/profile-notifications.md), [runtime configuration](../installation/configuration.md) and [security](security.md). A successful local test is not evidence that a public SMTP or Discord endpoint is reachable.
