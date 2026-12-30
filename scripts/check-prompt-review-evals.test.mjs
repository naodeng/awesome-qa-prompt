import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const root = process.cwd();
const fixturePath = join(root, 'scripts', 'prompt-review-evals.json');

test('prompt review eval fixtures cover all required classifications and risk patterns', () => {
  assert.ok(existsSync(fixturePath), 'missing prompt review evaluation fixtures');
  const fixtures = JSON.parse(readFileSync(fixturePath, 'utf8')).fixtures;
  const classifications = new Set(fixtures.map(({ expectedClassification }) => expectedClassification));
  assert.deepEqual(classifications, new Set(['STRONG', 'WEAK', 'FAKE', '待确认']));
  for (const pattern of ['no-assertion', 'tautology', 'self-comparison', 'mocked-subject', 'status-only', 'legal-third-party-mock', 'business-assertion']) {
    assert.ok(fixtures.some(({ id }) => id === pattern), `missing ${pattern} fixture`);
  }
});

test('prompt review evaluation checker accepts the repository fixture suite', () => {
  execFileSync('node', ['scripts/check-prompt-review-evals.mjs'], { cwd: root, stdio: 'pipe' });
});

test('model-output evaluator accepts a schema-complete result with the expected classification', t => {
  const directory = mkdtempSync(join(tmpdir(), 'prompt-review-eval-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const outputPath = join(directory, 'status-only.json');
  writeFileSync(outputPath, JSON.stringify({
    fixtureId: 'status-only',
    results: [{
      caseReference: 'POST /orders',
      classification: 'WEAK',
      confidence: 'Medium',
      impact: 'Needs confirmation',
      evidenceReference: 'expect(status).toBe(200)',
      mockReplacementStatus: 'Needs confirmation',
      candidateMinimalRegression: 'Return 200 without saving the order.',
      missingAssertionRevision: 'Retrieve the created order and verify the original amount of CNY 20.',
    }],
  }));
  execFileSync('node', ['scripts/evaluate-prompt-review-output.mjs', outputPath], { cwd: root, stdio: 'pipe' });
});

test('unknown impact is bilingual but confidence still requires a level', t => {
  const directory = mkdtempSync(join(tmpdir(), 'prompt-review-eval-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const path = join(directory, 'result.json');
  for (const pending of ['待确认', 'Needs confirmation']) {
    const result = {
      caseReference: 'fragment', evidenceReference: 'test name only',
      mockReplacementStatus: pending, candidateMinimalRegression: pending,
      missingAssertionRevision: 'Request business rule and assertion',
      classification: pending, impact: pending, confidence: 'Low',
    };
    const run = () => {
      writeFileSync(path, JSON.stringify({ fixtureId: 'insufficient-evidence', results: [result] }));
      execFileSync(process.execPath, ['scripts/evaluate-prompt-review-output.mjs', path], { stdio: 'pipe' });
    };
    run();
    result.confidence = pending;
    assert.throws(run, /invalid confidence/);
    result.confidence = 'Low';
    result.classification = 'STRONG';
    assert.throws(run, /Expected/);
  }
});
