# RISE

[Framework home](../README.md) · [简体中文](../../zh/frameworks/RISE.md)

Role · Input · Steps · Expectation

## Copyable example

```text
Role: Acceptance reviewer.
Input: Order rules below.
Steps: Identify actions, observations and ambiguous terms.
Expectation: Give one observable condition or key question per rule.
Source:
AC-1: After submitting an order, the user should see confirmation quickly.
AC-2: Repeated submissions of the same order must not cause a second charge.
Use only this text. Ask about missing evidence and never infer that the system passed.
```

**Illustrative excerpt (handwritten)** Does AC-1 timing begin at the click or server receipt? For AC-2, check for at most one successful charge per order.

Split compound behaviors so the second assertion is also checked.

[Compare approaches for this input](../framework-selection-guide.md)
