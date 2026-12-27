# Common — Shared Engineering Memory

A small, interactive project workspace for the shared engineering memory idea. **Common is a working visual identity, not a selected commercial brand.**

This repository contains the website and all three complete research/planning documents. It is a frontend planning tool, not an implemented memory backend, production guardrail system, or repository connector.

## Run locally

Requires Node.js 20 or later. No npm dependencies, API keys, model access, or installation step are required.

```sh
npm start
```

Open the printed URL, normally `http://127.0.0.1:4173`. Use an HTTP server; loading `index.html` directly from disk is not supported because browsers restrict ES modules under `file://`.

```sh
npm run check
```

The development server binds to loopback only and refuses dotfiles/path traversal. It is for local preview, not a production authentication boundary.

## Explore

- **Overview:** product thesis, interactive repository/memory network, document entry points.
- **Memory lab:** seven illustrative admission scenarios, requester access changes, and freshness controls. These are hand-authored deterministic examples, not real detection or model inference.
- **Architecture:** clickable system boundaries and ingestion/retrieval perspectives, with full technical references.
- **Build roadmap:** 184 small tasks across 11 milestones, committed implementation status, acceptance criteria, prerequisite navigation, filters, JSON export and a downloadable Markdown plan.
- **Original checklist:** the preserved 58-ticket blueprint with browser-local checkboxes.
- **Research desk:** 26 primary sources, categories, text filtering, and local bookmarks.
- **Document library:** all full Markdown documents with tables of contents, download links, and a Codex kickoff prompt.
- **Search:** Ctrl/Cmd K searches the full content of every document.
- **Project notes:** a browser-local scratchpad with Markdown export.

## What is saved

Checklist marks, source bookmarks, and notes are stored in this browser's localStorage. They are **not synced to GitHub, shared with teammates, or evidence of verified implementation progress**. Storage may be unavailable in restricted browser modes; export important notes/progress. The site has no runtime backend, accounts, analytics, external fonts, or model calls. Shared implementation status is a committed snapshot in build-plan.js, published with the site; it is not GitHub Issues synchronization.

The user has authorized this tracker repository and its website to be public. The separate platform implementation repository remains private. Do not put secrets into frontend files or browser storage. Visitors' notes, bookmarks, and checklist marks remain local to their browsers.

## Public deployment

GitHub Pages publishes the allowlisted `dist/` artifact through `.github/workflows/pages.yml` after successful checks on pushes to `main`. The workflow can also be run manually. The public site is [Common — Shared Engineering Memory](https://tarunaga.github.io/shared-engineering-memory/).

```sh
npm run check
npm run build
```

The build includes only the eight web assets, three original canonical Markdown documents and the current build plan, and `.nojekyll`. Server helpers, tests, Git metadata, credentials, and the separate platform implementation are excluded from the deployed artifact. The public GitHub repository itself contains its tracked website source and history, as explicitly authorized.

## Canonical documents

1. [Product and technical specification](docs/SHARED_ENGINEERING_MEMORY_SPEC.md)
2. [Implementation roadmap](docs/IMPLEMENTATION_ROADMAP.md)
3. [Codex kickoff](docs/CODEX_START_HERE.md)

Research was checked on 6 December 2026. Estimates, release targets, pricing, and commercial hypotheses are explicitly distinguished from validated outcomes. Vendor descriptions are not independent comparative testing.

Edit the canonical Markdown in `docs/`, then regenerate the browser content bundle:

```sh
python scripts/sync-content.py
npm run check
```

Python 3 is needed only for regeneration. The checked-in bundle makes the website dependency-free at runtime. Do not hand-edit `content.js`.

## Structure

```text
index.html             Application shell, accessible dialogs, security policy
styles.css             Responsive interface and reduced-motion support
app.js                 Views, routing, browser-local state, interactive demos
lib.js                 Safe Markdown rendering, search, illustrative admission rules
content.js             Generated full-document content and roadmap/source data
docs/                  Canonical research and implementation briefs
scripts/serve.mjs       Loopback development server
scripts/sync-content.py Document bundler
tests/                 Content, rendering, search, and demonstration-policy tests
```

## Verification limits

The initial version passed 10 Node tests plus JavaScript syntax checks. Browser checks covered admission outcomes, requester/freshness controls, checklist persistence across reload, full-document search and section navigation, source filters/bookmarks, architecture selection, and the notes scratchpad. All six main views were checked at a mobile breakpoint for horizontal overflow; the desktop layout was visually inspected. No browser console errors were observed during these checks.

The admission tests verify the explanatory demo's expected branches; they do not establish the security of the future memory platform. Real tenant isolation, identity, source entitlements, ingestion, model processing, MCP, deletion, and backend operations remain work described in the roadmap.

No open-source license has been selected. Public repository visibility does not itself grant an open-source license.

## GitHub repositories

- [Public tracker and planning website source](https://github.com/TarunAga/shared-engineering-memory)
- [Private platform implementation](https://github.com/TarunAga/shared-engineering-memory-platform)

The tracker and implementation have separate Git histories. Repository visibility does not configure website hosting or access control for a deployed site.

## Current build tracker

`build-plan.js` is the canonical public task/status ledger. `docs/BUILD_PLAN.md` provides the complete downloadable design and 184 acceptance criteria. The private platform repository holds a matching Markdown/JSON snapshot. Update both repositories together after verified work; no visitor can promote a task through local checkbox state. Completed task evidence links to a pinned commit in the private platform repository and requires repository access.

The 142 completed tasks Fixture MCP advertises its synthetic disclosure ceiling and can apply an optional pinned tokenizer while preserving complete citations.. Hybrid serving remains gated.... The 20-repository check passed 800 visibility probes.. The new E-015 holdout left hybrid retrieval gated... The E-015 evidence support check improved abstention on fresh synthetic fixtures. The release gate remains open for coverage and preview review. Application search remains lexical. I-017 and I-018 cover live provider validation and the approved GitHub pilot. Dreaming has 27 explicit planned tasks and is not implemented. No model processing or customer code is enabled by the tracker. Current checks: 13 website tests plus syntax checks. Browser checks covered next-task/prerequisite navigation, combined filters, empty results, search, acceptance expansion, preservation of the original checklist and a 678px layout without horizontal overflow; no console errors were observed.
