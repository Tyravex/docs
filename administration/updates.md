---
title: "Panel updates and deployment execution"
lang: en
version: development
reviewed: 2026-12-16
---

# Panel updates and deployment execution

Open **System → Panel updates** in the administration sidebar. Overview, History,
General settings and Advanced settings have independent destinations; account
preferences and service software versions are separate features.

## Release policy

Stable checks exclude beta/RC releases. The testing channel includes them but does
not downgrade or reinstall a panel. Review the installed build identity, selected
channel, last successful check and any stale result before deciding to update.

Automatic checking, downloading and installation are different controls. Download
and installation require a configured, connected host executor and the appropriate
permissions. General/advanced forms preserve settings outside the current view.
Installation windows include a time zone and days, including overnight windows.
Major/prerelease releases and migrations need the applicable explicit approval.

## Host executor and release trust

The host executor runs independently of the backend and supports the deployment
created by the matching Docker/native installer. It does not update agents,
service containers, Eggs or plugins. Check its autostart and permissions on the
deployment host; a running backend is not evidence that the executor is connected.

An installable release needs panel-update.zip, panel-manifest.json and an Ed25519
panel-manifest.sig. A Git tag or source ZIP alone is insufficient. Verify the
release public key fingerprint through a separately trusted channel and retain
the pinned key. Do not trust a replacement key merely because it was downloaded
with the package. Keep production private signing keys out of the panel host.

The [owning executor guide](https://github.com/Tyravex/panel/blob/main/deployment/updater/README.md)
documents exact host registration and autostart commands. Use files and commands
from the accepted release rather than copying an old development configuration.

## Deployment and reconnect

Review the signed plan, verified backup, required migrations and compatibility.
The worker coordinates a deployment lock and records actual stages and logs.
Refresh should recover the current operation. During an expected backend restart,
the UI waits and reconnects instead of declaring the update failed or successful.

Success requires confirmation of the new version/commit and application health.
If the result is uncertain, inspect recorded state before starting another
operation. Private logs are for authorized administrators and must not expose
credentials in screenshots or exported reports.

Rollback requires a compatible database schema. Never assume that reversing an
image/directory also reverses migrations. A database restore is a separate,
reviewed recovery operation. Follow [recovery](../installation/recovery.md) and
the [release acceptance checklist](../installation/release-acceptance.md).
