# OTHER SPACE — final progress

## Production deployment — 23 December 2026

**Live at https://other-space.yukicode26.workers.dev, deployed by the user.** [Production record](final/PRODUCTION-DEPLOYMENT.md). It supersedes the preparation status below. **Next: user confirms the Cloudflare dashboard settings and decides whether to address any limitation; no product change is pending.**

- Verified on production: all published files byte-identical to the approved build; site 804/0, floating controls 8725/0, mobile artwork comparisons 18/0, homepage against prototype D 427/0, Firefox 49/0, WebKit 47/2; 0 axe violations in Chromium suites; no page or CSP errors; security headers present; no prototypes, masters or Storybook served. CI passed on the deployed content (`f9b458c`).
- The two WebKit failures are one behaviour: Escape does not close the telephone after opening it by mouse. One visual capture differed mid-animation and matched once settled.
- Confirmed limitations: that WebKit behaviour, no HTTP-to-HTTPS redirect, HTTP 200 for unknown addresses, revalidated asset caching, two moderate development audit findings, and superseded commits possibly retained by GitHub.
- Not tested or confirmed: real devices, Safari itself, screen readers, native zoom, other systems' fonts, field performance, Cloudflare dashboard settings and rollback.
- Documentation only in this update. No components, application code, design or dependencies changed; human correction rounds: 0.

## Cloudflare Workers preparation — 23 December 2026

Prepared and approved for commit and push; not deployed. [Deployment settings](DEPLOYMENT.md). **Next: user connects Cloudflare, then runs the post-deployment checks.**

- Added `wrangler.jsonc`, `public/_headers`, `public/.assetsignore` and the deployment guide. No components were added or changed; the design was not touched. All 223 freeze-manifest files match, and the rebuilt `dist` is byte-identical to the approved build apart from the two new control files.
- Fresh local runs (2026-12-23T01:35:43Z to 2026-12-23T01:40:12Z, checks only): lint (repeated after builds), TypeScript, 113 tests, coverage (unchanged percentages), application and Storybook builds all exit 0. Browser: site 802/0, floating controls 8725/0 (without the 18 optional `--review` image comparisons), security-header check 49/0; 0 axe violations. No failed product checks. Browser suites ran in a scratch copy to preserve recorded evidence.
- Remote CI passed on the original gallery commit, whose contents are identical to the rewritten `4818206`, superseding the older "not executed" notes below.
- Audit: production 0; full audit still 2 moderate development entries (glob, minimatch). The 9 December review date has passed. npm now reports a fix through `npm audit fix`; not applied, as dependency changes need approval.
- Pattern scan of files and history found no secrets or private paths. Commit metadata contained a personal email address, so with user approval both existing commits were rewritten to the GitHub noreply address (now `4b6f8a8` and `4818206`). Contents, messages, names and dates are identical; GitHub's signature on the initial commit was lost. This checkout now uses the noreply address. User instruction: no Co-Authored-By trailers.
- Unverified: real Cloudflare hosting, Wrangler's own configuration validation (Wrangler is not installed), and the homepage/prototype comparison script, which was not rerun. Final visual acceptance and creative direction are unchanged; human correction rounds this session: 0.

## Completed and frozen

**The user approved the final visual design, functionality and interactions and confirmed all human acceptance criteria are satisfied.** D — BEAUTIFULLY STRANGE is the final creative direction. B — Floating Controls is the approved Borrowed Weather layout. Design freeze is effective; no further creative correction round is pending.

[Completion report](final/COMPLETION-REPORT.md) · [Approval](final/APPROVAL.json) · [Freeze manifest](final/FREEZE-MANIFEST.json) · [Verification](final/VERIFICATION.md) · [Git/commit review](final/COMMIT-REVIEW.md) · [Reusable techniques](final/REUSABLE-TECHNIQUES.md) · [Dependency ledger](final/DEPENDENCY-REVIEW.md).

## Final scope

- Home, Current Exhibitions, two Exhibition Detail routes, Artists, Interactive Artwork Gallery, About, Visit and Not Found/unknown exhibition. Two fictional exhibitions, three fictional artists and two interactive artworks; no scope expansion or runtime AI.
- Original telephone art and all three responses retained. B preserves dramatic scale, lower-edge controls, responsive cloud art direction and the approved mobile. Stale responsive transforms and a constrained desktop can-tip crop were corrected in the approved implementation.
- Shared components/APIs, original showcase/examples/tokens, all seven explorations, art masters/prompts/provenance and decision history remain preserved. Historical original/A renderer is stable rather than following mutable production imports.
- No approved design, artwork, functionality or dependency was changed during closeout. Only documentation, narrow diagnostic ignore rules and the corresponding preservation-check metadata allowlist/log classification changed. No other project was modified.

## Latest executed product verification

| Check | Result on the frozen product |
| --- | --- |
| Required commands | lint, TypeScript, tests, coverage, app build, Storybook build, final lint all exit0 |
| Tests / Storybook | 32files,113tests;90stories,24Docs |
| Coverage | Statements93.57%, branches85.12%, functions91.59%, lines95.60% |
| Production B / full site / home-D | 8743 /802 /427 checks passed;0failed;0detected axe violations/runtime errors in the recorded final runs |
| Mobile |18before/after artwork PNGs byte-identical |
| Lab performance | Median LCP: home1.820s,weather1.488s,gallery1.376s;all CLS0;no final sampled motion task>50ms |
| Audit | Last executed production0;full2moderate development entries unresolved |
| CI | Actual Node24/pinned-action/read-only workflow reviewed; browser commands passed locally; remote CI not executed |

These product results are the last actual runs before documentation-only closeout, not invented fresh reruns. Content-hash checks confirm unchanged approved product source/assets/packages. Closeout checks do not depend on13historically ignored local log files; source/artwork guards remain strict. A temporary candidate snapshot is tested without those logs, reusing local dependencies/frozen dist. Closeout adds a fresh homepage preservation check for the diagnostic-ignore metadata; its compact result is linked from final verification. Native Storybook Docs succeeded; native test/preview tools were unavailable and existing CLI/Playwright/axe supplied the executed checks. No sub-agents.

## Remaining conditions and ownership

Firefox/WebKit, real devices, screen readers, native zoom/text scaling, cross-OS fonts, field metrics, real hosting rewrites/HTTP404and remote CI remain unverified by recorded automation. Human acceptance does not claim these ran. Recheck the two development findings by9December2026(Melbourne), before the next dependency change, or earlier triggers in the ledger. No automatic maintenance task was created.

Git candidates were reviewed for secrets, absolute local paths, environment/key files and runtime/cache outputs. Raw traces, path-bearing mobile debug material and duplicate closeout captures stay local/ignored; compact evidence and deliberate design history remain. Initial closeout inventory hit unavailable Python tomllib; standard-library inspection replaced it without installing anything. Failed-helper/retry context is recorded in the completion report.

The user will make the final commit and push. No files were staged, no commit/tag/push/deployment was made, and no external project/design-system change occurred. Finalisation timestamps and integrity results are in docs/final. Active elapsed time is unrecorded. Any future product or dependency change needs separate authorisation and relevant verification.

Closeout portability validation passed:802site checks from a Git-candidate copy with ignored logs absent, plus427home checks after the diagnostic-log classification fix. This reused local dependencies/frozen dist and is not a remote CI claim. Final product integrity remains unchanged; design freeze and final human approval are complete.
