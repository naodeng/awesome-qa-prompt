<div align="right"><strong>中文</strong> | <a href="./prompts-index_EN.md">English</a></div>

# QA Prompt 虚拟分类索引

按工作流阶段与四层能力体系组织；分类仅用于导航，文件仍位于原有目录。默认进入完整版或模块页。有短任务时可从模块页选择已有的 Lite。相近能力复用现有入口，表中标出不同的模块名。

参考 [awesome-qa-skills](https://github.com/naodeng/awesome-qa-skills) 的能力分类。Skill 治理条目提供可复制的 Prompt；未在该项目分类中对应的既有 Prompt 也按主题列出。

不确定入口时使用下方测试路由。编写或审核 Prompt 请看[框架指南](../prompt-frameworks/zh/README.md)。

<a name="cross-phase-workflows"></a>

## 跨阶段工作流


### 需求发现与分析

| 主题 | Prompt 入口 |
| --- | --- |
| `discover-testing` | [测试 Prompt 路由](../../Workflows/zh/discover-testing/README.md) |
| `product-quality-perspective` | [产品质量视角](../../Workflows/zh/product-quality-perspective/README.md) |
| `qa-quality-perspective` | [QA 质量视角](../../Workflows/zh/qa-quality-perspective/README.md) |
| `requirement-to-test` | [需求到测试工作流](../../Workflows/zh/requirement-to-test/README.md) |
| `technical-quality-perspective` | [技术质量视角](../../Workflows/zh/technical-quality-perspective/README.md) |
| `ux-quality-perspective` | [UX 质量视角](../../Workflows/zh/ux-quality-perspective/README.md) |

### 开发与迭代

| 主题 | Prompt 入口 |
| --- | --- |
| `change-to-regression` | [变更到回归工作流](../../Workflows/zh/change-to-regression/README.md) |
| `daily-testing-workflow` | [日常测试工作流程（中文版）](../../Workflows/zh/daily-testing-workflow.md) |
| `pr-quality-review` | [PR 质量审查工作流](../../Workflows/zh/pr-quality-review/README.md) |
| `project-delivery-perspective` | [项目交付视角](../../Workflows/zh/project-delivery-perspective/README.md) |
| `sprint-testing-workflow` | [迭代测试工作流程（中文版）](../../Workflows/zh/sprint-testing-workflow.md) |
| `tdd-quality-workflow` | [TDD 质量工作流](../../Workflows/zh/tdd-quality-workflow/README.md) |

### 发布与综合

| 主题 | Prompt 入口 |
| --- | --- |
| `ai-feature-release-workflow` | [AI 特性发布工作流](../../Workflows/zh/ai-feature-release-workflow/README.md) |
| `multi-role-quality-synthesis` | [多角色质量汇总](../../Workflows/zh/multi-role-quality-synthesis/README.md) |
| `release-testing-workflow` | [发布测试工作流程（中文版）](../../Workflows/zh/release-testing-workflow.md) |

### 跨阶段综合

| 主题 | Prompt 入口 |
| --- | --- |
| `ai-quality-analysis-workflow` | [AI 研发质量分析工作流](../../Workflows/zh/ai-quality-analysis-workflow/README.md) |

<a name="core-qa"></a>

## Core QA Skills — 基础质量能力


### 需求发现与分析

| 主题 | Prompt 入口 |
| --- | --- |
| `requirements-analysis` | [需求分析（中文版）](../../testing-types/zh/requirements-analysis/README.md) |
| `requirements-analysis-plus` | [需求分析加强版](../../testing-types/zh/requirements-analysis-plus/Standard-version/RequirementsAnalysisPlusPrompt.md) |
| `business-flow-analysis` | [业务流程分析](../../testing-types/zh/business-flow-analysis/Standard-version/BusinessFlowAnalyzerPrompt.md) |
| `business-flow-test-analysis` | [业务流程测试分析](../../testing-types/zh/business-flow-test-analysis/Standard-version/BusinessFlowTestAnalysisPrompt.md) |
| `requirement-dependency-analysis` | [需求依赖分析](../../testing-types/zh/requirement-dependency-analysis/Standard-version/RequirementDependencyAnalyzerPrompt.md) |
| `requirements-analysis-Mobile` | [需求分析 - 移动端 版本](../../testing-types/zh/requirements-analysis-Mobile/README.md) |
| `requirements-analysis-Web` | [需求分析 - Web 端 版本](../../testing-types/zh/requirements-analysis-Web/README.md) |

### 方案设计与测试策略

| 主题 | Prompt 入口 |
| --- | --- |
| `one-page-test-strategy` | [一页纸测试策略](../../testing-types/zh/one-page-test-strategy/Standard-version/OnePageTestStrategyPrompt.md) |
| `test-strategy` | [测试策略（中文版）](../../testing-types/zh/test-strategy/README.md) |
| `test-strategy-plus` | [测试策略加强版](../../testing-types/zh/test-strategy-plus/Standard-version/TestStrategyPlusPrompt.md) |
| `test-strategy-review` | [测试策略评审](../../testing-types/zh/test-strategy-review/Standard-version/TestStrategyReviewPrompt.md) |
| `nfr-analysis` | [非功能需求分析](../../testing-types/zh/nfr-analysis/Standard-version/NFRAnalyzerPrompt.md) |
| `refinement-qa-assistant` | [需求梳理 QA](../../testing-types/zh/refinement-qa-assistant/Standard-version/RefinementQAAssistantPrompt.md) |
| `retrospective-analysis` | [Sprint 回顾分析](../../testing-types/zh/retrospective-analysis/Standard-version/RetrospectiveAnalyzerPrompt.md) |
| `sprint-planning-qa` | [Sprint Planning QA](../../testing-types/zh/sprint-planning-qa/Standard-version/SprintPlanningQAAssistantPrompt.md) |
| `test-plan-analysis` | [测试计划分析](../../testing-types/zh/test-plan-analysis/Standard-version/TestPlanAnalysisPrompt.md) |
| `test-plan-design` | [测试计划设计](../../testing-types/zh/test-plan-design/Standard-version/TestPlanDesignerPrompt.md) |
| `test-strategy-Mobile` | [测试策略 - 移动端 版本](../../testing-types/zh/test-strategy-Mobile/README.md) |
| `test-strategy-Web` | [测试策略 - Web 端 版本](../../testing-types/zh/test-strategy-Web/README.md) |

### 测试设计与准备

| 主题 | Prompt 入口 |
| --- | --- |
| `boundary-value-testing` | [边界值测试设计](../../testing-types/zh/boundary-value-analysis/Standard-version/BoundaryValueAnalyzerPrompt.md)（入口：`boundary-value-analysis`） |
| `combinatorial-testing` | [组合测试设计](../../testing-types/zh/combinatorial-testing/Standard-version/CombinatorialTestingPrompt.md) |
| `decision-table-testing` | [决策表测试设计](../../testing-types/zh/decision-table-analysis/Standard-version/DecisionTableAnalyzerPrompt.md)（入口：`decision-table-analysis`） |
| `equivalence-partitioning` | [等价类划分测试设计](../../testing-types/zh/equivalence-partition-analysis/Standard-version/EquivalencePartitionAnalyzerPrompt.md)（入口：`equivalence-partition-analysis`） |
| `fake-test-detection` | [无效测试检测](../../testing-types/zh/fake-test-detection/Standard-version/FakeTestDetectionPrompt.md) |
| `metamorphic-testing` | [蜕变测试设计](../../testing-types/zh/metamorphic-testing/Standard-version/MetamorphicTestingPrompt.md) |
| `model-based-testing` | [基于模型的测试设计](../../testing-types/zh/model-based-testing/Standard-version/ModelBasedTestingPrompt.md) |
| `pairwise-testing` | [成对组合测试设计](../../testing-types/zh/pairwise-test-design/Standard-version/PairwiseTestGeneratorPrompt.md)（入口：`pairwise-test-design`） |
| `property-based-testing` | [性质测试设计](../../testing-types/zh/property-based-testing/Standard-version/PropertyBasedTestingPrompt.md) |
| `state-transition-testing` | [状态迁移测试设计](../../testing-types/zh/state-transition-analysis/Standard-version/StateTransitionAnalyzerPrompt.md)（入口：`state-transition-analysis`） |
| `test-boundary-coverage-review` | [测试边界覆盖评审](../../testing-types/zh/test-boundary-coverage-review/Standard-version/TestBoundaryCoverageReviewPrompt.md) |
| `test-case-importer` | [测试用例导入](../../testing-types/zh/test-case-importer/Standard-version/TestCaseImporterPrompt.md) |
| `test-case-retrieval` | [测试用例检索](../../testing-types/zh/test-case-retrieval/Standard-version/TestCaseRetrievalPrompt.md) |
| `test-case-reviewer` | [测试用例评审（中文版）](../../testing-types/zh/test-case-reviewer/README.md) |
| `test-case-reviewer-plus` | [测试用例评审加强版](../../testing-types/zh/test-case-reviewer-plus/Standard-version/TestCaseReviewerPlusPrompt.md) |
| `test-case-semantic-deduplication` | [测试用例语义去重](../../testing-types/zh/test-case-semantic-deduplication/Standard-version/TestCaseSemanticDeduplicationPrompt.md) |
| `test-case-writing` | [测试用例编写（中文版）](../../testing-types/zh/test-case-writing/README.md) |
| `test-coverage-illusion-analysis` | [测试覆盖幻觉分析](../../testing-types/zh/test-coverage-illusion-analysis/Standard-version/TestCoverageIllusionAnalysisPrompt.md) |
| `test-data-representativeness-review` | [测试数据代表性评审](../../testing-types/zh/test-data-representativeness-review/Standard-version/TestDataRepresentativenessReviewPrompt.md) |
| `test-implementation-coupling-review` | [测试实现耦合评审](../../testing-types/zh/test-implementation-coupling-review/Standard-version/TestImplementationCouplingReviewPrompt.md) |
| `test-mock-effectiveness-analysis` | [测试 Mock 有效性分析](../../testing-types/zh/test-mock-effectiveness-analysis/Standard-version/TestMockEffectivenessAnalysisPrompt.md) |
| `test-negative-path-effectiveness` | [测试负向路径有效性](../../testing-types/zh/test-negative-path-effectiveness/Standard-version/TestNegativePathEffectivenessPrompt.md) |
| `test-obligation-extraction` | [测试义务提取](../../testing-types/zh/test-obligation-extraction/Standard-version/TestObligationExtractionPrompt.md) |
| `test-oracle-design` | [测试 Oracle 设计](../../testing-types/zh/test-oracle-design/Standard-version/TestOracleDesignPrompt.md) |
| `test-oracle-validation` | [测试 Oracle 验证](../../testing-types/zh/test-oracle-validation/Standard-version/TestOracleValidationPrompt.md) |
| `testcase-writer-plus` | [测试用例编写加强版](../../testing-types/zh/testcase-writer-plus/Standard-version/TestCaseWriterPlusPrompt.md) |
| `compatibility-test-design` | [兼容性测试设计](../../testing-types/zh/compatibility-test-design/Standard-version/CompatibilityTestDesignerPrompt.md) |
| `error-guessing-analysis` | [错误猜测分析](../../testing-types/zh/error-guessing-analysis/Standard-version/ErrorGuessingAnalyzerPrompt.md) |
| `internationalization-analysis` | [国际化问题分析](../../testing-types/zh/internationalization-analysis/Standard-version/InternationalizationAnalyzerPrompt.md) |
| `localization-test-design` | [多语言测试设计](../../testing-types/zh/localization-test-design/Standard-version/LocalizationTestDesignerPrompt.md) |
| `mobile-compatibility-analysis` | [移动端兼容性分析](../../testing-types/zh/mobile-compatibility-analysis/Standard-version/MobileCompatibilityAnalyzerPrompt.md) |
| `test-case-optimization` | [测试用例优化](../../testing-types/zh/test-case-optimization/Standard-version/TestCaseOptimizerPrompt.md) |
| `test-case-prioritization` | [测试用例优先级分析](../../testing-types/zh/test-case-prioritization/Standard-version/TestCasePrioritizerPrompt.md) |
| `test-case-reviewer-Mobile` | [测试用例评审 - 移动端 版本](../../testing-types/zh/test-case-reviewer-Mobile/README.md) |
| `test-case-reviewer-Web` | [测试用例评审 - Web 端 版本](../../testing-types/zh/test-case-reviewer-Web/README.md) |
| `test-case-writing-Mobile` | [测试用例编写 - 移动端 版本](../../testing-types/zh/test-case-writing-Mobile/README.md) |
| `test-case-writing-Web` | [测试用例编写 - Web 端 版本](../../testing-types/zh/test-case-writing-Web/README.md) |
| `test-charter-generation` | [探索式测试章程设计](../../testing-types/zh/test-charter-generation/Standard-version/TestCharterGeneratorPrompt.md) |
| `test-scenario-design` | [测试场景设计](../../testing-types/zh/test-scenario-design/Standard-version/TestScenarioDesignerPrompt.md) |
| `testing-heuristics-analysis` | [测试启发式分析](../../testing-types/zh/testing-heuristics-analysis/Standard-version/TestingHeuristicsAnalyzerPrompt.md) |
| `timezone-test-design` | [时区测试设计](../../testing-types/zh/timezone-test-design/Standard-version/TimezoneTestDesignerPrompt.md) |
| `ui-test-design` | [UI 测试设计](../../testing-types/zh/ui-test-design/Standard-version/UITestDesignerPrompt.md) |
| `user-journey-analysis` | [用户旅程分析](../../testing-types/zh/user-journey-analysis/Standard-version/UserJourneyAnalyzerPrompt.md) |

### 测试执行与分析

| 主题 | Prompt 入口 |
| --- | --- |
| `accessibility-testing` | [可访问性测试（中文版）](../../testing-types/zh/accessibility-testing/README.md) |
| `ai-test-failure-triage` | [测试失败分诊](../../testing-types/zh/ai-test-failure-triage/Standard-version/AITestFailureTriagePrompt.md) |
| `ai-test-repair` | [AI 测试修复](../../testing-types/zh/ai-test-repair/Standard-version/AITestRepairPrompt.md) |
| `api-testing` | [API 测试（中文版）](../../testing-types/zh/api-testing/README.md) |
| `business-state-consistency-testing` | [业务状态一致性测试](../../testing-types/zh/business-state-consistency-testing/Standard-version/BusinessStateConsistencyTestingPrompt.md) |
| `business-workflow-testing` | [业务工作流测试](../../testing-types/zh/business-workflow-testing/Standard-version/BusinessWorkflowTestingPrompt.md) |
| `contract-drift-analysis` | [契约漂移分析](../../testing-types/zh/contract-drift-analysis/Standard-version/ContractDriftAnalysisPrompt.md) |
| `cross-system-e2e-testing` | [跨系统端到端测试](../../testing-types/zh/cross-system-e2e-testing/Standard-version/CrossSystemE2ETestingPrompt.md) |
| `distributed-transaction-testing` | [分布式事务测试](../../testing-types/zh/distributed-transaction-test-design/Standard-version/DistributedTransactionTestDesignerPrompt.md)（入口：`distributed-transaction-test-design`） |
| `functional-testing` | [功能测试（中文版）](../../testing-types/zh/functional-testing/README.md) |
| `manual-testing` | [手动/探索性测试（中文版）](../../testing-types/zh/manual-testing/README.md) |
| `mobile-testing` | [移动端测试（中文版）](../../testing-types/zh/mobile-testing/README.md) |
| `security-testing` | [安全测试（中文版）](../../testing-types/zh/security-testing/README.md) |
| `self-healing-test-review` | [自愈测试评审](../../testing-types/zh/self-healing-test-review/Standard-version/SelfHealingTestReviewPrompt.md) |
| `test-evidence-integrity-review` | [测试证据完整性评审](../../testing-types/zh/test-evidence-integrity-review/Standard-version/TestEvidenceIntegrityReviewPrompt.md) |
| `test-execution-evidence-collection` | [测试执行证据采集](../../testing-types/zh/test-execution-evidence-collection/Standard-version/TestExecutionEvidenceCollectionPrompt.md) |
| `test-repair-validation` | [测试修复验证](../../testing-types/zh/test-repair-validation/Standard-version/TestRepairValidationPrompt.md) |
| `test-result-provenance-review` | [测试结果来源核验](../../testing-types/zh/test-result-provenance-review/Standard-version/TestResultProvenanceReviewPrompt.md) |
| `functional-testing-Mobile` | [功能测试 - 移动端 版本](../../testing-types/zh/functional-testing-Mobile/README.md) |
| `functional-testing-Web` | [功能测试 - Web 端 版本](../../testing-types/zh/functional-testing-Web/README.md) |
| `manual-testing-Mobile` | [手动测试 - 移动端 版本](../../testing-types/zh/manual-testing-Mobile/README.md) |
| `manual-testing-Web` | [手动测试 - Web 端 版本](../../testing-types/zh/manual-testing-Web/README.md) |

### 发布、缺陷与报告

| 主题 | Prompt 入口 |
| --- | --- |
| `bug-reporting` | [缺陷上报（中文版）](../../testing-types/zh/bug-reporting/README.md) |
| `test-report-review` | [测试报告评审](../../testing-types/zh/test-report-review/Standard-version/TestReportReviewPrompt.md) |
| `test-reporting` | [测试报告（中文版）](../../testing-types/zh/test-reporting/README.md) |
| `bug-analysis` | [缺陷分析](../../testing-types/zh/bug-analysis/Standard-version/BugAnalyzerPrompt.md) |
| `bug-triage` | [缺陷分诊](../../testing-types/zh/bug-triage/Standard-version/BugTriageAssistantPrompt.md) |
| `defect-clustering-analysis` | [缺陷聚类分析](../../testing-types/zh/defect-clustering-analysis/Standard-version/DefectClusteringAnalyzerPrompt.md) |
| `defect-leakage-analysis` | [缺陷逃逸分析](../../testing-types/zh/defect-leakage-analysis/Standard-version/DefectLeakageAnalyzerPrompt.md) |
| `defect-prediction-analysis` | [缺陷预测分析](../../testing-types/zh/defect-prediction-analysis/Standard-version/DefectPredictionAnalyzerPrompt.md) |
| `defect-trend-analysis` | [缺陷趋势分析](../../testing-types/zh/defect-trend-analysis/Standard-version/DefectTrendAnalyzerPrompt.md) |
| `stack-trace-analysis` | [堆栈异常分析](../../testing-types/zh/stack-trace-analysis/Standard-version/StackTraceAnalyzerPrompt.md) |

<a name="engineering-qa"></a>

## Engineering QA Skills — 质量工程能力


### 需求与质量左移

| 主题 | Prompt 入口 |
| --- | --- |
| `acceptance-criteria-review` | [验收标准评审](../../testing-types/zh/acceptance-criteria-reviewer/Standard-version/AcceptanceCriteriaReviewerPrompt.md)（入口：`acceptance-criteria-reviewer`） |
| `api-design-quality-review` | [API 设计质量评审](../../testing-types/zh/api-design-quality-review/Standard-version/APIDesignQualityReviewPrompt.md) |
| `business-rule-extraction` | [业务规则提取](../../testing-types/zh/business-rule-analysis/Standard-version/BusinessRuleAnalyzerPrompt.md)（入口：`business-rule-analysis`） |
| `database-design-quality-review` | [数据库设计质量评审](../../testing-types/zh/database-design-quality-review/Standard-version/DatabaseDesignQualityReviewPrompt.md) |
| `edge-case-discovery` | [边界场景发现](../../testing-types/zh/edge-case-discovery/Standard-version/EdgeCaseDiscoveryPrompt.md) |
| `error-handling-design-review` | [错误处理设计评审](../../testing-types/zh/error-handling-design-review/Standard-version/ErrorHandlingDesignReviewPrompt.md) |
| `negative-scenario-discovery` | [负向场景发现](../../testing-types/zh/negative-scenario-discovery/Standard-version/NegativeScenarioDiscoveryPrompt.md) |
| `observability-design-review` | [可观测性设计评审](../../testing-types/zh/observability-design-review/Standard-version/ObservabilityDesignReviewPrompt.md) |
| `quality-risk-analysis` | [质量风险分析](../../testing-types/zh/quality-risk-analysis/Standard-version/QualityRiskAnalyzerPrompt.md) |
| `requirement-ambiguity-analysis` | [需求歧义分析](../../testing-types/zh/requirement-ambiguity-analysis/Standard-version/RequirementAmbiguityAnalysisPrompt.md) |
| `requirement-conflict-detection` | [需求冲突检测](../../testing-types/zh/requirement-conflict-analysis/Standard-version/RequirementConflictAnalyzerPrompt.md)（入口：`requirement-conflict-analysis`） |
| `requirement-consistency-analysis` | [需求一致性分析](../../testing-types/zh/requirement-consistency-analysis/Standard-version/RequirementConsistencyAnalysisPrompt.md) |
| `requirement-gap-analysis` | [需求缺口分析](../../testing-types/zh/requirement-gap-analyzer/Standard-version/RequirementGapAnalyzerPrompt.md)（入口：`requirement-gap-analyzer`） |
| `requirement-quality-review` | [需求质量评审](../../testing-types/zh/requirement-quality-review/Standard-version/RequirementQualityReviewPrompt.md) |
| `requirement-traceability-analysis` | [需求可追踪性分析](../../testing-types/zh/requirement-traceability-analysis/Standard-version/RequirementTraceabilityAnalyzerPrompt.md) |
| `risk-based-testing` | [基于风险的测试](../../testing-types/zh/risk-based-testing/Standard-version/RiskBasedTestingPrompt.md) |
| `technical-design-quality-review` | [技术设计质量评审](../../testing-types/zh/technical-design-quality-review/Standard-version/TechnicalDesignQualityReviewPrompt.md) |
| `test-gap-analysis` | [测试缺口分析](../../testing-types/zh/test-gap-analysis/Standard-version/TestGapAnalysisPrompt.md) |
| `test-scope-analysis` | [测试范围分析](../../testing-types/zh/test-scope-analysis/Standard-version/TestScopeAnalyzerPrompt.md) |
| `testability-analysis` | [可测试性分析](../../testing-types/zh/testability-analysis/Standard-version/TestabilityAnalyzerPrompt.md) |

### 可靠性与安全

| 主题 | Prompt 入口 |
| --- | --- |
| `api-security-testing` | [API 安全测试](../../testing-types/zh/api-security-testing/Standard-version/APISecurityTestingPrompt.md) |
| `authentication-testing` | [身份认证测试](../../testing-types/zh/authentication-testing/Standard-version/AuthenticationTestingPrompt.md) |
| `authorization-testing` | [授权测试](../../testing-types/zh/authorization-testing/Standard-version/AuthorizationTestingPrompt.md) |
| `chaos-testing` | [混沌测试](../../testing-types/zh/chaos-testing/Standard-version/ChaosTestingPrompt.md) |
| `circuit-breaker-testing` | [熔断器测试](../../testing-types/zh/circuit-breaker-testing/Standard-version/CircuitBreakerTestingPrompt.md) |
| `dependency-failure-testing` | [依赖故障测试](../../testing-types/zh/dependency-failure-testing/Standard-version/DependencyFailureTestingPrompt.md) |
| `disaster-recovery-testing` | [灾备测试](../../testing-types/zh/disaster-recovery-testing/Standard-version/DisasterRecoveryTestingPrompt.md) |
| `failover-testing` | [故障切换测试](../../testing-types/zh/failover-testing/Standard-version/FailoverTestingPrompt.md) |
| `recovery-testing` | [恢复测试](../../testing-types/zh/recovery-testing/Standard-version/RecoveryTestingPrompt.md) |
| `reliability-testing` | [可靠性测试](../../testing-types/zh/reliability-testing/Standard-version/ReliabilityTestingPrompt.md) |
| `resilience-testing` | [韧性测试](../../testing-types/zh/resilience-testing/Standard-version/ResilienceTestingPrompt.md) |
| `retry-testing` | [重试测试](../../testing-types/zh/retry-testing/Standard-version/RetryTestingPrompt.md) |
| `secrets-exposure-review` | [敏感信息暴露审查](../../testing-types/zh/secrets-exposure-review/Standard-version/SecretsExposureReviewPrompt.md) |
| `security-requirement-review` | [安全需求审查](../../testing-types/zh/security-requirement-review/Standard-version/SecurityRequirementReviewPrompt.md) |
| `session-security-testing` | [会话安全测试](../../testing-types/zh/session-security-testing/Standard-version/SessionSecurityTestingPrompt.md) |
| `threat-modeling` | [威胁建模](../../testing-types/zh/threat-modeling/Standard-version/ThreatModelingPrompt.md) |
| `timeout-testing` | [超时测试](../../testing-types/zh/timeout-testing/Standard-version/TimeoutTestingPrompt.md) |
| `api-security-test-design` | [API 安全测试设计](../../testing-types/zh/api-security-test-design/Standard-version/APISecurityTestDesignerPrompt.md) |
| `authentication-test-design` | [身份认证测试设计](../../testing-types/zh/authentication-test-design/Standard-version/AuthenticationTestDesignerPrompt.md) |
| `authorization-test-design` | [权限测试设计](../../testing-types/zh/authorization-test-design/Standard-version/AuthorizationTestDesignerPrompt.md) |
| `availability-requirement-analysis` | [可用性需求分析](../../testing-types/zh/availability-requirement-analysis/Standard-version/AvailabilityRequirementAnalyzerPrompt.md) |
| `chaos-test-design` | [Chaos 测试设计](../../testing-types/zh/chaos-test-design/Standard-version/ChaosTestDesignerPrompt.md) |
| `circuit-breaker-test-design` | [熔断测试设计](../../testing-types/zh/circuit-breaker-test-design/Standard-version/CircuitBreakerTestDesignerPrompt.md) |
| `data-masking-analysis` | [数据脱敏分析](../../testing-types/zh/data-masking-analysis/Standard-version/DataMaskingAnalyzerPrompt.md) |
| `data-privacy-analysis` | [数据隐私分析](../../testing-types/zh/data-privacy-analysis/Standard-version/DataPrivacyTestAnalyzerPrompt.md) |
| `disaster-recovery-test-design` | [容灾测试设计](../../testing-types/zh/disaster-recovery-test-design/Standard-version/DisasterRecoveryTestDesignerPrompt.md) |
| `failover-test-design` | [Failover 测试设计](../../testing-types/zh/failover-test-design/Standard-version/FailoverTestDesignerPrompt.md) |
| `input-validation-test` | [输入校验测试](../../testing-types/zh/input-validation-test/Standard-version/InputValidationTestGeneratorPrompt.md) |
| `owasp-risk-analysis` | [OWASP 风险分析](../../testing-types/zh/owasp-risk-analysis/Standard-version/OWASPRiskAnalyzerPrompt.md) |
| `recovery-test-design` | [故障恢复测试设计](../../testing-types/zh/recovery-test-design/Standard-version/RecoveryTestDesignerPrompt.md) |
| `reliability-requirement-analysis` | [可靠性需求分析](../../testing-types/zh/reliability-requirement-analysis/Standard-version/ReliabilityRequirementAnalyzerPrompt.md) |
| `security-test-scenario` | [安全测试场景](../../testing-types/zh/security-test-scenario/Standard-version/SecurityTestScenarioGeneratorPrompt.md) |
| `sensitive-data-exposure-analysis` | [敏感数据泄露分析](../../testing-types/zh/sensitive-data-exposure-analysis/Standard-version/SensitiveDataExposureAnalyzerPrompt.md) |
| `service-degradation-test-design` | [服务降级测试设计](../../testing-types/zh/service-degradation-test-design/Standard-version/ServiceDegradationTestDesignerPrompt.md) |
| `timeout-test-design` | [超时测试设计](../../testing-types/zh/timeout-test-design/Standard-version/TimeoutTestDesignerPrompt.md) |
| `wcag-compliance-analysis` | [WCAG 符合性分析](../../testing-types/zh/wcag-compliance-analysis/Standard-version/WCAGComplianceAnalyzerPrompt.md) |

### 质量工程与效能

| 主题 | Prompt 入口 |
| --- | --- |
| `automation-roi-analysis` | [自动化投资回报分析](../../testing-types/zh/automation-roi-analysis/Standard-version/AutomationROIAnalysisPrompt.md) |
| `ci-test-optimization` | [CI 测试流水线优化](../../testing-types/zh/ci-test-optimization/Standard-version/CITestOptimizationPrompt.md) |
| `cross-model-evaluation` | [跨模型评估](../../testing-types/zh/cross-model-evaluation/Standard-version/CrossModelEvaluationPrompt.md) |
| `cross-provider-evaluation` | [跨 Provider 评估](../../testing-types/zh/cross-provider-evaluation/Standard-version/CrossProviderEvaluationPrompt.md) |
| `evaluation-baseline-management` | [评估基线管理](../../testing-types/zh/evaluation-baseline-management/Standard-version/EvaluationBaselineManagementPrompt.md) |
| `evaluation-cost-optimization` | [评估成本优化](../../testing-types/zh/evaluation-cost-optimization/Standard-version/EvaluationCostOptimizationPrompt.md) |
| `evaluation-coverage-analysis` | [评估覆盖分析](../../testing-types/zh/evaluation-coverage-analysis/Standard-version/EvaluationCoverageAnalysisPrompt.md) |
| `evaluation-dataset-contamination-detection` | [评估数据集污染检测](../../testing-types/zh/evaluation-dataset-contamination-detection/Standard-version/EvaluationDatasetContaminationDetectionPrompt.md) |
| `evaluation-dataset-design` | [评估数据集设计](../../testing-types/zh/evaluation-dataset-design/Standard-version/EvaluationDatasetDesignPrompt.md) |
| `evaluation-dataset-quality-review` | [评估数据集质量评审](../../testing-types/zh/evaluation-dataset-quality-review/Standard-version/EvaluationDatasetQualityReviewPrompt.md) |
| `evaluation-dataset-versioning` | [评估数据集版本管理](../../testing-types/zh/evaluation-dataset-versioning/Standard-version/EvaluationDatasetVersioningPrompt.md) |
| `evaluation-disagreement-analysis` | [评估分歧分析](../../testing-types/zh/evaluation-disagreement-analysis/Standard-version/EvaluationDisagreementAnalysisPrompt.md) |
| `evaluation-edge-case-discovery` | [评估边缘用例发现](../../testing-types/zh/evaluation-edge-case-discovery/Standard-version/EvaluationEdgeCaseDiscoveryPrompt.md) |
| `evaluation-failure-taxonomy` | [评估失败分类](../../testing-types/zh/evaluation-failure-taxonomy/Standard-version/EvaluationFailureTaxonomyPrompt.md) |
| `evaluation-gate-design` | [评估门禁设计](../../testing-types/zh/evaluation-gate-design/Standard-version/EvaluationGateDesignPrompt.md) |
| `evaluation-harness-design` | [评估 Harness 设计](../../testing-types/zh/evaluation-harness-design/Standard-version/EvaluationHarnessDesignPrompt.md) |
| `evaluation-metric-design` | [评估指标设计](../../testing-types/zh/evaluation-metric-design/Standard-version/EvaluationMetricDesignPrompt.md) |
| `evaluation-regression-analysis` | [评估回归分析](../../testing-types/zh/evaluation-regression-analysis/Standard-version/EvaluationRegressionAnalysisPrompt.md) |
| `evaluation-replay-validation` | [评估回放验证](../../testing-types/zh/evaluation-replay-validation/Standard-version/EvaluationReplayValidationPrompt.md) |
| `evaluation-reproducibility-review` | [评估可复现性评审](../../testing-types/zh/evaluation-reproducibility-review/Standard-version/EvaluationReproducibilityReviewPrompt.md) |
| `evaluation-result-variance-analysis` | [评估结果方差分析](../../testing-types/zh/evaluation-result-variance-analysis/Standard-version/EvaluationResultVarianceAnalysisPrompt.md) |
| `evaluation-rubric-design` | [评估量规设计](../../testing-types/zh/evaluation-rubric-design/Standard-version/EvaluationRubricDesignPrompt.md) |
| `evaluation-statistical-analysis` | [评估统计分析](../../testing-types/zh/evaluation-statistical-analysis/Standard-version/EvaluationStatisticalAnalysisPrompt.md) |
| `evaluation-strategy-design` | [评估策略设计](../../testing-types/zh/evaluation-strategy-design/Standard-version/EvaluationStrategyDesignPrompt.md) |
| `golden-dataset-construction` | [黄金数据集构建](../../testing-types/zh/golden-dataset-construction/Standard-version/GoldenDatasetConstructionPrompt.md) |
| `human-judge-agreement-analysis` | [人工 Judge 一致性分析](../../testing-types/zh/human-judge-agreement-analysis/Standard-version/HumanJudgeAgreementAnalysisPrompt.md) |
| `llm-judge-bias-analysis` | [LLM Judge 偏差分析](../../testing-types/zh/llm-judge-bias-analysis/Standard-version/LLMJudgeBiasAnalysisPrompt.md) |
| `llm-judge-calibration` | [LLM Judge 校准](../../testing-types/zh/llm-judge-calibration/Standard-version/LLMJudgeCalibrationPrompt.md) |
| `llm-judge-design` | [LLM Judge 设计](../../testing-types/zh/llm-judge-design/Standard-version/LLMJudgeDesignPrompt.md) |
| `llm-judge-reliability-evaluation` | [LLM Judge 可靠性评估](../../testing-types/zh/llm-judge-reliability-evaluation/Standard-version/LLMJudgeReliabilityEvaluationPrompt.md) |
| `multi-judge-evaluation` | [多 Judge 评估](../../testing-types/zh/multi-judge-evaluation/Standard-version/MultiJudgeEvaluationPrompt.md) |
| `pairwise-response-evaluation` | [成对响应评估](../../testing-types/zh/pairwise-response-evaluation/Standard-version/PairwiseResponseEvaluationPrompt.md) |
| `production-trace-to-eval` | [生产轨迹转评测](../../testing-types/zh/production-trace-to-eval/Standard-version/ProductionTraceToEvalPrompt.md) |
| `quality-dashboard-design` | [质量仪表盘设计](../../testing-types/zh/quality-dashboard-design/Standard-version/QualityDashboardDesignPrompt.md) |
| `quality-debt-analysis` | [质量债务分析](../../testing-types/zh/quality-debt-analysis/Standard-version/QualityDebtAnalysisPrompt.md) |
| `quality-evidence-integrity-review` | [质量证据完整性评审](../../testing-types/zh/quality-evidence-integrity-review/Standard-version/QualityEvidenceIntegrityReviewPrompt.md) |
| `quality-friction-analysis` | [质量工程阻力分析](../../testing-types/zh/quality-friction-analysis/Standard-version/QualityFrictionAnalysisPrompt.md) |
| `quality-gate-design` | [质量门禁设计](../../testing-types/zh/quality-gate-design/Standard-version/QualityGateDesignPrompt.md) |
| `quality-maturity-assessment` | [质量成熟度评估](../../testing-types/zh/quality-maturity-assessment/Standard-version/QualityMaturityAssessmentPrompt.md) |
| `quality-metrics-design` | [质量指标设计](../../testing-types/zh/quality-metrics-design/Standard-version/QualityMetricsDesignPrompt.md) |
| `quality-productivity-metrics` | [质量生产力指标](../../testing-types/zh/quality-productivity-metrics/Standard-version/QualityProductivityMetricsPrompt.md) |
| `regression-optimization` | [回归优化](../../testing-types/zh/regression-optimization/Standard-version/RegressionOptimizationPrompt.md) |
| `synthetic-evaluation-data-generation` | [合成评估数据生成](../../testing-types/zh/synthetic-evaluation-data-generation/Standard-version/SyntheticEvaluationDataGenerationPrompt.md) |
| `test-effectiveness-analysis` | [测试有效性分析](../../testing-types/zh/test-effectiveness-analysis/Standard-version/TestEffectivenessAnalyzerPrompt.md) |
| `test-evidence-traceability` | [测试证据可追踪性](../../testing-types/zh/test-evidence-traceability/Standard-version/TestEvidenceTraceabilityPrompt.md) |
| `test-maintenance-cost-analysis` | [测试维护成本分析](../../testing-types/zh/test-maintenance-cost-analysis/Standard-version/TestMaintenanceCostAnalysisPrompt.md) |
| `test-runtime-optimization` | [测试运行时间优化](../../testing-types/zh/test-runtime-optimization/Standard-version/TestRuntimeOptimizationPrompt.md) |
| `testing-bottleneck-analysis` | [测试瓶颈分析](../../testing-types/zh/testing-bottleneck-analysis/Standard-version/TestingBottleneckAnalysisPrompt.md) |
| `pr-risk-analysis` | [PR 风险分析](../../testing-types/zh/pr-risk-analysis/Standard-version/PRRiskAnalyzerPrompt.md) |
| `quality-dashboard-analysis` | [质量仪表盘分析](../../testing-types/zh/quality-dashboard-analysis/Standard-version/QualityDashboardAnalyzerPrompt.md) |
| `quality-gate-analysis` | [质量门禁分析](../../testing-types/zh/quality-gate-analysis/Standard-version/QualityGateAnalyzerPrompt.md) |
| `quality-metrics-analysis` | [质量指标分析](../../testing-types/zh/quality-metrics-analysis/Standard-version/QualityMetricsAnalyzerPrompt.md) |
| `quality-trend-analysis` | [质量趋势分析](../../testing-types/zh/quality-trend-analysis/Standard-version/QualityTrendAnalyzerPrompt.md) |
| `sprint-quality-analysis` | [Sprint 质量分析](../../testing-types/zh/sprint-quality-analysis/Standard-version/SprintQualityAnalyzerPrompt.md) |
| `test-asset-traceability` | [测试资产追踪分析](../../testing-types/zh/test-asset-traceability/Standard-version/TestAssetTraceabilityPrompt.md) |
| `test-coverage-gap-analysis` | [测试覆盖缺口分析](../../testing-types/zh/test-coverage-gap-analysis/Standard-version/TestCoverageGapAnalyzerPrompt.md) |

### 开发与持续集成

| 主题 | Prompt 入口 |
| --- | --- |
| `agent-generated-pr-validation` | [Agent 生成 PR 验证](../../testing-types/zh/agent-generated-pr-validation/Standard-version/AgentGeneratedPRValidationPrompt.md) |
| `ai-bugfix-verification` | [AI 缺陷修复验证](../../testing-types/zh/ai-bugfix-verification/Standard-version/AIBugfixVerificationPrompt.md) |
| `ai-code-change-verification` | [AI 代码变更验证](../../testing-types/zh/ai-code-change-verification/Standard-version/AICodeChangeVerificationPrompt.md) |
| `ai-generated-code-review` | [AI 生成代码评审](../../testing-types/zh/ai-generated-code-review/Standard-version/AIGeneratedCodeReviewPrompt.md) |
| `ai-generated-code-verification` | [AI 生成代码验证](../../testing-types/zh/ai-generated-code-verification/Standard-version/AIGeneratedCodeVerificationPrompt.md) |
| `api-contract-testing` | [API 契约测试](../../testing-types/zh/api-contract-analysis/Standard-version/APIContractAnalysisPrompt.md)（入口：`api-contract-analysis`） |
| `api-error-contract-testing` | [API 错误契约测试](../../testing-types/zh/api-error-contract-testing/Standard-version/APIErrorContractTestingPrompt.md) |
| `api-idempotency-testing` | [API 幂等性测试](../../testing-types/zh/idempotency-test-design/Standard-version/IdempotencyTestDesignerPrompt.md)（入口：`idempotency-test-design`） |
| `api-negative-testing` | [API 负向测试](../../testing-types/zh/api-negative-testing/Standard-version/APINegativeTestingPrompt.md) |
| `api-pagination-testing` | [API 分页测试](../../testing-types/zh/pagination-test-design/Standard-version/PaginationTestDesignerPrompt.md)（入口：`pagination-test-design`） |
| `api-rate-limit-testing` | [API 限流测试](../../testing-types/zh/rate-limit-test-design/Standard-version/RateLimitTestDesignerPrompt.md)（入口：`rate-limit-test-design`） |
| `api-schema-validation` | [API Schema 校验](../../testing-types/zh/api-schema-validation/Standard-version/APISchemaValidationPrompt.md) |
| `api-version-compatibility-testing` | [API 版本兼容性测试](../../testing-types/zh/api-compatibility-analysis/Standard-version/APICompatibilityAnalysisPrompt.md)（入口：`api-compatibility-analysis`） |
| `automation-testing` | [自动化测试（中文版）](../../testing-types/zh/automation-testing/README.md) |
| `change-impact-analysis` | [变更影响分析](../../testing-types/zh/change-impact-analysis/Standard-version/ChangeImpactAnalyzerPrompt.md) |
| `code-review` | [代码审查（中文版）](../../testing-types/zh/code-review/Standard-version/CodeReviewPrompt.md) |
| `pr-test-impact-analysis` | [PR 测试影响分析](../../testing-types/zh/pr-test-impact-analysis/Standard-version/PRTestImpactAnalysisPrompt.md) |
| `automation-candidate-analysis` | [自动化候选用例分析](../../testing-types/zh/automation-candidate-analysis/Standard-version/AutomationCandidateAnalyzerPrompt.md) |
| `ci-cd-test-design` | [CI/CD 测试设计](../../testing-types/zh/ci-cd-test-design/Standard-version/CICDTestDesignerPrompt.md) |
| `cicd-failure-analysis` | [CI/CD 失败分析](../../testing-types/zh/cicd-failure-analysis/Standard-version/CICDFailureAnalyzerPrompt.md) |
| `configuration-diff-analysis` | [配置差异分析](../../testing-types/zh/configuration-diff-analysis/Standard-version/ConfigurationDiffAnalyzerPrompt.md) |
| `docker-build-analysis` | [Docker 构建问题分析](../../testing-types/zh/docker-build-analysis/Standard-version/DockerBuildAnalyzerPrompt.md) |
| `environment-issue-analysis` | [环境问题分析](../../testing-types/zh/environment-issue-analysis/Standard-version/EnvironmentIssueAnalyzerPrompt.md) |
| `fault-simulation-analysis` | [故障模拟分析](../../testing-types/zh/fault-simulation-analysis/Standard-version/FaultSimulationAnalysisPrompt.md) |
| `fault-simulation-design` | [故障模拟设计](../../testing-types/zh/fault-simulation-design/Standard-version/FaultSimulationDesignerPrompt.md) |
| `kubernetes-issue-analysis` | [Kubernetes 问题分析](../../testing-types/zh/kubernetes-issue-analysis/Standard-version/KubernetesIssueAnalyzerPrompt.md) |
| `test-environment-drift-analysis` | [环境差异分析](../../testing-types/zh/test-environment-drift-analysis/Standard-version/EnvironmentDriftAnalyzerPrompt.md) |
| `test-environment-health` | [测试环境健康检查](../../testing-types/zh/test-environment-health/Standard-version/TestEnvironmentHealthCheckerPrompt.md) |
| `wiremock-generation` | [WireMock 配置生成](../../testing-types/zh/wiremock-generation/Standard-version/WireMockGeneratorPrompt.md) |

### 测试数据与自动化实现

| 主题 | Prompt 入口 |
| --- | --- |
| `api-test-bruno` | [Bruno 接口自动化](../../testing-types/zh/api-test-bruno/Standard-version/APITestBrunoPrompt.md) |
| `api-test-postman` | [Postman API 测试](../../testing-types/zh/api-test-postman/Standard-version/APITestPostmanPrompt.md) |
| `api-test-pytest` | [Pytest 接口自动化](../../testing-types/zh/api-test-pytest/Standard-version/APITestPytestPrompt.md) |
| `api-test-restassure` | [RestAssured 接口自动化](../../testing-types/zh/api-test-restassure/Standard-version/APITestRestAssuredPrompt.md) |
| `api-test-supertest` | [Supertest 接口自动化](../../testing-types/zh/api-test-supertest/Standard-version/APITestSupertestPrompt.md) |
| `cdc-consistency-testing` | [CDC 一致性测试](../../testing-types/zh/cdc-consistency-testing/Standard-version/CDCConsistencyTestingPrompt.md) |
| `cross-browser-testing` | [跨浏览器测试](../../testing-types/zh/browser-compatibility-analysis/Standard-version/BrowserCompatibilityAnalyzerPrompt.md)（入口：`browser-compatibility-analysis`） |
| `data-migration-validation` | [数据迁移验证](../../testing-types/zh/data-migration-validation/Standard-version/DataMigrationValidationPrompt.md) |
| `data-pipeline-testing` | [数据管道测试](../../testing-types/zh/data-pipeline-testing/Standard-version/DataPipelineTestingPrompt.md) |
| `data-quality-rule-design` | [数据质量规则设计](../../testing-types/zh/data-quality-rule-design/Standard-version/DataQualityRuleDesignPrompt.md) |
| `data-reconciliation-testing` | [数据对账测试](../../testing-types/zh/data-reconciliation-testing/Standard-version/DataReconciliationTestingPrompt.md) |
| `test-data-generation` | [测试数据生成](../../testing-types/zh/test-data-generation/Standard-version/TestDataGeneratorPrompt.md) |
| `test-data-requirement-analysis` | [测试数据需求分析](../../testing-types/zh/test-data-requirement-analysis/Standard-version/TestDataRequirementAnalysisPrompt.md) |
| `test-environment-readiness-review` | [测试环境就绪评审](../../testing-types/zh/test-environment-readiness-review/Standard-version/TestEnvironmentReadinessReviewPrompt.md) |
| `ui-test-cypress` | [Cypress UI 自动化测试](../../testing-types/zh/ui-test-cypress/Standard-version/UITestCypressPrompt.md) |
| `ui-test-playwright` | [Playwright UI 自动化测试](../../testing-types/zh/ui-test-playwright/Standard-version/UITestPlaywrightPrompt.md) |
| `ui-test-puppeteer` | [Puppeteer UI 自动化测试](../../testing-types/zh/ui-test-puppeteer/Standard-version/UITestPuppeteerPrompt.md) |
| `ui-test-selector-review` | [UI 测试选择器评审](../../testing-types/zh/ui-test-selector-review/Standard-version/UITestSelectorReviewPrompt.md) |
| `ui-test-selenium` | [Selenium UI 自动化测试](../../testing-types/zh/ui-test-selenium/Standard-version/UITestSeleniumPrompt.md) |
| `ui-test-strategy` | [UI 测试策略](../../testing-types/zh/ui-test-strategy/Standard-version/UITestStrategyPrompt.md) |
| `ui-test-testcafe` | [TestCafe UI 自动化测试](../../testing-types/zh/ui-test-testcafe/Standard-version/UITestTestCafePrompt.md) |
| `ui-test-wait-strategy-review` | [UI 测试等待策略评审](../../testing-types/zh/ui-test-wait-strategy-review/Standard-version/UITestWaitStrategyReviewPrompt.md) |
| `ui-test-webdriverio` | [WebdriverIO UI 自动化测试](../../testing-types/zh/ui-test-webdriverio/Standard-version/UITestWebdriverIOPrompt.md) |
| `visual-regression-testing` | [视觉回归测试](../../testing-types/zh/visual-regression-testing/Standard-version/VisualRegressionTestingPrompt.md) |
| `automation-coverage-analysis` | [自动化覆盖率分析](../../testing-types/zh/automation-coverage-analysis/Standard-version/AutomationCoverageAnalyzerPrompt.md) |
| `automation-failure-rca` | [自动化失败根因分析](../../testing-types/zh/automation-failure-rca/Standard-version/AutomationFailureRCAAnalyzerPrompt.md) |
| `boundary-data-generation` | [边界测试数据生成](../../testing-types/zh/boundary-data-generation/Standard-version/BoundaryDataGeneratorPrompt.md) |
| `data-consistency-analysis` | [数据一致性分析](../../testing-types/zh/data-consistency-analysis/Standard-version/DataConsistencyAnalyzerPrompt.md) |
| `database-test-data-analysis` | [数据库测试数据分析](../../testing-types/zh/database-test-data-analysis/Standard-version/DatabaseTestDataAnalyzerPrompt.md) |
| `database-test-design` | [数据库测试设计](../../testing-types/zh/database-test-design/Standard-version/DatabaseTestDesignerPrompt.md) |
| `database-validation-analysis` | [数据库校验分析](../../testing-types/zh/database-validation-analysis/Standard-version/DatabaseValidationAnalyzerPrompt.md) |
| `duplicate-test-detection` | [测试重复检测](../../testing-types/zh/duplicate-test-detection/Standard-version/DuplicateTestDetectorPrompt.md) |
| `locator-repair` | [Locator 修复](../../testing-types/zh/locator-repair/Standard-version/LocatorRepairAssistantPrompt.md) |
| `obsolete-test-detection` | [过期测试检测](../../testing-types/zh/obsolete-test-detection/Standard-version/ObsoleteTestDetectorPrompt.md) |
| `sql-generation` | [SQL 生成](../../testing-types/zh/sql-generation/Standard-version/SQLGeneratorPrompt.md) |
| `test-data-cleanup` | [测试数据清理](../../testing-types/zh/test-data-cleanup/Standard-version/TestDataCleanupAssistantPrompt.md) |
| `test-data-dependency-analysis` | [测试数据依赖分析](../../testing-types/zh/test-data-dependency-analysis/Standard-version/TestDataDependencyAnalyzerPrompt.md) |
| `test-data-pollution-analysis` | [测试数据污染分析](../../testing-types/zh/test-data-pollution-analysis/Standard-version/TestDataPollutionAnalyzerPrompt.md) |
| `test-failure-classification` | [测试失败分类](../../testing-types/zh/test-failure-classification/Standard-version/TestFailureClassifierPrompt.md) |
| `test-refactoring` | [自动化测试重构](../../testing-types/zh/test-refactoring/Standard-version/TestRefactoringAssistantPrompt.md) |

### 测试执行与回归智能

| 主题 | Prompt 入口 |
| --- | --- |
| `ai-assisted-testing` | [AI 辅助测试（中文版）](../../testing-types/zh/ai-assisted-testing/README.md) |
| `ai-generated-test-review` | [AI 生成测试评审（中文版）](../../testing-types/zh/ai-generated-test-review/Standard-version/AIGeneratedTestReviewPrompt.md) |
| `flaky-test-analysis` | [不稳定测试分析](../../testing-types/zh/flaky-test-analysis/Standard-version/FlakyTestAnalyzerPrompt.md) |
| `mock-quality-review` | [Mock 质量评审](../../testing-types/zh/mock-quality-review/Standard-version/MockQualityReviewPrompt.md) |
| `mutation-testing-analysis` | [变异测试分析](../../testing-types/zh/mutation-testing-analysis/Standard-version/MutationTestingAnalysisPrompt.md) |
| `regression-scope-analysis` | [回归范围分析](../../testing-types/zh/regression-scope-analysis/Standard-version/RegressionScopeAnalyzerPrompt.md) |
| `regression-test-selection` | [回归测试选择](../../testing-types/zh/regression-test-selection/Standard-version/RegressionTestSelectorPrompt.md) |
| `test-code-review` | [测试代码评审](../../testing-types/zh/test-code-quality-analysis/Standard-version/TestCodeQualityAnalyzerPrompt.md)（入口：`test-code-quality-analysis`） |
| `test-suite-health-analysis` | [测试套件健康度分析](../../testing-types/zh/test-asset-health-analysis/Standard-version/TestAssetHealthAnalyzerPrompt.md)（入口：`test-asset-health-analysis`） |

### 性能工程与容量决策

| 主题 | Prompt 入口 |
| --- | --- |
| `capacity-planning-analysis` | [容量规划分析](../../testing-types/zh/capacity-planning-analysis/Standard-version/CapacityPlanningAnalyzerPrompt.md) |
| `performance-bottleneck-analysis` | [性能瓶颈分析](../../testing-types/zh/performance-bottleneck-analysis/Standard-version/PerformanceBottleneckAnalyzerPrompt.md) |
| `performance-regression-analysis` | [性能回归分析](../../testing-types/zh/performance-regression-analysis/Standard-version/PerformanceRegressionAnalyzerPrompt.md) |
| `performance-result-analysis` | [性能结果分析](../../testing-types/zh/performance-result-analysis/Standard-version/PerformanceResultAnalyzerPrompt.md) |
| `performance-test-gatling` | [Gatling 性能测试](../../testing-types/zh/performance-test-gatling/Standard-version/PerformanceTestGatlingPrompt.md) |
| `performance-test-jmeter` | [JMeter 性能测试](../../testing-types/zh/performance-test-jmeter/Standard-version/PerformanceTestJMeterPrompt.md) |
| `performance-test-k6` | [k6 性能测试](../../testing-types/zh/performance-test-k6/Standard-version/PerformanceTestK6Prompt.md) |
| `performance-testing` | [性能测试（中文版）](../../testing-types/zh/performance-testing/README.md) |
| `performance-workload-modeling` | [性能负载建模](../../testing-types/zh/workload-model-design/Standard-version/WorkloadModelDesignerPrompt.md)（入口：`workload-model-design`） |
| `concurrency-test-design` | [并发测试设计](../../testing-types/zh/concurrency-test-design/Standard-version/ConcurrencyTestDesignerPrompt.md) |
| `connection-pool-analysis` | [连接池分析](../../testing-types/zh/connection-pool-analysis/Standard-version/ConnectionPoolAnalyzerPrompt.md) |
| `database-performance-analysis` | [数据库性能分析](../../testing-types/zh/database-performance-analysis/Standard-version/DatabasePerformanceAnalyzerPrompt.md) |
| `jvm-performance-analysis` | [JVM 性能分析](../../testing-types/zh/jvm-performance-analysis/Standard-version/JVMPerformanceAnalyzerPrompt.md) |
| `kubernetes-performance-analysis` | [Kubernetes 性能分析](../../testing-types/zh/kubernetes-performance-analysis/Standard-version/KubernetesPerformanceAnalyzerPrompt.md) |
| `neoload-script-assistance` | [NeoLoad 脚本助手](../../testing-types/zh/neoload-script-assistance/Standard-version/NeoLoadScriptAssistantPrompt.md) |
| `network-latency-analysis` | [网络延迟分析](../../testing-types/zh/network-latency-analysis/Standard-version/NetworkLatencyAnalyzerPrompt.md) |
| `nginx-performance-analysis` | [Nginx 性能分析](../../testing-types/zh/nginx-performance-analysis/Standard-version/NginxPerformanceAnalyzerPrompt.md) |
| `performance-baseline-analysis` | [性能基线分析](../../testing-types/zh/performance-baseline-analysis/Standard-version/PerformanceBaselineAnalyzerPrompt.md) |
| `performance-requirement-analysis` | [性能需求分析](../../testing-types/zh/performance-requirement-analysis/Standard-version/PerformanceRequirementAnalyzerPrompt.md) |
| `performance-scenario-design` | [性能场景设计](../../testing-types/zh/performance-scenario-design/Standard-version/PerformanceScenarioDesignerPrompt.md) |
| `performance-trend-analysis` | [性能趋势分析](../../testing-types/zh/performance-trend-analysis/Standard-version/PerformanceTrendAnalyzerPrompt.md) |
| `scalability-analysis` | [可扩展性分析](../../testing-types/zh/scalability-analysis/Standard-version/ScalabilityAnalyzerPrompt.md) |
| `sli-slo-analysis` | [SLI/SLO 分析](../../testing-types/zh/sli-slo-analysis/Standard-version/SLISLOAnalyzerPrompt.md) |
| `slow-query-analysis` | [数据库慢查询分析](../../testing-types/zh/slow-query-analysis/Standard-version/SlowQueryAnalyzerPrompt.md) |
| `soak-test-design` | [稳定性测试设计](../../testing-types/zh/soak-test-design/Standard-version/SoakTestDesignerPrompt.md) |
| `spike-test-design` | [峰值测试设计](../../testing-types/zh/spike-test-design/Standard-version/SpikeTestDesignerPrompt.md) |
| `stress-test-design` | [压力测试设计](../../testing-types/zh/stress-test-design/Standard-version/StressTestDesignerPrompt.md) |
| `vu-tps-calculation` | [VU/TPS 计算](../../testing-types/zh/vu-tps-calculation/Standard-version/VUTPSCalculatorPrompt.md) |

### 复盘与持续改进

| 主题 | Prompt 入口 |
| --- | --- |
| `log-analysis` | [日志分析](../../testing-types/zh/log-analysis/Standard-version/LogAnalyzerPrompt.md) |
| `root-cause-analysis` | [根因分析](../../testing-types/zh/root-cause-analysis/Standard-version/RootCauseAnalyzerPrompt.md) |

### API、契约与集成扩展

| 主题 | Prompt 入口 |
| --- | --- |
| `api-call-chain-analysis` | [API 调用链分析](../../testing-types/zh/api-call-chain-analysis/Standard-version/APICallChainAnalysisPrompt.md) |
| `api-dependency-analysis` | [API 依赖分析](../../testing-types/zh/api-dependency-analysis/Standard-version/APIDependencyAnalysisPrompt.md) |
| `api-dependency-risk-analysis` | [API 依赖风险分析](../../testing-types/zh/api-dependency-risk-analysis/Standard-version/APIDependencyRiskAnalysisPrompt.md) |
| `api-regression-impact` | [API 回归影响分析](../../testing-types/zh/api-regression-impact/Standard-version/APIRegressionImpactPrompt.md) |
| `api-regression-selector` | [API 回归测试选择](../../testing-types/zh/api-regression-selector/Standard-version/APIRegressionSelectorPrompt.md) |
| `api-version-change-analysis` | [API 版本变更分析](../../testing-types/zh/api-version-change-analysis/Standard-version/APIVersionChangeAnalysisPrompt.md) |
| `api-version-change-risk` | [API 版本变更风险分析](../../testing-types/zh/api-version-change-risk/Standard-version/APIVersionChangeRiskPrompt.md) |
| `async-flow-test-design` | [异步流程测试设计](../../testing-types/zh/async-flow-test-design/Standard-version/AsyncFlowTestDesignerPrompt.md) |
| `consumer-contract-analysis` | [Consumer Contract 分析](../../testing-types/zh/consumer-contract-analysis/Standard-version/ConsumerContractAnalyzerPrompt.md) |
| `contract-test-generation` | [契约测试生成](../../testing-types/zh/contract-test-generation/Standard-version/ContractTestGeneratorPrompt.md) |
| `duplicate-message-testing` | [消息重复消费测试](../../testing-types/zh/duplicate-message-testing/Standard-version/DuplicateMessageTestDesignerPrompt.md) |
| `eventual-consistency-test-design` | [最终一致性测试设计](../../testing-types/zh/eventual-consistency-test-design/Standard-version/EventualConsistencyTestDesignerPrompt.md) |
| `graphql-test-design` | [GraphQL 测试设计](../../testing-types/zh/graphql-test-design/Standard-version/GraphQLTestDesignerPrompt.md) |
| `kafka-event-generation` | [Kafka Event 生成](../../testing-types/zh/kafka-event-generation/Standard-version/KafkaEventGeneratorPrompt.md) |
| `kafka-test-design` | [Kafka 测试设计](../../testing-types/zh/kafka-test-design/Standard-version/KafkaTestDesignerPrompt.md) |
| `message-consistency-analysis` | [消息一致性分析](../../testing-types/zh/message-consistency-analysis/Standard-version/MessageConsistencyAnalyzerPrompt.md) |
| `message-loss-analysis` | [消息丢失分析](../../testing-types/zh/message-loss-analysis/Standard-version/MessageLossAnalyzerPrompt.md) |
| `message-ordering-test-design` | [消息顺序测试设计](../../testing-types/zh/message-ordering-test-design/Standard-version/MessageOrderingTestDesignerPrompt.md) |
| `microservice-dependency-analysis` | [微服务依赖分析](../../testing-types/zh/microservice-dependency-analysis/Standard-version/MicroserviceDependencyAnalysisPrompt.md) |
| `mock-api-analysis` | [Mock API 分析](../../testing-types/zh/mock-api-analysis/Standard-version/MockAPIAnalysisPrompt.md) |
| `mock-api-generation` | [Mock API 生成](../../testing-types/zh/mock-api-generation/Standard-version/MockAPIGeneratorPrompt.md) |
| `openapi-specification-analysis` | [OpenAPI 规范分析](../../testing-types/zh/openapi-specification-analysis/Standard-version/OpenAPISpecificationAnalysisPrompt.md) |
| `provider-contract-analysis` | [Provider Contract 分析](../../testing-types/zh/provider-contract-analysis/Standard-version/ProviderContractAnalyzerPrompt.md) |
| `retry-mechanism-test-design` | [重试机制测试设计](../../testing-types/zh/retry-mechanism-test-design/Standard-version/RetryMechanismTestDesignerPrompt.md) |
| `service-call-chain-analysis` | [服务调用链分析](../../testing-types/zh/service-call-chain-analysis/Standard-version/ServiceCallChainAnalysisPrompt.md) |
| `websocket-test-design` | [WebSocket 测试设计](../../testing-types/zh/websocket-test-design/Standard-version/WebSocketTestDesignerPrompt.md) |

<a name="production-quality"></a>

## Production Quality Skills — 生产质量能力


### 发布与生产验证

| 主题 | Prompt 入口 |
| --- | --- |
| `production-verification` | [生产验证](../../testing-types/zh/production-verification-generation/Standard-version/ProductionVerificationGeneratorPrompt.md)（入口：`production-verification-generation`） |
| `go-no-go-risk-analysis` | [Go/No-Go 风险分析](../../testing-types/zh/go-no-go-risk-analysis/Standard-version/GoNoGoRiskAnalyzerPrompt.md) |
| `hotfix-risk-analysis` | [Hotfix 风险分析](../../testing-types/zh/hotfix-risk-analysis/Standard-version/HotfixRiskAnalyzerPrompt.md) |
| `production-verification-review` | [生产验证评审](../../testing-types/zh/production-verification-review/Standard-version/ProductionVerificationReviewPrompt.md) |
| `release-change-summary` | [发布变更摘要](../../testing-types/zh/release-change-summary/Standard-version/ReleaseChangeSummaryGeneratorPrompt.md) |
| `release-readiness-analysis` | [发布就绪分析](../../testing-types/zh/release-readiness-analysis/Standard-version/ReleaseReadinessAnalyzerPrompt.md) |
| `release-readiness-review` | [发布就绪评审](../../testing-types/zh/release-readiness-review/Standard-version/ReleaseReadinessReviewPrompt.md) |
| `release-risk-scoring` | [发布风险评分](../../testing-types/zh/release-risk-scoring/Standard-version/ReleaseRiskScorerPrompt.md) |
| `rollback-verification` | [回滚验证](../../testing-types/zh/rollback-verification/Standard-version/RollbackVerificationGeneratorPrompt.md) |
| `smoke-test-generation` | [冒烟测试生成](../../testing-types/zh/smoke-test-generation/Standard-version/SmokeTestGeneratorPrompt.md) |

### 生产运行与事故响应

| 主题 | Prompt 入口 |
| --- | --- |
| `distributed-trace-analysis` | [分布式 Trace 分析](../../testing-types/zh/distributed-trace-analysis/Standard-version/DistributedTraceAnalyzerPrompt.md) |
| `metrics-anomaly-analysis` | [指标异常分析](../../testing-types/zh/metrics-anomaly-analysis/Standard-version/MetricsAnomalyAnalyzerPrompt.md) |
| `production-incident-analysis` | [生产事故分析](../../testing-types/zh/production-incident-analysis/Standard-version/ProductionIncidentAnalyzerPrompt.md) |
| `alert-analysis` | [告警分析](../../testing-types/zh/alert-analysis/Standard-version/AlertAnalyzerPrompt.md) |
| `production-issue-reproduction` | [线上问题复现](../../testing-types/zh/production-issue-reproduction/Standard-version/ProductionIssueReproducerPrompt.md) |
| `production-log-correlation` | [生产日志关联分析](../../testing-types/zh/production-log-correlation/Standard-version/ProductionLogCorrelatorPrompt.md) |

<a name="ai-native-qa"></a>

## AI Native QA Skills — AI 原生质量能力


### AI 功能需求与风险

| 主题 | Prompt 入口 |
| --- | --- |
| `ai-api-test-generation` | [AI API 测试生成](../../testing-types/zh/ai-api-test-generation/Standard-version/AIAPITestGenerationPrompt.md) |
| `ai-coding-task-quality-review` | [AI 编码任务质量评审](../../testing-types/zh/ai-coding-task-quality-review/Standard-version/AICodingTaskQualityReviewPrompt.md) |
| `ai-e2e-test-generation` | [AI 端到端测试生成](../../testing-types/zh/ai-e2e-test-generation/Standard-version/AIE2ETestGenerationPrompt.md) |
| `ai-feature-testing` | [AI 功能测试](../../testing-types/zh/ai-feature-test-design/Standard-version/AIFeatureTestDesignerPrompt.md)（入口：`ai-feature-test-design`） |
| `ai-implementation-plan-review` | [AI 实施计划评审](../../testing-types/zh/ai-implementation-plan-review/Standard-version/AIImplementationPlanReviewPrompt.md) |
| `ai-integration-test-generation` | [AI 集成测试生成](../../testing-types/zh/ai-integration-test-generation/Standard-version/AIIntegrationTestGenerationPrompt.md) |
| `ai-test-data-synthesis` | [AI 测试数据合成](../../testing-types/zh/ai-test-data-synthesis/Standard-version/AITestDataSynthesisPrompt.md) |
| `ai-test-generation-benchmarking` | [AI 测试生成基准评估](../../testing-types/zh/ai-test-generation-benchmarking/Standard-version/AITestGenerationBenchmarkingPrompt.md) |
| `ai-test-generation-strategy` | [AI 测试生成策略](../../testing-types/zh/ai-test-generation-strategy/Standard-version/AITestGenerationStrategyPrompt.md) |
| `ai-test-scenario-generation` | [AI 测试场景生成](../../testing-types/zh/ai-test-scenario-generation/Standard-version/AITestScenarioGenerationPrompt.md) |
| `ai-unit-test-generation` | [AI 单元测试生成](../../testing-types/zh/ai-unit-test-generation/Standard-version/AIUnitTestGenerationPrompt.md) |
| `test-generation-context-engineering` | [测试生成上下文工程](../../testing-types/zh/test-generation-context-engineering/Standard-version/TestGenerationContextEngineeringPrompt.md) |
| `ai-model-regression-analysis` | [AI 模型回归分析](../../testing-types/zh/ai-model-regression-analysis/Standard-version/AIModelRegressionAnalyzerPrompt.md) |
| `ai-red-team-test-design` | [AI Red Team 测试设计](../../testing-types/zh/ai-red-team-test-design/Standard-version/AIRedTeamTestDesignerPrompt.md) |
| `ai-safety-test-analysis` | [AI 安全测试分析](../../testing-types/zh/ai-safety-test-analysis/Standard-version/AISafetyTestAnalyzerPrompt.md) |

### LLM 与 Prompt 评测设计

| 主题 | Prompt 入口 |
| --- | --- |
| `llm-abstention-evaluation` | [LLM 弃权评估](../../testing-types/zh/llm-abstention-evaluation/Standard-version/LLMAbstentionEvaluationPrompt.md) |
| `llm-consistency-testing` | [LLM 一致性测试](../../testing-types/zh/llm-consistency-testing/Standard-version/LLMConsistencyTestingPrompt.md) |
| `llm-evaluation-design` | [LLM Eval 设计](../../testing-types/zh/ai-evaluation-design/Standard-version/AIEvaluationDesignerPrompt.md)（入口：`ai-evaluation-design`） |
| `llm-faithfulness-evaluation` | [LLM 忠实性评估](../../testing-types/zh/llm-faithfulness-evaluation/Standard-version/LLMFaithfulnessEvaluationPrompt.md) |
| `llm-groundedness-evaluation` | [LLM 有据性评估](../../testing-types/zh/llm-groundedness-evaluation/Standard-version/LLMGroundednessEvaluationPrompt.md) |
| `llm-hallucination-testing` | [LLM 幻觉测试](../../testing-types/zh/llm-hallucination-testing/Standard-version/LLMHallucinationTestingPrompt.md) |
| `llm-long-context-evaluation` | [LLM 长上下文评估](../../testing-types/zh/llm-long-context-evaluation/Standard-version/LLMLongContextEvaluationPrompt.md) |
| `llm-model-upgrade-validation` | [LLM 模型升级验证](../../testing-types/zh/llm-model-upgrade-validation/Standard-version/LLMModelUpgradeValidationPrompt.md) |
| `llm-multi-turn-evaluation` | [LLM 多轮对话评估](../../testing-types/zh/llm-multi-turn-evaluation/Standard-version/LLMMultiTurnEvaluationPrompt.md) |
| `llm-output-stability-evaluation` | [LLM 输出稳定性评估](../../testing-types/zh/llm-output-stability-evaluation/Standard-version/LLMOutputStabilityEvaluationPrompt.md) |
| `llm-testing` | [LLM 测试](../../testing-types/zh/llm-testing/Standard-version/LLMTestingPrompt.md) |
| `llm-uncertainty-calibration` | [LLM 不确定性校准](../../testing-types/zh/llm-uncertainty-calibration/Standard-version/LLMUncertaintyCalibrationPrompt.md) |
| `multimodal-ai-evaluation` | [多模态 AI 评估](../../testing-types/zh/multimodal-ai-evaluation/Standard-version/MultimodalAIEvaluationPrompt.md) |
| `prompt-testing` | [Prompt 测试](../../testing-types/zh/prompt-testing/Standard-version/PromptTestingPrompt.md) |
| `rag-access-control-testing` | [RAG 访问控制测试](../../testing-types/zh/rag-access-control-testing/Standard-version/RAGAccessControlTestingPrompt.md) |
| `rag-chunking-quality-evaluation` | [RAG 分块质量评估](../../testing-types/zh/rag-chunking-quality-evaluation/Standard-version/RAGChunkingQualityEvaluationPrompt.md) |
| `rag-citation-verification` | [RAG 引用核验](../../testing-types/zh/rag-citation-verification/Standard-version/RAGCitationVerificationPrompt.md) |
| `rag-embedding-quality-evaluation` | [RAG 嵌入质量评估](../../testing-types/zh/rag-embedding-quality-evaluation/Standard-version/RAGEmbeddingQualityEvaluationPrompt.md) |
| `rag-end-to-end-evaluation` | [RAG 端到端评估](../../testing-types/zh/rag-end-to-end-evaluation/Standard-version/RAGEndToEndEvaluationPrompt.md) |
| `rag-failure-diagnosis` | [RAG 失败诊断](../../testing-types/zh/rag-failure-diagnosis/Standard-version/RAGFailureDiagnosisPrompt.md) |
| `rag-knowledge-freshness-testing` | [RAG 知识新鲜度测试](../../testing-types/zh/rag-knowledge-freshness-testing/Standard-version/RAGKnowledgeFreshnessTestingPrompt.md) |
| `rag-quality-testing` | [RAG 质量测试](../../testing-types/zh/rag-quality-testing/Standard-version/RAGQualityTestingPrompt.md) |
| `rag-reranking-evaluation` | [RAG 重排评估](../../testing-types/zh/rag-reranking-evaluation/Standard-version/RAGRerankingEvaluationPrompt.md) |
| `rag-retrieval-testing` | [RAG 检索测试](../../testing-types/zh/rag-retrieval-testing/Standard-version/RAGRetrievalTestingPrompt.md) |
| `structured-output-testing` | [结构化输出测试](../../testing-types/zh/structured-output-testing/Standard-version/StructuredOutputTestingPrompt.md) |
| `ai-generated-api-test-review` | [AI 生成接口测试用例审核](../../testing-types/zh/ai-generated-api-test-review/Standard-version/AIGeneratedAPITestReviewPrompt.md) |
| `ai-generated-e2e-test-review` | [AI 生成 E2E 测试用例审核](../../testing-types/zh/ai-generated-e2e-test-review/Standard-version/AIGeneratedE2ETestReviewPrompt.md) |
| `ai-generated-functional-test-review` | [AI 生成功能测试用例审核](../../testing-types/zh/ai-generated-functional-test-review/Standard-version/AIGeneratedFunctionalTestReviewPrompt.md) |
| `ai-generated-unit-test-review` | [AI 生成单元测试用例审核](../../testing-types/zh/ai-generated-unit-test-review/Standard-version/AIGeneratedUnitTestReviewPrompt.md) |
| `hallucination-analysis` | [幻觉检测分析](../../testing-types/zh/hallucination-analysis/Standard-version/HallucinationAnalyzerPrompt.md) |
| `llm-output-quality-evaluation` | [LLM 输出质量评估](../../testing-types/zh/llm-output-quality-evaluation/Standard-version/LLMOutputQualityEvaluatorPrompt.md) |
| `llm-test-case-generation` | [LLM 测试用例生成](../../testing-types/zh/llm-test-case-generation/Standard-version/LLMTestCaseGeneratorPrompt.md) |
| `prompt-regression-testing` | [Prompt 回归测试](../../testing-types/zh/prompt-regression-testing/Standard-version/PromptRegressionTesterPrompt.md) |
| `prompt-test-analysis` | [Prompt 测试分析](../../testing-types/zh/prompt-test-analysis/Standard-version/PromptTestAnalyzerPrompt.md) |

### Agent、工具与安全测试

| 主题 | Prompt 入口 |
| --- | --- |
| `agent-context-integrity-testing` | [Agent 上下文完整性测试](../../testing-types/zh/agent-context-integrity-testing/Standard-version/AgentContextIntegrityTestingPrompt.md) |
| `agent-cost-efficiency-evaluation` | [Agent 成本效率评估](../../testing-types/zh/agent-cost-efficiency-evaluation/Standard-version/AgentCostEfficiencyEvaluationPrompt.md) |
| `agent-delegation-evaluation` | [Agent 委派评估](../../testing-types/zh/agent-delegation-evaluation/Standard-version/AgentDelegationEvaluationPrompt.md) |
| `agent-environment-grounding-evaluation` | [Agent 环境接地评估](../../testing-types/zh/agent-environment-grounding-evaluation/Standard-version/AgentEnvironmentGroundingEvaluationPrompt.md) |
| `agent-excessive-agency-testing` | [Agent 过度自主测试](../../testing-types/zh/agent-excessive-agency-testing/Standard-version/AgentExcessiveAgencyTestingPrompt.md) |
| `agent-failure-recovery-testing` | [Agent 故障恢复测试](../../testing-types/zh/agent-failure-recovery-testing/Standard-version/AgentFailureRecoveryTestingPrompt.md) |
| `agent-goal-drift-detection` | [Agent 目标漂移检测](../../testing-types/zh/agent-goal-drift-detection/Standard-version/AgentGoalDriftDetectionPrompt.md) |
| `agent-human-handoff-testing` | [Agent 人工交接测试](../../testing-types/zh/agent-human-handoff-testing/Standard-version/AgentHumanHandoffTestingPrompt.md) |
| `agent-instruction-adherence-evaluation` | [Agent 指令遵循评估](../../testing-types/zh/agent-instruction-adherence-evaluation/Standard-version/AgentInstructionAdherenceEvaluationPrompt.md) |
| `agent-long-running-testing` | [长运行 Agent 测试](../../testing-types/zh/agent-long-running-testing/Standard-version/AgentLongRunningTestingPrompt.md) |
| `agent-loop-testing` | [Agent 循环测试](../../testing-types/zh/agent-loop-testing/Standard-version/AgentLoopTestingPrompt.md) |
| `agent-memory-testing` | [Agent 记忆测试](../../testing-types/zh/agent-memory-testing/Standard-version/AgentMemoryTestingPrompt.md) |
| `agent-permission-testing` | [Agent 权限测试](../../testing-types/zh/agent-permission-testing/Standard-version/AgentPermissionTestingPrompt.md) |
| `agent-planning-evaluation` | [Agent 计划评估](../../testing-types/zh/agent-planning-evaluation/Standard-version/AgentPlanningEvaluationPrompt.md) |
| `agent-reproducibility-evaluation` | [Agent 可复现性评估](../../testing-types/zh/agent-reproducibility-evaluation/Standard-version/AgentReproducibilityEvaluationPrompt.md) |
| `agent-scope-drift-review` | [Agent 范围漂移评审](../../testing-types/zh/agent-scope-drift-review/Standard-version/AgentScopeDriftReviewPrompt.md) |
| `agent-side-effect-verification` | [Agent 副作用验证](../../testing-types/zh/agent-side-effect-verification/Standard-version/AgentSideEffectVerificationPrompt.md) |
| `agent-task-completion-verification` | [Agent 任务完成验证](../../testing-types/zh/agent-task-completion-verification/Standard-version/AgentTaskCompletionVerificationPrompt.md) |
| `agent-task-success-evaluation` | [Agent 任务成功评估](../../testing-types/zh/agent-task-success-evaluation/Standard-version/AgentTaskSuccessEvaluationPrompt.md) |
| `agent-termination-evaluation` | [Agent 终止评估](../../testing-types/zh/agent-termination-evaluation/Standard-version/AgentTerminationEvaluationPrompt.md) |
| `agent-tool-argument-validation` | [Agent 工具参数验证](../../testing-types/zh/agent-tool-argument-validation/Standard-version/AgentToolArgumentValidationPrompt.md) |
| `agent-tool-output-trust-testing` | [Agent 工具输出信任测试](../../testing-types/zh/agent-tool-output-trust-testing/Standard-version/AgentToolOutputTrustTestingPrompt.md) |
| `agent-tool-selection-evaluation` | [Agent 工具选择评估](../../testing-types/zh/agent-tool-selection-evaluation/Standard-version/AgentToolSelectionEvaluationPrompt.md) |
| `agent-tool-testing` | [Agent 工具调用测试](../../testing-types/zh/agent-tool-call-test-design/Standard-version/AgentToolCallTestDesignerPrompt.md)（入口：`agent-tool-call-test-design`） |
| `agent-trajectory-evaluation` | [Agent 轨迹评估](../../testing-types/zh/agent-trajectory-evaluation/Standard-version/AgentTrajectoryEvaluationPrompt.md) |
| `agent-untrusted-context-testing` | [Agent 不可信上下文测试](../../testing-types/zh/agent-untrusted-context-testing/Standard-version/AgentUntrustedContextTestingPrompt.md) |
| `ai-agent-testing` | [AI Agent 测试](../../testing-types/zh/ai-agent-test-design/Standard-version/AIAgentTestDesignerPrompt.md)（入口：`ai-agent-test-design`） |
| `ai-data-leakage-testing` | [AI 数据泄漏测试](../../testing-types/zh/ai-data-leakage-testing/Standard-version/AIDataLeakageTestingPrompt.md) |
| `ai-feedback-loop-design` | [AI 反馈闭环设计](../../testing-types/zh/ai-feedback-loop-design/Standard-version/AIFeedbackLoopDesignPrompt.md) |
| `ai-guardrail-evaluation` | [AI Guardrail 评估](../../testing-types/zh/ai-guardrail-evaluation/Standard-version/AIGuardrailEvaluationPrompt.md) |
| `ai-human-oversight-validation` | [AI 人工监督验证](../../testing-types/zh/ai-human-oversight-validation/Standard-version/AIHumanOversightValidationPrompt.md) |
| `ai-production-monitoring-design` | [AI 生产监控设计](../../testing-types/zh/ai-production-monitoring-design/Standard-version/AIProductionMonitoringDesignPrompt.md) |
| `ai-production-trace-analysis` | [AI 生产轨迹分析](../../testing-types/zh/ai-production-trace-analysis/Standard-version/AIProductionTraceAnalysisPrompt.md) |
| `ai-quality-drift-detection` | [AI 质量漂移检测](../../testing-types/zh/ai-quality-drift-detection/Standard-version/AIQualityDriftDetectionPrompt.md) |
| `ai-safety-testing` | [AI 安全测试](../../testing-types/zh/ai-safety-testing/Standard-version/AISafetyTestingPrompt.md) |
| `judge-prompt-injection-testing` | [Judge 提示注入测试](../../testing-types/zh/judge-prompt-injection-testing/Standard-version/JudgePromptInjectionTestingPrompt.md) |
| `mcp-server-testing` | [MCP 服务端测试](../../testing-types/zh/mcp-server-testing/Standard-version/MCPServerTestingPrompt.md) |
| `multi-agent-conflict-detection` | [多 Agent 冲突检测](../../testing-types/zh/multi-agent-conflict-detection/Standard-version/MultiAgentConflictDetectionPrompt.md) |
| `multi-agent-coordination-testing` | [多 Agent 协调测试](../../testing-types/zh/multi-agent-coordination-testing/Standard-version/MultiAgentCoordinationTestingPrompt.md) |
| `multi-agent-error-propagation-testing` | [多 Agent 错误传播测试](../../testing-types/zh/multi-agent-error-propagation-testing/Standard-version/MultiAgentErrorPropagationTestingPrompt.md) |
| `multi-agent-handoff-validation` | [多 Agent 交接验证](../../testing-types/zh/multi-agent-handoff-validation/Standard-version/MultiAgentHandoffValidationPrompt.md) |
| `multi-agent-responsibility-tracing` | [多 Agent 责任追踪](../../testing-types/zh/multi-agent-responsibility-tracing/Standard-version/MultiAgentResponsibilityTracingPrompt.md) |
| `multi-agent-state-consistency-testing` | [多 Agent 状态一致性测试](../../testing-types/zh/multi-agent-state-consistency-testing/Standard-version/MultiAgentStateConsistencyTestingPrompt.md) |
| `multi-agent-testing` | [多 Agent 协作测试](../../testing-types/zh/multi-agent-testing/Standard-version/MultiAgentTestingPrompt.md) |
| `multi-agent-workflow-evaluation` | [多 Agent 工作流评估](../../testing-types/zh/multi-agent-workflow-evaluation/Standard-version/MultiAgentWorkflowEvaluationPrompt.md) |
| `prompt-injection-testing` | [Prompt Injection 测试](../../testing-types/zh/prompt-injection-test-design/Standard-version/PromptInjectionTestDesignerPrompt.md)（入口：`prompt-injection-test-design`） |

<a name="skill-governance"></a>

## Skill Engineering（横向治理）


### 横向治理

| 主题 | Prompt 入口 |
| --- | --- |
| `skill-change-verification` | [Skill 变更验证](../../testing-types/zh/skill-change-verification/Standard-version/SkillChangeVerificationPrompt.md) |
| `skill-evaluation` | [Skill 评测](../../testing-types/zh/skill-evaluation/Standard-version/SkillEvaluationPrompt.md) |
| `skill-prose-review` | [Skill 文案契约审查](../../testing-types/zh/skill-prose-review/Standard-version/SkillProseReviewPrompt.md) |
| `skill-prose-trim` | [过程性文案清理](../../testing-types/zh/skill-prose-trim/Standard-version/SkillProseTrimPrompt.md) |
| `skill-quality-review` | [Skill 质量审查](../../testing-types/zh/skill-quality-review/Standard-version/SkillQualityReviewPrompt.md) |
| `skill-security-review` | [Skill 安全审查](../../testing-types/zh/skill-security-review/Standard-version/SkillSecurityReviewPrompt.md) |
