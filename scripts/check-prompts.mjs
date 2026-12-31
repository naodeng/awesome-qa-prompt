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
        /^(AGENTS|CONTRIBUTING|PROMPT_AUTHORING_STANDARD)(_EN)?\.md$/.test(relPath) ||
        relPath.startsWith("docs/prompt-frameworks/") ||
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
function checkContent(file, body) {
  if (!/^#\s+\S/m.test(body)) addIssue(file, "missing title");
  if (!/输入|材料|input|context|provided/i.test(body)) addIssue(file, "missing input guidance");
  if (!/输出|产出|output|deliverable|result|format/i.test(body)) addIssue(file, "missing output guidance");
  if (!/不足|缺失|缺少|缺口|不完整|待确认|missing|incomplete|insufficient|gap|lack/i.test(body)) {
    addIssue(file, "missing guidance for incomplete evidence");
  }
  // 限定已出现的追问模板，避免误伤场景、数据和输出条数。
  if (/(?:^|[^\d])3\s*[-–至~]\s*5\s*(?:个(?:高价值、可指派、可关闭的|会解除阻塞或实质影响评审的具体|最高价值|高价值|关键)?(?:澄清)?问题|(?:(?:high|highest)-value )?(?:specific |clarifying |clarification )?questions\b)/i.test(body)) {
    addIssue(file, "fixed clarification count");
  }
  // 防止旧模板在缺少必要输入时仍要求生成脚本或可执行初版。
  if (/^- (?:信息不足时保留可执行骨架|信息不完整时，先给可用第一版|When information is incomplete, keep an executable skeleton|If information is incomplete, give a usable first version)/im.test(body)) {
    addIssue(file, "unconditional draft despite missing input");
  }
  const parts = body.split(/^[ \t]*(<\/?qa_context>)[ \t]*$/m);
  // 使用示例要求替换一个明确的输入块，删除整个标签对也必须报错。
  const [group, , module] = rel(file).split("/");
  if (group === "testing-types" && (tieredModules.has(module) || (file.endsWith("Prompt.md") && exampleModules.includes(module))) && parts.length !== 5) {
    addIssue(file, "prompt requires exactly one qa_context block");
  }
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

// 仅为已有明确交付物的模块检查少量关键列，避免把通用模板当作专项结果。
// 本批合并材料的模块沿用各自的输出格式，共同检查输入和降级所需的材料入口。
const tieredModules = new Set([
  "accessibility-testing", "mobile-testing", "manual-testing", "automation-testing",
  "api-test-postman", "ui-test-playwright", "ci-cd-test-design", "contract-test-generation",
  "regression-test-selection", "test-data-pollution-analysis",
]);

// Lite 保留独立的精简结果表，不套用完整版字段。
const liteFields = {
  "manual-testing": [["起点", "操作与变化", "停止条件"], ["Starting point", "Actions and variations", "Stop condition"]],
  "mobile-testing": [["操作与中断", "恢复预期与依据"], ["Actions and interruption", "Expected recovery and basis"]],
  "accessibility-testing": [["操作方式", "预期焦点或播报"], ["Interaction", "Expected focus or announcement"]],
  "automation-testing": [["隔离与清理", "断言来源"], ["Isolation and cleanup", "Assertion source"]],
};

const specialistFields = {
  "boundary-value-analysis": [["边界与包含关系", "步长依据", "取值与位置"], ["Boundary and inclusion", "Increment basis", "Point and position"]],
  "equivalence-partition-analysis": [["划分条件", "代表值", "遗漏或重叠"], ["Partition condition", "Representative", "Gaps or overlaps"]],
  "boundary-data-generation": [["数据 ID", "字段与类型", "样本值"], ["Data ID", "Field and type", "Sample value"]],
  "state-transition-analysis": [["源状态", "事件", "守卫条件", "目标状态"], ["Source state", "Event", "Guard", "Target state"]],
  "acceptance-criteria-reviewer": [["触发条件", "可观察结果", "可测性判定"], ["Trigger", "Observable outcome", "Testability verdict"]],
  "requirement-gap-analyzer": [["缺口类型", "影响路径", "澄清问题"], ["Gap type", "Affected path", "Clarification"]],
  "testability-analysis": [["可控条件", "观察点", "复现障碍"], ["Controllable conditions", "Observation point", "Reproduction barrier"]],
  "test-scope-analysis": [["范围判定", "测试层级与深度", "残余风险"], ["Scope decision", "Test level and depth", "Residual risk"]],
  "smoke-test-generation": [["操作步骤", "预期结果", "失败时的阻断建议"], ["Steps", "Expected result", "Block recommendation on failure"]],
  "release-readiness-analysis": [["就绪条件", "证据版本与时效", "满足情况"], ["Readiness criterion", "Evidence version and freshness", "Status"]],
  "go-no-go-risk-analysis": [["决策选项", "残余风险", "待人工决定"], ["Decision option", "Residual risk", "Human decision needed"]],
  "production-verification-generation": [["只读检查", "停止条件", "升级路径"], ["Read-only check", "Stop condition", "Escalation path"]],
};

function checkSpecialist(file, lang, module, text) {
  if (module === "bug-reporting" && /^\|[^\n]*?(?:\||→)[ \t]*(?:已关闭|待验证|Closed|Pending Verification)[ \t]*\|/im.test(text)) {
    addIssue(file, "prefilled bug transition in report table");
  }
  if (!tieredModules.has(module) && (file.endsWith("_Lite.md") || !Object.hasOwn(specialistFields, module))) return;
  const fields = file.endsWith("_Lite.md") ? liteFields[module] : specialistFields[module];
  const tiers = lang === "zh"
    ? ["最小输入：", "可选输入：", "条件输入："]
    : ["Minimum input:", "Optional input:", "Conditional input:"];
  const inputHeading = lang === "zh" ? /^## 必要输入\s*$/m : /^## Required Inputs\s*$/m;
  const inputs = text.split(inputHeading)[1]?.split(/^## /m)[0] ?? "";
  const lines = inputs.split(/\r?\n/);
  for (const label of tiers) {
    if (!lines.some(line => line.startsWith("- " + label) && line.slice(label.length + 2).trim())) {
      addIssue(file, "missing input tier " + label);
    }
  }
  if (!fields) return;
  const outputHeading = lang === "zh" ? /^## 执行指令\s*$/m : /^## Execution Instructions\s*$/m;
  const output = text.split(outputHeading)[1]?.split(/^## /m)[0] ?? "";
  const table = output.match(/^\|(.+)\|\r?\n\|((?:[ \t]*:?-{3,}:?[ \t]*\|)+)$/m);
  const header = table?.[1];
  const columns = header?.split("|").map(cell => cell.trim()) ?? [];
  if (table && columns.length !== table[2].split("|").length - 1) {
    addIssue(file, "specialist table header and separator must have the same width");
  }
  for (const field of fields[lang === "zh" ? 0 : 1]) {
    if (!columns.includes(field)) addIssue(file, "missing specialist output column " + field);
  }
}

// 双语示例按编号关联模块，防止两侧同时交换链接后仍通过目录配对检查。
const exampleModules = [
  "acceptance-criteria-reviewer", "ai-generated-test-review", "smoke-test-generation",
  "bug-reporting", "go-no-go-risk-analysis",
  "boundary-value-analysis", "equivalence-partition-analysis", "boundary-data-generation", "state-transition-analysis",
];

// 仅核对手写示例中可确定的事实，保留人工判断的空间。
function checkExampleFacts(module, input, expected, evidence) {
  switch (module) {
    case "ai-generated-test-review":
      return /HTTP 200/.test(input) && /T1 (?:为 |is )WEAK\b/.test(expected);
    case "smoke-test-generation":
      return [input, expected].every(line => /\bA17\b/.test(line) && /(?:\b20 元|CNY 20\b(?!\.\d))/.test(line));
    case "go-no-go-risk-analysis":
      return /G1[：:]\s*RC2\b/.test(input) && /G2[：:].*RC1.*RC2/.test(input) &&
        /RC1/.test(evidence) && /RC2/.test(evidence);
    case "state-transition-analysis":
      return /T1[：:]/.test(input) && /T2[：:]/.test(input) &&
        /禁止|prohibited/.test(expected) && /重复.*待确认|Repeated.*unspecified/.test(expected);
    case "boundary-value-analysis":
    case "boundary-data-generation":
    case "equivalence-partition-analysis":
      if (!/\b18\b.*\b60\b.*(?:包含两个端点|inclusive)/.test(input) || !/整数|integer/.test(input)) return false;
      if (module === "equivalence-partition-analysis") {
        return /\b12[、, ]+35(?:、| and )72\b.*\b20\.5\b/.test(expected) &&
          /仅 35 有效|Only 35 is valid/.test(expected);
      }
      if (module === "boundary-data-generation") {
        // 该示例固定为六个整数，完整匹配数组，避免混入字符串、额外元素或无效 JSON。
        return /`\[\s*17\s*,\s*18\s*,\s*19\s*,\s*59\s*,\s*60\s*,\s*61\s*\]`/.test(expected) &&
          /D1 和 D6 无效|D1 and D6 are invalid/.test(expected);
      }
      return /\b17[、, ]+18[、, ]+19\b.*\b59[、, ]+60[、, ]+61\b/.test(expected) &&
        /17 和 61 无效|Only 17 and 61 are invalid/.test(expected);
    default:
      return true;
  }
}

function checkExamples(file, text) {
  const en = file.endsWith("_EN.md");
  const labels = en ? ["Expected findings", "Evidence", "Limits"] : ["核对要点", "判断依据", "缺证与边界"];
  const sections = text.split(/^## /m);
  for (const [index, module] of exampleModules.entries()) {
    const title = en ? `Example ${index + 1} ` : `示例${"一二三四五六七八九"[index]} `;
    const section = sections.find(s => s.startsWith(title)) ?? "";
    const input = section.match(/^```text\r?\n([\s\S]*?)^```[ \t]*$/m);
    const intro = section.slice(0, input?.index);
    const target = intro.match(/\[[^\]\n]+\]\(\.\.\/testing-types\/(zh|en)\/([^/]+)\/Standard-version\/[^/\s)]+Prompt\.md\)/);
    const notes = input ? section.slice(input.index + input[0].length).split(/\r?\n/) : [];
    if (!target || target[1] !== (en ? "en" : "zh") || target[2] !== module || !input?.[1].trim() ||
        labels.some(label => !notes.some(line =>
          line.startsWith(`**${label}**`) && line.slice(label.length + 4).trim()))) {
      addIssue(file, "incomplete usage example for " + module);
    } else {
      const [expected, evidence] = labels.map(label => notes.find(line => line.startsWith("**" + label + "**")));
      if (!checkExampleFacts(module, input[1], expected, evidence)) addIssue(file, "example facts differ for " + module);
    }
  }
}

// 固定相近意图的双语映射，避免两个有效模块互换时漏报。
const routes = [
  ["分析端点和相邻取值", "Analyze endpoints and neighbors", "boundary-value-analysis"],
  ["划分等价类并选代表值", "Partition classes and select representatives", "equivalence-partition-analysis"],
  ["生成可加载的边界数据", "Generate loadable boundary data", "boundary-data-generation"],
  ["根据状态和事件设计迁移路径", "Design paths from states and events", "state-transition-analysis"],
  ["梳理整体需求与冲突", "Analyze requirements and conflicts", "requirements-analysis"],
  ["整体测试策略与门禁", "Overall strategy and gates", "test-strategy"],
  ["编写用例", "Write cases", "test-case-writing"],
  ["评审用例", "Review cases", "test-case-reviewer"],
  ["根据证据撰写测试报告", "Write a report from evidence", "test-reporting"],
  ["统筹发布窗口、阶段和门禁", "Coordinate release windows, phases and gates", "release-testing-workflow"],
  ["审查验收标准", "Review acceptance criteria", "acceptance-criteria-reviewer"],
  ["查找遗漏的需求或异常分支", "Find missing requirements or exception paths", "requirement-gap-analyzer"],
  ["评估可测试性、可观察性与可控性", "Assess testability, observability and controllability", "testability-analysis"],
  ["划定本次变更的测试范围", "Scope tests for a change", "test-scope-analysis"],
  ["设计最小冒烟集", "Design a minimal smoke suite", "smoke-test-generation"],
  ["核查报告结论的证据", "Review a report", "test-report-review"],
  ["分析发布就绪情况", "Assess release readiness", "release-readiness-analysis"],
  ["研判 Go/No-Go 风险", "Assess Go/No-Go risk", "go-no-go-risk-analysis"],
  ["设计生产验证步骤", "Design production verification steps", "production-verification-generation"],
  ["审核 AI 生成用例的依据、断言与覆盖缺口", "Review AI-generated cases for grounding, assertions and coverage gaps", "ai-generated-test-review"],
];

function checkRouter(file, lang, body) {
  const rules = body.replace(/^ *```[^\n]*\n[\s\S]*?^ *``` *$/gm, "");
  const rows = rules.split("\n").map(row => row.split("|").map(cell => cell.trim()));
  for (const [zh, en, target] of routes) {
    const label = lang === "zh" ? zh : en;
    const matches = rows.filter(row => row[1] === label);
    const cell = matches[0]?.[2] ?? "";
    const primary = "`" + target + "`";
    const general = ["requirements-analysis", "test-strategy", "test-case-writing", "test-case-reviewer"].includes(target);
    const valid = cell === primary || (general && cell.startsWith(primary + (lang === "zh" ? "；" : ";")));
    if (matches.length !== 1 || !valid || matches[0].length !== 4) {
      addIssue(file, "wrong route for " + label);
    }
  }
  // 同时检查工具、辅助推荐及表外评审分支，避免指向不存在的本语言入口。
  const targets = new Set([...rules.matchAll(/`([a-z0-9]+(?:-[a-z0-9]+)+)`/g)].map(m => m[1]));
  for (const target of targets) {
    const dir = path.join(root, "testing-types", lang, target, "Standard-version");
    const exists = target.endsWith("-workflow")
      ? paths.has(`Workflows/${lang}/${target}.md`)
      : statSync(dir, { throwIfNoEntry: false })?.isDirectory() &&
        readdirSync(dir).some(name => name.endsWith("Prompt.md") &&
          paths.has(`testing-types/${lang}/${target}/Standard-version/${name}`));
    if (!exists) addIssue(file, "missing route target: " + target);
  }
}

const files = walk(root);
const paths = new Set(files.map(rel));
let prompts = 0;
for (const file of files) {
  const name = rel(file);
  const pair = name.match(/^(testing-types|Workflows|docs\/prompt-frameworks)\/(zh|en)\/(.+)$/);
  if (pair && !paths.has(`${pair[1]}/${pair[2] === "zh" ? "en" : "zh"}/${pair[3]}`)) {
    addIssue(file, "missing bilingual counterpart");
  }
  const text = readFileSync(file, "utf8");
  const visible = text.replace(/<!--[\s\S]*?-->/g, "");

  for (const { pattern, message } of bannedPatterns) {
    if (pattern.test(text)) addIssue(file, message);
  }

  if (/^testing-types\/(zh|en)\/[^/]+\/(?!Standard-version\/)[^/]+-version\//.test(name)) {
    addIssue(file, "unsupported prompt variant: use Standard-version");
    continue;
  }
  if (/-version\/[^/]+\.md$/.test(name)) {
    prompts++;
    checkContent(file, visible);
    if (pair?.[1] === "testing-types") checkSpecialist(file, pair[2], pair[3].split("/")[0], visible);
    checkStandardPromptGuardrails(file, visible);
    if (/\/ai-generated-(?:api-|unit-|functional-|e2e-)?test-review\/Standard-version\//.test(name)) {
      checkReviewExample(file, visible);
    }
    const moduleReadme = name.replace(/[^/]+-version\/[^/]+\.md$/, "README.md");
    if (!paths.has(moduleReadme)) addIssue(file, "missing module README");
  } else {
    checkLinks(file, visible);
    // 这三份工作流是指南，不经过 Standard-version 的路由检查。
    const guide = name.match(/^Workflows\/(zh|en)\/(daily|sprint|release)-testing-workflow\.md$/);
    if (guide) {
      const targets = [
        ["测试数据生成", "Test data generation", "test-data-generation"],
        ["视觉回归测试", "Visual regression testing", "visual-regression-testing"],
        ["跨系统端到端测试", "Cross-system E2E testing", "cross-system-e2e-testing"],
      ];
      if (guide[2] === "release") {
        targets.push(
          ["发布就绪分析", "Release readiness analysis", "release-readiness-analysis"],
          ["Go/No-Go 风险分析", "Go/No-Go risk analysis", "go-no-go-risk-analysis"],
          ["生产验证生成", "Production verification generation", "production-verification-generation"],
          ["生产验证评审", "Production verification review", "production-verification-review"],
        );
      } else {
        targets.push(["测试报告评审", "Test report review", "test-report-review"]);
      }
      for (const [zh, en, module] of targets) {
        const label = guide[1] === "zh" ? zh : en;
        const link = "[" + label + "](../../testing-types/" + guide[1] + "/" + module + "/README.md)";
        if (!visible.includes(link)) addIssue(file, "missing or incorrect workflow target: " + module);
      }
    }
    if (name === "docs/examples.md" || name === "docs/examples_EN.md") checkExamples(file, visible);
  }
  if (pair?.[1] === "Workflows" && pair[3] === "discover-testing/Standard-version/DiscoverTestingPrompt.md") {
    checkRouter(file, pair[2], visible);
  }
  // 框架演示与使用示例一共享订单规则，只比对输入，不要求五种输出相同。
  if (pair?.[1] === "docs/prompt-frameworks" && pair[3].startsWith("frameworks/")) {
    const source = pair[2] === "zh" ? "docs/examples.md" : "docs/examples_EN.md";
    const order = paths.has(source) && readFileSync(path.join(root, source), "utf8")
      .replaceAll("\r\n", "\n").match(/^```text\n([\s\S]*?)^```/m)?.[1];
    const example = visible.replaceAll("\r\n", "\n").match(/^```text\n([\s\S]*?)^```/m)?.[1];
    if (!order || !example?.includes(order)) addIssue(file, "framework example differs from " + source);
  }
  if (name.startsWith("docs/prompt-frameworks/") && /\]\(\/(?:Base\/|RequirementsAnalysis\/)/.test(visible)) {
    addIssue(file, "obsolete framework link");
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
