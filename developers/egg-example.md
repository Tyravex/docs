---
title: "Egg and application profile workflow"
lang: en
version: development
reviewed: 2026-12-13
---

# Egg and application profile workflow

An Egg describes a supported runtime/installer contract. A profile supplies
compatible application defaults; it does not add a new executable installer.
Ordinary service users select available definitions rather than creating Eggs.

## A Node.js definition

This example follows the existing v1 Node.js shape. It illustrates an application
that provides an `npm start` script; the Egg does not supply the application's code.

```json
{
  "schemaVersion": 1,
  "id": "example.application.nodejs",
  "name": "Example Node.js application",
  "description": "Node.js environment for a user-provided application.",
  "version": "1.0.0",
  "category": "applications",
  "runtime": {
    "type": "docker",
    "image": "node:22-bookworm-slim",
    "workingDirectory": "/app",
    "defaultVersion": "22",
    "versions": [{ "version": "22", "image": "node:22-bookworm-slim" }]
  },
  "install": { "mode": "nodejs", "packageManager": "npm" },
  "startup": { "mode": "npm-start" },
  "variables": []
}
```

Before distribution, validate the full definition against the owning schema and
panel capability rules. Follow the actual image trust policy; an image name in
JSON is not proof of provenance or safe execution.

## Choose the contract

- Start from [Universal Node.js](https://github.com/Tyravex/tyravex-eggs/blob/main/eggs/applications/universal-nodejs/egg.json)
  for supported Node.js applications.
- Use a compatible profile for startup filename, runtime version, package manager
  and required variables. A project reading `TOKEN` is not automatically satisfied
  by a different variable name.
- For a v2 game workload, inspect the
  [Vanilla definition](https://github.com/Tyravex/tyravex-eggs/blob/main/eggs-v2/games/minecraft-java-vanilla/egg.json)
  and its runtime, storage, lifecycle and network contract. Do not reinterpret a
  declarative v2 template as permission to run arbitrary commands.

## Package and validate

In the Eggs repository, use the actual package scripts:

```sh
npm run validate
npm test
```

Update the correct registry and declared version for the definition. Include
repository-relative artwork paths and the hashes of the packaged bytes. Preserve
immutable published packages; a changed file needs a correctly versioned update.

Profiles that need PostgreSQL, another external database or public endpoints must
declare those requirements honestly. Do not include real tokens or database URLs
in a profile. Separate preview/catalog presence from supported execution.

## Import and service verification

Import the validated definition as an administrator, inspect its compatibility
and enable it. Assign it to an isolated test service with the required resources
and network. Test installation, startup, normal shutdown and the declared file
layout before claiming the workload works.

An automatic compatible Egg definition update remains separate from changing the
game/application version, Java runtime or service data. Runtime changes require
their supported plan, backup and confirmation workflow.

See [Egg administration](../administration/eggs.md) and
[first service procedures](../getting-started/overview.md).
