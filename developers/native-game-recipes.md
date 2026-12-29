---
title: "Native game recipes"
lang: en
version: development
reviewed: 2026-12-29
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
for installation, actual server startup, every published port, graceful stop
and restart. Tests must clean only their owned containers and volumes.

The opt-in agent test requires `TYRAVEX_NATIVE_STEAM_LIVE` set to the Egg key and
an explicit `TYRAVEX_GAME_TEST_DOWNLOAD_BUDGET` in bytes. Track aggregate incoming
traffic, failed attempts, image pulls and sampling margins. The 2026-12-29 task
has a combined 100 GB download cap. Never label unperformed player-join or public
firewall/discovery tests as passing.

Publish one accepted Egg at a time with an English commit and its own version
tag. Block provider entitlement failures explicitly rather than offering an
unusable installer. Existing services, worlds and credentials must remain intact.
