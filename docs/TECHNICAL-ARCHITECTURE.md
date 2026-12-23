# NUVETRAX Website Technical Architecture

**Status:** Proposed v1 implementation baseline

## 1. Architecture principles

- Fast, accessible, responsive corporate website.
- Small and understandable dependency surface.
- Secure-by-default handling of public enquiries.
- No unnecessary database or paid infrastructure.
- Public source code must not expose private business or customer information.
- Build and deployment must be reproducible.

## 2. Proposed stack

- Next.js App Router.
- TypeScript with strict compiler settings.
- Tailwind CSS for design tokens and responsive styling.
- Reusable, semantic UI components.
- Markdown/MDX for editorial content where appropriate.
- Server-side form handling through a selected, secured endpoint/provider.
- Automated checks in GitHub Actions.

Pin supported dependency versions and commit the package-manager lockfile.

## 3. Suggested application structure

```text
app/
  (site)/
    page.tsx
    about/
    divisions/
    services/
    industries/
    buyers/
    suppliers/
    insights/
    contact/
  api/
components/
  layout/
  navigation/
  sections/
  forms/
  ui/
content/
  insights/
lib/
  validation/
  metadata/
  security/
public/
  brand/
  images/
docs/
tests/
```

The exact structure may be refined during implementation while preserving the approved information architecture.

## 4. Rendering and performance

- Prefer server components by default.
- Use client components only for genuine interaction.
- Optimise images and use responsive formats.
- Avoid large client-side libraries for simple interactions.
- Generate metadata, canonical URLs, sitemap and robots directives.
- Use structured data only for verified company facts.
- Set sensible caching and security headers at the hosting layer.

## 5. Forms and data

For v1, enquiries should collect only the minimum data required to respond. Do not store sensitive RFQ attachments in the public repository or in an unsecured application directory.

Before enabling persistent submissions, choose and document:
- Data processor/provider and hosting location.
- Access-control model.
- Retention and deletion policy.
- Backup and incident-response ownership.
- Spam and abuse controls.
- Privacy notice and lawful basis/consent requirements as applicable.

No database is required until a concrete, approved workflow justifies one.

## 6. Quality gates

- Type checking.
- Linting and formatting.
- Unit tests for validation and business logic.
- Integration tests for form endpoints.
- End-to-end tests for critical journeys.
- Accessibility checks.
- Dependency and secret scanning.
- Production build verification.

## 7. Deployment

Hosting provider is not yet selected. Do not deploy to paid infrastructure or enable metered services without explicit approval. Keep provider-specific configuration isolated and document environment variables using names and safe example values only.

## 8. Explicit v1 non-goals

No marketplace, inventory, customer accounts, supplier portal, payment processing, escrow, wallet, order tracking, freight booking, automated procurement or AI decision-making in the initial release.
