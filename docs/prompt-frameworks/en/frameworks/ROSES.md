# ROSES

[Framework home](../README.md) · [简体中文](../../zh/frameworks/ROSES.md)

Role · Objective · Scenario · Expected Solution · Steps

## Copyable example

```text
Role: Transaction test designer.
Objective: Identify observations that would disprove each criterion.
Scenario: Initial and repeated submission of one order.
Expected solution: Scenario, counterexample and open questions per rule.
Steps: Check order identity and distinguish submissions from charges.
Source:
AC-1: After submitting an order, the user should see confirmation quickly.
AC-2: Repeated submissions of the same order must not cause a second charge.
Use only this text. Ask about missing evidence and never infer that the system passed.
```

**Illustrative excerpt (handwritten)** AC-2 counterexample design: resubmit one order and look for two successful charges. Match payment records by order ID. Outcome unverified.

Two clicks alone prove nothing about charges. Two successful charges for the same order would contradict the rule.

[Compare approaches for this input](../framework-selection-guide.md)
