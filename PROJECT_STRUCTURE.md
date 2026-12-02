# Project Structure

This repository is an existing static HTML/CSS/JavaScript JCC website. It has no package manager or build step. Preserve existing pages, content, and assets.

```text
JCC-UON/
├── index.html                  # Existing public homepage
├── about.html, campuses.html   # Existing public content pages
├── events.html                 # Events page with honest date state/archive
├── newsletter.html             # Public newsletter consent-form preview
├── feedback.html               # Public event/general feedback-form preview
├── admin/
│   └── index.html              # Separate, unprotected admin UI preview at /admin/
├── css/
│   ├── bootstrap.min.css        # Existing Bootstrap/theme tokens
│   ├── style.css                # Existing shared website styles
│   ├── events-page.css           # Scoped events-page refinements
│   ├── community-pages.css       # Scoped newsletter/feedback styles
│   └── admin.css                 # Admin preview design system
├── js/
│   ├── main.js                   # Existing shared template behavior
│   └── admin/admin.js            # Admin preview section/mobile navigation only
├── img/                         # Existing JCC photography and assets
├── lib/                         # Existing local third-party assets
├── IMPLEMENTATION_AUDIT.md
├── DEVELOPER_GUIDE.md
├── DATABASE_ARCHITECTURE.md
└── ADMIN_GUIDE.md
```

Current brand tokens are primary blue `#0066cc`, secondary gold `#ffac00`, light `#FDF8EA`, and dark `#051311`; the existing typography uses Josefin Sans headings and Open Sans body copy.

`admin/index.html` contains the overview, events, announcements, feedback, email, and settings views in one standalone page. Sidebar links switch view using URL fragments; that is frontend navigation only. The path is intentionally absent from public website menus. **This does not secure the route:** there is no login, session, database, or role enforcement, and anyone who knows the URL can open the preview. Do not enter live JCC data.

Not implemented: admin authentication/protected access; backend/API functions; database schema or migrations; email provider integration; content CRUD; campaign delivery; or production domain routing. Any future implementation should add these only after the user selects and authorizes an alternative backend/provider; no Supabase project was created.
