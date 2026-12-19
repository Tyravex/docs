---
title: "Account login methods validation"
lang: en
version: development
reviewed: 2026-12-19
search: false
---

# Account login methods validation

This records local source validation, not a production deployment or a completed
external-provider acceptance test. No public release, plugin publication or
panel Docker deployment update was performed.

| Check | Result |
| --- | --- |
| Backend unit/HTTP regression | 420 suites, 3653 tests passed |
| Frontend regression | 306 files, 1465 tests passed |
| Full isolated PostgreSQL/Redis regression | 65 suites, 327 tests passed |
| Final targeted login-method database/browser regression | 3 suites, 15 tests passed |
| Shared contract tests | 27 passed |
| Native composition tests | 17 passed |
| Plugin repository tools/themes | 114 passed |
| Host configurator regression | 34 passed |
| Production dependency audit | No reported advisories across 456 dependencies |
| German translation parity | 33 files; local draft 1.2.26 |

The host migration chain contains 90 migrations in the disposable test database.
Only owned test containers, browser profiles and test data were created/removed.
After explicit operator approval, migration 20261219010000_account_login_methods
was applied to the local development database. The four host tables and both
provider schemas were verified. Both provider plugins are installed as DISABLED;
provider login and passkeys remain disabled. Existing account, service, node,
role, permission and configuration data were compared by hash and preserved.
The running local API returned 200 with no-store and no available alternative
methods; anonymous requests to both private method endpoints returned 401.
No Docker panel deployment, agent or service restart was performed.

## Security boundaries exercised

- Real JWT signature, session revocation and stored role permissions in HTTP tests.
- Separate security:read and security:manage, exact request fields, trusted
  browser Origin and password confirmation before administrative changes.
- Single-winner challenge consumption under concurrent PostgreSQL requests,
  browser/account/session/purpose binding and expiry checks.
- A real headless browser using a virtual WebAuthn authenticator for enrollment,
  assertion and replay rejection. This is not a physical-device certification.
- Real OAuth/OIDC library processing against fixture HTTP responses, including
  ID-token signature, audience, nonce and authorization-response issuer checks.
- Explicit provider/subject account bindings; matching email never auto-links
  an account. Disabled users and disabled/reconfigured providers cannot admit
  sessions from outstanding proofs.
- Provider disable/re-enable preserves bindings but leaves provider login disabled.
  Credentials and configuration are rechecked during final session admission.
- Incorrect MFA input does not consume the browser proof; the established MFA
  verifier retains attempt limits and single-use completion semantics.

## Remaining acceptance

Other deployments must approve and apply the host migration before enabling
passkeys. In the verified local deployment, enable the installed provider plugin
and explicitly configure/enable its login method when ready.
Real Discord/Google application credentials were not supplied, so production
callbacks, public reverse-proxy behavior and real provider logins still require
operator acceptance. Test physical/synchronized passkeys and recovery on the
intended public hostname before production use.

See [deployment and account workflow](../../administration/login-methods.md).
