# NUVETRAX Website Security and Privacy Baseline

**Status:** Baseline controls partially implemented; release verification outstanding  
**Last reviewed:** 23 December 2026

## 1. Security objectives

Use the current [OWASP Top 10:2025](https://owasp.org/Top10/2025/) as an awareness baseline, not as a substitute for threat modelling, secure design review or verification.

Protect website integrity, enquiry confidentiality, company credentials and visitor privacy. Treat all public form input and uploaded content as untrusted.

Apply risk-based controls aligned with OWASP guidance, including the OWASP Top 10 and relevant application-security verification practices.

## 2. Secrets and repository hygiene

- Never commit API keys, passwords, private certificates, access tokens or production environment files.
- Keep real environment values in the hosting provider's secret manager.
- Commit only a sanitised `.env.example`.
- Enable secret scanning and dependency alerts where available.
- Rotate any credential exposed in source control immediately.
- Use least-privilege tokens and restrict deployment permissions.

## 3. Form security

- Validate all fields on the server; client validation is only a usability aid.
- Enforce request-size and field-length limits.
- Use allowlists for expected values and normalise input safely.
- Apply rate limiting and proportionate anti-spam controls.
- Prevent injection by using safe APIs and context-aware output encoding.
- Return generic errors that do not expose stack traces or internal details.
- Avoid collecting unnecessary personal or commercially sensitive information.

## 4. File uploads

File upload is disabled in v1 until a secure workflow is designed and verified.

Before enabling uploads, implement:
- Strict file type and size allowlists.
- File signature/content inspection, not extension checks alone.
- Malware scanning and quarantine.
- Randomised storage identifiers.
- Private storage outside the public web root.
- Authorised, time-limited access.
- Retention and deletion controls.
- Audit logging and incident handling.

Never execute uploaded files or render untrusted HTML/SVG inline.

## 5. Application and platform controls

Implemented in the current repository:
- Disable the framework's `X-Powered-By` header.
- Set baseline `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and `Content-Security-Policy` response headers.
- Keep crawler indexing disabled through metadata and a generated `robots.txt` policy while the site is pre-launch.
- Use Next.js font optimisation so font files are served as application assets rather than requiring browser requests to Google Fonts.

These settings are code-level baselines only. Verify the actual response headers and CSP against a production deployment before launch. The current CSP allows inline scripts and styles for framework compatibility; it is not a nonce-based strict CSP. Review whether this can be tightened after browser/runtime testing.



- Keep framework and dependencies patched.
- Use HTTPS in production.
- Configure secure headers, including an appropriate Content Security Policy.
- Set secure cookie attributes where cookies are used.
- Protect state-changing requests against CSRF where applicable.
- Apply authentication only if a protected feature is introduced.
- Avoid unnecessary third-party scripts and trackers.
- Separate development, preview and production environments.

## 6. Privacy

Publish a privacy notice before collecting personal information. Explain:
- What information is collected and why.
- Who receives or processes it.
- Retention and deletion approach.
- How a person can exercise applicable rights.
- Contact channel for privacy requests.

Do not publish private buyer or supplier submissions, contact details or commercial documents. Do not use enquiry data for unrelated marketing without an appropriate legal basis and clear user choice.

## 7. Logging and incident response

Log security-relevant events without recording passwords, tokens, full RFQ contents or unnecessary personal data. Define who receives alerts, how credentials are revoked, how affected data is contained, and how incidents are assessed and documented.

## 8. Current feature boundary

The current site is informational. It does not intentionally provide a buyer/supplier submission form, customer account, payment flow or document upload. Do not imply that a visitor has submitted an enquiry through the site. The Contact page is informational until the official public contact channel is confirmed.

The initial privacy and terms pages are publication drafts. They must be reviewed and completed with the actual data-controller contact, hosting/provider disclosures, processing purposes, lawful bases, retention, data-subject request channel and applicable contract terms before launch or before any personal data is collected.

## 9. Release gate

Do not launch public enquiry collection until server-side validation, abuse protection, privacy disclosures, secure delivery/storage and operational ownership have been tested. Do not enable file uploads in v1.
