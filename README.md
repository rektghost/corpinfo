# CorpsConnect — NYSC Opportunities Portal

A frontend prototype for a Nigerian NYSC corps-member opportunity hub. Built with Next.js App Router, React, TypeScript and Tailwind CSS.

## Features
- Public opportunity board for graduate trainee programmes, jobs, scholarships, skills and learning resources.
- Search, category filters, location filters, deadline sorting and saved opportunities.
- Opportunity detail modal with external application link.
- Admin dashboard with overview, content management, create/edit/delete workflows.
- Admin form supports cover image upload and a supporting-document upload field.
- Responsive layouts for mobile, tablet and desktop.
- Seeded dummy content so the portal is populated on first launch.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Demo admin access

- Visit `/admin`
- Password: `admin1234`

## Important prototype limitations

This is a frontend-only demo. Content and saved items are stored in the browser's `localStorage`, so they are not shared between users or devices and can be cleared by the browser. Uploaded cover images are stored as browser data URLs; the supporting document is represented by its filename in this prototype. A production release needs:

1. Secure server-side admin authentication and role-based access control.
2. A database (e.g. PostgreSQL) and API routes/server actions for persistent opportunity records.
3. Object storage for uploaded images and documents (e.g. S3 or Cloudinary).
4. Server-side validation, upload limits, malware scanning and audit logs.
5. A moderation/verification workflow so expired or fraudulent opportunities are not published.

The sample organisations, listings, deadlines and URLs are fictional demo data. Replace them with verified information before launch.
# corpinfo
# corpinfo
# corpinfo
