# 测试 Prompt 路由 (Testing Prompt Router)

[English](../../en/discover-testing/README.md) | 简体中文

## 模块简介

根据用户目标、上下文和约束推荐应使用的测试类型 Prompt 或工作流 Prompt，并说明组合顺序。

## 文件说明

- **标准版本：** [Standard-version/DiscoverTestingPrompt.md](Standard-version/DiscoverTestingPrompt.md)
- **英文版本：** [../../en/discover-testing/Standard-version/DiscoverTestingPrompt.md](../../en/discover-testing/Standard-version/DiscoverTestingPrompt.md)

## 适用场景

- 不确定该选哪个测试类型 Prompt
- 希望把多个 Prompt 组合成一个 QA 工作步骤
- 需要根据项目阶段、输入材料和风险快速确定下一步

## 使用建议

先描述目标、已有材料、阶段和限制。选择一个主 Prompt，仅在确有需要时附加一个辅助 Prompt，并说明顺序。

例如“只评审报告结论”选 `test-report-review`，“整理记录写报告”选 `test-reporting`。请附上请求原文和期望产物。无法核实入口时标为待确认，不给辅助推荐。
