---
title: "Dedicated game servers"
lang: en
version: development
reviewed: 2026-12-29
---

# Dedicated game servers

Install the matching official Egg and enable it before assigning it to a service. The node agent must advertise the game's capability; an older agent remains blocked rather than executing an unsupported recipe. These recipes use Linux amd64 containers on Linux or Docker Desktop.

## Hytale

Choose the release channel in the service installation settings. The owner connects their own Hytale account twice: **Download game files** and **Authenticate the server**. Open the provider website and enter each displayed device code; select a profile after server authorization. Tyravex never asks for a Hytale password. Provider entitlement and account limits still apply.

The panel keeps refresh credentials encrypted and sends only bounded installer/game tokens to the assigned agent session. Disconnect removes the saved grant from Tyravex; it does not stop or revoke an already running game session. A new owner must authorize their own account. Automatic Docker cold restarts are disabled for Hytale: a fresh start through the panel obtains new game-session tokens.

The recipe requires at least 4096 MiB RAM, 16384 MiB disk and `service.hytale.v1`. The assigned host UDP port maps to internal QUIC port 5520. DNS-only A/AAAA and `_hytale._udp` SRV are supported. Larger packages require room for both the downloaded archive and extraction.

## 7 Days to Die

Configure the server name, save name, world, player limit, Steam branch and optional server password. The official dedicated-server application is downloaded anonymously with SteamCMD (App ID 294420). The recipe requires at least 8192 MiB RAM, 20480 MiB disk and `service.steamcmd.sevendaystodie.v1`.

The panel reserves a complete group: TCP 26900 and UDP 26900-26903 internally, mapped to the assigned public base port. The private control listener is not published. User-supplied configuration cannot change the allocated port through this form.

Game settings are written to `tyravex-serverconfig.xml`; saves stay under `project/userdata`. Console commands use private container-loopback control. Stop sends `shutdown` and waits for the game to save and exit. Force termination remains an explicit separate action.

## Installation and updates

Saving a Hytale channel or Steam branch changes the next installation choice; it does not download new binaries or modify a running service. Keep a verified backup and use a supported, reviewed update/reinstall plan before replacing existing game files. First-install recovery never deletes existing worlds automatically.

See [service controls](./services), [files and console](./files-console), and [backups](./backups-schedules).

## Epic availability and Steam-only mode

Epic Online Services is enabled by default. If Epic refuses a new server identity (`NoLoginTicket` / `OperationWillRetry`), reinstalling does not repair the provider outage. The owner can explicitly select **Steam only** in the game settings and restart. This disables Epic authentication, console crossplay and Easy Anti-Cheat; keep a backup before switching because player identities may differ. Tyravex never switches authentication modes automatically.

## America's Army: Proving Grounds

The native Linux recipe installs Steam dedicated-server App ID 203300 anonymously.
It requires 2048 MiB RAM, 4096 MiB disk and the agent capability
`service.steamcmd.americas-army-proving-grounds.v1`. The panel reserves three
consecutive UDP ports (game, authentication and query); internal ports match the
allocated host ports. Users may change the server name but cannot override ports.

Files persist in the service volume. A normal stop sends SIGINT and waits up to
120 seconds without implicitly killing a saving process. Console output is
available; interactive commands are not supported. Installation, map loading,
port publication, stop and restart were tested on isolated resources. Player
connectivity and public discovery require a test on the target network.

## Colony Survival

Install the official native Linux Egg for Steam App ID 748090. The agent must advertise `service.steamcmd.colony-survival.v1`. Minimum resources are 2048 MiB RAM and 4096 MiB disk. Two consecutive UDP ports are managed by the panel. The server name and player limit are editable. The initial world is Tyravex.

Isolated installation, server startup, published bindings, graceful stop and restart passed. Interactive input is not implemented for this recipe; output is available in the console. Player joins and public discovery require a separate target-network acceptance test.

## Avorion

Install the official native Linux Egg for Steam App ID 565060. The agent must advertise `service.steamcmd.avorion.v1`. Minimum resources are 2048 MiB RAM and 4096 MiB disk. The panel reserves the TCP gameplay binding and four UDP bindings. The galaxy persists under `project/galaxy/Tyravex`. Configure the administrator Steam ID through the game settings before opening access to players.

Isolated installation, server startup, published bindings, graceful stop and restart passed. Interactive input is not implemented for this recipe; output is available in the console. Player joins and public discovery require a separate target-network acceptance test.

## Barotrauma

Install the official native Linux Egg for Steam App ID 1026340. The agent must advertise `service.steamcmd.barotrauma.v1`. Minimum resources are 2048 MiB RAM and 8192 MiB disk. The panel manages two consecutive UDP ports and applies name, player limit and password settings to `serversettings.xml` at each start. Unrelated game settings are preserved. Files use mode 0600; symlinks, oversized XML and DTD/entity declarations are rejected. Set and clear the protected password through the panel. Direct edits to managed fields are replaced on the next start.

Isolated installation, server startup, published bindings, graceful stop and restart passed. Interactive input is not implemented for this recipe; output is available in the console. Player joins and public discovery require a separate target-network acceptance test.

## Blocked candidates

Banana Shooter is not an installable catalog entry. A real anonymous SteamCMD
attempt for App ID 2406780 failed with `No subscription`. Its candidate and
banner are retained under `drafts/games/banana-shooter` in the Eggs repository.
An officially supported authorization/distribution method and full native
acceptance are required before it can become available. Public listing also
requires the owner's game-server login token. Never share credentials in logs.

Wine/Proton-only game servers are excluded from this native Linux catalog
expansion. An uploaded banner does not by itself establish server support.

## Palworld

The original native Linux Egg installs Steam App ID 2394010 and requires
`service.steamcmd.palworld.v1`, at least 8192 MiB RAM and 16384 MiB disk.
The panel manages the gameplay UDP port. The server name and player limit
(up to 32) are applied on startup. Save files persist under `project/Pal/Saved`.

Isolated installation, actual startup, the assigned UDP socket, graceful stop
and a fresh restart passed. The default configuration is for direct-IP access;
public community listing and client joins need separate network acceptance.
RCON and remote administration ports are not exposed by this recipe.

## Craftopia draft

Craftopia is deliberately absent from the installable catalog and agent
capabilities. Steam App ID 1670340 installs natively and the server process
opens its managed UDP port, but the isolated acceptance window did not produce
a nonempty world save. This does not establish that the game is unusable:
licensed-client join, save, stop and rejoin tests are still required.
The original candidate and both banner variants remain in
`drafts/games/craftopia` in the Eggs repository. Do not equate a listening socket
or a banner with successful world-persistence acceptance.

## Counter-Strike 1.6

Steam App ID 90 installs the official native server. The agent must advertise `service.steamcmd.counter-strike-1-6-vanilla.v1`. Minimum resources are 512 MiB RAM and 4096 MiB disk. The panel assigns its UDP gameplay/query port; TCP RCON and SourceTV are not published. Application stdin is supported, and normal stop uses the fixed `quit` command without implicit SIGKILL.

Actual installation, startup, assigned socket, normal stop and a fresh restart passed on isolated resources. Game clients, public discovery and your external firewall remain separate acceptance checks. Official Steam authentication remains enabled.

## Counter-Strike: Source

Steam App ID 232330 installs the official native server. The agent must advertise `service.steamcmd.counter-strike-source.v1`. Minimum resources are 1024 MiB RAM and 6144 MiB disk. The panel assigns its UDP gameplay/query port; TCP RCON and SourceTV are not published. Application stdin is supported, and normal stop uses the fixed `quit` command without implicit SIGKILL.

Actual installation, startup, assigned socket, normal stop and a fresh restart passed on isolated resources. Game clients, public discovery and your external firewall remain separate acceptance checks. Official Steam authentication remains enabled.

The Source recipe uses the current native 64-bit server and a pseudo-terminal. The runtime keeps a private machine identity in the persistent service volume, distinct from other services. Configure the owner's Steam game-server login token in the game configuration if public listing requires it. Never paste that token into support logs.

## Arma Reforger

Steam App ID 1874900 installs the native Linux server. It requires capability
`service.steamcmd.arma-reforger.v1`, at least 4096 MiB RAM and 16384 MiB disk.
The panel assigns gameplay and A2S query UDP ports as one identity-mapped group.
RCON is not exposed. The managed file is `project/config.json`, and persistent
profiles are stored under `project/profile`.

The initial scenario is the official Everon Conflict campaign. New servers are
unlisted by default. Change server visibility and administrator identities in
the game configuration before opening a public service. The panel reapplies
its ports, server name, player limit and join password on the next start while
preserving unrelated JSON options. Ambiguous or unsafe files are refused.

Real acceptance used a valid A2S response instead of a stale startup log message.
Installation, startup, socket binding, normal stop and a fresh restart passed.
Vendor asset warnings appeared during loading; client joins and actual player
progress still need target-host acceptance. See the
[catalog review](../developers/game-catalog-review.md) for blocked candidates.

## Core Keeper draft

Core Keeper remains unavailable in the installable catalog. Its native server
installed, created a session and opened the assigned port, but normal shutdown
did not complete within 120 seconds. Several isolated launcher, display and
library variants were tested. A forced test cleanup is not accepted as a safe
production stop. Verify world saving and graceful shutdown before enabling it.
