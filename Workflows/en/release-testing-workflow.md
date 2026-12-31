# Release Testing Workflow

<div align="right"><a href="../zh/release-testing-workflow.md">简体中文</a> · <strong>English</strong></div>

> Adapt the sample schedule, roles and checklists to project policy. Authorized people perform the actions. Prompts support planning and review. Execution, success and approval require matching records.

## 📋 Metadata

- **Audience**: QA Engineers, Release Managers, DevOps
- **Timeline**: 1-2 weeks before release
- **Last Updated**: 2026-01-01
- **Version**: 1.0

## 🎯 Objective

Check release criteria, missing evidence and risks requiring a human decision for the target version.

---

## 📅 Release Timeline

### T-14 Days: Release Planning

### T-7 Days: Feature Freeze & Testing Ramp-Up

### T-3 Days: Release Candidate & Final Testing

### T-1 Day: Go/No-Go Decision

### T-Day: Release Day

---

## 🎬 T-14 Days: Release Planning

### Release Kickoff Meeting

**Attendees**: Product, Engineering, QA, DevOps

**Agenda**:
- Review release scope
- Identify high-risk features
- Define quality gates
- Plan testing strategy

**Prompts to Use**:
- [Test Strategy](../../testing-types/en/test-strategy/README.md)
- [Requirements Analysis](../../testing-types/en/requirements-analysis/README.md) - Risk analysis

**Deliverables**:
- [ ] Release test plan
- [ ] Risk assessment
- [ ] Test environment plan
- [ ] Regression test scope
- [ ] Performance test plan

---

## 🏗️ T-10 to T-8 Days: Test Preparation

### Environment Setup

**Actions**:
- Set up staging environment
- Configure production-like data
- Set up monitoring and logging
- Prepare test accounts

**Prompts to Use**:
- [Automation Testing](../../testing-types/en/automation-testing/README.md) - CI/CD integration
- [Test data generation](../../testing-types/en/test-data-generation/README.md)

### Test Suite Preparation

**Update**:
- Regression test suite
- Performance test scripts
- Security test scenarios
- Accessibility tests

**Automation Check**:
- [ ] All critical paths automated
- [ ] Regression suite up to date
- [ ] Performance tests configured
- [ ] Visual tests baseline updated

---

## 🚀 T-7 Days: Feature Freeze & Testing Ramp-Up

### Feature Freeze

**Actions**:
- No new features after this point
- Only bug fixes allowed
- Code freeze for non-critical changes

### Comprehensive Testing Begins

#### 1. Functional Testing

**Prompts to Use**:
- [Functional Testing](../../testing-types/en/functional-testing/README.md)
- [Test Case Writing](../../testing-types/en/test-case-writing/README.md)

**Execute**:
- All new features
- Modified features
- Critical user journeys
- Integration points

#### 2. Regression Testing

**Full Regression Suite**:
- Automated regression tests
- Manual regression for critical paths
- Cross-browser testing
- Mobile testing

**Prompts to Use**:
- [Regression test selection](../../testing-types/en/regression-test-selection/README.md)

#### 3. End-to-End Testing

**Prompts to Use**:
- [Cross-system E2E testing](../../testing-types/en/cross-system-e2e-testing/README.md)

**Test**:
- Complete user journeys
- Multi-system workflows
- Data flow validation
- Third-party integrations

---

## 🔍 T-5 to T-4 Days: Specialized Testing

### Performance Testing

**Prompts to Use**:
- [Performance Testing](../../testing-types/en/performance-testing/README.md)

**Execute**:
- Load testing (expected load)
- Stress testing (2x expected load)
- Spike testing
- Endurance testing (24+ hours)

**Metrics to Validate**:
- Response times (P95, P99)
- Throughput (requests/sec)
- Error rates
- Resource utilization

### Security Testing

**Prompts to Use**:
- [Security Testing](../../testing-types/en/security-testing/README.md)

**Execute**:
- Vulnerability scanning
- Penetration testing
- Authentication/authorization tests
- Data encryption validation
- Security headers check

### Accessibility Testing

**Prompts to Use**:
- [Accessibility Testing](../../testing-types/en/accessibility-testing/README.md)

**Execute**:
- Screen reader testing
- Keyboard navigation
- Color contrast validation
- ARIA labels verification

### Visual Testing

**Prompts to Use**:
- [Visual regression testing](../../testing-types/en/visual-regression-testing/README.md)

**Execute**:
- Visual regression tests
- Cross-browser visual validation
- Responsive design testing
- UI consistency checks

---

## ✅ T-3 Days: Release Candidate Testing

### Release Candidate (RC) Build

**Actions**:
- Deploy RC to staging
- Freeze all code changes
- Tag release in version control

### Smoke Testing

[Smoke test generation](../../testing-types/en/smoke-test-generation/README.md) defines the minimal checks. Match deployment records, critical paths and blockers to the RC identifier.

### Final Regression

**Complete regression suite**:
- Automated tests (full suite)
- Manual critical path testing
- Exploratory testing sessions

**Prompts to Use**:
- [Manual Testing](../../testing-types/en/manual-testing/README.md) - Exploratory testing

### Bug Triage

Check impact, fixes and retest evidence against project policy. Recheck affected paths on each new RC. Record the basis for deferral and who accepted the risk. Leave decisions pending without authorization.

---

## 📊 T-2 Days: Quality Assessment

### Test Metrics Review

**Prompts to Use**:
- [Test Reporting](../../testing-types/en/test-reporting/README.md)
- [Release readiness analysis](../../testing-types/en/release-readiness-analysis/README.md)

**Metrics to Review**:
- Test execution rate: ___%
- Pass rate: ___%
- Critical bugs: ___
- High priority bugs: ___
- Code coverage: ___%
- Performance benchmarks: ___

### Quality Gates

Use confirmed project criteria. Mark missing rules or version-specific evidence as pending. Earlier runs, plans and unchecked boxes cannot establish execution on this release.

| Check | Source and threshold | RC and evidence | Verdict and gaps |
| --- | --- | --- | --- |
| Regression scope and results | [Project criteria] | [Run record] | [Pending] |
| Defects and exceptions | [Severity and blocking policy] | [Retest or valid authorization] | [Pending] |
| Performance, security and accessibility | [Confirm applicability separately] | [Relevant records] | [Pending] |

### Risk Assessment

**Evaluate**:
- Known issues and workarounds
- Performance under load
- Third-party dependencies
- Rollback plan readiness

---

## 🎯 T-1 Day: Go/No-Go Decision

### Go/No-Go Meeting

**Attendees**: Product, Engineering, QA, DevOps, Leadership

**Review**:
1. Test execution summary
2. Bug status and trends
3. Performance results
4. Security assessment
5. Known issues and risks
6. Rollback plan

### Decision Criteria

[Go/No-Go risk analysis](../../testing-types/en/go-no-go-risk-analysis/README.md) distinguishes confirmed blockers, evidence gaps and mitigable risks. Compare deferral for evidence with proceeding once conditions are met. Only authorized people decide on approval, delay or exceptions. Record version, scope, basis and validity.

### Pre-Release Checklist

- [ ] Release notes prepared
- [ ] Deployment runbook ready
- [ ] Monitoring configured
- [ ] Rollback plan tested
- [ ] Support team briefed
- [ ] Communication plan ready

---

## 🚀 T-Day: Release Day

### Pre-Deployment

**Actions** (2-4 hours before):
- Final smoke test on RC
- Verify deployment checklist
- Team on standby
- Communication channels ready

### Deployment

**Monitor**:
- Deployment progress
- Error logs
- Performance metrics
- User feedback

### Post-Deployment Validation

[Production verification generation](../../testing-types/en/production-verification-generation/README.md) is for planning. For an existing plan use [Production verification review](../../testing-types/en/production-verification-review/README.md). Authorized staff check read-only signals, observation windows and stop conditions by version. Use sanitized records for payment paths without initiating live transactions by default.

**Monitoring** (First 24 hours):
- Error rates
- Response times
- User traffic patterns
- Support tickets

### Rollback Decision

Escalate these signals for human review. Authorized staff decide on rollback under the project runbook.
- Critical functionality broken
- Severe performance degradation
- Data corruption detected
- Security vulnerability exposed

---

## 📈 Post-Release (T+1 to T+7)

### Day 1: Intensive Monitoring

- Monitor all metrics
- Respond to incidents quickly
- Track user feedback
- Log any issues

### Week 1: Stabilization

- Fix any post-release bugs
- Monitor performance trends
- Gather user feedback
- Plan hotfixes if needed

### Release Retrospective

**Discuss**:
- What went well?
- What could be improved?
- Testing gaps identified?
- Process improvements?

**Prompts to Use**:
- [Test Reporting](../../testing-types/en/test-reporting/README.md)

---

## 🚨 Emergency Procedures

### Critical Bug Found

1. Assess severity and impact
2. Decide: Hotfix or Rollback
3. If hotfix: Fast-track testing
4. If rollback: Execute rollback plan

### Performance Issues

1. Identify bottleneck
2. Assess user impact
3. Implement quick fix or rollback
4. Plan permanent solution

### Security Incident

1. Immediate assessment
2. Contain the issue
3. Rollback if necessary
4. Incident response plan

---

## 📋 Release Testing Checklist

### Pre-Release

- [ ] Test plan approved
- [ ] Environments ready
- [ ] Test data prepared
- [ ] Automation updated
- [ ] Team trained

### Testing Phase

- [ ] Functional testing complete
- [ ] Regression passed
- [ ] Performance validated
- [ ] Security tested
- [ ] Accessibility checked
- [ ] Visual testing done

### Pre-Deployment

- [ ] RC tested
- [ ] Quality gates passed
- [ ] Go/No-Go decision made
- [ ] Deployment plan ready
- [ ] Rollback plan tested

### Post-Deployment

- [ ] Smoke tests passed
- [ ] Monitoring active
- [ ] Team on standby
- [ ] Communication sent

---

## 🔧 Recommended Prompts by Phase

### Planning

- [Test Strategy](../../testing-types/en/test-strategy/README.md)
- [Requirements Analysis](../../testing-types/en/requirements-analysis/README.md)

### Testing

- [Functional Testing](../../testing-types/en/functional-testing/README.md)
- [Performance Testing](../../testing-types/en/performance-testing/README.md)
- [Security Testing](../../testing-types/en/security-testing/README.md)
- [Accessibility Testing](../../testing-types/en/accessibility-testing/README.md)

### Assessment

- [Test Reporting](../../testing-types/en/test-reporting/README.md)

---

## 📚 Related Workflows

- [Daily Testing Workflow](daily-testing-workflow.md) - Day-to-day activities
- [Sprint Testing Workflow](sprint-testing-workflow.md) - Sprint cycle

---

Escalate evidence gaps and unconfirmed ownership to the authorized decision maker.
