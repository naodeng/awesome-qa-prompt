<div align="right"><a href="./examples.md">简体中文</a> · <strong>English</strong></div>

# Prompt Usage Examples

Start with the full prompt from the [virtual catalog](./catalog/prompts-index_EN.md). These fictional inputs and manually written checks have not been run through a model. Copy the linked prompt and replace the placeholder inside `<qa_context>`, keeping the tags. Follow each prompt’s own input instructions elsewhere.

## Example 1 · Are the criteria testable?

Open [Acceptance Criteria Review](../testing-types/en/acceptance-criteria-reviewer/Standard-version/AcceptanceCriteriaReviewerPrompt.md) and insert this material.

```text
AC-1: After submitting an order, the user should see confirmation quickly.
AC-2: Repeated submissions of the same order must not cause a second charge.
```

**Expected findings** AC-1 needs confirmation of timing start, end and limit. For AC-2, repeat submission and check that the same order has at most one successful charge. Without payment records, a pass cannot be established.

## Example 2 · Does a status code prove persistence?

Open [AI-Generated Test Review](../testing-types/en/ai-generated-test-review/Standard-version/AIGeneratedTestReviewPrompt.md) and insert this material.

```text
Rule R1: After successful creation, the order must be retrievable with its original amount.
Case T1: Submit a CNY 20 order. The only assertion is expect(status).toBe(200).
Implementation, run records and replacement details are unavailable.
```

**Expected findings** T1 is WEAK. Returning 200 without saving the order could still satisfy the assertion. Recommend retrieving the order and checking the amount against R1. Replacement and execution status remain unknown. Avoid inventing fields or claiming reproduction.

## Entry Examples

| Goal | Recommended entry | Notes |
| --- | --- | --- |
| The correct Prompt is unclear | [Testing Prompt Router](../Workflows/en/discover-testing/README.md) | Selects one main Prompt, at most one supporting Prompt, and an invocation order |
| Review requirements and acceptance criteria | [Requirements Analysis](../testing-types/en/requirements-analysis/README.md) + [Acceptance Criteria Review](../testing-types/en/acceptance-criteria-reviewer/README.md) | Identify rules and gaps before checking verifiability |
| Design API tests | [API Testing](../testing-types/en/api-testing/README.md) | Derive scenarios from contracts, business rules, and failure paths |
| Analyze performance results | [Performance Result Analysis](../testing-types/en/performance-result-analysis/README.md) | Audit run validity before interpreting metric evidence |
| Organize end-to-end development quality analysis | [AI Quality Analysis Workflow](../Workflows/en/ai-quality-analysis-workflow/README.md) | Uses an eight-stage, multi-role, traceable Prompt chain |

## Combination Principles

- Start with a broad analysis Prompt, then use a specialized design Prompt.
- Pass only confirmed facts, explicit assumptions, and evidence from the previous step.
- Avoid stacking several Prompts with the same objective; prefer the Router's minimum combination.
- Workflows are practice guides. Approval, release, ownership, and accountability remain human responsibilities.

For continuous scenarios, see [Testing Workflows](../Workflows/en/README.md). To write or extend a Prompt, see the [Prompt Authoring Standard](../PROMPT_AUTHORING_STANDARD_EN.md).
