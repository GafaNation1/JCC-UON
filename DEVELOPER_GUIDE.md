# Developer Guide

## Current stack and local preview

The repository is an existing static website: HTML pages at the repository root, shared styles in `css/style.css`, scoped refinements in `css/`, shared behavior in `js/main.js`, and static assets in `img/` and `lib/`. The admin preview uses `admin/index.html`, `css/admin.css`, and `js/admin/admin.js`. There is no package.json or build command at this time.

From the repository root, run:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/` for the public site and `http://localhost:8000/admin/` for the separate admin preview. The admin preview is intentionally not linked from public-page navigation. Its internal sidebar uses URL fragments to switch between Overview, Events, Announcements, Feedback, Email management, and Settings.

## Important admin security limitation

The `/admin/` route is **not private or authenticated**. It is a static UI preview, not a secure administrator tool. Its warning banner is intentional; never enter real JCC information. Management controls are disabled because there is no authenticated backend or email service. Hiding the link from navigation, `noindex`, and client-side JavaScript are not access controls. Do not deploy this preview to production under the assumption that a private admin system has been delivered.

The user explicitly stopped the Supabase setup attempt. No JCC Supabase project was created and no upgrade was performed. Do not resume project setup or choose another account project without a new user instruction. The database architecture document remains a proposal, not a live schema.

## Public-page status

- `events.html` retains existing content and styles its cards. The dated March–April 2026 event listings are no longer shown as upcoming; they are archived as previously listed with completion marked unverified. No future dates were verified, so the upcoming section shows an empty state.
- `newsletter.html` includes required name/email and explicit communications consent, with unsubscribe information. It does not submit or persist data.
- `feedback.html` separates identifiable event feedback from anonymous-capable general suggestions. It does not submit or persist data.
- The forms explicitly report that nothing was sent or saved until a real endpoint is configured.

## Validation performed

Local Chromium checks exercised the public pages at 1365px/390px and the admin preview at desktop and small-screen widths. Checks cover horizontal overflow, JavaScript page errors, admin hash-based navigation, mobile sidebar interaction, required form behavior, anonymous suggestion UI, and truthful disconnected-form messaging. These are frontend-only checks; no database writes, authentication, email delivery, or production deployment have been tested.

Run `git diff --check` before committing. Preserve existing content, JCC colors, fonts, and public navigation. Never commit service keys or private email API keys.


## Events and Feedback redesign status (2026-12-03)

The Events page is an editorial, static presentation. Upcoming events remain empty until confirmed dates can be published. Older site entries are visibly marked as unverified archive content. Event images retain intrinsic aspect ratios; no poster uploader or video media backend is configured. The Feedback page has two distinct flows, client-side field validation, and an explicit message that submissions are not transmitted or saved. No fake success response or Netlify Forms integration is configured.

All existing public root-page navigation bars now use Explore JCC for Events, Leadership, Resources, and News, with Feedback as a separate top-level item. Footer feedback links were added where missing. The admin preview remains a static, unprotected UI and is not connected to events, feedback, newsletter, or other public content. No deployment or push was performed.
