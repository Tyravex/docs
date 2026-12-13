---
title: "Run your first Telegram bot"
lang: en
version: development
reviewed: 2026-12-13
---

# Run your first Telegram bot

Use a Telegram Egg matching the project's runtime. The official Node.js Egg
includes Telegraf, grammY and generic startup profiles; these are compatible
presets, not automatically installed finished bots.

## Prepare files and configuration

1. Have an administrator create the service with an owner, connected capable
   node, enabled Telegram Egg and resource limits.
2. Choose your own files or an optional public Git source. An empty supported
   environment can be installed before project files are uploaded.
3. Match the startup profile to the project. Telegraf and grammY profiles use
   `npm-start`; the generic Telegram profile uses `bot.js`. A project's chosen
   framework and startup file must agree with this configuration.
4. Supply `package.json` and the application's source at the selected project
   root. For a Python application use its Python Egg and dependency workflow.
5. Set the token variable the application reads. The official Node.js definition
   declares `TELEGRAM_BOT_TOKEN`; a third-party project may use another name.

Use [environment settings](../user/environment.md) to distinguish saved panel
values from `.env` file values. Saving configuration does not restart the bot or
silently rewrite the file.

## Network and verification

A polling bot may only need outbound access. A webhook-based application needs
its own reachable endpoint, TLS and application configuration. Do not allocate a
public port or assume a reverse proxy exists just because the service is a bot.
Ask the administrator to prepare the network resources required by that project.

Install the supported environment, then start the application. Check the console
for startup errors and verify a real response in Telegram. A green process state
only confirms runtime state, not that the token or webhook configuration is valid.

Stop and restart through the normal service controls. Use the recorded operation
result when a response is delayed; do not repeatedly submit mutations. Console
input requires application stdin support and does not send Telegram messages.

- [Permissions](../administration/permissions.md)
- [Troubleshooting](../troubleshooting/index.md)
