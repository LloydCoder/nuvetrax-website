# NUVETRAX Website Delivery Plan

**Status:** Foundation implemented; release preparation in progress  
**Last reviewed:** 23 December 2026

## Phase 0 — Foundation

- [x] Create GitHub repository.
- [x] Select Apache License 2.0.
- [x] Select Precision Trade design direction.
- [x] Record brand tokens from the supplied logo guide.
- [x] Add approved logo assets and favicon.
- [x] Commit initial foundation documentation.
- [ ] Confirm official domain and public contact details.

## Phase 1 — Application skeleton

- [x] Establish Next.js App Router and TypeScript application.
- [x] Configure Tailwind CSS and design tokens.
- [x] Configure linting and strict type checking.
- [x] Add GitHub Actions CI for installation, lint, types, tests and production build.
- [x] Implement responsive header, footer and navigation.
- [x] Establish typography and responsive page foundations.
- [ ] Commit npm lockfile and move CI to deterministic `npm ci`.
- [ ] Add dependency vulnerability and secret scanning gates.
- [ ] Complete visual and keyboard review of navigation and shared components.

## Phase 2 — Corporate pages

- [x] Build homepage.
- [x] Build About page.
- [x] Build four division pages.
- [x] Build Services and Industries pages.
- [x] Build Buyers and Suppliers pages.
- [x] Build Contact information page.
- [ ] Build substantive Insights index and article template.
- [ ] Review all copy against approved company scope and evidence.

## Phase 3 — Enquiry workflows

- [ ] Confirm official public contact channel and enquiry owner.
- [ ] Select an affordable, approved form-delivery approach.
- [ ] Implement server-side validation and abuse controls.
- [ ] Add privacy disclosures and acknowledgement states.
- [ ] Test enquiry delivery and operational ownership.
- [ ] Keep file uploads disabled unless separately designed and approved.

## Phase 4 — Verification

- [x] Automated lint, type-check, unit-test and production-build gates pass in CI.
- [ ] Add end-to-end tests for key journeys.
- [ ] Complete WCAG 2.2 AA-oriented accessibility review.
- [ ] Complete responsive and cross-browser testing.
- [ ] Verify SEO metadata, sitemap, robots and canonical behaviour.
- [ ] Complete dependency and application security review.
- [ ] Verify every public claim, address, contact and legal statement.
- [ ] Complete manual production-like smoke tests.

## Phase 5 — Launch

- [ ] Confirm domain, DNS and hosting.
- [ ] Confirm hosting cost and obtain approval before any paid commitment.
- [ ] Configure HTTPS and production secrets.
- [ ] Run production build and smoke tests on the selected host.
- [x] Add initial privacy and website-terms pages; legal review and company-specific finalisation remain mandatory before public launch.
- [ ] Confirm CAC/company particulars and public-facing legal disclosures.
- [ ] Enable indexing only after launch approval.
- [ ] Launch only after all release gates pass.

## Current release blockers\n\n- Official domain and DNS are not confirmed.\n- Public contact channel and enquiry owner are not confirmed.\n- Privacy and terms pages are initial informational drafts, not legal advice or a substitute for Nigeria Data Protection Act compliance review.\n- No online enquiry form, persistent personal-data collection, file upload, account, or payment feature is enabled.\n- npm lockfile is not committed; CI still uses `npm install`, not `npm ci`.\n- Full accessibility, cross-browser, visual and production-host verification is outstanding.\n- Final CSP should be tested against the deployed build; the current policy permits inline scripts/styles for framework compatibility and is not a strict nonce-based policy.\n\n## Verification record

The following GitHub Actions runs passed the automated quality workflow:

- [Run #7 — commit 6dfb8f1](https://github.com/LloydCoder/nuvetrax-website/actions/runs/51353975205)
- [Run #9 — commit a8d7382](https://github.com/LloydCoder/nuvetrax-website/actions/runs/51354496856)

These runs confirm dependency installation, ESLint, TypeScript, Vitest and the Next.js production build. They do not establish visual, accessibility, cross-browser, security or production-host readiness.

## Release principles

A checklist item is complete only after the relevant change is reviewed and verified. The website must not claim that NUVETRAX has completed transactions, approved suppliers, certifications, clients or operational facilities unless documentary evidence supports the claim.

The website may describe the company's intended strategic direction, but must not state or imply that proposed Memorandum changes are registered until the CAC process is complete and updated records are verified.
