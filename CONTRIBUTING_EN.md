<div align="right"><strong><a href="./CONTRIBUTING.md">🇨🇳中文</a></strong> | <strong>🇬🇧English</strong></div>

# Contributing

Contributions to prompts, READMEs, docs, and workflows are welcome, but changes should meet the repository's current quality bar before submission.

## Before You Submit

1. Read [PROMPT_AUTHORING_STANDARD_EN.md](./PROMPT_AUTHORING_STANDARD_EN.md)
2. Make sure the default entry points target `Standard-version/`
3. Do not introduce broken links, fabricated defaults, hard-coded KPIs, or unconditional “start immediately” instructions
4. Run locally:

```bash
npm run check:all
```

Static checks cover language pairs, default links, input and output cues, selected example tables and responsibility boundaries. Eight specialist modules also check three input tiers and key result columns. Keep copyable input, expected findings, evidence and limits in the [usage examples](./docs/examples_EN.md). Check each conclusion against its input manually. Checks do not call models.

`npm install` automatically enables the `.githooks/pre-commit` hook, which runs the semantic boundary check on every commit. If it does not take effect, run `git config core.hooksPath .githooks` manually.

## Recommended Workflow

Maintainers work directly on `develop`. External contributors can open a PR from a fork.

```bash
git clone https://github.com/naodeng/awesome-qa-prompt.git
cd awesome-qa-prompt
git switch develop
npm install
npm run check:all
```

## Prompt Change Requirements

- Prefer updating `Standard-version/` first
- Keep one full prompt per testing-type module with an optional matching Lite. Update both languages, links and examples together. Keep framework guidance separate.
- When the input is incomplete, prompts must perform an input audit before generating the main result
- Missing metrics must be marked as `TBD`, `recommended`, or `example values`
- Do not force unnecessary metadata such as approvers, dates, budgets, or environment details by default
- Prompts may only claim analysis, design, recommendation, organization, and auxiliary-check capabilities; they must not claim to actually execute tests, detect vulnerabilities, or generate high-coverage test cases or test execution reports (the pre-commit hook blocks these automatically)

## README Requirements

- Chinese READMEs should default to Chinese `Standard-version`
- English READMEs should default to English `Standard-version`
- Every Markdown link must resolve to a real file in the repository
- Version-selection guidance must remain intact

## Recommended Pull Request Content

- purpose of the change
- scope of impact
- whether README entry points changed
- whether prompt structural constraints changed
- local validation result

Example:

```markdown
## Summary
- fix default README entry paths
- add guardrails to Standard-version prompts

## Validation
- npm run check:all
```

## Current Automated Check

GitHub Actions runs `Prompt Check` on pushes to `main` and on pull requests:

- install dependencies
- run `npm run check:all`

If the check fails, reproduce it locally and fix it before submitting.
