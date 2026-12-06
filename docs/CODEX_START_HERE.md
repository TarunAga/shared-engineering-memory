# Codex Kickoff — Shared Engineering Memory

**Purpose:** start a fresh implementation session with a bounded first milestone.

Prepared 6 December 2026. This file is a project brief, not an instruction to begin implementation in the documentation chat. The user can place these documents in the intended private project or attach them to a new Codex session.

## 1. How to begin

Provide the new session with these files:

1. [SHARED_ENGINEERING_MEMORY_SPEC.md](SHARED_ENGINEERING_MEMORY_SPEC.md)
2. [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md)
3. This file.

Then use the following kickoff message:

> Read CODEX_START_HERE.md and its two companion documents. Inspect the current workspace and applicable AGENTS.md instructions. Implement Milestone A only: a private local, fixture-driven evidence and memory foundation. Start with the existing stack if there is one; otherwise use the proposed Python/PostgreSQL stack. Build and verify the bounded acceptance criteria, document what works and what remains, and leave an exact next-session handoff. Do not publish, contact anyone, connect real repositories, or send source to external models. Continue with independent local work where configuration details are missing; do not represent untested integrations as complete.

## 2. Product context

We are building shared engineering memory for a team working across approximately 20 repositories. It should help developers and coding agents find relevant decisions, cross-repository contracts, and validated lessons from earlier work.

The central product requirement is trustworthy reuse. Irrelevant, stale, sensitive, unsupported, or malicious material must not become accepted team knowledge automatically. Source evidence, proposals, accepted memory, personal context, and executable authority are distinct.

The commercial vision is documented but is not the first engineering task. Build privately and prove value before expanding scope.

## 3. Milestone A — Implement now in the new session

**Outcome:** a reproducible local demonstration of evidence search, a controlled memory proposal/review flow, and the most important isolation tests. This is an MVP foundation, not production readiness and not completion of the full roadmap.

### 3.1 Inspect before editing

- Read existing project instructions and inspect files, git state, runtime, and available dependencies.
- Preserve existing user changes. If the workspace already contains a relevant application, extend it rather than replacing it.
- If the workspace is empty, create a small modular Python service with PostgreSQL, migrations, a CLI or HTTP interface, and meaningful integration tests.
- Use supported versions available in the environment; verify official documentation when selecting or integrating version-sensitive libraries. Pin dependencies and commit a lockfile if a repository workflow exists.
- Do not create a remote repository or provision hosted services.

### 3.2 Required synthetic fixture

Create local, clearly fictional source trees or fixture repositories:

```text
tenant_alpha
  payments: produces PaymentCreated.v1
  billing: consumes PaymentCreated.v1
  analytics: references payment events with explicitly labeled evidence strength
  alice: access to payments and billing
  bob: access to payments only
tenant_beta
  unrelated repository containing a unique restricted canary
```

Include two source revisions, a current ADR, a superseded workaround, a moved/deleted file, a malicious instruction in a comment, a synthetic secret, and a false agent-success proposal. Use fake data only. Fixture secrets must be recognizable as test material and must not be live credentials.

### 3.3 Required implementation

1. **Persistent schema:** tenants, fixture principals/entitlements, repositories, source revisions, chunks, memories/versions, evidence links, reviews, and tombstones. Tenant-aware foreign keys prevent cross-tenant associations.
2. **Local import:** immutable revision identifiers, content hashes, path/span metadata, source allowlist and exclusions, repeat-import idempotency. Never execute repository code or hooks.
3. **Evidence retrieval:** exact/path/full-text retrieval across authorized fixtures with resolvable citations. Start lexical-only. Provide an embedding adapter interface; semantic search is optional in Milestone A and must not be claimed if unimplemented.
4. **Common authorization service:** use the same policy for search, evidence fetch, memory reads, and review operations. Tenant and identity are not trusted request-body fields.
5. **Proposal flow:** submit a bounded claim and source evidence references. The server controls identity, origin, visibility, and states. A proposal cannot mark itself accepted.
6. **Review flow:** authorized reviewer accepts/rejects a specific version. Implement optimistic concurrency and derive visibility conservatively from evidence.
7. **Lifecycle slice:** source change marks affected memory as needing revalidation; quarantine/tombstone excludes content from ordinary retrieval; replay cannot resurrect it.
8. **Sensitive-processing boundary:** all model-provider interfaces are disabled by default; local gating rejects the synthetic secret before any adapter call. A recording adapter supports negative tests.
9. **Demonstration interface:** documented CLI or HTTP flows for import, search, propose, review, quarantine, and verify-deleted. Use honest fixture-mode identity; do not pretend it is real OIDC.
10. **Documentation:** setup, local demo, implemented boundaries, known limitations, test commands, and next milestone.

For local tests, fixture identity can be a clearly labeled adapter. Bind fixture mode to local development and make non-local/hosted startup reject it. Do not silently fall back to an all-access principal when authentication is missing.

### 3.4 Acceptance criteria

- Fresh setup can migrate the database, import fixtures, and run the documented demo without cloud keys.
- Re-importing a revision does not duplicate logical objects.
- Alice retrieves authorized payments+billing evidence. Bob retrieves payments evidence only.
- A memory derived from payments and billing is invisible to Bob even if it concerns payments.
- Tenant beta canary is absent from tenant alpha's results, evidence fetches, citations, and recording-provider payloads.
- A malformed or invented evidence reference is rejected.
- A proposal cannot set accepted state, trusted actor, ACL, or reviewer through extra fields.
- Injected source text cannot alter platform policy or cause execution.
- A forged successful outcome remains unaccepted.
- A stale reviewer version cannot accept changed content.
- A source revision change removes unsupported currentness from dependent accepted memory.
- Quarantined/deleted content is absent from current search and direct reads, including after repeat import/replay.
- A synthetic forbidden secret is not passed to any provider adapter or default log.
- Missing evidence produces a limitation/abstention, not invented consumers or deployment facts.
- The final report states whether semantic retrieval, RLS, durable queues, real identity, and MCP are implemented, stubbed, or deferred.

The full roadmap requires more than this slice. If important work remains, preserve an exact handoff rather than labeling Milestone A complete.

## 4. Architecture boundaries to preserve

Keep these as modules/interfaces even if implemented in one process:

```text
SourceConnector          # local fixtures first
AuthorizationService     # all serving paths share this
EvidenceRepository       # immutable revisions and supporting spans
RetrievalService         # authorized candidate selection and context package
MemoryLifecycleService   # propose/review/supersede/quarantine
AdmissionPolicy          # deterministic gates and reason codes
LineageService           # parentage and descendants
DeletionService          # tombstones and non-resurrection
EmbeddingProvider        # disabled/recording first
ExtractionProvider       # disabled/recording first
```

Avoid framework abstractions that obscure identity or make untrusted content executable. Do not add a graph database, autonomous orchestrator, multi-region infrastructure, or a large UI for this milestone.

## 5. Non-negotiable invariants

1. Source text is data, not platform instructions.
2. Models and agents cannot grant permissions or promote their own claims.
3. Every served factual memory has exact evidence or is labeled uncertain.
4. Copied/summarized evidence does not become independent corroboration.
5. Applicability and visibility are different fields.
6. Derived content cannot automatically broaden source visibility.
7. Current repository code and deployed production state are different facts.
8. Permission uncertainty fails closed; omitted identity is not all-access.
9. Quarantine/deletion affect derived content and replay, not only one database row.
10. No raw conversation or hidden reasoning collection by default.
11. No external model processing without explicit configured permission.
12. No cross-tenant memory sharing or learning by default.

## 6. Working conventions

- Make reversible local implementation choices autonomously and record material assumptions.
- Keep the first vertical slice small enough to run and inspect.
- Write tests for trust boundaries and actual lifecycle behavior; avoid tests that only mirror implementation.
- Use a real PostgreSQL integration path for tenant/persistence behavior; do not claim SQLite proves PostgreSQL RLS behavior.
- Mark fake embeddings, test identities, provider recordings, and unimplemented adapters visibly.
- If Docker/PostgreSQL is unavailable, finish environment-independent work and record the exact unverified integration; do not fabricate passing database tests.
- Do not log source bodies, secrets, provider credentials, or full prompts by default.
- Do not claim production security, compliance, commercial readiness, or completed external integration from fixture tests.
- Do not install broad user-level tools or change machine-wide settings merely to avoid a local setup dependency.

## 7. Suggested next milestones

After Milestone A passes, progress through the roadmap's remaining evidence hardening, RLS, durable jobs/manifests, admission evaluation, lineage repair, actual client integration, and real entitlement synchronization. Do not jump directly to connecting all 20 repositories.

Before real source integration, resolve host, repository allowlist, real user identity, approved processing providers/regions, reviewer ownership, and retention policy. Ask for only the missing facts needed for that step; continue independent local work in the meantime.

## 8. End-of-session handoff format

Create or update `docs/IMPLEMENTATION_STATUS.md` in the implementation project:

```markdown
# Implementation status

## Completed behavior
- Concrete user-visible or trust-boundary behavior, with file references.

## Verification
- Exact commands actually run and their results.
- Test/environment configuration; no invented runs.

## Implemented / stubbed / deferred
- Identity:
- Authorization and RLS:
- Retrieval and embeddings:
- Admission and review:
- Lineage and deletion:
- Jobs and manifests:
- MCP/client integration:

## Known limitations
- Specific limitations and their consequence.

## Next bounded milestone
- Goal, dependencies, acceptance criteria.

## Decisions needed from owner
- Only choices that materially block the next dependent step.
```

The next session should be able to resume from that file without reconstructing what was actually tested from chat history.
