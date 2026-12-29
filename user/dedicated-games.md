---
title: "Hytale and 7 Days to Die"
lang: en
version: development
reviewed: 2026-12-29
---

# Hytale and 7 Days to Die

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
