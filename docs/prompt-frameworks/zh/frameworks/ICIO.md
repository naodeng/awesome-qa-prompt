# ICIO

[框架首页](../README.md) · [English](../../en/frameworks/ICIO.md)

Instruction · Context · Input Data · Output Indicator

## 可复制示例

```text
指令：审查每条验收标准。
背景：只评估规则可测性。
输入：见下方原文。
输出引导：每条一行，列出编号、原文依据、可判定条件、缺失信息。
原文：
AC-1：订单提交后，用户应很快看到确认页。
AC-2：同一订单重复提交不得产生第二笔扣款。
仅依据原文。缺少依据时提出问题，不推定系统已通过。
```

**人工示例片段**　AC-1 ｜ “很快” ｜ 确认页出现 ｜ 起点、终点和时限待确认。

输出引导是一个要素。缺少阈值时填待确认，不把示例数字写成指标。

[比较同一输入的其他写法](../framework-selection-guide.md)
