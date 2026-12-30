# ICIO

[Framework home](../README.md) · [简体中文](../../zh/frameworks/ICIO.md)

Instruction · Context · Input Data · Output Indicator

## Copyable example

```text
Instruction: Review each acceptance criterion.
Context: Assess only whether the rule can be tested.
Input data: See the original text below.
Output indicator: One row per ID with source text, observable condition and missing details.
Source:
AC-1: After submitting an order, the user should see confirmation quickly.
AC-2: Repeated submissions of the same order must not cause a second charge.
Use only this text. Ask about missing evidence and never infer that the system passed.
```

**Illustrative excerpt (handwritten)** AC-1 | “quickly” | confirmation appears | timing start, end and limit pending.

Output Indicator is one element. Mark an absent threshold as unknown and keep sample numbers out of requirements.

[Compare approaches for this input](../framework-selection-guide.md)
