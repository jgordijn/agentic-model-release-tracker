import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

async function loadAppLogic() {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");
  const block = app.match(/\/\* testable-logic:start \*\/([\s\S]*?)\/\* testable-logic:end \*\//)?.[1];

  assert.ok(block, "testable app logic block");
  const sandbox = { result: null };
  vm.runInNewContext(
    `${block}; result = { truncateText, positionCurrentYear, findNearestChartTarget, getProjectionAnnotationLayout, getActiveFilterCount };`,
    sandbox,
  );
  return sandbox.result;
}

test("app icon is referenced by the HTML shell", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

  assert.match(html, /<link rel="icon" type="image\/png" href="\.\/assets\/app-icon\.png" \/>/);
  assert.match(html, /<link rel="apple-touch-icon" href="\.\/assets\/app-icon\.png" \/>/);
});

test("app date defaults are derived from release data", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /const TODAY = RELEASES\.reduce\(/);
  assert.doesNotMatch(app, /const TODAY = "\d{4}-\d{2}-\d{2}"/);
});

test("HTML and module imports use the January 2 refresh cache key", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(html, /src="\.\/src\/app\.js\?v=20270102a"/);
  assert.match(app, /"\.\/modelData\.js\?v=20270102a"/);
  assert.match(app, /"\.\/dashboardLogic\.js\?v=20270102a"/);
  assert.doesNotMatch(`${html}\n${app}`, /20270101a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261231a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261230a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261229a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261228a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261227a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261226a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261224a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261221a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261219a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261217a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261216a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261213a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261212a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261211a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261210a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261209a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261207a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261205a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261204a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261202a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261119a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261118a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261117a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261116a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261113a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261112a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261110a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261107a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261106a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261105a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261023a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261021a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261025a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261016a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261015a/);
  assert.doesNotMatch(`${html}\n${app}`, /20261001a/);
  assert.doesNotMatch(`${html}\n${app}`, /20260923a/);
  assert.doesNotMatch(`${html}\n${app}`, /20260916a/);
  assert.doesNotMatch(`${html}\n${app}`, /20260908a/);
  assert.doesNotMatch(`${html}\n${app}`, /20260830a/);
});

test("the dashboard lets users rank by Intelligence Index or historical Coding Index", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(html, /<select id="scoreMetric">[\s\S]*value="intelligenceIndex"[\s\S]*value="codingIndex"/);
  assert.match(html, /id="scoreMetricNote"/);
  assert.match(app, /scoreKey: "intelligenceIndex"/);
  assert.match(app, /state\.scoreKey = event\.target\.value/);
  assert.match(app, /summarizeReleases\(models, TODAY, state\.scoreKey\)/);
  assert.match(app, /groupByProvider\(models, state\.scoreKey\)/);
  assert.match(app, /item\[state\.scoreKey\]/);
  assert.match(app, /codingMetricNote:/);
});

test("provider release checklist covers configured discovery sources including China Telecom AI", async () => {
  const source = await readFile(new URL("../scripts/provider-release-sources.json", import.meta.url), "utf8");
  const config = JSON.parse(source);

  for (const providerName of ["Meta", "Tencent", "Apodex", "IFM", "OpenBMB", "Agnes AI", "InclusionAI", "China Mobile", "Nanbeige", "ByteDance Seed", "Subquadratic", "China Telecom AI"]) {
    const provider = config.providers.find((entry) => entry.name === providerName);

    assert.ok(provider, providerName);
    assert.ok(provider.primarySources.length > 0, providerName);
    assert.ok(provider.searchQueries.length > 0, providerName);
  }

  const meta = config.providers.find((entry) => entry.name === "Meta");
  assert.ok(meta.primarySources.includes("https://www.meta.com/ai/"));
  assert.ok(meta.primarySources.includes("https://research.meta.ai/blog/muse-wonder"));
  assert.ok(meta.primarySources.includes("https://research.meta.ai/blog/muse-ember"));
  assert.ok(meta.primarySources.includes("https://research.meta.ai/blog/muse-ember-1-1"));
  assert.ok(meta.primarySources.includes("https://research.meta.ai/blog/muse-glimmer-1-5"));
  assert.ok(meta.primarySources.includes("https://developer.meta.com/ai/"));
  assert.ok(meta.primarySources.includes("https://dev.meta.ai/models/muse-wonder"));
  assert.ok(meta.primarySources.includes("https://dev.meta.ai/models/muse-spark-open"));
  assert.ok(meta.primarySources.includes("https://dev.meta.ai/models/muse-ember"));
  assert.ok(meta.searchQueries.some((query) => query.includes("Muse Wonder")));
  assert.ok(meta.searchQueries.some((query) => query.includes("Muse Spark Open")));
  assert.ok(meta.searchQueries.some((query) => query.includes("Muse Ember 1.1") && query.includes("{since}")));
  assert.ok(meta.searchQueries.some((query) => query.includes("Muse Glimmer 1.5") && query.includes("{since}")));
  assert.ok(meta.searchQueries.some((query) => query.includes("Muse Ember")));

  const nanbeige = config.providers.find((entry) => entry.name === "Nanbeige");
  assert.ok(nanbeige.primarySources.includes("https://huggingface.co/Nanbeige/Nanbeige4.3-3B"));
  assert.ok(nanbeige.primarySources.includes("https://modelscope.cn/models/Nanbeige/Nanbeige4.3-3B"));
  assert.ok(nanbeige.searchQueries.some((query) => query.includes("Nanbeige4.3-3B") && query.includes("{since}")));
  for (const signal of ["Nanbeige", "model", "coding", "agentic", "tool use", "reasoning", "software engineering"]) {
    assert.ok(nanbeige.includeSignals.includes(signal), signal);
  }

  const anthropic = config.providers.find((entry) => entry.name === "Anthropic");
  assert.ok(anthropic.primarySources.includes("https://www.anthropic.com/claude-fable-and-mythos-5-2"));
  assert.ok(anthropic.primarySources.includes("https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"));
  assert.ok(anthropic.searchQueries.some((query) => query.includes("Claude Fable 5.2")));
  assert.ok(anthropic.searchQueries.some((query) => query.includes("Claude Opus 5.6") && query.includes("Claude Sonnet 5.6") && query.includes("{since}")));

  const openai = config.providers.find((entry) => entry.name === "OpenAI");
  assert.ok(openai.primarySources.includes("https://openai.com/index/introducing-gpt-6-2-cyber/"));
  assert.ok(openai.searchQueries.some((query) => query.includes("GPT-6.2 Cyber") && query.includes("{since}")));

  const google = config.providers.find((entry) => entry.name === "Google");
  assert.ok(google.primarySources.includes("https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"));
  assert.ok(google.primarySources.includes("https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"));
  assert.ok(google.searchQueries.some((query) => query.includes("Gemini 4 Neon") && query.includes("{since}")));
  assert.ok(google.searchQueries.some((query) => query.includes("Gemini Helium") && query.includes("{since}")));

  const byteDance = config.providers.find((entry) => entry.name === "ByteDance Seed");
  assert.ok(byteDance.primarySources.includes("https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement"));
  assert.ok(byteDance.primarySources.includes("https://ark.volcengine.com/region:cn-beijing/docs/model-list"));
  assert.ok(byteDance.searchQueries.some((query) => query.includes("Seed 2.2 Turbo") && query.includes("{since}")));
  assert.ok(byteDance.searchQueries.some((query) => query.includes("coze-2-2-turbo-261215") && query.includes("{since}")));

  const zai = config.providers.find((entry) => entry.name === "Z.ai");
  assert.ok(zai.primarySources.includes("https://docs.z.ai/guides/llm/glm-5.4"));
  assert.ok(zai.searchQueries.some((query) => query.includes("GLM-5.4") && query.includes("{since}")));

  const minimax = config.providers.find((entry) => entry.name === "MiniMax");
  assert.ok(minimax.primarySources.includes("https://www.minimax.io/blog/m4"));
  assert.ok(minimax.searchQueries.some((query) => query.includes("MiniMax M4") && query.includes("{since}")));

  for (const [providerName, requiredSource] of [
    ["DeepSeek", "https://api-docs.deepseek.com/news/news261017"],
    ["MiniMax", "https://www.minimax.io/blog/m4"],
    ["Inception", "https://inceptionlabs.ai/blog/introducing-mercury-2-5"],
    ["IBM Granite", "https://research.ibm.com/blog/introducing-granite-4-2"],
    ["LongCat", "https://longcat.ai/blog/longcat-2.0"],
    ["Thinking Machines", "https://huggingface.co/blog/thinkingmachines-inkling"],
    ["Arcee AI", "https://huggingface.co/arcee-ai"],
    ["Arcee AI", "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base"],
    ["Celeris", "https://celeris.ai/celeris-1-magnus"],
    ["InclusionAI", "https://huggingface.co/inclusionAI/Ling-3.0-flash-Sante"],
    ["Moonshot.ai", "https://www.kimi.ai/blog/kimi-k3-1-pro"],
    ["Z.ai", "https://docs.z.ai/guides/llm/glm-5.4"],
  ]) {
    const provider = config.providers.find((entry) => entry.name === providerName);

    assert.ok(provider, providerName);
    assert.ok(provider.primarySources.includes(requiredSource), `${providerName}: ${requiredSource}`);
    assert.ok(provider.searchQueries.some((query) => query.includes("{since}")), providerName);
  }

  const arcee = config.providers.find((entry) => entry.name === "Arcee AI");
  assert.ok(arcee.searchQueries.some((query) => query.includes("Neo-Flash-Base") && query.includes("{since}")));

  const inception = config.providers.find((entry) => entry.name === "Inception");
  assert.ok(inception.primarySources.includes("https://inceptionlabs.ai/blog/introducing-mercury-3"));
  assert.ok(inception.searchQueries.some((query) => query.includes("Inception Mercury model")));

  const moonshot = config.providers.find((entry) => entry.name === "Moonshot.ai");
  assert.ok(moonshot.primarySources.includes("https://www.kimi.ai/blog/"));
  assert.ok(moonshot.primarySources.includes("https://www.kimi.ai/blog/kimi-k3-1-pro"));
  assert.ok(moonshot.primarySources.includes("https://www.kimi.ai/blog/kimi-k3-2-flash"));
  assert.ok(moonshot.primarySources.includes("https://platform.kimi.ai/docs/models"));
  assert.ok(moonshot.primarySources.includes("https://platform.kimi.ai/docs/guide/kimi-k3-1-pro-quickstart"));
  assert.ok(moonshot.searchQueries.some((query) => query.includes("Kimi K3.1 Pro")));
  assert.ok(moonshot.searchQueries.some((query) => query.includes("Kimi K3.2 Flash") && query.includes("{since}")));

  const nvidia = config.providers.find((entry) => entry.name === "NVIDIA");
  assert.ok(nvidia.primarySources.includes("https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/"));
  assert.ok(nvidia.primarySources.includes("https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B"));
  assert.ok(nvidia.primarySources.includes("https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16"));
  assert.ok(nvidia.primarySources.includes("https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16"));
  assert.ok(nvidia.primarySources.includes("https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16"));
  assert.ok(nvidia.primarySources.includes("https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16"));
  assert.ok(nvidia.primarySources.includes("https://research.nvidia.com/labs/nemotron/dory2.0/"));
  assert.ok(nvidia.searchQueries.some((query) => query.includes("Nemotron 3.5")));
  assert.ok(nvidia.searchQueries.some((query) => query.includes("Nemotron Cascade 3") && query.includes("{since}")));
  assert.ok(nvidia.searchQueries.some((query) => query.includes("Dory1.0-4B")));
  assert.ok(nvidia.searchQueries.some((query) => query.includes("Dory2.0") && query.includes("{since}")));

  const tencent = config.providers.find((entry) => entry.name === "Tencent");
  assert.ok(tencent.primarySources.includes("https://huggingface.co/tencent/Hy-Memory-30B-A3B"));
  assert.ok(tencent.primarySources.includes("https://github.com/Tencent-Hunyuan/Hy-Memory"));
  assert.ok(tencent.primarySources.includes("https://huggingface.co/tencent/Hy4-flash"));
  assert.ok(tencent.primarySources.includes("https://github.com/Tencent-Hunyuan/Hy4-flash"));
  assert.ok(tencent.primarySources.includes("https://modelscope.cn/models/Tencent-Hunyuan/Hy4-flash"));
  assert.ok(tencent.primarySources.includes("https://huggingface.co/tencent/Hy4.1-flash"));
  assert.ok(tencent.primarySources.includes("https://github.com/Tencent-Hunyuan/Hy4.1-flash"));
  assert.ok(tencent.primarySources.includes("https://modelscope.cn/models/Tencent-Hunyuan/Hy4.1-flash"));
  assert.ok(tencent.primarySources.includes("https://cloud.tencent.com/product/hunyuan"));
  assert.ok(tencent.primarySources.includes("https://cloud.tencent.com/document/product/1823/130051"));
  assert.ok(tencent.searchQueries.some((query) => query.includes("Hy-Memory")));
  assert.ok(tencent.searchQueries.some((query) => query.includes("Hy4-flash")));
  assert.ok(tencent.searchQueries.some((query) => query.includes("Hy4.1-flash") && query.includes("{since}")));
  assert.ok(tencent.searchQueries.some((query) => query.includes("Tencent Hy4")));

  const chinaMobile = config.providers.find((entry) => entry.name === "China Mobile");
  assert.equal(chinaMobile.group, "Chinese+Other");
  assert.ok(chinaMobile.primarySources.includes("https://www.10086.cn/aboutus/news/groupnews/index_detail_56169.html"));
  assert.ok(chinaMobile.primarySources.includes("https://jiutian.10086.cn/"));
  assert.ok(chinaMobile.primarySources.includes("https://jiutian.10086.cn/portal/common-helpcenter#/document/1181?platformCode=DMX_TYZX"));
  assert.ok(chinaMobile.primarySources.includes("https://www.modelscope.cn/models/ChinaMobile/JT-4.1-Flash-236B-A21B"));
  assert.ok(chinaMobile.searchQueries.some((query) => query.includes("JT-4.1 Flash 236B A21B")));
  assert.ok(chinaMobile.searchQueries.some((query) => query.includes("modelscope.cn/models/ChinaMobile")));
  for (const signal of ["China Mobile", "Jiutian", "JT", "model", "coding", "agentic", "reasoning", "tool use"]) {
    assert.ok(chinaMobile.includeSignals.includes(signal), signal);
  }
  for (const signal of ["preview-only", "quantization", "snapshot", "alias", "platform only", "integration"]) {
    assert.ok(chinaMobile.excludeSignals.includes(signal), signal);
  }

  const longcat = config.providers.find((entry) => entry.name === "LongCat");
  assert.ok(longcat);
  assert.ok(longcat.primarySources.includes("https://longcat.ai/blog/longcat-2.5"));
  assert.ok(longcat.searchQueries.some((query) => query.includes("LongCat-2.5")));

  const thinkingMachines = config.providers.find((entry) => entry.name === "Thinking Machines");
  assert.ok(thinkingMachines.primarySources.includes("https://thinkingmachines.ai/news/inkling-2-small/"));
  assert.ok(thinkingMachines.primarySources.includes("https://huggingface.co/thinkingmachines/TML-d24-varloop-research"));
  assert.ok(thinkingMachines.searchQueries.some((query) => query.includes("Inkling 2 Small")));
  assert.ok(thinkingMachines.searchQueries.some((query) => query.includes("TML-d24-varloop-research") && query.includes("{since}")));

  const alibaba = config.providers.find((entry) => entry.name === "Alibaba");
  assert.ok(alibaba.primarySources.includes("https://www.qwencloud.com/models"));
  assert.ok(alibaba.primarySources.includes("https://www.qwencloud.com/models/qwen4-35b-a3b"));
  assert.ok(alibaba.primarySources.includes("https://huggingface.co/Qwen/Qwen4-35B-A3B"));
  assert.ok(alibaba.searchQueries.some((query) => query.includes("qwencloud.com/models")));
  assert.ok(alibaba.searchQueries.some((query) => query.includes("Qwen4 35B A3B") && query.includes("{since}")));

  const apodex = config.providers.find((entry) => entry.name === "Apodex");
  assert.equal(apodex.group, "Chinese+Other");
  assert.deepEqual(apodex.primarySources, [
    "https://www.apodex.com/",
    "https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work",
    "https://www.apodex.com/api",
  ]);
  assert.ok(apodex.searchQueries.every((query) => query.includes("{since}")));
  for (const signal of ["Apodex", "model", "coding", "agentic", "tool calling", "code execution"]) {
    assert.ok(apodex.includeSignals.includes(signal), signal);
  }
  for (const signal of ["Mini", "Deep Research", "product-only", "benchmark-only", "integration"]) {
    assert.ok(apodex.excludeSignals.includes(signal), signal);
  }

  const ifm = config.providers.find((entry) => entry.name === "IFM");
  assert.equal(ifm.group, "Chinese+Other");
  assert.deepEqual(ifm.primarySources, [
    "https://ifm.ai/k2/",
    "https://ifm.ai/k2/press-release/",
    "https://docs.ifm.ai/",
    "https://ifm.ai/jais/",
    "https://ifm.ai/jais3/press-release/",
    "https://ifm.ai/blog/jais3/",
    "https://docs.ifm.ai/#/jais-3",
    "https://huggingface.co/collections/IFM/jais-3",
  ]);
  assert.ok(ifm.searchQueries.every((query) => query.includes("{since}")));
  assert.ok(ifm.primarySources.includes("https://ifm.ai/jais/"));
  assert.ok(ifm.primarySources.includes("https://ifm.ai/jais3/press-release/"));
  assert.ok(ifm.primarySources.includes("https://docs.ifm.ai/#/jais-3"));
  assert.ok(ifm.primarySources.includes("https://huggingface.co/collections/IFM/jais-3"));
  assert.ok(ifm.searchQueries.some((query) => query.includes("Jais 3")));
  for (const signal of ["IFM", "K2 Horizon", "model", "foundation", "coding", "agentic", "tool use", "reasoning"]) {
    assert.ok(ifm.includeSignals.includes(signal), signal);
  }
  for (const signal of ["dataset-only", "benchmark-only", "quantization", "adapter"]) {
    assert.ok(ifm.excludeSignals.includes(signal), signal);
  }

  const openbmb = config.providers.find((entry) => entry.name === "OpenBMB");
  assert.ok(openbmb);
  assert.equal(openbmb.group, "Chinese+Other");
  assert.deepEqual(openbmb.primarySources, [
    "https://huggingface.co/OpenBMB",
    "https://github.com/OpenBMB",
    "https://github.com/OpenBMB/MiniCPM",
    "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B",
    "https://github.com/OpenBMB/MiniCPM-o",
    "https://huggingface.co/openbmb/MiniCPM-o-5_5",
    "https://www.modelscope.cn/models/OpenBMB/MiniCPM-o-5_5",
  ]);
  assert.ok(openbmb.searchQueries.some((query) => query.includes("MiniCPM-o 5.5") && query.includes("{since}")));
  assert.ok(openbmb.searchQueries.some((query) => query.includes("modelscope.cn/models/OpenBMB/MiniCPM-o-5_5") && query.includes("{since}")));
  assert.ok(openbmb.searchQueries.every((query) => query.includes("{since}")));
  assert.ok(openbmb.searchQueries.some((query) => query.includes("MiniCPM5-15B-A2.5B")));
  for (const signal of ["OpenBMB", "MiniCPM", "model", "coding", "agentic", "tool use", "on-device"]) {
    assert.ok(openbmb.includeSignals.includes(signal), signal);
  }
  for (const signal of ["quantization only", "SFT checkpoint", "midtrain checkpoint", "base checkpoint", "DSpark", "image-only", "audio-only"]) {
    assert.ok(openbmb.excludeSignals.includes(signal), signal);
  }

  const agnes = config.providers.find((entry) => entry.name === "Agnes AI");
  assert.equal(agnes.group, "Chinese+Other");
  assert.deepEqual(agnes.primarySources, [
    "https://agnes-ai.com/",
    "https://www.agnes-ai.com/zh-Hans/docs/agnes-30-flash",
    "https://www.agnes-ai.com/zh-Hans/docs/agnes-30-pro",
    "https://www.agnes-ai.com/zh-Hans/docs/agnes-25-pro-theta",
    "https://platform.agnes-ai.com",
    "https://github.com/AgnesAI-Labs",
    "https://github.com/AgnesAI-Labs/Agnes-3.0-Qwen",
    "https://huggingface.co/Agnes-AI",
    "https://huggingface.co/Agnes-AI/Agnes-3.0-Qwen",
  ]);
  assert.ok(agnes.searchQueries.every((query) => query.includes("{since}")));
  assert.ok(agnes.searchQueries.some((query) => query.includes("Agnes 3.0 Pro") && query.includes("{since}")));
  assert.ok(agnes.searchQueries.some((query) => query.includes("Agnes-3.0-Qwen")));
  assert.ok(agnes.searchQueries.some((query) => query.includes("Agnes 2.5 Pro Theta")));
  assert.ok(agnes.searchQueries.some((query) => query.includes("huggingface.co/Agnes-AI")));
  for (const signal of ["Agnes AI", "Agnes", "model", "agent", "coding", "agentic", "tool calling", "foundation"]) {
    assert.ok(agnes.includeSignals.includes(signal), signal);
  }
  for (const signal of ["image-only", "video-only", "audio-only", "product-only", "integration", "preview-only", "quantization", "base checkpoint"]) {
    assert.ok(agnes.excludeSignals.includes(signal), signal);
  }

  const inclusion = config.providers.find((entry) => entry.name === "InclusionAI");
  assert.equal(inclusion.group, "Chinese+Other");
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/Ling-3.0-flash-VL"));
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/Ling-3.0-flash-Sante"));
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/LingSante-3.1-flash"));
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/Ling-3.2-air"));
  assert.ok(inclusion.primarySources.includes("https://www.ant-ling.com/en/"));
  assert.ok(inclusion.primarySources.includes("https://developer.ant-ling.com/en/docs/getting-started/changelog/"));
  assert.ok(inclusion.primarySources.includes("https://developer.ant-ling.com/en/docs/models/ling/"));
  assert.ok(inclusion.primarySources.includes("https://developer.ant-ling.com/en/blogs/ling-3.3-flash"));
  assert.ok(inclusion.primarySources.includes("https://developer.ant-ling.com/en/docs/getting-started/quickstart/"));
  assert.ok(inclusion.primarySources.includes("https://www.modelscope.cn/models/inclusionAI/LingSante-3.1-flash"));
  assert.ok(inclusion.primarySources.includes("https://www.modelscope.cn/models/inclusionAI/Ling-3.2-air"));
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/LBS-27B"));
  assert.ok(inclusion.primarySources.includes("https://github.com/inclusionAI/UI-Venus/tree/LBS"));
  assert.ok(inclusion.primarySources.includes("https://www.inclusion-ai.org/Agent-Venus/"));
  assert.ok(inclusion.primarySources.includes("https://github.com/inclusionAI/Agent-Venus"));
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/Agent-Venus-125BA6B"));
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/Agent-Venus-35BA3B"));
  assert.ok(inclusion.primarySources.includes("https://inclusion-ai.org/Uni-merge/"));
  assert.ok(inclusion.primarySources.includes("https://github.com/inclusionAI/Uni-merge"));
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/collections/inclusionAI/uni-merge"));
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-General-10in1"));
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-DomainMix-16in1"));
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/Uni-Merge-Qwen4-35B-A3B-General-10in1"));
  for (const source of [
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-4B-General-10in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-2B-General-10in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-0.8B-General-10in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-4B-DomainMix-16in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-2B-DomainMix-16in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-0.8B-DomainMix-16in1",
  ]) assert.ok(inclusion.primarySources.includes(source), source);
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/Ling-3.3-flash"));
  assert.ok(inclusion.primarySources.includes("https://modelscope.cn/models/inclusionAI/Ling-3.3-flash"));
  assert.ok(inclusion.primarySources.includes("https://www.inclusion-ai.org/LLaDA-UI/"));
  assert.ok(inclusion.primarySources.includes("https://x.com/AntLingAGI"));
  assert.ok(inclusion.searchQueries.every((query) => query.includes("{since}")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("LLaDA-UI")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("Ling-3.0-flash-Sante")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("LingSante-3.1-flash") && query.includes("{since}")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("Ling-3.2-air") && query.includes("{since}")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("ant-ling.com/en") && query.includes("Ling-3.2-flash")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("developer.ant-ling.com/en/docs/getting-started/changelog") && query.includes("Ling-3.2-flash")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("developer.ant-ling.com/en/docs/getting-started/quickstart") && query.includes("Ling-3.2-flash")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("modelscope.cn/models/inclusionAI/LingSante-3.1-flash")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("UI-Venus/tree/LBS")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("Agent-Venus") && query.includes("{since}")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("Uni-Merge") && query.includes("{since}")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("Uni-Merge-Qwen4-35B-A3B-General-10in1") && query.includes("{since}")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("Ling 3.3 Flash") && query.includes("{since}")));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("developer.ant-ling.com/en/blogs/ling-3.3-flash") && query.includes("{since}")));
  for (const signal of ["InclusionAI", "Ling", "Ring", "Uni-Merge", "Qwen3.5", "Qwen4", "model", "agentic", "coding", "multimodal", "tool use", "GUI", "grounding", "model merging"]) {
    assert.ok(inclusion.includeSignals.includes(signal), signal);
  }
  for (const signal of ["quantization", "base checkpoint", "fine-tune", "tiny", "lite", "preview-only", "image-only", "audio-only", "draft model", "speculative decoding", "benchmark-only", "dataset-only"]) {
    assert.ok(inclusion.excludeSignals.includes(signal), signal);
  }
});

test("InclusionAI checklist includes the official Qwen3.8 Uni-Merge release surface", async () => {
  const source = await readFile(new URL("../scripts/provider-release-sources.json", import.meta.url), "utf8");
  const config = JSON.parse(source);
  const inclusion = config.providers.find((entry) => entry.name === "InclusionAI");

  assert.ok(inclusion);
  assert.ok(inclusion.primarySources.includes("https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1"));
  assert.ok(inclusion.searchQueries.some((query) => query.includes("Uni-Merge-Qwen3.8-27B-General-10in1") && query.includes("{since}")));
});

test("Xiaomi checklist includes the official MiMo-V2.6 release surface", async () => {
  const source = await readFile(new URL("../scripts/provider-release-sources.json", import.meta.url), "utf8");
  const config = JSON.parse(source);
  const xiaomi = config.providers.find((entry) => entry.name === "Xiaomi");

  assert.ok(xiaomi);
  assert.ok(xiaomi.primarySources.includes("https://mimo.xiaomi.com/mimo-v2-6"));
  assert.ok(xiaomi.searchQueries.includes("site:mimo.xiaomi.com/mimo-v2-6 MiMo model coding agentic after:{since}"));
  assert.ok(xiaomi.includeSignals.includes("coding"));
  assert.ok(xiaomi.includeSignals.includes("agentic"));
});

test("provider checklist config covers every explicit missing lab", async () => {
  const source = await readFile(new URL("../scripts/provider-release-sources.json", import.meta.url), "utf8");
  const config = JSON.parse(source);
  const missingLabs = config.missingLabs ?? [];
  const checkerPath = new URL("../scripts/check-provider-releases.mjs", import.meta.url);

  assert.deepEqual(missingLabs.map((entry) => entry.name), ["Cohere", "AI21 Labs"]);
  for (const entry of missingLabs) {
    assert.ok(entry.primarySources.length >= 2, entry.name);
    assert.ok(entry.searchQueries.some((query) => query.includes("{since}")), entry.name);
  }

  const output = execFileSync(process.execPath, [checkerPath.pathname, "--markdown"], { encoding: "utf8" });
  const names = [...config.providers, ...missingLabs].map((entry) => entry.name);
  assert.equal(config.providers.length, 34);
  assert.equal(missingLabs.length, 2);
  for (const name of names) assert.ok(output.includes(`## ${name}\n`), `checker output includes ${name}`);
  assert.equal((output.match(/^## (?!Explicitly missing labs$).+/gm) ?? []).length, names.length, "checker emits every provider exactly once");
  assert.ok(output.includes("## Explicitly missing labs\n"));
});

test("StepFun release checklist includes the official Step 5 surfaces", async () => {
  const source = await readFile(new URL("../scripts/provider-release-sources.json", import.meta.url), "utf8");
  const config = JSON.parse(source);
  const stepFun = config.providers.find((entry) => entry.name === "StepFun");

  assert.ok(stepFun);
  assert.ok(stepFun.primarySources.includes("https://www.stepfun.com/step-5"));
  assert.ok(stepFun.primarySources.includes("https://platform.stepfun.ai/docs/en/guides/models/step-5"));
  assert.ok(stepFun.searchQueries.some((query) => query.includes("site:stepfun.com/step-5") && query.includes("{since}")));
  assert.ok(stepFun.searchQueries.some((query) => query.includes("platform.stepfun.ai/docs/en/guides/models/step-5")));
  assert.ok(stepFun.includeSignals.includes("software engineering"));
  assert.ok(stepFun.excludeSignals.includes("preview-only"));
});

test("Amazon promotion adds the official Ergo release surfaces", async () => {
  const source = await readFile(new URL("../scripts/provider-release-sources.json", import.meta.url), "utf8");
  const config = JSON.parse(source);
  const amazon = config.providers.find((entry) => entry.name === "Amazon");

  assert.ok(amazon);
  assert.equal(amazon.group, "Chinese+Other");
  for (const requiredSource of [
    "https://huggingface.co/Amazon-FMR",
    "https://huggingface.co/Amazon-FMR/Ergo",
    "https://www.aboutamazon.com/amazon-ergo",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html",
  ]) {
    assert.ok(amazon.primarySources.includes(requiredSource), requiredSource);
  }
  assert.ok(amazon.searchQueries.some((query) => query.includes("Amazon Ergo") && query.includes("{since}")));
  for (const signal of ["Amazon", "Ergo", "model", "coding", "agentic", "tool use"]) {
    assert.ok(amazon.includeSignals.includes(signal), signal);
  }
  for (const signal of ["quantization", "preview-only", "snapshot", "alias"]) {
    assert.ok(amazon.excludeSignals.includes(signal), signal);
  }
  assert.equal((config.missingLabs ?? []).some((entry) => entry.name === "Amazon"), false);
});

test("Microsoft promotion adds the official MAI Code 2.1 release surfaces", async () => {
  const source = await readFile(new URL("../scripts/provider-release-sources.json", import.meta.url), "utf8");
  const config = JSON.parse(source);
  const microsoft = config.providers.find((entry) => entry.name === "Microsoft");

  assert.ok(microsoft);
  assert.equal(microsoft.group, "Frontier labs");
  for (const requiredSource of [
    "https://microsoft.ai/",
    "https://microsoft.ai/models/",
    "https://microsoft.ai/blog/",
    "https://microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash/",
    "https://ai.azure.com/catalog/models/mai-code-2-1",
  ]) {
    assert.ok(microsoft.primarySources.includes(requiredSource), requiredSource);
  }
  assert.ok(microsoft.searchQueries.some((query) => query.includes("MAI Code 2.1") && query.includes("{since}")));
  for (const signal of ["Microsoft", "MAI", "Code", "model", "coding", "agentic", "software engineering", "tool use"]) {
    assert.ok(microsoft.includeSignals.includes(signal), signal);
  }
  for (const signal of ["Copilot feature", "partner integration", "preview-only", "mini", "nano", "lite", "modality-only", "snapshot", "alias"]) {
    assert.ok(microsoft.excludeSignals.includes(signal), signal);
  }
  assert.equal((config.missingLabs ?? []).some((entry) => entry.name === "Microsoft"), false);
});

test("chart projection is drawn as a green dashed same-year trend", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /\{ x: projectedPoint\.x, y: projectedPoint\.y \}/);
  assert.match(app, /projectedPoint\.projectedPoint/);
  assert.match(app, /"#41e2c0"/);
  assert.doesNotMatch(app, /points\[projectedIndex - 1\]/);
});

test("chart draws y-axis tick labels from the shared chart ceiling", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /getChartMaxValue/);
  assert.match(app, /ctx\.fillText\(String\(value\)/);
});

test("chart year labels anchor to the plot bottom instead of a fixed pixel", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /height - padding\.bottom \+ 20/);
  assert.doesNotMatch(app, /, 394\)/);
});

test("vertical gridlines align with the plotted year points", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /ctx\.moveTo\(point\.x, padding\.top\)/);
});

test("canvas labels and translations localize the projected word and year", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /t\("chartProjectedWord"\)/);
  assert.doesNotMatch(app, /fillText\("projected"/);
  assert.match(app, /\{year\}/);
  assert.doesNotMatch(app, /2026 (YTD|projectie|projected|tot nu toe)/);
  assert.doesNotMatch(app, /december 2026/i);
});

test("chart redraws when the window resizes", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /addEventListener\("resize"/);
  assert.match(app, /ResizeObserver/);
});

test("current-year chart layout separates YTD from the year-end projection", async () => {
  const { positionCurrentYear } = await loadAppLogic();
  const points = [
    { year: 2025, x: 100, y: 80, observed: 34, projected: null, projectedPoint: null },
    { year: 2026, x: 200, y: 50, observed: 53, projected: 82, projectedPoint: { x: 200, y: 20, value: 82 } },
  ];

  const positioned = positionCurrentYear(points, {
    currentYear: 2026,
    daysElapsed: 182,
    daysInYear: 364,
  });

  assert.equal(positioned[1].x, 150);
  assert.equal(positioned[1].projectedPoint.x, 200);
  assert.equal(points[1].x, 200, "input remains trustworthy and unmodified");

  const unchanged = positionCurrentYear(points, { currentYear: 2027, daysElapsed: 1, daysInYear: 365 });
  assert.deepEqual(JSON.parse(JSON.stringify(unchanged)), points);
});

test("projected endpoint labels use a separate gutter and marker labels stay anchored", async () => {
  const { getProjectionAnnotationLayout } = await loadAppLogic();
  const current = { x: 430, y: 180, projectedPoint: { x: 500, y: 72 } };
  const roomy = getProjectionAnnotationLayout(current, { left: 54, right: 82, top: 70 }, 582);

  assert.equal(roomy.endpoint.x, 512);
  assert.equal(roomy.endpoint.textAlign, "left");
  assert.equal(roomy.ytd.markerX, current.x);
  assert.equal(roomy.yearEnd.markerX, current.projectedPoint.x);
  assert.ok(roomy.ytd.textX < roomy.ytd.markerX);
  assert.ok(roomy.yearEnd.textX <= roomy.yearEnd.markerX);

  const cramped = getProjectionAnnotationLayout(current, { left: 54, right: 20, top: 70 }, 520);
  assert.equal(cramped.endpoint.x, 488);
  assert.equal(cramped.endpoint.textAlign, "right");
});

test("active filter count treats providers as one filter category", async () => {
  const { getActiveFilterCount } = await loadAppLogic();
  const defaults = { after: "2022-11-30", before: "2026-08-26", providerCount: 15 };

  assert.equal(getActiveFilterCount({
    group: "all", providers: Array(15).fill("provider"), minScore: 0, scoredOnly: false,
    after: defaults.after, before: defaults.before,
  }, defaults), 0);
  assert.equal(getActiveFilterCount({
    group: "custom", providers: ["OpenAI"], minScore: 50, scoredOnly: true,
    after: "2025-01-01", before: defaults.before,
  }, defaults), 4);
  assert.equal(getActiveFilterCount({
    group: "Frontier labs", providers: ["OpenAI", "Google"], minScore: 0, scoredOnly: false,
    after: defaults.after, before: defaults.before,
  }, defaults), 1);
});

test("chart hit testing chooses only a nearby visual point", async () => {
  const { findNearestChartTarget } = await loadAppLogic();
  const targets = [
    { x: 10, y: 10, label: "first" },
    { x: 50, y: 50, label: "second" },
  ];

  assert.equal(findNearestChartTarget(targets, 48, 51, 12).label, "second");
  assert.equal(findNearestChartTarget(targets, 30, 30, 12), null);
  assert.equal(findNearestChartTarget([], 0, 0, 12), null);
});

test("long table notes are shortened at a word boundary without changing the source", async () => {
  const { truncateText } = await loadAppLogic();

  assert.deepEqual(JSON.parse(JSON.stringify(truncateText("Short note", 20))), { text: "Short note", truncated: false });
  assert.deepEqual(JSON.parse(JSON.stringify(truncateText("A longer note with details", 14))), { text: "A longer note…", truncated: true });
  assert.deepEqual(JSON.parse(JSON.stringify(truncateText("Supercalifragilistic", 8))), { text: "Superca…", truncated: true });
});

test("chart exposes pointer and keyboard exploration with a localized tooltip", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /addEventListener\("pointermove"/);
  assert.match(app, /addEventListener\("keydown"/);
  assert.match(app, /className = "chart-tooltip"/);
  assert.match(app, /canvas\.setAttribute\("aria-label"/);
});

test("mobile filter disclosure defaults by viewport and keeps accessible state", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /matchMedia\("\(max-width: 620px\)"\)/);
  assert.match(app, /#filterToggle, \.filter-toggle/);
  assert.match(app, /#filterControls, \.filter-controls/);
  assert.match(app, /setAttribute\("aria-expanded", String\(expanded\)\)/);
  assert.match(app, /controls\.hidden = !expanded/);
  assert.match(app, /updateActiveFilterCount/);
});

test("dynamic HTML rendering escapes interpolated data", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /function escapeHtml/);
  assert.match(app, /escapeHtml\(item\.notes\)/);
  assert.match(app, /escapeHtml\(item\.sourceUrl\)/);
  assert.match(app, /escapeHtml\(provider\)/);
});

test("table sort state is exposed via aria-sort on the header cell", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /closest\("th"\)\.setAttribute\("aria-sort"/);
});

test("provider rows and table cells expose useful interactions and semantics", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(app, /class="provider-row" type="button"/);
  assert.match(app, /data-filter-provider/);
  assert.match(app, /class="note-toggle"/);
  assert.match(app, /<time datetime=/);
  assert.match(app, /colspan="7"/);
});

test("new semantic shell labels have complete English and Dutch translations", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  for (const key of [
    "skipToContent",
    "languageLabel",
    "filtersTitle",
    "providersTitle",
    "kpiSectionTitle",
    "minScoreHelp",
    "chartActualLabel",
    "chartAxisLabel",
    "providerReleasesLabel",
    "providerBestScoreLabel",
    "tableScrollHint",
    "dataFreshnessLabel",
    "dataUtcLabel",
    "notesSectionTitle",
  ]) {
    assert.equal((app.match(new RegExp(`\\b${key}:`, "g")) ?? []).length, 2, key);
  }
  assert.match(app, /querySelector\("#dataFreshness"\)/);
  assert.match(app, /date: formatDisplayDate\(TODAY\)/);
});

test("keyboard focus is visible on provider pills and controls", async () => {
  const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");

  assert.match(css, /\.check-pill input:focus-visible \+ span/);
});

test("language toggle exposes Dutch and English flag buttons", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(html, /data-language="en"[^>]*aria-label="English"/);
  assert.match(html, /data-language="nl"[^>]*aria-label="Nederlands"/);
  assert.match(html, /🇬🇧/);
  assert.match(html, /🇳🇱/);
  assert.match(app, /const translations = \{/);
  assert.match(app, /localStorage\.setItem\("dashboardLanguage", state\.language\)/);
});

test("Pages workflow includes project assets in the deployed site", async () => {
  const workflow = await readFile(new URL("../.github/workflows/pages.yml", import.meta.url), "utf8");

  assert.match(workflow, /cp -R assets site\/assets/);
});
