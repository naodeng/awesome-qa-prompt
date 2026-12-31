<div align="right"><strong>简体中文</strong> · <a href="./examples_EN.md">English</a></div>

# Prompt 使用示例

先从[虚拟分类索引](./catalog/prompts-index.md)选择模块，默认用完整版。以下均为虚构输入和人工编写的核对要点，未运行模型。复制对应 Prompt，替换 `<qa_context>` 内的占位文字，保留原标签。其他 Prompt 按各自的输入说明填写。

## 示例一 · 验收标准是否可测

打开[验收标准审查](../testing-types/zh/acceptance-criteria-reviewer/Standard-version/AcceptanceCriteriaReviewerPrompt.md)，填入以下材料。

```text
AC-1：订单提交后，用户应很快看到确认页。
AC-2：同一订单重复提交不得产生第二笔扣款。
```

**核对要点**　AC-1 的“很快”无法判定，需确认计时起点、终点和时限。AC-2 可设计重复提交场景，检查同一订单成功扣款次数不超过一次。

**判断依据**　AC-1 没有可比较的时限。AC-2 明确禁止第二笔扣款，出现两笔成功扣款就是反例。

**缺证与边界**　不自行规定时限。没有支付记录时只能审查规则，不能判定系统已通过验收。

## 示例二 · 状态码能否证明订单已保存

打开[AI 生成测试用例审核](../testing-types/zh/ai-generated-test-review/Standard-version/AIGeneratedTestReviewPrompt.md)，填入以下材料。

```text
规则 R1：创建成功应返回 HTTP 200，且能查询到该订单及原金额。
用例 T1：通过 POST /orders 提交金额为 20 元的订单。唯一断言为 expect(status).toBe(200)。
未提供实现、运行记录或替换情况。
```

**核对要点**　T1 为 WEAK，有用例和规则但未提供实现，置信度中。建议按 R1 增加查询和金额为 20 元的断言。

**判断依据**　T1 明确列出唯一断言。即使订单没有保存，返回 200 仍可能满足该断言。

**缺证与边界**　替换情况、实际执行和影响级别待确认。不能补写接口字段或声称已复现。若只看到断言片段且不清楚是否还有其他检查，用例分类也应待确认。

## 示例三 · 订单详情冒烟

打开[冒烟测试生成](../testing-types/zh/smoke-test-generation/Standard-version/SmokeTestGeneratorPrompt.md)。

```text
S1：本次只改动订单详情页金额展示，这是客服核对订单的唯一路径。
测试环境已有只读账号和订单 A17，订单原始金额为 20 元。
成功条件：从列表打开 A17 后，详情展示同一订单号和原始金额。
```

**核对要点**　保留一条高优先级场景。设计步骤为用只读账号从列表打开 A17，核对订单号与 20 元。金额不符时建议暂停该路径放行并核查。

**判断依据**　S1 指明唯一业务路径和独立的原始金额。页面能打开仍可能显示错误金额。

**缺证与边界**　若账号不可用或订单缺失，记为前置条件阻塞。这里只设计检查，不填实际通过或失败。

## 示例四 · 描述缺陷但不推断根因

打开[缺陷上报](../testing-types/zh/bug-reporting/Standard-version/BugReportingPrompt.md)。

```text
B1：用户反馈在订单列表点一次“导出”，页面显示“导出失败”。
没有版本、日志、导出规则、重复尝试或跟踪记录。
```

**核对要点**　标题可写“订单列表点击导出后提示失败”。记录反馈来源、操作和提示，补问版本、导出权限规则及脱敏日志。

**判断依据**　B1 仅支持描述一次用户观察。出现错误提示不能证明服务端发生故障。

**缺证与边界**　预期行为、复现率、根因与处理状态待确认，不填负责人、修复或关闭记录。

## 示例五 · 发布证据不足

打开[Go/No-Go 风险分析](../testing-types/zh/go-no-go-risk-analysis/Standard-version/GoNoGoRiskAnalyzerPrompt.md)。

```text
G1：RC2 发布条件要求支付回归通过，且有对应版本的回滚演练记录。
G2：仅提供 RC1 支付回归通过记录、RC2 回归计划和演练计划。
未提供 RC2 运行结果、演练记录或人工决定。
```

**核对要点**　列出两项证据缺口。列出延期补证和满足条件后再推进的前提，时间成本待确认，交由授权人员决定。

**判断依据**　G1 要求当前版本证据。G2 的通过记录属于 RC1，计划无法证明 RC2 已执行。

**缺证与边界**　请求 RC2 的支付回归结果和演练记录。未知不等于未执行或失败，不能推断已放行、豁免或接受风险。

## 示例六 · 边界值分析

[边界值分析](../testing-types/zh/boundary-value-analysis/Standard-version/BoundaryValueAnalyzerPrompt.md)

```text
R2：年龄只允许 18 至 60 岁的整数，包含两个端点。
```

**核对要点** 核对下界 17、18、19 和上界 59、60、61。17 和 61 无效，其余有效。

**判断依据** 整数相邻值相差 1，两个端点均可取。

**缺证与边界** 若只知道范围，先问是否含端点。连续量缺精度时不默认步长为 1。

## 示例七 · 等价类划分

[等价类划分](../testing-types/zh/equivalence-partition-analysis/Standard-version/EquivalencePartitionAnalyzerPrompt.md)

```text
R2：年龄只允许 18 至 60 岁的整数，包含两个端点。
```

**核对要点** 整数小于 18、18 至 60、大于 60 分别取 12、35、72。另取 20.5 代表非整数。仅 35 有效。

**判断依据** 先按是否为整数划分，再按范围拆分整数，避免重复归类。

**缺证与边界** 这里只判断数值。未规定的字符串转换、错误消息和空值处理需确认。

## 示例八 · 边界测试数据生成

[边界测试数据生成](../testing-types/zh/boundary-data-generation/Standard-version/BoundaryDataGeneratorPrompt.md)

在 `<qa_context>` 标签外补充格式要求「输出 JSON 数值数组，预期分类另列」。

```text
R2：年龄只允许 18 至 60 岁的整数，包含两个端点。
```

**核对要点** JSON 样本为 `[17,18,19,59,60,61]`。按位置编号 D1 至 D6，D1 和 D6 无效，其余有效。

**判断依据** 保留数值类型，标签与输入数组分开。两个端点均包含，向外一步越界。

**缺证与边界** 不添加接口字段，不声称系统已接受或拒绝样本。

## 示例九 · 状态迁移分析

[状态迁移分析](../testing-types/zh/state-transition-analysis/Standard-version/StateTransitionAnalyzerPrompt.md)

```text
T1：订单从待支付开始，支付成功后进入已支付。
T2：已支付订单禁止取消。
```

**核对要点** 待支付时支付成功应进入已支付。已支付后取消明确禁止，重复支付成功事件标为待确认。

**判断依据** T1 定义目标状态，T2 只禁止取消。两条规则均未说明重复事件。

**缺证与边界** 不推断禁止操作的错误码或副作用。若只有年龄范围，先索取起始状态、事件和迁移规则。

## 入口示例

| 目标 | 推荐入口 | 说明 |
| --- | --- | --- |
| 不确定该用哪个 Prompt | [Testing Prompt Router](../Workflows/zh/discover-testing/README.md) | 推荐一个主 Prompt、最多一个辅助 Prompt 及调用顺序 |
| 审查需求与验收标准 | [需求分析](../testing-types/zh/requirements-analysis/README.md) + [验收标准审查](../testing-types/zh/acceptance-criteria-reviewer/README.md) | 先识别规则与缺口，再检查可验证性 |
| 设计接口测试 | [API 测试](../testing-types/zh/api-testing/README.md) | 从契约、业务规则和失败路径建立场景 |
| 分析性能结果 | [性能结果分析](../testing-types/zh/performance-result-analysis/README.md) | 先审计运行有效性，再解释指标证据 |
| 组织完整研发质量分析 | [AI 研发质量分析工作流](../Workflows/zh/ai-quality-analysis-workflow/README.md) | 使用八阶段、多角色、可追溯的 Prompt 链路 |

## 组合原则

- 目标明确时直接选用专项 Prompt。需要先澄清范围时，再从综合分析开始。
- 每一步只传递已经确认的事实、显式假设和上一阶段证据。
- 不要同时堆叠多个目标相近的 Prompt；优先使用 Router 给出的最小组合。
- Workflow 是实践指南，实际审批、发布和责任归属仍由人完成。

更多连续场景见 [Testing Workflows](../Workflows/zh/README.md)，编写或扩展 Prompt 见 [Prompt 编写规范](../PROMPT_AUTHORING_STANDARD.md)。
