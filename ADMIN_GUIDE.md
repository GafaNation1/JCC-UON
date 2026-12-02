# Administrator Guide — UI Preview Only

## Access path and security status

The administration interface preview is at `admin/index.html`; on a static host its direct path is `/admin/` (the planned custom-domain path was `https://jcc.co.ke/admin`). No link to it has been added to public website navigation.

**This preview is not protected and must not be used for real administration.** There is no login, password reset, user/session handling, role check, database, or server-side authorization. Anyone who knows the direct URL can open it. `noindex`, a hidden menu link, and browser-side behavior do not secure a static route. A secure, protected admin route requires a user-approved authentication and hosting/backend approach. The user explicitly stopped the Supabase setup; no JCC project was created.

## Current interface

`admin/index.html` is a single-page UI with Overview, Events, Announcements, Feedback, Email management, and Settings views. Sidebar anchors switch views without reloading; the same view can be opened with fragments such as `/admin/#events`. `css/admin.css` provides the responsive visual system and `js/admin/admin.js` handles only navigation and the mobile sidebar.

The design follows the supplied reference’s left icon rail, expanded section menu, top bar, central quick-access cards/work tables, and right-side status panel, adapted to JCC blue (`#0066cc`) and gold (`#ffac00`). Empty states are deliberate; no records or statistics have been invented. Buttons that would modify data or send mail remain disabled.

## Before operational use

Do not enter personal data or publish content in this preview. Before building an operational admin, obtain explicit authorization for the backend, the login/identity provider, and any email service; provision named JCC administrators; enforce permissions server-side; verify RLS/API policies; ensure public forms are not misrepresented as functional; confirm unsubscribe/suppression behavior; and validate the custom domain/route. Do not expose private API credentials or service-role keys in this repository.
