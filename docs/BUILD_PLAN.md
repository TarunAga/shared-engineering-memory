# Build plan: evidence-backed shared memory to dreaming

Updated: 26 December 2026. Owner: solo builder. Stack: TypeScript, NestJS/Fastify, PostgreSQL, MCP. Status is a committed snapshot, not a live issue integration. Browser checkboxes do not change this plan.

## Current slice and next step

The synthetic evidence foundation and untrusted proposal intake are implemented and tested. Proposals are immutable, author-private, evidence-gated and excluded from retrieval. Passing a deterministic screen or citing an existing document does **not** prove a claim is true. Independent review is implemented with exact snapshot fingerprints, reviewer grants, self-review rejection, per-source support attestations, immutable versions, expiry and correction links. Automated semantic entailment is not implemented. Trusted retrieval and lifecycle are implemented for fixtures. I-001 adds provider-neutral verified HTTP identity for fixtures. I-002 adds GitHub-derived repository checks tested with simulated GitHub responses. I-003 documents and tests next-request revocation, provider failure and overlapping requests. I-004 implements the owner-managed repository opt-in gate. I-005 through I-016 complete the synthetic Git ingestion and webhook fixtures. I-019 adds Auth0 and Entra profiles per tenant. I-017 is parked. E-001 and E-002 establish the lexical retrieval benchmark. E-003 records the local embedding boundary. E-004 reviews the candidate model and measures local CPU resource use. E-005 persists the model identity in src/embedding-model.ts. E-006 bounds the embedding input in src/embedding-input.ts. E-007, E-008, E-010 and E-013 cover offline synthetic vector storage, indexing, authorized search and invalidation. C-001 records the client capability matrix. G-001 through G-003 define graph identity, relations and provenance. C-007 verifies the working local Codex demo, from a synthetic proposal through independent browser review and fresh-session citation retrieval. E-009 completes offline fixture cutover and rollback. E-011, E-012 and E-014 add local rank fusion, a rank-only processing boundary and authorized lexical fallback. G-004 stores graph versions and their original citations under owner-only access. E-015 evaluated hybrid abstention on an expanded independent holdout. The later evidence support experiment improved abstention after scope fixes. Coverage and preview scope remain open. G-005 verifies graph visibility across endpoints and citations. G-006 extracts dependency declarations from synthetic package manifests. O-001 records applied migration checksums. G-007 extracts explicit contract references. O-008 adds HTTP telemetry with fixed labels, and O-010 verifies fixture database readiness. C-009 adds structured original citations. C-013 verifies proposal retries after reconnect. C-014 documents local demo troubleshooting. G-010 verifies bounded dependency traversal. C-012 tests that source text conveys no review authority. O-013 rehearses fixture upgrade and rollback. G-011 and G-012 evaluate cross-repository paths and unresolved contradictions. O-003 verifies fixture backup and restore. O-011 defines fixture service objectives. O-012 verifies workload behavior across 20 synthetic repositories. C-010 captures selected observations. G-008 produces alias review candidates. G-014 verifies that replay cannot revive graph links to tombstoned sources.

Live hybrid serving, graph-backed client search, real source ingestion and deployed dreaming remain planned. No external inference is enabled. Storage is local; using a model-backed coding client can still send tool output to that client's model provider. Real content requires explicit processing-boundary authorization.

## What dreaming means for this product

Dreaming is a bounded background process that examines reviewed memory, proposes deduplication, contradictions and new typed links, and sends those candidates through the same independent review gate. It does not retrain model weights or turn frequent guesses into facts. A plausible connection is a hypothesis until the supporting source evidence establishes its meaning.

Example: a payment event decision and a billing incident may suggest a compatibility relationship. The worker must cite the original versions and spans, distinguish observed from inferred relationships, and preserve conflicting evidence. Every reader must be permitted to see **all** endpoints and supporting sources. A summary cannot broaden its sources' audience. Deleted or stale leaf evidence invalidates dependent notes and links.

Flow: permitted evidence -> untrusted proposal -> independent review -> versioned memory -> authorized retrieval -> typed graph -> bounded dreaming -> new untrusted proposals. Dream outputs cannot bypass any earlier gate.

## Proposed implementation boundaries

Keep a modular TypeScript service and PostgreSQL first. Evidence, proposals, review decisions, versioned memories, support references, graph edges and job runs are separate records. Begin with relational joins and lexical retrieval. Add local/customer-controlled embeddings only after a held-out relevance baseline; vectors retain tenant, model version and evidence lineage and are never authority. Add a worker and transactional outbox when background invalidation/consolidation is introduced. Split deployment services only after measured queue or serving bottlenecks justify it.

A dream run records tenant and worker identity, source snapshot, leaf evidence, model/prompt/policy versions, budget, outputs and review decisions. Use incremental neighborhoods, job leases and idempotent fingerprints. Avoid global all-pairs linking. Enforce graph hop/depth limits, distinct evidence-origin counts, cancellation on source/ACL changes, per-tenant quotas, a kill switch and quarantine by run. Inference tools receive no approval or permission-grant capability.

## Filtering and release gates

1. Before persistence: consent/scope, size, path and content classification, secret and instruction screening. Initial fixture checks are narrow examples, not production DLP.
2. Before proposal acceptance: current visible evidence, exact version/hash, applicability, independent reviewer authority and an explicit entailment decision.
3. Before every read: current requester permissions, source status, memory state and processing destination. Search and get-by-ID share rules.
4. Before background inference: approved input snapshot, permitted local processing, bounded compute and no raw transcript default.
5. Before promotion: strict output validation, original citations, contradiction checks, independent review and atomic audit.
6. After change or deletion: suppress derivatives, invalidate indexes/caches/jobs, preserve tombstones, and test replay cannot restore suppressed knowledge.

Evaluation must separate relevance from truth and safety: held-out question quality, useful-link precision, unsupported-claim rate, contradiction detection, permission leakage, poisoning resistance, deletion lag, latency and cost. Research results are hypotheses for our workload, not promised improvements. Keep a no-dreaming baseline and rollback any regression.

## Research basis and trade-offs

Anthropic's [components of agent memory](https://www.anthropic.com/research/components-of-agent-memory) describes offline organization of retained agent context and evaluations of memory representations. [Sleep-time Compute](https://arxiv.org/abs/2504.13171) studies preparing context before later questions; the reported gains depend on the evaluated tasks. Our explicit independent review, source-entitlement intersection and lineage requirements are product design decisions, not claims that either source guarantees safe team memory. Sources checked 7 December 2026.

Start with human approval: it adds friction but lets us evaluate contamination before considering any narrower automation. Revisit approval policies only with evidence and explicit owner configuration. Keep PostgreSQL for graph edges initially: it simplifies transactions and deletion; revisit a separate graph store only after traversal measurements. Quotas, real identity and retention are release blockers before real multi-user data, even where they appear later in this build order.

## Working rules

Each task below has an ID and testable acceptance condition. `done` means verified implementation or a recorded decision with evidence. `planned` means the task is open. Dependencies are minimum milestone prerequisites, not a complete critical-path schedule; tasks within a milestone can be ordered as their design becomes concrete. No invented dates or percentage imply readiness. Add discovered subtasks before starting them, and update code, tests, this plan and the public tracker in the same work session. Public task text contains no customer source or secrets; implementation evidence lives in the private repository.

Total: 184 small tasks, 147 complete in the fixture prototype. Backend check passed 184 tests.

## F: Authorized evidence foundation

Exit gate: Synthetic retrieval respects tenant, source visibility and currentness.

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| F-001 | done | Dedicated fixture configuration | Startup refuses production mode and non-fixture database targets. | None | tests/policy.test.ts |
| F-002 | done | Non-bypass serving role | Actual PostgreSQL role has neither superuser nor BYPASSRLS. | None | tests/evidence.test.ts |
| F-003 | done | Transaction-scoped identity | Pooled connections lose identity after commit and rollback. | None | tests/evidence.test.ts |
| F-004 | done | Repository access predicate | A principal sees only explicitly granted repositories. | None | tests/evidence.test.ts |
| F-005 | done | Tenant isolation | A beta canary is unavailable to alpha through SQL, HTTP and MCP. | None | tests/evidence.test.ts |
| F-006 | done | Revision citations | Every evidence result includes revision, lines and SHA-256. | None | tests/evidence.test.ts |
| F-007 | done | Current-source filtering | Superseded revisions cannot be retrieved by ID. | None | tests/evidence.test.ts |
| F-008 | done | Idempotent fixture import | Repeated imports do not duplicate evidence or rewind heads. | None | tests/evidence.test.ts |
| F-009 | done | Source tombstones | Reimport cannot restore a tombstoned source. | None | tests/evidence.test.ts |
| F-010 | done | Fixture content screening | Known test secrets and instruction attacks have bodies withheld. | None | tests/policy.test.ts |
| F-011 | done | Lexical search baseline | Full-text and literal matching operate only on authorized evidence. | None | tests/evidence.test.ts |
| F-012 | done | Safe HTTP errors | Hidden and absent evidence share a non-disclosing response. | None | tests/evidence.test.ts |
| F-013 | done | Read-only MCP retrieval | Two real stdio clients retain separate identities. | None | tests/evidence.test.ts |
| F-014 | done | Isolated disclosure policy | External-model destinations are denied before transport. | None | tests/policy.test.ts |
| F-015 | done | Client configuration examples | Project-scoped Codex and OpenCode examples avoid global configuration edits. | None | docs/CLIENT_INTEGRATION.md |

## P: Untrusted memory proposals

Exit gate: Agents can submit candidates, but cannot approve or retrieve them as knowledge.

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| P-001 | done | Strict proposal contract | Accept only requestKey, claim and evidenceIds; reject authority fields. | F-015 | tests/proposals.test.ts |
| P-002 | done | Bound proposal size | Claims have at most 1000 characters and one to eight evidence references. | F-015 | tests/proposals.test.ts |
| P-003 | done | Reject duplicate references | Repeated evidence IDs fail validation rather than inflate support. | F-015 | tests/proposals.test.ts |
| P-004 | done | Server-owned identity | HTTP fixture resolver and MCP process supply tenant and proposer. | F-015 | tests/proposals.test.ts |
| P-005 | done | Evidence admission gate | Every supporting ID must be current, synthetic and readable. | F-015 | tests/proposals.test.ts |
| P-006 | done | Mixed-source visibility gate | One inaccessible supporting source denies the entire proposal. | F-015 | tests/proposals.test.ts |
| P-007 | done | Unsafe proposal rejection | Known fixture secrets and instruction attempts are rejected without body persistence. | F-015 | tests/proposals.test.ts |
| P-008 | done | Immutable proposal table | Serving role cannot update or delete proposal records. | F-015 | tests/proposals.test.ts |
| P-009 | done | Database admission policy | Direct serving-role SQL cannot insert inaccessible support or a forged proposer. | F-015 | tests/proposals.test.ts |
| P-010 | done | Author-private candidate reads | Other principals receive the same result as an absent proposal. | F-015 | tests/proposals.test.ts |
| P-011 | done | Stable retry key | Same request key and payload return one proposal ID. | F-015 | tests/proposals.test.ts |
| P-012 | done | Conflicting retry rejection | Changed payload with the same key returns conflict. | F-015 | tests/proposals.test.ts |
| P-013 | done | Concurrent retry test | Parallel identical submissions converge on one row. | F-015 | tests/proposals.test.ts |
| P-014 | done | Submit HTTP endpoint | POST /v1/proposals/submit creates only pending_review candidates. | F-015 | tests/proposals.test.ts |
| P-015 | done | Read-own HTTP endpoint | POST /v1/proposals/get returns only currently visible own candidates. | F-015 | tests/proposals.test.ts |
| P-016 | done | Propose MCP tool | A real MCP session can submit a pending candidate. | F-015 | tests/proposals.test.ts |
| P-017 | done | No agent approval capability | MCP exposes no review, approval or promotion tool. | F-015 | tests/proposals.test.ts |
| P-018 | done | No proposal retrieval leakage | A unique proposed claim is absent from context search. | F-015 | tests/proposals.test.ts |
| P-019 | done | Permission-change recheck | Revoking evidence access hides an existing proposal and denies replay. | F-015 | tests/proposals.test.ts |
| P-020 | done | Source-change recheck | Tombstones and new revisions hide candidates tied to old support. | F-015 | tests/proposals.test.ts |

## R: Independent review and versioned memory

Exit gate: Only an authorized independent reviewer can promote an exact evidence-backed version.

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| R-001 | done | Memory state transition specification | Document allowed transitions and disallowed transitions before adding writes. | P-020 | docs/REVIEW_LIFECYCLE.md |
| R-002 | done | Authoritative reviewer grants | Store review grants outside agent input and scope them to repositories. | P-020 | tests/review.test.ts |
| R-003 | done | Separate review capability | Agent proposal credentials alone cannot call the review operation. | P-020 | tests/review.test.ts |
| R-004 | done | Independent actor requirement | The proposer cannot approve the same candidate through any endpoint. | P-020 | tests/review.test.ts |
| R-005 | done | Cross-repository review authority | Reviewer must cover every source required by a candidate. | P-020 | tests/review.test.ts |
| R-006 | done | Immutable memory version schema | Each promoted version preserves claim, scope and supporting revision hashes. | P-020 | tests/review.test.ts |
| R-007 | done | Review snapshot digest | Bind a decision to the exact claim and evidence inspected. | P-020 | tests/review.test.ts |
| R-008 | done | Optimistic review precondition | Changed evidence or candidate version makes an old review fail. | P-020 | tests/review.test.ts |
| R-009 | done | Evidence entailment checklist | Reviewer records why the cited lines support the claim; presence alone is insufficient. | P-020 | tests/review.test.ts |
| R-010 | done | Reject with reason | A rejection records a bounded reason without adding retrievable knowledge. | P-020 | tests/review.test.ts |
| R-011 | done | Approve transaction | Promotion and its audit event commit atomically exactly once. | P-020 | tests/review.test.ts |
| R-012 | done | Review race test | Concurrent contradictory decisions cannot create two active versions. | P-020 | tests/review.test.ts |
| R-013 | done | Applicability fields | Store repository, branch or revision applicability without claiming deployment state. | P-020 | tests/review.test.ts |
| R-014 | done | Correction by new version | An accepted claim is corrected through supersession rather than silent overwrite. | P-020 | tests/review.test.ts |
| R-015 | done | Review expiry | An unreviewed candidate can expire without silently entering retrieval. | P-020 | tests/review.test.ts |
| R-016 | done | Review lifecycle adversarial suite | Exercise self-review, revoked reviewer, stale digest and replay failures. | P-020 | tests/review.test.ts |

## L: Trusted retrieval and lifecycle

Exit gate: Only active, current, permitted and reviewed memory can enter context.

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| L-001 | done | Typed retrieval result | Source evidence and reviewed memory use distinct response kinds. | R-016 | tests/memory.test.ts |
| L-002 | done | Accepted-only query | Pending and rejected candidates never enter memory search. | R-016 | tests/memory.test.ts |
| L-003 | done | Support visibility intersection | Requester must read every supporting source before any derived claim is returned. | R-016 | tests/memory.test.ts |
| L-004 | done | Direct-read parity | Get-by-ID enforces the same policy as search. | R-016 | tests/memory.test.ts |
| L-005 | done | Citation expansion | Return original supporting paths, revisions and line spans for a memory. | R-016 | tests/memory.test.ts |
| L-006 | done | Source invalidation mapping | Source changes identify every dependent memory version. | R-016 | tests/memory.test.ts |
| L-007 | done | Needs-revalidation state | Changed source evidence removes memory from trusted retrieval immediately. | R-016 | tests/memory.test.ts |
| L-008 | done | Revalidation review | Reactivation requires a new evidence snapshot and authorized decision. | R-016 | tests/memory.test.ts |
| L-009 | done | Conflict representation | Disagreeing supported claims remain explicit rather than being silently merged. | R-016 | tests/memory.test.ts |
| L-010 | done | Quarantine operation | A permitted operator can immediately suppress unsafe knowledge and its derivatives. | R-016 | tests/memory.test.ts |
| L-011 | done | Logical deletion tombstone | Deleted memory cannot be revived by candidate or job replay. | R-016 | tests/memory.test.ts |
| L-012 | done | Retention purge worker | Owner-configured retention batch erases eligible payloads and preserves minimal audit records. Disabled without retention configuration. | R-016 | docs/TRUSTED_RETRIEVAL.md |
| L-013 | done | Deletion propagation test | Search and direct reads suppress deleted versions and known descendants. Cache and graph propagation are future integration gates. | R-016 | tests/memory.test.ts |
| L-014 | done | Freshness and coverage response | Report repository coverage and revision applicability, disclose unknown deployment state and abstain when there are no eligible results. | R-016 | tests/memory.test.ts |
| L-015 | done | Bounded context packing | Enforce a serialized UTF-8 byte budget while keeping complete results and citations. | R-016 | tests/memory.test.ts |
| L-016 | done | Feedback report endpoint | Agents can flag an issue without granting themselves review authority. | R-016 | tests/memory.test.ts |

## I: Real identity and controlled ingestion

Exit gate: One explicitly selected repository can be ingested within a declared customer boundary.

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| I-001 | done | Verified HTTP identity adapter | Validate API access tokens and map the verified subject to an enrolled user and tenant. Reject invalid credentials and fixture-header fallback. | L-016 | tests/http-identity.test.ts |
| I-002 | done | Repository entitlement adapter | Use a GitHub user token to obtain an allowlisted, tenant-scoped repository decision. Prove source and reviewed-memory access with simulated GitHub responses. | I-001 | tests/http-identity.test.ts |
| I-003 | done | Revocation behavior contract | Document next-read guarantees, cache limits and in-flight request semantics. | I-002 | tests/http-identity.test.ts |
| I-004 | done | Repository opt-in manifest | Only explicitly enabled tenant and repository pairs can pass the ingestion start gate. Prove denial before checkout access. | I-003 | tests/repository-opt-in.test.ts |
| I-005 | done | Path allowlist | Read only committed regular blobs selected by literal owner include rules. | I-004 | tests/fixture-ingestion.test.ts |
| I-006 | done | Ignore and secret exclusions | Apply owner exclusions and default sensitive-path exclusions before opening blobs. | I-005 | tests/fixture-ingestion.test.ts |
| I-007 | done | Symlink containment | Reject Git symlink and submodule tree entries without following them. | I-005 | tests/fixture-ingestion.test.ts |
| I-008 | done | File type and size limits | Skip binary, excluded, generated and oversized files with safe reason codes. | I-006, I-007 | tests/fixture-ingestion.test.ts |
| I-009 | done | Revision identity capture | Record Git commit, file and chunk SHA-256, source path and exact line ranges. | I-008 | tests/fixture-ingestion.test.ts |
| I-010 | done | Deterministic chunking | Produce stable, bounded line chunks and IDs for an identical commit and policy. | I-009 | tests/fixture-ingestion.test.ts |
| I-011 | done | Incremental change detection | Open only changed eligible blobs, preserve unchanged citations and deactivate removed evidence atomically. | I-010 | tests/fixture-ingestion.test.ts |
| I-012 | done | Classifier interface | Screen whole files through a versioned classifier interface before chunking. | I-008 | tests/fixture-ingestion.test.ts |
| I-013 | done | Quarantine intake | Withhold suspicious fixture bodies and provide owner-only quarantine metadata. | I-012 | tests/fixture-ingestion.test.ts |
| I-014 | done | Webhook authentication | Fixture HTTP intake rejects unsigned, altered, replayed and wrong-installation deliveries before recording metadata. | I-004 | tests/fixture-webhook.test.ts |
| I-015 | done | Ingestion idempotency | Reject stale or divergent commits and avoid duplicate writes when replaying an already imported snapshot. | I-011 | tests/fixture-ingestion.test.ts |
| I-016 | done | End-to-end repository fixture | Prove Git-to-PostgreSQL import, permissions, revision changes, deletion and replay with a synthetic Git repository. | I-013, I-014, I-015 | tests/fixture-ingestion.test.ts |
| I-017 | planned | Validate the pilot identity provider and signing-key rotation | Verify real Auth0 and Microsoft Entra API tokens, client enrollment removal and signing-key rotation in the approved pilot environments. | I-001, I-003, I-019 | Not implemented |
| I-018 | planned | Validate live GitHub user consent and token refresh | Provision the approved pilot GitHub App, validate live user-scoped access and signed deliveries on an opted-in private repository, and implement credential refresh and revocation. | I-002, I-003, I-016 | Not implemented |
| I-019 | done | Per-tenant Auth0 and Entra client profiles | Serve tenants using separate provider, API audience, public keys, client registrations and enrollment. Reject cross-tenant and cross-provider token substitution. | I-001 | tests/tenant-identity.test.ts |

## E: Local embeddings and hybrid retrieval

Exit gate: Semantic retrieval improves relevance without weakening access or disclosure controls.

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| E-001 | done | Retrieval evaluation set | Create held-out engineering questions, relevant evidence and abstention labels. | I-016 | fixtures/retrieval-eval-v1.json |
| E-002 | done | Lexical baseline measurement | Measure precision, recall, latency and citation quality before adding vectors. | E-001 | docs/LEXICAL_BASELINE.md |
| E-003 | done | Embedding boundary decision | Choose an explicitly allowed local or customer-controlled inference runtime. | E-002 | docs/EMBEDDING_BOUNDARY.md |
| E-004 | done | Model license and resource review | Record license, RAM, CPU/GPU and supported deployment requirements. | E-003 | docs/EMBEDDING_CANDIDATE.md |
| E-005 | done | Embedding model version identity | Persist model ID, dimension, tokenizer and preprocessing version. | E-004 | src/embedding-model.ts |
| E-006 | done | Bounded embedding input | Embed only approved evidence or reviewed memory, never quarantined raw intake. | E-005 | src/embedding-input.ts |
| E-007 | done | Vector schema and index migration | Keep tenant, classification and evidence version attached to each vector. | E-005 | migrations/008_embedding_vectors.sql |
| E-008 | done | Idempotent embedding job | Content and model fingerprint prevent duplicate work. | E-006, E-007 | src/embedding-jobs.ts |
| E-009 | done | Model migration and backfill | Old and new vector spaces cannot be silently mixed. | E-008 | tests/embedding-jobs.test.ts |
| E-010 | done | Authorized vector search | Eligibility is enforced before candidate exposure; no hidden IDs or counts leak. | E-007 | src/embedding-jobs.ts |
| E-011 | done | Hybrid fusion | Combine lexical and vector ranks against the held-out baseline. | E-010 | docs/VECTOR_EXPERIMENT.md |
| E-012 | done | Reranker boundary | Reranking uses only content permitted for that processing destination. | E-010 | src/rerank-policy.ts |
| E-013 | done | Deletion and revocation propagation | Vectors and intermediate results cannot revive suppressed content. | E-008, E-010 | tests/embedding-jobs.test.ts |
| E-014 | done | Embedding failure fallback | Provider failure leaves an authorized lexical path and explicit limitations. | E-011 | tests/hybrid-ranking.test.ts |
| E-015 | planned | Hybrid release gate | Adopt semantic search only after quality, isolation and latency checks pass. | E-009, E-012, E-013, E-014 | docs/HYBRID_RELEASE_GATE.md |
| E-016 | done | Model-specific token budget adapters | Use the selected model tokenizer to enforce a context token budget while preserving full claims and citations. Keep the portable byte limit as fallback. | L-015 | scripts/evaluate-context-budget.ts |

## C: Codex and OpenCode workflows

Exit gate: Real sessions can use reviewed knowledge within explicitly verified processing boundaries.

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| C-001 | done | Client capability matrix | Record supported versions, config formats and actual tested behavior. | I-016, L-016 | docs/CLIENT_INTEGRATION.md |
| C-002 | done | Processing-boundary handshake | Server knows whether client context may leave the customer environment. | I-016, L-016 | tests/mcp-processing-boundary.test.ts |
| C-003 | done | Disclosure authorization gate | Local transport alone never authorizes source-bearing tool output. | I-016, L-016 | tests/memory.test.ts |
| C-004 | done | Read-only onboarding default | New clients begin without proposal or administrative capabilities. | I-016, L-016 | tests/proposals.test.ts |
| C-005 | done | Proposal opt-in control | Owner grants bounded proposal capability separately from retrieval. | I-016, L-016 | tests/proposals.test.ts |
| C-006 | done | Client token lifecycle | Issue, rotate and revoke narrowly scoped client credentials. | I-016, L-016 | tests/proposals.test.ts |
| C-007 | done | Codex real-session fixture | A real permitted session retrieves evidence and submits an untrusted candidate. | I-016, L-016 | docs/LOCAL_MEMORY_DEMO.md |
| C-008 | done | OpenCode real-session fixture | Repeat the same workflow with a documented supported version. | I-016, L-016 | scripts/rehearse-opencode.ts |
| C-009 | done | Structured citation presentation | Clients retain original evidence citations in answers. | I-016, L-016 | tests/memory.test.ts |
| C-010 | done | Session capture minimization | Capture selected durable observations rather than entire transcripts by default. | I-016, L-016 | scripts/capture-observation.ts |
| C-011 | done | Session-local scratch memory | Temporary observations expire unless deliberately proposed. | I-016, L-016 | tests/session-scratch.test.ts |
| C-012 | done | Hostile tool result test | Repository content cannot override memory policy or trigger privileged writes. | I-016, L-016 | tests/proposals.test.ts |
| C-013 | done | Client disconnect recovery | Retries do not duplicate proposals or keep leaked identity state. | I-016, L-016 | tests/proposals.test.ts |
| C-014 | done | Integration troubleshooting guide | Document startup, permissions, abstention and boundary-denial behavior. | I-016, L-016 | docs/LOCAL_MEMORY_DEMO.md |

## G: Evidence-backed knowledge graph

Exit gate: Links have explicit meaning, evidence, versions and inherited visibility.

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| G-001 | done | Entity identity specification | Separate repositories, services, symbols, contracts, incidents and decisions. | L-016, I-016 | docs/GRAPH_IDENTITY.md |
| G-002 | done | Typed relation vocabulary | Define supports, contradicts, supersedes, depends_on and same_entity precisely. | L-016, I-016 | docs/GRAPH_IDENTITY.md |
| G-003 | done | Observed versus inferred label | A directly observed dependency is distinct from a model-suggested relationship. | L-016, I-016 | docs/GRAPH_IDENTITY.md |
| G-004 | done | Edge version schema | Store source and target versions, evidence IDs, relation type and status. | L-016, I-016 | migrations/010_graph_edges.sql |
| G-005 | done | Graph permissions intersection | An edge is visible only if all endpoints and evidence are visible. | L-016, I-016 | tests/graph-visibility.test.ts |
| G-006 | done | Deterministic dependency importer | Parse one supported manifest type without model inference. | L-016, I-016 | tests/dependency-manifest.test.ts |
| G-007 | done | Contract reference extractor | Capture explicit event or API references with exact citations. | L-016, I-016 | tests/contract-references.test.ts |
| G-008 | done | Entity resolution proposals | Ambiguous aliases require review before merging identities. | L-016, I-016 | tests/graph-aliases.test.ts |
| G-009 | done | Edge review operation | Only an authorized independent reviewer activates inferred links. | L-016, I-016 | tests/graph-review.test.ts |
| G-010 | done | Bounded graph traversal | Enforce hop, node and time limits with policy at each step. | L-016, I-016 | tests/graph-visibility.test.ts |
| G-011 | done | Cross-repository query fixture | A question traverses only visible fictional producer and consumer nodes. | L-016, I-016 | fixtures/graph-dependency-queries-v1.json |
| G-012 | done | Contradiction edge fixture | Conflicting claims are shown with separate evidence rather than resolved by frequency. | L-016, I-016 | fixtures/graph-contradiction-v1.json |
| G-013 | done | Graph invalidation cascade | A stale source suppresses all dependent active edges and summaries. | L-016, I-016 | tests/graph-visibility.test.ts |
| G-014 | done | Graph deletion replay test | Replayed extraction cannot revive a tombstoned node or edge. | L-016, I-016 | tests/graph-visibility.test.ts |
| G-015 | done | Graph utility baseline | Measure whether links improve answers compared with retrieval alone. | L-016, I-016 | scripts/evaluate-graph-utility.ts |

## D: Dreaming: bounded background consolidation

Exit gate: Background jobs propose useful connections; they never grant access or approve their own outputs.

The approved offline fixture uses lexical retrieval, reviewed evidence and approved graph data. E-015 continues to gate live hybrid search, the model adapter and the dreaming release decision. [Dreaming boundary](DREAMING_BOUNDARY.md)

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| D-001 | done | Dreaming ADR | Define input, output, authority, budget and prohibited operations. | G-015, O-015 | docs/DREAMING_BOUNDARY.md |
| D-002 | planned | Tenant-scoped job identity | A worker cannot read another tenant or act as a human reviewer. | G-015, O-015 | Not implemented |
| D-003 | done | Eligible snapshot selector | Select only active reviewed memory and currently permitted evidence. | G-015, O-015 | tests/memory.test.ts |
| D-004 | done | No raw transcript default | Unreviewed session dumps are excluded from the initial dreaming corpus. | G-015, O-015 | tests/memory.test.ts |
| D-005 | planned | Incremental dirty set | Only changed neighborhoods schedule consolidation work. | G-015, O-015 | Not implemented |
| D-006 | planned | Leased job claim | A crashed worker releases or expires a job lease safely. | G-015, O-015 | Not implemented |
| D-007 | done | Stable run fingerprint | Snapshot, prompt, policy and model versions identify one logical run. | G-015, O-015 | tests/memory.test.ts |
| D-008 | planned | Per-tenant compute quota | Enforce time, token, candidate and concurrency limits before work starts. | G-015, O-015 | Not implemented |
| D-009 | planned | Local inference adapter | No model call runs until its data-processing boundary is explicitly allowed. | G-015, E-015, O-015 | Not implemented |
| D-010 | planned | Candidate pair generator | Use scoped entities and retrieval to avoid an unbounded all-pairs scan. | G-015, O-015 | Not implemented |
| D-011 | planned | Duplicate-memory proposal | Suggest consolidation while preserving every original version and citation. | G-015, O-015 | Not implemented |
| D-012 | planned | Potential contradiction proposal | Surface disagreement with both sides and no automatic truth selection. | G-015, O-015 | Not implemented |
| D-013 | planned | Cross-repository relation proposal | Suggest typed relationships with cited supporting source spans. | G-015, O-015 | Not implemented |
| D-014 | planned | Missing-knowledge question | Produce a bounded question when evidence is insufficient rather than invent a fact. | G-015, O-015 | Not implemented |
| D-015 | planned | Derived lineage record | Every proposed note or edge records all leaf evidence and parent versions. | G-015, O-015 | Not implemented |
| D-016 | planned | Cycle and depth guard | Prevent recursive summaries from building unlimited self-support chains. | G-015, O-015 | Not implemented |
| D-017 | done | Independent support accounting | Repeated summaries of one source count as one support origin. | G-015, O-015 | tests/memory.test.ts |
| D-018 | planned | No authority escalation | A worker cannot change ACLs, review grants, policy or accepted memory directly. | G-015, O-015 | Not implemented |
| D-019 | planned | Untrusted output validation | Model text is parsed against a strict schema and scanned before candidate storage. | G-015, O-015 | Not implemented |
| D-020 | planned | Stale snapshot cancellation | Source change or permission revocation cancels or discards the affected output. | G-015, O-015 | Not implemented |
| D-021 | planned | Human review inbox | Reviewers can inspect suggested links, citations and rationale before promotion. | G-015, O-015 | Not implemented |
| D-022 | planned | Dry-run diff | A run shows proposed additions and supersessions without changing active knowledge. | G-015, O-015 | Not implemented |
| D-023 | planned | Rollback by run | An operator can quarantine every derivative of a specific defective run. | G-015, O-015 | Not implemented |
| D-024 | planned | Kill switch | Stop scheduling and cancel permitted in-flight work per tenant. | G-015, O-015 | Not implemented |
| D-025 | planned | Poisoning and echo evaluation | Test malicious source, repeated false claims and mutually reinforcing summaries. | G-015, O-015 | Not implemented |
| D-026 | planned | Dreaming quality experiment | Compare answer quality with and without reviewed suggestions on held-out tasks. | G-015, O-015 | Not implemented |
| D-027 | planned | Dreaming release gate | Ship only if utility improves without policy, deletion or contamination regressions. | G-015, E-015, O-015 | Not implemented |

## O: Operational reliability and private pilot

Exit gate: The reviewed-memory loop operates predictably for a real customer-controlled installation.

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| O-001 | done | Numbered migration ledger | Record migration hashes and reject changed applied migrations. | L-016, I-016 | tests/migration-ledger.test.ts |
| O-002 | done | Database backup procedure | Create encrypted customer-controlled backups with documented retention. | L-016, I-016 | docs/FIXTURE_UPGRADE.md#encrypted-fixture-archive |
| O-003 | done | Restore drill | Restore a fixture backup and verify tombstones and permissions survive. | L-016, I-016 | scripts/rehearse-fixture-restore.ts |
| O-004 | done | Outbox for lifecycle jobs | Commit state changes and scheduled invalidation work atomically. | L-016, I-016 | migrations/014_fixture_lifecycle_outbox.sql |
| O-005 | done | Bounded retry and dead-letter handling | Failures retry with backoff and stop after a configured limit. | L-016, I-016 | scripts/fixture-lifecycle-worker.ts |
| O-006 | done | Tenant rate limits | Bound reads, proposals and background writes independently. | L-016, I-016 | tests/fixture-rate.test.ts |
| O-007 | done | Storage and candidate quotas | A client cannot grow proposal storage without limit. | L-016, I-016 | tests/proposals.test.ts |
| O-008 | done | Safe structured telemetry | Logs exclude source text, credentials and hidden cross-tenant identifiers. | L-016, I-016 | tests/request-telemetry.test.ts |
| O-009 | done | Audit schema and retention | Record privileged actions with actor, version and reason under scoped access. | L-016, I-016 | docs/FIXTURE_AUDIT.md |
| O-010 | done | Health and readiness checks | Readiness covers required DB and worker capabilities without leaking configuration. | L-016, I-016 | tests/readiness.test.ts |
| O-011 | done | Service-level objectives | Define measured targets for retrieval latency and invalidation behavior. | L-016, I-016 | docs/FIXTURE_WORKLOAD.md |
| O-012 | done | Load test workload | Exercise representative repository counts, concurrency and permission distributions. | L-016, I-016 | scripts/evaluate-workload.ts |
| O-013 | done | Upgrade and rollback runbook | Rehearse failed migration and incompatible worker rollback. | L-016, I-016 | docs/FIXTURE_UPGRADE.md |
| O-014 | planned | Network egress enforcement | A deployment-level deny policy proves prohibited destinations are unreachable. | L-016, I-016 | Not implemented |
| O-015 | done | Threat model review | Review tenant escape, poisoning, privileged writes, model egress and deletion. | L-016, I-016 | docs/FIXTURE_THREAT_REVIEW.md |
| O-016 | planned | Pilot onboarding and exit criteria | An opt-in pilot has a named owner, data boundary and measurable success conditions. | L-016, I-016 | docs/PILOT_REHEARSAL.md |

## B: Commercial validation

Exit gate: Commercial claims follow measured customer value and verified deployment capabilities.

| ID | Status | Task | Acceptance | Prerequisites | Evidence |
| --- | --- | --- | --- | --- | --- |
| B-001 | planned | Target customer hypothesis | Write one buyer, one user and one painful repeated engineering workflow. | O-016 | Not implemented |
| B-002 | planned | Customer discovery questions | Test workflow and boundary assumptions without presenting unbuilt features as shipped. | O-016 | Not implemented |
| B-003 | planned | Pilot value measurement | Measure repeated investigation time and citation-supported answer usefulness. | O-016 | Not implemented |
| B-004 | planned | Packaging options | Compare customer-hosted and managed deployment costs and operational responsibility. | O-016 | Not implemented |
| B-005 | planned | Pricing experiment plan | Test willingness to pay against measured usage and saved effort. | O-016 | Not implemented |
| B-006 | planned | Data handling inventory | Document actual stored data, retention, processors and deletion paths. | O-016 | docs/FIXTURE_DATA_INVENTORY.md |
| B-007 | planned | Security questionnaire evidence pack | Link each customer-facing claim to a tested control or mark it unavailable. | O-016 | Not implemented |
| B-008 | planned | Terms and licensing decision | Choose commercial terms and dependency obligations with appropriate legal review. | O-016 | Not implemented |
| B-009 | planned | Support and release policy | Define supported versions, response expectations and upgrade commitments. | O-016 | Not implemented |
| B-010 | planned | Go-to-market release gate | Publish product claims only after pilot, security and reliability evidence exists. | O-016 | Not implemented |

