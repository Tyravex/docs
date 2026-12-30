---
title: "Versions and compatibility"
lang: en
version: development
reviewed: 2026-12-30
---

# Versions and compatibility

These guides describe the development snapshot, not a published 1.0.0 release. Panel, agent, helpers, plugins and database schema require separate compatibility checks. The revisions below identify documentation review sources, not the binaries running on a server.

| Component | Repository | Source revision |
| --- | --- | --- |
| panel | panel | 5acff41 |
| plugins | tyravex-plugins | 90479fb |
| agent | agent | 806ca05 |
| eggs | tyravex-eggs | e252a87 |

A stable release needs its own review of instructions, migrations, permissions and compatibility. Do not label an unaccepted development build v1.0.0. Versioned guides can be added to a release directory after an actual release is published.

These revisions were reviewed during acceptance preparation; consult their exact
commit CI before deployment. The
[stable-release checklist](installation/release-acceptance.md) still requires
target-host and observation evidence. Documentation changes do not publish a release.


Accepted native-game runtime changes are tagged as panel `v1.0.0-rc.14` and
agent `v0.5.0-rc.3`. These remain prereleases. Blocked Egg drafts are absent
from their compiled capabilities; artifact publication and target-host deployment
remain separate operations.
