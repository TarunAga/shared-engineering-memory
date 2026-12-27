export const BUILD_PLAN = {
  "updatedAt": "2026-12-27",
  "release": "fixture-context-budget-and-processing-handshake",
  "scope": "Fixture MCP initialization declares the synthetic disclosure ceiling, and the context budget can use an optional pinned tokenizer while preserving complete items and citations.",
  "nextTask": "E-015",
  "testCount": 183,
  "phases": [
    {
      "id": "F",
      "title": "Authorized evidence foundation",
      "gate": "Synthetic retrieval respects tenant, source visibility and currentness."
    },
    {
      "id": "P",
      "title": "Untrusted memory proposals",
      "gate": "Agents can submit candidates, but cannot approve or retrieve them as knowledge."
    },
    {
      "id": "R",
      "title": "Independent review and versioned memory",
      "gate": "Only an authorized independent reviewer can promote an exact evidence-backed version."
    },
    {
      "id": "L",
      "title": "Trusted retrieval and lifecycle",
      "gate": "Only active, current, permitted and reviewed memory can enter context."
    },
    {
      "id": "I",
      "title": "Real identity and controlled ingestion",
      "gate": "One explicitly selected repository can be ingested within a declared customer boundary."
    },
    {
      "id": "E",
      "title": "Local embeddings and hybrid retrieval",
      "gate": "Semantic retrieval improves relevance without weakening access or disclosure controls."
    },
    {
      "id": "C",
      "title": "Codex and OpenCode workflows",
      "gate": "Real sessions can use reviewed knowledge within explicitly verified processing boundaries."
    },
    {
      "id": "G",
      "title": "Evidence-backed knowledge graph",
      "gate": "Links have explicit meaning, evidence, versions and inherited visibility."
    },
    {
      "id": "D",
      "title": "Dreaming: bounded background consolidation",
      "gate": "Background jobs propose useful connections; they never grant access or approve their own outputs."
    },
    {
      "id": "O",
      "title": "Operational reliability and private pilot",
      "gate": "The reviewed-memory loop operates predictably for a real customer-controlled installation."
    },
    {
      "id": "B",
      "title": "Commercial validation",
      "gate": "Commercial claims follow measured customer value and verified deployment capabilities."
    }
  ],
  "tasks": [
    {
      "id": "F-001",
      "phase": "F",
      "title": "Dedicated fixture configuration",
      "acceptance": "Startup refuses production mode and non-fixture database targets.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/policy.test.ts"
    },
    {
      "id": "F-002",
      "phase": "F",
      "title": "Non-bypass serving role",
      "acceptance": "Actual PostgreSQL role has neither superuser nor BYPASSRLS.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-003",
      "phase": "F",
      "title": "Transaction-scoped identity",
      "acceptance": "Pooled connections lose identity after commit and rollback.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-004",
      "phase": "F",
      "title": "Repository access predicate",
      "acceptance": "A principal sees only explicitly granted repositories.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-005",
      "phase": "F",
      "title": "Tenant isolation",
      "acceptance": "A beta canary is unavailable to alpha through SQL, HTTP and MCP.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-006",
      "phase": "F",
      "title": "Revision citations",
      "acceptance": "Every evidence result includes revision, lines and SHA-256.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-007",
      "phase": "F",
      "title": "Current-source filtering",
      "acceptance": "Superseded revisions cannot be retrieved by ID.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-008",
      "phase": "F",
      "title": "Idempotent fixture import",
      "acceptance": "Repeated imports do not duplicate evidence or rewind heads.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-009",
      "phase": "F",
      "title": "Source tombstones",
      "acceptance": "Reimport cannot restore a tombstoned source.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-010",
      "phase": "F",
      "title": "Fixture content screening",
      "acceptance": "Known test secrets and instruction attacks have bodies withheld.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/policy.test.ts"
    },
    {
      "id": "F-011",
      "phase": "F",
      "title": "Lexical search baseline",
      "acceptance": "Full-text and literal matching operate only on authorized evidence.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-012",
      "phase": "F",
      "title": "Safe HTTP errors",
      "acceptance": "Hidden and absent evidence share a non-disclosing response.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-013",
      "phase": "F",
      "title": "Read-only MCP retrieval",
      "acceptance": "Two real stdio clients retain separate identities.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/evidence.test.ts"
    },
    {
      "id": "F-014",
      "phase": "F",
      "title": "Isolated disclosure policy",
      "acceptance": "External-model destinations are denied before transport.",
      "status": "done",
      "dependsOn": [],
      "evidence": "tests/policy.test.ts"
    },
    {
      "id": "F-015",
      "phase": "F",
      "title": "Client configuration examples",
      "acceptance": "Project-scoped Codex and OpenCode examples avoid global configuration edits.",
      "status": "done",
      "dependsOn": [],
      "evidence": "docs/CLIENT_INTEGRATION.md"
    },
    {
      "id": "P-001",
      "phase": "P",
      "title": "Strict proposal contract",
      "acceptance": "Accept only requestKey, claim and evidenceIds; reject authority fields.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-002",
      "phase": "P",
      "title": "Bound proposal size",
      "acceptance": "Claims have at most 1000 characters and one to eight evidence references.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-003",
      "phase": "P",
      "title": "Reject duplicate references",
      "acceptance": "Repeated evidence IDs fail validation rather than inflate support.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-004",
      "phase": "P",
      "title": "Server-owned identity",
      "acceptance": "HTTP fixture resolver and MCP process supply tenant and proposer.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-005",
      "phase": "P",
      "title": "Evidence admission gate",
      "acceptance": "Every supporting ID must be current, synthetic and readable.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-006",
      "phase": "P",
      "title": "Mixed-source visibility gate",
      "acceptance": "One inaccessible supporting source denies the entire proposal.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-007",
      "phase": "P",
      "title": "Unsafe proposal rejection",
      "acceptance": "Known fixture secrets and instruction attempts are rejected without body persistence.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-008",
      "phase": "P",
      "title": "Immutable proposal table",
      "acceptance": "Serving role cannot update or delete proposal records.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-009",
      "phase": "P",
      "title": "Database admission policy",
      "acceptance": "Direct serving-role SQL cannot insert inaccessible support or a forged proposer.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-010",
      "phase": "P",
      "title": "Author-private candidate reads",
      "acceptance": "Other principals receive the same result as an absent proposal.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-011",
      "phase": "P",
      "title": "Stable retry key",
      "acceptance": "Same request key and payload return one proposal ID.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-012",
      "phase": "P",
      "title": "Conflicting retry rejection",
      "acceptance": "Changed payload with the same key returns conflict.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-013",
      "phase": "P",
      "title": "Concurrent retry test",
      "acceptance": "Parallel identical submissions converge on one row.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-014",
      "phase": "P",
      "title": "Submit HTTP endpoint",
      "acceptance": "POST /v1/proposals/submit creates only pending_review candidates.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-015",
      "phase": "P",
      "title": "Read-own HTTP endpoint",
      "acceptance": "POST /v1/proposals/get returns only currently visible own candidates.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-016",
      "phase": "P",
      "title": "Propose MCP tool",
      "acceptance": "A real MCP session can submit a pending candidate.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-017",
      "phase": "P",
      "title": "No agent approval capability",
      "acceptance": "MCP exposes no review, approval or promotion tool.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-018",
      "phase": "P",
      "title": "No proposal retrieval leakage",
      "acceptance": "A unique proposed claim is absent from context search.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-019",
      "phase": "P",
      "title": "Permission-change recheck",
      "acceptance": "Revoking evidence access hides an existing proposal and denies replay.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "P-020",
      "phase": "P",
      "title": "Source-change recheck",
      "acceptance": "Tombstones and new revisions hide candidates tied to old support.",
      "status": "done",
      "dependsOn": [
        "F-015"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "R-001",
      "phase": "R",
      "title": "Memory state transition specification",
      "acceptance": "Document allowed transitions and disallowed transitions before adding writes.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "docs/REVIEW_LIFECYCLE.md"
    },
    {
      "id": "R-002",
      "phase": "R",
      "title": "Authoritative reviewer grants",
      "acceptance": "Store review grants outside agent input and scope them to repositories.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-003",
      "phase": "R",
      "title": "Separate review capability",
      "acceptance": "Agent proposal credentials alone cannot call the review operation.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-004",
      "phase": "R",
      "title": "Independent actor requirement",
      "acceptance": "The proposer cannot approve the same candidate through any endpoint.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-005",
      "phase": "R",
      "title": "Cross-repository review authority",
      "acceptance": "Reviewer must cover every source required by a candidate.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-006",
      "phase": "R",
      "title": "Immutable memory version schema",
      "acceptance": "Each promoted version preserves claim, scope and supporting revision hashes.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-007",
      "phase": "R",
      "title": "Review snapshot digest",
      "acceptance": "Bind a decision to the exact claim and evidence inspected.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-008",
      "phase": "R",
      "title": "Optimistic review precondition",
      "acceptance": "Changed evidence or candidate version makes an old review fail.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-009",
      "phase": "R",
      "title": "Evidence entailment checklist",
      "acceptance": "Reviewer records why the cited lines support the claim; presence alone is insufficient.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-010",
      "phase": "R",
      "title": "Reject with reason",
      "acceptance": "A rejection records a bounded reason without adding retrievable knowledge.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-011",
      "phase": "R",
      "title": "Approve transaction",
      "acceptance": "Promotion and its audit event commit atomically exactly once.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-012",
      "phase": "R",
      "title": "Review race test",
      "acceptance": "Concurrent contradictory decisions cannot create two active versions.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-013",
      "phase": "R",
      "title": "Applicability fields",
      "acceptance": "Store repository, branch or revision applicability without claiming deployment state.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-014",
      "phase": "R",
      "title": "Correction by new version",
      "acceptance": "An accepted claim is corrected through supersession rather than silent overwrite.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-015",
      "phase": "R",
      "title": "Review expiry",
      "acceptance": "An unreviewed candidate can expire without silently entering retrieval.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "R-016",
      "phase": "R",
      "title": "Review lifecycle adversarial suite",
      "acceptance": "Exercise self-review, revoked reviewer, stale digest and replay failures.",
      "status": "done",
      "dependsOn": [
        "P-020"
      ],
      "evidence": "tests/review.test.ts"
    },
    {
      "id": "L-001",
      "phase": "L",
      "title": "Typed retrieval result",
      "acceptance": "Source evidence and reviewed memory use distinct response kinds.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-002",
      "phase": "L",
      "title": "Accepted-only query",
      "acceptance": "Pending and rejected candidates never enter memory search.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-003",
      "phase": "L",
      "title": "Support visibility intersection",
      "acceptance": "Requester must read every supporting source before any derived claim is returned.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-004",
      "phase": "L",
      "title": "Direct-read parity",
      "acceptance": "Get-by-ID enforces the same policy as search.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-005",
      "phase": "L",
      "title": "Citation expansion",
      "acceptance": "Return original supporting paths, revisions and line spans for a memory.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-006",
      "phase": "L",
      "title": "Source invalidation mapping",
      "acceptance": "Source changes identify every dependent memory version.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-007",
      "phase": "L",
      "title": "Needs-revalidation state",
      "acceptance": "Changed source evidence removes memory from trusted retrieval immediately.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-008",
      "phase": "L",
      "title": "Revalidation review",
      "acceptance": "Reactivation requires a new evidence snapshot and authorized decision.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-009",
      "phase": "L",
      "title": "Conflict representation",
      "acceptance": "Disagreeing supported claims remain explicit rather than being silently merged.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-010",
      "phase": "L",
      "title": "Quarantine operation",
      "acceptance": "A permitted operator can immediately suppress unsafe knowledge and its derivatives.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-011",
      "phase": "L",
      "title": "Logical deletion tombstone",
      "acceptance": "Deleted memory cannot be revived by candidate or job replay.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-012",
      "phase": "L",
      "title": "Retention purge worker",
      "acceptance": "Owner-configured retention batch erases eligible payloads and preserves minimal audit records. Disabled without retention configuration.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "docs/TRUSTED_RETRIEVAL.md"
    },
    {
      "id": "L-013",
      "phase": "L",
      "title": "Deletion propagation test",
      "acceptance": "Search and direct reads suppress deleted versions and known descendants. Cache and graph propagation are future integration gates.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-014",
      "phase": "L",
      "title": "Freshness and coverage response",
      "acceptance": "Report repository coverage and revision applicability, disclose unknown deployment state and abstain when there are no eligible results.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-015",
      "phase": "L",
      "title": "Bounded context packing",
      "acceptance": "Enforce a serialized UTF-8 byte budget while keeping complete results and citations.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "L-016",
      "phase": "L",
      "title": "Feedback report endpoint",
      "acceptance": "Agents can flag an issue without granting themselves review authority.",
      "status": "done",
      "dependsOn": [
        "R-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "I-001",
      "phase": "I",
      "title": "Verified HTTP identity adapter",
      "acceptance": "Validate API access tokens and map the verified subject to an enrolled user and tenant. Reject invalid credentials and fixture-header fallback.",
      "status": "done",
      "dependsOn": [
        "L-016"
      ],
      "evidence": "tests/http-identity.test.ts"
    },
    {
      "id": "I-002",
      "phase": "I",
      "title": "Repository entitlement adapter",
      "acceptance": "Use a GitHub user token to obtain an allowlisted, tenant-scoped repository decision. Prove source and reviewed-memory access with simulated GitHub responses.",
      "status": "done",
      "dependsOn": [
        "I-001"
      ],
      "evidence": "tests/http-identity.test.ts"
    },
    {
      "id": "I-003",
      "phase": "I",
      "title": "Revocation behavior contract",
      "acceptance": "Document next-read guarantees, cache limits and in-flight request semantics.",
      "status": "done",
      "dependsOn": [
        "I-002"
      ],
      "evidence": "tests/http-identity.test.ts"
    },
    {
      "id": "I-004",
      "phase": "I",
      "title": "Repository opt-in manifest",
      "acceptance": "Only explicitly enabled tenant and repository pairs can pass the ingestion start gate. Prove denial before checkout access.",
      "status": "done",
      "dependsOn": [
        "I-003"
      ],
      "evidence": "tests/repository-opt-in.test.ts"
    },
    {
      "id": "I-005",
      "phase": "I",
      "title": "Path allowlist",
      "acceptance": "Read only committed regular blobs selected by literal owner include rules.",
      "status": "done",
      "dependsOn": [
        "I-004"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-006",
      "phase": "I",
      "title": "Ignore and secret exclusions",
      "acceptance": "Apply owner exclusions and default sensitive-path exclusions before opening blobs.",
      "status": "done",
      "dependsOn": [
        "I-005"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-007",
      "phase": "I",
      "title": "Symlink containment",
      "acceptance": "Reject Git symlink and submodule tree entries without following them.",
      "status": "done",
      "dependsOn": [
        "I-005"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-008",
      "phase": "I",
      "title": "File type and size limits",
      "acceptance": "Skip binary, excluded, generated and oversized files with safe reason codes.",
      "status": "done",
      "dependsOn": [
        "I-006",
        "I-007"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-009",
      "phase": "I",
      "title": "Revision identity capture",
      "acceptance": "Record Git commit, file and chunk SHA-256, source path and exact line ranges.",
      "status": "done",
      "dependsOn": [
        "I-008"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-010",
      "phase": "I",
      "title": "Deterministic chunking",
      "acceptance": "Produce stable, bounded line chunks and IDs for an identical commit and policy.",
      "status": "done",
      "dependsOn": [
        "I-009"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-011",
      "phase": "I",
      "title": "Incremental change detection",
      "acceptance": "Open only changed eligible blobs, preserve unchanged citations and deactivate removed evidence atomically.",
      "status": "done",
      "dependsOn": [
        "I-010"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-012",
      "phase": "I",
      "title": "Classifier interface",
      "acceptance": "Screen whole files through a versioned classifier interface before chunking.",
      "status": "done",
      "dependsOn": [
        "I-008"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-013",
      "phase": "I",
      "title": "Quarantine intake",
      "acceptance": "Withhold suspicious fixture bodies and provide owner-only quarantine metadata.",
      "status": "done",
      "dependsOn": [
        "I-012"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-014",
      "phase": "I",
      "title": "Webhook authentication",
      "acceptance": "Fixture HTTP intake rejects unsigned, altered, replayed and wrong-installation deliveries before recording metadata.",
      "status": "done",
      "dependsOn": [
        "I-004"
      ],
      "evidence": "tests/fixture-webhook.test.ts"
    },
    {
      "id": "I-015",
      "phase": "I",
      "title": "Ingestion idempotency",
      "acceptance": "Reject stale or divergent commits and avoid duplicate writes when replaying an already imported snapshot.",
      "status": "done",
      "dependsOn": [
        "I-011"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-016",
      "phase": "I",
      "title": "End-to-end repository fixture",
      "acceptance": "Prove Git-to-PostgreSQL import, permissions, revision changes, deletion and replay with a synthetic Git repository.",
      "status": "done",
      "dependsOn": [
        "I-013",
        "I-014",
        "I-015"
      ],
      "evidence": "tests/fixture-ingestion.test.ts"
    },
    {
      "id": "I-017",
      "phase": "I",
      "title": "Validate the pilot identity provider and signing-key rotation",
      "acceptance": "Verify real Auth0 and Microsoft Entra API tokens, client enrollment removal and signing-key rotation in the approved pilot environments.",
      "status": "planned",
      "dependsOn": [
        "I-001",
        "I-003",
        "I-019"
      ],
      "evidence": ""
    },
    {
      "id": "I-018",
      "phase": "I",
      "title": "Validate live GitHub user consent and token refresh",
      "acceptance": "Provision the approved pilot GitHub App, validate live user-scoped access and signed deliveries on an opted-in private repository, and implement credential refresh and revocation.",
      "status": "planned",
      "dependsOn": [
        "I-002",
        "I-003",
        "I-016"
      ],
      "evidence": ""
    },
    {
      "id": "I-019",
      "phase": "I",
      "title": "Per-tenant Auth0 and Entra client profiles",
      "acceptance": "Serve tenants using separate provider, API audience, public keys, client registrations and enrollment. Reject cross-tenant and cross-provider token substitution.",
      "status": "done",
      "dependsOn": [
        "I-001"
      ],
      "evidence": "tests/tenant-identity.test.ts"
    },
    {
      "id": "E-001",
      "phase": "E",
      "title": "Retrieval evaluation set",
      "acceptance": "Create held-out engineering questions, relevant evidence and abstention labels.",
      "status": "done",
      "dependsOn": [
        "I-016"
      ],
      "evidence": "fixtures/retrieval-eval-v1.json"
    },
    {
      "id": "E-002",
      "phase": "E",
      "title": "Lexical baseline measurement",
      "acceptance": "Measure precision, recall, latency and citation quality before adding vectors.",
      "status": "done",
      "dependsOn": [
        "E-001"
      ],
      "evidence": "docs/LEXICAL_BASELINE.md"
    },
    {
      "id": "E-003",
      "phase": "E",
      "title": "Embedding boundary decision",
      "acceptance": "Choose an explicitly allowed local or customer-controlled inference runtime.",
      "status": "done",
      "dependsOn": [
        "E-002"
      ],
      "evidence": "docs/EMBEDDING_BOUNDARY.md"
    },
    {
      "id": "E-004",
      "phase": "E",
      "title": "Model license and resource review",
      "acceptance": "Record license, RAM, CPU/GPU and supported deployment requirements.",
      "status": "done",
      "dependsOn": [
        "E-003"
      ],
      "evidence": "docs/EMBEDDING_CANDIDATE.md"
    },
    {
      "id": "E-005",
      "phase": "E",
      "title": "Embedding model version identity",
      "acceptance": "Persist model ID, dimension, tokenizer and preprocessing version.",
      "status": "done",
      "dependsOn": [
        "E-004"
      ],
      "evidence": "src/embedding-model.ts"
    },
    {
      "id": "E-006",
      "phase": "E",
      "title": "Bounded embedding input",
      "acceptance": "Embed only approved evidence or reviewed memory, never quarantined raw intake.",
      "status": "done",
      "dependsOn": [
        "E-005"
      ],
      "evidence": "src/embedding-input.ts"
    },
    {
      "id": "E-007",
      "phase": "E",
      "title": "Vector schema and index migration",
      "acceptance": "Keep tenant, classification and evidence version attached to each vector.",
      "status": "done",
      "dependsOn": [
        "E-005"
      ],
      "evidence": "migrations/008_embedding_vectors.sql"
    },
    {
      "id": "E-008",
      "phase": "E",
      "title": "Idempotent embedding job",
      "acceptance": "Content and model fingerprint prevent duplicate work.",
      "status": "done",
      "dependsOn": [
        "E-006",
        "E-007"
      ],
      "evidence": "src/embedding-jobs.ts"
    },
    {
      "id": "E-009",
      "phase": "E",
      "title": "Model migration and backfill",
      "acceptance": "Old and new vector spaces cannot be silently mixed.",
      "status": "done",
      "dependsOn": [
        "E-008"
      ],
      "evidence": "tests/embedding-jobs.test.ts"
    },
    {
      "id": "E-010",
      "phase": "E",
      "title": "Authorized vector search",
      "acceptance": "Eligibility is enforced before candidate exposure; no hidden IDs or counts leak.",
      "status": "done",
      "dependsOn": [
        "E-007"
      ],
      "evidence": "src/embedding-jobs.ts"
    },
    {
      "id": "E-011",
      "phase": "E",
      "title": "Hybrid fusion",
      "acceptance": "Combine lexical and vector ranks against the held-out baseline.",
      "status": "done",
      "dependsOn": [
        "E-010"
      ],
      "evidence": "docs/VECTOR_EXPERIMENT.md"
    },
    {
      "id": "E-012",
      "phase": "E",
      "title": "Reranker boundary",
      "acceptance": "Reranking uses only content permitted for that processing destination.",
      "status": "done",
      "dependsOn": [
        "E-010"
      ],
      "evidence": "src/rerank-policy.ts"
    },
    {
      "id": "E-013",
      "phase": "E",
      "title": "Deletion and revocation propagation",
      "acceptance": "Vectors and intermediate results cannot revive suppressed content.",
      "status": "done",
      "dependsOn": [
        "E-008",
        "E-010"
      ],
      "evidence": "tests/embedding-jobs.test.ts"
    },
    {
      "id": "E-014",
      "phase": "E",
      "title": "Embedding failure fallback",
      "acceptance": "Provider failure leaves an authorized lexical path and explicit limitations.",
      "status": "done",
      "dependsOn": [
        "E-011"
      ],
      "evidence": "tests/hybrid-ranking.test.ts"
    },
    {
      "id": "E-015",
      "phase": "E",
      "title": "Hybrid release gate",
      "acceptance": "Adopt semantic search only after quality, isolation and latency checks pass.",
      "status": "planned",
      "dependsOn": [
        "E-009",
        "E-012",
        "E-013",
        "E-014"
      ],
      "evidence": "docs/HYBRID_RELEASE_GATE.md"
    },
    {
      "id": "E-016",
      "phase": "E",
      "title": "Model-specific token budget adapters",
      "acceptance": "Use the selected model tokenizer to enforce a context token budget while preserving full claims and citations. Keep the portable byte limit as fallback.",
      "status": "done",
      "dependsOn": [
        "L-015"
      ],
      "evidence": "scripts/evaluate-context-budget.ts"
    },
    {
      "id": "C-001",
      "phase": "C",
      "title": "Client capability matrix",
      "acceptance": "Record supported versions, config formats and actual tested behavior.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "docs/CLIENT_INTEGRATION.md"
    },
    {
      "id": "C-002",
      "phase": "C",
      "title": "Processing-boundary handshake",
      "acceptance": "Server knows whether client context may leave the customer environment.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "tests/mcp-processing-boundary.test.ts"
    },
    {
      "id": "C-003",
      "phase": "C",
      "title": "Disclosure authorization gate",
      "acceptance": "Local transport alone never authorizes source-bearing tool output.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "C-004",
      "phase": "C",
      "title": "Read-only onboarding default",
      "acceptance": "New clients begin without proposal or administrative capabilities.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "C-005",
      "phase": "C",
      "title": "Proposal opt-in control",
      "acceptance": "Owner grants bounded proposal capability separately from retrieval.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "C-006",
      "phase": "C",
      "title": "Client token lifecycle",
      "acceptance": "Issue, rotate and revoke narrowly scoped client credentials.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "C-007",
      "phase": "C",
      "title": "Codex real-session fixture",
      "acceptance": "A real permitted session retrieves evidence and submits an untrusted candidate.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "docs/LOCAL_MEMORY_DEMO.md"
    },
    {
      "id": "C-008",
      "phase": "C",
      "title": "OpenCode real-session fixture",
      "acceptance": "Repeat the same workflow with a documented supported version.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "scripts/rehearse-opencode.ts"
    },
    {
      "id": "C-009",
      "phase": "C",
      "title": "Structured citation presentation",
      "acceptance": "Clients retain original evidence citations in answers.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "tests/memory.test.ts"
    },
    {
      "id": "C-010",
      "phase": "C",
      "title": "Session capture minimization",
      "acceptance": "Capture selected durable observations rather than entire transcripts by default.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "scripts/capture-observation.ts"
    },
    {
      "id": "C-011",
      "phase": "C",
      "title": "Session-local scratch memory",
      "acceptance": "Temporary observations expire unless deliberately proposed.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "tests/session-scratch.test.ts"
    },
    {
      "id": "C-012",
      "phase": "C",
      "title": "Hostile tool result test",
      "acceptance": "Repository content cannot override memory policy or trigger privileged writes.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "C-013",
      "phase": "C",
      "title": "Client disconnect recovery",
      "acceptance": "Retries do not duplicate proposals or keep leaked identity state.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "C-014",
      "phase": "C",
      "title": "Integration troubleshooting guide",
      "acceptance": "Document startup, permissions, abstention and boundary-denial behavior.",
      "status": "done",
      "dependsOn": [
        "I-016",
        "L-016"
      ],
      "evidence": "docs/LOCAL_MEMORY_DEMO.md"
    },
    {
      "id": "G-001",
      "phase": "G",
      "title": "Entity identity specification",
      "acceptance": "Separate repositories, services, symbols, contracts, incidents and decisions.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "docs/GRAPH_IDENTITY.md"
    },
    {
      "id": "G-002",
      "phase": "G",
      "title": "Typed relation vocabulary",
      "acceptance": "Define supports, contradicts, supersedes, depends_on and same_entity precisely.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "docs/GRAPH_IDENTITY.md"
    },
    {
      "id": "G-003",
      "phase": "G",
      "title": "Observed versus inferred label",
      "acceptance": "A directly observed dependency is distinct from a model-suggested relationship.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "docs/GRAPH_IDENTITY.md"
    },
    {
      "id": "G-004",
      "phase": "G",
      "title": "Edge version schema",
      "acceptance": "Store source and target versions, evidence IDs, relation type and status.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "migrations/010_graph_edges.sql"
    },
    {
      "id": "G-005",
      "phase": "G",
      "title": "Graph permissions intersection",
      "acceptance": "An edge is visible only if all endpoints and evidence are visible.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/graph-visibility.test.ts"
    },
    {
      "id": "G-006",
      "phase": "G",
      "title": "Deterministic dependency importer",
      "acceptance": "Parse one supported manifest type without model inference.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/dependency-manifest.test.ts"
    },
    {
      "id": "G-007",
      "phase": "G",
      "title": "Contract reference extractor",
      "acceptance": "Capture explicit event or API references with exact citations.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/contract-references.test.ts"
    },
    {
      "id": "G-008",
      "phase": "G",
      "title": "Entity resolution proposals",
      "acceptance": "Ambiguous aliases require review before merging identities.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/graph-aliases.test.ts"
    },
    {
      "id": "G-009",
      "phase": "G",
      "title": "Edge review operation",
      "acceptance": "Only an authorized independent reviewer activates inferred links.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/graph-review.test.ts"
    },
    {
      "id": "G-010",
      "phase": "G",
      "title": "Bounded graph traversal",
      "acceptance": "Enforce hop, node and time limits with policy at each step.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/graph-visibility.test.ts"
    },
    {
      "id": "G-011",
      "phase": "G",
      "title": "Cross-repository query fixture",
      "acceptance": "A question traverses only visible fictional producer and consumer nodes.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "fixtures/graph-dependency-queries-v1.json"
    },
    {
      "id": "G-012",
      "phase": "G",
      "title": "Contradiction edge fixture",
      "acceptance": "Conflicting claims are shown with separate evidence rather than resolved by frequency.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "fixtures/graph-contradiction-v1.json"
    },
    {
      "id": "G-013",
      "phase": "G",
      "title": "Graph invalidation cascade",
      "acceptance": "A stale source suppresses all dependent active edges and summaries.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/graph-visibility.test.ts"
    },
    {
      "id": "G-014",
      "phase": "G",
      "title": "Graph deletion replay test",
      "acceptance": "Replayed extraction cannot revive a tombstoned node or edge.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/graph-visibility.test.ts"
    },
    {
      "id": "G-015",
      "phase": "G",
      "title": "Graph utility baseline",
      "acceptance": "Measure whether links improve answers compared with retrieval alone.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "scripts/evaluate-graph-utility.ts"
    },
    {
      "id": "D-001",
      "phase": "D",
      "title": "Dreaming ADR",
      "acceptance": "Define input, output, authority, budget and prohibited operations.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-002",
      "phase": "D",
      "title": "Tenant-scoped job identity",
      "acceptance": "A worker cannot read another tenant or act as a human reviewer.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-003",
      "phase": "D",
      "title": "Eligible snapshot selector",
      "acceptance": "Select only active reviewed memory and currently permitted evidence.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-004",
      "phase": "D",
      "title": "No raw transcript default",
      "acceptance": "Unreviewed session dumps are excluded from the initial dreaming corpus.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-005",
      "phase": "D",
      "title": "Incremental dirty set",
      "acceptance": "Only changed neighborhoods schedule consolidation work.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-006",
      "phase": "D",
      "title": "Leased job claim",
      "acceptance": "A crashed worker releases or expires a job lease safely.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-007",
      "phase": "D",
      "title": "Stable run fingerprint",
      "acceptance": "Snapshot, prompt, policy and model versions identify one logical run.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-008",
      "phase": "D",
      "title": "Per-tenant compute quota",
      "acceptance": "Enforce time, token, candidate and concurrency limits before work starts.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-009",
      "phase": "D",
      "title": "Local inference adapter",
      "acceptance": "No model call runs until its data-processing boundary is explicitly allowed.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-010",
      "phase": "D",
      "title": "Candidate pair generator",
      "acceptance": "Use scoped entities and retrieval to avoid an unbounded all-pairs scan.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-011",
      "phase": "D",
      "title": "Duplicate-memory proposal",
      "acceptance": "Suggest consolidation while preserving every original version and citation.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-012",
      "phase": "D",
      "title": "Potential contradiction proposal",
      "acceptance": "Surface disagreement with both sides and no automatic truth selection.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-013",
      "phase": "D",
      "title": "Cross-repository relation proposal",
      "acceptance": "Suggest typed relationships with cited supporting source spans.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-014",
      "phase": "D",
      "title": "Missing-knowledge question",
      "acceptance": "Produce a bounded question when evidence is insufficient rather than invent a fact.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-015",
      "phase": "D",
      "title": "Derived lineage record",
      "acceptance": "Every proposed note or edge records all leaf evidence and parent versions.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-016",
      "phase": "D",
      "title": "Cycle and depth guard",
      "acceptance": "Prevent recursive summaries from building unlimited self-support chains.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-017",
      "phase": "D",
      "title": "Independent support accounting",
      "acceptance": "Repeated summaries of one source count as one support origin.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-018",
      "phase": "D",
      "title": "No authority escalation",
      "acceptance": "A worker cannot change ACLs, review grants, policy or accepted memory directly.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-019",
      "phase": "D",
      "title": "Untrusted output validation",
      "acceptance": "Model text is parsed against a strict schema and scanned before candidate storage.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-020",
      "phase": "D",
      "title": "Stale snapshot cancellation",
      "acceptance": "Source change or permission revocation cancels or discards the affected output.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-021",
      "phase": "D",
      "title": "Human review inbox",
      "acceptance": "Reviewers can inspect suggested links, citations and rationale before promotion.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-022",
      "phase": "D",
      "title": "Dry-run diff",
      "acceptance": "A run shows proposed additions and supersessions without changing active knowledge.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-023",
      "phase": "D",
      "title": "Rollback by run",
      "acceptance": "An operator can quarantine every derivative of a specific defective run.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-024",
      "phase": "D",
      "title": "Kill switch",
      "acceptance": "Stop scheduling and cancel permitted in-flight work per tenant.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-025",
      "phase": "D",
      "title": "Poisoning and echo evaluation",
      "acceptance": "Test malicious source, repeated false claims and mutually reinforcing summaries.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-026",
      "phase": "D",
      "title": "Dreaming quality experiment",
      "acceptance": "Compare answer quality with and without reviewed suggestions on held-out tasks.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "D-027",
      "phase": "D",
      "title": "Dreaming release gate",
      "acceptance": "Ship only if utility improves without policy, deletion or contamination regressions.",
      "status": "planned",
      "dependsOn": [
        "G-015",
        "E-015",
        "O-015"
      ],
      "evidence": ""
    },
    {
      "id": "O-001",
      "phase": "O",
      "title": "Numbered migration ledger",
      "acceptance": "Record migration hashes and reject changed applied migrations.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/migration-ledger.test.ts"
    },
    {
      "id": "O-002",
      "phase": "O",
      "title": "Database backup procedure",
      "acceptance": "Create encrypted customer-controlled backups with documented retention.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "docs/FIXTURE_UPGRADE.md#encrypted-fixture-archive"
    },
    {
      "id": "O-003",
      "phase": "O",
      "title": "Restore drill",
      "acceptance": "Restore a fixture backup and verify tombstones and permissions survive.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "scripts/rehearse-fixture-restore.ts"
    },
    {
      "id": "O-004",
      "phase": "O",
      "title": "Outbox for lifecycle jobs",
      "acceptance": "Commit state changes and scheduled invalidation work atomically.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "migrations/014_fixture_lifecycle_outbox.sql"
    },
    {
      "id": "O-005",
      "phase": "O",
      "title": "Bounded retry and dead-letter handling",
      "acceptance": "Failures retry with backoff and stop after a configured limit.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "scripts/fixture-lifecycle-worker.ts"
    },
    {
      "id": "O-006",
      "phase": "O",
      "title": "Tenant rate limits",
      "acceptance": "Bound reads, proposals and background writes independently.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/fixture-rate.test.ts"
    },
    {
      "id": "O-007",
      "phase": "O",
      "title": "Storage and candidate quotas",
      "acceptance": "A client cannot grow proposal storage without limit.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/proposals.test.ts"
    },
    {
      "id": "O-008",
      "phase": "O",
      "title": "Safe structured telemetry",
      "acceptance": "Logs exclude source text, credentials and hidden cross-tenant identifiers.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/request-telemetry.test.ts"
    },
    {
      "id": "O-009",
      "phase": "O",
      "title": "Audit schema and retention",
      "acceptance": "Record privileged actions with actor, version and reason under scoped access.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "docs/FIXTURE_AUDIT.md"
    },
    {
      "id": "O-010",
      "phase": "O",
      "title": "Health and readiness checks",
      "acceptance": "Readiness covers required DB and worker capabilities without leaking configuration.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "tests/readiness.test.ts"
    },
    {
      "id": "O-011",
      "phase": "O",
      "title": "Service-level objectives",
      "acceptance": "Define measured targets for retrieval latency and invalidation behavior.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "docs/FIXTURE_WORKLOAD.md"
    },
    {
      "id": "O-012",
      "phase": "O",
      "title": "Load test workload",
      "acceptance": "Exercise representative repository counts, concurrency and permission distributions.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "scripts/evaluate-workload.ts"
    },
    {
      "id": "O-013",
      "phase": "O",
      "title": "Upgrade and rollback runbook",
      "acceptance": "Rehearse failed migration and incompatible worker rollback.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "docs/FIXTURE_UPGRADE.md"
    },
    {
      "id": "O-014",
      "phase": "O",
      "title": "Network egress enforcement",
      "acceptance": "A deployment-level deny policy proves prohibited destinations are unreachable.",
      "status": "planned",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": ""
    },
    {
      "id": "O-015",
      "phase": "O",
      "title": "Threat model review",
      "acceptance": "Review tenant escape, poisoning, privileged writes, model egress and deletion.",
      "status": "done",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "docs/FIXTURE_THREAT_REVIEW.md"
    },
    {
      "id": "O-016",
      "phase": "O",
      "title": "Pilot onboarding and exit criteria",
      "acceptance": "An opt-in pilot has a named owner, data boundary and measurable success conditions.",
      "status": "planned",
      "dependsOn": [
        "L-016",
        "I-016"
      ],
      "evidence": "docs/PILOT_REHEARSAL.md"
    },
    {
      "id": "B-001",
      "phase": "B",
      "title": "Target customer hypothesis",
      "acceptance": "Write one buyer, one user and one painful repeated engineering workflow.",
      "status": "planned",
      "dependsOn": [
        "O-016"
      ],
      "evidence": ""
    },
    {
      "id": "B-002",
      "phase": "B",
      "title": "Customer discovery questions",
      "acceptance": "Test workflow and boundary assumptions without presenting unbuilt features as shipped.",
      "status": "planned",
      "dependsOn": [
        "O-016"
      ],
      "evidence": ""
    },
    {
      "id": "B-003",
      "phase": "B",
      "title": "Pilot value measurement",
      "acceptance": "Measure repeated investigation time and citation-supported answer usefulness.",
      "status": "planned",
      "dependsOn": [
        "O-016"
      ],
      "evidence": ""
    },
    {
      "id": "B-004",
      "phase": "B",
      "title": "Packaging options",
      "acceptance": "Compare customer-hosted and managed deployment costs and operational responsibility.",
      "status": "planned",
      "dependsOn": [
        "O-016"
      ],
      "evidence": ""
    },
    {
      "id": "B-005",
      "phase": "B",
      "title": "Pricing experiment plan",
      "acceptance": "Test willingness to pay against measured usage and saved effort.",
      "status": "planned",
      "dependsOn": [
        "O-016"
      ],
      "evidence": ""
    },
    {
      "id": "B-006",
      "phase": "B",
      "title": "Data handling inventory",
      "acceptance": "Document actual stored data, retention, processors and deletion paths.",
      "status": "planned",
      "dependsOn": [
        "O-016"
      ],
      "evidence": ""
    },
    {
      "id": "B-007",
      "phase": "B",
      "title": "Security questionnaire evidence pack",
      "acceptance": "Link each customer-facing claim to a tested control or mark it unavailable.",
      "status": "planned",
      "dependsOn": [
        "O-016"
      ],
      "evidence": ""
    },
    {
      "id": "B-008",
      "phase": "B",
      "title": "Terms and licensing decision",
      "acceptance": "Choose commercial terms and dependency obligations with appropriate legal review.",
      "status": "planned",
      "dependsOn": [
        "O-016"
      ],
      "evidence": ""
    },
    {
      "id": "B-009",
      "phase": "B",
      "title": "Support and release policy",
      "acceptance": "Define supported versions, response expectations and upgrade commitments.",
      "status": "planned",
      "dependsOn": [
        "O-016"
      ],
      "evidence": ""
    },
    {
      "id": "B-010",
      "phase": "B",
      "title": "Go-to-market release gate",
      "acceptance": "Publish product claims only after pilot, security and reliability evidence exists.",
      "status": "planned",
      "dependsOn": [
        "O-016"
      ],
      "evidence": ""
    }
  ],
  "nextSummary": "Expand frozen evidence holdout coverage and recheck abstention before hybrid serving. Keep the dreaming implementation gate open until E-015 passes.",
  "platformCommit": "4bbebadadf4d08a193c6e030b551f2e3f0dbe36d"
};
