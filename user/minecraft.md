---
title: "Minecraft management"
lang: en
version: development
reviewed: 2026-12-19
---

# Minecraft management

Minecraft modules are enabled by workload capabilities and separate grants. Players, worlds, configuration, MOTD/icon, version/engine, extensions and diagnostics do not all follow from basic service viewing.

## Version and engine

Use the version/engine workflow to choose a supported engine and game version, inspect the plan and pinned artifact, then confirm the verified backup and operation. Unknown or recovery-required operations block another mutation. Restoring an operation snapshot is different from selecting an older JAR.

Vanilla, plugin engines and mod loaders have different world/content compatibility. Custom JAR detection is advisory; replacing a file manually must not trigger an automatic engine replacement. An unsupported adapter remains unavailable instead of promising an installation.

## Worlds and players

Create/import and activate worlds through the allowed actions. Skyblock-style worlds require a compatible world/template or generator; changing a label does not install a Skyblock plugin or invent a compatible world. Keep a backup before changing active worlds or deleting data.

Player reading, moderation, OP/deOP and world deletion have separate rights. Controls that require a running server need configured private Minecraft controls. The number of players is an observed status, not proof of console permission.

Configuration and MOTD edits must read the active configuration and preserve the panel's assigned address/port. A server-icon change can update the service presentation after the next supported observation. Network allocations remain administrator-owned.

## Engine-aware extension manager

The Minecraft submenu follows the detected engine: Vanilla has no extension
manager; Paper, Spigot and Purpur expose **Plugins**; Fabric, Forge and NeoForge
expose **Mods** and **Modpacks**. A folder named mods or plugins is not sufficient
engine evidence. An unknown JAR or a mismatch with the configured engine blocks
changes until the software identity is reviewed.

Browse Modrinth projects filtered to the server engine and Minecraft version.
Choose a compatible stable, beta or alpha release explicitly before preparing a
plan. The catalog offers search, sorting, pagination, project details and an
installed marker. Project descriptions remain in their upstream language.

**Installed files** includes manually uploaded JARs. Enable/disable renames an
exact inventory file between .jar and .jar.disabled, preserving its contents and
configuration. Remove retires the selected JAR, not its configuration directory.
Catalog version changes are available for projects installed through the panel;
manual files are not identified by guessing their names. Updating a disabled
project preserves its disabled state. Operation history is shown separately.

Stop the server before applying a plan. The agent creates and verifies a backup,
checks the inventory revision and independently validates the engine and files.
Plans expire after ten minutes, are bound to their actor and configuration, and
are consumed before dispatch. An uncertain result is never automatically replayed.
Review Diagnostics and the operation result before preparing another change.

Modrinth modpacks require an exact Minecraft and loader version. Unsupported
client files are skipped; unsupported destinations, untrusted download hosts and
invalid artifacts are rejected. The plan lists pinned files and replacements.
If the loader differs, the manager displays its requirement and links to a
prefilled software change form. Opening that form does not install anything;
the existing software preview, backup and confirmation remain mandatory.

## Installable engine Eggs

Vanilla, Paper, Spigot, Purpur, Fabric, Forge and NeoForge have separate official
Egg identities. Import and enable the desired Egg, assign it to a service, then
choose a supported game version. The optional build/loader field pins an exact
compatible release; leaving it blank resolves a stable default when saving.
The panel intersects upstream support with the Egg's allowed game versions.

Paper and Purpur use official server downloads. Fabric uses its versioned server
launcher. Spigot is compiled with official BuildTools in a dedicated Git/JDK
helper image. Forge (1.17+) and NeoForge run their official installers in a
temporary staging directory; generated libraries and required launcher files
are checked and published with the managed server artifact. The runtime starts
modern loaders through their generated argument file, without executing run.sh.

All six additional installers require service.minecraft.engines.v1 from the
agent and its matching workspace helper. Java is selected from official game
metadata. Initial installation records the immutable installer recipe in the
existing software configuration store; no database migration is needed.
Installation leaves the service stopped. Explicit start/stop/restart uses the
persisted recipe and the administrator's network allocation.

Software changes still require an explicit plan and a verified full-volume
backup. In-place changes within an engine are supported; untested cross-engine
world conversions remain blocked and may require an explicit reset. Importing
an Egg never changes an existing service's game version, loader or world.

Reading the catalog, inventory and history requires the extension-view grant;
mutations require the separate extension-management grant. Basic service viewing
does not grant either. Deploy the agent and matching Linux workspace helper
together: this manager requires capability service.minecraft.extensions.v2.
No database migration or service reinstallation is required.
Artifact downloads run in the configured Minecraft runtime image, which must
include a valid system CA trust store. TLS verification is mandatory. Local JAR
enable/disable/remove operations use the minimal helper without network access.
