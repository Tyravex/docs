---
title: "Run your first Discord bot"
lang: en
version: development
reviewed: 2026-12-13
---

# Run your first Discord bot

The Discord Egg prepares a runtime; it does not supply or configure a complete
bot application. This example follows the official Node.js Egg. Python bots need
their corresponding Egg and project dependencies.

## Prepare the service

Ask the administrator to create a Discord bot service with an enabled compatible
Egg, node and resource limits. An outbound-only bot does not need a public game
port. Add inbound allocations only when the application actually serves traffic.

In service configuration, choose one of these sources:

- **Your files:** install the supported empty environment, then upload the actual
  project files through Files. You do not have to upload them before installation.
- **Public Git repository:** enter a repository and reference or apply a supported
  application profile. Saving configuration resolves the supported pinned source.

Application profiles have their own requirements. For example, a profile that
uses PostgreSQL still needs a configured application database; selecting the
profile does not provision one automatically.

## Match the project and startup profile

With `npm-start`, the project's `package.json` needs its intended `start` script.
With `node-file`, select the profile whose entry file matches the uploaded project.
The official generic Node.js profile uses `index.js`; another profile may expect
`bot.js` or compiled `dist/main.js`. Uploading TypeScript source alone does not
make a compiled entry file exist.

Keep `package.json` at the selected project root and include the dependencies your
bot imports. Extract Windows compressed folders before uploading; empty virtual
download placeholders are not valid project files.

## Configure credentials and start

1. Obtain the bot credentials from the platform's application management tools.
   Configure the bot's intended permissions and account access there.
2. Set the exact variable names used by your application. The generic Discord
   Egg declares `DISCORD_TOKEN`; some projects read `TOKEN` instead. Matching one
   name does not automatically alias the other.
3. Choose panel variables or the project's `.env` deliberately. File values and
   saved panel values are independent. See [environment variables](../user/environment.md).
4. Install the environment, add files if needed, then Start. The startup path
   prepares supported dependencies. Inspect the console for application login
   success and test one of the bot's own commands.

Do not post tokens or database connection passwords in tickets or screenshots.
An available bot avatar can update panel presentation, but its absence does not
prove the process failed to start. Ordinary console input works only when the
application reads stdin; it is not the Discord chat interface or a host shell.

See [diagnostics](../troubleshooting/index.md) and
[files and console](../user/files-console.md).
