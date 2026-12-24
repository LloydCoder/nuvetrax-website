# NUVETRAX Procurement Operating System (NPOS)

**Status:** Foundation implementation in progress; not approved for production use.

NPOS is NUVETRAX LIMITED's internal operating platform. Its source is public under the founder-approved open-source model, while its deployment, data, credentials, customer/supplier records, documents, logs and operational configuration remain private.

## Repository boundary

This application lives at `apps/npos` in the existing public `LloydCoder/nuvetrax-website` repository. The corporate website remains at the repository root. Internal policies and architecture documents remain in the private `LloydCoder/nuvetrax-corporate-docs` repository. No third repository is authorised.

## Security status

This scaffold is not a functioning secure portal. Authentication, MFA, session revocation, server-side RBAC, database, audit persistence, storage, backups and deployment isolation are not yet implemented. No deployment may be created and no real business data may be entered until those controls pass their release gates.

Do not add secrets, production configuration, real customer/supplier records, quotations, contracts, financial data, private evidence or operational logs to this repository.

## Compatibility baseline under CI verification

Payload 3.97.0, Next.js 16.4.5, React 19.3.1, TypeScript 6.0.3 and Node.js 22.23.5 are pinned as an isolated candidate based on the official Payload requirements retrieved 2026-12-24. CI must verify actual peer resolution, clean installation, tests, typecheck and build before these versions are accepted as compatible.

No dependency lockfile is accepted until generated and verified by CI. No peer-dependency bypass flags are permitted.
