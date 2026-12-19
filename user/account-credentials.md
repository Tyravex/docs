---
title: "Account credentials and confirmed email changes"
lang: en
version: development
reviewed: 2026-12-16
---

# Account credentials and confirmed email changes

Use the Account section at the bottom of the sidebar for profile, sessions,
preferences, notifications, appearance, activity, API keys and SSH keys. It
opens automatically on account pages. The optional desktop icon rail preserves
these links; mobile navigation retains full labels.

## Email and MFA

A confirmed email change requires configured SMTP, a valid public panel URL,
the current password and the applicable fresh MFA proof. The new address receives
a one-time expiring confirmation. An unconfigured mail service is reported as
unavailable; a successful form submission must not imply that mail was delivered.

Review the active address after confirmation. Changed account security state can
invalidate a pending request. Reset cancels pending email confirmations and
requires fresh session authentication. Keep MFA recovery codes outside the panel.

## API keys

Give each integration a named key, an expiration and only the services/actions
it needs. Supported scopes are services:read, resources:read, power:start,
power:stop and power:restart. A key does not grant administrator access, arbitrary
service access or an unrestricted shell. The account and current service access
are checked for requests; a copied key is not a permanent permission snapshot.

Copy the newly created secret once into the intended client. Saved keys are
listed by metadata; later views do not reveal the original secret. Revoke a key
when its client is removed, an account changes responsibility or exposure is
suspected. Avoid keys in URLs, public repositories, screenshots and browser logs.

## SSH keys for SFTP

Register only an Ed25519 or RSA public key. Keep the corresponding private key
on the client. The key authenticates an authorized service file session, not a
shell or Docker access. The panel and matching agent must both support account
keys; use the SFTP connection details shown for the chosen service.

Permissions, protected files, quotas and expiring/revalidated access still apply.
Revocation must stop file access; clients must verify the server host key rather
than disabling host-key verification. See [collaborators and SFTP](members-databases.md).

## Passkeys and linked providers

Enroll passkeys and explicitly link Discord/Google from My account after the
administrator enables them. Password confirmation and enrolled MFA still apply.
A matching provider email does not connect accounts automatically. See
[login methods and recovery](../administration/login-methods.md).
