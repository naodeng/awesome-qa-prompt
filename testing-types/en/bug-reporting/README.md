# Bug Reporting

English | [简体中文](../../zh/bug-reporting/README.md)

## Module Overview

Supply the observed symptom and known actions. Add redacted logs, version and expected behavior sources if available. Request observations first if missing. Distinguish unassigned from assigned. Without evidence, leave reproduction, fix, verification and closure unconfirmed.

The Bug Reporting module provides professional defect reporting guidance, helping testing teams write clear, complete, and actionable bug reports to improve defect resolution efficiency and team collaboration.

## Core Features

### 🐛 Complete Bug Report Structure

- **Clear Title:** Concise and descriptive bug title
- **Detailed Description:** Known steps and missing context
- **Expected vs Actual:** Clear expected and actual results
- **Evidence:** Screenshots, videos, and logs

### 🎯 Effective Communication

Use the project’s scale when supplied. The following levels are examples. Leave ratings open if supporting evidence is absent.

- **Severity Classification:** Critical, Major, Minor, Trivial
- **Suggested Priority:** Urgent, High, Medium, Low
- **Environment Details:** OS, browser, version information
- **Reproducibility:** Confirmed, intermittent or unknown, with the source

### 🔍 Quality Standards

- **Reproducible:** Clear steps to reproduce
- **Specific:** Precise and unambiguous description
- **Isolated:** One issue per bug report
- **Actionable:** Provides enough information for developers

### 🌐 Tracking tools for human operators

- **Jira:** Popular bug tracking system
- **Azure DevOps:** Microsoft DevOps platform
- **GitHub Issues:** GitHub issue tracking
- **Bugzilla:** Open-source bug tracking

## Version Selection Guide

- [Full](Standard-version/BugReportingPrompt.md) — Default for detailed analysis and deliverables.
- [Lite](Standard-version/BugReportingPrompt_Lite.md) — Focus on essentials for a narrow task.

### English Prompts

- **File:** [BugReportingPrompt.md](Standard-version/BugReportingPrompt.md)
- **Role:** Senior Bug Management Expert
- **Use Case:** International teams, English project environments

### Chinese Prompts

- **File:** [BugReportingPrompt.md](../../zh/bug-reporting/Standard-version/BugReportingPrompt.md)
- **Role:** Senior Bug Management Expert
- **Use Case:** Chinese project teams, bug reporting standards

### Lite Version Prompts

- **File:** [BugReportingPrompt_Lite.md](Standard-version/BugReportingPrompt_Lite.md)
- **Features:** Quick start, focused on core bug reporting elements
- **Use Case:** Quick bug reporting and basic documentation

## Usage Guide

Paste redacted material into `<qa_context>`. Full can include documented history. Lite returns one row per symptom.

### Quick Start

1. **Select Prompt File**
   - Full Version: Comprehensive bug reporting with all details
   - Lite Version: Quick bug reporting with essential information

2. **Prepare Bug Information**
   ```
   Bug Summary: [Brief description of the issue]
   Steps to Reproduce: [Detailed reproduction steps]
   Expected Result: [What should happen]
   Actual Result: [What actually happens]
   Environment: [OS, browser, version, etc.]
   ```

3. **Get Professional Bug Report**
   - Well-structured bug report
   - Evidence-based severity and priority suggestions
   - Known actions and evidence gaps
   - Relevant attachments and evidence

## Related Modules

- **[Functional Testing](../functional-testing/README.md)** - Functional bug identification
- **[Test Reporting](../test-reporting/README.md)** - Bug metrics and reporting
- **[Test Strategy](../test-strategy/README.md)** - Defect management strategy

## Learning Resources

### Recommended Books

- "Software Testing"
- "Lessons Learned in Software Testing"
- "Perfect Software and Other Illusions"

### Online Resources

- [Bug Writing Guidelines](https://developer.mozilla.org/en-US/docs/Mozilla/QA/Bug_writing_guidelines)
- [How to Report Bugs Effectively](https://www.chiark.greenend.org.uk/~sgtatham/bugs.html)
- [Bug Reporting Best Practices](https://www.ministryoftesting.com/)

## Contribution Guide

Welcome to contribute to the Bug Reporting module:

1. **Share Examples:** Share excellent bug report examples
2. **Best Practices:** Share bug reporting best practices
3. **Templates:** Provide bug report templates
4. **Tool Tips:** Share bug tracking tool tips

## License

This module follows the PolyForm Noncommercial License 1.0.0. See the [LICENSE](../../../LICENSE) file in the project root directory for details.

---

**Write better bug reports, fix issues faster!** 🐛✨
