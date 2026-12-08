# TestReady

TestReady is a testing-only learning platform built with Next.js App Router, React, Firebase Authentication, Firestore, and Firebase Admin. Public learning content is statically generated at build time; Firebase is used for optional accounts, learner progress, and server-enforced editorial workflows.

## Free documentation center

The `/docs` section is a public, no-account, no-paywall learning library with 15 paths and 46 lessons, from programming and SQL foundations through test design, automation, software architecture, API/database testing, CI/CD, performance, security, accessibility, mobile, and AI testing. Lesson routes are statically generated and included in the sitemap. Search the catalog, copy code examples, and move through lessons with previous/next links. This is original educational content; check official language and tool documentation for current version-specific details.

## Run locally

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Public pages and practice work without Firebase credentials. Firebase sign-in, saved cross-device progress, and admin operations remain disabled until Firebase is configured. `npm run build` creates a production build; `npm start` serves it.

## Firebase setup

1. Create a Firebase project and a Web App. Enable Authentication providers Email/Password and Google, and create a Firestore database.
2. Copy the Web App API key, auth domain, project ID, and app ID into the corresponding `NEXT_PUBLIC_FIREBASE_*` values in `.env.local`.
3. Create a service account for the server. Set `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY`. Keep the private key server-only; never prefix it with `NEXT_PUBLIC_` or commit the file.
4. Apply `firestore.rules` with Firebase CLI (`firebase deploy --only firestore:rules`).
5. Run `npm run seed:admin -- your-user@example.com` after the user signs in once. This privileged local setup command grants the `admin` role to that Firebase Auth account and writes an audit record. Protect the workstation/service credentials used for this step.
6. Restart Next.js. The admin workspace is at `/admin` and checks the Firebase ID token plus the stored role on every server mutation.

### Enable Google sign-in on the public GitHub Pages site

1. In Firebase Console → Authentication → Sign-in method, enable **Google** and choose a support email.
2. In Authentication → Settings → Authorized domains, add `ritheshnk.github.io` (and `localhost` for local development).
3. In the GitHub repository, open **Settings → Secrets and variables → Actions → Variables** and add these repository variables from the Firebase Web App config: `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, and `FIREBASE_APP_ID`.
4. Push a commit or run the **Build and deploy TestReady to GitHub Pages** workflow again so Next.js can embed those public web config values at build time.

These Firebase Web App values are client configuration and are visible in the downloaded site code. Protect the project with Firebase authorized domains, provider settings, and suitable security rules; never place service-account credentials in these variables. Google sign-in can authenticate on GitHub Pages after this setup. Cross-device learner progress and server-backed account features still require deploying the app with its API routes and Firebase Admin configuration; GitHub Pages is static hosting.

No Firebase project credentials were supplied in this task, so the app is wired and configured by environment variables but cannot connect to a real database until you complete these steps.

## Implemented product areas

- `/learn`: eleven structured tracks and 44 short static lessons with examples, summary points, common mistakes, mini quizzes, previous/next links, breadcrumbs, table of contents, and feedback.
- `/interview-questions`: searchable and filterable questions with short and detailed answers, follow-ups, common mistakes, difficulty, experience level, role, and tags.
- `/frameworks`: eight tool/pattern guides with trade-offs, code tabs, copy action, and reviewed-version notes.
- `/roadmaps`: seven role paths with visual nodes, text-list alternative, time estimates, local progress for guests, optional Firestore sync, and print/share controls.
- `/scenarios`: three worked cases with clarifying questions, categorized ideas, test-case tables, edge cases, bug reports, automation candidates, and try-first reveal mode.
- `/practice`: mini quiz, in-browser CSS selector playground, local sample API, and timed self-scored mock interview.
- `/account`: email/password and Google sign-in UI, dashboard, bookmarks, and progress endpoints.
- `/admin`: server-role-protected content editor, editorial transitions, review history/comments, bulk question/scenario dry-run/import, taxonomy rename, settings, feedback queue, audit log, user role management, and analytics.
- Site-wide indexed search, metadata, canonical paths on lessons, robots, sitemap, responsive layout, light/dark theme, privacy/terms starter pages, helpful/error-report feedback.

## Admin roles and editorial flow

Roles are stored in Firestore `users/{uid}.role`: `admin`, `editor`, `reviewer`, `contributor`, or `learner`. Do not assign admin by editing client state. The bootstrap script uses Firebase Admin credentials. Route handlers enforce the role and write audit events. Contributors can submit drafts; reviewers approve; editors/admins publish; only admins manage roles/settings/taxonomy and read the audit log.

Content writes go to Firestore collections (`lessons`, `questions`, `scenarios`, `frameworks`, `roadmaps`, `blogs`) and carry status, author/reviewer fields, SEO fields where supplied, updated dates, and version history. Public static seed pages remain available if Firestore is unavailable. The current starter admin editor offers structured common metadata and a live preview; richer per-type field editors and content migration are follow-up work.

## Current content size versus the supplied launch targets

The attached requirements specify 40 reviewed lessons, 300 reviewed questions, 25 scenarios, 6 roadmaps, and 8 reviewed framework guides. This starter currently includes 44 lesson entries, 69 question entries, 3 scenarios, 7 roadmaps, 8 framework guides, and 5 blog articles. The structural lesson slots outside the fundamentals set are short starter material, question coverage is below target, and scenario coverage is substantially below target. Have testing practitioners review and expand these before claiming the document's content launch targets are complete. Tool version strings deliberately say to verify against official releases rather than inventing version checks.

## Security, privacy, and production

- Firestore client access is restricted; private learner mutations go through authenticated server handlers.
- The project uses Firebase Admin service-account values only on the server.
- Public feedback is rate-limited in process; use a shared limiter and persistent storage when deploying multiple instances.
- Add Firebase App Check, abuse controls, email verification/password reset UI, robust admin bootstrap governance, backups, monitoring, and an incident process before production.
- Replace the privacy and terms starter copy with your controller identity, data purposes, retention, user rights, contact, and applicable India DPDP Act disclosures.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS domain before building, then verify sitemap, metadata, performance, and accessibility on real mobile devices.
- The requirements describe a free first release. Razorpay remains only as an optional leftover scaffold in environment/package dependencies; public platform content is not paywalled.

## Daily AI-assisted blog drafts

The source-grounded generator in `blog-content.js` needs `OPENAI_API_KEY`, reputable HTTPS RSS/Atom URLs in `BLOG_SOURCE_URLS`, and a private `ADMIN_API_TOKEN`. Drafts must receive human source and accuracy review before publishing. Production daily scheduling should use a persistent scheduler/hosting cron; do not promise current news when the source feeds or AI configuration are absent.

## Deploy

Deploy the Next.js app to Vercel or Firebase App Hosting after configuring the required server secrets. Use a staging Firebase project and staging deployment before production. Keep `.env.local`, service-account keys, and user data out of Git.

## GitHub Pages preview

The public preview URL is `https://ritheshnk.github.io/testready-sdet-learning/`. A GitHub Actions workflow exports the educational pages as static files whenever code is pushed to `main`. GitHub Pages cannot run this repository's Next.js API routes, so learner account sync, admin publishing, server-backed feedback, and the live sample API are not available in this preview. The core lessons, company interview banks, search, and in-browser coding examples are available; use `npm run dev` locally for the full Next.js server features. In the repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** once if Pages is not already enabled.
