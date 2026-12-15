---
title: "Deploy and diagnose the agent"
lang: en
version: development
reviewed: 2026-12-16
---

# Deploy and diagnose the agent

The Go agent is a separate repository and deployment unit. Register the node in the panel, then configure the node ID/token and panel URL on its host. The local diagnostic API uses a different token and accepts loopback listening addresses only.

Enable Docker access and the service executor deliberately. Set services.state_directory to private persistent storage. The Docker endpoint depends on the host: a Unix socket on Linux or the appropriate named pipe on Windows Docker Desktop. Do not expose either publicly.

Agent and Linux workspace/SFTP helpers must match the Docker engine architecture. Updating only the host executable may leave software, Minecraft or file capabilities unavailable. Reconnect and verify advertised capabilities after an approved update.

A connected heartbeat proves transport, not every runtime operation. Check node-assigned services in the panel, resource limits and allocation, installation result and helper diagnostics. Inspect unknown command results before resubmitting mutations.

For service diagnostics/restart policies and SFTP, see the [operator reference](../reference/panel/operations/service-operations-and-sftp.md). For actual configuration keys, use config.example.yml in the agent repository; never publish a populated config.yml.

## Configuration checklist

Use the [owning example](https://github.com/Tyravex/agent/blob/main/config.example.yml)
and the parser from the same agent revision. Do not copy real values into an issue.

| Key | Purpose | Check |
| --- | --- | --- |
| panel.url | Panel origin for authenticated transport | Correct target and trusted TLS chain |
| panel.ca_file | Optional private CA certificate | Keep hostname/chain verification enabled |
| node.id / node.token | Registered node credentials | Must match the intended panel node |
| heartbeat.interval | Example: 30s | Observation cadence, not execution permission |
| docker.enabled / docker.host | Engine access | Host socket/pipe and agent account permissions |
| api.listen / api.token | Separate local diagnostic API | Loopback only; token independent from node.token |
| services.enabled | Enables service execution when configured | Off in the example; coordinate with panel command dispatch |
| services.state_directory | Private persistent execution state | Preserve across agent restarts and upgrades |

The compiled host binary provides version inspection without starting the service
executor:

```sh
tyravex-agent version --json
```

On Windows, invoke the corresponding executable from its actual location. This
reports that binary's build, not the version of a different running process or
the Linux helper images. Check the active process and advertised capabilities too.
For unavailable workspace or console operations, see
[Troubleshooting](../troubleshooting/index.md).

## Release archives and build identity

The reviewed release workflow injects internal/buildinfo identity and verifies a
native executable before publication. Linux archives include tyravex-workspace-linux-ARCH
and tyravex-sftp-linux-ARCH for the selected architecture. Keep the workspace
helper beside the agent or select its absolute path through TYRAVEX_WORKSPACE_HELPER.
Optional SFTP needs TYRAVEX_SFTP_HELPER and the configured protected host key.

A Windows host still uses Linux helpers inside Docker Desktop. Download the
corresponding Linux helpers for the engine architecture; do not use a Windows
executable as a container helper. Local cross-build checks do not replace ARM64
runtime acceptance. Current development binaries must not be relabeled as stable
by changing a filename. Rebuild accepted tagged source and verify version --json.
