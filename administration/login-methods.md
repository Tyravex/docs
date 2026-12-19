---
title: "Passkeys and optional login providers"
lang: en
version: development
reviewed: 2026-12-19
---

# Passkeys and optional login providers

Passkeys are a host account-security capability. Discord OAuth and Google OIDC
are optional reviewed native plugins, each with its own configuration schema,
manifest and PL/EN/DE presentation. They do not start a Discord bot.
All methods use the existing session admission, account status, session limits
and MFA flow. A successful provider response never bypasses enrolled MFA.

## Deployment prerequisites

Use Node.js 22.12 or newer and the lockfile for this revision. Apply the reviewed
account-login-methods migration through the normal approved deployment process.
It adds four host tables without replacing passwords or existing sessions.
Passkeys and provider login are disabled by default; installation alone does
not enable them. The public login form tolerates a not-yet-applied host migration.

Set PANEL_PUBLIC_URL to the exact trusted browser origin. HTTPS is required
except for loopback development. WebAuthn binds credentials to this origin and
RP ID; changing the hostname requires users to enroll suitable credentials again.
Neither Host headers nor client-supplied callback URLs choose this origin.

The default provider callback is the public origin plus
/api/auth/methods/providers/PLUGIN_ID/callback. In local development the API
port defaults to 3000 with no /api prefix. PANEL_AUTH_CALLBACK_URL can explicitly
set the public API origin and prefix, for example https://panel.example/api.
Copy the exact callback shown by the administration form into the provider's
application settings. API and frontend must use a supported same-site cookie
deployment; do not strip the browser-binding or session cookies at the proxy.

OAuth client secrets require the existing valid PANEL_SECURITY_KEY. Preserve
and back up that key; do not replace it to dismiss a readiness warning, because
other encrypted settings may depend on it. Secrets remain encrypted in storage;
blank secret fields preserve the saved value. Changing the client ID requires
a new secret. Provider access tokens are not persisted.

## Administrator workflow

Open Settings -> Accounts and access -> Login methods. Reading requires
security:read; changing settings requires security:manage, the current password
and the account's applicable MFA confirmation. Updates use a configuration
revision, preventing one administrator from silently overwriting another.

Enable passkeys only after confirming the displayed origin/RP ID. For Discord
or Google, install the matching compiled plugin, configure its client ID and
secret, register the displayed callback, then enable that provider explicitly.
A plugin supplied as source must be reviewed and included in a matching panel
build; arbitrary remote backend code is never downloaded and executed.

## User workflow and account recovery

Sign in normally, then open Account -> My account -> Login methods. Confirm the
current password and applicable MFA before enrolling a named passkey, linking a
provider, removing a key or unlinking an identity. Up to ten passkeys can be
stored per account. Enrollment requires a discoverable credential and user
verification. Each ceremony expires and is bound to the browser and, for
enrollment/linking, the current account and active session.

This first version supports existing accounts only. External email is never an
account lookup or automatic-linking key. A matching verified email does not
grant access to an existing account. Link the provider explicitly while signed
in; no provider registration or automatic account creation is implemented.

The local password remains available. Keep password recovery and MFA recovery
codes usable before relying on an external provider. Passkey user verification
does not disable an already enrolled second factor.

## Disable, uninstall and reset

Disabling a provider blocks new logins, including outstanding browser proofs,
but preserves identity bindings and existing sessions. Re-enabling its plugin
does not automatically enable provider login: review and enable configuration
again. Removing plugin configuration does not silently delete host identity
bindings. Reset classifies credentials as account data and cancels outstanding
ceremonies; policy settings return to their disabled defaults when selected.

Security changes are audited without passkey material, provider subjects,
passwords, verification codes or client secrets. The browser only receives safe
credential metadata and one-time completion proofs, never provider access tokens.

## Acceptance before production

Automated tests cover library-based WebAuthn enrollment/assertion in a real
headless browser with a virtual authenticator, replay prevention, SQL uniqueness,
concurrent challenge consumption, JWT/RBAC boundaries, explicit account linking,
provider lifecycle changes and OIDC nonce/audience/signature validation.

The virtual authenticator is not a physical-device certification. Before enabling
production login, test real platform/security-key credentials, both external
providers with your own applications, the public reverse proxy and recovery from
a disabled provider. External client credentials are not supplied by this feature.

See the [local validation record](../reference/panel/account-login-methods-validation.md) for test scope and remaining acceptance.
