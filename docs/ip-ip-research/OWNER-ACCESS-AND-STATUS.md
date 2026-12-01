# IP–IP standalone console — owner access and connection status

Target: existing standalone IP–IP console (not SETAEI admin). Server was offline during this request; this is a pending implementation specification, not a deployed change.

## Connection indicator
- Gold dot + `Disconnected` whenever no authorized, verified live bank connection exists. Keep an accessible tooltip explaining that internal testing does not connect to real banks.
- Green dot + `Connected` only when actual authorized production connectivity is independently verified and current. An entered API key, catalogue entry, internal test result, or sandbox handshake is insufficient. While the existing hard live lock is active, always show Disconnected. Do not remove the test-only notices from ledger, reports or payment workflows.

## Owner and invited users
- Agent 227 is the single owner. Identify the existing owner key via authenticated account metadata before migration; never infer identity from key order or label alone. Do not expose keys or secrets. Preserve owner access and test rollback before changing existing roles.
- Only the owner may issue or revoke invited keys and manage settings, access roles, security, and connector configuration. New keys are server-enforced read-only viewer keys; no role selection or self-escalation. Record the issuing owner ID in the existing created_by metadata; show owner and invited keys as separate groups.
- Viewers can view a sanitized dashboard and institution directory, and non-sensitive aggregate test results. No credentials, account identifiers, payment details, raw audit exports, key inventory, settings, approvals, payment submission, or mutation endpoints. Enforce this in API authorization as well as navigation and direct-route handling. Deny by default; keep existing live lock.
- Inspect existing keys and explicitly identify the owner before applying changes to existing accounts. Do not lock out the owner or silently grant admin rights to another key. Revoke active sessions or re-check role on every request after changes.
- Verify owner operations, viewer read access, viewer write/privileged GET denial, direct URLs, revoked key handling, and hard live lock using disposable test fixtures. Back up files and data before deploying. Production use and real credentials require secure HTTPS, independent security review, and authorization.
