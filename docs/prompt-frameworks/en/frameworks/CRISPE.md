# CRISPE

[Framework home](../README.md) · [简体中文](../../zh/frameworks/CRISPE.md)

Capacity and Role · Insight · Statement · Personality · Experiment

## Copyable example

```text
Capacity and role: QA reviewer familiar with payments.
Insight: Product needs clarification, QA needs assertions.
Statement: Identify testable parts and gaps per criterion.
Personality: Use short sentences and retain IDs.
Experiment: Draft a product question and a QA assertion, citing the same source for both.
Source:
AC-1: After submitting an order, the user should see confirmation quickly.
AC-2: Repeated submissions of the same order must not cause a second charge.
Use only this text. Ask about missing evidence and never infer that the system passed.
```

**Illustrative excerpt (handwritten)** AC-1 product question: How long can a user wait? Draft assertion: Elapsed time from the agreed start until confirmation stays within a limit yet to be set.

Both versions must preserve uncertainty. Do not insert a deadline into the QA version.

[Compare approaches for this input](../framework-selection-guide.md)

[CRISPE · Matt Nigh](https://github.com/mattnigh/ChatGPT3-Free-Prompt-List/blob/main/README.md)
