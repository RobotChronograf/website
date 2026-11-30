# CHWEB-0.3 — Shared CMS onboarding

Status: registry provisioning verified; editorial activation and public delivery pending.
Date: 2026-11-28.
Website baseline: CHWEB-0.2, merged in `main` at `1ab58434e7af9e815880be6aa65eaa49336b5d9e`.
The owner reported successful visual acceptance of the protected QA snapshot. Future layout changes are separate.

## Registry contract

Robot Chronograf is a separate editorial site within the existing OpenRGD CMS, not a new database or an alias for OpenRGD.org.

| Field | Provisioned value |
|---|---|
| Site code | robotchronograf |
| Site name | Robot Chronograf |
| Brand key | robotchronograf |
| Default locale/language | en-US / en |
| Editorial timezone | UTC |
| Canonical domain | robotchronograf.org |
| Site/domain active | false / false (onboarding) |
| HTTPS | required |
| Workflow | robotchronograf_editorial_v1 |
| Workflow status | active, default |
| Publication state | none |

The workflow definition was copied from the active default Italia Robotica editorial workflow without changing the originating site. Its review and published-version semantics are shared. No roles were copied, no articles inserted, no API grants or schema changes made.

The onboarding flags are metadata, not a standalone authorization mechanism. Actual registry active flags and the disconnected website delivery provider keep the new consumer out of the public publishing path.

## Readback

After provisioning: one site, one reserved canonical domain, one active default workflow, zero memberships, zero contents, zero publications, zero rows in the published-content listing for this site. Workflow definition matches the existing template. CMS tables inspected have RLS enabled; anonymous select/insert privileges absent on the inspected tables and publication views. These observations do not establish a complete authenticated cross-site authorization test.

## CHWEB-0.3B — Shared CMS owner handoff

Before granting editorial access, choose an explicitly authorized existing operator and validate site-scoped membership plus the central editor's site selection. Use the default language of the selected site for new drafts. Confirm workflow transitions and version pinning with a disposable or isolated QA fixture. Avoid a separate Chronograf CMS or copying membership across tenants.

Before activating public delivery, review the shared publication API for public visibility, active site/domain, pinned published version, effective publication/scheduling window, withdrawal and listing/index rules. Return only a public-safe DTO. Test missing, draft, internal/private, future scheduled, withdrawn, foreign-site, wrong-version and inactive-domain cases, including direct URL reads and list queries. Test under intended runtime roles, not only privileged database inspection. No broad table grants or privileged browser credentials. Consumer-side validation is defense in depth, not database authorization. Check the actual CMS Markdown content shape and safe rendering policy before mapping to the preview adapter.

Only after these gates pass may CHWEB-0.4 connect reviewed article delivery, sources, metadata, sitemap and feed. Do not silently activate the reserved site or publish content. Noindex remains active on the website baseline; no DNS/custom domain change is part of onboarding.

## Hosting gate

The protected Vercel QA snapshot is manually deployed. The Vercel Git integration still needs explicit authorization for RobotChronograf/website. No automatic deployment link or production-domain cutover is claimed. Patent and licensing reconciliation is still required before public release.
