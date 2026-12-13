---
title: "Troubleshooting"
lang: en
version: development
reviewed: 2026-12-13
---

# Troubleshooting

Start with the exact service/node, timestamp, operation result and request ID.
Inspect the existing job before retrying a mutation. A missing response does not
prove the agent did nothing.

## Installation and setup

| Symptom | Check | Next step |
| --- | --- | --- |
| `127.0.0.1:18081/host-setup` refuses connections | Whether the separate host configurator is running on the browser's host | Start the approved host launcher there; this endpoint is not provided by panel setup |
| Setup cannot reach the backend | Backend health, browser API origin and the intended deployment | Correct routing or start the intended backend; do not erase volumes |
| Setup returns HTTP 401 | Whether the panel code came from the active setup backend, not an old container or the host configurator | Read the current protected code/log source and retry with that code |
| Setup returns HTTP 429 | Rate-limit response and `Retry-After` | Wait for the stated retry interval; do not loop requests |
| Setup is already completed | Whether this is an initialized deployment | Sign in or follow recovery; do not seed a new Owner into the existing database |

See [codes and setup](../installation/setup.md).

## Agent and service operations

| Symptom | What it means or suggests | Check before retrying |
| --- | --- | --- |
| Agent disconnected | No usable authenticated transport session | Node ID/token, panel URL, TLS verification, process logs and connectivity |
| `AGENT_WORKSPACE_UNAVAILABLE` | Workspace transport/capability is unavailable | Installed service, node assignment, session and matching workspace helper |
| `SERVICE_CONSOLE_INPUT_UNAVAILABLE` | The current workspace path cannot use the required console-input capability | Matching agent/helper, advertised `service.console.input.v1` capability and application input support |
| `MC_CONTROLS_REQUIRED` | The Minecraft operation needs configured private controls | Configure controls in Diagnostics with appropriate permissions; do not expose RCON publicly |
| Configuration save returns 409 during an operation | A state or operation conflict | Recorded installation/software/workspace job; resolve or reconcile it rather than editing database flags |
| Software operation requires recovery | The previous result or workspace needs reconciliation/restoration | Recorded plan, verified snapshot and explicit recovery action |

If the interface says to start the service before sending a command, distinguish
that runtime requirement from an unavailable agent capability. Bot applications
must implement stdin handling; command input is not a host shell.

## Runtime and presentation

- A ready installation is not a running application. A running bot process is
  not proof of platform login; inspect the application's own console output.
- An npm SIGTERM during an explicit Stop may be a normal termination report.
  Check the requested action, exit status and diagnostics before calling it a crash.
- A missing metric is not zero use. A refreshing card should retain identifiable
  last-known state; use observation timestamps to assess freshness.
- Missing icons/avatars may involve image observation, selected token source or
  unavailable capabilities. Do not reveal tokens while debugging presentation.
- A disabled module may reflect a missing per-service permission. Basic
  `service:view` does not grant console, files, resources, network or Minecraft tools.
- A slow HTTP warning does not prove the database is the bottleneck. Compare the
  component timings; collecting Minecraft status or icons may involve the agent.

## Before requesting support

Provide the component versions/commits, sanitized request ID, service ID,
operation status, reproduction steps and expected result. Remove credentials,
connection URLs containing passwords, installation codes and sensitive log data.
Privacy mode does not sanitize arbitrary application output.

See [permissions](../administration/permissions.md),
[agent deployment](../agent/index.md) and [recovery](../installation/recovery.md).
