---
title: "Install the panel"
lang: en
version: development
reviewed: 2026-12-13
---

# Install the panel

The host configurator prepares a new deployment outside the source checkout. It refuses to overwrite an existing deployment or initialize a database containing application data. Updates and recovery use separate procedures.

Read [requirements and compatibility](requirements.md) before choosing the target.
Use the [configuration reference](configuration.md) when reviewing generated settings.

## Choose the environment

- Use Linux for the deployment target; validate storage, HTTPS, DNS, firewall and backups on that host.
- Windows with Docker Desktop is supported for local validation. A successful local test is not a production acceptance test.
- Docker deployments can create managed PostgreSQL/Redis or use dedicated external instances.
- Native deployments require existing PostgreSQL/Redis and pnpm 10.32.1/Corepack. Automatic HTTPS also needs Caddy.
- The host configurator requires Node.js 22 or newer. Install Docker/Compose separately when using Docker.

## Open the host form

From the panel checkout, run install-panel.cmd on Windows or:

```sh
sh ./install-panel.sh
```

The launcher opens http://127.0.0.1:18081/host-setup and prints its private host installer code. Enter deployment directory, public URL and infrastructure details. Advanced mode exposes ports, reverse proxy and external connections.

Check connections and review the plan before applying it. Apply may create files, run migrations and start processes; planning alone does not. Keep credentials and encryption keys outside Git and public web directories.

If the browser reports connection refused, the separate host configurator is not listening. Launch it on the machine where the browser's loopback address resolves; it is not the panel setup backend.

Continue with [First-run setup](setup.md). The detailed [installation reference](../reference/panel/installation/first-run.md) includes operator commands, native deployment behavior and recovery limits.
