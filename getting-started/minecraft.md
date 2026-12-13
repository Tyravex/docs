---
title: "Run your first Minecraft service"
lang: en
version: development
reviewed: 2026-12-13
---

# Run your first Minecraft service

This procedure uses the supported Minecraft Java Vanilla installer. An enabled
Egg, an installed environment and a running game process are separate states.

## Administrator preparation

1. Complete panel setup and connect a node with service installation, workspace
   and Minecraft capabilities. Check the actual agent and helper versions.
2. In the Egg catalog, import or update `tyravex.minecraft.java.vanilla`, then
   enable it. Egg version `1.2.0` is a definition version, not a game version.
3. Configure an address and an available TCP port on the node. Assign the required
   allocation to this service; do not reuse an occupied port.
4. Create a game service with an owner, this node, the Vanilla Egg and suitable
   RAM, CPU and disk limits. The limits must cover the selected game version,
   world and intended player count; no single minimum suits every release.

See [network allocation](../administration/network.md) and
[requirements](../installation/requirements.md).

## Owner configuration and installation

1. Open the service configuration and select an available Minecraft version.
   Administrators control the versions offered by the Egg. Use the compatible
   Java runtime selected by the supported provisioning workflow.
2. Read and explicitly accept the EULA before requesting installation.
3. Check installation readiness. Resolve the specific missing requirement before
   submitting a job; do not repeatedly click Install after a lost response.
4. Start installation and inspect its recorded result. If it is unknown or
   recovery is required, use the existing operation history and recovery flow.
5. After successful installation, start the service and inspect the console.
   Connect using the assigned service endpoint. A running process alone does
   not prove the firewall, NAT or DNS allows external connections.

## Verify and maintain

The overview can show player counts and resource observations when permitted.
Configure private Minecraft controls in Diagnostics if console commands or player
actions require them. Do not expose RCON publicly to make those actions work.

Use the Minecraft configuration and MOTD/icon pages for their respective settings.
The assigned address and port remain panel-controlled after a save. Before
changing a world, engine or game version, create and verify a suitable backup.
Use the version/engine plan rather than replacing managed files blindly.

- [Minecraft tools and software changes](../user/minecraft.md)
- [Collaborator permissions](../administration/permissions.md)
- [Troubleshooting](../troubleshooting/index.md)
