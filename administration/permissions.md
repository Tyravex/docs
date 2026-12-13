---
title: "Service permission matrix"
lang: en
version: development
reviewed: 2026-12-13
---

# Service permission matrix

Global administrative RBAC and per-service membership are separate. A role that
can manage panel users is not a collaborator grant. Service owners and permitted
membership managers assign the service rights a collaborator actually needs.

## Read and action boundaries

The keys below come from `SERVICE_PERMISSIONS` in the shared service membership
contract. These describe collaborator grants, not global role permission names.

| Area | Read grant | Additional action or sensitive grant |
| --- | --- | --- |
| Basic identity/process state | `service:view` | No automatic access to other modules |
| Resource observations | `service:resources:view` | Does not change resource limits |
| Allocated network | `service:network:view` | No collaborator grant to change allocated ports/addresses |
| Domains/subdomains | `service:domains:view` | `service:domains:manage`, still limited by administrator policy |
| General settings | `service:settings:view` | `service:settings:update` |
| Service artwork | `service:appearance:view` | `service:appearance:manage` |
| Console | `service:console:view` | `service:console:send` |
| Power controls | `service:view` for overview | `service:power:start`, `service:power:stop`, `service:power:restart` separately |
| Files | `service:files:read` | `service:files:write`; sensitive files additionally require `service:files:secrets` |
| Backups | `service:backups:view` | `service:backups:create`, `service:backups:download`, `service:backups:restore`, `service:backups:delete` separately |
| Environment | `service:environment:view` | `service:environment:manage`; read access does not return saved panel secrets as plaintext |
| Software/version | `service:software:view` | `service:software:manage` |
| Collaborators | `service:members:view` | `service:members:manage` |
| Service databases | `service:databases:view` | `service:databases:manage`; reading credentials separately requires `service:databases:credentials` |
| Runtime diagnostics/recovery | `service:operations:view` | `service:operations:manage` |
| SFTP | `service:sftp:connect`, `service:sftp:read` | `service:sftp:write` |
| Schedules | `service:schedules:view` | `service:schedules:manage` |
| Minecraft players | `service:minecraft:players:view` | `service:minecraft:moderate`, `service:minecraft:op`, `service:minecraft:teleport`, `service:minecraft:gameplay`, `service:minecraft:give` separately |
| Minecraft worlds | `service:minecraft:worlds:view` | `service:minecraft:manage`; deletion separately requires `service:minecraft:worlds:delete` |
| Minecraft configuration and diagnostics | `service:minecraft:configuration:view`, `service:minecraft:diagnostics:view` | `service:minecraft:manage` |
| Minecraft extensions | `service:minecraft:extensions:view` | `service:minecraft:extensions` |

## Prerequisites and presets

The permission editor adds the required read prerequisites for an action.
For example, console sending requires console viewing; backup restoration
requires backup viewing. Minecraft management requires its world, configuration
and diagnostic reads. SFTP writing requires connection and reading.

Removing a prerequisite removes dependent actions. Adding read prerequisites
does not add secret-reading rights. The observer preset grants only
`service:view`, so locked modules must remain locked rather than loading their data.

| Preset | Intended scope | Important exclusion |
| --- | --- | --- |
| Observer | Basic service view | Console, metrics, files and network are not included |
| Operator | Basic view, console viewing/sending and start/stop/restart | No file access or membership delegation |
| Developer | Basic view, console viewing, file read/write, software read and environment read | No secret access or membership delegation |

## Verification

After changing membership, verify the collaborator's effective access with that
account. Check direct URLs as well as navigation: the API is authoritative and
must reject an ungranted operation. A running server, a support role or an open
ticket does not itself grant file or console access.

Plugin temporary consent is separately scoped and expires/revokes according to
its recorded lifecycle. See [collaborators and access](../user/members-databases.md)
and [security settings](security.md).
