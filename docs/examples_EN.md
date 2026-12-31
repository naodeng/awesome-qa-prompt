<div align="right"><a href="./examples.md">简体中文</a> · <strong>English</strong></div>

# Prompt Usage Examples

Start with the full prompt from the [virtual catalog](./catalog/prompts-index_EN.md). These fictional inputs and manually written checks have not been run through a model. Copy the linked prompt and replace the placeholder inside `<qa_context>`, keeping the tags. Follow each prompt’s own input instructions elsewhere.

## Example 1 · Are the criteria testable?

Open [Acceptance Criteria Review](../testing-types/en/acceptance-criteria-reviewer/Standard-version/AcceptanceCriteriaReviewerPrompt.md) and insert this material.

```text
AC-1: After submitting an order, the user should see confirmation quickly.
AC-2: Repeated submissions of the same order must not cause a second charge.
```

**Expected findings** AC-1 needs a timing start, end and limit for “quickly”. For AC-2, propose a repeat-submission test that checks for at most one successful charge per order.

**Evidence** AC-1 has no measurable time limit. AC-2 explicitly prohibits a second charge, so two successful charges would violate it.

**Limits** Do not invent a time limit. Without payment records, review only the rule and leave system acceptance undetermined.

## Example 2 · Does a status code prove persistence?

Open [AI-Generated Test Review](../testing-types/en/ai-generated-test-review/Standard-version/AIGeneratedTestReviewPrompt.md) and insert this material.

```text
Rule R1: Successful creation must return HTTP 200 and the order must be retrievable with its original amount.
Case T1: Submit a CNY 20 order via POST /orders. The only assertion is expect(status).toBe(200).
Implementation, run records and replacement details are unavailable.
```

**Expected findings** T1 is WEAK with Medium confidence because the case and rule are supplied but the implementation is missing. Recommend a retrieval check and a CNY 20 assertion against R1.

**Evidence** T1 lists its only assertion. Returning 200 without saving the order could still satisfy it.

**Limits** Replacement, execution and impact remain unknown. Do not invent API fields or claim reproduction. If only a fragment is available and other checks may exist, the case classification also needs confirmation.

## Example 3 · Smoke check for order details

Open [Smoke Test Generation](../testing-types/en/smoke-test-generation/Standard-version/SmokeTestGeneratorPrompt.md).

```text
S1: Only the amount display on the order details page changed. This is the only path for support staff to verify an order.
A read-only account and order A17 with an original amount of CNY 20 exist in the test environment.
Success means opening A17 from the list shows the same order ID and original amount.
```

**Expected findings** Keep one high-priority scenario. The proposed steps are to open A17 from the list with the read-only account and check the ID and CNY 20. If the amount differs, recommend holding this path for investigation.

**Evidence** S1 identifies a unique business path and an independent amount. A page can load while displaying the wrong amount.

**Limits** An unavailable account or missing order blocks setup. Provide a design only, leaving actual pass or failure unreported.

## Example 4 · Report a symptom without assuming a cause

Open [Bug Reporting](../testing-types/en/bug-reporting/Standard-version/BugReportingPrompt.md).

```text
B1: A user clicked Export once in the order list and saw “Export failed”.
No version, logs, export rules, repeat attempts or tracking records are available.
```

**Expected findings** A possible title is “Order list shows an error after clicking Export”. Record the source, action and message. Ask for the version, export permissions and redacted logs.

**Evidence** B1 supports a single user observation. The message alone cannot establish a server fault.

**Limits** Expected behavior, reproduction rate, cause and status are unknown. Leave owner, fix and closure unrecorded.

## Example 5 · Missing release evidence

Open [Go/No-Go Risk Analysis](../testing-types/en/go-no-go-risk-analysis/Standard-version/GoNoGoRiskAnalyzerPrompt.md).

```text
G1: RC2 requires passing payment regression and a rollback drill record for the same version.
G2: Only a passing RC1 payment regression record and RC2 regression and drill plans are available.
No RC2 run results, drill records or human decision were supplied.
```

**Expected findings** Identify two evidence gaps. List prerequisites for deferral and for proceeding once conditions are met. The cost of delay is unknown. Leave the decision to authorized people.

**Evidence** G1 requires current-version evidence. The pass in G2 belongs to RC1. Plans cannot prove RC2 execution.

**Limits** Request RC2 payment results and drill records. Unknown execution cannot be called skipped or failed. Never infer clearance, a waiver or risk acceptance.

## Example 6 · Boundary value analysis

[Boundary value analysis](../testing-types/en/boundary-value-analysis/Standard-version/BoundaryValueAnalyzerPrompt.md)

```text
R2: Age must be an integer from 18 through 60 inclusive.
```

**Expected findings** Check 17, 18, 19 at the lower limit and 59, 60, 61 at the upper limit. Only 17 and 61 are invalid here.

**Evidence** Adjacent integers differ by 1 and both endpoints are included.

**Limits** If inclusion is unclear, ask. Never assume a unit increment for continuous quantities.

## Example 7 · Equivalence partitioning

[Equivalence partitioning](../testing-types/en/equivalence-partition-analysis/Standard-version/EquivalencePartitionAnalyzerPrompt.md)

```text
R2: Age must be an integer from 18 through 60 inclusive.
```

**Expected findings** For integers below 18, from 18 through 60 and above 60, choose 12, 35 and 72. Use 20.5 for non-integers. Only 35 is valid.

**Evidence** Partition by integer status before splitting integers by range to avoid overlap.

**Limits** Classify numeric inputs only. Ask about string conversion, error messages and null handling.

## Example 8 · Boundary test data generation

[Boundary test data generation](../testing-types/en/boundary-data-generation/Standard-version/BoundaryDataGeneratorPrompt.md)

Outside the `<qa_context>` block, add “Return a JSON array of numbers with expectations listed separately.”

```text
R2: Age must be an integer from 18 through 60 inclusive.
```

**Expected findings** JSON samples are `[17,18,19,59,60,61]`. Assign D1 through D6 by position. D1 and D6 are invalid, the rest valid.

**Evidence** Keep numeric types and separate labels from the array. Both endpoints are included and the next outward step is invalid.

**Limits** Do not add API fields or claim that the system accepted or rejected any sample.

## Example 9 · State transition analysis

[State transition analysis](../testing-types/en/state-transition-analysis/Standard-version/StateTransitionAnalyzerPrompt.md)

```text
T1: An order starts in Pending and moves to Paid on payment success.
T2: Cancellation is prohibited for Paid orders.
```

**Expected findings** Payment success moves Pending to Paid. Cancellation from Paid is prohibited. Repeated payment success remains unspecified.

**Evidence** T1 defines the target and T2 only prohibits cancellation. Neither defines duplicate events.

**Limits** Do not infer error codes or side effects. Given only an age range, request a starting state, event and transition rule.

## Entry Examples

| Goal | Recommended entry | Notes |
| --- | --- | --- |
| The correct Prompt is unclear | [Testing Prompt Router](../Workflows/en/discover-testing/README.md) | Selects one main Prompt, at most one supporting Prompt, and an invocation order |
| Review requirements and acceptance criteria | [Requirements Analysis](../testing-types/en/requirements-analysis/README.md) + [Acceptance Criteria Review](../testing-types/en/acceptance-criteria-reviewer/README.md) | Identify rules and gaps before checking verifiability |
| Design API tests | [API Testing](../testing-types/en/api-testing/README.md) | Derive scenarios from contracts, business rules, and failure paths |
| Analyze performance results | [Performance Result Analysis](../testing-types/en/performance-result-analysis/README.md) | Audit run validity before interpreting metric evidence |
| Organize end-to-end development quality analysis | [AI Quality Analysis Workflow](../Workflows/en/ai-quality-analysis-workflow/README.md) | Uses an eight-stage, multi-role, traceable Prompt chain |

## Combination Principles

- Use the specialist Prompt directly for a clear goal. Start with broader analysis only when the scope needs clarification.
- Pass only confirmed facts, explicit assumptions, and evidence from the previous step.
- Avoid stacking several Prompts with the same objective; prefer the Router's minimum combination.
- Workflows are practice guides. Approval, release, ownership, and accountability remain human responsibilities.

For continuous scenarios, see [Testing Workflows](../Workflows/en/README.md). To write or extend a Prompt, see the [Prompt Authoring Standard](../PROMPT_AUTHORING_STANDARD_EN.md).
