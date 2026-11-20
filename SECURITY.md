# Security model — Hackathon Launchpad

This document defines the trust boundaries and minimum verification gates for the `create-hackathon` CLI and the projects it generates.

## Trust boundaries

1. **User input** — project name, destination path, visibility, track, and template variables are untrusted.
2. **Template source** — bundled templates are trusted build inputs; remote/custom templates are untrusted until explicitly selected and previewed.
3. **Local filesystem** — the output directory may contain links, existing files, and attacker-controlled names.
4. **External tools** — `gh`, GitHub Actions, and deployment CLIs may fail, return malformed output, or require additional privileges.
5. **Generated repository** — it becomes public/shared code and must not contain secrets, unsafe Actions, or undeclared network behavior.

## Security invariants

- `--dry-run` performs no filesystem writes and no network requests.
- Normal generation shows an exact preview and requires confirmation before writing.
- Existing files are never overwritten without an explicit, file-specific confirmation.
- All destination paths remain inside the resolved output directory. Traversal, absolute paths, and symlink escapes are rejected.
- Template variables are data, not executable code. Custom-template lifecycle scripts are rejected.
- GitHub repository creation, pushing, branch protection, deployment, and analytics are separate opt-in operations.
- Repository visibility is always explicit and shown in the final confirmation; it is never inherited from a hidden default.
- External commands use argument arrays and never pass user input through a shell.
- Errors and logs are redacted before display or persistence.
- npm dependencies use exact versions and a committed lockfile with integrity hashes. GitHub Actions use full commit SHAs.
- Generated workflows default to `contents: read`, never use `pull_request_target`, and expose no secrets to untrusted code.
- Generated applications include a restrictive CSP and contain no embedded secrets.

## Evidence manifest

Verification results are append-only observations. A UI status is derived; it is never manually edited.

### Required observation fields

- criterion and claim
- status: `passed | manually_verified | failed | not_checked | stale | expired`
- evidence type: `observed | manual | generated`
- artifact path and artifact hash
- verification command as structured arguments
- tool name and version
- commit SHA
- timestamp
- revalidation condition or expiry time
- redacted summary

### Status rules

- A machine verifier may produce `passed` or `failed`.
- `manually_verified` requires an identified reviewer and attached evidence.
- A changed commit, artifact hash, tool version, or prior result derives `stale`.
- An elapsed revalidation window derives `expired`; if inputs also changed, `stale` takes precedence.
- A failed observation is superseded only by a later observation, never by editing or deletion.
- `not_checked` is never used as a fallback after failure.
- Judge-facing pass counts include only current, machine-verified `passed` observations.

### Rerun safety

Rerun commands are stored as argument arrays, rendered safely for copy/paste, and redacted. The product never executes a rerun automatically.

## Hostile-input acceptance cases

The security suite must prove that the generator:

- rejects `..`, absolute, and UNC-style destination paths;
- rejects symlink/junction escapes;
- refuses silent overwrites;
- handles names containing spaces, Unicode, and shell metacharacters without shell evaluation;
- rejects oversized or deeply nested inputs;
- never executes template-provided commands;
- never follows remote template references during a local dry run;
- redacts secrets and tokens from errors, previews, and manifests;
- does not call `gh`, deployment, or analytics CLIs unless explicitly opted in;
- fails safely and non-destructively when `gh` is missing, unauthenticated, or lacks required permission.

## Release gate

A release candidate is acceptable only when these execute successfully from a clean clone:

```text
npm ci
npm run lint
npm run typecheck
npm run test:coverage
npm run build
npm run verify:security
npm run create -- demo --dry-run
```

The final dogfood path must additionally create the project, run its tests and build, and verify the Evidence Cockpit in a real browser with no console errors.
