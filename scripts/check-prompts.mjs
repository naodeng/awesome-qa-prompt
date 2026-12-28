import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const issues = [];

const bannedPatterns = [
  { pattern: /请在收到.*立即开始|我将.*立即生成/, message: "contains unconditional immediate-start instruction" },
  { pattern: /(?:Please begin executing|I will (?:start|begin)).*immediately|I will immediately generate/i, message: "contains unconditional immediate-start instruction" },
];

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (entry === ".git" || entry === "node_modules" || entry === ".vitepress") continue;
      walk(full, acc);
    } else if (full.endsWith(".md")) {
      const relPath = path.relative(root, full).replaceAll("\\", "/");
      const inScope =
        relPath === "README.md" ||
        relPath === "README_EN.md" ||
        relPath === "PROMPT_COVERAGE_200.md" ||
        relPath === "PROMPT_COVERAGE_200_EN.md" ||
        relPath.startsWith("docs/catalog/") ||
        relPath.startsWith("docs/roadmap") ||
        relPath.startsWith("docs/examples") ||
        relPath === "future-updates/README.md" ||
        /^(AGENTS|CONTRIBUTING|PROMPT_AUTHORING_STANDARD)(_EN)?\.md$/.test(relPath) ||
        relPath.startsWith("prompt-frameworks/") ||
        relPath.startsWith("testing-types/") ||
        relPath.startsWith("Workflows/");
      if (!inScope) continue;
      acc.push(full);
    }
  }
  return acc;
}

function rel(file) {
  return path.relative(root, file).replaceAll("\\", "/");
}

function addIssue(file, message) {
  issues.push(`${rel(file)}: ${message}`);
}

// 只检查实际链接。代码中的示例路径和旧版候选路径不能替代当前目标。
function checkLinks(file, text) {
  const prose = text.replace(/^ *```[^\n]*\n[\s\S]*?^ *``` *$/gm, "");
  const links = [...prose.matchAll(/\]\(([^)\s]+)\)|href="([^"]+)"/g)]
    .map(match => (match[1] ?? match[2]).split("#")[0]);
  for (const link of links) {
    if (!link || /^(?:[a-z]+:|\/)/i.test(link)) continue;
    const target = path.resolve(path.dirname(file), link);
    if (link.endsWith(".md") && !statSync(target, { throwIfNoEntry: false })?.isFile()) {
      addIssue(file, `missing link target: ${link}`);
    }
  }
  if (/^testing-types\/(zh|en)\/[^/]+\/README\.md$/.test(rel(file))) {
    const dir = path.join(path.dirname(file), "Standard-version");
    if (!statSync(dir, { throwIfNoEntry: false })?.isDirectory()) {
      addIssue(file, "missing Standard-version directory");
      return;
    }
    const entries = readdirSync(dir).filter(entry => entry.endsWith(".md"));
    const full = entries.filter(entry => entry.endsWith("Prompt.md"));
    if (full.length !== 1) addIssue(file, "expected exactly one full Standard prompt");
    const lite = full[0]?.replace(/\.md$/, "_Lite.md");
    const local = links.map(link => link.replace(/^\.\//, "")).filter(link => link.startsWith("Standard-version/"));
    if (full.length === 1 && local[0] !== `Standard-version/${full[0]}`) {
      addIssue(file, "the first local prompt link must open the full version");
    }
    for (const entry of entries) {
      if (!full.includes(entry) && entry !== lite) {
        addIssue(file, `unsupported prompt variant: ${entry}`);
      } else if (!local.includes(`Standard-version/${entry}`)) {
        addIssue(file, `missing direct link to local ${entry}`);
      }
    }
  }
}

// 仅要求可静态识别的输入、输出和信息不足处理线索，兼容完整版和 Lite 的不同标题。
function checkContent(file, text) {
  const body = text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/^#\s+\S/m.test(body)) addIssue(file, "missing title");
  if (!/输入|材料|input|context|provided/i.test(body)) addIssue(file, "missing input guidance");
  if (!/输出|产出|output|deliverable|result|format/i.test(body)) addIssue(file, "missing output guidance");
  if (!/不足|缺失|缺少|缺口|不完整|待确认|missing|incomplete|insufficient|gap|lack/i.test(body)) {
    addIssue(file, "missing guidance for incomplete evidence");
  }
  const parts = body.split(/^[ \t]*(<\/?qa_context>)[ \t]*$/m);
  for (let i = 1; i < parts.length; i += 4) {
    if (parts[i] !== "<qa_context>" || !parts[i + 1].trim() || parts[i + 2] !== "</qa_context>") {
      addIssue(file, "expected a nonempty, paired qa_context block");
      break;
    }
  }
}

// 审核示例必须沿用实际结果表的字段和顺序，避免示例漏掉影响级别等列。
function checkReviewExample(file, text) {
  const [instructions, example] = text.split(/^## (?:分类示例|Classification Examples?)\s*$/m);
  const table = instructions.match(/^\|.*(?:置信度|Confidence).*\|\r?\n\|.*\|$/m)?.[0];
  const [header, separator] = table?.split(/\r?\n/) ?? [];
  const rows = example?.match(/^\|.*\|$/gm) ?? [];
  if (!header || !/影响级别|Impact/.test(header) || rows[0] !== header || rows.length < 3 ||
      separator.split("|").length !== header.split("|").length ||
      rows.some(row => row.split(/(?<!\\)\|/).length !== header.split("|").length)) {
    addIssue(file, "review example must match the result columns and include a data row");
  }
}

function checkStandardPromptGuardrails(file, text) {
  const hasGuardrails =
    text.includes("## 使用约束与降级规则") ||
    text.includes("## Guardrails And Degradation Rules") ||
    text.includes("输入完整性检查") ||
    text.includes("Input Completeness Check");
  const hasExecution =
    text.includes("## 执行指令") ||
    text.includes("## Execution Instructions") ||
    text.includes("先进行输入完整性检查") ||
    text.includes("Start with an input completeness check") ||
    text.includes("格式输出") ||
    text.includes("Format Output") ||
    text.includes("按照输出格式要求") ||
    text.includes("## Execution Rules") ||
    text.includes("Before producing the main output, run an input audit:") ||
    text.includes("在开始正式输出前，请先执行输入审计：");

  if (!hasGuardrails) addIssue(file, "prompt is missing guardrails section");
  if (!hasExecution) addIssue(file, "prompt is missing execution instructions section");
}

const files = walk(root);
const paths = new Set(files.map(rel));
let prompts = 0;
for (const file of files) {
  const name = rel(file);
  const pair = name.match(/^(testing-types|Workflows)\/(zh|en)\/(.+)$/);
  if (pair && !paths.has(`${pair[1]}/${pair[2] === "zh" ? "en" : "zh"}/${pair[3]}`)) {
    addIssue(file, "missing bilingual counterpart");
  }
  const text = readFileSync(file, "utf8");

  for (const { pattern, message } of bannedPatterns) {
    if (pattern.test(text)) addIssue(file, message);
  }

  if (/^testing-types\/(zh|en)\/[^/]+\/(?!Standard-version\/)[^/]+-version\//.test(name)) {
    addIssue(file, "unsupported prompt variant: use Standard-version");
    continue;
  }
  if (/-version\/[^/]+\.md$/.test(name)) {
    prompts++;
    checkContent(file, text);
    checkStandardPromptGuardrails(file, text);
    if (/\/ai-generated-(?:api-|unit-|functional-|e2e-)?test-review\/Standard-version\//.test(name)) {
      checkReviewExample(file, text);
    }
    const moduleReadme = name.replace(/[^/]+-version\/[^/]+\.md$/, "README.md");
    if (!paths.has(moduleReadme)) addIssue(file, "missing module README");
  } else {
    checkLinks(file, text);
  }
  if (name.includes("/discover-testing/") && /(?:推荐|recommend)[^\n]*?1\s*[-–~至]\s*3/i.test(text)) {
    addIssue(file, "Router allows one primary and at most one supporting prompt");
  }
}

if (issues.length) {
  console.error("Prompt checks failed:");
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log(`Prompt checks passed (${prompts} prompt files).`);
