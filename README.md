# Tyravex documentation

English documentation for the Tyravex panel, agent, Eggs and plugins. The guides
live directly in this repository's topic folders; the same Markdown files are
used on GitHub and by the documentation website.

## Read the documentation

- [Documentation overview](index.md)
- [Getting started](getting-started/overview.md) and first [Minecraft](getting-started/minecraft.md), [Discord](getting-started/discord.md) or [Telegram](getting-started/telegram.md) service
- [Installation](installation/index.md) and [first-run setup](installation/setup.md)
- [Administration](administration/security.md) and [service permissions](administration/permissions.md)
- [Service management](user/services.md)
- [Agent deployment](agent/index.md)
- [Development](developers/index.md)
- [Troubleshooting](troubleshooting/index.md)
- [Technical references](reference/index.md)
- [Versions and compatibility](versions.md)
- [Stable release acceptance](installation/release-acceptance.md), [panel updates](administration/updates.md) and [account credentials](user/account-credentials.md)

These guides describe a development snapshot, not an announced stable 1.0.0
release. Check the source revisions and your deployment's capabilities before
following a procedure.

## Repository structure

```text
getting-started/   Product overview and first service checklist
installation/     Host installation, setup and recovery
administration/   Security, networking, Eggs, plugins and personalization
user/             Service operations and account preferences
agent/            Node agent deployment and diagnostics
developers/       Architecture and extension authoring
reference/        Detailed implementation references
troubleshooting/  Diagnostic messages and recovery checks
public/           Shared documentation images
.vitepress/       Website configuration, navigation, source versions and theme
scripts/          Content/build validation and migration provenance
tests/            Documentation checks
```

Code-local architecture rules and validation reports stay with the panel or
agent code. Plugin implementation and manifests belong to `tyravex-plugins`;
Egg packages belong to `tyravex-eggs`.

## Local workflow

Use Node.js 22+ and pnpm 10.32.1. From this repository:

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm docs:build
```

To start the local documentation server explicitly:

```sh
pnpm docs:dev
```

Open <http://127.0.0.1:4174/>. Use `pnpm docs:preview` to serve an existing build.
Tests and builds do not start a server. Generated files are in `.vitepress/dist`
and are ignored by Git. Set `DOCS_BASE` at build time for subpath hosting, for
example `/docs/`. Hosting and publication are separate from building.

## Maintain the guides

Update the relevant English guide when behavior changes. Add navigation entries
in `.vitepress/config/navigation.json`. Review component source revisions before
updating `.vitepress/config/versions.json`.

Technical snapshots retain their original source context; their presence does
not certify another deployment. See the [migration record](scripts/migration/README.md)
for source and destination checksums. Keep real credentials, populated environment
files, installation codes, backups and runtime logs out of the documentation.
The repository's original license is retained.
