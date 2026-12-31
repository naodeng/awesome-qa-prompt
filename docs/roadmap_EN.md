# QA Prompt Baseline roadmap

[Project home](../README_EN.md) · [简体中文](./roadmap.md) · **English**

## v1.1 · Make specialist prompts usable directly (released)

[Version 1.1](https://github.com/naodeng/awesome-qa-prompt/releases/tag/v1.1) was released on 2026-12-30. After [PR #22](https://github.com/naodeng/awesome-qa-prompt/pull/22) merged into `main`, [CI for df805a5](https://github.com/naodeng/awesome-qa-prompt/actions/runs/52654038699) passed `npm run check:all`. Verification covered static checks and content review only. No models were run.

| ID | Priority | Depends on | Scope and acceptance | Status |
| --- | --- | --- | --- | --- |
| TASK-101 | P1 | — | Distinguish acceptance criteria, requirement gaps, testability, scope, smoke tests, readiness analysis, Go/No-Go risk and production verification. Match methods and output fields to the README of each of the eight module pairs. | Released |
| TASK-102 | P1 | Alongside 101 | Separate minimum, optional and conditional inputs in these modules and the [authoring standard](../PROMPT_AUTHORING_STANDARD_EN.md). Request missing minimum input, limit partial findings and retain conflicting sources. | Released |
| TASK-103 | P1 | 101 | Align bug and test reports (including Lite), readiness analysis and review, Go/No-Go and production verification. Never infer execution, closure, approval or risk acceptance from missing records. | Released |
| TASK-104 | P1 | 101–103 | Cover acceptance, AI test review, smoke tests, defects and release risk in [five examples](./examples_EN.md). Check inputs, expected findings, prohibited inferences and fallback. Review [eight static fixtures](../scripts/prompt-review-evals.json). | Released |

## v1.2 · Route similar requests to the right prompt (released)

[Version 1.2](https://github.com/naodeng/awesome-qa-prompt/releases/tag/v1.2) was released on 2026-12-30. [PR #23](https://github.com/naodeng/awesome-qa-prompt/pull/23) passed [CI before merge](https://github.com/naodeng/awesome-qa-prompt/actions/runs/52657430502). The [main CI run for 1af5c62](https://github.com/naodeng/awesome-qa-prompt/actions/runs/52657497267) also passed. No models were run, so routing accuracy remains unmeasured.

| ID | Priority | Depends on | Decision and scope | Status |
| --- | --- | --- | --- | --- |
| TASK-106 | P1 | 101, 104 | The [Router](../Workflows/en/discover-testing/Standard-version/DiscoverTestingPrompt.md) distinguishes general requests from ten specialist entries across six groups, including all eight v1.1 specialists. Keep the full list in the [catalog](./catalog/prompts-index_EN.md). | Released |
| TASK-105 | P2 | v1.1 | Defer library-wide warnings for template similarity and status drift. Shared structure alone does not establish overlapping responsibilities. Add a targeted rule with positive and negative cases only when fixing a reproducible, misleading result. | Deferred, non-blocking |

**TASK-106 implementation and acceptance**

Use the [examples](./examples_EN.md) to check these six groups by requested deliverable.

| Area | General request | Requests that need a specialist |
| --- | --- | --- |
| Requirements | Analyze requirements | Review acceptance criteria, identify gaps or assess testability |
| Scope | Define the test strategy | Define what to test for this change |
| Smoke tests | Write test cases | Select a minimal pre-release smoke suite |
| Reports | Write a report from evidence | Check whether an existing report supports its conclusions |
| Release | Plan the [release workflow](../Workflows/en/release-testing-workflow.md) | Assess readiness, analyze Go/No-Go risk or design production verification |
| AI review | Review ordinary test cases | Review AI-generated cases for grounding, assertions and coverage gaps |

1. Check the request, rationale and real same-language path for each group. Allow one primary recommendation and at most one necessary supporting prompt. If no match can be verified, mark the choice as pending confirmation and omit supporting prompts. Risk analysis cannot grant release approval.
2. Static fixtures checked bilingual mappings and caught incorrect or missing targets. Local verification passed `git diff --check` and `npm run check:all`, including 18 regression tests. See the [contribution guide](../CONTRIBUTING_EN.md) for the commands.

### Directory changes

- [Framework guide](./prompt-frameworks/en/README.md) consolidates the five references, a shared order example and a QA review checklist. Frameworks have no separate prompt variants.
- Reviewed 113 [historical files](https://github.com/naodeng/awesome-qa-prompt/tree/v1.1/future-updates) and retired the working directory. Extracted guidance from 34 files into ten bilingual modules. For 63 files, use existing entries. The remaining 16 are available only in the snapshot. No new prompt types were needed.
- Use the [catalog](./catalog/prompts-index_EN.md) for regression selection, manual, accessibility and mobile testing, automation, Playwright, Postman, contract generation, CI/CD test design and test data pollution analysis. Historical scripts and configurations were not run.

## v1.3 · Make prompts easier to use directly (unreleased)

| ID | Priority | Scope and acceptance | Status |
| --- | --- | --- | --- |
| TASK-107 | P1 | Ask only about material gaps and preserve workflow blockers. Align minimum inputs and evidence limits across full and Lite accessibility, automation, manual and mobile prompts. | Passed local static checks |
| TASK-108 | P1 | Distinguish methods and result tables for boundary values, equivalence classes, boundary data and state transitions. Check representatives, increments, input types and unspecified transitions against the [worked examples](./examples_EN.md). | Passed local static checks |
| TASK-109 | P1 | Align specialist links and human decision boundaries across daily, sprint and release workflows. Exercise negative fixtures for amounts, versions, review classifications and wrong destinations. | Passed local static checks |

Reviewed bulk edits, bilingual inputs, outputs, examples and responsibility boundaries. Local `npm run check:all` (including 23 regression tests) and `git diff --check` passed. No models were run. Keep TASK-105 as on-demand maintenance without a library-wide similarity gate.

<details>
<summary>Historical reference · Original 54 proposals and snapshot statuses (paused, no individual upkeep)</summary>

The priorities are to help users find the right prompt, check its output against supplied materials and retain evidence across workflow stages. Prompts remain copyable Markdown with no runtime to install. Keep existing paths and versions stable and defer bulk variant expansion.

| Proposed iteration | Tasks | Deliverable | Entry condition |
| --- | ---: | --- | --- |
| [v0.10.0](#v010) | 36 | Engineering controls, defect fixes and maintenance rules | Review the v0.9 baseline |
| [v0.11.0](#v011) | 10 | Domain quality and real model evaluations | Repeatable v0.10 checks |
| [v0.12.0](#v012) | 6 | Routing, handoffs and reuse of older material | Reusable v0.11 evaluation protocol and failure cases |
| [v1.0.0 candidate](#v100) | 2 | Integrated review and release readiness | Evidence from all three prior iterations |

## Baseline and maintenance

The review snapshot is local tag `v0.9` (`4f6f854`). Versions are proposed targets without release dates. The tables list all 54 tasks in implementation order with stable IDs. Three-digit dependencies refer to the corresponding TASK IDs. Ranges are inclusive. Both iteration and task prerequisites apply.

- The [virtual catalog](./catalog/prompts-index_EN.md) maps 457 modules per language. The ten homepage categories list 266 and the [numbered catalog](../PROMPT_COVERAGE_200_EN.md) has 205 entries. The [strict baseline](../scripts/prompt-quality-baseline.json) has 200 modules. Its union with the numbered catalog covers 217 modules in the dedicated quality check, leaving 240 outside that check.
- Each language has 490 testing-type and 85 workflow files in Standard directories. The five existing checks and three Node tests passed despite reproducible catalog overwrites and English classification errors. Remote CI, real model performance and file-by-file semantic acceptance remain unverified.
- P0 blocks the affected deliverable, P1 covers core needs, P2 improvements and P3 exploration. Status distinguishes reproduced, confirmed, partial, pending review, update needed, planned, awaiting execution, blocked and verified. A confirmed finding still needs a fix.
- Update IDs, scope, dependencies, status and evidence in both languages together. Append a commit, test record or review link and result to the acceptance cell. Distinguish PASS, FAIL, BLOCKED, NOT_RUN and SKIPPED. Explain skipped or unrun checks. Mark a task verified only when evidence covers all acceptance criteria.

<a id="v010"></a>

## v0.10.0 · Engineering controls and architecture fixes

Preserve existing directories and external references. Capture failing cases before fixing scripts and copy. Reconcile v0.9 remote releases, CI and open issues before closing the iteration. Preserve historical tags.

### Milestone 1 · Inventory and history

| ID | Priority | Status | Depends on | Task and purpose | Scope and acceptance checks |
| --- | --- | --- | --- | --- | --- |
| TASK-001 | P1 | Partial | — | Inventory assets to define coverage | Reconcile Git and disk inventories. Count modules, Standard, Lite, platform, framework and workflow files by language and list exceptions. |
| TASK-002 | P1 | Partial | 001 | Trace requirements across releases | Compare tags, releases, PRs, commits and plans. Link each requirement to implementation and verification or record an open item. |
| TASK-003 | P1 | Partial | 001 | Audit bilingual structure and behavior | Compare paths, defaults, order and categories. Sample inputs, tasks, fallback and outputs. Record unreviewed areas. |
| TASK-004 | P2 | Partial | 001 | Audit dependencies and installation overhead | Run npm ci in a clean environment. Check dependency tree, lockfile, Node, hooks and CI. Retest after removing only proven leftovers. |

### Milestone 2 · Blocking defects

| ID | Priority | Status | Depends on | Task and purpose | Scope and acceptance checks |
| --- | --- | --- | --- | --- | --- |
| TASK-005 | P0 | Reproduced | 001 | Constrain catalog writes to preserve navigation | In a disposable copy verify all 61 extra entries and untouched sections survive. A second run produces no diff. Check mode and parse errors write nothing. |
| TASK-006 | P0 | Reproduced | — | Fix false rejection of English classifications | Replay insufficient-evidence with both 待确认 and Needs confirmation. Preserve raw values and reject wrong or unknown classes. |
| TASK-033 | P0 | Confirmed | 003 | Resolve conflicting Router limits | Align both homepages, guides, prompts and self-checks. Select one primary and at most one helper. Test multiple goals, named modules, workflows and missing context without inventing paths. |
| TASK-034 | P0 | Confirmed | 006 | Separate impact from confidence | Accept both language forms of unknown impact when justified. Test classification, impact and confidence independently. Reject invalid values and unknown confidence. |

### Milestone 3 · Navigation and content rules

| ID | Priority | Status | Depends on | Task and purpose | Scope and acceptance checks |
| --- | --- | --- | --- | --- | --- |
| TASK-007 | P1 | Planned | 005 | Check catalogs for omissions | Compare actual modules with both indexes, order, IDs and Standard targets. Test missing entries, duplicates, legitimate aliases and wrong-language links. |
| TASK-008 | P1 | Partial | 001 | Expand internal link checks | Cover active docs, workflows, examples, frameworks, HTML language links and key anchors. Test broken links, code, placeholders and legacy paths. An alternative target must not hide a broken link. |
| TASK-009 | P1 | Confirmed | 007 | Clarify catalog counts | Recompute the scopes of 200, 205, 266 and 457. Verify both languages and preserve historical IDs and paths. |
| TASK-010 | P1 | Partial | 003 | Extend basic checks to every module | Discover modules from disk and account for the 240 outside the dedicated check. Test missing Standard files, incorrect defaults and valid multi-file modules. |
| TASK-011 | P1 | Partial | 010 | Apply tiered checks to old and new templates | Separate basic, structural, domain and behavioral checks. Test positive and negative examples without weakening the 200-module baseline. Record legacy gaps. |
| TASK-035 | P1 | Confirmed | 003 | Clarify input and version selection | Classify the 246 files without qa_context. Separate valid alternatives from gaps. Try Standard, Lite, Plus, platform and framework guidance. Send content gaps to 038. |
| TASK-036 | P1 | Planned | 011 | Define quality by task type | Provide positive and negative examples for analysis, design, review, reporting and decisions, routing and workflows, and AI evaluation. Pilot automated and human checks on representative modules. |

### Milestone 4 · Automation and CI

| ID | Priority | Status | Depends on | Task and purpose | Scope and acceptance checks |
| --- | --- | --- | --- | --- | --- |
| TASK-012 | P1 | Partial | 006, 034 | Test evaluator failure paths | Use Node tests for unknown fixtures, missing fields, wrong classes, invalid enums, empty or multiple results, malformed input and bilingual equivalents. |
| TASK-013 | P1 | Planned | 005, 007, 008, 011 | Protect generation and quality scripts | Test entry preservation, idempotence, links and quality rules in temporary directories. Faults must fail and valid cases pass without workspace changes. |
| TASK-014 | P1 | Partial | 012, 013 | Unify local checks | Add npm test and check:catalogs to npm run check:all alongside the existing five checks. Inject a failure to verify nonzero exit. Avoid external model calls. |
| TASK-015 | P1 | Partial | 014 | Align CI with local checks | Retain PR and main triggers. Document develop policy and lightweight pre-commit checks. Verify configuration, local equivalents and real CI after an authorized push. |

### Milestone 5 · Active and historical documents

Classify historical material as Keep, Update, Merge, Archive, Delete or Pending. Extract open issues, design rationale and evidence before checking references. Preserve uncertain files in place. Document impact and obtain confirmation before deletion or disruptive moves.

| ID | Priority | Status | Depends on | Task and purpose | Scope and acceptance checks |
| --- | --- | --- | --- | --- | --- |
| TASK-016 | P1 | Update needed | 009, 035 | Improve first use on both homepages | Follow quick start through Router, topics, versions and examples. Check capability limits and compare entry sets for unintended losses. |
| TASK-017 | P1 | Update needed | 014, 015 | Update agent instructions | Verify develop rules, available scripts, maintenance ownership, check scope and CI triggers in AGENTS.md. |
| TASK-018 | P1 | Update needed | 014, 015 | Align contribution guides | Distinguish maintainer work on develop from external fork and PR contributions. Run documented commands and check PR requirements. |
| TASK-019 | P1 | Update needed | 011, 036 | Align authoring standards | Check input audits, factual limits, fallback, variants and human review against scripts and examples for all six types. |
| TASK-020 | P2 | Partial | 003, 008 | Review workflows, frameworks and examples | Follow default and language links for each group. Compare examples to stated responsibilities. Defer large content rewrites. |
| TASK-021 | P1 | Pending review | 002 | Reconcile three implementation plans | Map each item to implementation, tests and acceptance records. Retain evidence gaps and merge duplicate issues under one task. |
| TASK-022 | P2 | Pending review | 021 | Preserve decisions from three designs | Merge applicable rationale into the relevant standards. Preserve provenance and verify historical labels and references. |
| TASK-023 | P1 | Partial | 001, 008 | Triage future-updates | Record a disposition and rationale for each of 113 files. Recheck 48 suspected broken links and distinguish examples, moved targets, duplicates and reusable material. |
| TASK-024 | P2 | Planned | 021–023 | Consolidate historical material safely | Merge verified material only. Check references and evidence retention. List pending decisions and verify no new broken links or unauthorized deletions. |

### Milestone 6 · Versioning and acceptance

| ID | Priority | Status | Depends on | Task and purpose | Scope and acceptance checks |
| --- | --- | --- | --- | --- | --- |
| TASK-025 | P1 | Confirmed | 002, 004 | Resolve v0.9 tag and 1.0.0 package discrepancy | Confirm release history and version convention before aligning package.json and the lockfile. Verify clean install and checks. Preserve tags. |
| TASK-026 | P1 | Planned | 002, 025 | Create bilingual changelogs | Trace key changes to tags or commits. Separate unreleased changes and compare order, scope and links across languages. |
| TASK-027 | P1 | Partial | 021, 023 | Maintain the bilingual roadmap and backlog | These pages list 54 tasks. Reconcile historical plans and pending files, then verify matching IDs, rationale, value, dependencies, status and acceptance. |
| TASK-028 | P2 | Planned | 015, 025, 026 | Define a lightweight release process | Document version, changelog, checks, PR and tag sequence in contributor and agent guidance. Walk through a historical example without publishing. |
| TASK-029 | P0 | Awaiting execution | 001–028, 033–036 | Run full regression before release | Run npm run check:all after a clean install. Replay all four blocking cases and record local and CI results separately. |
| TASK-030 | P1 | Awaiting execution | 029 | Recheck bilingual navigation | Compare modules, IDs, order, default paths and language switches before and after changes. Explain every intended difference. |
| TASK-031 | P1 | Awaiting execution | 030 | Inspect changes and cleanup scope | Review Git diffs and new files for unrelated edits, sensitive data, accidental deletions and untraceable archives. |
| TASK-032 | P1 | Awaiting execution | 031 | Report governance and readiness | Summarize passes, failures, blockers and unrun checks with evidence. List risks, follow-ups and the release recommendation. |

**Definition of done** All four blocking defects have passing regressions. Basic checks cover every applicable module and strict rules remain intact. Preserve valid entries, resolve confirmed broken links in active docs and trace historical decisions. Align bilingual plans, changelogs and standards. Record passing local checks and remote CI separately before release.

<a id="v011"></a>

## v0.11.0 · Domain quality and real model evaluations

Pilot 12 areas covering requirements analysis, test strategy, case writing, case review, API testing, automation, defect reporting, change impact, regression selection, test reporting, AI-generated test review and release risk. Calibrate criteria before expanding samples or models.

Choose applicable cases from complete inputs, missing essentials, conflicting sources, insufficient evidence, unrelated instructions, stale materials, brevity requests and unsupported conclusions. Preserve raw outputs and assess format, classification, business evidence and bilingual consistency separately.

| ID | Priority | Status | Depends on | Task and purpose | Scope and acceptance checks |
| --- | --- | --- | --- | --- | --- |
| TASK-037 | P1 | Pending review | 010, 036 | Assess Standard prompt quality | Record review scope, generic wording, domain methods and gaps for each of 457 pairs. Distinguish structural passes from content review. |
| TASK-038 | P1 | Planned | 035, 037 | Repair input audits and fallback | Fix confirmed gaps only. Use missing, conflicting and stale data to verify bounded conclusions, explicit assumptions and minimal evidence requests. |
| TASK-039 | P1 | Planned | 037 | Improve methods and business assertions | Check triggers, business outcomes, independent expectations, evidence and next steps in priority modules. Contrast correct and faulty behavior. |
| TASK-040 | P2 | Pending review | 038, 039 | Review Lite, Plus and framework variants | Compare the same input against Standard. Lite retains safeguards, Plus adds useful detail and platform and framework variants preserve their roles. |
| TASK-041 | P1 | Planned | 034, 036 | Map Markdown output to JSON fixtures | Trace raw text, batch, case ID, behavior, evidence and rationale. Test single cases and multiple batches for one result per fixture without dropped rows. |
| TASK-042 | P1 | Planned | 041 | Separate format from business correctness | Replay status-only with the right class but Low as evidence and advice. Do not award a business pass. Review assertions, support and regression advice manually. |
| TASK-043 | P1 | Planned | 042 | Build representative business cases | Map pilot areas to actual modules. Record sanitized inputs, expected and prohibited behavior, evidence requirements and scoring rationale. Pilot before expanding. |
| TASK-044 | P1 | Awaiting execution | 043 | Run real model evaluations | Capture model, prompt revision, case, input, raw output, verdict and failures. Record unavailable execution as blocked without substituting synthetic outputs. |
| TASK-045 | P1 | Awaiting execution | 044 | Compare bilingual behavior | Use equivalent inputs to compare facts, risks, classifications, fallback and decision boundaries. Separate behavioral differences from wording changes. |
| TASK-046 | P1 | Awaiting execution | 044, 045 | Fix and replay failed cases | Retain original failures and revised prompts. Rerun under equivalent conditions. Report residual risks and gaps. |

**Definition of done** Every module has a review status and priority prompts have bilingual updates. Trace agreed cases from input to model output, business judgment and retest. Retain failures, limitations and unverified scope.

<a id="v012"></a>

## v0.12.0 · Workflow validation and reuse

Prioritize requirement-to-test, change-to-regression, PR quality review and AI quality analysis. Exercise version changes, absent execution records, role conflicts, inapplicable roles, missing approvals, insufficient stage inputs and pre-change cases without a diff.

| ID | Priority | Status | Depends on | Task and purpose | Scope and acceptance checks |
| --- | --- | --- | --- | --- | --- |
| TASK-047 | P1 | Pending review | 033, 043 | Test Router accuracy | Cover single and combined requests, named tools and platforms, and offline use. Verify real entries, rationale, order and minimal input. Never invent unseen paths. |
| TASK-048 | P1 | Planned | 036, 041 | Standardize handoffs to retain evidence | Carry goals, sources, versions, facts, conclusions, open risks, next inputs and human decisions in a copyable summary. Recheck affected findings after changes. |
| TASK-049 | P1 | Awaiting execution | 047, 048 | Validate four core workflows | Replay normal and missing-evidence cases stage by stage. Trace inputs and outputs. Keep pre-change hypotheses distinct from facts and never report static findings or plans as executed tests. |
| TASK-050 | P1 | Pending review | 048 | Review role independence and synthesis | Check eight stages and 43 prompts per language. Test nonparticipation, PM and QA disagreement and missing approval for independent inputs, evidence retention and human decisions. |
| TASK-051 | P2 | Pending review | 023, 037 | Reuse valuable advanced material | Compare candidates with current modules. Integrate only distinct material passing bilingual checks. Verify no duplicate modules or broken entries. |
| TASK-052 | P2 | Pending review | 007, 047 | Clarify aliases, related capabilities and examples | Test similar intents against selection boundaries. Try copyable examples, recheck old links and document alias rationale. |

**Definition of done** All four workflows have reviewable bilingual handoff evidence. Preserve role disagreements, unexecuted scope and human decisions. Integrated content passes quality and compatibility checks.

<a id="v100"></a>

## v1.0.0 candidate · Stability and release decision

| ID | Priority | Status | Depends on | Task and purpose | Scope and acceptance checks |
| --- | --- | --- | --- | --- | --- |
| TASK-053 | P1 | Planned | 046, 049, 050, 052 | Review the stable candidate | Consolidate structural, bilingual, real evaluation, workflow, compatibility and historical evidence. Cross-check version, catalogs and unresolved risks. |
| TASK-054 | P1 | Planned | 053 | Assess release readiness | Verify scope, limitations, regressions, remote CI, changelog and blockers. Recommend release or deferral with evidence and conditions for clearing blockers. |

**Definition of done** Require real evidence for core prompts and workflows, passing local and remote checks, aligned versions and changelogs and clear limitations. Defer release while blockers remain. Assessment does not authorize publication.

**Deferred** P3 cross-model comparisons await stable single-model criteria. Machine-readable export awaits a concrete consumer. Preserve Markdown and historical links. Defer a separate evaluation platform and additional manually maintained metadata.

</details>
