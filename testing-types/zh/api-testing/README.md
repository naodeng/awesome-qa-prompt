# API测试 (API Testing)

[English](../../en/api-testing/README.md) | 简体中文

## 模块简介

API测试模块提供了全面的API测试策略和方法指导，涵盖REST、GraphQL、SOAP等各种API协议的测试，帮助测试团队从功能、性能、安全、可靠性等多维度验证API质量，确保微服务架构和API驱动系统的稳定性。

## 核心特性

### 🔌 多协议支持

- **REST API测试：** HTTP方法、状态码、资源设计等RESTful API测试
- **GraphQL API测试：** 查询、变更、订阅等GraphQL特性测试
- **SOAP API测试：** 基于XML的SOAP协议API测试
- **gRPC API测试：** 基于Protocol Buffers的高性能API测试
- **WebSocket API测试：** 实时双向通信API测试

### 🎯 全维度测试

- **功能测试：** API功能正确性和完整性验证
- **性能测试：** 响应时间、吞吐量、并发能力测试
- **安全测试：** 认证授权、输入验证、数据保护测试
- **可靠性测试：** 稳定性、容错能力、恢复能力测试
- **兼容性测试：** 版本兼容性和向后兼容性测试

### 🤖 高度自动化

- **自动化测试脚本：** 高质量的API自动化测试脚本
- **CI/CD集成：** 与持续集成/持续部署流程无缝集成
- **契约测试：** 消费者驱动的契约测试自动化
- **数据驱动测试：** 基于数据驱动的测试用例设计

### 📊 专业报告

- **测试覆盖率分析：** API接口测试覆盖情况统计
- **性能指标报告：** 详细的性能测试结果分析
- **安全评估报告：** 专业的API安全风险评估
- **问题跟踪管理：** 完整的问题发现和跟踪机制

## 版本选择建议

- [完整版](Standard-version/APITestingPrompt.md) — 默认选择，适合完整分析与交付。
- [精简版](Standard-version/APITestingPrompt_Lite.md) — 目标明确时快速提取重点。

### 中文提示词

- **文件：** [APITestingPrompt.md](Standard-version/APITestingPrompt.md)
- **角色：** 资深API测试专家 (10年+API测试经验)
- **适用场景：** 中文项目团队，微服务架构API测试

### 英文提示词

- **文件：** [APITestingPrompt.md](../../en/api-testing/Standard-version/APITestingPrompt.md)
- **角色：** Senior API Testing Expert
- **适用场景：** 国际化团队，英文项目环境

## 使用指南

### 快速开始

1. **选择提示词文件**
   - 中文项目使用 [APITestingPrompt.md](Standard-version/APITestingPrompt.md)
   - 英文项目使用 [APITestingPrompt.md](../../en/api-testing/Standard-version/APITestingPrompt.md)

2. **准备输入材料**
   ```
   API文档：[OpenAPI/Swagger规范文档]
   系统架构：[微服务架构图和API依赖关系]
   测试需求：[功能、性能、安全测试要求]
   环境信息：[测试环境配置和访问信息]
   ```

3. **获取API测试方案**
   - 完整的API测试策略和计划
   - 详细的测试用例和自动化脚本
   - 专业的性能和安全测试方案
   - 全面的测试报告和分析

### 应用场景

#### 1. REST API功能测试

```markdown
测试重点：HTTP方法、状态码、请求响应、数据验证
测试工具：Postman、REST Assured、Karate DSL
自动化程度：100%
预期收益：确保API功能正确性和数据完整性
```

#### 2. GraphQL API测试

```markdown
测试重点：查询优化、N+1问题、权限控制、模式验证
测试工具：GraphQL Playground、Apollo Studio
自动化程度：90%
预期收益：保证GraphQL API的性能和安全性
```

#### 3. API性能测试

```markdown
测试重点：响应时间、吞吐量、并发处理、资源使用
测试工具：JMeter、K6、Artillery、Gatling
自动化程度：95%
预期收益：验证API在高负载下的性能表现
```

#### 4. API安全测试

```markdown
测试重点：认证授权、输入验证、数据泄露、注入攻击
测试工具：OWASP ZAP、Burp Suite、Postman
自动化程度：80%
预期收益：发现和修复API安全漏洞
```

## 测试方法

### REST API测试方法

#### HTTP方法测试

- **GET请求：** 数据查询和获取测试
- **POST请求：** 数据创建和提交测试
- **PUT请求：** 数据更新和替换测试
- **DELETE请求：** 数据删除和清理测试
- **PATCH请求：** 数据部分更新测试

#### 状态码验证

- **2xx成功：** 200 OK、201 Created、204 No Content
- **4xx客户端错误：** 400 Bad Request、401 Unauthorized、404 Not Found
- **5xx服务器错误：** 500 Internal Server Error、503 Service Unavailable

#### 数据验证

- **请求数据验证：** 参数格式、必填字段、数据类型
- **响应数据验证：** 数据结构、字段完整性、业务逻辑
- **边界值测试：** 最大值、最小值、空值、特殊字符

### GraphQL API测试方法

#### 查询测试

- **简单查询：** 单字段和多字段查询
- **嵌套查询：** 关联数据的嵌套查询
- **条件查询：** 带参数和过滤条件的查询
- **分页查询：** 大数据集的分页处理

#### 变更测试

- **数据创建：** 新数据的创建操作
- **数据更新：** 现有数据的更新操作
- **数据删除：** 数据的删除操作
- **批量操作：** 批量数据处理操作

#### 订阅测试

- **实时订阅：** 实时数据变化订阅
- **连接管理：** WebSocket连接管理
- **错误处理：** 订阅过程中的错误处理
- **性能测试：** 大量订阅的性能测试

### 契约测试方法

#### 消费者驱动契约

- **契约定义：** 消费者定义API期望
- **契约验证：** 提供者验证契约实现
- **契约演进：** 契约版本管理和演进
- **契约测试：** 自动化契约测试执行

#### Pact测试框架

- **消费者测试：** 消费者端契约测试
- **提供者测试：** 提供者端契约验证
- **Pact Broker：** 契约管理和共享
- **CI/CD集成：** 契约测试的持续集成

## 工具推荐

### 功能测试工具

- **Postman：** 可视化API测试和协作平台
- **Insomnia：** 现代化的API测试工具
- **REST Assured：** Java生态的API测试框架
- **Karate DSL：** BDD风格的API测试框架
- **pytest + requests：** Python的API测试解决方案

### 性能测试工具

- **JMeter：** 开源的性能测试工具
- **K6：** 现代化的负载测试工具
- **Artillery：** 轻量级的性能测试工具
- **Gatling：** 高性能的负载测试工具
- **Locust：** Python编写的性能测试工具

### 安全测试工具

- **OWASP ZAP：** 开源Web应用安全扫描器
- **Burp Suite：** 专业Web应用安全测试平台
- **Postman Security：** Postman内置的安全测试功能
- **API Security Scanner：** 专门的API安全扫描工具

### 契约测试工具

- **Pact：** 消费者驱动的契约测试框架
- **Spring Cloud Contract：** Spring生态的契约测试
- **Swagger Codegen：** 基于OpenAPI的代码生成
- **Dredd：** API文档测试工具

### 监控和分析工具

- **Swagger UI：** API文档可视化工具
- **API Gateway：** API网关和管理平台
- **Grafana：** 性能监控和可视化
- **ELK Stack：** 日志分析和监控

## 最佳实践

### 1. 测试设计原则

- **分层测试：** 单元、集成、端到端分层测试
- **左移测试：** 在开发早期引入API测试
- **数据驱动：** 使用数据驱动的测试设计
- **契约优先：** 基于API契约的测试设计

### 2. 自动化策略

- **测试金字塔：** 大量单元测试，适量集成测试，少量UI测试
- **CI/CD集成：** 将API测试集成到持续集成流程
- **并行执行：** 并行执行测试以提高效率
- **失败快速反馈：** 快速发现和反馈测试失败

### 3. 数据管理

- **测试数据隔离：** 确保测试数据不相互影响
- **数据清理：** 测试后及时清理临时数据
- **数据版本管理：** 管理不同版本的测试数据
- **敏感数据保护：** 保护测试中的敏感数据

### 4. 环境管理

- **环境一致性：** 保持测试环境与生产环境一致
- **环境隔离：** 不同测试阶段使用不同环境
- **配置管理：** 统一管理不同环境的配置
- **服务虚拟化：** 使用Mock服务模拟依赖

### 5. 报告和分析

- **测试报告：** 基于真实执行数据整理详细的测试报告
- **趋势分析：** 分析测试结果的趋势变化
- **问题跟踪：** 跟踪和管理发现的问题
- **度量指标：** 建立API测试的度量指标体系

## 成功案例

### 案例1：电商平台API测试

- **背景：** 大型电商平台，微服务架构，API数量500+
- **方案：** 分层API测试 + 契约测试 + 性能测试
- **效果：** API缺陷发现率提升60%，回归测试时间减少80%

### 案例2：金融系统API安全测试

- **背景：** 金融支付系统，安全要求极高
- **方案：** 全面API安全测试 + 合规性验证
- **效果：** 发现安全漏洞20+，通过安全认证，零安全事故

### 案例3：SaaS平台API自动化

- **背景：** SaaS平台，API频繁变更，手动测试效率低
- **方案：** 高度自动化API测试 + CI/CD集成
- **效果：** 测试自动化率达到95%，发布频率提升3倍

## 技能要求

### 基础技能

- **API协议理解：** 深入理解REST、GraphQL、SOAP等协议
- **HTTP协议：** 熟悉HTTP方法、状态码、头部等
- **JSON/XML：** 熟练处理JSON和XML数据格式
- **测试工具：** 熟练使用各种API测试工具

### 进阶技能

- **编程能力：** 掌握至少一种编程语言（Java、Python、JavaScript）
- **自动化框架：** 熟悉API自动化测试框架
- **性能测试：** 具备API性能测试设计和执行能力
- **安全测试：** 了解API安全威胁和测试方法

### 专业技能

- **微服务架构：** 理解微服务架构和API设计模式
- **DevOps实践：** 熟悉CI/CD流程和工具
- **容器技术：** 了解Docker、Kubernetes等容器技术
- **云平台：** 熟悉云平台的API服务和测试

## 发展趋势

### 技术趋势

- **GraphQL普及：** GraphQL在API设计中的广泛应用
- **gRPC增长：** 高性能gRPC协议的快速发展
- **Serverless API：** 无服务器架构下的API测试
- **AI辅助测试：** AI技术在API测试中的应用

### 方法趋势

- **契约测试：** 消费者驱动契约测试的普及
- **API优先：** API优先的开发和测试方法
- **实时测试：** 生产环境的实时API监控测试
- **混沌工程：** API系统的混沌工程实践

### 工具趋势

- **云原生工具：** 云原生API测试工具的发展
- **低代码测试：** 低代码/无代码API测试平台
- **智能化测试：** 智能化的API测试生成和执行
- **可观测性：** API测试的可观测性和监控

## 学习资源

### 书籍推荐

- 《RESTful Web APIs》- Leonard Richardson
- 《API Design Patterns》- JJ Geewax
- 《Testing Web APIs》- Mark Winteringham
- 《GraphQL in Action》- Samer Buna

### 在线资源

- **Postman Learning Center：** Postman官方学习资源
- **REST API Tutorial：** REST API设计和测试教程
- **GraphQL.org：** GraphQL官方文档和教程
- **OWASP API Security：** API安全测试指南

### 实践平台

- **JSONPlaceholder：** 免费的REST API测试服务
- **GraphQL Playground：** GraphQL查询测试工具
- **Postman Public API Network：** 公共API测试资源
- **API Testing Dojo：** API测试练习平台

## 贡献指南

欢迎为API测试模块贡献内容：

1. **分享案例：** 分享API测试成功案例和经验
2. **完善方法：** 补充API测试方法和技巧
3. **工具推荐：** 推荐新的API测试工具和框架
4. **最佳实践：** 总结API测试的最佳实践

## 许可证

本模块遵循 PolyForm Noncommercial License 1.0.0 许可证，详见项目根目录的 LICENSE 文件。

---

**让API测试成为质量保证的坚实基石！** 🔌⚡
