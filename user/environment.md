---
title: "Bot sources and environment variables"
lang: en
version: development
reviewed: 2026-12-13
---

# Bot sources and environment variables

Choose a supported application profile/public Git source or your own files. Git is optional. For manual files, you can install an empty supported environment first and add project files later; installation does not imply starting the application.

Panel variables and a project's .env file are distinct sources. Saved panel secrets are encrypted and are not returned as plaintext to the form. Values read from .env are identified as file values; importing them into panel configuration is an explicit action. Do not assume both sources contain the same token or precedence.

Only changed fields are submitted. An unchanged empty secret field preserves a saved secret; removal uses its dedicated action. Saving panel variables does not automatically rewrite the .env file or restart the application. Changes are applied at the next supported start/restart.

Never paste bot tokens, database URLs with passwords or private keys into support tickets, screenshots or documentation. Privacy mode can mask addresses, email and secrets on screen, but does not replace permissions, encryption or redaction of arbitrary application logs.

Follow the first-service guides for [Discord](../getting-started/discord.md) or
[Telegram](../getting-started/telegram.md) to match variable names and startup files.
