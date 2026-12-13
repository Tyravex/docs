---
title: "Service overview and process controls"
lang: en
version: development
reviewed: 2026-12-13
---

# Service overview and process controls

Cards show the current workload, description, available icon/banner and only the data your grants permit. Missing metrics mean no current observation, not zero use. A last confirmed status should remain identifiable while refreshing.

Open the service card to reach its overview. The console is the primary workspace. Start, Stop, Restart and force termination are independent operations; available controls depend on permissions, installation and the actual agent state.

Edit the description in service settings. Appearance, software, environment and network are separate settings areas. A read-only or locked module should explain the missing permission rather than load private data behind a disabled button.

Do not retry an uncertain operation merely because its HTTP response was lost. Read its job/history and use the explicit reconciliation or recovery action when offered. Force termination may interrupt data writes; ordinary Stop is the normal first choice.
