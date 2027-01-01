---
title: "Native game recipes"
lang: en
version: development
reviewed: 2026-12-31
---

# Native game recipes

Catalog data selects a reviewed, compiled installation recipe. It cannot provide
shell scripts, arbitrary Steam applications, runtime images or launch commands.
Tyravex recipe definitions and installation code are original implementations;
external documentation is consulted for technical server parameters only.

## Owning modules

- `packages/types/src/services/games/steam/recipes`: public per-game metadata.
- `apps/backend/src/modules/eggs/catalog/games/steam-game.adapter.ts`: strict v2
  import against the reviewed application, runtime, variables and port group.
- `internal/games/steamgames` in the agent: independently validated metadata,
  fixed SteamCMD installation, native launch and game configuration handling.
- `eggs-v2/games` in the Eggs repository: original declarations and user guides.
- `drafts/games`: blocked candidates excluded from installation and capabilities.

The agent embeds an exact copy of the metadata. Run
`node scripts/games/check-steam-recipes.cjs ../agent` from the panel repository
to detect drift. Standalone agent builds include all embedded recipes and their
tests; no remotely downloaded source code is compiled by the catalog importer.

## Network and settings

Native Steam recipes declare a complete identity-mapped port group. Allocation
is transactional: either every required binding is reserved or none is. Internal
ports equal the assigned host numbers so game advertisements remain consistent.
Users cannot change port assignments through environment settings.

Names and other argument values are passed as data through exec, without a
user-controlled shell. The agent checks fixed binary paths and their containment
inside the service directory. Only declared environment keys are accepted, with
byte limits and numeric/choice constraints. Secrets remain encrypted in panel
storage and are not returned by the configuration API.

Game-specific configuration is written before launch. The Barotrauma handler
preserves unrelated XML settings, normalizes managed field casing, refuses
symlinks and DTD/entities, bounds input size and replaces the file atomically
with owner-only permissions. Do not copy generic user-defined file templates
into this trusted execution path.

## Process and middleware lifecycle

Each runtime keeps a random machine identity with private permissions in its
persistent service volume. It is not shared with other services or baked into
the image. The launcher rejects symlinks, special files and malformed identity
data. Library paths are selected from reviewed per-game metadata; GoldSrc uses
its bundled Steam ABI, while the current Source server uses its native 64-bit
libraries and a pseudo-terminal.

A normal stop uses the reviewed signal or fixed application command. GoldSrc
and Source receive `quit` over their private Docker stdin attachment. Commands
do not invoke a shell. Missing console transport fails explicitly; a stop
timeout never silently escalates to SIGKILL.

Private software-display support is staged for native games that require
OpenGL in batch mode. Display startup and isolation tests are separate from
game lifecycle acceptance. A game is not published merely because its process
and socket start successfully: graceful stop and fresh restart must pass too.

## Acceptance and release

Validate the schema, catalog, original artwork checksum, backend adapter, agent
contract and UI permissions. Use a disposable service with no real credentials
for installation, actual server startup, the primary game socket, each published Docker mapping,
graceful stop and restart. Tests must clean only their owned containers and volumes.

The opt-in agent test requires `TYRAVEX_NATIVE_STEAM_LIVE` set to the Egg key and
an explicit `TYRAVEX_GAME_TEST_DOWNLOAD_BUDGET` in bytes. Track aggregate incoming
traffic, failed attempts, image pulls and sampling margins. The 2026-12-29 task
initially had a combined 100 GB download cap. On December 30 the owner removed that aggregate cap and authorized simultaneous test-server disk use instead, subsequently increasing it to 300 GB and then removing artificial test-disk/download limits. Monitor actual free space. Retain per-attempt download guards and historical traffic evidence; reclaim only owned test data after each tested and published Egg. Never label unperformed player-join or public
firewall/discovery tests as passing.

Publish one accepted Egg at a time with an English commit and its own version
tag. Block provider entitlement failures explicitly rather than offering an
unusable installer. Existing services, worlds and credentials must remain intact.

## Unreal configuration boundary

The Citadel handler uses a shared descriptor-relative, bounded atomic INI writer.
Keep the exact case of Unreal section names; do not lowercase the whole file.
Only managed sections are normalized to their canonical spelling. Preserve
unrelated owner sections and values, reject ambiguous differently cased sections
and DEFAULT inheritance, and refuse links, FIFOs and oversized files before any
write. Parser exceptions can contain passwords, so expose only a generic safe
error to the console. The actual Citadel lifecycle was rerun after this fix.

Query protocols may initialize before the game listener. Acceptance waits for
both conditions from the current start, then checks the complete published
Docker mapping. This does not claim that every auxiliary application port was
probed or that an external player joined successfully.

## Vendor-limited primary ports

Compiled recipes may declare a `primaryPortRange`. The normalized network
contract retains it, and manifest validation refuses removing or widening the
range. Allocation searches only supported primary numbers while reserving every
auxiliary offset atomically. An incompatible retained allocation is not reused.
Both installation transports and the protected game configuration enforce the
same bounds. DST uses 10998–11018 because the offline game otherwise changes
the port silently. The range is checked on isolated PostgreSQL, including
concurrent allocations, incomplete pools and transaction rollback.


## Reviewed native archives

AssaultCube uses a separate `native-archive` installer and `native-game` startup
contract. It does not invent a Steam application ID. Public recipe metadata lives
in `packages/types/src/services/games/native-archive/recipes`; the agent embeds an
exact mirror in `internal/games/nativearchive`. The recipe comparison script
checks both families. `compiled-game.adapter.ts` shares strict catalog validation;
`internal/games/nativeruntime` owns the common runtime and bounded file primitives.

The compiled artifact pins the official HTTPS URL, byte length and SHA-256 digest.
Only reviewed GitHub release hosts and bounded redirects are accepted. SHA-256
pins the reviewed content; it is not a vendor signature. No arbitrary download
URL, archive installer or post-install shell script is accepted from a catalog.
Extraction verifies the entire download before parsing, bounds decompression,
entries and paths, rejects links and special files, and atomically publishes a
fresh project without deleting existing data. Installed vendor licenses remain.

The opt-in lifecycle test uses `TYRAVEX_NATIVE_ARCHIVE_LIVE` and an explicit
per-attempt traffic guard like Steam tests. The active batch has no artificial
aggregate download or test-disk cap; actual free space is monitored. It checks every declared gameplay
transport, the complete Docker binding group, graceful stop and a fresh restart.
Archive security and private-key tests run separately without game credentials.

AssaultCube's optional public-server key is projected as presence only. The agent
writes it to a private 0600 parameter file outside the editable project; it is
absent from process arguments and task output. Local-only mode is the default.
Public master-server discovery and real client joins require separate acceptance.


DDNet adds reviewed XZ support to the same archive boundary. The decoder bounds
its dictionary to 128 MiB as well as total output, and refuses truncated or
trailing streams. Its protected configuration separates generated RCON credentials
from owner-provided passwords so clearing an owner password cannot retain it by
mistaking it for an autogenerated key. Managed settings follow owner configuration;
persistent search paths remain inside the service volume. Tests cover private
permissions, quoting, generated-key stability, password removal and unsafe links.


Factorio preparation is an independent embedded module under
`internal/games/nativearchive/configuration`. It writes private INI/JSON settings,
preserves an existing mod list and creates a first base-game save only when none
exists. Map creation runs the fixed vendor executable with a bounded timeout,
inherited directory descriptor and no shell. Atomic link publication refuses
overwriting an owner save; a concurrent owner save takes precedence. Later
starts load persistent saves. Generated/client tokens never become CLI arguments.


### Reviewed native ZIP releases

KissMP adds a separate ZIP extraction module to the existing artifact boundary.
The fixed official asset is verified before extraction; only stored/deflated
regular files and directories are accepted. Original ZIP names are checked
before the standard reader can truncate NUL names. Entry/output limits, CRC
checks, exclusive no-follow writes and private atomic publication remain
mandatory. A compiled recipe may explicitly enable Docker init for signal
forwarding; catalogs cannot supply arbitrary container options. KissMP owner
JSON is preserved through a separate bounded configuration module, with the
allocated UDP port re-enforced at every start.


### Cuberite repeated INI entries

Cuberite has a separate line-preserving transform because repeated World and
Plugin entries carry data. The bounded file primitive is shared, while only
managed keys/sections are canonicalized. Authentication and the allocated TCP
port remain authoritative; unallocated administration listeners are disabled.
GZIP uses the existing bounded TAR boundary and explicit immutable build URL.
Acceptance checks a real Minecraft status/ping exchange and saved region files
after normal shutdown, rather than treating TCP publication as readiness.

### Java archive entrypoints and application stdin

Mindustry and Limbo share a bounded JAR installer. The compiled recipe pins the
artifact and an allowlisted main class; a catalog cannot choose arbitrary Java
entrypoints. The default remains Mindustry's original entrypoint, preserving
its immutable manifest. Java 21 is copied from a pinned vendor image into the
reviewed native runtime. Transfer targets build the same derived image locally.

Use `LauncherFor(recipe)` for production and opt-in acceptance. Embedding every
game's launcher in one Docker CLI argument exceeds the Windows process limit.
Configuration and supervisor modules are embedded only for the selected game.
All isolated configuration regressions exercise that selected launcher too.

BeamMP and Limbo share `stdin_supervisor.py`: the supervisor owns the child pipe,
accepts repeated Docker attachments and forwards the reviewed normal shutdown
command. Mindustry keeps its separate save-acknowledgement supervisor because
its normal exit must verify a fresh world save before terminating the process.
None of these supervisors turns an unsuccessful graceful stop into an implicit
forced kill.

Limbo's properties transform preserves unrelated owner records, rejects links
and dangling continuations, and appends canonical allocated network keys last.
MOTD escaping accounts for both Java properties and JSON string syntax. The real
Minecraft status/ping acceptance helper is shared with Cuberite, with each
game's expected name and slots supplied explicitly.

### Impostor runtime and advertised address

`internal/games/nativearchive/runtime/dotnet10` owns a pinned ASP.NET Core archive,
official SHA-512, exact byte length, Dockerfile and extraction tests. Runtime
preparation builds the reviewed native base first and shares that image on
installation/start/transfer. A catalog cannot select another runtime or URL.

Impostor JSON parsing rejects case-insensitive duplicates and flattened aliases.
The allocated endpoints are written canonically and also passed through the
vendor's final-priority environment provider. Owner anti-cheat/plugin options
persist. A separate backend module resolves concrete administrator-owned IPv4;
readiness shares its pure validation. A transfer freezes that address in its plan
and rechecks it at transactional cutover, with no silent fallback to another
interface. Both real HTTP response and matchmaking endpoint allocation are
checked in isolated acceptance. The HTTPS reverse proxy is a deployment concern,
not a fabricated feature of this initial Egg.

### Large Steam depots and ARK private control

New CS2 and Black Mesa recipes are original native Linux
unpublished candidates without a supported host release yet. NanoLimbo alone
uses panel 1.0.0-rc.22 and agent 0.5.0-rc.11. Their remote manifests
cannot select a shell, another application, additional ports or execution time.
`installTimeoutSeconds` belongs only to compiled reviewed metadata: 30 minutes
by default, bounded to two hours for the reviewed large-depot recipes. Agent
installation sessions add five minutes and pending panel commands add one more;
normal starts retain their short deadlines. Expired sent operations still become
unknown rather than being retried automatically.

The unavailable ARK draft's original Python configuration handler uses the bounded, non-following
atomic INI helper. Managed game/peer/query ports are reapplied; unrelated owner
settings remain. A random persistent control credential is held outside the
editable project with owner-only permissions. An explicit admin override is
validated identically by panel and agent. Private container-loopback RCON uses
TCP 29000, which is not published. The fixed normal-stop exchange sends
SaveWorld, requires an explicit World Saved response and stable save metadata,
then requests DoExit. Real normal shutdown still exits 139; this experimental
implementation is archived outside the compiled agent and active Egg catalog.
Authentication/save failures never silently escalate to Kill. Isolated protocol
tests cover refused authorization and absent save acknowledgement as well as
the successful path.

Game acceptance must still prove the real application, map, capacity, game
listeners, complete Docker bindings, clean stop and retained owner data after a
fresh restart. Local/LAN acceptance does not prove public discovery or player
joins. Large download caches are task-owned test resources, not service backups.

## Host crash collectors during isolated acceptance

An unpublished managed-container hardening candidate adds `--ulimit core=0:0`
to prevent standard kernel
core files from exposing process secrets or exhausting a service volume. A host
piped collector, including WSL's crash reporter, can ignore RLIMIT_CORE and write
outside Docker's data VHDX. Isolated game tests must therefore monitor physical
host/temp storage as well as virtual volume capacity. Never change the shared
host's core pattern or delete unrelated reports as test cleanup. Identify exact
task-owned reports before removing them and retain nonsensitive failure metadata.

## NanoLimbo standalone lobby

NanoLimbo has its own reviewed recipe and capability, separate from LOOHP Limbo,
Vanilla/Paper survival engines and proxies. The official 1.14.0 JAR is pinned by
URL, 5,447,859-byte length, SHA-256 and Java main class. Entry count and unpacked
size are bounded; downloaded installer code is never executed. The existing
reviewed Java 21 image is reused.

The original adapter preserves ordinary block-style owner YAML while reapplying
bind address, allocated TCP port, slots and JSON-quoted MOTD. Duplicate, quoted,
merged or ambiguous root/ping mappings, invalid UTF-8/control separators and
unsafe file types fail without replacing the original. The shared bounded atomic
writer rejects links/FIFOs and writes mode 0600. The supported YAML subset is
intentional; it does not evaluate arbitrary tags or anchors.

Actual acceptance of the exact publication source used 256 MiB RAM, one quarter
CPU and cached images. It covered real manager installation, Minecraft status
and ping, application console acknowledgement, two exit-0/no-OOM normal stops,
fresh-start owner-data persistence and correction of an edited port. It is not
a load or player-join benchmark. The service is left stopped after installation;
proxy identity forwarding and public-client acceptance remain operator tasks.

The matching host versions are panel 1.0.0-rc.22 and agent 0.5.0-rc.11. Their
signed-release and catalog CI gates passed before the Egg was made installable. German
Language Pack 1.2.46 carries the matching guidance; language, Egg and provider
versions remain independent. Existing running services and Docker panel images
are not upgraded by this source release.

### Panel release dependency gate

The rc.22 publication gate also identified two newly updated `ws` advisories.
The direct backend requirement and vulnerable 8.x transitive resolutions now
use 8.23.4. The production audit reports no known vulnerabilities, existing
WebSocket/agent/console regressions pass 48 tests, and complete panel CI passed.
This source release does not silently restart an existing deployment.

- [GHSA-8862-65x6-997w](https://github.com/advisories/GHSA-8862-65x6-997w)
- [GHSA-25qv-j4h4-x525](https://github.com/advisories/GHSA-25qv-j4h4-x525)

## open.mp dedicated server

open.mp has a dedicated compiled recipe, independently written from the
upstream installation requirements. Version 1.6.7.3218 uses the official
32,109,734-byte Linux i386 archive, pinned by SHA-256, with bounded extraction.
The cached Linux amd64 Steam runtime receives a small, separately pinned
Ubuntu i386 libatomic package through a dedicated derived image. Package
maintainer scripts are not executed, and upstream copyright files remain.

The JSON adapter preserves Pawn scripts and ordinary owner gameplay settings
while reapplying the allocated UDP port, bind address, name and capacity.
Duplicate or dotted keys, malformed section types, non-finite numbers, invalid
UTF-8, links, special files and a competing legacy `server.cfg` fail before
replacement. The shared bounded atomic writer persists mode 0600. RCON and
custom-model HTTP are disabled; the one published listener is gameplay/query
UDP. `LAN_ONLY` controls master-list announcement, not firewall access.

The accepted recipe uses terminal stdin, `exit`, SIGINT and a 30-second normal
stop deadline. Real manager acceptance covered two query/console/exit-0 cycles,
preserved owner state and port reapplication. It is not a load benchmark or
public-player acceptance. Static SSL supports the stock reviewed components;
third-party dynamic OpenSSL components need separate compatibility review.

First support is panel 1.0.0-rc.23 and agent 0.5.0-rc.12. The supplied banner is
unchanged. Publication does not update an existing deployment automatically.

## Luanti with Minetest Game

The compiled Luanti recipe uses two independently pinned small packages. A
fresh private staging tree validates and installs the headless engine and
official game before one atomic project rename. An exact unused upstream
compatibility alias is omitted; all other links and unexpected file types fail.
Neither downloaded installer code nor package-maintainer scripts execute.

The existing native runtime is reused. The bounded owner-config writer preserves
simple settings while reapplying UDP allocation, bind, name, slots and listing.
Duplicate/nested/multiline settings, unsafe file types, invalid UTF-8/control
separators and names that could change parser context fail before replacement.
The CLI fixes the allocation too. Owner worlds, SQLite/player data and mods
persist; game Lua runs only in the application's normal sandbox.

Minimum resources are 256 MiB RAM and 512 MiB service disk, not a player-load
guarantee. Actual acceptance uses 0.25 CPU, real UDP, world files, two clean
SIGINT stops and restart persistence. The console exposes logs, not ncurses
input. Public listing is separate from network access controls. First support:
panel 1.0.0-rc.24, agent 0.5.0-rc.13. No running deployment is updated by source
publication. The current client 5.18.1 security fixes concern client audiovisual
processing; the selected headless server excludes that client. This distinction
does not replace ongoing provider/runtime security review.

See the [server setup](https://docs.luanti.org/for-server-hosts/setup/linux/),
[headless provider](https://github.com/rollerozxa/luantiserver/releases/tag/5.18.0)
and [upstream changelog](https://docs.luanti.org/about/changelog/#5180--5181).

## Quilt uses the Minecraft installer pipeline

Quilt is a Java Minecraft engine, not a native-archive or Steam recipe. Its first supported hosts are panel **1.0.0-rc.25** and agent **0.5.0-rc.14**, advertising `service.minecraft.quilt.v1`. The panel resolves stable official installer coordinates; the isolated helper verifies the pinned download and bounded library ZIP/CRC integrity. Only an interrupted library transfer permits one retry of the same installer.

The generated launcher is normalized to `server.jar`; the base game is retained under `libraries/tyravex/quilt/minecraft-server.jar`. The fixed launcher binding is published through the existing software staging and full-volume recovery path. Normal shutdown sends the fixed Minecraft `stop` command and waits for saves without implicit SIGKILL. Docker cold auto-restart is disabled for this recipe to avoid racing that exit. See the [Egg contract](https://github.com/Tyravex/tyravex-eggs/tree/main/eggs-v2/games/minecraft-java-quilt).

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

### Egg profiles versus separate recipes

An Egg identifies a reviewed installer/runtime/network contract; a profile can
select a compatible configuration or optional automation policy within it.
Do not duplicate the Egg solely for artwork or a scheduled action. Numbered
banners remain selectable artwork variants.

Rust Standard / Auto Wipe now share one base recipe (see below), with
map and blueprint wipes as independent, explicitly confirmed policies. A
Staging channel requires separate branch/lifecycle acceptance and should use
a different service from production. Factorio mod-update automation and a
Purpur Geyser/Floodgate preset likewise require their own dependency, port and
authentication acceptance before becoming available. These are grouping
guidelines; only the separately documented Rust Standard / Auto Wipe profiles are implemented.

Keep distinct engines such as Vanilla, Paper, Forge, Fabric, Quilt and Folia,
and distinct KSP DMP/LMP implementations, identifiable as separate recipes.
Visual categories may group them without hiding compatibility differences.

## Rust profiles and destructive schedule boundary

Rust Egg 1.0.0 requires panel **1.0.0-rc.27** and agent **0.5.0-rc.16** with
`service.steamcmd.rust.v1`. The compiled App 258550 public Linux amd64 recipe
owns Standard and Auto Wipe profiles; no remote script or arbitrary command
can extend it. Profile selection never creates or enables a schedule. The
Auto Wipe artwork is profile-specific. Staging remains unavailable pending
independent branch/lifecycle acceptance.

The recipe reserves two UDP ports and identity-maps the allocated game/query
pair. WebRCON is restricted to container loopback TCP 28017. A random 0600
credential outside the editable project is expanded only in the child process
inside the container; child output is redacted. Rust requires a private argv
password, so this is not secrecy from privileged host administrators. Rust+
companion networking is disabled. User server.cfg cannot change managed ports.

`rust.console` uses a fixed local WebSocket and bounded, correlated responses.
Normal stop requires a current-start saved-world marker, quit marker, matching
launcher exit receipt and zero cgroup/Docker OOM evidence. Raw exit 137 is not
normalized; it is accepted only with this complete saved-quit evidence.

`rust.wipe` requires the agent-owned Auto Wipe profile, stopped runtime,
explicit scope and consent. The fixed scopes are map and map-and-blueprints.
Before removing only reviewed top-level file families, the helper creates and
verifies a complete project backup, rechecks selected content hashes and
quarantines those files. Symlinks and incomplete backups block execution.
The schedule worker persists phases, never replays uncertain destructive
effects and never resumes after failure. Required grants include schedules,
file write/secret access, backup view/create and stop; resume also needs start.

The SQL migration only extends the schedule action check. It creates no rule
and enables no automation. See the [complete Rust contract](https://github.com/Tyravex/tyravex-eggs/tree/main/eggs-v2/games/rust).

## Cube 2: Sauerbraten

First hosts: panel **1.0.0-rc.28**, agent **0.5.0-rc.17**, capability
`service.native-archive.sauerbraten.v1`. The original adapter pins the official
Collect Edition Linux bundle (985,823,440 bytes) and validates its digest before
bounded extraction. HTTPS SourceForge redirects permit one mirror label only;
lookalikes, nested labels, credentials and unexpected ports are rejected.

Upstream reads server-init.cfg after CLI flags. A restricted owner-command
adapter therefore reapplies allocated game/query UDP, name, slots, listing
policy and administration in a private mode-0600 configuration at the end.
Only the exact shipped sample is replaced with an original simple rotation.
Owner CubeScript blocks, substitution and foreign exec fail explicitly;
unsupported parser contexts are never silently repaired. Passwords never enter
Docker/process arguments. Docker init forwards SIGINT; actual exit 130 remains
visible and is distinct from a saved-quit protocol. OOM/SIGKILL is not accepted.

The protocol acceptance parses a real query response, confirms both allocated
sockets, preserves owner data and corrects edited ports over two start/stop
cycles. Public discovery, player joins and load require separate deployment
checks. The fixed LAN-discovery socket is not published. See the
[complete Egg contract](https://github.com/Tyravex/tyravex-eggs/tree/main/eggs-v2/games/sauerbraten).

## Necesse

First hosts: panel **1.0.0-rc.29**, agent **0.5.0-rc.18**, capability
`service.steamcmd.necesse.v1`. The original Linux amd64 adapter uses anonymous
Steam App 1169370 and its bundled Java 17 runtime. At acceptance this was
Necesse 1.4.1 /Temurin 17.0.21.1+2. Steam branch updates and Egg versions are
separate. Vendor files and notices remain unchanged.

Use the reviewed application stdin terminal: detached non-TTY Java input only
processed the first command in the initial test. The accepted recipe sets TTY,
keeps stdin open and confirms players/save/stop independently. Stop is fixed
to `stop`; require current-start world-save and SERVER_STOPPED receipts, exit
zero and no OOM. A zero exit alone is insufficient. No forced kill is used by
normal stop. A random LAN-discovery socket remains unpublished.

The compiled arguments and a bounded flat SaveData adapter reapply the panel's
game UDP allocation. Owner settings persist at mode 0600; linked, special,
oversized and ambiguous nested input fails unchanged. WORLD_NAME is a safe
filename stem, never a path. A changed world name preserves the previous ZIP.
Heap is 70% of container memory; a conservative minimum is 1 GiB RAM /2 GiB
disk. The existing permission system controls console and files. No SQL change
or live service restart is needed to add the compiled recipe.

## No More Room in Hell (Classic)

First hosts: panel **1.0.0-rc.30**, agent **0.5.0-rc.19**, capability
`service.steamcmd.no-more-room-in-hell.v1`. The original adapter installs
anonymous official Steam App 317670, uses native 32-bit srcds_linux and bundled
Source libraries inside the amd64 Linux runtime. Preserve upstream notices.
No Wine, proprietary binary redistribution or copied community Egg code.

One Egg covers 34 reviewed objective/survival stock maps through STARTUP_MAP.
MAX_PLAYERS is bounded to 1–8; arbitrary map paths and launcher text fail.
The panel owns one gameplay/query UDP allocation. Strict native port binding
is retained; TCP RCON, SourceTV and fixed LAN-discovery/client sockets are not
published. LAN_ONLY=1 is the conservative default; public operation is explicit
and may require owner Steam identity, external routing and client verification.

Use the application terminal. Normal stop sends fixed quit, waits without
forced kill and is accepted only with raw exit zero and no OOM. Socket creation
precedes completed initialization, so the tested ready contract uses the later
Workshop marker and a bounded real A2S identity/map/slots probe. Console output
must acknowledge commands, not merely echo typed input. Owner files persist
through the second fresh start. No SQL change or live service restart is needed.

## Quake Live native allocation

First hosts: panel **1.0.0-rc.31**, agent **0.5.0-rc.20**, capability
`service.steamcmd.quake-live.v1`. Anonymous official Steam App 349090 provides
qzeroded.x64 and linux64/libsteam_api.so. One original Egg chooses FFA, Duel,
Clan Arena or TDM and a reviewed startup arena; do not duplicate the runtime
for each game type. No minqlx/Redis installation is implicit.

The upstream server.cfg overrides argv, so the trusted bounded adapter reconciles
strict binding, authoritative UDP, slot/mode/startup choices and disabled ZMQ
listeners on every start. Preserve ordinary owner cvars/passwords. Accept only
single-line set/seta assignments; executable/ambiguous syntax fails unchanged.
Use the shared non-following, 128 KiB atomic file boundary (0600), not path-based
blind writes. Native UDP is identity-mapped; ZMQ TCP is not published.

LAN mode is the default. Internet mode and real public client joins require
separate deployment checks. The application terminal runs only game commands;
normal stop sends fixed quit, requires actual clean exit and does not force kill.
Preserve vendor license notices and original artwork bytes.

## Garry's Mod stable Sandbox

First hosts: panel **1.0.0-rc.32**, agent **0.5.0-rc.21**, capability
`service.steamcmd.garrys-mod.v1`. Official anonymous Steam App 4020 installs
stable public Linux srcds_linux and matching bin/garrysmod/bin libraries.
Retain ThirdPartyLegalNotices.txt. No Wine, proprietary binary redistribution
or copied community Egg code. Beta/x86-64/dev branches are not selected implicitly.

One Egg provides native Sandbox and reviewed gm_construct/gm_flatgrass choices,
with bounded 1–32 player slots. Third-party modes, Workshop collections and
external game content are not installed or advertised as tested. The panel
assigns one strict identity-mapped gameplay/query UDP port; TCP RCON, SourceTV,
fixed LAN discovery/client sockets and peer-to-peer launcher modes stay unpublished.

LAN mode is the conservative default. Facepunch requires owner-controlled GSLT
for public deployments; keep it in the native protected configuration, not a
support log or borrowed host account. Existing service permissions gate files
and application console; Garrys Mod console/Lua is powerful and can access
application files. Normal stop sends quit and must pass raw exit-zero/no-OOM
checks, never a hidden force kill. Public joins/listing and load remain separate.

## Left 4 Dead 2 native campaign server

First hosts: panel **1.0.0-rc.33**, agent **0.5.0-rc.22**, capability
`service.steamcmd.left-4-dead-2.v1`. App222860 installs the official native
Linux srcds_linux and its supplied libraries. One Egg selects stock Co-op,
Realism or Versus on c1m1_hotel/c2m1_highway. Startup must set +mp_gamemode before +map; the map also receives the mode.
stock slot limits belong to the game, not a fictional editable MAX_PLAYERS.
No SourceMod, Metamod, Workshop or player-limit modification is implicit.

Steam's documented free-to-download platform-selection issue11522 requires
an official Windows download pass before Linux validation. Windows files are
never executed; an ELF header check is required before accepting installation.
No account password, modified distribution, Wine or copied community Egg code
is used. Preserve upstream license notices and original artwork bytes.

Only one authoritative identity-mapped gameplay/query UDP port is exposed.
Strict binding prevents fallback; RCON TCP, SourceTV, fixed LAN/client sockets
remain unpublished. Default LAN mode uses no secret. Public reachability,
Steam lobbies, authenticated client joins and load require separate checks.
The application terminal uses existing RBAC; normal quit must exit zero/no OOM.


### Left 4 Dead 2 mode-selection acceptance correction

A real Realism attempt exposed fallback to Co-op despite +sv_gametypes and a
mode argument to +map. The original compiled startup now sets +mp_gamemode
before +map. Final acceptance reads the selected mode in real A2S EDF tags
and checks the stock 4/8 slot counts, acknowledged console output, owner files
and raw clean quit/no OOM. No cheats/VScript are used by the final acceptance
or production recipe. Earlier hidden-cvar/VScript diagnostic assumptions and
failed attempts remain in local evidence; they are not counted as successful
mode acceptance. Original source ELF32/build26770943 metadata is recorded.

## Left 4 Dead native Co-op server

First hosts: panel **1.0.0-rc.34**, agent **0.5.0-rc.23**, capability
`service.steamcmd.left-4-dead.v1`. Official anonymous App222840 exposes a
working Linux distribution. Explicit platform selection and ELF validation
are mandatory. Unlike L4D2 it needs no Windows download pass. The original
compiled recipe runs srcds_linux with supplied bin/left4dead/bin libraries,
TTY and fixed quit with60s timeout. It exposes one authoritative UDP port;
strict binding prevents fallback. SourceTV, TCP-RCON and fixed LAN/client
sockets stay unpublished. LAN_ONLY=1 is the default.

This first release supports stock Co-op campaign starts No Mercy and Blood
Harvest. Other modes need paired map validation and actual protocol tests
before becoming options in the same Egg. No proprietary binaries or copied
third-party Egg code are included; retain vendor notices and artwork bytes.

## Project Zomboid native server

First hosts: panel **1.0.0-rc.35**, agent **0.5.0-rc.24**, capability
`service.steamcmd.project-zomboid.v1`. Official anonymous App380870 is
explicitly installed from the public Linux branch. The current payload
contains ProjectZomboid64 ELF64 and Azul Java25.0.5.1; the reviewed recipe
runs the vendor main class and classpath using the bundled JVM, with60%
maximum heap and native memory headroom. It never uses the vendor8GiB
heap default blindly. Keep the service's `/tmp` policy unchanged; SQLite
extracts its native library into the private `data/native-tmp` directory.

Bounded flat-INI writes manage DefaultPort/UDPPort, slots, listing and pause;
UPnP and RCON are disabled. Non-following descriptor-based atomic writes
retain other owner values and Lua sandbox files. WORLD_NAME is a bounded
path component. ADMIN_PASSWORD has no shipped default, is encrypted by the
panel, delivered through the existing protected environment path and only
is reapplied to the game's admin account at startup. The actual current
server explicitly reports the password update through this option. Warn
owners that a console-side password change can be replaced at next start. Both gameplay UDP ports
are identity-mapped. Existing console RBAC applies; quit must save normally.

## RimWorld Together native archive

Panel **1.0.0-rc.36**, agent **0.5.0-rc.25**, capability
`service.native-archive.rimworld-together.v1`. Pin the official26.12.24.1
Linux x64 ZIP (31,693,771bytes; SHA-256
`c5d512fa983553dfc0e998302e978d67e47d99e11541c2d673cea0a80141c820`).
The single self-contained RTServer executable runs without a downloaded
installer or separate .NET runtime. Bundle extraction stays in a private
service-volume directory; protected /tmp remains unchanged. One allocated
identity TCP port, bounded owner name/slots, no public listing/UPnP/telemetry
or global-market sharing. Preserve owner descriptions and game data.

Require owner JOIN_PASSWORD before startup and write the observed vendor
password-file schema privately. No plaintext secret in arguments or console.
This is functional interoperability with the pinned release, not a claim
about the vendor's credential security. Ordinary console access includes
destructive application operations and requires trusted service RBAC.

## Multi Theft Auto native server

Panel **1.0.0-rc.37**, agent **0.5.0-rc.26**, capability
`service.native-archive.multi-theft-auto.v1`. The original adapter pins three
official packages: MTA:SA1.6.0 build24159 Linux x64, baseconfig and stock
resources. Bounded extraction commits one private staging tree atomically;
third-package failure leaves no partial project and never replaces an owner
world. Rolling vendor URLs are digest/length pinned and fail closed on drift.
No downloaded installer executes. Vendor LICENSE/NOTICE stay with downloads.

Descriptor-safe XML enforces gameplay UDP, resource HTTP TCP at+2, ASE UDP
at+123, slots, bind address, listing and optional join password. The default
sample omits webadministration resource startup; owner resources/ACL/SQLite
remain. Native application startup prints the join secret, so an independent
bounded output relay masks known credentials across chunk boundaries, with
no delayed tail on ordinary lines. Disable native plaintext log files and
set the child umask077 to protect its own configuration rewrites. Fixed
shutdown requests close SQLite normally; do not silently kill on timeout.

## Clone Hero standalone-server adapter

Panel RC.38 /agent RC.27 introduces the original native Linux
`service.native-archive.clone-hero.v1` adapter. Pin the official standalone
v1.1.0.6169 archive by exact length/digest; do not install the game client
or any songs, audio or charts. Only the Linux x64 server is executable.
One identity UDP socket and one lobby are authoritative. Avoid vendor
`--defaults`, which ignores explicit bind/port. Preserve private owner INI
values while managing player/spectator limits and disabling Redis/UDP-event
integrations. Reuse descriptor-safe bounded atomic file writes and private
bundle extraction. The vendor does not implement operator stdin; do not
advertise a console-command capability. SIGINT exit130 ends the ephemeral
lobby, not a save-world command. Client joining remains a deployment check.

## Puck stock native adapter

Panel RC.39 /agent RC.28 adds `service.steamcmd.puck.v1`: official Linux
App3481440 stable public, ELF Puck, one identity port shared by UDP gameplay
and TCP browser. Do not reuse older 7777/7778-only assumptions. Bounded
atomic JSON preserves owner rules but manages allocation/name/slots/listing;
no mods, voice, join password or music library in the first tested profile.
The vendor prints config verbatim, so owner password is cleared deliberately.
Use network restrictions for private deployments; unlisted is not private.
Backend/Steam connectivity remains required. Vendor UPnP attempts do not
replace explicit Docker allocation and routing. Console output only;
SIGINT verified exit0/noOOM, empty-match cancellation and closed listeners.
Client joins and production player load remain deployment acceptance.

## PowerNukkitX Bedrock adapter

Panel RC.40 /agent RC.29 pins PowerNukkitX3.0.8 on Java21 with a game-specific
Ubuntu PyYAML runtime layer. The bounded safe loader rejects aliases, tags,
duplicate keys and deep YAML before atomic descriptor-safe transforms.
The application rewrites pnx.yml at startup; preserve unrelated owner
settings and worlds while reapplying TCP signalling/UDP media allocation.
NetherNet peers are lazy, so test native TCP HTTP plus assigned UDP config;
never call this proof of authenticated client or NAT-media operation.
Require explicit ACCEPT_LICENSE=true before the upstream LGPLv3 flag.
Preserve private keys/identity.pem and disable bStats, Query, external
NXS/STUN defaults. Native list/save-all/stop receipts and exit0/world unload
are required. Do not enable Java-edition Minecraft Tools for this Bedrock Egg.

## Insurgency: Sandstorm native adapter

Panel RC.41 /agent RC.30 adds `service.steamcmd.insurgency-sandstorm.v1`:
anonymous Linux dedicated App581330, ELF64 and stable public branch.
Farmhouse Checkpoint Security, 1–8 human slots, 2 GiB RAM /8 GiB disk plus
headroom. Adjacent allocated UDP gameplay/query (27102/27103 by default)
are enforced in trusted launch args and private bounded INI. Owner gameplay
sections remain; ambiguous duplicate Unreal arrays are rejected losslessly.
RCON/voice disabled, stale RCON credentials removed, SDK backend-context
logging disabled while engine/game errors remain. Output-only console;
SIGTERM native cleanup exit143/noOOM, not a persistent-world save guarantee.

Edit native Unreal INI only while stopped; its shutdown writer can replace
live file edits with the configuration loaded by the current process.

## Operation: Harsh Doorstop native adapter

Panel RC.42 /agent RC.31 adds `service.steamcmd.operation-harsh-doorstop.v1`: anonymous Linux dedicated App950900, public branch, ELF64. Stock AAS-TestMap,1–8 slots,2 GiB RAM /10 GiB disk plus headroom. Authoritative adjacent UDP game/query allocations7777/7778 replace the vendor query default27005. SteamNetDriver owns gameplay; query A2S and engine allocation are tested independently, not misrepresented as proof of direct-IP transport or client authentication. Safe ASCII name validation prevents Unreal argument injection; no literal double quoting. Owner INI/arrays stay untouched. Output-only console, SIGTERM143 with native engine shutdown/noOOM, no persistent-world-save claim.

## OpenRA headless source-build adapter

Panel RC.43 /agent RC.32 adds one OpenRA Egg with ra/cnc/d2k choices. A bounded pinned-source fetch and three fixed projects use a digest-pinned .NET10 SDK with locked NuGet content hashes. The final runtime contains the corresponding sources/notices and compiled server, but no SDK/package cache or original-game audio. Service installation atomically copies the immutable image tree into an empty project. Private MiniYAML joining passwords stay outside argv/logs; the panel forces TCP allocation. No arbitrary mod paths, catalog build commands or remote content installers.

## OpenRCT2 headless source-build adapter

Panel RC.44 /agent RC.33 adds pinned OpenRCT2 0.5.8 source and object definitions with a serial fixed CMake build. Client audio/downloaders and scripting plugins are disabled; compilers remain outside runtime images. Corresponding sources/GPL notices and object CC-BY attribution remain available. A PTY with fixed dimensions translates stdin and requires a fresh acknowledged regular-file park save before quit. Managed TCP allocation and private joining password are reapplied to bounded unambiguous owner INI files. Existing park data is never replaced on corruption.

Managed interactive containers now use the existing local Docker SDK for creation. A closed allowlist translates the compiled manager flags and preserves labels, authoritative ports, volume, private environment, sandbox and resource limits. Unknown flags fail closed. Explicit `StdinOnce=false` survives separate API attachments; Docker CLI create `-i` instead closes stdin after its first attachment. This does not recreate existing services. The OpenRCT2 terminal flushes pending input between prompts: submit commands after each response, not as bulk pasted batches.

## MCGalaxy SQLite standalone adapter

Panel RC.45 /agent RC.34 adds official MCGalaxy1.9.5.5 rebuilt for .NET10 with upstream SQLite-only projects and an empty offline restore feed. Compilers, old MySQL binaries and old .NET runtimes stay outside service images. Managed TCP25565, strict safe map names, mandatory official HTTPS ClassiCube identity verification (also in LAN), optional whitelist and disabled self-update/restart prevent bypassing the reviewed contract. A private umask covers upstream property replacements. Existing main maps undergo bounded native gzip/section validation before launch so corruption cannot trigger silent regeneration. Corresponding sources and original licenses are retained.

## Just Cause 3 Multiplayer stdin and Steam adapter

Panel RC.46 /agent RC.35 adds anonymous public Linux Steam app619960 with native ELF64 and SDK64-first library lookup. One Egg exposes game UDP4200, query UDP4201 and client-package TCP4203 (offsets0,1,3). Strict atomic private config preserves owner settings, disables vendor local-logo upload and keeps optional joining credentials out of argv and logs. A shared cancellable stdin supervisor canonicalizes exit to native quit and closes child input only after the reviewed stop command; this fixes the native console-thread shutdown without implicit Kill. Java and BeamMP defaults retain their existing signal contract. Failures propagate their real child exit status.

## Los Angeles Crimes Online native Unity adapter

Panel RC.47 /agent RC.36 adds pinned official Linux2.0.1 server ZIP with fixed digest/size and one assigned UDP port. The modular adapter preserves owner settings and private Unity HOME/XDG state while enforcing allocation, admin lockdown, anti-cheat and panel-owned restart timing. Empty administrator/roleplay secrets generate persistent private credentials without argv/log exposure. Strict bounded atomic parsing rejects duplicate global keys, misplaced managed settings and special files. No native input console or host IPv6 modification is required.

## Nuclear Option native Steam adapter

Panel RC.48 /agent RC.37 adds App3930080 Linux/public with ELF64 validation and fixed headless arguments. Bounded atomic private JSON rejects duplicate keys, special files, oversized content and nonfinite numbers. Allocation overrides both adjacent UDP ports at every launch. Owner mission rotation, staff, bans, timing and unknown settings survive restarts. Descriptor-anchored mission/telemetry/XDG directories reject symlinks. No input console or optional remote-command TCP interface is enabled.

## Longvinter native INI restoration

Panel RC.49 /agent RC.38 adds App1639880 Linux/public with ELF64 validation and a fixed allocated game UDP port. The native engine removes generated INI files on shutdown: restore owner Game.ini from its native backup and keep private vendor/owner Engine.ini bytes under .tyravex-longvinter. No integration values are embedded in source or diagnostics. Bounded descriptor-anchored writes reject special files, symlinks, oversized content and ambiguous managed keys; retain unrelated owner comments, arrays and rules. Disable native daily restart; panel schedules own restart timing.

## Mordhau private native configuration

Panel RC.50 / agent RC.39 adds native Linux Steam App 629800. The ordinary public installation syntax is checked with a mandatory ELF64 guard. One Egg offers FFA_ThePit, TDM_Camp and SKM_Grad; preserve existing owner map rotations instead of replacing their arrays. The modular bounded Unreal INI renderer updates only compiled scalar fields and retains owner comments, repeated arrays and moderation settings. It rejects symlinks, special files, oversized content, malformed sections, duplicate or misplaced fields and array directives on managed scalars. Game.ini and Engine.ini remain mode 0600. A blank administrator field retains a valid owner password or generates a private random value; no shared default is embedded. No credentials enter argv or diagnostic output.

## Renown private native integration

Panel RC.51 / agent RC.40 adds App 1512690. Only the two compiled Linux EOS fields are extracted from bounded Steam metadata; vendor launch flags are never executed. Private temporary output is removed and persistent metadata is mode 0600. Actual values are absent from Tyravex source and process arguments. Owner INI settings are preserved, including PrivateSession; tick rate uses OnlineSubsystemRedpointEOS.EOSNetDriver. SAVE_NAME rejects native account-metadata filenames and path traversal. Blank input preserves the current world, falling back to Tyravex on first installation. Changing worlds does not delete the old one. No RCON or public TCP is exposed; keep vendor authentication, TLS and encryption intact.

Renown normal shutdown rewrites its INI cache and strips unknown owner sections. The focused supervisor restores the bounded pre-launch configuration only after native clean termination, preserving the child exit status and forwarding SIGINT/SIGTERM. It never restores world or account files. Unclean termination does not claim automatic configuration recovery. Owner configuration changes belong to the stopped state. Linux process tests exercise clean restoration, failed-process status preservation and symlink rejection.

## HumanitZ compiled Linux branch

Panel RC.52 / agent RC.41 adds App 2728330, linuxbranch build 26602664. Branch selection is compiled and bound to this exact app and recipe; no remote beta, password or launch flags are accepted. Verify ELF64 before execution. Private mode-0600 settings preserve owner comments, world rules, search identity, save interval and GVAS files. Installed reference data seeds only missing configuration. One Egg selects PvE/PvP; blank SAVE_NAME preserves the owner world or uses DedicatedSaveMP. RCON and VoIP are disabled. Normal SIGINT cleanup returns 130 without OOM. Linux CI now runs the focused Renown parser/process and HumanitZ file-boundary suites.

## Plains of Pain native JSON

Panel RC.53 / agent RC.42 adds Steam App 2227360, public installed build 27790895. Start the verified native ELF64 directly with a compiled config path; do not execute vendor scripts. Private bounded JSON retains owner world/seed/size and safe data paths. Require mapId 1024; older maps fail closed rather than silently resetting. Reapply allocated game/query UDP and ttr=0 before launch. Precreate descriptor-anchored data directories before native logging. Never deserialize native binary save files. Linux CI adds ten boundary cases; actual-agent acceptance requires two A2S-positive cycles, retained owner data and SIGINT exit zero without OOM.

## Rising World Unity private properties and lower query ports

Panel RC.54 / agent RC.43 adds native App339010/public Unity0.9.4.5. Private bounded server.properties retains world selection and recognized owner settings. Reapply game UDP/TCP and lower-by-one HTTP TCP query; explicit identity primary bounds1025..65535 prevent underflow. Negative auxiliary offsets require bounds and cannot affect the primary slot. Transaction tests cover query/game TCP collisions, exclusions and the65535 boundary. Stop uses SIGTERM exit0; console remains output only. Linux CI adds ten properties/filesystem cases to the existing42. Never claim console input, authenticated joins or game TCP readiness from an empty world.

## Holdfast: profile metadata and space-containing native executable

Panel RC.56 / agent RC.45 adds the compiled Holdfast recipe (Steam App 1424230).
One Egg has two closed profiles: Nations At War and Frontlines. Profile selection
travels in the validated catalog descriptor and launch metadata, never arbitrary
environment values. Compiled profile-ID substitution chooses an isolated
profile configuration file. Recipes without profiles retain identical launch JSON.

The executable `Holdfast NaW` has a reviewed, exact-name exception in the Steam
descriptor/schema only. The installer quotes the complete compiled binary path;
POSIX tests exercise spaces, apostrophes and command-substitution-like filenames.
No general shell or arbitrary spaced executable is admitted.

Private no-follow configuration preserves owner rotations, pins game/query UDP
and slot limits in every rotation, rejects imports and disables native automation.
Blank admin input retains a valid private credential or generates one. The service
has output-only console and SIGINT/0 shutdown. Linux configuration tests include
duplicate directives, malformed rotation scopes, oversized files and symlink/FIFO
targets. Real manager acceptance must verify selected profile, private configuration,
native A2S, assigned sockets, owner retention and exit-zero shutdown across two starts.

## Satisfactory: private bootstrap and native API supervision

Panel RC.57 / agent RC.46 adds official Steam App 1690800, public Linux branch.
The recipe owns game UDP/TCP and reliable TCP at primary + 1. The native path is
Engine/Binaries/Linux/FactoryServer-Linux-Shipping; vendor wrappers are not run.
Initial ownership and world creation use an unpublished loopback-only process.
Actual assigned listeners must be verified before sending credentials. A saved,
stopped initial world is required before public startup. A durable creating marker
prevents repeating an uncertain world creation after a crash.

The local API client uses the service certificate with peer and hostname checking,
bounded replies, no redirects and a closed function allowlist. It does not enable
the native insecure-local-access option. Application tokens remain private and
are checked after password changes; the native returned player token must not be
mistaken for a new administrator token. Revoked integration tokens fail closed.

SIGTERM becomes explicit SaveGame plus authenticated Shutdown, accepted only on
native exit 0. Output redacts known credentials and token-shaped strings and drops
oversized lines rather than printing split credentials. The entire persistent
volume is the backup boundary, including hidden home, server settings, private
control state and TLS files. Initial region/world fields never erase owner saves.

## CanvasMC Java-25 engine boundary

Canvas uses the existing bounded Minecraft installer and a distinct
`service.minecraft.canvas.v1` capability. The original modular provider accepts
only successful, non-experimental Canvas v2 builds with an exact official Jenkins
URL, game/build binding, SHA-256 and byte count. Shared API and Go validators reject
older game versions, URL substitutions and missing hashes. Java 25 and 4096 MiB RAM
are checked independently before dispatch and agent installation. The initial Egg
allowlist is Minecraft 26.3. No new database migration is required.

Identity detection checks the bundled Canvas API before shared Folia/Paperclip
markers. Automatic generic Paper plugin installation stays unavailable. The fixed
vector JVM module and application `stop` are reviewed runtime behavior, not
user-supplied shell fragments. Dimensions in 26.3 use the shared world directory;
the acceptance fixture must inspect the observed layout rather than weakening
save and normal-exit assertions to accommodate an outdated test expectation.

## Reviewed Arclight hybrid profiles

One compiled recipe binds the NeoForge/Fabric release assets, digests and byte
counts to existing Minecraft software artifacts (`engine=arclight`, loader profile
in `loader`). Backend, shared types and Go enforce the same two-profile boundary.
The profile is persisted in ServiceEggConfiguration and in the installed payload;
profile mismatch, unsupported Java, insufficient memory and incorrect Egg identity
are independently rejected. No new transport command or database migration is
needed. Distinct capability: `service.minecraft.arclight.v1`.

The bounded installer uses the verified upstream JAR's `--help` to prepare
dependencies, with the established installer UID/GID transition capabilities.
It neither accepts the EULA for a user nor starts a world. Publication verifies
the staged JAR remains checksum-identical and rejects symlinks in library paths.
The runtime uses ordinary `java -jar server.jar nogui` and application `stop`.
Arclight identity is checked before bundled loader/Bukkit class markers. Generic
extension installation remains unavailable: hybrid compatibility is not inferred
from standalone loader support. Switching profiles requires a reset plan when
data would otherwise be retained; the original backup/approval flow remains.

## Eco: .NET image, explicit owner authentication and native HTTP

Panel RC.60 / agent RC.49 adds compiled Steam App 739590. Its native .NET 10
server needs a game-specific libgdiplus layer and measured 512-thread ceiling;
other recipes keep their image and 256 bound. No user/catalog value can select
the process ceiling. Steam remains anonymous for installation. Online startup
requires the owner's SLG_TOKEN; LAN_ONLY is an explicit vendor offline choice,
never an authentication fallback. Public listing is prohibited offline.

The native supervisor constructs the required token argument inside the container,
redacts literal/URL-encoded credentials, drops oversized output lines and forwards
normal signals as world-saving SIGTERM. Docker receives a private environment
file. Trusted host administrators/service owners can inspect their own native
process; console redaction does not isolate a token from those administrators.

Gameplay uses assigned UDP and web TCP at +1. Legacy Steam query and RCON are
disabled rather than advertising an unverified A2S feature. Readiness uses /info
identity, version, joining-password flag and web port together with actual game
listeners. Offline test identity is not proof of SLG login or authenticated joins.
Network/Storage JSON updates are descriptor-anchored, bounded, atomic and reject
duplicate keys/non-finite values/excessive nesting. Unmanaged fields persist.
World names are path-bounded; full stopped-volume backups retain matching .eco,
SQLite, owner settings, private home and native extraction state.

Final exact-source agent-manager acceptance passed in 559.08 seconds: official Steam installation, two HTTP-ready starts, two normal SIGTERM exits 0 without OOM or forced kill, stopped SQLite quick_check, persistent owner files and reapplication of assigned ports. Minimum available host RAM was 29,073,047,552 bytes (27.08 GiB). Backend 512 suites / 4,097 tests, frontend 337 files / 1,619 tests, isolated PostgreSQL/Redis 70 suites / 375 tests, 14 Linux boundary tests, 37 shared-type tests, Go/vet, builds/lint, catalog and PL/EN/DE checks passed. These results cover explicit offline mode; owner SLG login and authenticated player joins remain untested. Signed host releases and exact-commit catalog CI remain publication gates, separate from runtime acceptance.

## NWN: owner modules and acknowledged managed checkpoints

Panel RC.61 / agent RC.50 adds the immutable official Beamdog 8193.37-17 native
Linux environment. One allocated UDP port, a genuine child PTY and a private user
directory are compiled capabilities. Owner modules/HAK/TLK files are required;
no campaign or silent test fixture is shipped. Slot 2 is bound to the selected
module in descriptor-anchored private metadata. Stop forces a fresh save, checks
native acknowledgement and changed SAV metadata, commits the marker, then quits.
Missing/mismatched state requires recovery; no implicit new world is permitted.

The adapter preserves opaque native identity and unrelated preferences, reapplies
managed aliases/ports, rejects unsafe files, redacts configured secrets and omits
oversized output lines. Native INI delimiter whitespace is significant. The
reserved 0/1 slots remain quick/autosaves. No shell is exposed through console
input. Backups must contain the complete stopped volume and matching checkpoint.
Original silent module tests cover native status, UDP, two normal exit-0/no-OOM
save/reload cycles and owner-state retention; client joins/NWNX remain untested.

Final NWN gates: 513 backend suites / 4,100 tests; 337 frontend files / 1,619 tests; 38 public-type tests; 14 selected Linux boundary tests; 50 installer/archive boundary tests; actual and curated Go/vet and type compilation; builds/lint, catalog and PL/EN/DE documentation checks. Isolated PostgreSQL/Redis tests passed 70 suites / 375 cases and removed only their own temporary resources. Matching signed host releases and exact-commit catalog CI remain publication gates. No existing service or panel deployment is changed.
