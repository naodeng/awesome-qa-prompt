import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';

// 在独立目录中构造最小仓库，避免测试读写实际 Prompt。
function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'qa-lint-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  return {
    write(file, text) {
      mkdirSync(resolve(cwd, file, '..'), { recursive: true });
      writeFileSync(join(cwd, file), text);
    },
    check(script, error) {
      const result = spawnSync(process.execPath, [resolve('scripts', script)], { cwd, encoding: 'utf8' });
      assert.equal(result.status, error ? 1 : 0, result.stderr);
      if (error) assert.match(result.stderr, error);
    },
  };
}

test('language labels cannot close a fence and shorter inner fences stay inside the template', t => {
  const { write, check } = fixture(t);
  write('doc.md', '```markdown\nexample\n```text\n');
  check('check-markdown-format.mjs', /unclosed/);
  write('doc.md', '````markdown\n```text\nexample\n```\n````\n');
  check('check-markdown-format.mjs');
});

test('full prompt and optional Lite need paired files and local links', t => {
  const { write, check } = fixture(t);
  const prompt = '# Test\n## Input Completeness Check\nMissing input\n## Execution Instructions\nOutput';
  const links = '[Full](Standard-version/ExamplePrompt.md) [Lite](Standard-version/ExamplePrompt_Lite.md)';
  for (const lang of ['zh', 'en']) {
    const dir = `testing-types/${lang}/example`;
    write(`${dir}/README.md`, links);
    write(`${dir}/Standard-version/ExamplePrompt.md`, prompt);
    write(`${dir}/Standard-version/ExamplePrompt_Lite.md`, prompt);
  }
  check('check-prompts.mjs');
  write('testing-types/zh/example/README.md', links.split(' ')[0]);
  check('check-prompts.mjs', /missing direct link/);
  write('testing-types/zh/example/README.md', links);
  write('testing-types/zh/example/Standard-version/ExamplePrompt_Lean.md', prompt);
  check('check-prompts.mjs', /unsupported prompt variant/);
  check('check-prompts.mjs', /missing bilingual counterpart/);
});

test('smoke prompts need tiered inputs and actionable smoke outputs in each language', t => {
  const { write, check } = fixture(t);
  const dir = lang => `testing-types/${lang}/smoke-test-generation`;
  const prompt = '# Smoke\n## Input Completeness Check\nMissing input\n<qa_context>\n[Input]\n</qa_context>\n';
  for (const lang of ['zh', 'en']) {
    write(`${dir(lang)}/README.md`, '[Full](Standard-version/SmokeTestGeneratorPrompt.md)');
    write(`${dir(lang)}/Standard-version/SmokeTestGeneratorPrompt.md`, prompt);
  }
  check('check-prompts.mjs', /missing input tier/);
  check('check-prompts.mjs', /missing specialist output/);
  for (const lang of ['zh', 'en']) {
    const content = lang === 'zh'
      ? '- 最小输入：路径\n- 可选输入：风险\n- 条件输入：环境\n## 执行指令\n输出\n| 操作步骤 | 预期结果 | 失败时的阻断建议 |'
      : '- Minimum input: path\n- Optional input: risk\n- Conditional input: environment\n## Execution Instructions\nOutput\n| Steps | Expected result | Block recommendation on failure |';
    write(`${dir(lang)}/Standard-version/SmokeTestGeneratorPrompt.md`, prompt + (lang === 'zh' ? '## 必要输入\n' : '## Required Inputs\n') + content + '\n| --- | --- | --- |');
  }
  check('check-prompts.mjs');
});

function exampleFixture(t, language = 'en') {
  const { write, check } = fixture(t);
  const file = language === 'zh' ? 'docs/examples.md' : 'docs/examples_EN.md';
  const original = readFileSync(file, 'utf8');
  // 保留示例正文，仅移除非测试目标的导航链接，隔离其他文档依赖。
  const examples = original.slice(original.indexOf('## '), original.indexOf(language === 'zh' ? '## 入口示例' : '## Entry Examples'));
  for (const [, link] of examples.matchAll(/\]\(\.\.\/(testing-types\/(?:zh|en)\/.+?\.md)\)/g)) {
    const dir = link.split('/Standard-version/')[0];
    const name = link.split('/').pop();
    for (const lang of ['zh', 'en']) {
      const moduleDir = dir.replace(`/${language}/`, `/${lang}/`);
      write(`${moduleDir}/README.md`, `[Full](Standard-version/${name})`);
      write(`${moduleDir}/Standard-version/${name}`, readFileSync(`${moduleDir}/Standard-version/${name}`, 'utf8'));
    }
  }
  write(file, examples);
  return { file, examples, write, check };
}

test('one missing evidence note fails only the affected example', t => {
  const { file, examples, write, check } = exampleFixture(t);
  check('check-prompts.mjs');
  write(file, examples.replace(/^\*\*Evidence\*\* .*$/m, ''));
  check('check-prompts.mjs', /incomplete usage example for acceptance-criteria-reviewer/);
});

test('bug status tables reject prefilled verification while allowing lifecycle prose', t => {
  const { write, check } = fixture(t);
  const prompt = '# Bug\n## Input Completeness Check\nMissing input\n<qa_context>\n[Input]\n</qa_context>\n## Execution Instructions\nOutput\nPending Verification → Closed requires evidence.\n';
  for (const lang of ['zh', 'en']) {
    const dir = `testing-types/${lang}/bug-reporting`;
    write(`${dir}/README.md`, '[Full](Standard-version/BugReportingPrompt.md)');
    write(`${dir}/Standard-version/BugReportingPrompt.md`, prompt);
  }
  check('check-prompts.mjs');
  write('testing-types/en/bug-reporting/Standard-version/BugReportingPrompt.md',
    prompt + '| [Date] | Pending Verification → Closed | [Tester] | Verification passed |');
  check('check-prompts.mjs', /prefilled bug transition/);
  write('testing-types/en/bug-reporting/Standard-version/BugReportingPrompt.md',
    prompt + '| [Date] | Closed | [Tester] | Verification passed |');
  check('check-prompts.mjs', /prefilled bug transition/);
});

test('an example cannot use another task’s prompt or a plain path in place of a link', t => {
  const { file, examples, write, check } = exampleFixture(t);
  const links = [...examples.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1]);
  write(file, examples.replace(links[0], 'TEMP').replace(links[1], links[0]).replace('TEMP', links[1]));
  check('check-prompts.mjs', /usage example.*acceptance-criteria-reviewer/);
  write(file, examples.replace(`](${links[0]})`, `] ${links[0]}`));
  check('check-prompts.mjs', /usage example.*acceptance-criteria-reviewer/);
});

test('a copyable example requires a visible input block in its target prompt', t => {
  const { write, check } = exampleFixture(t);
  const file = 'testing-types/en/bug-reporting/Standard-version/BugReportingPrompt.md';
  write(file, readFileSync(file, 'utf8').replace(/<qa_context>[\s\S]*?<\/qa_context>/, ''));
  check('check-prompts.mjs', /qa_context/);
});

test('commented-out input tiers and output columns cannot fulfill specialist requirements', t => {
  const { write, check } = exampleFixture(t);
  const file = 'testing-types/en/smoke-test-generation/Standard-version/SmokeTestGeneratorPrompt.md';
  const content = readFileSync(file, 'utf8');
  write(file, content.replace(/^- Minimum input: .*$/m, '<!--\n$&\n-->'));
  check('check-prompts.mjs', /missing input tier/);
  write(file, content.replace(/^\| .*\|\n\| --- .*\|$/m, '<!--\n$&\n-->'));
  check('check-prompts.mjs', /missing specialist output/);
});

test('Chinese examples require limits and Chinese specialist prompts require local headings', t => {
  const { file, examples, write, check } = exampleFixture(t, 'zh');
  check('check-prompts.mjs');
  write(file, examples.replace(/^\*\*缺证与边界\*\*.*$/m, ''));
  check('check-prompts.mjs', /incomplete usage example for acceptance-criteria-reviewer/);
  write(file, examples);
  const path = 'testing-types/zh/smoke-test-generation/Standard-version/SmokeTestGeneratorPrompt.md';
  write(path, readFileSync(path, 'utf8').replace('## 必要输入', '## Required Inputs'));
  check('check-prompts.mjs', /missing input tier/);
});

test('router rejects swapped specialist targets and missing local prompts', t => {
  const { write, check } = fixture(t);
  const file = 'Workflows/en/discover-testing/Standard-version/DiscoverTestingPrompt.md';
  const router = readFileSync(file, 'utf8');
  write(file, router.replace('test-report-review', 'test-reporting'));
  check('check-prompts.mjs', /wrong route for Review a report/);
  write(file, router);
  check('check-prompts.mjs', /missing route target: test-report-review/);
});

test('framework guidance rejects obsolete root links and missing translations', t => {
  const { write, check } = fixture(t);
  const file = 'docs/prompt-frameworks/en/README.md';
  write(file, '[obsolete](/RequirementsAnalysis/)');
  check('check-prompts.mjs', /obsolete framework link/);
  write(file, '# Guide');
  check('check-prompts.mjs', /missing bilingual counterpart/);
  write(file.replace('/en/', '/zh/'), '# 指南');
  check('check-prompts.mjs');
});

test('a second primary in a specialist route cannot hide behind a valid first target', t => {
  const { write, check } = fixture(t);
  const file = 'Workflows/zh/discover-testing/Standard-version/DiscoverTestingPrompt.md';
  write(file, readFileSync(file, 'utf8').replace('`test-report-review`', '`test-report-review` / `test-reporting`'));
  check('check-prompts.mjs', /wrong route for 核查报告/);
});

test('merged modules need local input tiers and a copyable material block', t => {
  const { write, check } = fixture(t);
  const file = 'testing-types/en/api-test-postman/Standard-version/APITestPostmanPrompt.md';
  const content = readFileSync(file, 'utf8');
  write(file, content.replace(/^- Conditional input: .*$/m, ''));
  check('check-prompts.mjs', /missing input tier Conditional/);
  write(file, content.replace(/<qa_context>\n[\s\S]*?\n<\/qa_context>/, ''));
  check('check-prompts.mjs', /requires exactly one qa_context block/);
});

test('framework examples must use the order rules in the matching language', t => {
  const { write, check } = fixture(t);
  for (const lang of ['en', 'zh']) {
    const file = 'docs/prompt-frameworks/' + lang + '/frameworks/ICIO.md';
    const examples = lang === 'en' ? 'docs/examples_EN.md' : 'docs/examples.md';
    write(examples, readFileSync(examples, 'utf8'));
    write(file, readFileSync(file, 'utf8').replace('AC-2', 'AC-3'));
  }
  check('check-prompts.mjs', /framework example differs/);
});

test('clarification counts are rejected without blocking scenario counts', t => {
  const { write, check } = fixture(t);
  const dir = lang => `testing-types/${lang}/sample`;
  const prompt = '# Test\n## Input Completeness Check\nMissing input\n## Execution Instructions\nOutput 3-5 scenarios. 生成 3–5 个场景。';
  for (const lang of ['zh', 'en']) {
    write(`${dir(lang)}/README.md`, '[Full](Standard-version/SamplePrompt.md)');
    write(`${dir(lang)}/Standard-version/SamplePrompt.md`, prompt);
  }
  check('check-prompts.mjs');
  for (const [lang, bad] of [['zh', '提出 3–5 个关键澄清问题'], ['en', 'Ask 3-5 high-value questions']]) {
    const path = `${dir(lang)}/Standard-version/SamplePrompt.md`;
    write(path, prompt + '\n' + bad);
    check('check-prompts.mjs', /fixed clarification count/);
    const conflict = lang === 'zh' ? '信息不足时保留可执行骨架' : 'When information is incomplete, keep an executable skeleton';
    write(path, prompt + '\n- ' + conflict);
    check('check-prompts.mjs', /unconditional draft/);
    write(path, prompt);
  }
});

test('example facts preserve amounts, versions, classifications and boundary samples', t => {
  for (const [lang, from, to] of [
    ['zh', '核对订单号与 20 元', '核对订单号与 99 元'],
    ['en', 'a passing RC1 payment', 'a passing RC2 payment'],
    ['en', 'T1 is WEAK', 'T1 is VALID'],
    ['en', 'remains unspecified', 'is permitted'],
    ['zh', '[17,18,19,59,60,61]', '[17,18,19,42,59,60,61]'],
    ['en', 'Only 35 is valid', 'Only 72 is valid'],
  ]) {
    const { file, examples, write, check } = exampleFixture(t, lang);
    assert.ok(examples.includes(from));
    write(file, examples.replace(from, to));
    check('check-prompts.mjs', /example facts/);
  }
});

test('workflows reject a valid link with the wrong purpose', t => {
  const { write, check } = fixture(t);
  const modules = ['test-data-generation', 'visual-regression-testing', 'cross-system-e2e-testing', 'test-report-review'];
  const guide = lang => readFileSync('Workflows/' + lang + '/daily-testing-workflow.md', 'utf8')
    .split('\n').filter(line => modules.some(name => line.includes('/' + name + '/README.md'))).join('\n');
  for (const lang of ['zh', 'en']) {
    for (const name of modules) {
      const dir = 'testing-types/' + lang + '/' + name;
      write(dir + '/README.md', '[Full](Standard-version/SamplePrompt.md)');
      write(dir + '/Standard-version/SamplePrompt.md', '# Test\n## Input Completeness Check\nMissing input\n## Execution Instructions\nOutput scenarios.');
    }
    write('Workflows/' + lang + '/daily-testing-workflow.md', guide(lang));
  }
  check('check-prompts.mjs');
  const swapped = guide('en').replace('/test-data-generation/', '/temporary/')
    .replace('/visual-regression-testing/', '/test-data-generation/').replace('/temporary/', '/visual-regression-testing/');
  write('Workflows/en/daily-testing-workflow.md', swapped);
  check('check-prompts.mjs', /workflow target.*test-data-generation/);
});

test('state transition analysis requires a guard column', t => {
  const { write, check } = exampleFixture(t, 'zh');
  const file = 'testing-types/zh/state-transition-analysis/Standard-version/StateTransitionAnalyzerPrompt.md';
  check('check-prompts.mjs');
  write(file, readFileSync(file, 'utf8').replace('| 守卫条件 |', '| 备注 |'));
  check('check-prompts.mjs', /missing specialist output column 守卫条件/);
});

test('mobile Lite keeps conditional inputs and recovery evidence', t => {
  const { write, check } = fixture(t);
  for (const lang of ['zh', 'en']) {
    const dir = 'testing-types/' + lang + '/mobile-testing/';
    write(dir + 'README.md', '[Full](Standard-version/MobileTestingPrompt.md) [Lite](Standard-version/MobileTestingPrompt_Lite.md)');
    for (const suffix of ['', '_Lite']) {
      const file = dir + 'Standard-version/MobileTestingPrompt' + suffix + '.md';
      write(file, readFileSync(file, 'utf8'));
    }
  }
  check('check-prompts.mjs');
  const file = 'testing-types/en/mobile-testing/Standard-version/MobileTestingPrompt_Lite.md';
  write(file, readFileSync(file, 'utf8').replace('| Expected recovery and basis |', '| Notes |'));
  check('check-prompts.mjs', /missing specialist output column Expected recovery and basis/);
  write(file, readFileSync(file, 'utf8').replace(/^- Conditional input: .*$/m, ''));
  check('check-prompts.mjs', /missing input tier Conditional/);
});
