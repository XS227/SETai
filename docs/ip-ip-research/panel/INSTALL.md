# Native admin integration — 2026-11-30

Staged on the active SETAEI server, 5.249.252.88, in the existing writable source directory /home/ubuntu/setaei-panel/panel. This is not a production deployment.

Files:
- _modules/ipip.php (SP-guarded module, read-only synthetic research roadmap)
- assets/ip-ip.css (scoped responsive design)
- index.php: inserted module registration before the existing merkevare entry:
  `'ipip' => ['label' => 'IP–IP', 'icon' => 'tiles', 'group' => 'Integrasjoner'],`

Existing production index matched source before the edit. Existing authentication, CSP, session handling, routing and DB were not modified. PHP lint for index and module passed; isolated module render smoke test passed. Production anonymous request returned HTTP 401. Authenticated production rendering and browser layout not verified.

Deployment requires the authorized server administrator: review the staged source against live changes, then use the existing documented SETAEI Panel deployment procedure with its backup/rollback. The remote account is unprivileged and the tool disallows sudo. No changes to those restrictions. Do not deploy stale source over concurrent changes. After deployment verify /admin/?m=ipip with valid admin authentication and confirm anonymous requests are denied. The workspace must keep external bank access disabled and must not represent synthetic data as real results.
