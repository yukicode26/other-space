# Remaining dependency findings and review conditions

Scope: this OTHER SPACE checkout only. Design is frozen and no dependency was changed during finalisation. No change to my-design-system or another completed project is authorised.

## Last executed audit

The final production-B verification ran npm audit --omit=dev (exit0, no findings) and npm audit (exit1, two moderate development-package entries; no high/critical findings in that snapshot). This documentation-only closeout reuses that executed record against unchanged package/lock hashes; it does not claim a new network audit or current upstream patch availability.

Evidence: [production audit](../stage-5/floating-controls/evidence/audit-production.json) and [full audit](../stage-5/floating-controls/evidence/audit-full.json). The original starter review in ../DEPENDENCY_REVIEW.md is historical and remains unchanged.

Resolved path: @storybook/react-vite10.6.8 → @joshwooding/vite-plugin-react-docgen-typescript0.7.0 → glob13.0.7 → minimatch10.2.6.

| Entry | Recorded advisory | Review concern |
| --- | --- | --- |
| glob13.0.7 | [GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c) | Ignore-pattern resource expansion in development file discovery; also inherits minimatch findings |
| minimatch10.2.6 | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249), [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | Pattern amplification and escape matching in tooling |

These are unresolved tooling findings, not a passed full audit. No application runtime input path was established in the recorded assessment; that is not exploit testing or a general security clearance. Final visual/functional approval does not resolve the findings or waive maintenance.

## Review conditions

Owner: project maintainer. Recheck by **9 December 2026 (Australia/Melbourne)**, before the next dependency change, or sooner if advisory severity/reachability changes or a supported patched parent chain is published. Review untrusted build configuration/patterns before running tooling on it. No automatic task or reminder was scheduled.

Repeat full/production audits, inspect actual resolved paths and current parent/peer/engine ranges before choosing a fix. The historical review found patched versions outside the parents’ declared ranges; do not assume a patch-only Storybook update fixes the chain. Do not force an override, suppress findings or run an unrelated audit-fix/migration under this completion task.

A separately authorised fix must preserve the frozen gallery, check compatibility and run the full quality workflow, browser regressions, Storybook Docs/manifests and accessibility checks. Record actual resolved versions and audit exits. If no supported fix is available, retain the open finding and set a new review date. Other completed projects remain outside this scope.

## Dependency history

Across the gallery implementation, only React Router8.5.3 was added as a direct runtime package, with cookie-es3.1.1 and @remix-run/route-pattern0.22.1. Existing resolved package versions and dev dependency ranges match the initial checkout; npm also reordered package.json keys and reclassified existing optional type peers. The finalisation task changes neither package file. Routing uses BrowserRouter with existing React/TypeScript/Vite; motion uses CSS and browser APIs. No animation, AI or new UI SDK was installed.
