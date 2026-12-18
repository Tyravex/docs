---
title: "Profile, preferences and notifications"
lang: en
version: development
reviewed: 2026-12-18
---

# Profile, preferences and notifications

Profile contains account data, avatar and security settings. User settings contain personal appearance, service layout, language, notification visibility and session preferences. Changing a personal theme does not rename the panel or change its global brand.

Use the avatar preview before saving. Check sensitive account changes and session controls from the signed-in account; never share passwords or MFA recovery codes with staff.

The navbar bell keeps its normal icon with a red unread count. Event severity has a separate icon, color and text label. The inbox follows the current panel: personal events in the user panel and authorized administrative events in administration. Use notification history for server-side pagination and filters; the compact inbox contains only the latest available records.

## Delivery preferences

Account preferences control categories, severities, browser toasts, optional sound and content visibility. Per-service overrides can inherit account choices or override supported settings. Administrative delivery rules are a separate policy; personal preferences never grant administrative access. Saving a preference does not delete history or acknowledge events.

Sound is opt-in. The nine local presets are Soft, Chime, Pulse, Ping, Bell, Sparkle, Digital, Droplet and Marimba. Preview requires a browser interaction, honors volume and sends no event. Browsers may require another interaction before live audio can play. Quiet hours use the selected IANA time zone and suppress browser interruptions, leaving inbox/history available. External email and Discord delivery use server-side configuration rather than the browser audio/toast controls.

The timeline groups records by calendar day and shows the latest occurrence time. Expanding details does not mark a record as read. Error and critical reminders reuse an unread event; once it has been read, a later eligible observation can create a fresh reminder according to the configured interval. Retries of the same source occurrence do not create another event.

Content visibility and Privacy mode can hide supported resource names, addresses and secrets in presentation. They are not access-control mechanisms and cannot sanitize arbitrary application logs. See [administrative alerts](../administration/notifications.md) for rule ownership and delivery diagnostics.

Privacy mode is a screen-sharing aid for addresses, email and secrets where supported. It does not remove permissions or sanitize arbitrary text emitted by an application. Review logs and screenshots before sharing them.

Use the pinned Account sidebar for the independent pages. Confirmed email changes,
scoped API keys and SSH/SFTP keys are described in [Account credentials](account-credentials.md).
Discord webhook delivery is an optional reviewed plugin; it does not require
running a Discord bot for every account.
