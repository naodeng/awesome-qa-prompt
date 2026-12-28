import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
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
