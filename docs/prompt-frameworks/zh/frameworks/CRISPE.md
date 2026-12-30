# CRISPE

[框架首页](../README.md) · [English](../../en/frameworks/CRISPE.md)

Capacity and Role · Insight · Statement · Personality · Experiment

## 可复制示例

```text
能力与角色：熟悉支付流程的 QA 评审员。
背景：产品需要澄清规则，测试需要设计断言。
任务：逐条列明可判断的部分和缺口。
风格：短句，保留原编号。
对照：分别写产品问题和测试断言草案，标出两者共用的依据。
原文：
AC-1：订单提交后，用户应很快看到确认页。
AC-2：同一订单重复提交不得产生第二笔扣款。
仅依据原文。缺少依据时提出问题，不推定系统已通过。
```

**人工示例片段**　AC-1 产品问题为“用户等待多久算很快？”测试断言草案为“从约定起点到确认页出现的耗时不超过待定上限”。

两种表达必须保留相同的不确定性。不能给测试版偷偷补一个时限。

[比较同一输入的其他写法](../framework-selection-guide.md)

[CRISPE · Matt Nigh](https://github.com/mattnigh/ChatGPT3-Free-Prompt-List/blob/main/README.md)
