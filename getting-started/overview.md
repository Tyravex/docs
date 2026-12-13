---
title: "Start with Tyravex"
lang: en
version: development
reviewed: 2026-12-13
---

# Start with Tyravex

Tyravex manages game servers, Discord/Telegram bots and other containerized services. The panel authorizes users, stores configuration and coordinates jobs. A separate Go agent executes supported operations on a Docker node.

This documentation covers a development snapshot, not an announced 1.0.0 release. A feature shown in the interface may still require an enabled Egg, database migration, compatible agent/helper and explicit configuration. Read [Versions and compatibility](../versions.md).

## First service checklist

1. Prepare PostgreSQL, Redis and an HTTPS or local development deployment using [Installation](../installation/index.md).
2. Complete [first-run setup](../installation/setup.md) and create the Owner account.
3. Add a location and node, deploy the [agent](../agent/index.md), and check its actual connection and capabilities.
4. Import and enable an [Egg](../administration/eggs.md).
5. Assign an owner, node, resource limits and the required network allocation. Game servers need the required addresses/ports; an outbound-only bot may not.
6. Configure the service source and variables. Install it, inspect the result, then start the application separately.

Installation readiness and process status are different. A ready environment does not prove that a bot logged in to Discord/Telegram or that a game server accepts connections.

## Guided examples

- [First Minecraft service](minecraft.md)
- [First Discord bot](discord.md)
- [First Telegram bot](telegram.md)

Check [requirements](../installation/requirements.md) before deployment and use
[troubleshooting](../troubleshooting/index.md) for a blocked step.
