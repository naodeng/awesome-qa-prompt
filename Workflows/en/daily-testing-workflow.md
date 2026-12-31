# Daily Testing Workflow

<div align="right"><a href="../zh/daily-testing-workflow.md">简体中文</a> · <strong>English</strong></div>

> Adapt the sample schedule, roles and checklists to project policy. Authorized people perform the actions. Prompts support planning and review. Execution, success and approval require matching records.

## 📋 Metadata

- **Audience**: QA Engineers, Test Automation Engineers
- **Estimated Time**: Reference guide for daily use
- **Last Updated**: 2026-01-01
- **Version**: 1.0

## 🎯 Objective

A practical workflow guide for QA engineers to efficiently use the QA Prompt Library in their daily testing activities.

---

## 🌅 Morning Routine

### 1. Review Test Plan (5-10 min)

**Prompts to Use**:
- [Requirements Analysis](../../testing-types/en/requirements-analysis/README.md) - Review sprint goals
- [Test Strategy](../../testing-types/en/test-strategy/README.md) - Identify high-risk areas

**Actions**:
- Review user stories for the day
- Identify testing priorities
- Check for blockers

### 2. Set Up Test Environment (10-15 min)

**Prompts to Use**:
- [Automation Testing](../../testing-types/en/automation-testing/README.md) - Check pipeline status
- [Test data generation](../../testing-types/en/test-data-generation/README.md)

**Actions**:
- Verify test environments are up
- Prepare necessary test data
- Update local test automation code

---

## 📝 Test Case Creation (30-60 min)

### For New Features

**Workflow**:
1. Use [Test Case Writing](../../testing-types/en/test-case-writing/README.md)
2. Generate comprehensive test scenarios
3. [Boundary value analysis](../../testing-types/en/boundary-value-analysis/README.md)
4. Review with [Functional Testing](../../testing-types/en/functional-testing/README.md) checklist

**Example Prompt Flow**:
```text
1. Generate functional tests → Review → Refine
2. Add edge cases → Review → Refine
3. Create test data → Validate
4. Document in test management tool
```

### For Bug Fixes

**Workflow**:
1. Use [Functional Testing](../../testing-types/en/functional-testing/README.md) regression scenarios
2. Create tests to verify the fix
3. Add tests to prevent regression

---

## 🤖 Test Automation (1-2 hours)

### Writing New Tests

**Choose Your Framework**:
- [Selenium UI testing](../../testing-types/en/ui-test-selenium/README.md)
- [Playwright UI testing](../../testing-types/en/ui-test-playwright/README.md)
- **API**: Use [API Testing](../../testing-types/en/api-testing/README.md)

**Workflow**:
1. Open relevant automation testing prompts
2. Generate test code using prompts
3. Review and customize
4. Run locally
5. Commit to repository

### Maintaining Existing Tests

**Prompts to Use**:
- [Automation Testing](../../testing-types/en/automation-testing/README.md) - Test maintenance strategies
- [AI-Assisted Testing](../../testing-types/en/ai-assisted-testing/README.md) - Intelligent test maintenance

**Actions**:
- Fix flaky tests
- Update selectors
- Refactor duplicated code

---

## 🔍 Exploratory Testing (30-45 min)

### Session-Based Testing

**Workflow**:
1. Use [Manual Testing](../../testing-types/en/manual-testing/README.md) exploratory scenarios
2. Create a test charter
3. Explore within the agreed time limit.
4. Document findings
5. Log bugs

**Charter Template**:
```text
Mission: [What to explore]
Duration: [Time limit]
Areas: [Specific features/flows]
Heuristics: [SFDPOT, FEW HICCUPS, etc.]
```

---

## 🐛 Bug Reporting (15-30 min)

### When You Find a Bug

**Workflow**:
1. Use [Bug Reporting](../../testing-types/en/bug-reporting/README.md) templates
2. Generate detailed bug report
3. Include reproduction steps
4. Add screenshots/videos
5. Log in issue tracker

**Quality Checklist**:
- [ ] Clear title
- [ ] Reproduction steps
- [ ] Expected vs actual behavior
- [ ] Environment details
- [ ] Screenshots/logs

---

## 🎨 Visual Testing (30-45 min)

### For UI Changes

**Workflow**:
1. [Visual regression testing](../../testing-types/en/visual-regression-testing/README.md)
2. Set up visual regression tests
3. Capture baseline screenshots
4. Run comparison tests
5. Review differences

**Tools**:
- Percy, Applitools, BackstopJS
- Integrate with CI/CD

---

## 🔄 End-to-End Testing (1-2 hours)

### For Critical User Journeys

**Workflow**:
1. [Cross-system E2E testing](../../testing-types/en/cross-system-e2e-testing/README.md)
2. Map complete user journey
3. Generate E2E test code
4. Validate across all systems
5. Add to regression suite

**Focus Areas**:
- Login → Purchase flow
- User registration → First action
- Critical business processes

---

## 📊 Afternoon Review (30 min)

### 1. Test Execution Review

**Actions**:
- Check CI/CD pipeline results
- Review failed tests
- Update test reports

### 2. Metrics and Reporting

**Prompts to Use**:
- [Test Reporting](../../testing-types/en/test-reporting/README.md)
- [Test report review](../../testing-types/en/test-report-review/README.md)

**Generate**:
- Test coverage reports
- Defect metrics
- Quality dashboards

### 3. Team Sync

**Share**:
- Bugs found
- Tests automated
- Blockers identified
- Tomorrow's plan

---

## 🌙 End of Day (15 min)

### Wrap Up

**Actions**:
- [ ] Commit all code changes
- [ ] Update test documentation
- [ ] Log time in test management tool
- [ ] Update task status
- [ ] Plan tomorrow's priorities

### Knowledge Sharing

**Optional**:
- Document learnings
- Update team wiki
- Share useful prompts with team

---

## 🔧 Tools Quick Access

### Most Used Prompts

1. [Test Case Writing](../../testing-types/en/test-case-writing/README.md)
2. [Automation Testing](../../testing-types/en/automation-testing/README.md)
3. [API Testing](../../testing-types/en/api-testing/README.md)
4. [Bug Reporting](../../testing-types/en/bug-reporting/README.md)
5. [Manual Testing](../../testing-types/en/manual-testing/README.md)

---

## 💡 Pro Tips

1. **Batch Similar Tasks**: Group test case creation, automation, and exploratory testing
2. **Use Quick References**: Bookmark quick reference guides for fast lookup
3. **Leverage AI Roles**: Keep AI roles open in your IDE
4. **Document as You Go**: Don't wait until end of day
5. **Automate Repetitive Tasks**: Use AI to generate boilerplate code
6. **Time-Box Exploratory**: Stick to session limits
7. **Review Daily**: Check test results every afternoon

---

## 📅 Weekly Activities

### Monday

- Review sprint goals
- Plan testing for the week
- Set up test environments

### Tuesday-Thursday

- Execute daily workflow
- Focus on test automation
- Exploratory testing sessions

### Friday

- Regression testing
- Test report generation
- Knowledge sharing
- Sprint retrospective prep

---

## 🚨 When Things Go Wrong

### Pipeline Failures

1. Check [Automation Testing](../../testing-types/en/automation-testing/README.md) CI/CD integration
2. Debug failed tests
3. Fix and re-run

### Flaky Tests

1. Use [Automation Testing](../../testing-types/en/automation-testing/README.md) maintenance strategies
2. Implement proper waits
3. Add retry logic

### Blocked Testing

1. Document blocker
2. Find alternative test areas
3. Use [Test Strategy](../../testing-types/en/test-strategy/README.md) to reprioritize

---

## 📚 Related Workflows

- [Sprint Testing Workflow](sprint-testing-workflow.md) - Sprint-specific activities
- [Release Testing Workflow](release-testing-workflow.md) - Pre-release checklist

---

**Remember**: This is a flexible guide. Adapt to your team's needs and project requirements!
