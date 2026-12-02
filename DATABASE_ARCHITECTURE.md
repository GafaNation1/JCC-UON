# Database Architecture — Proposal, Not Yet Applied

## Status

No JCC database is currently linked to this repository. The connected-account inventory did not identify an authorized JCC project, and the repository contains no database client, schema, migration, or credentials. **Nothing has been created, migrated, or written.** Do not treat this proposal as an active backend.

Supabase/Postgres could support the system, subject to JCC authorization and consideration of operating cost, inactivity/pausing policy, backup needs, and long-term ownership. Alternatively, select a JCC-approved equivalent. Do not use an account project merely because it is visible.

## Proposed logical entities

- `events`: title, slug, description, venue, campus, start/end timestamps with timezone, image storage path, publication status, created/updated timestamps, and author. Public visitors should read only published events; only authorized administrators should write.
- `announcements`: title, body, publish/unpublish state, optional publication window, timestamps, and author. Public reads are limited to currently published records.
- `event_feedback`: required name and email, campus, event reference or event name, integer rating (1–5), comments, submitted timestamp, and administrative review/resolution metadata. Identification is required by the submission contract.
- `general_suggestions`: optional name/email, message, submitted timestamp, and review/resolution metadata. Anonymous rows must remain anonymous; administrators should not be able to infer an identity from absent fields.
- `newsletter_subscribers`: normalized email, full name, consent timestamp/source/text version, subscription status, unsubscribe timestamp/token, provider contact identifier, bounce/suppression state, and timestamps. Do not treat an address as eligible without explicit consent and current active status.
- `newsletter_campaigns`: subject/content, draft/scheduled/sending/sent/failed state, author, recipient selection criteria/snapshot, confirmation/audit timestamps, and aggregate provider results. Never store private API credentials in these tables.

Exact column types, foreign keys, indexes, retention rules, and migration filenames are to be finalized with JCC before applying DDL.

## Security requirements before production

- Enable row-level security on every exposed table and deny access by default.
- Public submission policies may insert only validated/allowed fields; anonymous users must not select, update, or delete submissions, subscribers, or campaigns.
- Event feedback must be identifiable; general suggestions may be anonymous.
- Admin operations must be authorized using provider-verified authentication and an explicit administrator/role relation. Do not rely on a hidden route or JavaScript redirect as the security boundary.
- Keep Supabase service-role keys and Brevo private keys server-side in the selected hosting provider’s secret store. A browser anon/public key is not a substitute for RLS.
- Restrict storage uploads by size/type/path and require admin authorization for published-event image writes.
- Record explicit newsletter consent, process unsubscribe requests idempotently, exclude unsubscribed/bounced/suppressed addresses, and keep an auditable campaign send-confirmation step.
- Define data-retention, export, deletion, backup, recovery, and privacy-notice processes before collecting real personal data.

## Integration acceptance checks

Before saying this architecture is live, apply migrations only to a JCC-authorized project, inspect effective policies, verify anonymous insert versus forbidden read/update/delete, test authenticated roles, exercise storage controls, and test consent/unsubscribe suppression with a non-production email list. Report results and remaining configuration separately.
