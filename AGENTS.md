# Project instructions

This repository currently contains the **Common project website and planning documents**, not the memory backend.

- Read README.md before editing. Runtime is dependency-free static HTML/CSS/ES modules with Node's local preview server.
- Keep all three complete Markdown documents in docs/. They are canonical; regenerate content.js with `python scripts/sync-content.py` after changing them.
- Run `npm run check` for JavaScript/content changes. Use the browser for interaction/layout changes when available.
- Keep scenarios explicitly illustrative. Do not describe local rules as production detection, connected repositories, real auth, or implemented memory infrastructure.
- Checklist progress, notes, and bookmarks are browser-local. Do not imply synchronization or backend persistence.
- Maintain responsive navigation, keyboard access, readable contrast, safe Markdown rendering, reduced-motion behavior, and exact section links.
- Avoid external scripts, analytics, fonts, trackers, credentials, or API calls in the frontend without a concrete user request.
- The user has explicitly authorized making the tracker/website GitHub repository public and publishing it on GitHub Pages. The separate platform implementation repository must remain private. Publish only the allowlisted static artifact from npm run build; never include backend files, credentials, private Git metadata, or unrelated local files.
- Future memory-backend work is specified in docs/CODEX_START_HERE.md and docs/IMPLEMENTATION_ROADMAP.md; begin it only when the user requests that milestone.

## Shared committed tracker

The user requested granular ongoing implementation tracking. build-plan.js and docs/BUILD_PLAN.md are the current 181-task ledger; the original 58-ticket content.js plan remains a historical browser-local checklist. Shared statuses must reflect verified code/decisions and link to a pinned private implementation commit. Keep the private platform docs snapshot synchronized. Never mark proposed or future dreaming functionality done without implementation evidence.
