---
title: "Game catalog review"
lang: en
version: development
reviewed: 2026-12-31
---

# Game catalog review

This is an implementation review, not a list of supported games. A banner and
a matching reference name do not establish native Linux support. Tyravex Eggs
and installers are original implementations; Pterodactyl metadata is consulted
only to identify the game, application, runtime and technical parameters.

Numbered artwork variants belong to one candidate. Similar product names are
kept separate until their binaries and configuration contracts are verified.
In particular, official Counter-Strike, ReHLDS and custom HLDS are distinct, as
are Assetto Corsa and its Freeroam/AI variant. DDNet and DDRaceNetwork have
separate technical references but resolve to one accepted DDNet Egg with two
supplied banner choices. The rejected historical Steam route remains documented
separately from the accepted official native archive.

The review uses the pinned Pterodactyl game-eggs revision
`cac6e2bcf7dc9da64a72ce9b767a07284f7002fa`. The remaining native-Linux-only scope
does not allow substituting Wine or Proton for a Windows executable.

| Banner group | Technical reference name | Tyravex review state |
| --- | --- | --- |
| nanolimbo | [NanoLimbo](https://github.com/Nan1t/NanoLimbo/releases/tag/v1.14.0) | Published as Egg 1.0.0 after exact-source install/status/console/clean-stop/restart acceptance and matching signed host releases |
| 7-days-to-die | [7 Days To Die](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/7_days_to_die/egg-7-days-to-die.json) | Existing published Egg; provider/account acceptance remains separate |
| Abiotic Factor | [Abiotic Factor](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/abiotic_factor/egg-abiotic-factor.json) | Excluded from this scope: requires a Windows runtime |
| Aloft | [Aloft](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/aloft/egg-aloft.json) | Excluded from this scope: requires a Windows runtime |
| alt-V | No current matching reference | Retired provider; no current replacement silently substituted |
| America's Army - Proving Grounds | [America's Army: Proving Grounds](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/americas_army/proving_grounds/egg-america-s-army--proving-grounds.json) | Published; isolated native lifecycle accepted |
| American Truck Simulator Dedicated Server | [American Truck Simulator Dedicated Server](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/truck-simulator/american-truck-simulator/egg-american-truck-simulator-dedicated-server.json) | Pending implementation and native acceptance |
| Among Us - Impostor Server | [Among Us - Impostor Server](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/among_us/impostor_server/egg-among-us--impostor-server.json) | Published; isolated native lifecycle accepted |
| Archean | [Archean](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/Archean/egg-archean.json) | Published; isolated native lifecycle accepted |
| Arclight | [Arclight](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/arclight/egg-arclight.json) | Published Egg 1.0.0; reviewed NeoForge/Fabric 1.21.1 profiles, four normal saved manager lifecycle cycles; failing Forge variant unavailable |
| ARK - Survival Ascended | [ARK: Survival Ascended](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/ark_survival_ascended/egg-ark-survival-ascended.json) | Excluded from this scope: requires a Windows runtime |
| Ark - Survival Evolved | [Ark: Survival Evolved](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/ark_survival_evolved/egg-ark--survival-evolved.json) | Blocked draft; official installation, world and authenticated RCON worked, but normal shutdown exits 139/SIGSEGV |
| Arma 3 | [Arma 3](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/arma/arma3/egg-arma3.json) | Pending implementation and native acceptance |
| Arma Reforger | [Arma Reforger](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/arma/arma_reforger/egg-arma-reforger.json) | Published; isolated native lifecycle accepted |
| Aska | [Aska](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/Aska/egg-aska.json) | Excluded from this scope: requires a Windows runtime |
| AssaultCube | [AssaultCube](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/cubeengine/assaultcube/egg-assault-cube.json) | Published; isolated native lifecycle accepted |
| Assetto Corsa (Freeroam + AI) | [Assetto Corsa (Freeroam + AI)](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/assetto_corsa/egg-assetto-corsa--freeroam--a-i.json) | Pending implementation and native acceptance |
| Assetto Corsa | [Assetto Corsa](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/assetto_corsa/egg-assetto-corsa.json) | Pending implementation and native acceptance |
| Astro Colony | [Astro Colony](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/astro_colony/egg-astro-colony.json) | Blocked draft: Game session and network acceptance pending |
| Astroneer Dedicated Server | [Astroneer Dedicated Server](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/astroneer/egg-astroneer-dedicated-server.json) | Excluded from this scope: requires a Windows runtime |
| Attack of the B-Team | [Attack of the B-Team](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/technic/attack-of-the-bteam/egg-attack-of-the-b--team.json) | Pending implementation and native acceptance |
| Automobilista 2 | [Automobilista 2](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/automobilista2/egg-automobilista2.json) | Excluded from this scope: requires a Windows runtime |
| Avorion | [Avorion](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/avorion/egg-avorion.json) | Published; isolated native lifecycle accepted |
| Banana Shooter | [Banana Shooter](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/banana_shooter/egg-banana-shooter.json) | Blocked draft: Steam entitlement rejected |
| Barotrauma | [Barotrauma](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/barotrauma/egg-barotrauma.json) | Published; isolated native lifecycle accepted |
| BATTALION - Legacy | [BATTALION: Legacy](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/battalion_legacy/egg-b-a-t-t-a-l-i-o-n--legacy.json) | Blocked draft: Bundled crash reporter blocks accepted startup |
| BeamMP Servers | [BeamMP Servers](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/beamng/beammp/egg-beam-m-p-server.json) | Published; isolated native lifecycle accepted |
| BetterCrewlink Server | [BetterCrewlink Server](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/among_us/bettercrewlink_server/egg-better-crewlink-server.json) | Pending implementation and native acceptance |
| Black Mesa | [Black Mesa](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/black_mesa/egg-black-mesa.json) | Unpublished candidate; prior complete lifecycle passed, but final-source recheck was interrupted by a Windows WHEA restart |
| blightfall | [Blightfall](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/technic/blightfall/egg-blightfall.json) | Pending implementation and native acceptance |
| brickadia | [Brickadia](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/brickadia/egg-brickadia.json) | Pending implementation and native acceptance |
| canvasmc | [CanvasMC](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/canvas-mc/egg-canvas-mc.json) | Published Egg 1.0.0; stable 26.3 / 1070, Java 25, TCP and two fully saved normal manager lifecycle cycles accepted |
| carrier-command-2 | [Carrier Command 2](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/carrier_command_2/egg-carrier-command2.json) | Excluded from this scope: requires a Windows runtime |
| citadel-forged-with-fire | [Citadel: Forged with Fire](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/citadel/egg-citadel-forged-with-fire.json) | Published; isolated native lifecycle accepted |
| classicube-mgc | [ClassiCube(MGC)](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/classicube/mcgalaxy/egg-classi-cube--m-g-c.json) | Pending implementation and native acceptance |
| clone-hero | [Clone Hero](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/clone_hero/egg-clone-hero.json) | Pending implementation and native acceptance |
| clusterio | [Clusterio](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/factorio/clusterio/egg-clusterio.json) | Pending implementation and native acceptance |
| colony-survival | [Colony Survival](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/colony_survival/egg-colony-survival.json) | Published; isolated native lifecycle accepted |
| conan-exiles-enhanced | [Conan Exiles Enhanced](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/conan_exiles/egg-conan-exiles-enhanced.json) | Pending implementation and native acceptance |
| conan-exiles | [Conan Exiles](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/conan_exiles/egg-conan-exiles.json) | Pending implementation and native acceptance |
| contagion | [Contagion](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/contagion/egg-contagion.json) | Deferred: declared Linux depot rejects anonymous access; complete native lifecycle is unverified |
| core-keeper | [Core Keeper](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/core_keeper/egg-core-keeper.json) | Blocked draft: Normal shutdown acceptance failed |
| counter-strike-1-6-rehlds | [Counter Strike 1.6 - ReHLDS](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/counter_strike/counter_strike_1.6_rehlds/egg-cs%201.6-rehlds.json) | Pending implementation and native acceptance |
| counter-strike-1-6-vanilla | [Counter Strike 1.6 - Vanilla](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/counter_strike/counter_strike_1.6/egg-counter-strike1-6--vanilla.json) | Published; isolated native lifecycle accepted |
| counter-strike-2 | [Counter-Strike 2](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/counter_strike/counter_strike_2/egg-counter--strike2.json) | Unpublished native candidate; clean-depot retry interrupted by shared Docker storage I/O failure after an earlier Steam verification job failed |
| counter-strike-source | [Counter-Strike: Source](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/counter_strike/counter_strike_source/egg-counter--strike--source.json) | Published; isolated native lifecycle accepted |
| craftopia | [Craftopia](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/craftopia/egg-craftopia.json) | Blocked draft: World persistence acceptance pending |
| cryofall | [CryoFall](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/cryofall/egg-cryo-fall.json) | Pending implementation and native acceptance |
| cs2d | [CS2D](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/cs2d/egg-c-s2-d.json) | Published; isolated native lifecycle accepted |
| cube-2-sauerbraten | [Cube 2: Sauerbraten](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/cubeengine/cube2/egg-cube2--sauerbraten.json) | Previous download-only deferral reopened; native acceptance pending |
| cuberite | [Cuberite](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/cuberite/egg-cuberite.json) | Published; isolated native lifecycle accepted |
| cubic-odyssey | [Cubic Odyssey](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/cubic_odyssey/egg-cubic-odyssey.json) | Excluded from this scope: requires a Windows runtime |
| curseforge-generic | [CurseForge Generic](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/curseforge/egg-curse-forge-generic.json) | Pending implementation and native acceptance |
| custom-hlds-engine-game | [Custom HLDS Engine Game](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/hlds_server/vanilla/egg-custom-h-l-d-s-engine-game.json) | Pending implementation and native acceptance |
| custom-rehlds-engine-game | [Custom ReHLDS Engine Game](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/hlds_server/rehlds/egg-custom-re-h-l-d-s-engine-game.json) | Pending implementation and native acceptance |
| hytale | [Hytale](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/hytale/egg-hytale.json) | Existing published Egg; provider/account acceptance remains separate |
| palword | [Palworld](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/palworld/egg-palworld.json) | Published; isolated native lifecycle accepted |
| dayz | [DayZ](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/dayz/egg-dayz.json) | Pending implementation and native acceptance |
| ddnet | [DDNet](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/ddnet/egg-d-d-net.json) | Published; isolated native lifecycle accepted |
| ddracenetwork | [DDRaceNetwork](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/ddracenetwork/egg-d-d-race-network.json) | Published; isolated native lifecycle accepted |
| dead-matter | [Dead Matter](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/dead_matter/egg-dead-matter.json) | Pending implementation and native acceptance |
| don-t-starve-together | [Don't Starve Together](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/dont_starve/egg-don-t-starve-together.json) | Published; isolated native lifecycle accepted |
| eco | [Eco](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/eco/egg-eco.json) | Native Eco: two exact-source manager cycles and complete regression gates passed; online owner login remains a deployment check |
| enshrouded | [Enshrouded](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/enshrouded/egg-enshrouded.json) | Excluded from this scope: requires a Windows runtime |
| et-legacy | [ET Legacy](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/wolfenstein_enemy_territory/etlegacy/egg-e-t-legacy.json) | Pending implementation and native acceptance |
| euro-truck-simulator-2 | [Euro Truck Simulator 2 Dedicated server](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/truck-simulator/euro-truck-simulator2/egg-euro-truck-simulator2-dedicated-server.json) | Pending implementation and native acceptance |
| fabric | [Fabric](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/fabric/egg-fabric.json) | Published Fabric Egg 1.0.1; supplied banner and existing icon gallery verified |
| factorio-modupdate | [Factorio-ModUpdate](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/factorio/factorio-modupdate/egg-factorio-modupdate.json) | Pending implementation and native acceptance |
| factorio | [Factorio](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/factorio/factorio/egg-factorio.json) | Published; isolated native lifecycle accepted |
| galactic-survival | [Empyrion: Galactic Survival](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/empyrion/egg-empyrion--galactic-survival.json) | Excluded from this scope: requires a Windows runtime |
| Fistful of Frags | [Fof](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/fof/egg-fof.json) | Published; isolated native lifecycle accepted |
| fivem | [FiveM](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/gta/fivem/egg-five-m.json) | Pending implementation and native acceptance |
| folia | Folia | Published Egg 1.0.0; exact manager installation, TCP status, persistent owner/world files and two fully saved clean lifecycle cycles accepted |
| fortresscraft-evolved | [Fortresscraft Evolved](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/fortresscraft_evolved/egg-fortresscraft-evolved.json) | Pending implementation and native acceptance |
| foundry | [Foundry](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/foundry/egg-foundry.json) | Excluded from this scope: requires a Windows runtime |
| foundry-vtt | [Foundry VTT](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/foundry_vtt/egg-FoundryVTT.json) | Pending implementation and native acceptance |
| frozen-flame | [Frozen Flame](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/frozen_flame/egg-frozen-flame.json) | Pending implementation and native acceptance |
| ftb-server | [FTB Server](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/ftb/egg-ftb-installer.json) | Pending implementation and native acceptance |
| garrys-mod | [Garrys Mod](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/gmod/egg-garry-s-mod.json) | Published: original stable Sandbox Egg1.0.0, panelrc32 /agentrc21; fresh A2S/console/clean-quit acceptance and matching signed hosts passed |
| glowstone | [Glowstone](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/glowstone/egg-glowstone.json) | Deferred pending dependency maintenance: native stable lifecycle passes, but both official channels contain affected dependencies |
| gomint | [GoMint](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/bedrock/gomint/egg-go-mint.json) | Deferred: both official downloadable packages bundle affected Log4j Core 2.13.3; no executable acceptance claimed |
| grand-theft-auto-connected | [Grand Theft Auto Connected](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/gta/gtac/egg-grand-theft-auto-connected.json) | Published; isolated native lifecycle accepted |
| ground-branch | [Ground Branch](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/ground_branch/egg-ground-branch.json) | Pending implementation and native acceptance |
| half-life-2-deathmatch | [Half-Life 2: Deathmatch](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/half_life_2_deathmatch/egg-half--life2--deathmatch.json) | Published; isolated native lifecycle accepted |
| hexxit | [Hexxit](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/technic/hexxit/egg-hexxit.json) | Pending implementation and native acceptance |
| hogwarp | [Hogwarp](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/hogwarp/egg-hogwarp.json) | Pending implementation and native acceptance |
| holdfast-naw | [Holdfast NaW](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/holdfast/egg-holdfast-na-w.json) | Published Egg 1.0.0; Nations At War / Frontlines profiles and two native saved lifecycle cycles accepted |
| humanitz | [HumanitZ](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/humanitz/egg-humanit-z.json) | Pending implementation and native acceptance |
| hurtworld | [Hurtworld](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/hurtworld/egg-hurtworld.json) | Deferred: native A2S passed at4GiB, Linux stdin ignored and saved shutdown unconfirmed; see review below |
| icarus-dedicated | [Icarus-Dedicated](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/icarus/egg-icarus--dedicated.json) | Pending implementation and native acceptance |
| insurgency-sandstorm | [Insurgency: Sandstorm](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/insurgency_sandstorm/egg-insurgency--sandstorm.json) | Pending implementation and native acceptance |
| iw4x | [IW4x](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/cod/iw4x/egg-iw4x-mw2.json) | Pending implementation and native acceptance |
| just-cause-3-multiplayer | [Just Cause 3 Multiplayer](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/just_cause/just_cause_3/egg-j-c3-m-p.json) | Pending implementation and native acceptance |
| killing-floor-2 | [Killing Floor 2](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/killing_floor_2/egg-killing-floor2.json) | Pending implementation and native acceptance |
| kissmp-server | [KissMP Server](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/beamng/kissmp/egg-kissmp.json) | Published; isolated native lifecycle accepted |
| krypton | [Krypton](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/krypton/egg-krypton.json) | Pending implementation and native acceptance |
| ksp-dmp | [KSP DMP](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/ksp/DMP/egg-k-s-p-d-m-p.json) | Pending implementation and native acceptance |
| ksp-lmp | [KSP - LMP](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/ksp/LMP/egg-k-s-p--l-m-p.json) | Pending implementation and native acceptance |
| lac-online-public-server | [LAC-Online Public Server](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/losangelescrimes/egg-l-a-c--online-public-server.json) | Pending implementation and native acceptance |
| Los Angeles Crimes Online | No current matching reference | Pending implementation and native acceptance |
| left-4-dead-2 | [Left 4 Dead 2](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/left4dead_2/egg-left4dead_2.json) | Published: original L4D2 Egg1.0.0, panelrc33 /agentrc22; fresh and three-mode A2S/console/clean-quit tests and signed hosts passed |
| left-4-dead | [Left 4 Dead](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/left4dead/egg-left4dead.json) | Pending implementation and native acceptance |
| -limbo | [Limbo](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/limbo/egg-limbo.json) | Published; isolated native lifecycle accepted |
| levilamina | [LeviLamina](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/bedrock/LeviLamina/egg-levi-lamina.json) | Pending implementation and native acceptance |
| LiteLoaderBDS | No current matching reference | Pending implementation and native acceptance |
| longvinter | [Longvinter](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/longvinter/egg-longvinter.json) | Pending implementation and native acceptance |
| magma | [Magma](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/magma/egg-magma.json) | Pending implementation and native acceptance |
| midnight-ghost-hunt | [Midnight Ghost Hunt](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/midnight_ghost_hunt/egg-midnight-ghost-hunt.json) | Pending implementation and native acceptance |
| mindustry | [Mindustry](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/mindustry/egg-mindustry.json) | Published; isolated native lifecycle accepted |
| minetest | Minetest / Luanti | Published Luanti 1.0.0; exact manager installation and UDP/world/lifecycle accepted |
| modiverse | [Modiverse](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/modiverse/egg-modiverse.json) | Pending implementation and native acceptance |
| modrinth-generic | [Modrinth Generic](https://raw.githubusercontent.com/pterodactyl/game-eggs/cac6e2bcf7dc9da64a72ce9b767a07284f7002fa/minecraft/java/modrinth/egg-modrinth-generic.json) | Pending implementation and native acceptance |
| quake-live | Quake Live | New supplied banner; queued, not accepted or published |
| quilt | Quilt | Published Egg 1.0.0; real manager install, TCP status, persistent worlds and two fully saved clean stops accepted |

## Current resource policy — December 30

The owner explicitly removed the earlier 100 GB aggregate download cap. The owner subsequently removed artificial download and test-server disk limits; monitor actual free space, including temporary installation/cache copies. Historical budget checkpoints below remain evidence of earlier decisions, not current blockers. Reopen download-only deferrals (CS2, Black Mesa, ARK Survival Evolved and Cube 2 Sauerbraten) for individual disk and native lifecycle review. After each tested and published Egg, remove only its owned disposable containers/volumes and download cache; preserve source, logs and user services. The three candidates initially used separate disposable resources. Large acceptance is now sequential and paused after repeated Windows WHEA restarts. ARK is a blocked draft; neither active candidate is marked published until its complete gate passes.

## Acceptance boundaries

Published native entries passed installation, actual startup, assigned game
socket checks, normal stop and a fresh restart on disposable resources. Client
joins, public discovery, firewall rules and player-progress persistence require
target-host acceptance. Hytale additionally requires the owner to complete the
official account authorization flow.

Core Keeper installed and opened a direct-connect session, but normal shutdown
did not finish within the acceptance window. Craftopia did not produce the
required save evidence without a real client. Banana Shooter rejected anonymous
installation. These candidates remain outside the installable catalog and agent
capabilities; see their notes in the [Eggs repository](https://github.com/Tyravex/tyravex-eggs/tree/main/drafts/games).

The official [alt:V homepage](https://altv.mp/) reports that the platform has
shut down. No replacement is silently substituted for that banner.

The December 2026 Steam metadata review estimated about 61 GB for Counter-Strike
2 alone. The initial task had a combined 100 GB download cap, including failed
attempts and image pulls; the current resource policy above supersedes it.
Historical budget constraints are recorded as unperformed acceptance,
never as a game or platform failure.

## Artwork workflow

On the maintainer host, `BaneryTyravex/gotowe` contains artwork for published
Eggs. `BaneryTyravex/problematyczne` contains artwork with a documented lifecycle,
provider, native-platform or total download-budget blocker. New files remain in the root queue until
reviewed. Moves preserve checksums, do not overwrite existing files and keep
numbered variants together.

Runtime-generated bot/server icons and repository artwork retain their existing
selection precedence. Moving maintainer source images does not change installed
service files or publish an update by itself.

## Dedicated client acceptance

Astro Colony is a deliberately blocked draft. Six native attempts installed
and answered A2S, but did not establish game-session readiness and the complete
accepted lifecycle. Startup logs alone and Steam virtual ports do not prove a
working direct join. A licensed-client connection, world save and fresh restart
must resolve this uncertainty before activation. No Steam authentication checks
were disabled. The intended fixed-port prototype is archived, not advertised.

BATTALION: Legacy is also excluded from installation. Its native files were
downloaded, but the bundled crash reporter required an obsolete SSL library
and the reviewed startup variants did not reach accepted game readiness. No
obsolete SSL library was added to the shared runtime.

## Download-bounded acceptance snapshot

The 2026-12-29/30 maintainer batch has a 100 GB total download ceiling, not a
100 GB allowance per game. Its record contains 75 uniquely identified measured
attempts, including failures: 78,760,998,761 sampled network bytes. Separately
reviewed archive downloads total 1,147,058,867 bytes. A 10 GB allowance covers
early/image/unmeasured traffic, with 10% protocol/sampling margin and a 500 MB
allowance for one interrupted attempt. The resulting conservative estimate is
about 98.43 GB; the retained working ceiling remains 99 GB. These estimates are
not a provider billing meter. Further large downloads are paused.

Sauerbraten is an original, non-installable draft. Its official Linux archive
and private configuration tests were reviewed, but uncached installation did
not finish within bounded attempts. One SourceForge redirect was rejected as
unreviewed; other attempts reached their transfer limits. The cause of measured
traffic exceeding archive length remains unresolved. No partial capability or
weakened host validation is shipped. Its prepared code remains archived for
later acceptance, and the supplied banner belongs in `problematyczne`.

At that historical checkpoint CS2, Black Mesa and ARK: Survival Evolved had not
been installed because their reviewed compressed Linux depots exceeded the
remaining allowance. That allowance has since been removed and all three
candidates are undergoing real native acceptance. The old checkpoint is not a
current blocker or a claim that each server needs more than 100 GB.

At this snapshot, 111 banner groups are recorded: 24 completed groups,
20 blocked/deferred groups and 67 pending groups. DDNet's two named banner
groups represent one Egg; completed groups also include previously published
Egg artwork. Newly arriving files are queued, not silently marked accepted.
Panel v1.0.0-rc.14 and agent v0.5.0-rc.3 publish the accepted runtime changes;
existing services are not upgraded or restarted by creating these releases.

KissMP 1.0.0 passed two isolated native ZIP installation, managed UDP, stop and
fresh-restart cycles. All 18 archive security cases, owner JSON preservation,
full backend/frontend regressions and translations passed. These changes are
released in panel v1.0.0-rc.15 and agent v0.5.0-rc.4; earlier releases without
these native capabilities cannot install the new recipes.

Cuberite 1.0.0 passed a real Minecraft status/ping exchange, allocated TCP,
nonempty saved region files after normal SIGINT stop and fresh restart. Its
INI module retains repeated world/plugin entries; Java server tools are not
advertised for this C++ engine. The initial buffered-output readiness failure
is retained in the test ledger and was corrected before publication.

The latest small-package continuation adds KissMP and Cuberite. Its local
ledger includes all 75 measured live attempts, including failures, plus
1,175,365,887 bytes of separate artifact reviews. With the retained early
transfer reserve, interrupted-attempt bound and 10% margin, the conservative
checkpoint is 98,430,001,112 bytes. No further large game is downloaded under
this batch limit; queued artwork is not a claim of completed installation.

Panel v1.0.0-rc.15 has passed all exact-source CI checks, including isolated
database/setup, image replacement/rollback and pluginless builds, and carries
all four signed update assets. Agent v0.5.0-rc.4 has passed its CI/release
workflow and publishes sixteen platform/helper/manifest assets. These are
release candidates; no existing panel Docker, agent or service was restarted.
The observed non-blocking CI warning about older GitHub Actions targeting
Node.js 20 remains a future workflow maintenance item.

## BeamMP continuation

BeamMP 1.0.0 is published with panel v1.0.0-rc.16 and agent v0.5.0-rc.5.
The original installer pins one ELF64 binary; allocated TCP and UDP share the
same number. Private Keymaster configuration stays outside the editable
project. The live test covers installation, effective configuration, repeated
application console input, normal exit and data-preserving restart. The
supervisor owns the child input pipe so a normal application exit is not
blocked by Docker stdin attachment. The failed intermediate lifecycle trials
remain in the download ledger; they are not described as successful tests.

All official registry entries now declare their first supporting panel release.
The minimum is catalog metadata, not a change to an immutable Egg manifest.
Panel RC.16 enforces it at preview and import; older panels may ignore the
additive field, so capability and readiness checks remain essential. German
1.2.40 includes the corresponding compatibility and BeamMP explanations.

CS2D 1.0.0 is published with panel v1.0.0-rc.17 and agent v0.5.0-rc.6.
Two-package installation, application UDP ping, normal stop and a fresh
restart with retained data passed. German 1.2.41 includes its configuration
guidance. Its exact-source CI and signed host release assets were verified
before publication and moving the banner into the completed directory.

## GTA Connected and Mindustry continuation

GTA Connected 1.0.0 is published with panel v1.0.0-rc.18 and agent
v0.5.0-rc.7. Native installation, a real HTTP resource-server response,
allocated TCP/UDP, normal SIGINT stop and a fresh restart with retained
owner resources passed. Supported game selection does not claim that
multiplayer synchronization for every game was exercised.

Mindustry 1.0.0 is published with panel v1.0.0-rc.19 and agent
v0.5.0-rc.8. The 160.9 JAR and Java 21 image are pinned. Its supervisor
waits for a fresh acknowledged world save before normal exit; the next
process loads that world. A failed save keeps the process running for
recovery. CLI attach timing was replaced in acceptance by the real agent
Docker attach adapter. The Windows process-argument boundary was corrected
by selecting only the current game's launcher modules. Transfer targets
build derived runtime images locally instead of pulling private local tags.

Mindustry validation includes all Go tests and vet, 50 Linux archive/config/
supervisor boundary tests, 40 backend Egg suites / 259 tests, 32 shared
contract tests, 30 Egg frontend tests, production builds, the exact German
1.2.43 ZIP against both hosts, and 267 catalog tests with two existing skips.
The real isolated lifecycle test verifies both listeners, version/status
commands, normal saved-world shutdown and a fresh-process load. Exact-source
host CI, the four signed panel update assets and sixteen agent release assets
were verified before publishing the Egg and moving its banner.

## Limbo continuation

Limbo Egg 1.0.0 is published with panel v1.0.0-rc.20 and agent v0.5.0-rc.9.
The upstream 2026.0.6-ALPHA / Minecraft 26.4.1 designation remains visible.
Its Jenkins API returned 403; the exact official Modrinth JAR is pinned instead.
Actual installation, real Minecraft status/ping, allocated TCP, normal stop,
fresh restart, owner-data preservation and port reapplication passed. This does
not establish real client/proxy compatibility or public network reachability.

Validation covers 54 isolated Linux boundary tests, 41 backend Egg suites /
261 tests, all Go tests and vet, five real native-configuration regressions,
repeated Docker console attachments, 32 shared contracts, the full frontend
(335 files / 1612 tests), production builds, the exact German 1.2.44 ZIP against
both hosts, and 269 catalog tests with two existing skips. Exact-source host CI
and all four signed panel / sixteen agent release assets passed verification
before publishing the Egg and moving its supplied banner.

At the Limbo checkpoint the inventory contained 111 banner groups / 116 images: 27 completed,
20 problematic and 64 queued. All 41 official catalog entries declare the first
supporting panel release; ten native archive recipes match exactly between
panel contracts and the agent. The conservative local download checkpoint is
98,926,481,806 bytes, including failed attempts, separate artifact reviews,
early/interrupted-transfer reserves and a 10% margin. The retained 99 GB working
ceiling leaves 73,518,194 bytes for further bounded work, below the user's
100 GB total cap. Freeing disk space does not reset that download allowance.
No existing user panel Docker, agent, service or database was changed.

## Current platform evidence

Do not classify a game from an old reference runtime alone. Funcom's
[Enhanced patch notes](https://forums.funcom.com/t/conan-exiles-enhanced-patch-notes/296991)
announce native Linux dedicated servers for Conan Exiles Enhanced on 5 May
2026; the [official Linux server guide](https://exiles-enhanced.inflexion.io/servers/linux/)
describes that separate product. The legacy Conan Wine recipe is not evidence
that Enhanced requires Windows. Both banners remain queued for variant/depot
review and actual lifecycle acceptance within a separately sufficient download
allowance. No Conan game payload was downloaded during this check. Likewise,
Mono executables must not be excluded merely for an `.exe` filename.

## Impostor continuation

Impostor Egg 1.0.0 is published with panel v1.0.0-rc.21 and agent
v0.5.0-rc.10 after exact-source CI and signed host release asset verification.
The provider archive and Microsoft ASP.NET Core 10.0.16 are pinned separately.
The runtime is isolated from owner game files and verifies official SHA-512
before bounded regular-file extraction. No arbitrary installer script is run.

Two real isolated lifecycle attempts passed, including HTTP and matchmaking
responses, both allocated listeners, normal stop, fresh restart, preserved owner
settings and endpoint reapplication. Validation also passed 61 Linux boundaries,
44 backend suites / 286 tests, 32 shared contracts, 30 Egg frontend tests,
production builds, all Go tests/vet, the exact German 1.2.45 package against both
hosts and 271 catalog tests with two existing skips. External HTTPS, real clients
and third-party mods are explicitly separate acceptance.

This review found that native/Hytale transfer snapshots did not retarget project
ports with the network group. The shared retarget helper now handles both families;
Impostor additionally binds the target IPv4 in its plan and revalidates it before
cutover. The advertised address comes from administrator-owned node configuration,
not an editable user environment variable. Missing concrete IPv4 blocks readiness.

Historical checkpoint before the December 30 batch: 111 banner groups / 116 images; 28 completed, 20 problematic and 63 queued. All 42 official entries declare minimum panel versions; eleven native archive recipes match panel and agent. Conservative local download accounting is 98,983,073,522 bytes, including both successful Impostor attempts, the single runtime download, artifact reviews and retained reserves. At that checkpoint the user cap was 100 GB total; the user subsequently removed the aggregate download and test-disk caps. Physical host headroom is still monitored. Existing user services, agent, panel Docker and database were not changed.

## December 30 concurrent Steam acceptance interruption

Black Mesa and ARK: Survival Evolved completed official depot installation.
Black Mesa loaded dm_crossfire on the assigned game port, but its A2S probe must
target the actual container interface rather than loopback; the corrected probe
still requires a real retry. ARK had not completed world/save/restart acceptance.
The fresh CS2 retry was interrupted during download after an earlier Steam job
failed verification. None of these candidates is published or accepted.

The shared Docker engine reported read I/O errors and a containerd metadata
panic. Its data VHDX is physically on Windows C:, which briefly had about 1 GB
free despite ample D: and virtual ext4 capacity. This identifies a storage
incident; it does not prove that game files or user databases are corrupt.
Own test processes were stopped. A standard shared-engine restart was rejected
by automatic approval review because explicit authorization for that shared
restart was missing; no restart, database repair, metadata deletion or global
Docker cleanup was attempted. Preserve existing volumes and obtain approval
before recovering the shared engine. Then remove only verified task caches,
check both physical host volumes and resume one large acceptance at a time.
Moving Docker's disk image to D: is a separate operator decision.

## December 30 approved Docker recovery

The operator authorized a shared Docker Desktop restart with volumes preserved.
Restarting Desktop and its distribution alone left the WSL kernel's failed loop
device in place. A full Docker-only WSL shutdown followed by Desktop startup
restored engine 29.2.1. The existing panel API, PostgreSQL and Redis report healthy;
no panel images were rebuilt or updated. No filesystem repair, metadata deletion,
volume reset or broad Docker cleanup was performed.

The before/after volume audit confirms that only the three task-labelled download
caches were removed. All other volumes were preserved. One unnamed stale list
entry cannot be inspected and was left untouched. Physical C: remains the Docker
storage drive; ample D: space does not substitute for C: headroom. New acceptance
checks inspect physical host free space and run large games sequentially.

Black Mesa passed the resumed real acceptance with the corrected container-interface
A2S probe: dm_crossfire, the assigned UDP listener, player capacity, actual console
acknowledgement, two clean normal exits and preserved owner data/configuration on
restart. Its own test volume was removed after success. Publication remains pending
the corresponding verified host releases. ARK and CS2 require their own completed
real acceptance; Black Mesa results do not imply their success.

## December 30 ARK control regression findings

Real ARK acceptance exposed case-sensitive INI properties and repeated Unreal
owner entries that a generic ConfigParser writer did not preserve. The dedicated
ARK editor now preserves owner lines and repeated entries while emitting the
reviewed managed keys with canonical casing. Its isolated regression covers
case variants, repeated arrays, symlinks, invalid sections and private credentials.
Readiness requires both A2S and authenticated private RCON rather than a buffered
startup log. Normal stop requires an explicit World Saved response and stable save
metadata before DoExit; an unacknowledged save must never trigger shutdown.

The real server reached its world, advertised the expected capacity and answered
authenticated control after the INI correction. It still exited with SIGSEGV / 139
during normal shutdown, including with the save acknowledgement guard. It remains
unaccepted and unpublished; neither a saved file nor a stopped container converts
that result into a clean exit. CS2 also remains incomplete after the storage incident.
Black Mesa's earlier real lifecycle pass must be rechecked against the final source
before the batch publication gate is satisfied.

An unpublished hardening candidate sets soft/hard RLIMIT_CORE to zero, verified in a real small
container. WSL uses a host-owned piped crash collector that can still write reports
despite this limit. Three exact reports belonging to these isolated ARK attempts
were identified from executable, timestamp, PID and size, then removed individually.
Other crash reports were preserved. Physical host monitoring interrupted the attempts
when C: headroom dropped; no new candidate release was published.

The operator subsequently instructed that Docker data remain in place. If physical
space is insufficient, pause downloads and wait; do not relocate storage or apply
broad cleanup. No actual panel image or running agent upgrade was performed.

## Repeated Windows WHEA restart checkpoint

Black Mesa's final-source attempt and a full panel test run were interrupted by a
Windows bugcheck. Two unexpected shutdown records carry WHEA bugcheck 0x124,
parameter 0x10 (device-driver error source). The exact failing component is not
established. Healthy disk status does not rule out a hardware or driver fault.
A temporary SetThreadExecutionState request prevents idle sleep while work runs;
it does not prevent bugchecks or change the power plan or hardware safeguards.
Heavy game acceptance is paused pending the operator's decision. Lightweight
catalog and source checks can continue; an interrupted run is not a pass.

ARK's experimental implementation and supplied artwork are preserved under the
Egg repository's drafts directory, outside the active registry, schema recipes
and compiled capabilities. Normal-stop exit 139 remains its concrete acceptance
blocker. Black Mesa and CS2 remain unpublished candidates awaiting final lifecycle
checks and matching host releases. Owned test volumes are preserved.

## December 31 lightweight publication checkpoint

NanoLimbo 1.0.0 is published with its original supplied banner after real, bounded
manager installation/lifecycle acceptance and exact-commit catalog CI. It uses
panel 1.0.0-rc.22 and agent 0.5.0-rc.11; both signed releases passed full source
and package gates. German Language Pack 1.2.46 carries the matching guidance.
The running Docker panel, agent and customer services were not upgraded.

Paper and Purpur each receive a separate artwork-only Egg 1.0.1 release, with
unchanged installer/runtime/network contracts, first-support panel rc.8 and the
existing 20-icon galleries. Their supplied banners are copied unchanged and
checked by PNG signature and SHA-256. Each exact commit passed catalog CI before
its individual tag. These changes do not claim new game-runtime acceptance.

The local inventory now records 154 banner groups / 161 images: 32 ready,
17 concretely blocked and 105 pending. Numbered variants remain grouped. Newly
supplied names are queued rather than automatically advertised as supported.
Large acceptance stays paused after the unresolved Windows WHEA failures and
near-minimum physical C: headroom. The task does not relocate shared Docker data,
run hardware stress tests or clear unrelated resources. Only the two successful,
labeled NanoLimbo test volumes were removed after publication.

## open.mp lightweight publication checkpoint

The original open.mp Egg 1.0.0 is published at `tyravex.openmp.vanilla-v1.0.0`
(`e2f02c0ec56d3bbe95783e383363df85087e3444`), with its supplied GTA San Andreas banner unchanged.
Exact-commit catalog CI passed: 284 tests passed and two existing Windows-only
skips. The catalog now contains 38 v2 entries and six legacy entries.

Real manager installation and two lifecycle cycles passed in 21 seconds under
256 MiB RAM and 0.25 CPU. Checks covered actual SA:MP UDP status, capacity,
console acknowledgement, exit-0/no-OOM normal stops, preserved owner files and
settings, and correction of a manually edited port. This does not claim public
discovery or a real player join. A first non-TTY prototype exposed Docker stdin
reattachment behavior; the accepted recipe uses the existing terminal supervisor.

Signed panel 1.0.0-rc.23 and agent 0.5.0-rc.12 passed their full source and release
gates. Their signatures, continuity with the prior trusted public keys, source
identity where present, and published asset digest/size metadata were verified
before publishing the Egg. German Language Pack 1.2.47 passed all five checks.
The initial panel CI run caught only formatting in the new regression test;
the corrected exact commit passed every job before tagging. No gate was bypassed.

Only the successful, labeled and unattached open.mp test volume was removed
after publication. Existing panel containers, agent and customer services were
not upgraded. No database migration was necessary.

The inventory is now 154 groups / 161 images:
33 ready, 17 blocked and 104 pending.
Nukkit is still a compatibility prototype, not an accepted or published Egg:
its current upstream uses NetherNet rather than the old RakNet status protocol.
It requires dedicated TCP signaling/UDP media validation with online
authentication retained. Heavy server tests remain paused because the Windows
WHEA fault is unresolved and physical C: storage remains near its reserve.

## Luanti / Minetest Game publication checkpoint

Luanti Egg 1.0.0 is published with the unchanged supplied Minetest banner. It
requires panel 1.0.0-rc.24 and agent 0.5.0-rc.13. Full exact-source CI and signed
release checks passed before the Egg push; exact catalog CI passed before its
individual tag. German Language Pack 1.2.48 carries the corresponding guidance.

The recipe uses the ROllerozxa 5.18.0 headless build linked by official Luanti
documentation, separately identified from an official binary release, plus
official Minetest Game commit 2617ea9081882955f16a98bb0298fab656e351eb. Their two
immutable packages total 6,030,670 bytes. No client/music package is downloaded.
The known unused compatibility symlink is omitted, never followed or created.

Real manager installation and two lifecycle cycles passed in 17 seconds under
256 MiB RAM and 0.25 CPU: real UDP replies, world/SQLite files, complete port
mapping, exit 0/no OOM, preserved owner files and port reapplication. A review
found that a server name could open a nested/multiline settings context; the
same rejection now applies in panel types, agent variables and the file writer.
Ten Linux boundary/package tests, 32 shared contracts, 13 API/tag tests and
286 catalog tests passed, with two existing Windows skips. One initial broad
installer test container exceeded its 128 MiB memory limit; the bounded new
regressions passed separately, and complete Linux source CI passed remotely.

Nukkit 1.26.70 now answers real NetherNet GET /v1/join with online authentication
enabled, acknowledges console input and cleanly stops/restarts with preserved
worlds and operator identity. Its UDP media socket is lazy and needs an
authenticated client session. It remains a prototype outside released recipes;
no authentication check was disabled and a legacy RakNet response is not used
as a false readiness gate. Luanti log output is supported; interactive ncurses
input is not advertised.

Quake Live and Quilt banners arrived during the batch and are queued. New
container downloads pause near the physical C: reserve; neither deleting a
Docker volume nor free space on D: proves host C: space was recovered. The
unresolved Windows WHEA fault remains separate from idle sleep prevention.
Only labeled, unattached resources belonging to these light tests were removed.
Existing customer services, running agent, Docker panel and database remain
unchanged. No migration or Docker data relocation was performed.

Current inventory: 156 banner groups / 163 images; 34 ready, 17 blocked, 105 pending.

## Quilt acceptance boundary

Quilt Egg **1.0.0** requires panel **1.0.0-rc.25** and agent **0.5.0-rc.14** (`service.minecraft.quilt.v1`). Egg, game, loader, installer and host versions remain independent. Capability validation covers both installation readiness and direct software-plan requests.

Real isolated acceptance uses Minecraft **1.21.8**, Quilt Loader **0.30.2**, official installer **0.15.1**, Java 21, 1536 MiB RAM and one CPU. It proves manager installation, detected engine identity, actual Minecraft TCP status, persistent world/owner data, assigned-port correction and two completely saved exit-0/no-OOM stops. Negative tests reject hostile installer coordinates, interrupted library ZIPs, escaping launcher paths and altered generated bindings. No public client join or arbitrary third-party mod compatibility is implied. Quilt modpacks and automatic cross-engine world conversion remain unaccepted. See the [reviewed contract](https://github.com/Tyravex/tyravex-eggs/tree/main/eggs-v2/games/minecraft-java-quilt).

## December 31 Docker relocation and Quilt publication

This checkpoint supersedes the earlier C: storage and queued-Quilt notes.
The operator authorized Docker Desktop's native data relocation to
`D:\DockerDesktopWSL`. Both active WSL disks and the effective setting were
verified. The obsolete 180.4 GiB offline migration backup was removed only
after retained-resource, database/backend health, volume I/O and DNS checks.
Two audited abandoned acceptance stacks were retired: 12 containers, eight
volumes and four networks. Customer services, panel/database volumes and
image identities were preserved. No live panel/agent upgrade or SQL migration
was performed. The prior Windows WHEA fault remains unresolved; relocation
does not establish that the hardware problem is repaired.

Quilt Egg 1.0.0 is published as `tyravex.minecraft.java.quilt-v1.0.0`. All six exact-commit panel CI
jobs, Linux/Windows agent checks, signed host releases and trusted-key
continuity passed before catalog publication. The actual committed catalog
passed 287 tests with two existing Windows skips. Exact-source local tests
passed 469 backend suites / 3980 tests and 335 frontend suites / 1612 tests.
The supplied banner is byte-identical to the source and is now in `gotowe`.

Real acceptance exposed an upstream installer returning success with a
truncated library and SIGTERM failing to confirm world saving. Bounded JAR
integrity checks now retry the same verified installer once; normal Quilt
stop sends the application's stop command and verifies saved dimensions,
exit 0 and no OOM. Two full cycles passed with persistent owner/world data.

Inventory at this checkpoint: 171 banner groups / 178
images; 35 ready-folder groups, 17 blocked
and 119 pending. Folder placement alone is not release acceptance.
New artwork continues to arrive, so these numbers are a dated snapshot.

## Folia acceptance boundary

Folia is a separate official Minecraft engine, not a Paper configuration profile.
The reviewed build is 1.21.8 / 6 from PaperMC's v3 API; a dedicated capability
blocks installation and direct software plans on older agents. The Paperclip
bootstrap is shared, so bounded identity inspection must recognize the bundled
Folia API before Paper markers. Unreviewed Paper plugin installs are not exposed.
Real acceptance uses a small flat world; its result is not a production load or
third-party plugin compatibility claim.

Folia Egg 1.0.0 is now published after exact-source host CI, signed-release
verification, trusted-key continuity and committed-catalog checks. Its real
acceptance confirms TCP status, assigned-port correction, persistent owner
files and all three saved dimensions over two exit-0/no-OOM cycles. The
normal shutdown marker is `Saved all worlds`, distinct from Quilt's marker.
Shared wire/save test helpers are extracted into a dedicated Minecraft module.
The original Folia banner moved to `gotowe` only after the individual Egg tag.
No live deployment command or SQL migration was issued by this work.

During testing, the existing independent host updater processed a manually
requested (`automatic: false`) panel update to rc.25. Its resulting panel
containers are healthy; an exact retained-resource comparison confirmed that
all other containers and all retained volumes remained unchanged. This
observation supersedes the earlier snapshot that the live panel stayed rc.22.
It does not attribute the manual request to a particular person.

## Rust Standard / Auto Wipe acceptance

The single Rust Egg has Standard and explicit Auto Wipe profiles. Actual
isolated acceptance installed App 258550, started twice, queried the private
WebRCON control, corrected an edited server port, retained owner data and
confirmed nonempty world saves over both stops without OOM. Rust's saved quit
may report a raw child exit 137; acceptance requires explicit current-start
save/quit/zero-OOM receipt instead of treating arbitrary 137 as success.

The real map wipe created and verified a complete safety backup before map
removal. Blueprint and owner markers survived. Separate tests cover both
scopes, restore from backup, missing consent, invalid paths, symlinks, backup
budget, stale/failed shutdown and no automatic restart after wipe failure.
This does not claim public player-join, staging or production map-load testing.

The supplied rust-autowipe banner belongs only to the Auto Wipe profile;
Standard retains its category fallback. No third-party Egg implementation is
copied. Staging, Factorio mod-update and Purpur crossplay presets remain plans
until separately accepted. Live panel containers are not upgraded by this work.

## Sauerbraten re-review after the old batch limit

The earlier 0.1.0 draft was blocked by the old download budget, not by an absent
Linux server. A new exact-source manager test completed in 131 seconds:
official archive installation, real parsed query responses, two SIGINT stops
with raw exit 130/no OOM, allocated-port correction and owner persistence.
Measured network reception was 3,478,588,279 bytes, including transport traffic;
the verified archive itself is 985,823,440 bytes. Keep these measures distinct.

The ready Egg requires panel rc.28 and agent rc.17; the original draft remains
historical evidence, not an alternative executable profile. Its banner moves
to gotowe only after matching signed host releases and the individual Egg tag.
No live services are restarted and no SQL migration is required by this recipe.

## Necesse native acceptance

One Egg covers three original banner variants. Public Steam depot metadata
reported 114,521,136 download bytes /304,230,157 installed bytes. These figures
are metadata, not network-transport totals. A fresh real manager installation
and two complete start/players/save/stop cycles passed in 66.39 seconds with
267,004,428 measured received bytes. Initial non-TTY console attempts failed;
they were not accepted as working support. TTY processing passed both a reused
test world and a fresh installation.

Evidence checks the actual bound game UDP, allocated-port correction, private
configuration permissions, retained owner settings, nonempty CRC-valid ZIP
worlds and saved shutdown receipts from each current start. No user secret,
real client join, public discovery or multiplayer load is included. Only owned
test data is removed after signed host releases and the individual Egg tag.

## No More Room in Hell readiness review

Official App 317670 metadata reported 3,313,646,912 download bytes and
6,075,846,986 installed bytes. The native ELF32 server loads its supplied Source
libraries; no Windows compatibility layer is used. At review A2S identified
NMRiH: Classic 1.1.5.0. Keep game versions separate from Egg 1.0.0.

The initial real manager test installed successfully but queried too early
after the Network socket marker. That timeout was not accepted as readiness.
The later Workshop initialization marker plus bounded A2S polling passed two
start/query/console/quit cycles on an owned disposable world in 58.30 seconds.
Both quits had actual exit zero/no OOM and owner files survived. The original
non-TTY CLI inspection probe did not process quit and was rejected; the manager
uses the reviewed terminal. Fresh real manager installation subsequently passed in 175.01 seconds with two complete cycles and 4,274,541,227 measured received bytes. This includes transport overhead; do not equate it with depot metadata.

The isolated tests cover the selected stock map, no real players or account
secrets. Public listing, NAT routing, authenticated online joins and load are
separate deployment checks. Only owned test data is removed after publication.

## Quake Live protocol review

Official anonymous Steam App 349090 contains both native x86/x64 launchers.
The reviewed x64 SHA-256 is
`6fd0e87811facfd81ea34e10e2f6c486e7d4951dcab3cb2fa7f48dcb164c7b2e`.
The source of configuration semantics is the vendor server_readme.txt and
baseq3/server.cfg, retained with upstream notices. No community Egg code is copied.

The installed public depots reported 1,078,681,421 bytes. Query acceptance uses
Steam A2S, not legacy Quake getstatus: the latter timed out on the reviewed server.
A2S identifies campgrounds/baseq3 and the game-type label Free For All rather
than the product name. Assert the real map, slots and mode, then acknowledged
application-console output and clean raw quit/no OOM on both cycles. Do not
accept an arbitrary running process or typed echo as proof of the game working.

The second start must retain owner files and correct an owner-edited port and
ZMQ switch back to the compiled allocation policy. Only owned disposable data
is used and removed after publication. Public listing/joins/load remain separate.

## Accepted release evidence

A fresh real-manager installation and two A2S/console/quit cycles passed in
85.60 seconds (1,591,102,016 measured network bytes). Additional owned-volume
mode runs passed: Duel 29.18s, Clan Arena 30.32s, TDM 31.58s, each with two
parsed mode/map/slots replies and two actual exit-zero/no-OOM quits. Together
these four runs cover eight clean starts and stops. Owner settings persist
and the second start corrects an edited port/ZMQ switch. Linux file-boundary
tests, backend4008, frontend1617, isolated database372, agent unit/vet, types,
lint, catalog and German/documentation checks passed. No public client join,
matchmaking/listing or production load is claimed.

## Garry's Mod native source review

Official stable Linux App 4020 reported 6,886,933,903 installed bytes.
The reviewed ELF32 srcds_linux SHA-256 is
`d7d2848378044d793b3786e508ba6d87fca352e31d9ed4de1a854ec89b7d04ba`.
Standard maps gm_construct/gm_flatgrass and upstream ThirdPartyLegalNotices.txt
are verified in the official payload; they are not redistributed in the Egg.
Source: Facepunch dedicated-server/server-account documentation and Steam metadata.

Release acceptance requires actual manager installation, native A2S map/mode/slots,
acknowledged application console output, correct allocated UDP, two fresh starts,
two clean quit exits/no OOM and owner-file persistence. Default local acceptance
uses no account secret and proves no public server ranking, authenticated joins,
Workshop content compatibility or production concurrency. Keep failed attempts
as evidence and remove only owned test data after publication.


### Garry's Mod accepted local evidence

Fresh real-manager installation passed in 175.44 seconds with 4,609,204,509
measured network bytes. Both cycles parsed gm_construct / garrysmod / Sandbox
and 16 slots from real A2S, acknowledged a native console command, preserved
owner files and exited zero without OOM after quit. Reused-volume acceptance
passed in 43.10 seconds. An earlier Internet-log readiness assumption failed
for LAN mode; it was stopped cleanly, retained as evidence and replaced with
actual A2S readiness. Installation explicitly selects -beta public because
Steam remembers prior beta selections. Backend4010, frontend1617, isolated
database372, agent unit/vet, types, lint, catalog301 and German/docs passed.
No SQL migration, live panel update or existing service restart was performed.

## Left 4 Dead 2 native source review

Official App222860 metadata exposes Linux depot222863 and shared depot222861.
The initial anonymous Linux-only request returned Missing configuration.
[Upstream SteamCMD issue11522](https://github.com/ValveSoftware/steam-for-linux/issues/11522)
documents the platform-selection problem. The original compiled installer
uses only official anonymous app_update commands: Windows first, Linux validate
second, then a mandatory Linux ELF check. No Windows program is launched.

The slow NTFS-bind inspection was stopped during preallocation; that is not
an application acceptance result. Real manager acceptance uses a separately
owned Docker volume on D. An early helper retained the previous GMod key;
its completed GMod cycles are explicitly excluded from L4D2 evidence. The
corrected helper checks App222860, the Egg key and resulting game marker.
Release gates require native A2S map/game/mode slots, acknowledged console,
owner-file persistence, two actual clean exits/no OOM and all shared checks.
No SQL migration or existing-service restart is required.


### Left 4 Dead 2 mode-selection acceptance correction

A real Realism attempt exposed fallback to Co-op despite +sv_gametypes and a
mode argument to +map. The original compiled startup now sets +mp_gamemode
before +map. Final acceptance reads the selected mode in real A2S EDF tags
and checks the stock 4/8 slot counts, acknowledged console output, owner files
and raw clean quit/no OOM. No cheats/VScript are used by the final acceptance
or production recipe. Earlier hidden-cvar/VScript diagnostic assumptions and
failed attempts remain in local evidence; they are not counted as successful
mode acceptance. Original source ELF32/build26770943 metadata is recorded.

## Accepted Left 4 Dead 2 release evidence

Final fresh manager installation passed in **207.40s**, with **5,951,499,964
measured network bytes**. Additional two-cycle mode runs passed: Co-op
53.66s, Realism 48.95s, Versus 46.43s.
Together these final runs cover eight clean starts and stops, real selected
mode/map/slot responses, acknowledged native console output and retained owner
files. All stops exited zero without OOM. Final tests and the production
recipe use no cheats or VScript. Public clients/listing/lobbies and load are
separate deployment checks. Backend4012, frontend1617, database372,
agent unit/vet, types, lint, catalog303, German and documentation checks passed.

## Left 4 Dead native source review

Official App222840 public build26742533 includes ELF32 srcds_linux, engine.so,
server.so, and stock l4d_hospital01_apartment/l4d_farm01_hilltop BSP files.
Anonymous explicit Linux app_update completed. Both ordinary campaign and
distinct l4d_vs_* maps exist, so the first release deliberately exposes only
reviewed Co-op maps. Additional mode/map contracts require separate tests.
No Wine, account secrets, arbitrary launcher scripts or modified server
distribution are used. Release acceptance uses an owned Docker volume on D,
parsed real A2S, acknowledged terminal commands, retained owner files and
raw exit0/noOOM after normal quit. Public joins/lobbies/load are separate.


## Accepted native release evidence

Fresh manager installation: **189.54s**, **7,833,869,127 measured network bytes**. Additional official-depot revalidation: **57.50s**. Both runs passed two actual A2S Co-op/map/four-slot checks, acknowledged console commands, owner-file persistence and raw exit0/noOOM after quit. The legacy engine reports its mode in the game description rather than EDF keywords. No cheats or VScript are used. Failed diagnostic assertions remain local evidence, excluded from accepted runs. Public client joins/lobbies/load require separate checks. Backend4014,frontend1617,isolatedDB372,Go/vet/types/lint,catalog305,German/docs passed. No SQL or existing-service restart.


## Hurtworld native Linux control limitation

**Deferred; not an installable published Egg.** Official anonymous App405100
public build10796707 supplied ELF64 Hurtworld.x86_64 and matching bundled
Steam libraries. Native A2S proved Nullius, the configured server name and
slot count on a separately allocated UDP pair. A2S alone is not a saved
shutdown acceptance result.

A2GiB container exhausted memory loading the map (exit137/OOM). A4GiB
container reached Hosting and answered real A2S. The official Linux server
ignored stdin commands sent by the same agent transport that passes Source
and Necesse acceptance. A separate Windows Docker CLI attach attempt also
failed its local TTY requirement and is excluded from console evidence.
SIGINT exited130 before a completed hosting/save test. After Hosting,
SIGTERM exited143/noOOM and no autosave file was observed in the tested
interval. The attempted autosaveinterval command was explicitly unknown.
These observations do not prove all long-running automatic saves fail;
they do prevent claiming a tested current-world save on normal panel stop.

[The uMod project documents the Linux console limitation](https://umod.org/community/hurtworld/24079-console-not-showing-on-linux-server).
Review an explicit, separately verified managed/uMod profile or a documented
read-only-console stock profile before publication. Do not silently add a
framework or describe signal termination as a confirmed saved quit. Preserve
original artwork and vendor notices. Candidate code and isolated evidence
are retained outside published source; existing services were untouched.

## Project Zomboid native source review

Official anonymous Steam App380870 public build27379959 supplied7,240,773,647
installed bytes, ELF64 ProjectZomboid64, vendor classpath/main class and
Azul Java25.0.5.1. Actual startup reports42.23.0; older wiki labels must not
override observed payload identity. The first probe exposed two integration
issues: an explicit wildcard IP caused early termination, and SQLite could
not map its extracted library from protected `/tmp`. The recipe leaves IP
selection to the game and uses a private native-temp directory in the game
volume. A partial database left by a failed probe is retained as failure
evidence; clean new test data is required for accepted first-start results.

The native application acknowledged players, saved the world and quit with
raw exit0/noOOM. Real-manager acceptance must also verify both actual UDP
listeners, SQLite quick_check, world artifacts, correction of edited ports,
owner-file persistence across two starts, and fresh official installation.
Stock asset warnings are vendor output, not proof of a failed deployment;
do not hide new exceptions or count an echoed input as command execution.
No proprietary server distribution, Wine or third-party Egg code is included.
Source: [PZ dedicated server](https://pzwiki.net/wiki/Dedicated_server) and
[startup parameters](https://pzwiki.net/wiki/Startup_parameters).


## Accepted native release evidence

Fresh official manager installation: **399.95s**, **2,786,988,387 measured network bytes**. Cache validation **228.47s** and final revalidation **182.07s**. Each run passed two actual native-console, SQLite/world, bound-UDP, allocation-correction, owner-persistence and saved-exit0/noOOM cycles. Final acceptance also rejects the delivered credential in logs or Docker command metadata. The vendor wrapper printed its argv, so the accepted recipe uses bundled Java directly. No authenticated player join, Steam discovery, A2S response or production load is claimed. Four actual Linux filesystem-boundary tests, backend4016, frontend1617, isolated database372, agent/vet/types/lint, catalog307 and German/docs checks pass. No SQL or existing-service restart.

## RimWorld Together source and acceptance

Official26.12.24.1 Linux ZIP contains a75,336,334-byte RTServer ELF64
(SHA-256 `7f70231ee15395ee0f8f4ed8682527e343c4ca86a7fc6de0ab25bb3274b36a61`).
The release repository contains binaries and vendor notices; no upstream
implementation was copied or decompiled. The original Tyravex adapter uses
actual generated JSON and application receipts. The vendor setpassword
command echoes input through its TTY; private startup-file delivery avoids
that leak. Its known disposable-password output verifies file-format
interoperability. Do not claim authenticated gameplay from TCP readiness.

Real-manager acceptance must cover fresh verified download, allocated TCP
listener, getversion/list/backup receipts, valid native backup ZIP, private
file permissions, absence of the test secret from logs/command metadata,
owner persistence and correction of edited managed fields across two starts.
Quit must yield exit0 without OOM. No player-client join, generated planet,
production load or broad mod compatibility is implied. Licensed client and
matching Together mod are deployment prerequisites.

Source: [official release26.12.24.1](https://github.com/RimWorld-Together/Rimworld-Together/releases/tag/26.12.24.1).

## Multi Theft Auto review and acceptance

Official Linux distribution recommends MTA:SA1.6.0 build24159. Reviewed
server/baseconfig/resources sizes are12,777,771 /11,372 /6,228,354bytes;
the Egg guide records each digest. The current native payload starts at
512MiB with stock play/Freeroam resources. A native probe exposed ncurses
output unsuitable for the web console; reviewed -n -t -u arguments provide
plain immediate output. Actual Stop command is shutdown, not quit.

Security acceptance exposed two vendor behaviors: startup logs print the
join password, and the game rewrites configuration using its own file mode.
The reviewed supervisor masks the secret before Docker logs, disables the
second native log copy and applies child umask077. Test redaction across
every chunk boundary and large lines, immediate public-line delivery,
discarded oversized stdin, atomic three-package failure, XML entities,
duplicate keys, symlink/FIFO rejection, allocation correction and actual
SQLite integrity. Real manager acceptance requires two normal shutdown
receipts, exit0/noOOM and persistent owner data. No GTA-client join, public
ASE listing, arbitrary resources or production player-load claim is implied.

Sources: [official downloads](https://linux.multitheftauto.com/) and
[native server guide](https://wiki.multitheftauto.com/wiki/Installing_and_Running_MTASA_Server_on_GNU_Linux).

## Clone Hero review; deferred older-runtime packages

The official Clone Hero standalone server v1.1.0.6169 runs natively at
512 MiB without a client or song files. Actual tests must verify the UDP
listener, private owner INI, disabled integrations, corrected assigned
port and two signal-stop cycles without OOM. `--defaults` is unsuitable
for authoritative allocation and is excluded. No playback test is needed.

Two subsequent candidates remain deferred, with no published Egg or host
adapter. CryoFall1.33.1.27 targets .NET6; an isolated .NET10 attempt failed
its internal compiler detection and returned exit0 without a running world.
A fixed compiler-entrypoint shim did not resolve the vendor runtime path.
Luna Multiplayer0.29.2 explicitly rejects .NET10 and requires .NET6; its
self-contained Linux release also bundles .NET6.0.36. The process waiting
for a key is not readiness. Do not remove vendor guards or treat an EOL
runtime as a supported default. Revisit with a maintained upstream runtime
or a separately reviewed source build. Only owned test resources were
removed; original banners are retained under `problematyczne`.

Sources: [CryoFall setup](https://wiki.atomictorch.com/CryoFall/Server/Setup),
[LMP release](https://github.com/LunaMultiplayer/LunaMultiplayer/releases/tag/0.29.2),
and [Clone Hero guide](https://wiki.clonehero.net/books/guides-and-tutorials/page/online-multiplayer).

## Puck current-build review

Official App3481440 provides a small native Linux dedicated server. Actual
startup requires Steam and vendor backend authentication; a network-none
process did not become ready. With connectivity, stock public mode loaded
and both TCP/UDP bound the same assigned port. SIGINT exited0/noOOM.
The selected empty music path prevents the stock metadata library from
being offered; no audio/client music downloads or playback are added.
Password support is deferred because the application prints config into
logs. Fresh real-manager acceptance passed in43.40s with two actual
TCP/UDP, owner-persistence and clean SIGINT cycles. [Official game](https://store.steampowered.com/app/2994020/Puck/).

## PowerNukkitX3.0.8 review

The official JAR runs on Java21 with native Bedrock1.26.70/protocol2259.
Old server.properties and classic RakNet assumptions are invalid: this
release uses pnx.yml and NetherNet. A first isolated world ran list/save-all
and stop with exit0. Vendor startup rewrites config; JSON-only transforms
would fail on restart. A separate bounded PyYAML runtime preserves the
owner configuration. Native UDP peers open on demand; test actual HTTP
signalling, assigned media port, world persistence, private identity and
normal stops without claiming game-client joining. The LGPL notice remains
and acceptance is an explicit owner setting, false by default.
[Official release](https://github.com/PowerNukkitX/PowerNukkitX/releases/tag/3.0.8).

## RAGE:MP: discontinued upstream distribution

Do not publish a new automated RAGE:MP Egg using old CDN instructions.
The upstream team's announcement discontinued new community servers and
public toolkit access and declared end-of-support on August31,2026.
The current review is after that date. Historical wiki commands do not
establish that a new public installation is supported. No game payload,
adapter or Egg was added; the original supplied banner is retained under
`problematyczne`. Revisit only if the upstream officially reopens supported
distribution. Do not substitute unofficial mirrors or another game's code.

Source: [upstream announcement](https://rage.mp/forums/topic/26561-long-term-eco-system-integration-pt-ii-final-outreach-cd/).

## Nukkit: maintained source, temporarily inaccessible artifact

CloudburstMC/Nukkit is maintained. Its official download page identifies
build1254 (December8,2026), Bedrock1.26.70, Java17+ and NetherNet, replacing
older RakNet assumptions. The pinned official Maven download currently
returns HTTP403 both from Windows and an isolated native Linux container.
No payload, adapter or Egg was added. Keep this as a temporary distribution
block, not a claim that the project is abandoned. The original banner is
retained under `problematyczne`. Revisit a reachable official immutable
build or an authorized local artifact; do not substitute unofficial mirrors.

Sources: [official downloads](https://dl.opencollab.dev/nukkit) and
[maintained source](https://github.com/CloudburstMC/Nukkit).

## Insurgency: Sandstorm review

Official dedicated App581330 public build27218373 provides native ELF64,
5,023,629,250 installed bytes. Actual A2S confirmed Farmhouse, stock game,
configured name and8 human slots; the SDK heartbeat's MaxPlayerCount28
was not the effective human limit. Early SIGINT shutdown
intermittently crashed in vendor SDK teardown, including with voice off.
SIGTERM instead invokes native cleanup and exits143 without OOM or forced
kill; publication requires two real-manager cycles. Voice remains off. No client joins, Internet listing or voice
support is claimed. [Official guide](https://mod.io/g/insurgencysandstorm/r/server-admin-guide).

Edit native Unreal INI only while stopped; its shutdown writer can replace
live file edits with the configuration loaded by the current process.

## Operation: Harsh Doorstop review

Official dedicated App950900 public build26092802 provides native ELF64,7,006,653,395 installed bytes. Stock A2S confirms name,Test Map (AAS),Harsh Doorstop and8 slots. Default Steam transport does not expose a direct gameplay UDP socket before a client joins; do not claim otherwise from engine logs. A separate LAN experiment opened the game socket but disabled A2S and is excluded. Unreal rebuilds argv and automatically quotes a name with spaces; literal added quotes doubled them. Keep strict name validation and the actually verified argv form. SIGTERM exits143 after world/network cleanup and Game engine shut down, with no OOM or forced kill. Client joins/public listing remain deployment checks. [Official game](https://store.steampowered.com/app/736590/Operation_Harsh_Doorstop/).

## OpenRA playtest-20261026 review

The official source needs .NET10; using the older stable source would require a separately reviewed runtime. All three native headless variants answered actual protocol7 handshakes with matching mod/version, without original game-content installation, and survived two SIGINT130 cycles without OOM. The first SDK probe mistakenly inherited the SteamCMD entrypoint and lacked the required support directory; both were corrected before acceptance. Public listings and authenticated game-client matches remain deployment tests. [Official prerelease](https://github.com/OpenRA/OpenRA/releases/tag/playtest-20261026).

## OpenRCT2 source and park lifecycle review

Official 0.5.8 source and v1.8.1 object metadata were pinned and checked without original game content or audio. A small source test park loaded, answered actual TCP server-info queries and was saved/reloaded across two exit0 cycles. Outdated --console documentation, Windows docker-attach TTY rejection, TERM=dumb exit blocking, native carriage-return input and Python buffered-input finalization were reproduced before implementing an application-owned PTY and raw cancellable stdin. These unsuccessful probes are not release evidence. Full client joins and large parks remain deployment checks. [Official release](https://github.com/OpenRCT2/OpenRCT2/releases/tag/v0.5.8).

The real-manager test additionally reproduced Docker CLI `StdinOnce=true` and upstream terminal input flushing. Persistent SDK-created stdin passed three separately acknowledged commands in each of two cycles. Normal Stop uses SIGINT to request the adapter save handshake, then native quit; no forced-kill fallback is used. Unit tests cover retained limits, sandbox, ports, environment secrecy and rejection of unsupported creation flags.

## ClassiCube /MCGalaxy source review

Official MCGalaxy1.9.5.5 was built from checksum-pinned sources with only the standalone target framework moved to .NET10 and packaging/trimming disabled. Empty-feed offline restore excluded NuGet and MySQL. Earlier .NET6 restore and SDK HOME-directory failures were reproduced and fixed before acceptance. The production manager test verified native TCP invalid-identity rejection, two console/save/normal-stop cycles, private configuration, intact SQLite and saved map metadata reload. An upstream properties replacement initially widened mode0600 to0644; a private launch umask fixed it. Authenticated player joins and custom plugins remain deployment checks. [Official release](https://github.com/ClassiCube/MCGalaxy/releases/tag/1.9.5.5).

## JC3MP native public build review

Official anonymous Linux app619960 public build24903375 installed355,877,366 bytes/291 files. Initial SDK32 and disconnected/direct-input probes were rejected. Correct SDK64 lookup and stable child stdin plus quit/EOF produced two native exit0/no-OOM cycles through the actual agent manager. All allocated listeners, HTTP package endpoint, native perf output, private modes and owner data were checked. Standard A2S_INFO remained unconfirmed despite a bound query socket; readiness requires native Steam connection plus HTTP, console and real listeners. Do not claim real client joins or persistent stock freeroam worlds. Preserve EULA and third-party notices. [Official server documentation](https://just-cause.mp/docs/hosting/linux-server-setup).

## BetterCrewLink server: deferred dependency review

The official server source remains at commit
`0e1d4b12e7a7201cda4db723d08d57baa5549432` (June28,2022), package1.0.1.
The maintained client does not imply a maintained dedicated-server dependency
stack. A fresh metadata-only production lock review on January1,2027 reported
13 npm advisories:6 high,4 moderate and3 low. In particular node-turn0.0.6
and its logging/dependency chain have no automatic fixed upgrade in this stack.
The pinned Socket.IO2.4.1 also requires a reviewed compatibility update.

The review used npm install --package-lock-only --ignore-scripts --no-audit,
then npm audit --json --omit=dev. It installed no node_modules, ran no package
lifecycle script, exposed no public listener and did not process voice audio.
These are dependency advisory findings, not claims that an exploit was executed.
No ready Egg or release tag is published from this source in its current state.
The unchanged supplied banner is tracked as problematic, pending a maintained
signalling/TURN stack, bounded relay-port allocation and current-client tests.

Reconsider after a reviewed maintained upstream release or a separately tested
compatible fork. Do not silently force a Socket.IO major upgrade or publish a
public TURN relay with unverified authentication, relay limits or port coverage.
Sources: [official server](https://github.com/OhMyGuus/BetterCrewLink-server)
and [official client](https://github.com/OhMyGuus/BetterCrewLink).

## LAC Online native stock-map review

Official LAC_Linux_v2.0.1.zip is153,601,536bytes, SHA-256430033ebf3abaae7557f3354cb948864eaed84ce5191e6681f3d9159ae29e21c. Eight stock maps reached their exact native scene with private owner settings and ended SIGINT exit0/noOOM. City has no round-start marker; use scene-change readiness. Native dual-mode UDP honors assigned32570 and an IPv4 open/closed-port control passed. This is not a KCP handshake or real player join. No music/client package was fetched. Upstream geometry/resource and offline DNS warnings were recorded separately; do not claim remote roleplay persistence, public listing or player-load capacity. Real agent-manager acceptance is required before publication. [Official server downloads](https://lacrimesonline.com/builds/).

## Platform/lifecycle deferrals: alt:V and Bedrock Windows loaders

The January1,2027 review does not publish new ready Eggs for these supplied
banners. This batch supports native Linux server processes only.

- **LeviLamina**: the current official installation guide explicitly uses Wine
  for its Windows Bedrock server on Linux/macOS. The lip installer having a Linux
  build does not make the game/loader native Linux. Do not silently introduce
  Wine or replace this loader with unmodified Bedrock and claim equivalent mods.
  [Official installation guide](https://levimc.org/LeviLamina/install/).
- **LiteLoaderBDS**: the official repository is archived and identifies the loader
  as end-of-life; Linux/macOS execution uses Wine. Its recommended successor
  LeviLamina retains the same nonnative-server constraint for this batch.
  [Official repository](https://github.com/LiteLDev/LiteLoaderBDS).
- **alt:V**: the official homepage announces shutdown. The reproduced upstream
  announcement specifies discontinuation of new servers and toolkit access,
  with platform end-of-support by July6,2026. A surviving old CDN binary is not
  evidence of a maintained supported service. Direct homepage fetching returned
  HTTP403 in this environment; the indexed official homepage and independently
  reproduced announcement were reviewed, rather than treating HTTP403 itself
  as proof of closure.
  [Official homepage](https://altv.mp/) and
  [catalog issue reproducing the announcement](https://github.com/pterodactyl/game-eggs/issues/665).

No client, server executable, compatibility layer or remote setup script was
downloaded or run for these three reviews. No service, public port or host
configuration changed. Their original banners remain in the problematic queue,
with checksums and separate lifecycle/platform reasons. Reconsider only after
the scope includes a separately tested supported Windows deployment, or a
maintained official native Linux release/reopened platform becomes available.

## Onset public server: deferred native dependency compatibility

The official anonymous Linux Steam app1204170 public build8141104 installed
291,722,050bytes across755files. Its native ELF64 OnsetServer SHA-256 is
ba13997c1aeeca933bc270ff62d1a5ad56de48a74546795dbe8511e7633f242a.
An isolated read-only check on the approved Ubuntu24 runtime found missing
libssl.so.1.1 and libcrypto.so.1.1. A bounded network-disabled --version launch
confirmed native loader exit127 before any server listener or gameplay started.

No ready Egg is published from this result. No old compatibility crypto library,
cross-ABI symlink, patched executable or unreviewed alternate beta is installed.
This is a functional runtime/dependency blocker, not evidence that a
cryptographic attack or exploit was performed. Reconsider after an official
compatible server build or a separately reviewed supported runtime is available.

The depot contains optional .NET plugins and a client UI interaction sound file;
none were executed or played. The vendor shell script was read as reference
but not run. Future network support must reserve the actual game UDP port and
its lower query UDP/game-1 and download TCP/game-2 allocations together, rather
than displaying an unrelated primary connection port.
The supplied original onset.png is checksum-tracked in the problematic queue.
Only the owned cache volume is removed; evidence and shared runtime images stay.
Sources: [official server guide](https://dev.playonset.com/wiki/DedicatedServer)
and [official configuration](https://dev.playonset.com/wiki/server_config).

## Nuclear Option native review

Reviewed App3930080 build27636054 /version0.35.4: 240 files, 1,291,010,485 bytes. Native ELF64 SHA-25661c388a1cd661a6230c857fd66de0cec86a1ec497d5f6df1b7f1d585263be19f. No audio files were present; all native dependencies resolved in the reviewed runtime. Two native probes reached Steam login and waiting-for-players readiness, preserved private owner state and ended SIGINT exit0/noOOM. Assigned query UDP32581 was bound, but A2S replies and a direct game UDP listener were not confirmed. Real client joins, routing, active missions and capacity remain deployment checks. [Official guide](https://github.com/Shockfront-Studios/Nuclear-Option-Server-Tools/blob/main/DedicatedServerGuide.md).

## Longvinter native lifecycle review

Reviewed App1639880 public build27764265, 138files /1,898,455,790bytes. Native ELF64 SHA-256e09f255156388673667c59eec7297ed0eb1bfe7dee85fe3c6e9a1af95efd9c03. No separate audio files were present. The 2GiB probe hit container OOM; corrected4GiB probes peaked near2.73GB. A restart without Engine.ini failed EOS initialization; private restoration fixed two subsequent native cycles. Assigned UDP32590, nine GVAS saves and owner markers were verified. SIGINT performs native engine cleanup but returns130, not0. Do not equate numeric130 alone with a saved stop. Authenticated joins, public listing, admin grants, pending-player-state flush and load capacity remain deployment checks. [Official server guide](https://wiki.longvinter.com/server/linux).

## Ground Branch: native Linux platform deferred

The current dedicated-server Steam app476400 metadata lists Windows. The
vendor FAQ describes Linux servers as planned, and the linked official
dedicated-server guide still supports Windows. Under the agreed native-Linux-only
scope, do not download or execute the Windows server through Wine or Proton and
do not publish a ready Linux Egg. No game payload was downloaded or executed in
this review. Reconsider after an official native Linux dedicated build exists.
The supplied ground-branch.png remains checksum-tracked in the problematic queue.

Sources: [vendor FAQ](https://www.groundbranch.com/about/faq/) and
[official dedicated-server guide](https://steamcommunity.com/sharedfiles/filedetails/?id=1449083065).

## Bannerlord: owner hosting authorization required

Mount & Blade II dedicated-server app1863440 now lists native Linux support;
this is not a Windows/Wine platform rejection. The official hosting guide
explicitly disallows anonymous hosting: the owner generates a private server
token from the purchased game's multiplayer console. It is account-bound and
documented to expire after three months. No owner token was supplied, so no
server payload was downloaded or executed and no full runtime acceptance is
claimed. Do not invent a token, use someone else's account, or embed credentials
in a manifest, command log or documentation. The supplied
mount-blade-ii-bannerlord.png is checksum-tracked in the problematic queue until
owner-authorized hosting and lifecycle tests can be completed.

Future support must keep hosting tokens in a private owner-scoped file, use
bounded configuration/console inputs, reserve game UDP7210 separately from the
optional administration/map-download TCP7210 endpoint, and test shutdown and
data retention before publication. A Linux label alone is insufficient proof
that authenticated hosting works.

Source: [official hosting and Linux/authentication guide](https://moddocs.bannerlord.com/multiplayer/hosting_server/).

## Conan Exiles Enhanced: native shutdown failure deferred

App443030 public build27518758 contains a real Linux server, not a Wine wrapper.
The reviewed server-only install has232files /4,557,133,304bytes; native ELF64
ConanSandbox/Binaries/Linux/ConanSandboxServer-Linux-Shipping has SHA-256
42caa4dfd5d8107a21b63692ada63b193716c43a87485a7e863de72ea9a30a76.
No separate audio files were present and all native linked dependencies resolved.
The vendor-distributed launch script was read as reference, not executed or
copied into Tyravex code; vendor notices remain intact.

The isolated Ubuntu24 runtime reached game readiness with Isle of Siptah
excluded, used around5GiB of an enforced12GiB cap, and opened assigned
UDP32600/32601/32602. A real A2S response confirmed the test name, 0/8players
and password-protected state. A stopped read-only SQLite integrity check passed
for game_0.db with29tables, private INI permissions and owner markers preserved.
None of these readiness checks is an authenticated player-join or load test.

Normal SIGINT and SIGTERM shutdown both proceeded through native engine cleanup,
then caught signal11 and ended139 without OOM. A separately bounded run using the
native-advertised ansimalloc option also ended139. Do not mask the crash as a
successful stop because SQLite currently happens to be readable. No native
binary/library was patched, no Steam/EOS authorization or TLS check was disabled,
and no forced-kill fallback is promoted to normal shutdown.

An isolated RCON probe opened a private, unpublished listener, but its test
client did not validate the authentication response and no application shutdown
was confirmed; do not claim a tested RCON lifecycle. In particular, adding an
unrecognized listen-address setting did not bind it to loopback: the native log
reported0.0.0.0. Any future integration must prove authorization, avoid public
publication of that port and verify its actual binding behavior.

No ready Egg or minimum-panel requirement is published from this failed
acceptance. Both supplied Conan banners remain checksum-tracked in the
problematic queue. Reconsider after an official native server fix or another
reviewed, supported shutdown path passes two start/stop cycles, SQLite recovery
and owner-data preservation. Enhanced combines Exiled Lands/Siptah as regions;
when reconsidered they belong in one Egg with a region choice, not duplicate
runtime definitions. The legacy branch has no Linux payload and is not a
Wine fallback under this scope.

Sources: [official Linux note](https://exiles-enhanced.inflexion.io/servers/linux/),
[official region configuration](https://exiles-enhanced.inflexion.io/servers/regions/)
and [official server settings](https://exiles-enhanced.inflexion.io/servers/settings/).

## Mordhau native lifecycle review

Reviewed App 629800 public build 16147292: 122 files / 5,520,680,514 bytes. Native ELF64 SHA-256: e6193acda23b9740da040f5ca763c002e053fca0b0491583a4de5efb09234276. No audio files were present in the dedicated-server depot. An initial request combining forced-Linux and explicit beta-public options failed; ordinary public syntax succeeded. The two removed options were not isolated separately, so the failing option is not conclusively identified.

Isolated Linux probes used 4 GiB RAM and one CPU; the first empty-server peak was approximately 1.37 GB. FFA_ThePit, TDM_Camp and SKM_Grad each loaded the expected map. Game UDP 32610 and beacon UDP 32611 were verified. Query UDP 32612 and A2S were not confirmed despite successful native online GameSession creation. Do not equate the reserved query allocation with a working player query.

All three native stops performed engine cleanup and returned SIGINT status 130 without OOM or signal 11. Actual agent acceptance additionally exercises two complete start/stop cycles with private configuration and retained owner data. Numeric 130 alone is insufficient proof of a safe stop. Authenticated player joins, public listing, administrator commands, live-player state flush and load capacity remain deployment checks. [Dedicated-server guide](https://mordhaucommunity.org/docs/en/dedicated-server-guide/), [native Steam metadata](https://steamdb.info/app/629800/config/).

The supplied native Mordhau banner is retained unchanged. A separate Wine-labelled image is excluded from native-only publication, rather than misleadingly describing a Linux-native server as Wine-based.

## Renown native lifecycle review

Reviewed native Linux App 1512690 public build 25786307: 48,009 files / 10,049,618,668 bytes. ELF64 SHA-256 bf010a45a7f436b012e77af9c80b51d7d0535d62d7c2087e46e44079ad9ff516. No audio files were found. Two native probes loaded the stock Survival map and preserved private settings, owner data and GVAS saves. A 12 GiB probe measured approximately 5.4 GiB total (about 5.16 GB anonymous plus 571 MB file cache); no OOM occurred. A cold-cache 8 GiB probe reached the cgroup peak without OOM. Default limits are 8 GiB RAM / 16 GiB disk; recommend additional headroom. These measurements do not establish player capacity.

Game/beacon UDP 32620/32621 were verified. A variable SDK TCP listener was loopback-only, not a fixed authentication allocation. No query/A2S or RCON endpoint is published. Native SIGINT cleanup returned 130 without OOM or signal 11. Actual-manager acceptance exercises two complete cycles with private metadata and retained GVAS data. Authenticated joins, public listing, administrator commands, mods, pending-player-state flush and load remain deployment checks. [Steam metadata](https://steamdb.info/app/1512690/config/). Original Tyravex implementation; vendor notices and supplied banner retained.

Renown follow-up: the initial configuration-only tick setting did not change the native 60 Hz startup report. Adding the compiled UE SystemSettings t.MaxFPS cap produced actual 30 Hz world startup reports. A deliberate host-reserve stop during vendor initialization exposed native SIGSEGV 139; the bounded startup-aware relay now defers early Stop until Survival readiness plus a short grace. The isolated acceptance includes two complete cycles and one early-startup Stop. Retain the rejected/interrupted logs separately; do not reclassify them as successful runs.

## HumanitZ native review

App 2728330 linuxbranch build 26602664: 39 files / 1,551,596,669 bytes. ELF64 SHA-256 f1cca8317f8f4423cfd9caecc04303ce5d0cc0ff2320c065dcb6543e743aaca6. No audio files were found. Two native probes retained private owner configuration and GVAS saves, verified game/query UDP 32630/32631, and exited 130 after SIGINT engine cleanup without OOM or signal 11. The second probe measured about 3.24 GB anonymous memory plus 662 MB file cache, with 4.48 GB peak. Default 6 GiB RAM / 4 GiB disk is not a player-capacity guarantee. A2S replies were not verified. Vendor guidance mentions RCON for ping and some client connections; this contract does not publish plaintext RCON. Public discovery, authenticated game joins, mods, pending-player-state flush and load remain deployment checks. [Official Linux guide](https://humanitz.wiki.gg/wiki/Dedicated_Linux_Server:_Manual_Install).


## SA-MP artwork in open.mp 1.0.1

The supplied San Andreas Multiplayer banner is a selectable gallery choice in the existing open.mp Egg, preserving its original default banner. No duplicate legacy runtime or game-client assets are added. Official open.mp 1.6.7.3218 and archive SHA-256 remain unchanged. Real manager acceptance was repeated on agent RC.41 source with native installation, two lifecycle cycles, actual SA-MP UDP status, console acknowledgement, exit-0/no-OOM stops, owner-data preservation and allocation correction. The full catalog and exact-commit CI passed before the Egg artwork patch tag. Minimum panel RC.23 / agent RC.12 is unchanged. No live service was upgraded. Public routing and real GTA client joins remain deployment checks.

## Plains of Pain native review

App 2227360 installed build 27790895 (metadata API snapshot 26641755): 308 files / 741,017,154 bytes. ELF64 SHA-256 ae532b760121fb2d4141db6be425f433a56ee5a2c83d6a4d503c36d9a5361a13. No audio files were found. Two native probes verified game/query UDP 32650/32651, positive A2S name, native world/profile files, owner configuration and SIGINT exit 0 without OOM. The initial vendor log directory exception is addressed by creating the bounded private data directory before startup. Empty native memory peaked around 1.61 GB, not a player-capacity claim. Tests use mapId 1024 and small world size 11. Public routing, authenticated client joins, pending-player-state flush, mods and larger-world load remain deployment checks. [Publisher announcement](https://steamcommunity.com/app/2218970/discussions/0/4336482437895967889/).

## Frozen Flame: readiness and configuration retention deferred

Steam dedicated App1348640/public build27709206 supplies a native Linux ELF64
server. The server-only install contains55files /2,221,067,979bytes; the main
binary SHA-256 is05ca846277778c3e2f50f79164a398f649e29ea7036f4210547750eeea5b02fd.
All linked dependencies resolved and no separate audio files were downloaded.
Vendor notices remain intact; reference launch scripts were not copied or run.

Three isolated, unpublished12GiB/one-CPU runs generated GVAS world data and
stopped on SIGINT with exit130, without OOM or signal11. This is not sufficient
application-readiness or authenticated player-join evidence. The stock library
at FrozenFlame/Binaries/Linux/steamclient.so lacks SteamClient023 requested by
the native executable. A separately reviewed ELF64 redistributable from the
same installed app's linux64 directory removed that mismatch and opened both
assigned game and query UDP ports. A2S queries still timed out on loopback and
the container's own IPv4 address. The game TCP listener did not answer the
limited HTTP status probes; its protocol must not be assumed to be HTTP.
Client-interface SteamUser/SteamFriends warnings remain inconclusive for a
dedicated server. No Steam/EOS authorization, TLS check or anti-cheat protection
was disabled and no proprietary executable was patched.

The native process also removes Game.ini and Engine.ini during shutdown.
Private owner settings and world files survived while running, but a future
integration must retain the latest safe INI configuration across clean stops
and restarts. SDK compatibility, safe large-library replacement, real network
readiness and two complete managed lifecycle cycles must all be proven before
publishing this Egg. Save generation alone must not be labeled healthy.

No ready Egg, minimum host version or release tag is created from this review.
The original supplied banner is checksum-tracked in the problematic queue;
this denotes an unresolved acceptance requirement, not a disk-size limit.
The raw test logs remain private. Current reference guidance recommends about
10GiB for small servers; the test process used about7GiB even with no players.
Do not advertise that observation as a player-capacity guarantee.

Sources: [publisher server repository](https://github.com/misterialgames/FrozenFlameServer)
and [publisher settings reference](https://github.com/misterialgames/FrozenFlameServer/blob/main/docs/SETTINGS.md).


## Arma 3: anonymous entitlement failure deferred

The current App233780 distribution includes Linux-specific depot233783 as
well as common server data. This is not a Windows/Wine limitation. However,
the isolated official SteamCMD installation, with Linux selected and anonymous
login, failed with `No subscription` (exit8). No game payload or live server
test was accepted. Some public setup guides claim anonymous access; this batch
records the actual failure rather than relying on that claim.

Continue only after the owner supplies an authorized account-based installation
method or Valve restores anonymous access. Never copy a Steam session, invent
credentials or work around entitlement checks. A future configuration must
keep join/admin credentials in private files, preserve scenarios and profiles,
validate assigned UDP ports including BattlEye and test graceful shutdown.
No ready Egg, minimum host version or release tag is published. The supplied
Arma3 banner remains checksum-tracked in the problematic queue.

Sources: [Bohemia dedicated-server reference](https://community.bistudio.com/wiki/Arma_3:_Dedicated_Server)
and [official server branches](https://community.bistudio.com/wiki/Arma_3:_Steam_Branches).

## Rising World Unity native review

App339010, Unity0.9.4.5, public payload473files /2,697,334,100bytes. Native ELF64 RisingWorldServer.x64 SHA-256 f08a43608b0307776dbc82c8d15340fb088c959d87e6053e3b2af71161fd4e93. No separate audio files; linked native dependencies resolve. Dedicated HTTP status positively confirmed name, world, version, password protection, assigned game port and PvE/PvP. Two final output-only cycles stop with SIGTERM/0, no OOM, preserved private settings and15SQLite databases passing integrity_check. A terminal/console experiment did not prove command delivery; no console-input capability is advertised. Native normalization removes comments, but recognized owner description/rules and world data persist. TCP gameplay with connected clients, public routing, player joins/flush, plugins and load remain deployment checks. [Publisher reference](https://forum.rising-world.net/thread/11490-dedicated-server-setup-new-version/).

### Rising World canonical world-name follow-up

Before the first catalog publication, review found that an explicit trailing-space world name could differ from the native properties parser selection. Panel and agent now reject surrounding whitespace and the Linux regression suite checks a symlink at the trimmed path. Valid internal-space names retain their behavior. The first published Egg therefore requires panel 1.0.0-rc.55 and agent 0.5.0-rc.44; previous tags are preserved. No existing service or live deployment was changed.

## Native Linux scope: Night of the Dead and Risk of Rain 2

Distribution metadata reviewed on 2027-01-01 does not establish a native Linux dedicated server for either candidate. No Windows payload, Wine environment, client conversion or obsolete branch was downloaded or executed, and no ready Egg or minimum host version is published.

- **Night of the Dead**, app 1420710 / public build 20201504: Windows launch entry `StartServer.bat`. The Linux Steam SDK redistributable depot is not evidence of a Linux game executable. Current [hosting documentation](https://www.tcadmin.com/games/night-of-the-dead/) explicitly describes a Windows server under Wine on Linux, outside the accepted native-only scope.
- **Risk of Rain 2**, app 1180760 / public build 20243729: Windows-only launch metadata and a public game depot with zero declared content bytes. [Current hosting documentation](https://zap-hosting.com/en/help/articles/riskofrain2-vps-installation) also reports an empty public server payload. Historical Wine wrappers and client patching do not establish native support. Re-review an official populated Linux server distribution before enabling installation.

The supplied banners are retained unchanged in the pending/problematic group. A future native server release can be reviewed independently without changing the existing accepted Eggs.

## Holdfast native server and profile review

App 1424230 / public build 27264240: 577 files, 10,354,442,530 bytes. Native
ELF64 `Holdfast NaW` SHA-256
`2f4534b3534d61c843a7f20cbd5df7c2deef9fb0211d60ea362cda7bdecdeabc`;
linked libraries resolve and no loose audio payloads were found. The supplied
banner bytes are retained. The official hosting reference describes two UDP ports.
An initial legacy three-port test was rejected: the third communications listener
was not present. Final native probes for Nations/PalisadeArena and
Frontlines/Countryside verified game UDP plus query UDP at game + 1, A2S name,
map, private-joining flag and 8 slots, private retained owner configuration,
SIGINT exit 0 and no OOM. No public admin socket is allocated.

Round/match state is ephemeral; this is not a persistent-world contract.
Authenticated clients, external networking, connected-player moderation,
custom mods/maps, pending player-state flush and sustained load are unverified.
Do not advertise those as passed from empty native probes. The native A2S payload
reports app ID 0, so that field is not used as a readiness identity claim.

[Publisher hosting](https://wiki.holdfastgame.com/Server_Hosting) and
[configuration](https://wiki.holdfastgame.com/Server_Configuration) are references,
not copied installer/launcher code. Minimum panel RC.56 / agent RC.45.

## FortressCraft Evolved: native lifecycle remains unverified

On 2027-01-01, official Steam App 443600 branch `linux_server_headless`, build
4522334, installed anonymously: 8,161 files / 4,338,380,074 bytes. The native
ELF64 `FC_Linux_Universal.x86_64` has SHA-256
`b78a04208b6c0b346651a8ed65e4ab4cc1e3567e007fd45a761816e4dd489568`.
Linked dependencies resolved; no loose audio files were present. Vendor launch
scripts were not copied or executed. Installed example INIs informed the original
isolated test configuration; all vendor notices remain untouched.

Four bounded 1-CPU / 8-GiB probes used private fixture credentials, no published
host ports, assigned UDP 32690 and private RCON TCP 32691. Fresh-world starts
reached the native ready marker and positive RCON authentication. Explicit quit
acknowledgements did not lead to normal process exit within the test deadline.
All four containers required test cleanup and ended 137 without OOM; this is a
failed lifecycle acceptance, not a successful shutdown. Reloads after forced
cleanup also produced null-reference errors and did not prove world readiness.
RCON responsiveness alone is not a running-world or save-integrity assertion.

The legacy Mono XML serializer initially failed to find `gmcs`. The documented
`MONO_XMLSERIALIZER_THS=no` mode removed those compiler exceptions on a fresh
volume, but did not solve normal shutdown. No binaries were patched, no
authentication was bypassed, and no forced-kill fallback is advertised as Stop.
The Windows available-memory reserve stayed above 30 GiB throughout these probes.

No ready Egg, minimum host version or release tag is published. The original
banner remains checksum-tracked in the problematic queue. Reconsider only after
two normal authenticated save/shutdown/reload cycles and owner-data preservation
pass on a maintained native distribution. Player joins, public networking and
gameplay were not tested. See the [community dedicated-server reference](https://steamcommunity.com/sharedfiles/filedetails/?id=788739671)
and [Mono runtime option reference](https://manpages.debian.org/experimental/mono-runtime-common/mono.1.en.html).

## Satisfactory native lifecycle review

Reviewed official App 1690800 public build 27395949 on 2027-01-01. The dedicated
Linux payload has 1,182 files / 2,908,548,599 bytes; no loose audio files were found.
ELF64 Engine/Binaries/Linux/FactoryServer-Linux-Shipping SHA-256
046f1eacec5431292ee3460360b55fe9b75886efd24de3e32d61b10d442084b4. Linked dependencies resolve in the reviewed native runtime.

Private native probes verify local certificate/hostname validation, initial owner
claim, issued application token, explicit save, reload of the same four-slot world
and authenticated API Shutdown exit 0 without OOM. Proposed-launcher probes also
verify loopback-first initialization, switch to the assigned public bind address
only after ownership, retained world and controlled name/password updates. Initial
test-client schema/timeout mistakes are retained as failed attempts, not passed
native acceptance. Current request fields include mapName, bSkipOnboarding and
gameModeSettings; API availability pauses while a world loads.

Two distinct port numbers are required: primary UDP/TCP and reliable TCP at +1.
The official default reliable port 8888 is replaced by the service allocation.
The native client protocol, authenticated player joins, external routing, other
starting regions, modded factories and sustained load remain deployment checks.
Closed manifest, filesystem/API boundaries, type/build regressions and full real
agent-manager install/start/stop/restart are publication gates. Minimum panel
RC.57 / agent RC.46. No existing live service is upgraded by this catalog change.

[Dedicated server reference](https://satisfactory.wiki.gg/wiki/Dedicated_servers)
and [API reference](https://satisfactory.wiki.gg/wiki/Dedicated_servers/HTTPS_API).

Full isolated agent-manager acceptance completed in 104.70 seconds: installation,
two starts, the same saved session, four-player allocation, verified local TLS,
all assigned sockets and an owner-created file retained across the restart.
Both API stops exited 0 without OOM. A fresh initialization-time stop test also
saved and exited 0 before public startup. The installed binary/build were then
checked independently through a read-only volume mount. Twenty-one new Linux
boundary cases cover private filesystem targets, native field validation and
bounded authenticated HTTPS; they run in the normal Linux agent test suite.

## Contagion anonymous Linux depot review

Reviewed official Steam App 293030 public build 21184730 on 2027-01-01. Steam
declares a contagion_dedicated Linux launch entry and Linux depot 293033,
manifest 5690845283877274724 (625,481 installed bytes). That metadata alone does
not establish a complete native server. The existing direct anonymous depot
request returned `missing license for depot (No subscription)`; this failed
attempt is retained and was not repeated with the same credentials.

The provider's dedicated common-content depot is about 16.6 GB. No full common
payload, Windows server or Wine runtime was downloaded in this review. A current
hosting reference describes the Linux entry as incomplete and uses Wine instead;
this is secondary evidence, not a substitute for inspecting an entitled native
distribution. The approved scope remains native Linux only.

No ready Egg, minimum host version or Egg tag is published. An owner-authorized
Steam entitlement or a complete official native distribution must be available
before installation, protocol, graceful shutdown and restart acceptance can be
claimed. No license/authentication bypass is attempted.

References: [official distribution metadata](https://api.steamcmd.net/v1/info/293030),
[Steam depot summary](https://steamdb.info/app/293030/depots/) and
[current hosting notes](https://www.tcadmin.com/games/contagion/).

## CanvasMC stable build review

Reviewed official Canvas v2 metadata on 2027-01-01. Stable successful build 1070
targets Minecraft 26.3 and Java 25; experimental builds are excluded. The exact
official Jenkins artifact has 56,545,687 bytes and SHA-256
`f73b14965b411b75fd9de54c502af1d74178ffcb56d3a344fb43bb17cfb15276`.
The JAR declares the Canvas API separately from its shared Paperclip bootstrap.
No Pterodactyl installer, launcher or artwork code is copied.

Two bounded direct native cycles reached readiness, saved and exited 0 without
OOM, retaining an owner-created file and world. Manager acceptance additionally
checks TCP status and assigned-port reapplication. Its initial failed assertion
expected older Folia dimension directories; read-only inspection proved the 26.3
layout under world/dimensions/minecraft. That failed attempt is retained as a
test failure, not reported as passed. Publication requires the corrected manager
test, full host/catalog regressions and signed exact-source host releases.

Minimum host releases are panel 1.0.0-rc.58 / agent 0.5.0-rc.47. No live service or
Docker panel is upgraded. Player joins, public routing, third-party plugins and
sustained region-thread load remain deployment checks.

References: [installation](https://docs.canvasmc.io/canvas/getting-started/installation/),
[official API](https://docs.canvasmc.io/canvas/developers/rest-api/) and
[upstream project](https://github.com/CraftCanvasMC/Canvas).

CanvasMC Egg 1.0.0 is published after exact-source host CI and verification of
signed panel RC.58 / agent RC.47 packages with trusted-key continuity. The corrected
real manager test completed in 57.82 seconds: two TCP-ready starts, two complete
world saves and normal exit 0 without OOM, persistent owner data, and managed-port
reapplication. Full regressions passed: backend 507 suites / 4077 tests, frontend
1618 tests, isolated database 375 tests, catalog 333 passing / two optional skips,
Go/vet and shared contracts. No live installation or local database was changed.
The original banner moves to the completed queue only after the individual Egg
tag; temporary native containers and volumes are removed after final verification.

## Arclight 1.21.1 stable profile review

On 2027-01-01, official FeudalKings/1.0.1 (8ec9529) assets were reviewed:

| Profile | Native artifact SHA-256 | Bytes | Result |
| --- | --- | ---: | --- |
| NeoForge 21.1.192 | `a7ac57eee67c288df3c344e4f35a66d8513d6d0e1300bb58c81667836c2aebe3` | 7378283 | Two direct cycles exit 0/no OOM |
| Fabric Loader 0.16.14 | `98088835a2671d476895d8cb282f328fec9f0c96d0dffd82236a181348dd3f82` | 7015459 | Two direct cycles exit 0/no OOM |
| Forge 52.1.1 | `9556a10ca71898e107bd3032616e2ad7ed26998016d080dd19cec5e84d7906eb` | 7299512 | Startup fails with MinecraftServerMixin injection error; unavailable |

Both accepted variants passed clean dependency bootstrap (`--help`) without world
generation. The manager's first failed attempt exposed missing installer UID/GID
transition capabilities, fixed using the existing bounded installer policy. A
second failed assertion expected separate Bukkit dimension directories; read-only
inspection proved the hybrid layout under world/DIM-1 and world/DIM1. Failed logs
are retained separately. Publication requires the corrected real-manager two-cycle
test for both profiles and full host/catalog regressions.

Current snapshot metadata was reviewed only, not downloaded or silently substituted
for the stable release. No Pterodactyl source was copied. Minimum host releases:
panel 1.0.0-rc.59 / agent 0.5.0-rc.48. Third-party plugins/mods, player joins,
public routing and sustained load remain deployment-specific tests.

Reference: [official release](https://github.com/IzzelAliz/Arclight/releases/tag/FeudalKings%2F1.0.1).

Arclight Egg 1.0.0 is published after exact-source host CI and verification of
signed panel RC.59 / agent RC.48 packages with trusted-key continuity. The real
manager test completed in 175.10 seconds: two TCP-ready starts and two world-saving
normal stops per profile (four cycles total), all exit 0/no OOM, persistent world
identity and owner file, plus assigned-port reapplication. Full regressions pass:
backend 511 suites / 4094 tests, frontend 337 files / 1619 tests, isolated database
70 suites / 375 tests, catalog 335 passing / two optional skips, shared contracts
37 tests, Go/vet, lint, builds and existing PL/EN/DE translation checks. No new
translation keys or German language-pack release are needed for proper engine
names. No live panel, agent, service or local database is modified.

## GoMint distributed package security review

On 2027-01-01, offline ZIP/JAR metadata inspection reviewed both official
distributions linked by the upstream README. Neither package was executed.

| Distribution | Bytes | SHA-256 |
| --- | ---: | --- |
| GitHub 1.0.0-RC6 ZIP | 34883787 | `cafa0c1680bd000fb0b269a257906f58c7d6c88dcc9abfc559997532db8c2d7d` |
| Official S3 latest.zip | 35549327 | `80dbbb6ce725c4cfb13a2559a469a5dc34386401c0e5d4cce00615567ddc081f` |

Both packages contain modules/log4j-core-2.13.3.jar, confirmed by its shipped
Maven pom.properties. Apache lists this version as affected by CVE-2021-44228.
This is a dependency inventory finding, not an exploitation test or a claim that
a specific public deployment has been exploited. No exploit payload was used.

The current master POM declares Log4j Core/API 2.17.1, but that source change is
not reflected in the downloadable latest ZIP: S3 returned Last-Modified
2021-05-13 and no object version ID. Source metadata therefore cannot establish
the safety or version of the shipped binary. Silently replacing bundled libraries
would create an independently maintained distribution requiring its own build and
compatibility review; that was not represented as an upstream fix.

No ready Egg, runtime acceptance, minimum host version or Egg tag is published.
A rebuilt, identifiable official package with reviewed dependencies is required
before native installation, UDP status, saved shutdown and restart tests proceed.
The supplied banner is retained unchanged in the problematic queue.

References: [upstream project](https://github.com/gomint/gomint),
[RC6 release](https://github.com/gomint/gomint/releases/tag/1.0.0-RC6),
[official latest package](https://gomint-artifacts.s3.amazonaws.com/latest.zip) and
[Apache security advisory](https://logging.apache.org/security.html).

## Glowstone distribution and dependency review

Reviewed official stable 2021.8.0 and the development artifact currently selected
by the upstream download page on 2027-01-01. The moving links resolve to older
artifacts; repository activity alone does not establish a newer binary.

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| 2021.8.0 / Minecraft 1.12.2 | 23977310 | `825b38efc340c1489ce91f31a50e3a632438dde92e5770f2d84486314d42cbbd` |
| 2022.6.1-SNAPSHOT / ff895ec / Minecraft 1.19 | 49319715 | `1e042b7b5d6885c20eb0cb1c1b499faf3f39d1aee9a1439e39f848f03b123fe2` |

Both packages generated configuration successfully on Java 21. The stable package
additionally passed two loopback Minecraft status requests, two ordinary `stop`
operations with exit 0/no OOM, persistent worlds/world/level.dat and an owner file.
The development server also bound its game listener and stopped/saved with exit 0,
but its fixture expected the stable readiness text rather than its `Done!` marker;
that attempt is retained as a failed readiness assertion, not a server crash or
a completed acceptance test. Neither test joined players or loaded owner plugins.

Offline Maven inventory and OSV matching covered 159 package/version records
across both artifacts, with 40 affected records. For example, bundled SnakeYAML
1.19 (stable) and 1.30 (development) match the reviewed high-severity
CVE-2022-25857 advisory; both also bundle Netty 4.1.65.Final with published
advisories. These are dependency findings: some affected features such as HTTP/2
or administrative YAML parsing may not be remotely reachable in this deployment.
No exploit or remote-reachability claim is made. The development server also
reported an unavailable LibraryLoader during the empty-server fixture.

The official site explicitly limits production suitability, including survival.
Do not present a bootable legacy package as a fully maintained production recipe.
An identifiable rebuilt distribution, dependency review and corrected native
manager acceptance are required before publication. No ready Egg, minimum host
version or Egg tag is created. The original banner stays in the problematic queue.

References: [official downloads and limitations](https://glowstone.net/),
[stable release](https://github.com/GlowstoneMC/Glowstone/releases/tag/2021.8.0),
[OSV batch API](https://google.github.io/osv.dev/api/#osvquerybatch) and
[reviewed SnakeYAML advisory](https://github.com/advisories/GHSA-3mc7-4q67-w48m).

## Eco native distribution and lifecycle review

Reviewed official anonymous Linux App 739590 public build 27573072 on 2027-01-01,
Eco 0.14.3.3 beta release-1139. Depot 739595 manifest 1072418497405817618 has
2,950 files / 460,719,118 installed bytes. EcoServer ELF64 is376,208,870bytes,
SHA-256450b570502a02d83fb179bd88e0d318a466f0d11a7c0eacecb932f251dcb4c54.
No audio/music filenames were found in the dedicated manifest. Vendor shell
installers were not executed; bundled .NET runtime is10.0.10.

A first 256-thread fixture failed Thread.StartCore without Docker OOM. Raising
only the test limit to512 reached a missing libgdiplus dependency. The separate
reviewed native-image layer resolved it. Two offline starts then completed with
normal SIGTERM exit0, no OOM or forced cleanup; a third start positively checked
/info version/password/port/player fields, UDP gameplay and real saved files.
Standard A2S did not respond and its expected port was not bound; no query port
is exposed or successful A2S test claimed. The runtime keeps only gameUDP and
webTCP at primary+1. Initial failures and the negative A2S result remain evidence.

The fixture's Small world reported0.52km². Defaults are8GiB RAM/8GiB disk plus
headroom. The1–32 slot range is not tested player capacity. Online mode needs
an owner-generated SLG token. Offline is a separate explicit choice and does not
accept online clients; no authentication bypass or silent fallback is introduced.
Actual manager installation, two saved-world/SQLite cycles, allocation correction
and full regression gates are required before publication. SLG login, authenticated
client joining, public routing, mods and sustained load remain deployment checks.

[Linux prerequisites and stop semantics](https://wiki.play.eco/en/Server_on_Linux),
[network contract](https://wiki.play.eco/en/Server_Configuration/Network.eco),
[vendor authentication explanation](https://steamcommunity.com/app/382310/discussions/10/4701287772393058894/).

Final exact-source agent-manager acceptance passed in 559.08 seconds: official Steam installation, two HTTP-ready starts, two normal SIGTERM exits 0 without OOM or forced kill, stopped SQLite quick_check, persistent owner files and reapplication of assigned ports. Minimum available host RAM was 29,073,047,552 bytes (27.08 GiB). Backend 512 suites / 4,097 tests, frontend 337 files / 1,619 tests, isolated PostgreSQL/Redis 70 suites / 375 tests, 14 Linux boundary tests, 37 shared-type tests, Go/vet, builds/lint, catalog and PL/EN/DE checks passed. These results cover explicit offline mode; owner SLG login and authenticated player joins remain untested. Signed host releases and exact-commit catalog CI remain publication gates, separate from runtime acceptance.

## Neverwinter Nights: Enhanced Edition native lifecycle review

Reviewed official Beamdog dedicated 8193.37-17 ZIP (64,780,418 bytes), SHA-256
e46444749cbd1f8238802b8c6d603ba8ed9252e6f1f835f2b5bd4933db6b96f3.
Linux binary is ELF64 despite its linux-x86 directory name. Its shared libraries
resolve in the existing reviewed runtime; no Wine or legacy SSL layer is needed.
The dedicated archive and its 99,857-entry KEY index contain no campaign module
or WAV/BMU audio. Only the server distribution is downloaded, not client content.

An original silent 2x2 test module proved native module load, actual UDP and status,
slot-2 forcesave acknowledgement, quit exit 0/no OOM and saved-world load after
removing the original module. Exact-source real-manager acceptance passed two
cycles in 22.40 seconds. Initial fixture field-case and reserved-slot errors are
retained as negative fixture evidence. A genuine adapter INI delimiter issue was
found on first restart, corrected and retested. Console pipe buffering required a
real PTY; terminal echo is disabled. Slot 2 checkpoint mismatch is fail-closed.
Public routing, owner modules, game-client authentication and load are not certified.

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

## RimWorld Open World: unsupported runtime

Reviewed on 2027-01-01. The official D12-Dev/OpenWorld latest release remains
v1.0.4 (2023-05-05). Its official linux-x64.zip is 329,666 bytes, SHA-256
dba0571b82ea2df2762d1b7640d58ee64be1290d0b22248d606c729ac1347d22.
Static ZIP inspection found six entries and no audio assets. The shipped
OpenWorldServer.runtimeconfig.json explicitly targets netcoreapp3.1 and
Microsoft.NETCore.App 3.1.0; this is artifact evidence, not an inference from age.

The upstream installation guide still requires .NET Core 3.1. Microsoft ended
support for that runtime on 2022-12-13. No unsupported runtime was installed,
no server code was executed, and no broad runtime roll-forward was forced.
No exploit or remote reachability claim is made. This old Open World project
is distinct from the already reviewed RimWorld Together adapter.

Do not publish an installable Egg, invent a minimum host version or create a
release tag for this unresolved runtime. Revisit when upstream publishes a
supported-runtime build, then repeat native save/stop/restart and port tests.
The unchanged supplied rimworld-open-world banner is classified as problematic.

Sources:

- https://github.com/D12-Dev/OpenWorld
- https://github.com/D12-Dev/OpenWorld/releases/tag/v1.0.4
- https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core

## Clusterio Standalone: pinned local stack

Reviewed on 2027-01-01. Clusterio 2.1.2 requires Node ^22.18.0 or >=24.2.0.
The original adapter pins Node 24.24.0 LTS and Factorio Headless 2.1.28,
uses a SHA-512 npm lock with lifecycle scripts disabled and retains vendor notices.
The dependency audit reports zero advisories at review time; it does not certify
absence of vulnerabilities. One controller, one loopback-approved host and one
managed Factorio instance form one service. Viewer permissions deny native power actions, console input, private logs,
instance creation, allocation/configuration changes, host administration and
remote code installation. Native instance configs and all bootstrap/RCON/Factorio
credentials remain outside the editable project. Only a fixed relative link
from private runtime state projects saved worlds into the public Files tree;
ordinary project backups include worlds without exposing native config secrets. HTTPS uses a private per-service certificate verified
by internal clients; public access needs an administrator-maintained trusted
reverse proxy/certificate. RCON is loopback-only, with native --rcon-bind IP:PORT.
Two direct offline cycles preserve a saved Lua marker. Publication additionally
requires real-manager lifecycle, role/port guards and repository regression gates.
No player-capacity, client-join, public-routing, external-cluster or mod compatibility
claim is made. Full stopped-volume backups must include hidden controller/TLS state.

Sources: https://github.com/clusterio/clusterio/releases/tag/v2.1.2 ;
https://nodejs.org/dist/v24.24.0/SHASUMS256.txt ;
https://factorio.com/get-download/2.1.28/headless/linux64

Final acceptance: two real-manager cycles in 49.77 seconds preserve a saved Lua marker, assigned UDP/HTTPS and private RCON. Native viewer management denials, private administrator Stop followed by panel Stop and stack exit 0 without Docker OOM passed. Minimum available Windows RAM: 34572103680 bytes. Twenty-four Linux boundary tests, 4105 backend tests, 1619 frontend tests, 39 public-type tests and 375 isolated PostgreSQL/Redis tests passed. Client joins, public routing, external clusters, mods and player load remain deployment-specific. The live Docker panel and existing agents/services were not upgraded or restarted.

## Kerbal Space Program - DarkMultiPlayer

DarkMultiPlayer **1.0.0** requires panel **1.0.0-rc.64** / agent **0.5.0-rc.53**. One pinned native Linux .NET 10 source runtime supports Sandbox/Science/Career, immutable allocations, native console and persistent project/Universe data.

The runtime retains original MIT notices and corresponding source archives. It retargets the five framework-only projects to .NET 10, replaces unsupported thread abort, bounds native input allocations, redirects whitelist persistence to project Config and keeps only derived allocation settings private. Native server plugins and HTTP status are disabled. Original KSP client/game assets are not fetched. The first unpatched normal Stop failed with PlatformNotSupportedException; corrected isolated cycles exit 0 without OOM. A cold-runtime test also verifies the .NET base is built before derived DMP and MCGalaxy images. The live Docker panel and existing agents/services remain unchanged. No panel database migration is required.

Final acceptance: six real-manager start/stop cycles cover Sandbox, Science and Career, preserving native universe-time markers, whitelist/admin data, assigned TCP/UDP and private allocation settings. Each normal shutdown reaches native goodbye and exit 0 without Docker OOM. Sixteen Linux file/configuration boundary tests, 55 C# parser checks, 4108 backend tests, 1619 frontend tests, 39 public-type tests and 375 isolated PostgreSQL/Redis tests passed. Actual KSP client joins, public routing, mods and sustained player load are not certified. No live Docker panel upgrade or existing agent/service restart was performed.

## Purpur with Geyser and Floodgate: publication deferred

Reviewed on 2027-01-01. The crossplay banner is a proposed profile of the
existing Purpur Egg, not a second unrelated Minecraft engine. No executable
crossplay profile, new minimum host version or Egg tag is published by this review;
existing standard Purpur services and their allocations remain unchanged.

The official Geyser 2.13.0 build 1360 source commit is
`2dd80243a92db52f0255fc763478f1555e2d096a`; Floodgate 2.2.5 build 143 is
`d7c92f13c36817e6d742cee7b06e48ff8d1fd0db`. Stock Floodgate embeds SnakeYAML
1.27 and Guava 31.0.1-jre with published advisories. A private source probe
updates those dependencies to SnakeYAML 2.5 and Guava 33.8.0-jre and uses the
2.x YAML constructor without relaxing its default tag policy. It includes the
exact upstream language submodule. Authentication and client verification are
not patched or bypassed. Geyser's server-only source probe uses an original
manifest-only resource-pack placeholder with the integrated pack disabled.
Its 426 upstream core tests in 51 suites pass. Floodgate's selected core test
task has no test sources; a successful compile is not a unit-test claim.

Purpur 26.4.1 build 2670 starts the Java server and Geyser, but Floodgate fails
initialization with `startClientVerification cannot be null`. The container
stops normally with exit 0/no OOM; that is a plugin compatibility failure,
not an accepted crossplay installation or a host crash.

A separate probe of Purpur 26.3 build 2662 with ViaVersion 5.13.2 and the
source-built plugins passes two native saved start/stop cycles, 35.32 and
38.27 seconds. Both expose the expected Java status, initialize both plugins,
bind built-in Bedrock signaling, execute normal server commands, save a test
block and retain it across restart. The Floodgate identity and owner fixture
hashes remain unchanged. Both cycles exit 0 without OOM; minimum observed
Windows available memory is 35089039360 bytes. Initial fixture failures
(missing root uid.dat and an unloaded test chunk) are retained separately;
the corrected fixture explicitly loads one chunk before changing the block.
No Bedrock client joins, Microsoft account authentication, NAT/public routing,
player load or gameplay compatibility are claimed.

The compatible older stack still matches ten affected dependency versions
across 140 embedded Maven identities/library declarations, including Guava
33.6.0-jre, Netty HTTP/handler 4.2.16.Final and lz4-java 1.10.1 in the Purpur
distribution. Matches identify maintenance work, not proof that every affected
feature is remotely reachable. No exploit is attempted. The two rebuilt
plugins have no OSV matches in their embedded Maven metadata, which does not
establish complete dependency coverage or make the whole server stack safe.

Publication remains deferred until a reviewed supported base and Floodgate
combination passes dependency review and full manager acceptance. Do not solve
the compatibility error by disabling client verification, changing Java online
mode, silently downgrading an existing service or exposing its Floodgate key.
The future profile must preserve the administrator-owned Java allocation and
atomically reserve a separate Bedrock TCP/UDP pair. Current NetherNet signaling
needs both protocols; a legacy UDP-only recipe is insufficient. Production
signaling also needs an explicit trusted HTTPS/public-address deployment review.

References: [Geyser supported versions](https://geysermc.org/wiki/geyser/supported-versions/),
[Geyser setup](https://geysermc.org/wiki/geyser/setup/),
[Floodgate setup and key handling](https://geysermc.org/wiki/floodgate/setup/),
[ViaVersion 5.13.2](https://github.com/ViaVersion/ViaVersion/releases/tag/5.13.2),
[Purpur build API](https://api.purpurmc.org/v2/purpur/26.3/2662),
[Guava advisory](https://github.com/advisories/GHSA-xxph-c9ww-hj94) and
[OSV API](https://google.github.io/osv.dev/api/#osvquerybatch).

## Magma Neo: native probes pass, publication deferred

Reviewed on 2027-01-01. The official Maven distribution selected by this review
is Magma Neo 21.1.70-beta for Minecraft 1.21.1, with NeoForge 21.1.228 and Java 21.
The upstream website explicitly describes 1.21.1 as early development. The
18,705,295-byte launcher matches the publisher's SHA-256:
`c7c6b50cc406a31fd845f101a53b935175b2d33fafccc942d247fb5749096eb8`.
The separately reviewed source HEAD is
`709546f58373c593efbb9e4834b076c595cfc0a0`; this does not establish that it is
the exact source commit used for the published Maven binary.

Two isolated, native Linux Java 21 cycles pass in 96.12 and 29.70 seconds.
The server answers Java status, executes ordinary application-console commands,
saves a test block and retains it across restart. Both normal `stop` operations
exit 0 without OOM, and the world and owner fixture remain present. A separate
fresh-volume installation-only probe completes in 60.54 seconds, exits 0 and
verifies generated installation metadata and server libraries without creating
a world or EULA file. Its original small Java adapter invokes public upstream
installation APIs and does not invoke game bootstrap. The ordinary launcher
does not provide this separation: `--help` and `--installServer` are not
recognized installation-only commands in the reviewed implementation.

Publication is nevertheless deferred. An inventory of installed Maven-path
identities and embedded launcher metadata finds 144 package/version pairs,
including 16 versions with published OSV advisory matches. Runtime launch
arguments reference affected versions of Guava, protobuf-java, Netty,
commons-lang3, Log4j, jline-reader, plexus-utils, junit and lz4-java. Other
findings concern installation tools or libraries absent from the final runtime
argument file. An argument-file reference does not prove that an affected
feature is reachable, and no exploitation or authentication bypass is tested.
The inventory is not a complete SBOM or a claim that every reported issue is
remotely exploitable.

The launcher pins and verifies its dependency list. Arbitrarily changing JARs
in the installation is therefore not a supported maintenance solution: normal
launch may restore the old files, and library/API/module compatibility would
need a separately maintained, explicitly identified distribution with its own
acceptance tests. No vendor binary is silently repacked, no signatures or
hash checks are disabled, and no authentication or client verification is
changed to make the probe pass. Vendor license notices remain intact.

No ready Magma Egg, minimum host version or release tag is assigned. Resume
after a reviewed maintained distribution or an explicitly supported dependency
baseline is available; then add compiled installer policy, bounded installation
postconditions, private controls, administrator-owned ports, software detection,
and full agent-manager lifecycle/backup/restore acceptance. Existing Minecraft
engines and services remain unchanged. Actual client joins, third-party
mods/plugins, private RCON, public routing and player load were not tested.

References: [official downloads and beta warning](https://magmafoundation.org/downloads),
[installation documentation](https://magmafoundation.org/docs/installation),
[official Maven repository](https://repo.magmafoundation.org/),
[Magma Neo source](https://github.com/magmafoundation/Magma-Neo),
and [OSV query API](https://google.github.io/osv.dev/api/#osvquerybatch).

## Romestead: runtime maintenance prerequisite

Reviewed on 2027-01-01. Steam App 4763510 publishes a native-capable dedicated
server, public build 25755522, shared depot 4763511 manifest
7943665940894839636: 82,721,768 installed bytes / 26,332,624 compressed bytes.
Anonymous manifest access succeeds. That is not a full installation claim or
proof that all account/subscription paths are supported.

Only `Server.runtimeconfig.json`, `Server.deps.json` and `config.json` were
downloaded: 124,998 bytes, each verified against its exact manifest size and
SHA-1. The actual runtime configuration targets `net8.0`, requests
Microsoft.NETCore.App 8.0.0, and agrees with the official setup guide. .NET 8
support ended on 2026-11-10, before this review. No old runtime is installed,
game code executed or major runtime roll-forward enabled. Microsoft's host
supports explicit major roll-forward but warns of behavioral incompatibility;
its availability alone does not establish support for this closed application.

The dependency file declares 153 NuGet package identities, five of which match
published OSV advisories. Several are legacy framework references that can be
superseded by actual runtime assemblies; the declaration list is not proof
that each affected implementation is loaded or exploitable. It also declares
SQLitePCLRaw.lib.e_sqlite3 2.0.2. A future acceptance review must inventory the
actual runtime/native files rather than equate every old framework reference
with the active host. No exploit is attempted and no vendor binary is patched.

Publication is deferred until a maintained supported runtime/distribution is
available and saved native/manager lifecycle tests pass. No ready Egg, minimum
host version or tag is assigned. The official guide documents UDP 8050,
`saved_worlds/` persistence and a saving `stop` command; these remain design
inputs, not tested behavior. Never use `quickstop` as a successful saved stop.
One future Egg may offer world-size profiles; large world generation needs
separate higher-memory acceptance, not an untested default.

References: [official dedicated-server guide](https://romestead.wiki.gg/wiki/Romestead_Dedicated_Server_Setup_Guide),
[Microsoft runtime support policy](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core),
[runtime selection and roll-forward](https://learn.microsoft.com/dotnet/core/versions/selection),
and [OSV query API](https://google.github.io/osv.dev/api/#osvquerybatch).

## AssettoServer Freeroam and AI

AssettoServer **1.0.0** requires panel **1.0.0-rc.65** / agent **0.5.0-rc.54**. One pinned native Linux source runtime supports Freeroam/AI, managed TCP/UDP/HTTP, preserved Steam verification and legal owner-provided content.

The upstream 0.0.55-pre50 distribution passed a synthetic native probe but carried YamlDotNet 18.1.0 with a published advisory. The reviewed GPL source build updates only that dependency to 18.1.2, retains matching sources/notices and uses separate locked publish/test restores on .NET 11. Authentication is unchanged. The source suite passes 16 tests. A required empty plugins directory was added after the initial source distribution probe failed. A final repeated SIGTERM probe returned 139 after the shutdown marker without OOM; that failed result is retained, and SIGTERM is excluded from the recipe. Repeated SIGINT cycles must positively confirm native shutdown, unchanged owner fixtures and actual exit 130 without fatal/OOM; no crash or signal is normalized into exit zero. Freeroam and AI each pass two real installation-manager cycles using original silent fixtures. Native HTTP configuration access is denied without authentication; owner config cannot replace allocated ports. Cars, tracks and playable client joins are not supplied or certified. No database migration or live Docker panel/agent restart is performed.

## Counter-Strike 1.6 ReHLDS profile

CS 1.6 Egg **1.1.0** adds a fresh-installation **ReHLDS + ReGameDLL** profile without duplicating Vanilla. It requires panel **1.0.0-rc.66** / agent **0.5.0-rc.55**; original 1.0.0 Vanilla remains historically available from panel RC.14.

Reviewed on 2027-01-01. Pinned ReHLDS 3.15.0.896 and ReGameDLL 5.30.0.814 use pre-anniversary steam_legacy server depots, with a compiled audio-free file list rather than a full game-client download. Framework DepotDownloader runs on maintained .NET 10 only at image-build time; the final game image retains matching source archives/notices without a .NET runtime. The selected NuGet inventory has 14 package identities and no OSV matches at review time; this is not a full native-library vulnerability certification. Earlier incomplete fixtures failed with native code 139 during Steam initialization. The corrected official SDK/metadata fixture passes two cycles; the production installer then passed two real manager cycles with A2S secure=1, application console execution, retained original owner data and native quit exit 0 without OOM or forced kill. Vanilla and no-profile historical manifests remain supported. Profile switching cannot overwrite an unrecognized project, and the reverse conversion is blocked before SteamCMD. Reinstall stages files and preserves owner maps/configuration/addons. No client joins, third-party addon compatibility, public routing or player-load certification is claimed. No database migration or live Docker panel/agent restart is performed.

## Nazi Zombies: Portable

Reviewed on 2027-01-02. Original Tyravex Egg `tyravex.nzp.server` 1.0.0
requires panel **1.0.0-rc.67** / agent **0.5.0-rc.56** on native Linux amd64.
The current upstream Vril engine is used instead of copying the stale FTEQW
setup guide or another panel's implementation.

The source build pins Vril `e983e288e692a829f38b39d40b22e030a64840a0`,
QuakeC `383b8f75993239396e90d86e400c627bbaf2b249`, assets
`2a0160faa37b9e5cf538128a7dba8a81621f4ec6` and corrected upstream cJSON
`6d9f2443ab071f86e5d9b43025a40929ec41c46c`. The vendored cJSON 1.7.19
matched six published advisories; the selected corrected commit has no OSV
matches in the reviewed scope. This is not a native-library or exploit
reachability certification. Game, client and authentication protocol code
are unchanged. A small GPL-compatible process-I/O adapter adds bounded stdin,
normal signal shutdown and a readiness marker after map initialization.
C boundary tests cover partial input, CRLF, overflow, NUL, EOF and both stop
signals. Source files, exact patches, QuakeC corresponding source and original
GPL/MIT/CC BY-SA notices remain in the root-owned runtime image.

Only the selected SDL build sources and non-audio server resources are fetched.
The NDU map was extracted from an exact, hashed HTTP byte range of the asset
archive. Upstream later replaced its moving newest release, so the reviewed
map-only ZIP, unmodified QuakeC binary ZIP and matching GPL source ZIP are
bundled with exact hashes instead of downloading a different release. Original
licenses and attribution accompany the inputs. The full music-containing engine
source and asset archives are not fetched.
No client, audio pack, WebGL or WebSocket service is installed.

Installation requires an empty project and never converts an existing service.
The panel owns one identity-mapped UDP allocation, regenerated on every start;
owner startup files cannot silently replace it. Server/map names and slots
are bounded. Map paths reject symlinks, FIFOs, hardlinks and oversized files.
The installer checks identity, regular files and disk reserve before staged
installation. `config.cfg` and `autoexec.cfg` are not run implicitly.

Two real manager cycles confirmed native UDP on NDU, executed console markers,
restoration of deliberately changed port settings, preservation of an original
owner fixture and regular `quit` exit 0 without OOM or forced kill. The earlier
unmodified upstream binary answered UDP but had no stdin and returned 130 for
SIGINT; it was not treated as a completed managed lifecycle. The reviewed
adapter also passed two separate native signal-stop cycles. Backups must cover
the entire stopped project. Default limits are 512 MiB RAM / 1 GiB disk / four
slots, not player-capacity certification. Actual client joins, public routing,
owner-uploaded maps and sustained load require deployment-specific tests.
No panel database migration or live Docker panel/agent restart is performed.

## PocketMine-MP: native probe passes, runtime distribution deferred

Reviewed on 2027-01-02. Official PocketMine-MP 5.44.3 (commit
`51c8777b46683d24cfd29fe650205c22c262b678`) advertises Bedrock 1.26.30.
The original PMMP PHP runtime repository is archived. NetherGames build 268
provides a native Linux x64 ZTS PHP 8.4.29 archive with a pinned SHA-256;
this is not the obsolete PHP 8.2 alias. The PHAR and runtime were downloaded
with exact size/hash checks. The runtime archive contains no audio.

Metadata-only PHAR inspection did not execute its bootstrap. Twenty bundled
Composer identities have no OSV matches in the reviewed scope. The native
binary itself reports PHP 8.4.29. The shipped php.ini has a stale build-host
extension path; correcting it to the actual PHP 8.4 ABI directory and disabling
JIT resolves the console-reader startup warnings. Two disposable native
cycles then answered local Bedrock/RakNet UDP with the expected MOTD/protocol,
executed a console command and stopped normally with exit 0 and no OOM.
Xbox authentication remained enabled. An earlier second-cycle query was
triggered too early by historical log output; the corrected harness uses
the container's current StartedAt boundary. A separately interrupted probe
was stopped with SIGTERM; no existing service was changed.

Publication is deferred: the archive declares OpenSSL 3.6.0, libxml2 2.15.1
and zlib 1.3.1. Queries for the corresponding upstream source-tag identities
return published advisory matches (61, 24 and 4 respectively). These counts
are catalogue matches, not a demonstration of reachability or proof that
every entry affects this particular vendor binary. No authoritative matching
backport inventory was established for the downloaded distribution. A
maintained, reproducible runtime build with reviewed current dependencies
and retained corresponding sources/notices is required before publication.
PHP 8.4.29 itself and the reviewed librdkafka 2.12.1 identity have no matches
in the same query scope. No exploit, authentication bypass or cryptographic
weakness research was performed.

No ready Egg, panel/agent capability or minimum host version is published.
The banner remains in `problematyczne` with this concrete runtime prerequisite.
Actual player joins, newer Bedrock compatibility, public routing, plugin
compatibility and sustained load are not certified. The server source uses
LGPL-3.0, distinct from the user-interface examples used as naming references.

## Soldat

Reviewed on 2027-01-02. Original Tyravex Egg `tyravex.soldat.server` 1.0.0
requires panel **1.0.0-rc.68** / agent **0.5.0-rc.57** on native Linux amd64
with the reviewed 32-bit compatibility runtime. One Egg exposes seven
`GAME_MODE` values rather than duplicating installations for each game mode.
The official Steam server archive 2.8.2 targets Soldat 1.7.1.1 and is pinned
at SHA-256 `cf64efde53c4e92beee79da30f6235232ce146788ef6783974b122fe70eedef8`
(20,754,479 bytes). Its original top-level directory and required empty log
directories are preserved. No archive installer/script is executed; the
original README and notices remain. The dedicated archive contains no audio.

The initial test exposed an incorrect port label in a third-party example:
main +10 is TCP file/map transfer, not UDP/A2S query. Official community
documentation and actual listener inspection agree. The main port uses game
UDP and administration TCP. The legacy server does not answer the tested
A2S/ASE datagrams; authenticated `REFRESHX` reads instead prove active map
state. The public Steam app metadata identifies dedicated app 638500 and
the corresponding 2020 public build; no game client pack is downloaded.

Installation requires an empty project. Tyravex regenerates managed INI
values on each launch, removes case aliases and enforces the allocation
through fixed command-line arguments. Other owner gameplay settings are
preserved. Passwords require 16–64 safe ASCII characters and remain private;
the initial admin password is mandatory. Lobby registration defaults off,
Steam authentication is unchanged, obsolete ASE registration and scripting
are disabled, and locked mode prevents runtime settings replacement. Native
console input is unsupported; owners can use the allocated TCP admin port.
Normal Stop uses SIGTERM. Default limits are 512 MiB RAM / 512 MiB disk;
slot limits are not player-capacity certification.

Two preliminary native cycles confirmed authenticated map reads and regular
exit 0 with no OOM. Real-manager acceptance then confirmed initial download,
bounded extraction, current readiness, the expected three listeners, actual
authenticated map state, restored deliberately changed ports, preserved owner
files and two ordinary stop/restart cycles. An early extraction attempt used
a flattened fixture path; the final contract preserves the original archive
prefix and passes actual installation. The server may exit 0 even after an
initialization error, so exit status alone is not treated as readiness.
TTY is allocated only to flush this legacy server's output; input capability
remains false. Seven Linux configuration boundary tests reject linked/FIFO,
oversized, malformed or injected INI input and preserve unrelated settings.

The old binary logs Steam initialization diagnostics and can emit a long-tick
warning under the test VM. Actual client joins, every game mode, public
routing and sustained load are not certified. Back up the entire stopped
volume. No existing service, live panel or agent process is restarted.
References: https://soldat.pl/en/downloads/ and
https://wiki.soldat.pl/index.php/Ports. Public source at
https://github.com/Soldat/soldat is consulted for protocol documentation,
not substituted for the pinned 2020 binary or used to change authentication.

## Soldat 2: dedicated archive inventory deferred

Reviewed on 2027-01-02. The official hosting guide advertises a native Linux
x86_64 dedicated server. Its release URL returns a 164,082,723-byte tar.gz
last modified 2024-07-18; the separate test URL returns 176,578,937 bytes.
Only headers and a bounded compressed prefix were initially requested.

Further streaming inspection read 9,961,514 compressed bytes, not the complete
archive. Serialized Unity 2020.3.38f1 metadata in
`soldat2_Data/resources.assets` includes AudioClip names, including the game's
soundtrack title `One Man Army`. Only bounded object-name metadata was read;
the referenced audio sample resources were not requested. An AudioClip type
alone does not establish that it is music; the subsequent name inventory
distinguishes this case from ordinary gameplay sound effects. The private
partial archive was removed and no native code was executed.

A separate audited server-only artifact without soundtrack/client audio is
needed before a download/install contract can be published. The existing
whole-tar extraction example is not copied into Tyravex. No ready Egg,
minimum host release, runtime capability, lifecycle test or player-capacity
claim is published. The supplied banner remains in `problematyczne` with this
specific packaging prerequisite. The game itself is not classified as
Windows-only or inherently unsupported on Linux.

The documented main port requires TCP/UDP; optional WebSocket/admin listeners
need a separately reviewed allocation policy. Owner configuration must only
be changed while stopped because the game rewrites autoconfig.ini on exit.
Actual runtime dependencies, authentication, startup, normal shutdown, owner
file preservation and public routing remain untested. Official references:
https://wiki.soldat2.com/index.php?title=Server_Hosting and
https://wiki.soldat2.com/index.php?title=Server_Configuration.

## SCP: Secret Laboratory: native startup passed, engine review pending

Reviewed on 2027-01-02. Anonymous Steam app 996560 public build 26443947
provides native Linux depot 996562, manifest 7659625077094485178.
Its 264-file isolated fixture excluded all `.resource` audio streams. LocalAdmin
started game 14.2.9, reached `Waiting for players`, and accepted the ordinary
`exit` console command with exit code 0 and no OOM. No host ports, owner data,
Steam account or production service was used. This is one preliminary native
cycle, not a manager acceptance, client-join or capacity certification.

Unity serialized metadata identifies 6000.0.43f1. Unity's
[CVE-2025-59489 advisory](https://unity.com/security/sept-2025-01) and
[6000.0.58f2 release notes](https://unity.com/releases/editor/whats-new/6000.0.58f2)
place the documented fix later in this branch. No authoritative backport or
replacement-runtime evidence for this exact server artifact was found in this
review. A metadata version alone does not establish exploitability or rule out
a vendor backport. Publication is deferred pending a maintained patched Linux
artifact or an authoritative vendor confirmation. No exploit was attempted,
no authentication check was changed, and no third-party binary was patched.

The original EXILED repository's latest 8.9.11 release is not used. Maintained
ExMod-Team/EXILED v9.15.3 declares game-reference version 14.2.0.9. Its
1,154,175-byte framework-only archive SHA-256 is
`b9d9eb0bd17c11656e4f97e0c40d6a35faab22aa93d6793d9e177fb351f8f4a1`.
Four directly versioned package declarations had no OSV matches; this is not
a complete transitive audit. The upstream installer and EXILED were not
executed. Vanilla and EXILED remain a planned single Egg with explicit
profiles, rather than duplicate catalogs or an implicit conversion.

AudioClip metadata names include music titles, but all 2,018 objects refer to
128-byte, under-0.15-second placeholder resources in this dedicated build.
Those resource files were not requested or played. This is distinct from the
Soldat 2 soundtrack packaging prerequisite. The separate sample resources,
existing services, game authentication and public listing remain unchanged.
Both supplied banners stay in `problematyczne` with the engine-review reason.
No ready Egg, minimum host version or runtime capability is advertised.

Official hosting reference:
https://techwiki.scpslgame.com/books/server-guides/page/1-how-to-create-a-dedicated-server/.


## Spigot: real BuildTools installation, saved worlds and reversible stop

Reviewed on 2027-01-02. Existing Egg `tyravex.minecraft.java.spigot` 1.0.1
adds two supplied byte-identical Spigot banners as choices in one Egg; its
20-icon gallery, installation recipe, assigned TCP port and persistent-data
contract are retained. The original minimum Panel RC.8 identifies the release
that introduced this engine. Use agent **0.5.0-rc.58 or newer** for corrected
fresh installations. Updating artwork does not reinstall a service.

The isolated real-manager fixture used official Minecraft 26.4.1 metadata,
Java 25 and official BuildTools b203, 3,648,722 bytes with SHA-256
`6b3bf3238be93f5fbb34312cf3451e749247689aa1936d705c4531b5533e5a5f`.
It verified installation, detected Spigot identity, two actual TCP status
responses, retained owner data, restored deliberately changed allocation
settings, valid compressed `level.dat` files for all three worlds and two
normal application-stop exits with code 0 and no OOM. One cycle deliberately
simulated an existing container's older restart policy; the next used a newly
created runtime. Neither client joins, arbitrary plugins, every Minecraft
version nor sustained player capacity is certified by this fixture.

The test found real installer defects. Setting HOME did not change Java's
passwd-derived `user.home`; child Maven attempted `/home/ubuntu/.m2`.
After fixing that, compiler archive assembly exhausted the helper's 64 MiB
temporary filesystem. Fixed inherited JVM properties and TMPDIR now keep
Java home, Maven cache and compiler temporary files in the private, volume-backed
installation stage. Operator JVM flags are not inherited. Existing resource
limits, small tmpfs and container isolation remain in place.

Verbose BuildTools output also exposed a diagnostic defect: the old bounded
log retained only its first MiB and dropped the final cause. The new synchronized
log retains initial context and a bounded ring of final diagnostics within
one MiB. Unit tests cover ordinary output, verbose failures, concurrent writers,
closed writes, fixed child-JVM paths and ambiguous options.

Direct SIGTERM did not confirm a complete world save in this fixture. Spigot
now uses its fixed application `stop` command and waits for process exit.
For an older automatically restarting container, its original Docker restart
policy is suspended only for that stop and restored exactly on success or
failure, including cancellation. The manager does not permanently overwrite
the operator's availability policy. Tests also cover failed restoration and
unknown policy data. A failed graceful stop is not silently escalated to a kill.

Full Go tests and vet passed on actual local and separately curated publication
sources. Exact-source agent CI includes Linux/Windows builds, tests and Linux
race tests. Catalog validation and 346 tests passed, with two pre-existing
skips. Signed agent release metadata and artifact digests were verified against
the existing trusted key before the Egg tag was published. Only the isolated
fixture resources were cleaned. No live Docker panel update, existing-service
restart or database migration was performed.

Published sources: agent `6dcb6be8fce9b9720facd75334de13d071502466`; Egg `5f18cd64af03ca80f77d7ec1c0e77fc6ddf7d5ca`.


## Stationeers, DayZ and StarRupture: explicit native-server prerequisites

Reviewed on 2027-01-02. Stationeers public Steam app 600760, build
27493590, supplies Linux depot 600762 / manifest 7710576860353938333.
The isolated fixture verified 1,031 selected files by size and Steam SHA-1.
Two resource streams containing music were explicitly excluded. Both ordinary
headless startup and a separate `-nosound` diagnostic attempt terminated with
exit 139, no OOM and no world-ready/save proof. The stack reaches
`UnityEngine.AudioSettings.Reset` through `AudioPool.InitializeAllPools`.
This establishes a failure of this filtered fixture, not that the unmodified
vendor server universally fails or that missing streams are the only cause.
No vendor code, authentication or resource hash checks were patched.

Unity metadata reports 2022.3.62f3. The 2022.3 LTS patch threshold 62f2
is distinct from the 2022.3 extended-LTS threshold 67f2; comparing those
branches indiscriminately would misclassify this artifact. This review does
not certify every vulnerability or native dependency.

Vanilla and BepInEx remain planned profiles of one Stationeers Egg. Official
BepInEx 5.4.23.6 and StationeersLaunchPad server 1.3.0 code-only archives were
inventoried and checksummed, but neither was executed. Publication requires
a working supported server-only distribution or headless path and then two
normal save/stop/restart cycles. Both original banners are retained under
`problematyczne`; no ready Egg or capability is advertised. The two stopped
test containers, their shared volume and large local fixture copies were
removed; diagnostic receipts remain.

DayZ's global store metadata says Windows, but its actual public depot
223352 is native Linux. Public build 27258642 references manifest
2498381060260164038. The official manifest request with an anonymous Steam
account was rejected as not available to that account, before any game files
were downloaded. The [official Linux hosting guide](https://community.bistudio.com/wiki/DayZ:Hosting_a_Linux_Server)
requires a Steam login. A future adapter must provide a reviewed owner
authorization path; anonymous access must not be promised or entitlement
checks bypassed. Experimental app 1042420 was inspected only as metadata;
its entitlement and lifecycle have not been tested. The DayZ banner remains
problematic pending owner authorization, not because Linux is unsupported.

StarRupture Dedicated Server (Experimental), app 3809400 build 27247824,
currently exposes only Windows depot 3809401. Its return after an earlier
retirement does not establish a native Linux build. The agreed scope excludes
Wine, so no game files were downloaded and its Wine-labelled banner remains
problematic. No unsupported Linux Egg is published.


## Sonic Robo Blast 2: original dedicated source runtime

Reviewed on 2027-01-02. Original Egg `tyravex.srb2.server` 1.0.0 requires
Panel **1.0.0-rc.69** and agent **0.5.0-rc.59** on Linux amd64 Docker.
The runtime builds official SRB2 2.2.15 commit
`8701ef41f617c06e23a7b8ccd2199c160c5d1dd1` using 447 individually verified
source files and maintained system libraries. The embedded source-only ZIP is
3,575,867 bytes, SHA-256
`ae26eeb4baad7d1d74b78bb789c8ea51d7fc42ff982c1b74e243a7ae2304dade`.
Its new `embedded-source` artifact format records upstream provenance and the
embedded pack identity; the generic archive downloader explicitly refuses it.
Only the matching compiled runtime can install it. A catalog cannot substitute
source, an executable, download range, port or runtime image.

The dedicated upstream Makefile excludes SDL, rendering, music playback and
UPnP. No engine, game, authentication or network-protocol code is changed.
Generated build metadata records the actual pinned revision rather than the
upstream no-Git placeholder. Corresponding GPL source, build inputs and original
third-party license notices remain in the root-owned image. Pterodactyl
implementations are not copied.

Three required non-music PK3s and original notices come only from exact bounded
HTTP ranges of the official release archive. Both compressed-range and expanded
SHA-256, CRC, size and response Content-Range are checked. The entire client
archive, separate music.pk3 and source-tree library music samples are never
requested. Responses ignoring ranges fail before reading payload.

Two unmodified dedicated native cycles and two real manager cycles confirmed
map startup, actual UDP binding, console version output, real configuration
files containing expected values, preservation of an original owner file,
normal quit exit 0 and no OOM. The initial malformed optional `-room -1` argument
was rejected by upstream parsing and removed, retaining the default unlisted
server state. An initial bare saveconfig command only printed usage; completed
acceptance instead sends an explicit filename and checks the written file.
No failed or incomplete probe is counted as a successful lifecycle.

The runtime keeps one assigned gameplay UDP allocation (5029 by default),
private TTY input, bounded server name/map/slot parameters and root-owned
executable selection after owner configuration. Descriptor-safe managed paths
reject redirected state. The installer checks source identity, regular files,
empty-project state and disk reserve before atomic installation. Eight Linux
filesystem/installation boundary tests cover injected arguments, symlinks,
preserved owner data and identity substitution. Console Stop saves config and
closes network state normally; Kill can lose unsaved state.

Defaults are 512 MiB RAM, 1 GiB disk and four slots. Configurable 2-32 slots
are not a tested player-capacity claim. Direct access needs appropriate UDP
routing; master-server listing is off by default. Custom addons/maps, actual
client joins, sustained load and every game mode need deployment validation.
Back up the entire stopped service volume. No schema migration, existing service
restart or live Docker panel update is required by this Egg.


## Space Station 14: verified native lifecycle; dependency review pending

Reviewed official stable build `dfefefcae0603b5a14d35656873fbbb560c1403c`
(2027-01-01), engine **297.0.9**, Linux x64 server ZIP **45,065,883 bytes**,
SHA-256 `5edb6f7b41a86adadfd133e0a5574e19bc662782e8fdc364854bf125409396bc`.
The official build manifest is
https://wizards.cdn.spacestation14.com/fork/wizards/manifest;
hosting documentation is
https://docs.spacestation14.com/en/general-development/setup/server-hosting-tutorial.html.
The engine source is pinned by the content submodule to
`d60ed823b9de5e14340d58476fb9d5e4ee1043f1`.

The CDN ignores HTTP ranges and rejects HEAD. The review therefore verified
each local ZIP entry name before reading that entry's payload, rejected audio
and nested client packs, and checked the complete server archive against the
official checksum. All **3,881 entries** passed CRC checks. The upstream server
packaging graph explicitly removes audio data, retaining duration metadata.
Text YAML definitions under EnginePrototypes/Audio are not music payloads.
No client archive or protected music was fetched or played.

Two isolated lifecycle cycles on the existing pinned **.NET 10.0.16** runtime
passed with non-root execution, no host ports, no external network, a 2 GiB
memory cap and a one-CPU cap. Both proved a new current-cycle ready message,
real UDP and TCP listeners on the same assigned test port, a responding `/info`
HTTP endpoint, persistent SQLite files, preserved owner files, console shutdown,
exit **0** and no OOM. Authentication stayed required; automatic public listing,
UPnP and localhost privilege elevation stayed disabled. No client login, round
gameplay, public routing, map import or player-capacity claim was tested.

Two test harness corrections are not game failures: `status.bind` uses `*:PORT`
rather than `0.0.0.0:PORT`, and readiness must use the vendor's exact
`Server Version ... -> Ready` line from the current start, not retained logs.
The first invalid binding aborted with exit 134, not OOM. The initial `status`
command was unknown and is not counted as a successful administrative command.
Only the final two complete cycles count as the functional acceptance result.

The archive declares **77 NuGet package/version pairs**. The OSV review found
six matches for ImageSharp **3.1.12**, plus YamlDotNet **18.1.0** under
https://github.com/advisories/GHSA-r5w3-c3gf-w53h (fixed in **18.1.2**).
These are dependency matches, not demonstrated remote vulnerabilities in SS14.
The exact pinned engine source already removes TIFF auto-detection and explains
the ImageSharp sandbox restrictions; those mitigations must not be discarded
when interpreting the six matches. The primary prototype parser uses its own
DataNodeParser, while ResourceManifestData still invokes YamlStream.Load on a
local resource manifest. Remote reachability of the remaining YAML issue has
not been established, and no exploit, crash payload or authentication bypass
was attempted. No vendor binary or dependency was silently substituted.

This candidate is **not published** while the remaining dependency review is
unresolved. Its banner belongs in `problematyczne` with this precise reason,
not a blanket claim that the game is broken. A future original Egg should use
one TCP/UDP allocation, an immutable official build, current .NET 10, fixed
configuration overrides, required authentication, disabled automatic listing,
bounded private console, stopped-volume backups and explicit fork compatibility.
Do not treat arbitrary codebase forks as interchangeable profiles. No panel,
agent, existing-service or production-database change was made for this review.


## StarMade: distribution and dependency review; native acceptance pending

The official build index at https://files.star-made.org/build/ identifies
`starmade-build_20261116_090746.zip` (649,279,121 bytes). The current news page
https://www.star-made.org/news/ reports stable 0.305.17. Some cached download
pages still report older versions; neither cached text nor an older third-party
Egg is an authoritative runtime recipe. Current upstream release notes require
Java 21 and revised JVM arguments, rather than the historical Java 7/16 recipes.

HTTP range requests returned 206 with exact Content-Range and size. Reading
350,131 bytes of ZIP metadata identified 3,503 entries without fetching the
complete archive. The bundle includes a separate `Main Theme.ogg`; that entry
was not requested. No game executable, game soundtrack or client archive was
downloaded or executed during this review. A future installer needs an explicit
server-file recipe, not an unrestricted extraction of this client distribution.

Six code-only library JARs were fetched using their exact compressed ranges,
checked against ZIP size and CRC, and assigned SHA-256 receipts. Maven properties
or embedded implementation/bundle manifests confirm Gson 2.1, HttpClient 4.3.3,
Commons IO 2.4, Commons Lang 3.1, Apache POI 3.16 and XMLBeans 2.6.0. All six have
public OSV advisory matches, ten distinct advisory IDs in total. These are
component/version matches, not demonstrated remote vulnerabilities in StarMade.
The review did not execute attack payloads or establish which affected APIs
the game actually uses. No library was silently replaced or removed.

Publication is deferred until the server-file recipe and remaining dependency
review are resolved, followed by two native start/save/stop cycles and actual
agent acceptance. There is no StarMade Egg, completed gameplay test or supported
player-capacity claim from this review. No panel database, running service,
agent process or Docker panel deployment was changed. The banner is retained
under `problematyczne` with this specific pending-review status.


## SpongeVanilla: accepted API-22 server, fixed plain console and managed TCP

Minimum Tyravex Panel: **1.0.0-rc.70**. Agent **0.5.0-rc.60** and capability
`service.minecraft.spongevanilla.v1` are required. The initial accepted artifact
is **Minecraft 26.4.1 / SpongeVanilla 22.0.0-RC3130**, API 22, Java 25.
It is an upstream release candidate, not an upstream recommended stable build.
Egg version 1.0.0 is separate from the game and Sponge build versions.

Enable this Egg, select its supported game version, accept the Minecraft EULA
explicitly and use the administrator-assigned TCP port (normally 25565).
At least 2048 MiB RAM is required; size production hosts for the actual workload.
Installation leaves the service stopped. Its verified universal server JAR
downloads its checksum-declared server libraries on first startup. Thin Maven
class/installer JARs are not interchangeable with this universal distribution.

The compiled panel/agent recipe pins the exact official HTTPS URL, SHA-256 and
8,617,018-byte size. Mutable aliases, other versions and added installer/loader
fields are rejected. The catalog cannot supply a shell installer or JVM flags.
The private console uses fixed `terminal.jline=false` and `terminal.ansi=false`
arguments. Upstream TerminalConsoleAppender 1.3.0 then uses BufferedReader,
not the JLine history reader. The matched JLine 3.25.1 history-pattern advisory
is recorded with this source-verified disabled path; no library is silently
replaced and no claim is made about arbitrary owner plugins enabling JLine.

**SpongeAPI is not Bukkit.** The generic Bukkit/Paper mod/plugin browser is
unavailable for this engine. Install only compatible API-22 Sponge plugins
manually. SpongeForge and SpongeNeo need separate accepted loader recipes;
this Egg does not pretend to provision them or migrate their mod ecosystems.
Worlds, Sponge configuration, owner files and libraries persist in the volume.
The assigned port is reapplied at every start. Stop saves worlds normally;
Kill can lose unsaved state. Engine changes still need a separate plan,
stopped-volume backup and explicit confirmation.

Two direct native cycles and two real agent-manager cycles verify TCP status,
retained owner files, port reapplication, valid saved world NBT, normal exit 0
and no OOM. No actual player login, public routing, capacity/load certification
or third-party-plugin certification is implied. Upstream 26.4.1 emits warnings
when its OSHI hardware-report provider is unavailable in this modular launch;
the bounded test reaches readiness and saves despite those warnings. They are
not hidden or reported as an unexplained native crash.

References: [official downloads](https://dl.spongepowered.org/),
[installation](https://docs.spongepowered.org/stable/en/server/getting-started/implementations/spongevanilla.html),
[pinned upstream source](https://github.com/SpongePowered/Sponge/commit/431c80bc37297c754b7508de902fa29b98c3c010).

The accepted universal artifact has SHA-256
`6816f88155bed1e70d703200a979653f2571c645a099d2ee709bef4838c5f486`.
The exact TerminalConsoleAppender source is pinned to commit
`21a800dfbe641da0d9fd0e83761085162e739263`. Its explicit Boolean.FALSE branch
does not construct a JLine terminal; SimpleTerminalConsole instead reads stdin
with BufferedReader. This is a qualified configuration boundary for
GHSA-5q95-hrpc-m3w3, not a blanket claim that the bundled library is patched.
No attack payload, authentication bypass or upstream dependency substitution
was used. The production integration owns these JVM flags and checks the
accepted game/build/digest independently in TypeScript and Go.


## SpongeForge: pinned Forge loader, owned core mod and qualified runtime guards

Original Tyravex Egg for the accepted Minecraft 26.4.1 / Forge 68.0.0 /
SpongeForge 22.0.0-RC3130 API-22 release candidate. This is not a recommended
stable upstream release and does not imply compatibility with arbitrary mods.

- Minimum Tyravex Panel: **1.0.0-rc.71**; minimum agent: **0.5.0-rc.61**.
- Native Linux Java 25; at least 4096 MiB RAM. Managed primary TCP port 25565.
- The owner must explicitly accept Minecraft's EULA before installation.
- The agent owns both artifact URLs, exact lengths and SHA-256 digests in its
  compiled recipe. The Forge installer runs in the bounded installation helper.
- Forge's generated libraries and launcher shim are kept together. The managed
  core mod is `mods/.tyravex-spongeforge.jar`; other owner mods are preserved.
- Changing away removes only this known-hash core mod after the existing
  full-volume backup and plan checks. A different file at that name blocks the
  change instead of being overwritten or deleted. Files are not changed by
  merely selecting this Egg in a form.
- SpongeAPI plugins are distinct from Bukkit. The automatic Bukkit/mod browser
  is unavailable for this hybrid; owner-installed mods require compatibility review.

### Runtime boundaries

The managed runtime uses the plain stdin console with `terminal.jline=false`
and `terminal.ansi=false`. The pinned TerminalConsoleAppender 1.2.0 source
confirms the BufferedReader fallback; JLine history is not created by this path.

The standard JVM filter `!com.google.common.collect.**;*` rejects native Java
deserialization of Guava collection types while leaving normal collection APIs
available. Mods requiring Guava native Java serialization are unsupported.
Harmless fixtures check an ordinary Java collection round trip, normal Guava API
use and rejection of Guava collection deserialization. No attack payload is used.
This is a runtime boundary, not a claim that vendor libraries were patched.

Declared dependency matches: [Guava](https://github.com/advisories/GHSA-xxph-c9ww-hj94)
and [JLine](https://github.com/advisories/GHSA-5q95-hrpc-m3w3). A library-version
match alone is not proof of an exposed Minecraft network vulnerability.

### Acceptance scope

Two direct native cycles reached readiness, accepted TCP, saved world NBT,
preserved an owner file, and exited normally with code 0 without OOM.
Two real agent-manager cycles with the owned runtime guards also passed: the managed core loaded in each fresh cycle, TCP readiness succeeded, the assigned port was reapplied after a test-only edit, owner data and saved world NBT persisted, and both normal stops exited with code 0 without OOM.
Upstream OSHI system-report, LAN-pinger and MixinExtras selection warnings are
retained in the evidence; they did not prevent these bounded native cycles.
Authenticated player joins, third-party mod/plugin compatibility, public routing
and production load have not been certified.

The supplied SpongeForge banner is copied byte for byte; the existing Minecraft
icon gallery remains available. No Pterodactyl implementation is incorporated.

Accepted SpongeForge universal JAR: **7,346,557 bytes**, SHA-256
`32abef5493e7799c7cd7fd8ee8b85a510706116ec4a3476a6dd462f33eeffc62`.
The separately verified Forge installer is **7,928,656 bytes**, SHA-256
`629b346a4636465dd9943797461d402d79a8409daf0719618bc63577813f9b0e`.
The recipe is compiled identically into Go and TypeScript. It rejects added
loader/installer fields, changed coordinates, artifact lengths and digests.

The nested Forge installer uses a private, volume-backed directory owned by
UID/GID 1000. Only installation/staging helpers receive SETUID, SETGID and
FOWNER alongside the existing CHOWN/DAC_OVERRIDE capabilities. Read helpers
and service runtimes do not inherit them. The common read-only root filesystem,
no-new-privileges, PID, CPU and memory boundaries remain in force.
New managed mods directories belong to the service runtime user; publication
preserves existing owner directories. Symlinks and changed known-core paths
are rejected before overwrite or deletion.

References: [official Sponge downloads](https://dl.spongepowered.org/),
[pinned Sponge source](https://github.com/SpongePowered/Sponge/commit/431c80bc37297c754b7508de902fa29b98c3c010),
[Forge installer](https://maven.minecraftforge.net/net/minecraftforge/forge/26.4.1-68.0.0/forge-26.4.1-68.0.0-installer.jar),
[TerminalConsoleAppender source](https://github.com/MinecraftForge/TerminalConsoleAppender/commit/2f565b7e6768843f5476b5efa5019d098a7e9311).


## January 2027: next Linux distribution gates

These are preliminary distribution reviews, not published Eggs or completed
installation tests. The native-Linux-only decision still excludes Wine/Proton.
Steamworks SDK depot 1006 is a redistributable, not proof that a game server has
a native Linux executable. Reviews use actual public SteamCMD app/depot metadata;
launcher names and platform labels are cross-checked before downloading games.

| Candidate | Reviewed distribution | Current result |
| --- | --- | --- |
| Stormworks | App 1247090, public build 14768962, depot 1247091 manifest 3949075681813259634 | Only Windows `server.exe` / `server64.exe` launch entries; the current small depot does not establish a native Linux server. |
| PixARK | App 824360, public build 27776636, depot 824361 manifest 4200469808651225431 | The actual server depot and executable are Win64; a separate Linux SDK depot does not change this. |
| No Love Lost | App 2833050, public build 14189855, depot 2833051 manifest 4284376105199471782 | Windows-only server launch and depot; no Wine variant is offered. |

No game payload or Windows process was downloaded or executed for those three
checks. Their supplied banners are retained under `problematyczne`; no synthetic
Linux installer is published. Metadata is time-dependent and must be refreshed
if a publisher later releases a genuine native server.

### Soulmask

App 3017300 is explicitly the Linux dedicated server. Public build 27775398 uses
depot 3017301, manifest 4873821116155241859, with 2,098,432,893 installed bytes.
Its launcher invokes `WS/Binaries/Linux/WSServer-Linux-Shipping` through
`WSServer.sh`; this is distinct from the Windows dedicated app 3017310.
Five manifest/SHA-1-verified code, launcher and legal-notice files were reviewed.
The server binary contains the identifier `OpenSSL 1.1.1c 28 May 2019`. That string
is evidence requiring dependency and usage review, not proof of network exposure
or a complete account of vendor backports. No library was silently substituted.
The main game PAK was not downloaded and the server was not executed. Native
startup, published ports, world/database save and fresh restart are still pending.
If accepted, PvE/PvP should be explicit profiles of one Egg, not duplicate Eggs.

### Nightingale

The reviewed app 3796810 has a genuine Linux depot 2834901, manifest
3673396545490404561, public build 22204011. Its approximately 11.13-GB installed
size is metadata, not a measured runtime footprint. Verified selection fetched
only its public example settings, launch script and 36 IoStore TOC files
(18,452,671 index bytes), never the game PAK/UCAS payloads. Some index names refer
to music-related assets; those names alone neither establish nor rule out audio
payloads in the content containers. Server-only content selection remains open.
The launcher and public sample passwords need an owned configuration boundary
before any production recipe is accepted. No native lifecycle has been tested.

### Sven Co-op

Accepted as Egg `tyravex.svencoop.server` 1.0.0, requiring panel **1.0.0-rc.72**
and agent **0.5.0-rc.62**. App 276060, public build 16648738, pins native Linux
server depot 276062 / manifest 2096207717681437861 and shared depot 225841 /
manifest 7100405834093858048. The runtime verifies 4206 selected files; it never
runs an unrestricted application update. Original publisher notices and the
DepotDownloader license/source are retained. The supplied banner is unchanged.

The first bounded fixture lacked the root Steam AppID and the client-code DLL
used by the unchanged CRC check. The final fixture restores the required official
metadata/code and the packaged SDL library alias, and uses an interactive terminal.
There is no authentication bypass, insecure launch flag or replacement Steam module.
The matched vendor Steam ABI is retained. Maintained Ubuntu 24.04 i386 cURL has
explicit loader precedence; both native and manager tests confirm its actual mapping.

The shared manifest includes 5313 audio files. An initial exclusion-list downloader
inadvertently selected two unusual audio formats; it was stopped and those files
were removed without inspection or playback. The final fixed positive inventory
and production builder exclude the entire sound/media directories and all audio
formats, including trackers and AIFF. The completed production image contains no
selected audio payload. No client audio/download pack is published.

Two direct native cycles and two real agent-manager cycles passed `stadium4`
startup, A2S on the assigned UDP port, Steam/VAC readiness, private console command
execution, retained owner files/configuration and normal `quit` exit 0 without OOM.
Seventeen isolated Linux regressions cover fresh-install refusal, receipts,
rollback, disk checks, owner symlinks/FIFOs, the fixed SDL alias and source paths.
The default maximum is eight players (allowed 2?32), 2048 MiB RAM and 8192 MiB disk.
TCP RCON and public administration listeners are not enabled.

Authenticated player joining, internet routing, gameplay/load, arbitrary maps,
external SQL and third-party scripts are not certified. Clients require the official
game. The server-only fixture deliberately lacks audio; custom map distribution
requires a separate administrator review. See the [publisher's installation guide](https://wiki.svencoop.com/Running_a_server/Installation).

### Modiverse

Modiverse app 1549820 has Linux depot 1549821 / manifest 6458922203314609205,
public build 6545346. Only the small launch script and NonUFS manifest were
fetched and checked. Its packed game data, native lifecycle and dependencies
remain unreviewed; its banner is not evidence of supported installation.


### SuperTuxKart 1.5

Minimum Tyravex panel **1.0.0-rc.74** and agent **0.5.0-rc.63** with
`service.native-archive.supertuxkart.v1`. One native Linux amd64 headless Egg
uses the original 1.5 code at `1fb491f507216c5d181ccd85f29ff08eca003827` and
data revision 18614. No Wine, remote installer script or owner-selected engine is
executed. Original code is built with `SERVER_ONLY=ON`; its corresponding source,
GPL notice and per-asset attribution remain in the root-owned runtime.

The engine image is cached separately from owner data. Its first build has a
compiled 45-minute budget, with separate coordination overhead; wire payloads
cannot extend it. Game starts retain their existing shorter deadline. Host
operators need storage for image/build layers in addition to the service quota.
Only a checksum-verified positive set of 4,101 original configuration, geometry,
script and PNG/JPEG files is packaged. The 587,967,681-byte ZIP expands to
635,403,449 bytes; it contains no audio or music files. Every member has its own
size/hash identity, and duplicate paths, links, unexpected members and traversal
are rejected. This separate data package is attached to the Egg release rather
than inflating each agent binary. Nonfatal stock notices for omitted music
descriptors can remain; no music is fetched to suppress them.

The administrator allocates two consecutive UDP ports: game P and discovery P+1,
2759/2760 by default. Both are published with identity mapping. A bounded private
copy of the stock engine network configuration carries the assigned pair. The
launcher restores panel-owned name, slots, joining password and port settings
after reading owner race preferences. Readiness is emitted only after the normal
upstream discovery reply reports the assigned gameplay port. A random-port
fallback is not considered a successful start.

Direct-IP mode is used; public master registration, ranked play and account
credentials are not enabled. The original validation setting remains enabled.
The configurable modes 3/4/6/7/8 are normal race, time trial, soccer,
free-for-all and capture the flag. Difficulty is 0-3. The starting allocation is
1024 MiB RAM and 2048 MiB disk with eight configurable slots (maximum 20); these
limits are not a capacity guarantee. An optional private joining password is
12-64 safe ASCII characters and stays outside command arguments and logs.

Owner race preferences live in `server_config.xml`; private upstream state is
kept in the same service volume. Back up the entire stopped volume. The
descriptor-anchored file helper rejects unsafe links/FIFOs and writes private
configuration atomically. Recognized reinstalls retain owner data; foreign
nonempty projects are rejected. The console sends application input only;
`help` lists commands and `quit` shuts down normally. Kill can lose state.

Publication gates include the stock headless source compilation, normal discovery
on the allocated pair, console acknowledgement, ordinary zero-exit shutdown,
restart, identified reinstall and Linux filesystem/package boundaries. These
checks do not certify a real authenticated client join, public routing,
multiplayer race, arbitrary modifications or sustained capacity. Validate those
on the target node with a matching client before a production offering.

See [the original Egg guide](https://github.com/Tyravex/tyravex-eggs/blob/main/eggs-v2/games/supertuxkart/README.md).


### Teeworlds

One native Linux amd64 dedicated Egg for upstream 0.7.5. Deathmatch, Team Deathmatch, Capture the Flag, Last Man Standing and Last Team Standing use the same engine, not duplicate Eggs.

#### Requirements and configuration

- Panel **1.0.0-rc.75** or newer and agent **0.5.0-rc.64**, advertising `service.native-archive.teeworlds.v1`.
- Native Linux amd64 Docker containers; Windows Docker Desktop may host Linux containers. No Wine.
- Initial allocation: 256 MiB RAM and 512 MiB persistent storage. The separately cached engine build/image also needs host space. This allocation is not a multiplayer capacity guarantee.
- One administrator-assigned UDP game port, suggested 8303. The private control socket is TCP on loopback inside the container only; never publish it as an external allocation.

`SERVER_NAME` is 1-64 safe ASCII characters. `MAX_PLAYERS` is 1-16 (default eight). `GAME_MODE` is `dm`, `tdm`, `ctf`, `lms` or `lts`. `MAP_NAME=auto` chooses `ctf1` for CTF and `dm1` otherwise; those are the only supplied maps. CTF rejects `dm1`. An optional private `JOIN_PASSWORD` is 12-31 characters using letters, digits or `._~+/-`. Secrets are not command arguments or log output.

The immutable runtime is compiled from source commit `4fc25a17fef3e6c2bf4d52b0421e0d69ecaa1e79`, with maps pinned to `1d3401a37a3334e311faf18a22aeff0e0ac9ee65`. A 919,346-byte, checksum-verified source-only ZIP contains 360 original UTF-8 build/code inputs and two original maps. The 362-file inventory expands to 3,220,739 bytes. Original code licenses, map attribution and source remain in the image. No full client archive or audio is fetched. A documented CMake packaging adjustment skips omitted client media; engine/authentication code is unchanged. Builds disable the client and dependency downloads and use two compiler jobs.

#### Ownership and console

The panel owns the game port, name, slots, mode, map and joining password. They are restored on every start. The owner can edit `server.cfg` while stopped; only `sv_motd`, `sv_scorelimit`, `sv_timelimit`, `sv_warmup`, `sv_teambalance_time`, `sv_spamprotection`, `sv_vote_kick` and `sv_vote_spectate` are copied as bounded scalar preferences. Unknown lines remain in the owner's file but are not executed. Arbitrary `exec` and owner `autoexec.cfg` scripts are not startup inputs.

The application does not natively consume stdin. A fixed adapter sends panel console input through authenticated loopback ECON. The private credential remains in mode-0600 service state, separate from the player's joining password. Internal authentication/network settings, map changes and script execution cannot be modified through the console. `echo hello`, `status` and gameplay moderation commands are application input, never a host shell. `shutdown` and normal Stop perform stock graceful shutdown; Kill is a last resort.

Back up the entire stopped service volume, including private state outside `project`. Recognized reinstalls refresh only launcher metadata and preserve owner files; foreign nonempty projects and unsafe linked files are rejected.

#### Security and acceptance boundaries

Upstream 0.7.5 fixes the pre-0.7.5 remote server crash [CVE-2020-12066](https://teeworlds.com/forum/viewtopic.php?id=14785). It still has known crafted-map and bundled-client advisories, including [CVE-2023-31518](https://ubuntu.com/security/CVE-2023-31518) and [CVE-2021-43518](https://ubuntu.com/security/CVE-2021-43518). This Egg does **not** claim to patch those upstream issues. It supplies no client, permits only two verified root-owned maps, excludes owner uploads from engine storage lookup, blocks console map/script overrides and keeps public master registration off. Do not treat it as an unrestricted custom-map/mod server. Console-chain memory-leak advisory CVE-2023-31517 also remains an upstream limitation; no generic vulnerability-free claim is made.

Native source-build, two ordinary engine cycles, private application console, allocated UDP, zero-exit shutdown, restart, identified reinstall and real Linux filesystem/package boundaries must pass before publication. These tests do not certify external client joining, internet reachability or sustained multiplayer load. Use a maintained matching client and validate the target node separately.

The supplied Tyravex banner is copied unchanged. No Pterodactyl code or Egg definition is included.


### RAGECOOP

Minimum Tyravex Panel: **1.0.0-rc.76**

One native Linux amd64 Egg for stock GTA V RAGECOOP FreeRoam. Requires agent
**0.5.0-rc.65** with `service.native-archive.ragecoop.v1`. Linux containers also
work on Windows Docker Desktop. Wine and a GTA V client are not included.

#### Runtime and source identity

Original MIT-licensed server source is pinned to upstream release tag
`1.5.4.7`, commit `564d1467f63183aecb90c935233eda071916b846`. That source's
assembly metadata reports `1.5.4.5`; its compatible client protocol is `1.5.4`.
This is explicitly a source build, not a byte-identical copy of the old vendor
self-contained .NET 6 executable. Original implementation/authentication code
is retained unchanged. Fixed project metadata uses maintained .NET 10 and
locked dependencies. A small agent-owned lifecycle entry point owns start,
normal stop and console input. Original sources and notices remain in the image.

The positive source-only ZIP has 58 entries, 521,585 compressed bytes and
1,417,532 unpacked bytes. Its checksum and every member are verified before
extraction. It includes no client, media, GTA assets or remote installer script.
Original ScriptHookVDotNet and Lidgren notices are retained. The NuGet audit
covers restored packages; it does not certify every historical vendored DLL
or declare the old upstream game implementation vulnerability-free.

#### Allocation and owner preferences

Start with 512 MiB RAM and 1,024 MiB persistent service storage plus separate
host image/build storage. These are acceptance allocations, not multiplayer
capacity guarantees. One administrator-assigned UDP game port is required;
4499 is the upstream default. The allocated port is restored on every start.

`SERVER_NAME` is 1-64 safe ASCII characters. `MAX_PLAYERS` is 1-64, default 16.
`DESCRIPTION` and `WELCOME_MESSAGE` are bounded scalar text. `SERVER_LANGUAGE`
selects English, Polish or German; it deliberately avoids the container's
operating-system `LANGUAGE` variable.

While stopped, edit ordinary preferences in `Settings.xml`: `MaxLatency`,
`NpcStreamingDistance`, `PlayerStreamingDistance`, `WeatherTimeSync`,
`KickGodMode`, `KickSpamming` and `SpamLimit`. Managed name, slots, greeting
and UDP allocation override owner values. Malformed, linked, oversized and
entity-containing XML is rejected. Unsupported settings are not engine inputs.

This initial profile is unlisted, direct-IP stock FreeRoam. It does not load
owner server DLLs or client resource packs. Master registration, automatic
upstream updates, voice, P2P and ZeroTier remain off. It does not invent a
joining password unsupported by the base protocol. Use a matching legally
owned GTA V/RAGECOOP client and protect network exposure appropriately.

#### Console, data and acceptance

Panel console text goes to the game's chat/command API, never a host shell.
`shutdown` performs one normal stop; Stop and SIGTERM use the same lifecycle.
Kill remains a last resort. Readiness is emitted after the stock server has
started; acceptance independently checks the actual allocated UDP socket.

Back up the entire stopped service volume, including private configuration
outside `project`. Recognized reinstalls refresh only fixed launcher metadata
and retain owner files. Foreign nonempty projects are preserved and rejected.

Publication requires real source compilation, Linux filesystem/XML/package
boundaries, application console, normal zero-exit stops, restart and actual
agent-manager install/reinstall acceptance. External GTA V client joining,
internet routing and sustained player load are not certified by these tests.
The supplied Tyravex banner is copied unchanged. No Pterodactyl code or Egg
definition is included.
