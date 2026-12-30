# Choosing a framework

[Framework home](./README.md) · [简体中文](../zh/framework-selection-guide.md)

Choose one framework for the intended deliverable using the order rules in [example one](../../examples_EN.md). These are manual checks. No models were run.

| Framework | Task | Check |
| --- | --- | --- |
| [ICIO](./frameworks/ICIO.md) | Compare findings in fixed columns | Output Indicator is one element. Mark an absent threshold as unknown and keep sample numbers out of requirements. |
| [RISE](./frameworks/RISE.md) | Check a small change quickly | Split compound behaviors so the second assertion is also checked. |
| [ROSES](./frameworks/ROSES.md) | Design counterexamples for a scenario | Two clicks alone prove nothing about charges. Two successful charges for the same order would contradict the rule. |
| [CRISPE](./frameworks/CRISPE.md) | Compare versions for different readers | Both versions must preserve uncertainty. Do not insert a deadline into the QA version. |
| [LangGPT](./frameworks/LangGPT.md) | Reuse a review workflow with constraints | Replace source text and clear previous conclusions on reuse. Keep only fields needed for this review. |

For AC-1, ask when timing starts and stops and what limit applies. AC-2 supports a repeat-submission counterexample. Actual findings require payment records.
