---
title: "Console and files"
lang: en
version: development
reviewed: 2026-12-13
---

# Console and files

Console viewing and sending commands require separate grants. Minecraft commands use private game controls; bot input works only when the application supports stdin. This is application input, not a host shell.

Keep automatic scrolling enabled if desired, pause output for inspection and search visible logs. Long command responses can be inspected without treating every RCON transport message as an application failure. A normal npm SIGTERM during an explicit stop does not prove a crash; check exit status and diagnostics.

The file explorer supports selection, drag/drop moves, Ctrl/Command-copy, folder uploads, previews and transfer history. Existing destinations are not silently overwritten. A transfer remains pending until the agent confirms persistence; sending 100% of an HTTP body is not itself a confirmed save.

Current panel limits include 8 MiB per uploaded file, 200 MiB/1,000 items per batch and bounded ZIP operations. Files above browser handling limits may use a native download or configured SFTP. Check the [file contract](../reference/panel/service-files.md) for precise limits.

Extract Windows compressed folders locally before dragging their contents. Virtual empty download placeholders are not equivalent to real files. Editing sensitive files requires the appropriate secret access and remains subject to privacy mode.
