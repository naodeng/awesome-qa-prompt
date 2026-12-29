# Test Reporting

English | [简体中文](../../zh/test-reporting/README.md)

## Module Overview

Provide the scope and available records. With plans alone, list verification gaps only. Tie execution facts to versions and records. Separate conflicting data. Authorized people decide on release and risk acceptance.

The Test Reporting module provides comprehensive test reporting guidance, helping testing teams create clear, insightful, and actionable test reports to communicate test results, quality status, and risks to stakeholders.

## Core Features

### 📊 Complete Report Structure

- **Executive Summary:** High-level overview for stakeholders
- **Test Metrics:** Quantitative test execution data
- **Quality Assessment:** Overall quality evaluation
- **Risk Analysis:** Identified risks and mitigation strategies

### 🎯 Key Metrics

Use only supported metrics. State version, time window and denominator. Separate first attempts from retries. Omit rates for missing or zero denominators. Keep unknown results separate from confirmed non-execution.

- **Test Coverage:** Requirements and code coverage
- **Test Execution:** Pass/fail rates, execution progress
- **Defect Metrics:** Defect density, severity distribution
- **Trend Analysis:** Quality trends over time

### 🔍 Optional visualization suggestions

- **Charts and Graphs:** Visual representation of metrics
- **Dashboards:** Possible views for a human-maintained dashboard
- **Trend Lines:** Historical data visualization
- **Heat Maps:** Risk and coverage visualization

### 🌐 Report Types

- **Daily Reports:** Daily test execution status
- **Sprint Reports:** Sprint-level quality summary
- **Release Reports:** Release readiness assessment
- **Executive Reports:** High-level quality overview

## Version Selection Guide

- [Full](Standard-version/TestReportingPrompt.md) — Default for detailed analysis and deliverables.
- [Lite](Standard-version/TestReportingPrompt_Lite.md) — Focus on essentials for a narrow task.

### English Prompts

- **File:** [TestReportingPrompt.md](Standard-version/TestReportingPrompt.md)
- **Role:** Senior Test Reporting Analyst
- **Use Case:** International teams, English project environments

### Chinese Prompts

- **File:** [TestReportingPrompt.md](../../zh/test-reporting/Standard-version/TestReportingPrompt.md)
- **Role:** Senior Test Reporting Analyst
- **Use Case:** Chinese project teams, test reporting requirements

### Lite Version Prompts

- **File:** [TestReportingPrompt_Lite.md](Standard-version/TestReportingPrompt_Lite.md)
- **Features:** Quick start, focused on core reporting elements
- **Use Case:** Quick test reporting and status updates

## Usage Guide

### Quick Start

1. **Select Prompt File**
   - Full Version: Comprehensive test reporting with detailed analysis
   - Lite Version: Quick test status reporting with key metrics

2. **Prepare Input Materials**
   ```
   Test Results: [Test execution results and metrics]
   Defect Data: [Defect tracking data]
   Coverage Data: [Test coverage information]
   Timeline: [Project timeline and milestones]
   ```

3. **Get Professional Test Report**
   - Well-structured report format
   - Supported metrics with denominators and sources
   - Actionable insights and recommendations
   - Stakeholder-appropriate content

## Related Modules

- **[Bug Reporting](../bug-reporting/README.md)** - Defect data for reporting
- **[Test Strategy](../test-strategy/README.md)** - Strategic quality reporting
- **[Automation Testing](../automation-testing/README.md)** - Automation test results

## Learning Resources

### Recommended Books

- "Software Testing Metrics"
- "Effective Test Management"
- "Quality Metrics in Software Testing"

### Online Resources

- [Test Reporting Best Practices](https://www.ministryoftesting.com/)
- [Software Testing Help](https://www.softwaretestinghelp.com/)
- [ISTQB Test Management](https://www.istqb.org/)

## Contribution Guide

Welcome to contribute to the Test Reporting module:

1. **Share Templates:** Share test report templates
2. **Metrics Examples:** Share effective metrics and KPIs
3. **Visualization Tips:** Share data visualization techniques
4. **Best Practices:** Share test reporting best practices

## License

This module follows the PolyForm Noncommercial License 1.0.0. See the [LICENSE](../../../LICENSE) file in the project root directory for details.

---

**Communicate quality effectively with great reports!** 📊✨
