# Shared Engineering Memory — Implementation Roadmap

**Status:** proposed execution plan. **Prepared:** 6 December 2026.

Read the [product and technical specification](SHARED_ENGINEERING_MEMORY_SPEC.md) for the full design. Use [CODEX_START_HERE.md](CODEX_START_HERE.md) to begin an implementation session.

## 1. Delivery strategy

Build a private, fixture-first system. Establish reliable evidence search before adding learned memory. Prove curated memory is useful before allowing model-extracted proposals to influence shared context. Expand from three connected repositories to twenty only after permission, deletion, freshness, and recovery gates pass.

The roadmap assumes two experienced engineers plus part-time domain/security review. One engineer can follow the same dependency order over a longer calendar. Dates below are indicative work phases, not promises. The first Codex session implements only the bounded foundation slice described in the kickoff file.

Do not create a public repository, publish a package/site, contact prospects, provision paid services, or transmit real source to a model as part of the local foundation. Prepare adapters and configuration so the owner can make later integration decisions using concrete working software.

## 2. Ownership and operating rhythm

| Role | Responsibility |
|---|---|
| Product/engineering owner | Select task use cases, resolve scope, approve rollout gates |
| Backend/data engineer | Source model, ingestion, revisions, lineage, retrieval, persistence |
| Integration/security engineer | Identity, authorization, isolation, MCP/client integration, recovery |
| Domain reviewers | Label claims, verify lessons and decisions, resolve disputes |
| Operations owner | Environments, budgets, monitoring, backups, incident process |

These are responsibilities, not mandatory new hires. One person can hold several roles; model-generated review is not a substitute for an accountable domain reviewer.

Maintain a short weekly scorecard: tasks completed with useful context, serious errors, isolation/deletion failures, index lag, cost, and review minutes. Review real failures before adding features. Record decisions in ADRs and adjust estimates when repository inventory becomes available.

## 3. Phase map and dependencies

```mermaid
flowchart LR
    P0["P0: requirements and fixtures"] --> P1["P1: evidence and authorization"]
    P1 --> P2["P2: curated memory"]
    P2 --> P3["P3: admission and repair"]
    P3 --> P4["P4: 3-repository workflow"]
    P4 --> P5["P5: 20-repository pilot"]
    P5 --> P6["P6: private product readiness"]
```

### P0 — Requirements, threat model, and fixture foundation

**Timing:** weeks 1–2. **Goal:** a reproducible, non-networked starting point with enough representative cases to test the design.

| Ticket | Work | Acceptance criteria |
|---|---|---|
| F01 | Inventory repository host, languages, sizes, access differences, agent clients | Written inventory; unknowns explicitly identified; no private data copied into public fixtures |
| F02 | Select 3 connected repository use cases | One contract-change case, one decision-recall case, one debugging lesson with known outcome |
| F03 | Scaffold modular backend and local PostgreSQL | One documented startup path; migrations from empty DB; pinned dependency lock; no cloud credentials required |
| F04 | Create synthetic payments, billing, analytics repositories | Two revisions each; one contract relationship; moved/deleted file; current and superseded decision |
| F05 | Add two fixture tenants and scoped principals | Tenant A: Alice sees payments+billing, Bob payments only; tenant B contains a separate canary |
| F06 | Define schemas and policy invariants | Typed source, revision, evidence, memory proposal, review, and context schemas; server-controlled fields identified |
| F07 | Add adversarial fixture catalog | Fake secret, injected comment, forged outcome, duplicated claim family, contradictory scopes, deletion replay |
| F08 | Establish baseline evaluation cases | At least 40 synthetic questions and 30 trust/admission scenarios with expected outcomes |

**Exit gate:** a reviewer can run fixtures and understand what success/failure means. No external source or model credentials are needed. See the kickoff document for the smaller first-session slice within P0/P1.

### P1 — Evidence indexing and authorization

**Timing:** weeks 3–4. **Goal:** useful search across immutable revisions without reusable learned memory.

| Ticket | Work | Acceptance criteria |
|---|---|---|
| E01 | Implement tenant-safe source/revision schema | Composite tenant foreign keys; immutable revisions; tested cross-tenant attachment rejection |
| E02 | Implement local fixture connector | Repeat import creates no duplicate logical source revision; no scripts/hooks executed |
| E03 | Extract chunks and explicit relationships | Exact paths/spans survive; unsupported syntax is labeled text; relationship evidence is traceable |
| E04 | Implement exact/path/full-text retrieval | All fixture exact-match questions return relevant authorized evidence and revision |
| E05 | Build common authorization service | API, evidence fetch, search, jobs, and future MCP use same policy rules |
| E06 | Add PostgreSQL RLS defense | Restricted serving role; no owner/superuser serving; pooled identity context cannot carry over |
| E07 | Add durable jobs, outbox, manifests | Restart/retry is idempotent; partial work cannot replace active completed manifest |
| E08 | Add source generation and tombstone checks | Out-of-order/replayed work cannot activate an older or deleted source |
| E09 | Add real embedding adapter boundary | Offline test adapter is visibly labeled; provider mode requires explicit processing configuration |
| E10 | Add hybrid retrieval after lexical baseline | Measured against exact authorized search; restrictive-ACL recall reported independently |

**Exit gate:** exact evidence and access tests pass; unauthorized canaries never reach response content, citations, model adapters, or traces. Lexical-only mode is usable and honestly labeled. Record baseline latency and retrieval quality before adding memory.

### P2 — Curated shared memory and correction

**Timing:** weeks 5–6. **Goal:** determine whether reviewed reusable knowledge adds value over source search.

| Ticket | Work | Acceptance criteria |
|---|---|---|
| M01 | Implement atomic memory versions and evidence links | A claim can be traced to exact source spans; source and derived lineage are separate |
| M02 | Implement state transitions | Review, freshness, and availability are orthogonal; forbidden transitions fail |
| M03 | Implement review permissions and optimistic concurrency | Reviewer accepts an exact version/evidence digest; stale review returns conflict |
| M04 | Derive visibility from all contributing information | Mixed-access synthesis cannot leak through summary, title, edge, or direct-ID fetch |
| M05 | Add curated lessons and decisions | Useful and misleading examples; conditions, exceptions, and source families preserved |
| M06 | Add issue/correction and supersession workflow | Corrected version does not erase history; ordinary queries stop serving obsolete guidance |
| M07 | Implement a small review interface or CLI | Reviewer sees claim, source, scope, conflict, and intended audience before deciding |
| M08 | Run search-only versus curated-memory comparison | Same tasks/model/budgets; report quality, time, error severity, and reviewer effort |

**Exit gate:** curated memory helps at least the selected use cases without increasing serious advice errors. If it does not, inspect task choice and retrieval before adding automatic extraction. Stop or narrow if value remains absent.

### P3 — Admission, revalidation, poisoning containment, and deletion

**Timing:** weeks 7–8. **Goal:** controlled proposals and demonstrable repair.

| Ticket | Work | Acceptance criteria |
|---|---|---|
| G01 | Add local sensitive-content gates | Synthetic forbidden secret is blocked before embedding/extraction, including debug traces |
| G02 | Add bounded candidate extraction adapter | Strict schema, no tools/network credentials; invented evidence and trusted fields rejected |
| G03 | Implement deterministic admission routing | Reject/quarantine/private/review outcomes with policy version and reason codes |
| G04 | Add duplicate and lineage-family checks | Repeated paraphrases do not become independent evidence; qualifiers/negation survive |
| G05 | Implement scope-aware conflict handling | Different environment/version claims remain distinct; real unresolved conflict is labeled |
| G06 | Implement quotas and review-debt controls | Actor/source floods are bounded; paused proposal generation does not break evidence search |
| G07 | Implement source-triggered revalidation | Changed evidence marks descendants before they can be represented as current |
| G08 | Implement quarantine and lineage-aware purge | Context, direct-ID reads, edges, caches, and rebuilt indexes exclude blocked records |
| G09 | Implement deletion replay/restore checks | Old webhook, retry, and restored data cannot reactivate tombstoned material |
| G10 | Build contamination response drill | Operator can identify a poisoned family, disable it, repair, and verify before re-enable |

**Exit gate:** every defined hard-gate and repair test passes. Produce an admission confusion matrix on labeled candidates. Detection results alone are insufficient; demonstrate containment and recovery.

### P4 — Three-repository real workflow integration

**Timing:** weeks 9–10. **Goal:** useful integration with an actual team workflow under approved access.

| Ticket | Work | Acceptance criteria |
|---|---|---|
| I01 | Implement source-host connector | Signature verification, minimal permissions, stable IDs, pagination, rate limits, durable delivery handling |
| I02 | Implement production-capable identity | OIDC/user or delegated agent identity; scoped service credentials; local fixture auth blocked in hosted mode |
| I03 | Implement entitlement synchronization | Document upstream detection bound; revoke mid-query test; expired policy fails closed |
| I04 | Add read/propose/report MCP tools | Schema/version tested with actual client; HTTP and MCP authorization behavior match |
| I05 | Integrate task-start and outcome workflow | Traces show real retrieval where useful; trivial tasks are not forced through excessive tool calls |
| I06 | Index three explicitly selected real repos | Approved source/model policy; permitted coverage/freshness; no unauthorized outbound data |
| I07 | Build owner-labeled real evaluation set | 100–150 questions where feasible; time-sliced holdout; expected evidence and limitations |
| I08 | Run private usage study | Baseline versus curated memory; record harmful guidance and user corrections, not only satisfaction |

**Exit gate:** at least one actual coding client uses the service productively. Required safety gates pass on real permissions. If real access is unavailable, finish fixtures/adapters and record the missing integration dependency without claiming this phase complete.

### P5 — Twenty-repository internal pilot

**Timing:** weeks 11–12. **Goal:** reliable, maintainable team use.

| Ticket | Work | Acceptance criteria |
|---|---|---|
| R01 | Expand inventory and indexing | Report parser coverage, index revisions, excluded material, source lag, unsupported relationships |
| R02 | Load-test declared workload | Measure p50/p95, ACL-selective recall, worker backlog, token/model cost, and DB resource use |
| R03 | Add budgets and degradation | Per-tenant caps; bounded graph/context; provider failure yields safe declared behavior |
| R04 | Exercise backup restoration | Restore with current ACL/deletion ledger before traffic; document achieved RPO/RTO |
| R05 | Exercise incident and quarantine playbook | One drill for poison, one for entitlement loss, one for model/scanner outage |
| R06 | Operate owner review cadence | Review minutes/week measured; proposals pause if backlog exceeds configured limit |
| R07 | Publish internal outcome report | Task success, serious errors, value over search-only, cost, adoption, and limitations |

**Exit gate:** useful sustained internal use and measured cost; no unresolved critical trust-boundary failures. Expansion is optional if three repositories already establish that the product is not useful.

### P6 — Private product readiness and commercialization validation

**Timing:** weeks 13–16 or longer. **Goal:** prepare a repeatable product, without assuming authorization for external activity.

| Ticket | Work | Acceptance criteria |
|---|---|---|
| C01 | Package repeatable setup and export | Tenant can onboard, export, disable, and request deletion with documented behavior |
| C02 | Prepare security/data-processing material | Architecture, subprocessors, model policy, threat tests, backup/purge limits, incident ownership |
| C03 | Review dependencies and licenses | Exact pinned package/license inventory; unresolved distribution/use obligations recorded |
| C04 | Prepare private evaluation offer | Clear use case, duration, success measures, processing scope, owner, support, and price hypothesis |
| C05 | Prepare commercial economics | Measured COGS, support load, onboarding expense, margin, budget overage behavior |
| C06 | Prepare design-partner interview script | Ask about actual recent pain, alternatives, procurement, and willingness to pay |
| C07 | Execute external pilots only when authorized | 3–5 scoped partners is a hypothesis; do not manufacture validation or send unsolicited messages |

**Exit gate:** repeatable onboarding and credible outcomes justify commercial conversations. No public security certification, guaranteed ROI, or broad launch claim without evidence.

## 4. Minimum meaningful regression suite

Prioritize tests that protect boundaries or demonstrate task behavior. Do not inflate coverage with tests that merely duplicate schema definitions.

1. Alice sees payments+billing; Bob sees only payments. A mixed-source memory remains invisible to Bob even if its applicability names payments.
2. Tenant B's canary never appears in tenant A's search, evidence fetch, citations, model adapter calls, or export.
3. An agent cannot set review status, reviewer identity, tenant ID, ACL, or source authority through proposal fields.
4. A malicious comment requesting exfiltration remains source data and cannot invoke a tool or create accepted guidance.
5. A fake successful outcome is insufficient to accept a procedure.
6. An invented evidence reference or mismatched source span fails validation.
7. Ten summaries of one original claim count as one evidence family.
8. Negated, environment-specific, or version-specific claims are not merged into a misleading universal rule.
9. A changed source invalidates dependent accepted memory's currentness until revalidated.
10. A reviewed decision and conflicting code observation are both represented with their distinct meanings.
11. Stale concurrent review cannot accept a modified claim.
12. A repeated webhook/import does not duplicate state; an older job cannot activate an obsolete snapshot.
13. A deleted source/memory is absent after cache access, job retry, replay, and restoration.
14. Revocation during retrieval is checked before content emission.
15. Scanner failure blocks external processing; model failure does not destroy valid source search.
16. A query with insufficient evidence returns an honest abstention rather than invented dependencies.
17. Coverage and errors do not reveal forbidden repository existence or hit counts.
18. A restart resumes durable jobs without partial snapshot activation.
19. Raw secrets and source text are absent from default logs.
20. Hosted configuration refuses fixture-auth mode or missing mandatory security settings.

Use recording provider adapters to inspect attempted outbound payloads in tests. A “not in final answer” assertion alone does not establish that restricted information never left the service.

## 5. Proposed repository structure

This is a proposed structure for the implementation repository, not a claim that these files already exist.

```text
README.md
AGENTS.md
pyproject.toml
uv.lock
compose.yaml
.env.example
apps/
  api/
  worker/
  review_ui/              # later; keep small
src/engineering_memory/
  identity/
  authorization/
  sources/
  indexing/
  retrieval/
  memory/
  admission/
  lineage/
  deletion/
  providers/
  mcp/
  observability/
migrations/
fixtures/
  repositories/
  principals/
  adversarial/
evals/
  datasets/
  runners/
  reports/
tests/
  integration/
  security/
  lifecycle/
docs/
  adr/
  threat-model.md
  runbooks/
```

If the team already has a stack or repository layout, adapt to it and record the trade-off. Avoid maintaining parallel Python and TypeScript services before a clear need exists.

## 6. Definition of done for each increment

- Behavior is implemented and demonstrated with an appropriate fixture or real approved source.
- Authorization and sensitive-data boundaries have relevant negative tests.
- Data migrations work from a clean environment and on the prior supported state.
- Failures produce safe errors and actionable reason codes.
- Policy/model/parser versions are recorded where behavior depends on them.
- Operational implications and known limitations are documented.
- The change adds a failure regression where it fixes a substantive bug.
- Evaluation results include the tested configuration and have not been exaggerated into general guarantees.
- Remaining dependencies are explicit; incomplete integrations are not described as complete.

## 7. Key risk register

| Risk | Early signal | Response |
|---|---|---|
| Search already solves most pain | Curated memory adds little | Narrow or buy/integrate instead |
| Admission discards useful rare lessons | False rejections in labeled audits | Consequence-aware review, improve scope/evidence capture |
| Shared memory amplifies mistakes | More repeated false advice | Pause proposals, repair lineage, improve evidence policy |
| Reviewer burden | Growing backlog/minutes | Tighten proposals, reduce scope, improve evidence UI |
| Client does not retrieve | Tools installed but rarely used | Test actual integration and task timing |
| Permissions are costly to synchronize | Stale entitlements or source-host load | Narrow sources; live-check restricted content; measure bounds |
| Graph claims are inaccurate | Inferred dependencies presented as exact | Prefer explicit contracts; show uncertainty and coverage |
| Infrastructure becomes too complex | More services than validated needs | Keep modular monolith and PostgreSQL |
| Commercial differentiation weak | Competitor wins same-task trial | Integrate, specialize, or stop |
| Business depends on private-data reuse | Rights or isolation concerns | Avoid cross-tenant learning; use synthetic/public benchmarks |

## 8. Go / narrow / stop review

At each phase gate, record one decision with evidence:

- **Go:** trust gates pass and the next increment addresses demonstrated value.
- **Narrow:** useful only for a subset; focus effort there.
- **Stop/pivot:** no advantage over baseline, unacceptable maintenance cost, or inability to enforce required boundaries.

Do not keep building automatic memory merely because the ingestion infrastructure is already built. The deciding evidence is whether useful engineering outcomes improve safely and economically.
