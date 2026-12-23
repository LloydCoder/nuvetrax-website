# NUVETRAX Website

Open-source corporate website for **NUVETRAX LIMITED** — a global sourcing, industrial procurement, infrastructure, energy and trade-facilitation company.

**Design direction:** Precision Trade  
**Status:** Corporate information site implemented; automated quality gates passing; pre-launch verification and company-specific release details remain outstanding  
**License:** Apache-2.0

## Purpose

The website presents NUVETRAX's four business divisions, explains its sourcing and procurement services, and provides clear enquiry pathways for buyers and suppliers.

The initial release is a corporate information and lead-generation website. It is not a marketplace or procurement execution platform.

## Brand

The visual system follows the supplied NUVETRAX Logo Guide:

- Navy: `#142A43`
- Bronze: `#B68A45`
- Deep bronze: `#8A6630`
- Silver: `#EAF0F5`
- White: `#FFFFFF`
- Headings: Manrope
- Documents and interfaces: Inter

Use only approved logo artwork. Do not stretch, rotate, recolour, add effects to or retype the wordmark.

## Project documentation

- [Design system](docs/DESIGN-SYSTEM.md)
- [Homepage specification](docs/HOMEPAGE-SPECIFICATION.md)
- [Information architecture](docs/INFORMATION-ARCHITECTURE.md)
- [Technical architecture](docs/TECHNICAL-ARCHITECTURE.md)
- [Security and privacy baseline](docs/SECURITY-AND-PRIVACY.md)
- [Delivery plan](docs/DELIVERY-PLAN.md)

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS v4, Vitest and ESLint. CI runs dependency installation, a high-severity npm audit, linting, type checking, tests and a production build on GitHub Actions.

A committed npm lockfile and `npm ci` workflow remain outstanding; dependency resolution is not yet fully reproducible.

## Current implementation

The repository contains the responsive corporate site, homepage, corporate information, four division pages, services, industries, buyer and supplier information, insights overview, contact information page, privacy and terms pages, brand assets, navigation, footer, metadata, accessibility foundations, tests and CI workflow.

The latest verified security-audit workflow is [CI run #11](https://github.com/LloydCoder/nuvetrax-website/actions/runs/51354855744), which passed dependency installation, `npm audit --audit-level=high`, ESLint, TypeScript, Vitest and the Next.js production build. Later commits are awaiting verification.

This CI result verifies the automated pipeline. It does not substitute for cross-browser, device, visual, accessibility or production-host testing. The site has not been deployed.

## Enquiry and data-handling boundaries

- Do not publish unverified claims, clients, testimonials, certifications, supplier approvals, transaction volumes or facilities.
- Do not imply that NUVETRAX owns assets shown in illustrative photography.
- Do not enable file uploads until secure private storage, malware scanning, access controls and retention policies are implemented.
- Never commit credentials, buyer/supplier submissions, contracts or other confidential business information.
- Do not introduce paid infrastructure without explicit approval.
- Search indexing is explicitly disabled through metadata and `robots.txt`. Keep it disabled until the company confirms its public contact details, legal disclosures, privacy notice, domain and launch readiness.

## Corporate accuracy

Website descriptions reflect the company's intended strategic direction. Do not represent proposed Memorandum changes or new business objects as registered until the relevant CAC process is completed and the updated records are verified.

## License

Licensed under the Apache License 2.0. See [LICENSE](LICENSE).
