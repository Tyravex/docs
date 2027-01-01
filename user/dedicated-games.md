---
title: "Dedicated game servers"
lang: en
version: development
reviewed: 2026-12-31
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

## Fistful of Frags

The original Egg uses Steam application 295230 and the current native 64-bit
Source dedicated server. Capability `service.steamcmd.fistful-of-frags.v1`,
1024 MiB RAM and 6144 MiB disk are required. The panel assigns one gameplay/query
UDP port. Startup uses the reviewed `fof_revenge` map; RCON is not published.
Normal stop sends `quit` over the private container console. Actual installation,
Steam/VAC startup, game socket, Docker mapping, normal stop and a fresh restart
passed. Player joins and public discovery remain target-network checks.

## Citadel: Forged with Fire

Steam application 489650 requires capability `service.steamcmd.citadel-forged-with-fire.v1`,
2048 MiB RAM and 4096 MiB disk. Gameplay and query UDP allocations are assigned
atomically by the panel. Game settings live in `Citadel/Saved/Config/LinuxServer`.
The agent preserves owner settings while enforcing its ports and replacing an
empty or publicly known factory administrator password with a private random
value. Never publish that credential in logs or support messages.

Unreal INI section names retain their canonical spelling; unrelated owner
sections remain unchanged. Ambiguous case-variant sections, inherited DEFAULT
values, unsafe filesystem links, FIFOs and oversized files are refused. Writes
are atomic with private permissions. A full real lifecycle with A2S and measured
disk usage passed again after the section-spelling correction. In-game admin
login, player joins and world progression need separate client acceptance.

## Additional blocked candidates

BATTALION: Legacy and Astro Colony remain original drafts outside the installable
catalog. See the [catalog review](../developers/game-catalog-review.md) for the
specific observed blockers and acceptance still needed. Their banners are not
evidence of supported installation.

## Don't Starve Together

The original single-Master Egg uses Steam application 343050, 2048 MiB RAM,
8192 MiB disk and capability `service.steamcmd.dont-starve-together.v1`. Caves
and multiple shards are outside this recipe's lifecycle. Local/offline mode is
the default. It requires a primary UDP port in **10998–11018** and reserves
the following two UDP ports for Steam authentication and master traffic. The
administrator must provide complete pool coverage. The recipe retains this
primary range in both modes because offline DST otherwise silently uses 10999.

The owner may disable local mode and provide their own Klei cluster token.
Missing online credentials and malformed token values are refused. The panel
returns only secret-presence flags, never the token value; replacement and
removal are explicit. The agent writes the token to a private atomic file,
not process arguments. Managed INI fields preserve unrelated owner rules.

Configuration and worlds persist in
`project/storage/DoNotStarveTogether/Tyravex`. Normal stop sends the fixed
application command `c_shutdown()` through private container stdin and waits
without an implicit forced kill. A real offline installation, world session,
correct game socket, Docker bindings, normal stop and fresh restart passed.
The runtime includes the required Ubuntu GnuTLS libcurl ABI. Online account
authorization, player joins and multiplayer progression need separate owner
and target-network acceptance; the offline test does not prove those paths.

## Archean

The original native Linux Egg uses Steam application 3557220, 8192 MiB RAM,
8192 MiB disk and capability `service.steamcmd.archean.v1`. The panel reserves
TCP and UDP on the same primary number. The protected configuration is
`project/Archean-data/server/server.ini`; worlds remain in the game's persistent
data directory. Managed port, name, password and player limit are reapplied at
start. An existing owner's visibility, world and unrelated rules are preserved.
New servers are unlisted but accept direct connections; configure a join password
before opening access. Mods remain a separate integration.

Actual installation, both gameplay sockets, identity-mapped Docker bindings,
normal SIGINT shutdown and a fresh restart passed on isolated resources. Vendor
installer wrappers are not used. Player joins and actual world progression need
separate target-network acceptance.


## AssaultCube

The original Egg installs the reviewed official Linux amd64 archive for 1.3.0.2.
It requires `service.native-archive.assaultcube.v1`, 512 MiB RAM and 1024 MiB disk.
The panel allocates a consecutive UDP game/query pair; the game uses the assigned
identity ports. Server name and the 1–16 player limit are editable.

Local-only mode is enabled by default. To request public discovery, generate your
own server authentication key using the official client (`authkey new server`),
enter it in the protected game settings and disable local-only mode. Do not send
the key in support messages. Saved keys stay hidden; the form can replace or
explicitly remove them. Tyravex stores private launch parameters outside project
files. Removing the key requires local-only mode. Ports remain administrator-owned.

The archive's exact size and SHA-256 are checked before safe extraction. This
recipe installs only into an empty project and preserves vendor license files.
It does not run shell scripts supplied inside the archive. Existing worlds are
never silently removed to make first installation succeed.

Actual isolated installation, both UDP listeners, published bindings, normal stop
and a fresh restart passed. Console output is available; interactive input,
public master-server discovery and real client joins are not claimed as tested.


## DDraceNetwork (DDNet)

The accepted native archive Egg installs official DDNet 20.3 and requires
`service.native-archive.ddnet.v1`, 512 MiB RAM and 1024 MiB disk. The panel assigns
one UDP port. The client LAN browser only scans 8303–8310; direct connections
can use another allocated port. Local-only mode disables public registration
but is not a firewall. Public discovery needs target-network acceptance.

Names and player limits are editable. The initial map is Tutorial; owner
`autoexec_server.cfg` may select another installed map before managed settings
are reapplied. Ranks, maps and owner configuration persist in
`project/DDNet-20.3-linux_x86_64/userdata`. Back up this directory before updates.
First installation refuses to overwrite a populated project.

RCON passwords remain protected. Setting an empty value uses a separate generated
private credential that persists across restarts without being printed. Clearing
a custom password returns to that separate generated key. Private configuration
is outside editable project files and absent from launch arguments.

Actual installation, the assigned UDP listener, Docker mapping, normal stop and
fresh restart passed, including a dummy-password log check. Real players, rank
progression and public discovery are not claimed as tested. Both supplied DDNet
and DDRaceNetwork banners are available as variants of one Egg. The earlier
rejected Steam installation remains historical evidence, not the current route.


## Factorio Headless

The original Tyravex native archive Egg for official Factorio Headless 2.1.28,
Linux amd64. Requires `service.native-archive.factorio.v1`, 2048 MiB RAM and
2048 MiB disk. The reviewed 62,999,124-byte official XZ archive, versioned URL
and provider-published SHA-256 are fixed in the panel and agent. No mutable
latest-version URL, external installer script or Steam account is used.

The panel assigns one identity-mapped UDP game port. Server name, player limit
(1–128) and optional game password are editable. Public discovery is disabled
by default. To enable it, enter your own Factorio username and authentication
token and disable local-only mode. This controls discovery, not the firewall.
Player account verification stays enabled. Tokens/passwords are stored in
private 0600 configuration outside the editable project, absent from process
arguments. This Egg does not request your Factorio account password.

Saves and mods persist under `project/factorio/userdata`. When there is no
save, the reviewed vendor binary creates one basic-game world. Creation uses
an owned temporary name and atomic no-overwrite publication. Existing worlds
and custom mod lists remain intact. Later starts load the latest save. Empty,
special or linked save paths are rejected rather than overwritten. New default
mod lists enable the base game and disable bundled expansion mods; owners can
change their mod list separately. No automatic mod download/update is claimed.

Private settings enable server autosaves every ten minutes with three slots,
pause when empty, verify player accounts and restrict commands to administrators.
RCON is not exposed. Normal stop uses SIGINT and waits up to 120 seconds for
saving; forced termination is never an implicit fallback. Console output is
available; interactive input is not enabled by this recipe.

Actual isolated installation, creation of a nonempty save, game UDP listener,
Docker mapping, graceful stop and fresh restart passed. Separate tests check
preservation of an existing world/mod list, private credentials, atomic save
publication and linked-file rejection. Real player progress and public listings
still need target-network acceptance. Preserve backups before software changes.
Vendor licenses remain installed; this repository does not redistribute game
binaries or copy third-party installers.

Official references:
- https://factorio.com/download
- https://factorio.com/download/sha256sums/
- https://wiki.factorio.com/Multiplayer
- https://wiki.factorio.com/Command_line_parameters


## Half-Life 2: Deathmatch

Original Tyravex Egg for the official Linux dedicated server installed
anonymously with SteamCMD App ID 232370. No client files, Windows emulation,
third-party launch scripts or alternate account credentials are required.
Requires the matching `service.steamcmd.half-life-2-deathmatch.v1` capability,
1024 MiB RAM and 4096 MiB disk. The reviewed public server currently supplies
the native `srcds_linux` executable; do not substitute a client executable.

The panel owns the identity-mapped UDP game port. The initial map is
`dm_lockdown`, with 16 players by default and a validated range of 1–32.
Game configuration and custom content persist in the project volume.
Keep backups before changing game files. Steam/VAC protections remain intact.
No RCON port or password is exposed by this recipe.

Application console input is supported through the private Docker stdin
stream. Normal stop sends the fixed `quit` command and waits up to 120 seconds;
there is no implicit SIGKILL fallback. Console commands execute inside the
application, not a host shell.

Actual isolated installation, correct game UDP listener and Docker binding,
normal shutdown and fresh restart passed. The observed transfer was
520,493,751 bytes. Player joins, custom content and public server discovery
still require target-network acceptance. Vendor licenses remain installed;
the Egg repository does not redistribute the game or copy external installers.

Technical references:
- https://help.steampowered.com/en/faqs/view/2B50-8743-E760-1955
- https://developer.valvesoftware.com/wiki/Half-Life_2:_Deathmatch_Dedicated_Server


## KissMP Server

Original Tyravex native Linux amd64 Egg for KissMP 0.8.0, a BeamNG.drive
multiplayer server. Requires `service.native-archive.kissmp.v1`, 512 MiB RAM
and 1024 MiB disk. The official GitHub ZIP URL, exact 23,342,449-byte length,
SHA-256, entry count and expanded-size limits are compiled into panel and agent.
No mutable latest URL or remotely supplied installer is executed.

The upstream release contains several platforms. Tyravex executes only the
reviewed `linux/kissmp-server`; archive scripts and other platform binaries
receive no executable permission and are not launched. Vendor license files
remain installed. The original ZIP extractor rejects links, special entries,
unsafe/duplicate paths, encrypted/unsupported entries, CRC failures, truncation
and oversized expansion before the private staging tree becomes the project.

The panel assigns one identity-mapped UDP game port (default 3698). Owners can
change the display name and player limit (1–32). `project/linux/config.json`
retains owner map, description, mods, identifier and other settings. The panel
rewrites its allocated port, name, player limit, listing mode and disabled UPnP
at each start, through a bounded atomic 0600 write. Invalid, duplicate-key,
oversized or linked configuration is rejected without replacing the file.

Public discovery is disabled by default. Disabling local-only mode opts into
the upstream master listing; this does not configure a firewall or guarantee
public reachability. No additional public RCON, bridge or administration port
is exposed by this recipe. Use the official GitHub project for documentation;
the old project website is not a trusted artifact source in this recipe.

Players need BeamNG.drive and the matching KissMP client mod/bridge on their
own computer. This Egg does not install a desktop game client or bypass game
ownership. Console output is available. Interactive console input is disabled:
upstream stdin is a scripting hook, not a built-in administrative command set.
Docker init forwards SIGTERM to the native server and reaps children; normal
stop waits up to 60 seconds without an implicit forced-kill fallback.

Actual isolated artifact download, install, startup readiness, UDP listener,
Docker mapping, stop and fresh restart passed. Separate tests cover ZIP attack
fixtures, configuration preservation and port enforcement. Real BeamNG client
joins, map/mod behavior and public master-listing visibility still require
acceptance on the target network; lifecycle success does not claim those tests.
Existing services and their data were not changed during verification.

Official technical references:
- https://github.com/TheHellBox/KISS-multiplayer/releases/tag/v0.8.0
- https://github.com/TheHellBox/KISS-multiplayer/blob/v0.8.0/docs/src/srv_hosting/hosting.md
- https://github.com/TheHellBox/KISS-multiplayer/blob/v0.8.0/kissmp-server/src/config.rs


## Cuberite

Original Tyravex native Linux amd64 Egg for official Cuberite build 445.
The immutable build URL, 4,964,571-byte GZIP archive and reviewed SHA-256 are
pinned in panel and agent. Requires 1024 MiB RAM/disk and
`service.native-archive.cuberite.v1`. No vendor installation script is run.
The common extractor preserves vendor licenses and rejects links, special
entries, unsafe/duplicate paths, oversized output and truncated/invalid GZIP.

Cuberite is a C++ server for Minecraft Java clients 1.8–1.12.2, not a Java
server executable. It uses Lua plugins. This Egg does not advertise Java
Minecraft Tools, Paper/Spigot JAR plugins, mod loaders or Java engine switching.
Compatibility with specific plugins and real player progression needs separate
acceptance. Downloading this server does not install a Minecraft client.

The panel assigns one identity-mapped TCP port, default 25565. Display name
and a player limit of 1–100 are configurable. Player authentication remains
enabled. Proxy identity forwarding, RCON, Query and WebAdmin are disabled;
this recipe does not expose their unallocated administrative ports.

`project/settings.ini` and `project/webadmin.ini` are updated through bounded
atomic writes. A separate line-preserving INI transform retains repeated
World/Plugin entries, custom section names and owner comments. Allocated TCP,
name, slots and the security defaults above are re-enforced at each start.
Invalid, ambiguous, oversized or linked files are rejected. Worlds, Lua
plugins, ranks and the rest of the project persist between starts.

The native binary runs in the foreground with detached stdin and unbuffered
stdout. Disk log duplication is disabled; the panel receives console output.
Interactive input is not enabled for this recipe. SIGINT allows normal
world-saving shutdown, with a 120-second limit and no implicit forced kill.

Actual isolated installation, TCP publication, a Minecraft status/ping
exchange reporting the configured slots, nonempty region files after normal
stop and fresh restart passed. Separate configuration tests verify repeated
world entries, owner plugins, enforced ports and disabled administrative
listeners. Client joins and real player saves remain target-network acceptance.
The initial test exposed stdout buffering and delayed region persistence;
both checks were corrected before publication. Existing services were untouched.

Official references:
- https://cuberite.org/
- https://book.cuberite.org/
- https://builds.cuberite.org/job/linux-x86_64/445/

## BeamMP Server

The original BeamMP 3.9.3 native Linux amd64 recipe requires panel
`1.0.0-rc.16` and agent capability `service.native-archive.beammp.v1`.
It is a BeamNG.drive multiplayer server, distinct from KissMP. The compiled
installer verifies a 12,331,560-byte official ELF64 artifact by SHA-256 and
architecture before writing one executable atomically. No remote installation
script is evaluated and no game client is downloaded.

One allocated number is required in both TCP and UDP (default 30814).
The panel enforces the allocation, server name, player/vehicle limits and
private/public mode. Private mode is the default and follows the official
placeholder-key behavior. Public discovery requires the owner's Keymaster key;
its UUID shape is checked locally, but entitlement is still verified by BeamMP.
No real authentication key is needed or used for the isolated private test.

The owner edits map and other settings in `project/ServerConfig.toml`.
At each start a bounded, symlink-rejecting transform creates a protected
working copy at `/app/.native-beammp/ServerConfig.toml` (0600), outside
project file access. BeamMP writes its effective secret only to that copy.
Resources and Lua plugins remain in `project/Resources` across restarts.

The reviewed Docker TTY keeps input available after a console client detaches.
A small original supervisor owns the child input pipe: normal `exit` closes
that pipe so BeamMP can finish naturally. No timeout implicitly sends SIGKILL.
The initial tests exposed Docker's single-use stdin and the vendor console's
shutdown wait; both are covered by repeated-input and lifecycle acceptance.

Real installation, TCP/UDP listeners and identity publication, effective
settings, application `version` response, protected configuration, owner data
retained after normal stop/restart and cleanup passed. Actual player joins,
vehicle synchronization and public-list authentication remain separate
target-network acceptance.

Official references:
- https://github.com/BeamMP/BeamMP-Server/releases/tag/v3.9.3
- https://docs.beammp.dev/en/server-owners/manual.html
- https://docs.beammp.dev/en/server-owners/authkey.html


## CS2D

Requires panel `1.0.0-rc.17` and `service.native-archive.cs2d.v1` on a Linux
amd64 agent. The original 1.0.1.8 recipe independently verifies the dedicated
server and matching base assets. Both packages must pass size/digest checks
and bounded extraction before the project is committed atomically. The
versioned official download page resolves its changing link identifier;
only the exact filename and HTTPS vendor origin are accepted.

One allocated UDP port is required (normally 36963). The vendor `-port` flag
has final precedence. Name, 1–32 slots and private/LAN mode are panel fields;
other maps/rules, Lua, bans and statistics remain in the project. RCON is
separate game configuration; stdin is not advertised as a shell console.

Actual installation, the official application UDP ping, normal SIGINT stop,
fresh restart and persistent owner data passed. Public discovery, custom
scripts and actual clients remain target-network acceptance. The initial
case-sensitive client asset check failed before the atomic install; it was
corrected and the failed download remains in the ledger.

Official references: https://www.cs2d.com/download.php and
https://www.cs2d.com/serverhosting.php.

## GTA Connected

Requires panel `1.0.0-rc.18` and `service.native-archive.gtac.v1`. The original
native Linux 1.7.3 recipe verifies the exact vendor archive before extraction.
Select one supported game, server name, slots and private/public listing.
Allocated UDP gameplay and TCP resource HTTP share one assigned port number
(normally 22000); vendor CLI overrides force the allocation. RCON is disabled.
Owner resources, CVars, XML comments and unrelated rules remain preserved.
Duplicate managed XML nodes, DTD/entity declarations, links and malformed or
oversized XML are rejected without overwriting the source.

Actual installation, both listeners, a real resource HTTP response, normal
SIGINT stop and a fresh restart with persistent owner resources passed. This
is not FiveM or alt:V. Client joins, each game's synchronization, custom scripts
and public discovery require separate target-network/client acceptance.

References: https://gtaconnected.com/downloads/ and
https://wiki.gtaconnected.com/LinuxServer.

## Mindustry

Requires panel `1.0.0-rc.19` and `service.native-archive.mindustry.v1`. The
original 160.9 headless recipe pins the official JAR and Java 21 environment.
Allocated TCP and UDP share the assigned port, conventionally 6567. Configure
name and 1–256 slots; commas and control characters are rejected in names.

The first start hosts a default survival map. Normal stop and console `exit`
first save `config/saves/tyravex.msav`, then wait for the application's save
acknowledgement and a fresh regular world file. The next process loads this
slot. A corrupt existing world is preserved for recovery rather than silently
replaced. Autosave runs every 300 seconds. Save failure leaves the process
running for recovery; explicit Kill, power loss and host failure bypass final
save protection. Keep service backups.

Valid unrelated settings records, maps, mods and player data persist. The
launcher disables owner `startCommands`, reapplies allocation and sanitizes
the settings fallback. Unknown/corrupt formats, links, duplicate keys and
oversized/compression-bomb settings are rejected. The initial settings limit
is 128 KiB. No Java object deserialization or remote installer scripts run.

Isolated acceptance covers actual verified installation, both listeners,
application version/status input, normal save-before-exit and a fresh saved-world
restart. Client joins, public reachability and third-party mods remain separate
acceptance. A headless dumb-terminal warning does not disable application input.

References: https://github.com/Anuken/Mindustry/releases/tag/v160.9 and
https://mindustrygame.github.io/wiki/servers/.

## Limbo Minecraft lobby (ALPHA)

Requires panel `1.0.0-rc.20` and agent capability
`service.native-archive.limbo.v1`. The original recipe pins the provider's
2026.0.6-ALPHA / Minecraft 26.4.1 JAR and Java 21 image. The ALPHA label is
intentional: the provider release is experimental even though the Egg definition
is version 1.0.0. This is a lightweight waiting-room/AFK lobby, not a survival
server, proxy or replacement for the Minecraft engine/version manager.

Allocate one TCP port (conventionally 25565), at least 512 MiB RAM and 512 MiB
disk. Configure the displayed name and 1–256 slots. The launcher reapplies the
allocated address/port and slots to `server.properties`, preserves unrelated
owner options and safely escapes the JSON MOTD. Player IP logging is disabled.
Unsafe links, oversized properties and ambiguous line continuations fail before
overwriting owner configuration. Changes do not add unallocated listeners.

The application's input pipe remains available across console attachments.
Normal stop sends the real `stop` command; no timeout silently becomes Kill.
Actual isolated installation, a real Minecraft status/ping exchange, allocated
TCP, normal stop, a fresh restart, retained owner data and port reapplication
passed. Client joins, proxy forwarding, custom schematics and public network
reachability remain separate acceptance.

The provider Jenkins API returned 403 during review. The installer instead pins
the exact official Modrinth asset, byte length, digest and JAR entrypoint; it
does not execute a third-party installation script or resolve a mutable latest
download during service installation.

References: https://github.com/LOOHP/Limbo and
https://modrinth.com/project/limbo-server.

## Among Us - Impostor

Requires panel `1.0.0-rc.21`, agent capability
`service.native-archive.impostor.v1` and native Linux amd64. The original recipe
pins official Impostor 1.10.10 and Microsoft ASP.NET Core 10.0.16. Both archive
and runtime are verified before bounded extraction; no remote installer runs.

Assign the same port number in UDP and TCP (conventionally 22023), at least
512 MiB RAM and 512 MiB disk. Matchmaking automatically advertises the IPv4
configured by the administrator for the allocated node address. Set a concrete
IPv4 instead of a wildcard bind or unresolved hostname. Local loopback works
for diagnostics only. Ports and advertised IPv4 are reapplied before every start;
other valid config.json options, anti-cheat settings and plugins are preserved.
Ambiguous/flattened keys, extra Kestrel listeners, links and oversized JSON fail
without overwriting owner configuration. Transfer plans bind the target IPv4 and
reject cutover if it changes.

Modern Among Us clients also require an external HTTPS matchmaking reverse proxy
and a client region file. This Egg does not create certificates or host proxy
configuration. Restrict the allocated TCP origin to your proxy where appropriate;
UDP carries game traffic directly. Follow the provider's
[HTTP instructions](https://github.com/Impostor/Impostor/blob/v1.10.10/docs/Http-server.md)
and [region generator](https://impostor.github.io/Impostor/).

Normal stop uses SIGINT and waits without implicit Kill. Console stdin is not
advertised. Actual isolated installation, real HTTP/matchmaking responses with
allocated address/port, both listeners, normal exit, retained owner data and a
fresh restart passed. Real client joins, third-party mods and public HTTPS/network
reachability remain separate deployment acceptance. No Among Us client/game
assets or secrets were downloaded for these tests.

## open.mp for GTA San Andreas

Requires panel 1.0.0-rc.23 and agent 0.5.0-rc.12 with capability
`service.native-archive.openmp.v1`. Assign one UDP port, conventionally 7777,
256 MiB RAM and 512 MiB disk. Official open.mp 1.6.7.3218 uses native i386 code
inside the reviewed Linux amd64 compatibility runtime. Pawn scripts and valid
JSON gameplay settings persist; the assigned bind/port, name and slots are
reapplied at each start. Convert a competing legacy `Server/server.cfg` to
`Server/config.json` before starting. Network RCON and custom-model HTTP remain
disabled. The panel's authenticated application stdin supports commands and
clean stop. Third-party plugins depending on dynamic OpenSSL need separate
review. LAN_ONLY controls listing, not firewall access. Real UDP, console,
normal exit and restart persistence passed; public player joins remain a
deployment check.

## Luanti / Minetest Game

Requires panel 1.0.0-rc.24 and agent 0.5.0-rc.13 with capability
`service.native-archive.luanti.v1`. Assign one UDP port, conventionally 30000,
256 MiB RAM and 512 MiB disk. The engine is the ROllerozxa 5.18.0 headless build
linked by official Luanti documentation; official Minetest Game is separately
pinned. No client is installed. This is Luanti/Minetest, not Minecraft Java.

The first installation leaves the service stopped. Configure its name, slots
and LAN_ONLY listing policy, then start it. Worlds, player databases, owner
mods and simple `luanti/minetest.conf` settings persist. Managed network fields
always follow the administrator's allocation; complex nested/multiline settings
require explicit conversion. Do not disable the application's Lua sandbox.
The console shows logs; interactive ncurses commands are not enabled. Normal
stop uses SIGINT and waits up to 30 seconds. Local UDP/world/restart acceptance
passed; public client access and additional mods need deployment verification.

## Minecraft Java: Quilt

Enable the official Quilt Egg, assign it to the service, choose a supported Minecraft version and accept the Minecraft EULA. The node needs agent **0.5.0-rc.14** with `service.minecraft.quilt.v1`; the panel needs **1.0.0-rc.25**. The official installer is verified before execution and installation leaves the server stopped. The administrator assigns the TCP endpoint; editing game properties does not change the allocation.

The extension browser offers Quilt-compatible **mods**. Do not assume every Fabric mod is compatible. Quilt modpacks are not available in this first contract. Worlds, owner files, mods and settings persist across normal restarts. Changing a version uses the existing preview, backup and approval workflow; automatic conversion of modded worlds between engines remains restricted.

Normal stop sends Minecraft's `stop` command and waits for the save to finish. A timeout does not silently kill the process. Docker cold auto-restart is disabled for Quilt, while controlled panel restarts remain available. Full contract and tested versions: [Minecraft Java - Quilt](https://github.com/Tyravex/tyravex-eggs/tree/main/eggs-v2/games/minecraft-java-quilt).

## Folia

Minimum Tyravex Panel: **1.0.0-rc.26**, agent **0.5.0-rc.15** and capability
`service.minecraft.folia.v1`. The official Folia project supplies a stable,
checksum- and size-pinned build; the server does not silently become Paper.
Choose the game version, accept its EULA and use the administrator's TCP
allocation. Installation leaves it stopped. The normal stop command waits for
Folia to save every region and world before exiting. Keep backups before
changing an existing world's software or game version.

Folia is a distinct engine with regionized ticking. Its plugins must explicitly
declare Folia compatibility; this release does not expose the ordinary Paper
extension catalog. Some Minecraft commands (including SaveAll and Restart) are
disabled upstream. Use the panel's lifecycle controls instead. The small test
fixture is a flat world under one CPU / 1536 MiB RAM, not a production sizing
recommendation; upstream recommends a many-core host and explicit thread
tuning for Folia's intended player distribution.

See [Folia administration](https://docs.papermc.io/folia/) and
[upstream limits](https://docs.papermc.io/folia/faq/).

## Rust: Standard and Auto Wipe

Enable Rust Egg 1.0.0 on panel **1.0.0-rc.27** with agent **0.5.0-rc.16**.
Use at least 12 GiB RAM and 25 GiB disk; larger worlds and backup retention
need more space. The administrator assigns a consecutive game/query UDP pair.
WebRCON remains private and Rust+ companion networking is disabled.

Choose Standard or Auto Wipe before first installation. Both use the same
server and persistent data. Auto Wipe selection does not delete anything.
After installation, create an explicit schedule for map only or map plus
blueprints. Review and confirm the scope. Each run stops the server and makes
a fresh verified project backup before removing only the selected saves.
Configuration, administrators, bans, Rust+ identity and unrelated files remain.

Resume after success is optional. Failed or uncertain wipes leave the server
stopped for review, with the safety backup available. Ensure backup slots and
storage capacity remain available. Disable the schedule to stop future runs;
selecting a profile does not override these controls. Staging is not offered
in this release. See [Rust installation and limits](https://github.com/Tyravex/tyravex-eggs/tree/main/eggs-v2/games/rust).

## Cube 2: Sauerbraten

Choose the Sauerbraten Egg on a node advertising its native-archive capability
(panel rc.28 / agent rc.17). Allocate at least **512 MiB RAM** and **3 GiB disk**.
The panel owns UDP game/query ports, normally 28785/28786. LAN_ONLY disables
public-list announcement only; it is not a firewall. Name and slots are
configured in the service. An optional private admin password must contain
16–64 letters, digits or `. _ ~ + / -`.

Simple owner settings and custom maps persist. Complex CubeScript blocks,
aliases, substitutions and foreign exec must be converted explicitly. The
console displays output only. Stop uses SIGINT and shows actual exit 130;
this server does not expose a reviewed save/quit command. Installation does
not start the service or announce it publicly. Real Internet routing, joins
and public discovery should be tested separately on the deployment network.

## Necesse

Use a node advertising `service.steamcmd.necesse.v1` (panel rc.29 /agent rc.18).
Allocate at least 1 GiB RAM and 2 GiB disk; populated worlds may require more.
The panel allocates one game UDP port, normally 14159, and reapplies it at each
start. Extra LAN-discovery sockets are not published. Installation stays stopped.

WORLD_NAME selects or creates a ZIP world. Choose 1–32 ASCII letters/digits,
hyphens or underscores, starting with a letter/digit. A changed name does not
delete the previous world. MAX_PLAYERS accepts 1–32; PAUSE_WHEN_EMPTY defaults
to true. Owner settings, including an optional join password, remain in
cfg/server.cfg. Keep that file and saves/worlds in service backups.

The application console supports players, save and stop without a host shell.
Normal stop must confirm the world was saved; inspect logs if the outcome is
unconfirmed. Three banner images are artwork choices of the same Egg. Public
routing, real player joins and production load need separate deployment checks.

## No More Room in Hell

Choose the Classic Egg on a node advertising its native Steam capability
(panel rc.30 /agent rc.19). Allocate at least 1 GiB RAM and 8 GiB disk; custom
maps and concurrent players may require more. Installation remains stopped.

Choose a reviewed STARTUP_MAP: nmo_ maps use objective mode, nms_ maps survival.
Both are choices of one Egg. MAX_PLAYERS accepts 1–8. LAN_ONLY=1 is local mode;
choose 0 explicitly for online operation and configure your own Steam server
identity if required. The panel allocates game/query UDP. TCP RCON, SourceTV,
fixed LAN discovery and client sockets are not exposed by this recipe.

Use nmrih/cfg/server.cfg for ordinary settings and keep custom maps under
nmrih/maps. Existing service permissions control access to files and application
console. Console input is not a host shell. Stop sends quit and waits for clean
exit. Internet joins, routing and discovery must be validated on the deployment.

## Quake Live

Use panel rc.31 /agent rc.20 with the native Quake Live capability. Start with
at least 512 MiB RAM and 2 GiB disk; Workshop content and production players
need additional resources. Installation remains stopped. One Egg provides
reviewed FFA, Duel, Clan Arena and TDM startup choices, not duplicate services.

SERVER_TYPE=1 is LAN mode; select 2 explicitly for Internet use and verify public
routing and real client joins yourself. The panel assigns gameplay/query UDP.
ZMQ RCON/stats TCP stay disabled and unpublished. Use the service console with
its existing permission checks. Stop sends quit and waits for clean exit.

Ordinary cvars live in baseq3/server.cfg. Managed network/mode/startup fields are
reconciled at each start, while hostname/password and other safe owner settings
survive. Executable config chains/exec/aliases are rejected without overwriting
the file. Keep advanced gameplay in native factory/map-pool files. Back up
owner files before installation updates and preserve upstream notices.

## Garry's Mod

Use panel rc.32 /agent rc.21 with the stable native Sandbox Egg. Allocate at
least 1 GiB RAM and 8 GiB disk for an empty server; add headroom for players
and content. Select gm_construct or gm_flatgrass and 1–32 slots. Installation
remains stopped. Do not expect DarkRP/TTT/Prop Hunt content to be installed.

LAN_ONLY=1 is local mode. For Internet use select 0 and configure your own GSLT
according to Facepunch in garrysmod/cfg/server.cfg. Keep tokens out of support
logs. The panel assigns game/query UDP; TCP RCON and SourceTV stay unpublished.
Use existing service file/console permissions carefully: native console/Lua
commands can access application files. Normal stop sends quit and waits for
clean exit. Back up owner files before reinstallation/Steam validation.

[Official setup and accounts](https://wiki.facepunch.com/gmod/Downloading_a_Dedicated_Server).
Actual public routing, joins, custom add-ons and load require separate deployment tests.

## Left 4 Dead 2

Use panel rc.33 /agent rc.22 and at least 1 GiB RAM /16 GiB disk for an empty
native server, plus player/content headroom. One Egg offers Co-op, Realism
and Versus, with Dead Center or Dark Carnival opening maps. Stock slots are
4 in Co-op/Realism and 8 in Versus; no extra-slot mod is installed.

LAN_ONLY=1 is local mode. Choose 0 deliberately for Internet use and verify
routing and Steam lobby/client behavior separately. The panel assigns game
and query UDP. TCP RCON and SourceTV are unpublished. Use existing file/console
permissions; quit is the normal stop. Owner files persist, but back them up
before Steam validation/reinstallation which can restore vendor files.
Windows files used by Steam's download-platform workaround are never run;
the actual server is verified Linux ELF. No Wine, account secrets or copied
third-party Egg code are included.

## Left 4 Dead

Requires panelrc34 /agentrc23 and at least1GiB RAM /16GiB disk plus content
and player headroom. One original Egg currently offers stock Co-op with No
Mercy or Blood Harvest opening maps. Other modes will be options in this same
Egg only after their compatible maps and runtime behavior are accepted.

LAN_ONLY=1 is local mode. Choose0 deliberately for Internet use and verify
routing, Steam lobbies and authenticated client joins separately. The panel
assigns gameplay/query UDP; TCP-RCON/SourceTV remain unpublished. Native
terminal commands use existing RBAC; quit is the normal stop. Owner files
persist, but back them up before Steam validation/reinstallation which can
restore vendor files. No third-party mods or player-limit override is implicit.

## Project Zomboid

Requires panelrc35 /agentrc24 and4GiB RAM /16GiB disk plus player, world and
backup headroom. One original Egg uses the official stable public Linux
server with bundled Java. Set your own ADMIN_PASSWORD (8–128 UTF-8 bytes)
in the panel before installation. The current game applies it to the admin account at startup, including
existing accounts. A console-side password change can be replaced at the
next start; manage this credential through the panel. WORLD_NAME selects
the saved-world identity, so changing it selects a different world. Back up
data/Server, data/db and data/Saves together before version changes.

The panel assigns both consecutive UDP ports, normally16261/16262. Editing
the INI cannot replace the allocation; UPnP and RCON remain disabled. The
PUBLIC setting controls the in-game list, not Steam integration. Verify
public routing and authenticated game-client joins in your own deployment.
Owner settings and Lua sandbox files persist; no Workshop mod installation
is implicit. Native console supports players, save and quit. Normal stop
waits120s for saved termination; avoid forced kill except for a stuck process.

## RimWorld Together

Use panelrc36 /agentrc25 and the dedicated Together Egg; other RimWorld
multiplayer projects are not interchangeable. Reserve512MiB RAM /1GiB disk
plus player, world and backup headroom. Set your own JOIN_PASSWORD before
installing; it is reapplied at start, separately from player credentials.
The panel assigns TCP25555 or another allocated port. Private profile keeps
public listing, UPnP, telemetry and global market sharing disabled.

Join first with the matching mod and compatible licensed RimWorld game to
initialize the planet before sharing access. Console supports getversion,
list, backup and quit; it also exposes destructive application commands,
so console permissions should be restricted to trusted collaborators.
Owner settings, users/worlds and rotating native backups persist. Verify a
real player join and production resource limits in your own deployment.

## Multi Theft Auto: San Andreas

Use panel RC.37 /agent RC.26 with the native MTA Egg. One service starts
stock play/Freeroam; custom resources and game modes belong in the same Egg.
Reserve512MiB RAM /1GiB disk plus player, resources and backup headroom.
The panel assigns gameplay UDP, HTTP resource TCP at+2 and ASE UDP at+123.
LAN_ONLY disables ASE listing/query, not network access. Default browser
and webadministration resources are not started; no administrator account
or password is supplied. Create your own account through trusted console
access and upstream ACL guidance. Use optional SERVER_PASSWORD in the panel
for private game joins; never type credentials into the console.

Native console uses sver, resource commands and shutdown. Owner XML, ACL,
resource and SQLite data persist. Use Tyravex logs/history: native plaintext
logs are disabled to avoid vendor password output. Back up the full service
before changing resources. Verify a licensed GTA client join, public routing
and production resource limits in your own deployment.

## Clone Hero standalone server

Use panel RC.38 /agent RC.27 and the dedicated server-only Egg. It requires
one UDP port, 512 MiB RAM and 512 MiB disk plus headroom. Up to four players
and four spectators share one lobby. No client, songs, audio or charts are
installed; every player supplies their own lawful local content and matching
client. The first player is host and may configure a password in game;
this initial profile starts without a panel join password. The console is
output-only. Stop ends the temporary lobby using SIGINT (exit130), while
private settings.ini and other owner files persist. Redis and UDP-event
integrations are disabled. Verify client joins and public routing in your
own deployment; isolated acceptance does not claim gameplay load coverage.

## Puck stock service

Select the enabled Puck Egg on panel RC.39 /agent RC.28 or newer. Allocate
512 MiB RAM /1 GiB disk plus headroom, one TCP+UDP identity port (30609 by
default), and working Steam/vendor connectivity. The initial profile uses
the stock public mode, up to12 slots, no mods/voice/password or music library.
PUBLIC=false means unlisted, not access-restricted. The adapter clears an
owner password before startup because the vendor logs config verbatim.
Other owner rules/game-mode JSON remain. Console is output only; normal
Stop sends SIGINT. Verify client joins, public routing and match load in
your own deployment. Back up files before Steam validation/reinstallation.

## PowerNukkitX (Bedrock)

Use panel RC.40 /agent RC.29 or newer and reserve1GiB RAM/1GiB disk plus
world/backup headroom. This is Bedrock1.26.70/protocol2259 via NetherNet,
not Minecraft Java or classic RakNet. TCP signalling and on-demand UDP
media share the assigned port (default19132). Explicitly review the upstream
LGPLv3 software license before setting ACCEPT_LICENSE=true. Own worlds,
player/gameplay settings and private keys/identity.pem persist. Back up the
identity privately. Xbox authentication and auto-save remain enabled;
bStats/Query/external NXS/STUN defaults are disabled. Console supports
list/save-all/stop. Client authentication, public/NAT routing and media
connectivity require deployment tests; no plugins/mods are bundled.

## Insurgency: Sandstorm stock service

Use the enabled Sandstorm Egg with panel RC.41 /agent RC.30 or newer.
Allocate2 GiB RAM /8 GiB disk plus headroom and adjacent UDP game/query
ports (normally27102/27103). First reviewed profile: Farmhouse Checkpoint
Security, 1–8 human slots, no automatic mods, GSLT/stats credentials,
join-password option, RCON or voice. Other gameplay INI fields remain;
repeated array/duplicate keys are rejected instead of silently rewritten.
Normal Stop uses SIGTERM and native match cleanup; console output only.
Keep Steam/vendor connectivity and verify authenticated client joins,
firewall/NAT, listing and player load in your deployment. Back up before
Steam validation or reinstalling. Never re-enable SDK diagnostic payloads
with production credentials merely to obtain verbose logs.

Edit native Unreal INI only while stopped; its shutdown writer can replace
live file edits with the configuration loaded by the current process.

## Operation: Harsh Doorstop stock service

Use the enabled OHD Egg with panel RC.42 /agent RC.31 or newer. Allocate2 GiB RAM /10 GiB disk plus headroom and authoritative adjacent UDP game/query ports, normally7777/7778. First profile: stock AAS Test Map,1–8 slots, native Steam transport. A2S verifies the query endpoint; authenticated client joins, Steam listing, firewall/NAT and player load need deployment checks. A separate direct-IP LAN transport is not included. Names are limited to safe ASCII characters; do not add manual quotes. Owner INI files/arrays are not rewritten; edit only while stopped. No RCON activation, automatic Workshop, join password or client payload. Normal Stop sends SIGTERM and verifies native engine exit143 without OOM or forced kill. Back up before Steam validation/reinstall.

## OpenRA variants

Use the enabled OpenRA Egg with panel RC.43 /agent RC.32 or newer and matching playtest-20261026 clients. GAME_MOD selects ra (Red Alert), cnc (Tiberian Dawn) or d2k (Dune2000); three banners are available without duplicate Eggs. Reserve1GiB RAM/1GiB disk plus headroom, TCP1234 by default. Public discovery is off; unlisted does not mean private. Set an optional constrained12–64-character JOIN_PASSWORD for access control. Private per-mod support data persists across switches and belongs in protected backups. Console is output only. SIGINT130 is a normal process stop, not a persistent-match-save guarantee. Lobby capacity comes from maps. Test real clients/public routing/load in your deployment.

## OpenRCT2 parks

Use the enabled OpenRCT2 Egg with panel RC.44 /agent RC.33 or later. First source compilation takes several minutes; later installations reuse the image. Assign1GiB RAM/1GiB disk plus park/backup headroom and the panel-managed TCP11753 allocation. The initial small upstream test park is only a starter. Normal stopping saves userdata/save/managed.park; upload a compatible own park there while stopped after backup. Save failure leaves the service alive. Console is native commands, without scripting plugins or a shell. Public discovery is off; set a constrained optional JOIN_PASSWORD for privacy. Matching network version is0.5.8-0. Test actual player joins, public routing and loaded parks in deployment.

For OpenRCT2, wait for a command response before sending the next command. Bulk pasted batches are not supported by its upstream line editor. Normal Stop saves and then quits; do not use Kill as a substitute for saving parks.

## ClassiCube /MCGalaxy

Use the ClassiCube-MCGalaxy Egg with panel RC.45 /agent RC.34 or later. This is not a Minecraft Java server. Start with512MiB RAM/512MiB disk plus map/backup headroom and the panel-managed TCP25565 allocation. Valid ClassiCube accounts and the official identity provider are required even when public listing is off or players use LAN. Optionally enable USE_WHITELIST and manage allowed accounts through native commands. WORLD_NAME selects a safe native map filename. Back up the entire stopped service, including levels, properties, ranks and MCGalaxy.db. Normal Stop runs /shutdown1 through native stdin and saves before closing; do not use Kill for normal saving. Test authenticated client joins, routing, public listing and loaded maps in your deployment.

## Just Cause 3 Multiplayer

Requires panel RC.46 /agent RC.35 or later. Start with512MiB RAM/2GiB disk plus package and backup headroom. Default game/query UDP4200/4201 and HTTP TCP4203 are panel-managed. Public listing defaults off; optionally choose a12–64 character safe ASCII JOIN_PASSWORD. The private config preserves description and other owner options. MAX_TICK_RATE10–60 controls the ceiling, not guaranteed performance. Empty packages use chat/freeroam/spawn-menu examples; adding an owner package directory replaces that fallback, so copy needed examples first. Native perf/stats and quit/exit work without a shell. Normal Stop uses quit/EOF and was verified with two exit0 cycles. Back up the entire stopped service. Test real clients, public routing, custom packages and any package-provided persistence before use; standard A2S response was not established in the isolated test.

## Los Angeles Crimes Online

Requires panel RC.47 /agent RC.36. One Egg offers eight stock maps and two banner choices. Start with1GiB RAM/1GiB disk plus data and backup headroom. The panel controls one UDP port(default7777) and reapplies it at startup. Public listing defaults off. Optional administrator code uses12–16digits; RP host password16–64safe ASCII; joining password12–64safe ASCII. Empty administrator/roleplay values generate persistent private credentials in project/.config/unity3d/MA/LAC. No secrets appear in process arguments or printed logs. Console is output only; normal Stop sends SIGINT. Back up the entire stopped service. Real authenticated clients, public routing, custom maps, roleplay-account persistence and capacity need deployment tests.

## Nuclear Option

Requires panel RC.48 /agent RC.37. Start with2GiB RAM/4GiB disk plus mission and backup headroom; idle measurements are not capacity guarantees. MAX_PLAYERS1-16; FPS_LIMIT10-60/default30. The panel assigns adjacent UDP7777/7778 and enforces both in private DedicatedServerConfig.json. Public listing defaults off; optional JOIN_PASSWORD12-64 safe ASCII stays outside argv/logs. Existing rotations, staff, bans, timing and unknown settings are retained. The initial rotation contains Escalation, Terminal Control and Cold Front. Missions and telemetry stay in the service data directory; telemetry defaults off. Output-only console; remote-command TCP disabled. Normal Stop uses SIGINT. Back up the entire stopped service. Player joins, public routing, A2S and active-mission capacity need deployment tests.

## Longvinter

Requires panel RC.49 /agent RC.38. One Egg supports PvP, PvE and co-op; slots1-16. Start with4GiB RAM/4GiB disk plus data and backup headroom. The panel enforces one UDP port(default7777); no unverified query or RCON port is published. Optional joining password12-64ASCII letters/digits stays in private INI. Optional administrator EOS ID has32hexadecimal characters; no administrator is provided by default. Native shutdown removes some INI files, so retain Game.ini.backup and .tyravex-longvinter/Engine.ini.backup. The launcher restores them before restart without embedding integration credentials. Console is output only; normal Stop uses SIGINT and native cleanup returns130. Back up the entire stopped service. Authenticated player/admin actions, public discovery and unsaved-player-state flush require deployment tests.

## Mordhau

Requires panel RC.50 / agent RC.39. One native Linux Egg supports three reviewed stock startup maps; existing owner rotations remain intact. Start with 4 GiB RAM / 8 GiB disk plus owner-data and backup headroom. Slots accept 1–16 and tick rate 20–60. Three adjacent UDP allocations are reserved for game, beacon and query; only the game and beacon listeners were verified. A2S and player-count queries remain unverified for this build.

Optional joining and administrator passwords accept 12–64 ASCII letters, digits or ._~+/-. Blank administrator input retains an existing valid private password or generates one, never a shared default. Set an explicit password if needed for in-game administration. Credentials remain in private Game.ini outside process arguments. Owner comments, repeated Unreal arrays, map rotations and moderation settings are retained. Edit configuration while stopped. Console is output only. Stop uses SIGINT and native engine cleanup returns 130 without OOM. Back up the entire stopped service, including Mordhau/Saved. Authenticated joins, public listing, administrator actions, mods, pending-player-state flush and load capacity need deployment tests.

## Renown

Requires panel RC.51 / agent RC.40. Native Linux stock Survival Egg with two adjacent UDP allocations (game and beacon), 8 GiB RAM / 16 GiB disk defaults and output-only console. Consider 12 GiB or more RAM for additional headroom; empty-server usage is not a capacity guarantee. Private joining/administrator passwords, existing owner settings, private-session selection and GVAS saves are preserved. Blank SAVE_NAME retains the existing world or uses Tyravex on first install; reserved native metadata names are rejected. No public query/RCON/TCP allocation. The SDK's variable TCP listener is loopback-only. Stop sends SIGINT and verifies native cleanup without OOM. Back up the entire stopped service, including Renown_Combat/Saved and .tyravex-renown. Authenticated joins, listing, administrator actions, mods and player-load behavior still need deployment tests.

## HumanitZ

Requires panel RC.52 / agent RC.41. One native Linux Egg selects PvE/PvP, uses the reviewed linuxbranch, defaults to 6 GiB RAM / 4 GiB disk, retains owner settings and GVAS worlds, and reserves two adjacent UDP ports. Blank SAVE_NAME preserves the existing world. Joining and administrator passwords remain private; blank administrator input preserves a valid owner value or generates a random one. Console is output only; Stop sends SIGINT and verifies native cleanup. Back up the entire stopped service. RCON and VoIP are disabled. A2S, public discovery, authenticated player joins, mods, pending-player-state flush and load need deployment tests.

## Plains of Pain

Requires panel RC.53 / agent RC.42. One native Linux Egg exposes world identifier, seed, size and difficulty. Blank world/seed/size retains valid owner configuration; first defaults are 1/777/11. Only mapId 1024 is reviewed; plan an older-map migration separately. Default 3 GiB RAM / 2 GiB disk needs world and backup headroom. Two adjacent UDP allocations provide game and A2S query. Optional joining password stays in private JSON, outside native argv/logs. Stop sends SIGINT and verifies exit 0 without OOM. Console is output only. Back up the complete stopped service, including configs/tyravex.json and userdir. Player joins, public routing, pending-player-state flush, mods and load capacity require deployment tests.

## Rising World Unity

Requires panel RC.55 / agent RC.44. One native Linux Egg offers PvE/PvP, optional private joining password and retained SQLite worlds. Default4GiB RAM /4GiB disk requires world and backup headroom. Allocate game UDP/TCP and the immediately lower HTTP TCP query port; minimum game port1025. Blank world/seed keeps existing values. Port settings are restored before every start. The server remains unlisted; RCON/native restarts are disabled, with first-install plugins off. SIGTERM stops normally with exit0. Console is output only. Native code normalizes comments; edit settings while stopped. Back up the complete stopped service, especially server.properties and Worlds. Authenticated clients, public networking, pending player-state flush, gameplay TCP with clients, plugins and load require deployment tests.

World names with leading or trailing whitespace are rejected rather than silently trimmed. Internal spaces remain supported. This keeps the panel, launcher and native directory selection consistent.

## Holdfast: Nations At War / Frontlines

Requires panel RC.56 / agent RC.45. Select Nations At War or Frontlines before
the first installation; both belong to one native Linux Egg. Default resources
are 4 GiB RAM / 16 GiB disk / 8 slots (allowed 1–16); reserve backup/update headroom.
The panel assigns game UDP (1024–65534) and query UDP at game + 1.
Profile files under `configs` retain their own rotations. The panel restores ports,
slot limits and era at each start. Edit while stopped; imported configuration and
native scheduled restarts cannot override panel policy.

Optional join/admin credentials stay private, not in command arguments. Blank
join input opens the service; blank admin input retains or creates a random private
credential. Console is output only. Native SIGINT stops the tested server with
exit 0; back up stopped configurations and moderation `state` files. Rounds are
temporary, not saved worlds. Native probes are not client-join/public-routing or
player-load certification. See the Egg guide for the full verification limits.

## Satisfactory

Requires panel RC.57 / agent RC.46. Allocate primary UDP/TCP and reliable TCP at
primary + 1, reserve 8 GiB RAM / 16 GiB disk by default, and use 1–4 slots.
Provide a separate administrator password before the first start. Initial
ownership/world creation completes privately before public startup. Join password
is optional. Stock Grass Fields is tested; other starting regions and public
client joining need deployment checks. Region/world settings do not replace an
existing save. Console is output only.

Stop explicitly saves and uses authenticated API shutdown. Back up the entire
stopped volume, including hidden home, server settings, private control state and
certificates. The in-game Server Manager may ask you to trust the service-owned
certificate. Check the fingerprint; do not disable TLS validation. If initialization
was interrupted or application tokens were revoked, reconcile the integration
state instead of blindly reinstalling or recreating a world.

## CanvasMC

Minimum Tyravex Panel: **1.0.0-rc.58**. Agent **0.5.0-rc.47** with capability
`service.minecraft.canvas.v1` is required. Egg, Minecraft and Canvas build versions
are independent. Enable the Egg before assigning it. No existing service changes
software merely because this Egg becomes available.

The initial reviewed release supports **Minecraft 26.3 / stable Canvas build 1070**,
Java 25 and at least 4096 MiB RAM. Select a stable supported build, accept the
Minecraft EULA explicitly and use the administrator's TCP allocation (normally
25565). Installation leaves the service stopped. Experimental builds and older
game/runtime combinations are not substituted silently.

The original Tyravex provider reads the official Canvas v2 build API, then pins
the exact Jenkins HTTPS artifact, SHA-256 and byte count before dispatch. The
agent validates the same contract. Runtime arguments include the fixed incubator
vector module; arbitrary JVM arguments or user-provided download URLs are not
accepted by this engine integration.

Canvas is a region-threaded Folia fork, not generic Paper compatibility. The
ordinary automatic plugin catalog is deliberately unavailable. Install only
plugins explicitly compatible with this Canvas version; no compatibility bypass
is applied. Use normal panel stop/restart to save all dimensions before exit.
Canvas 26.3 stores dimensions below `world/dimensions/minecraft/` with shared
`world/level.dat`; older Folia directory assumptions do not apply.

Worlds, owner-created files and configuration persist. The assigned port is
reapplied at each start, including after an attempted user-file modification.
Switching engines or game versions remains a separate reviewed software plan,
backup and confirmation operation. The supplied banner is copied unchanged;
existing Minecraft server icons are reused as selectable artwork.

The bounded native smoke fixture uses one CPU, a flat world, Java 25 and a 4-GiB
container. It verifies installation, TCP status, normal save/stop and restart;
it is not a production player-load, public-routing or third-party-plugin test.
Size production hosts for the actual region workload and upstream requirements.

References: [installation](https://docs.canvasmc.io/canvas/getting-started/installation/),
[official API](https://docs.canvasmc.io/canvas/developers/rest-api/) and
[upstream project](https://github.com/CraftCanvasMC/Canvas).

## Arclight

Minimum Tyravex Panel: **1.0.0-rc.59**. Agent **0.5.0-rc.48** with
`service.minecraft.arclight.v1` is required. This is one Egg with two reviewed
profiles: **NeoForge 21.1.192** and **Fabric Loader 0.16.14**, both using Arclight
FeudalKings **1.0.1 / 8ec9529**, Minecraft **1.21.1** and Java **21 JDK**.
Allocate at least **4096 MiB RAM**; production modpacks may require more.

Enable the Egg, assign an administrator-managed TCP port, choose the reviewed
loader in the Minecraft configuration and explicitly accept the Minecraft EULA.
Installation bootstraps the loader dependencies with upstream `--help`, creates
no world and leaves the application stopped. First start generates the world.
The assigned port is reapplied at each start. The user cannot change network
allocations through this profile selector or by editing server.properties.

Only the exact reviewed release asset, SHA-256 and byte count for the selected
profile are accepted. Nightlies and custom installer URLs are unavailable. The
Forge variant of this upstream release failed native startup with a
MinecraftServerMixin injection error and is deliberately absent. Selecting a
different loader while preserving existing modded data is blocked; use a separate
explicit reset plan with backup and confirmation, or migrate manually after a
deployment-specific compatibility review. Reinstallation of the same loader
preserves the existing data under the ordinary reviewed software plan.

Arclight is a hybrid server: compatibility with standalone Forge/NeoForge/Fabric
mods and Bukkit plugins is not universal. The generic automatic extension catalog
is disabled for this engine. Upload only independently reviewed compatible mods
and plugins through Files. No third-party mod or plugin is included or claimed
tested by the empty-server acceptance fixture.

Use the panel's normal Stop action to save the world. The reviewed loaders keep
`world/level.dat`, `world/uid.dat` and dimensions under `world/DIM-1` and
`world/DIM1`, rather than the separate standalone Bukkit world folders. The
bounded test uses one CPU, 4 GiB RAM and an empty flat world. It checks installation,
TCP status, two normal stops with exit 0/no OOM, world identity, an owner-created
file and assigned-port reapplication. It is not a player-load or public-routing
test. The supplied banner is copied unchanged; the Minecraft icon gallery is
reused. Upstream software retains its own distribution terms; this repository
contains original Tyravex integration metadata, not copied Pterodactyl recipes.

References: [official release](https://github.com/IzzelAliz/Arclight/releases/tag/FeudalKings%2F1.0.1),
[upstream project](https://github.com/IzzelAliz/Arclight) and
[version support](https://wiki.izzel.io/s/arclight-docs/doc/versions-and-its-supporting-status-NCKYxXI3mt).

## Eco

Requires panel RC.60 / agent RC.49. Start with8GiB RAM/8GiB disk plus headroom,
and reserve UDP gameplay plus TCP web at game+1. RCON, UPnP and unverified Steam
query are not exposed. Online operation requires your own SLG server token from
play.eco/account. LAN_ONLY=true explicitly chooses offline mode; online clients
cannot join it and public listing is disabled. Authentication errors never switch
the service into offline mode. Native offline operation is tested; your account
and public client connections need deployment validation.

Keep the initial built-in Small world. WORLD_NAME selects a save without deleting
others. Owner world-generation settings remain in Configs. Normal Stop saves via
SIGTERM; Kill may lose changes. Console is output only. Back up the full stopped
volume, retaining the native .eco world and matching SQLite database together,
as well as Configs, hidden home and .NET data. Never share SLG_TOKEN in logs.

Final exact-source agent-manager acceptance passed in 559.08 seconds: official Steam installation, two HTTP-ready starts, two normal SIGTERM exits 0 without OOM or forced kill, stopped SQLite quick_check, persistent owner files and reapplication of assigned ports. Minimum available host RAM was 29,073,047,552 bytes (27.08 GiB). Backend 512 suites / 4,097 tests, frontend 337 files / 1,619 tests, isolated PostgreSQL/Redis 70 suites / 375 tests, 14 Linux boundary tests, 37 shared-type tests, Go/vet, builds/lint, catalog and PL/EN/DE checks passed. These results cover explicit offline mode; owner SLG login and authenticated player joins remain untested. Signed host releases and exact-commit catalog CI remain publication gates, separate from runtime acceptance.

## Neverwinter Nights: Enhanced Edition

Requires panel RC.61 / agent RC.50. Install the environment, then upload your own
authorized module under user/modules/NAME.mod and dependencies under user/hak or
user/tlk. Set MODULE_NAME without the extension; missing modules block startup.
No campaigns/client assets are bundled. Default allocation is 2 GiB RAM/2 GiB disk
plus module/save/backup headroom. The administrator assigns one gameplay UDP port.
Public listing is off initially. Optional joining/DM passwords are private.

Stop first saves to managed slot 2 and waits for confirmation, then quits. Restart
loads this saved world; changing the module while retaining another checkpoint is
blocked. A missing/mismatched save needs explicit recovery, not a fresh world.
Native console status commands work without exposing a host shell. Back up the
entire stopped volume, including modules, world saves, HAK/TLK, native identity,
servervault and .native-nwn metadata. Kill can lose data. Client joins, public
routing and your own module dependencies require deployment validation.

Final NWN gates: 513 backend suites / 4,100 tests; 337 frontend files / 1,619 tests; 38 public-type tests; 14 selected Linux boundary tests; 50 installer/archive boundary tests; actual and curated Go/vet and type compilation; builds/lint, catalog and PL/EN/DE documentation checks. Isolated PostgreSQL/Redis tests passed 70 suites / 375 cases and removed only their own temporary resources. Matching signed host releases and exact-commit catalog CI remain publication gates. No existing service or panel deployment is changed.

## Rust Staging profile

Rust Egg 1.1.0 keeps Standard, Auto Wipe and Staging in one definition. Panel RC.62
and agent RC.51 add explicit Staging installation capability and a protected branch
receipt. Existing two-profile definitions remain accepted unchanged. Public is
explicitly selected for Standard/Auto Wipe; Staging uses the fixed staging branch.
No remote installer, arbitrary beta or automatic branch switch is accepted.

Use a separate test service. Never assume a staging world is production-compatible
or safe to downgrade. Selecting a profile does not wipe, reinstall or update at
startup. Mismatched installations fail before native startup. Staging never enables
automated wipes. Both public UDP ports and private WebRCON remain managed.

Acceptance covers isolated native installation, two start/save/stop cycles, owner
file retention, port correction and refusal of Staging wipe. Game-client joins,
public routing, player load and cross-branch world conversion are not certified.

Final Rust Staging acceptance: native build 27807961, complete matching Steam BetaKey/installation receipt, two real-manager saved-world cycles in 64.41 seconds, private console, managed UDP, owner files and refused automatic wipe. Minimum available Windows RAM: 29059846144 bytes. Ten selected Linux boundary tests, 513 backend suites / 4102 tests, 337 frontend files / 1619 tests, 39 public-type tests and 70 isolated PostgreSQL/Redis suites / 375 tests passed. No live panel, agent or existing service was changed. Player joins, public routing, load and production-world conversion remain deployment-specific.
