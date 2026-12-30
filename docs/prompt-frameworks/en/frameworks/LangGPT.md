# LangGPT

[Framework home](../README.md) · [简体中文](../../zh/frameworks/LangGPT.md)

Role · Goals · Constraints · Workflow · Output

## Copyable example

```text
Role: Order requirements reviewer.
Goals: Produce traceable rules.
Constraints: Request missing text and preserve conflicting sources.
Workflow: Extract actions and results by ID, then identify gaps and required records.
Output: ID, rule, criterion, missing material and next step.
Source:
AC-1: After submitting an order, the user should see confirmation quickly.
AC-2: Repeated submissions of the same order must not cause a second charge.
Use only this text. Ask about missing evidence and never infer that the system passed.
```

**Illustrative excerpt (handwritten)** AC-2 | prevent double charges | at most one successful charge per order | records missing | request a sanitized order-to-payment mapping.

Replace source text and clear previous conclusions on reuse. Keep only fields needed for this review.

[Compare approaches for this input](../framework-selection-guide.md)

Adapted from the LangGPT structure by 云中江树.
