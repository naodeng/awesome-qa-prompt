# 状态转换分析

使用 [基础版本](./Standard-version/StateTransitionAnalyzerPrompt.md) 分析状态、事件、转换条件及非法路径。

最小输入为起始状态、事件及至少一条迁移规则。从可达起点串联最短路径，检查重复事件与终态后事件。未定义时请求规则，不默认拒绝、保持原状态或触发副作用。只有数值范围时不生成状态图。

英文版：[State Transition Analysis](../../en/state-transition-analysis/README.md)
