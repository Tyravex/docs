---
title: "Move a service between nodes"
lang: en
version: development
reviewed: 2026-12-21
---

# Move a service between nodes

Node migration moves a service's files and administrative node assignment. It is
separate from transferring ownership to another user. It is an administrator
operation requiring `service:read:any` and `service:migrate:any`; the additive
migration grants the new capability only to existing Owner roles by default.

## Requirements

- Apply the reviewed `20261221010000_service_transfers` panel migration.
- Deploy matching agent and workspace-helper builds advertising `service.transfer.v1`
  to both nodes. The panel cannot install this capability into an older agent.
- Use separate Docker engines with the same Linux architecture. A Linux Docker
  engine on Windows Docker Desktop is supported; Windows-native service containers
  and cross-architecture conversion are not supported.
- The destination must permit manual allocation, be connected and have no existing
  state, container, data volume or backup volume for this service.
- For an incoming network service, configure an enabled destination address and a
  compatible port pool. The complete Egg-defined port group must be available.
- Resolve running jobs, file operations, SFTP sessions and software recovery first.
- Provide enough temporary and final disk space on both hosts. Archives are staged
  in addition to the service data. Disk errors stop migration before assignment changes.

Migration copies volumes, not Docker image layers. The configured runtime images
are pulled on the destination. Use reviewed, pinned images when exact runtime
reproducibility is required, and check external database/firewall access from the
new host before starting the workload.

The initial implementation caps each data or backup volume at 64 GiB and uses 4 MiB
chunks. Special files and unsupported links cause the transfer to stop rather than
silently omit service data. Some Python virtual environments contain absolute links;
check those before scheduling a move. This is not a workload conversion or reinstall.

## Review and confirm

Open the installed service's administrative details and choose **Transfer between
nodes**. Select the destination node and address. The preferred port is optional:
preflight first tries to retain the current one and otherwise selects a compatible
free group from the configured pools. Services without incoming ports do not require
an artificial allocation.

Choose whether to copy the backup volume. Copying includes archive backups and
deduplicated repositories with their protected local credentials. A destination that
needs Restic must have the operator-configured binary available. Without this option,
existing backups remain on the source host and are not listed on the destination.

Preflight creates an expiring reviewed plan but does not stop the source, create
destination resources or reserve ports. Confirm within 10 minutes by typing the
exact service name. Confirmation rechecks permissions, revisions and availability.

## Execution and completion

1. Reserve destination ports without releasing source allocations.
2. Create new, transfer-labelled destination resources.
3. Persist a source fence, disable its container restart policy and stop the source.
4. Create immutable archives and stream bounded chunks through the panel's
   authenticated, session-bound agent transport. Secret-bearing payloads are encrypted
   in the command journal and are not returned by the administrative progress API.
5. Verify the archive and restore every requested volume.
6. Create the destination runtime stopped. Atomically update the service node,
   allocations, saved software snapshot, SFTP revocation and DNS reconciliation state.
7. Refresh ownership and require an agent authorization check before activation.
8. Remove temporary staging archives. Mark completion only after these checks succeed.

The destination remains **stopped**. Starting it is a separate action. The original
source container and data are retained, stopped and fenced; they are not automatically
deleted or allowed to restart. Plan any source cleanup as a separate reviewed host
operation. Retained resources also block an immediate move back to that host.

External application databases are not copied. Existing SFTP grants are revoked at
cutover and must be recreated for the destination endpoint. Extra administrator port
reservations outside the Egg-defined group are currently rejected. Managed domains
return to pending reconciliation; externally managed DNS may require manual changes.

## Interruption and cancellation

Progress is durable, including byte offsets. Refreshing the browser does not create
a second operation. An expired worker lease becomes `UNKNOWN` and keeps the service
and destination allocations reserved. It is never blindly requeued.

An administrator may explicitly reconcile and resume. The panel consults the agent's
durable receipt before retransmission. An unfinished data step may remain uncertain:
before cutover, cancel and retain the original source instead of forcing another copy.
Cleanup is idempotent and deletes only destination or staging resources with the exact
transfer label. It never deletes the original source volume. Cancellation does not
automatically start the source.

After assignment changes, cancellation is blocked. Recovery checks the destination's
ownership, stopped state and activation marker and completes activation/cleanup.
It does not automatically switch back or overwrite either volume.

If the original administrator loses permission, another authorized administrator can
take over an uncertain operation. The request is recorded in the administrative audit.

## Validation scope

Automated coverage includes disposable PostgreSQL state/permission/port transactions,
archive and chunk integrity, agent restart fences, receipt replay, foreign resource
protection, and a real Docker copy across isolated resource namespaces. That Docker
test emulates two hosts on one test engine. A staging transfer between two actual
hosts, including their network latency and disk capacity, remains a deployment check.
