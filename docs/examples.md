<div align="right"><strong>简体中文</strong> · <a href="./examples_EN.md">English</a></div>

# Prompt 使用示例

先从[虚拟分类索引](./catalog/prompts-index.md)选择模块，默认用完整版。以下均为虚构输入和人工编写的核对要点，未运行模型。复制对应 Prompt，替换 `<qa_context>` 内的占位文字，保留原标签。其他 Prompt 按各自的输入说明填写。

## 示例一 · 验收标准是否可测

打开[验收标准审查](../testing-types/zh/acceptance-criteria-reviewer/Standard-version/AcceptanceCriteriaReviewerPrompt.md)，填入以下材料。

```text
AC-1：订单提交后，用户应很快看到确认页。
AC-2：同一订单重复提交不得产生第二笔扣款。
```

**核对要点**　AC-1 缺少计时起点、终点和时限，应列为待确认。AC-2 可设计重复提交场景，核对同一订单成功扣款次数不超过一次。没有支付记录时不能判定已通过。

## 示例二 · 状态码能否证明订单已保存

打开[AI 生成测试用例审核](../testing-types/zh/ai-generated-test-review/Standard-version/AIGeneratedTestReviewPrompt.md)，填入以下材料。

```text
规则 R1：创建订单成功后，应能查询到该订单及原金额。
用例 T1：提交金额为 20 元的订单。唯一断言为 expect(status).toBe(200)。
未提供实现、运行记录或替换情况。
```

**核对要点**　T1 应为 WEAK。若返回 200 却没有保存订单，现有断言仍可能通过。建议按 R1 查询并核对金额。替换情况和实际执行结果未知，不应补写接口字段或声称已复现。

## 入口示例

| 目标 | 推荐入口 | 说明 |
| --- | --- | --- |
| 不确定该用哪个 Prompt | [Testing Prompt Router](../Workflows/zh/discover-testing/README.md) | 推荐一个主 Prompt、最多一个辅助 Prompt 及调用顺序 |
| 审查需求与验收标准 | [需求分析](../testing-types/zh/requirements-analysis/README.md) + [验收标准审查](../testing-types/zh/acceptance-criteria-reviewer/README.md) | 先识别规则与缺口，再检查可验证性 |
| 设计接口测试 | [API 测试](../testing-types/zh/api-testing/README.md) | 从契约、业务规则和失败路径建立场景 |
| 分析性能结果 | [性能结果分析](../testing-types/zh/performance-result-analysis/README.md) | 先审计运行有效性，再解释指标证据 |
| 组织完整研发质量分析 | [AI 研发质量分析工作流](../Workflows/zh/ai-quality-analysis-workflow/README.md) | 使用八阶段、多角色、可追溯的 Prompt 链路 |

## 组合原则

- 先使用范围较宽的分析 Prompt，再使用专项设计 Prompt。
- 每一步只传递已经确认的事实、显式假设和上一阶段证据。
- 不要同时堆叠多个目标相近的 Prompt；优先使用 Router 给出的最小组合。
- Workflow 是实践指南，实际审批、发布和责任归属仍由人完成。

更多连续场景见 [Testing Workflows](../Workflows/zh/README.md)，编写或扩展 Prompt 见 [Prompt 编写规范](../PROMPT_AUTHORING_STANDARD.md)。
