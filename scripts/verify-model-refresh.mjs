#!/usr/bin/env node
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { DATA_SOURCES, IMPORTANT_MISSING_LABS, RELEASES } from "../src/modelData.js";

const root = path.resolve(import.meta.dirname, "..");
const args = new Set(process.argv.slice(2));
const cutoffArgument = process.argv.find((argument) => argument.startsWith("--cutoff="));
const cutoff = cutoffArgument?.slice("--cutoff=".length) ?? new Date().toISOString().slice(0, 10);
const runHttp = args.has("--http");
const config = JSON.parse(await fs.readFile(path.join(root, "scripts/provider-release-sources.json"), "utf8"));
const errors = [];
const expect = (condition, message) => {
  if (!condition) errors.push(message);
};
const httpUrl = (value) => typeof value === "string" && /^https?:\/\/[^\s]+$/.test(value);
const validIsoDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
};

assert.equal(validIsoDate(cutoff), true, `invalid cutoff date: ${cutoff}`);
const models = RELEASES.map((release) => release.model);
expect(new Set(models).size === models.length, "model names are not unique");
for (const release of RELEASES) {
  expect(validIsoDate(release.releaseDate), `${release.model}: invalid date value`);
  expect(release.releaseDate <= cutoff, `${release.model}: release after cutoff`);
  expect(httpUrl(release.sourceUrl), `${release.model}: invalid sourceUrl`);
  expect(["base", "specialized-base"].includes(release.releaseCategory), `${release.model}: invalid category`);
  expect(Array.isArray(release.focus) && release.focus.length > 0, `${release.model}: missing focus`);
  expect(release.codingIndex === null || Number.isFinite(release.codingIndex), `${release.model}: invalid codingIndex`);
  if (release.codingIndex !== null) expect(httpUrl(release.scoreSourceUrl), `${release.model}: scored row lacks scoreSourceUrl`);
  expect(release.intelligenceIndex === null || Number.isFinite(release.intelligenceIndex), `${release.model}: invalid intelligenceIndex`);
  if (release.intelligenceIndex === null) {
    expect(release.intelligenceIndexConfiguration === null, `${release.model}: null intelligence score has configuration`);
    expect(release.intelligenceIndexSourceUrl === null, `${release.model}: null intelligence score has source`);
  } else {
    expect(typeof release.intelligenceIndexConfiguration === "string", `${release.model}: intelligence score lacks configuration`);
    expect(httpUrl(release.intelligenceIndexSourceUrl), `${release.model}: intelligence score lacks source`);
  }
}

const configuredNames = config.providers.map((entry) => entry.name);
const missingNames = (config.missingLabs ?? []).map((entry) => entry.name);
const releaseProviders = [...new Set(RELEASES.map((release) => release.provider))];
for (const provider of releaseProviders) expect(configuredNames.includes(provider), `release provider is not configured: ${provider}`);
expect(new Set([...configuredNames, ...missingNames]).size === configuredNames.length + missingNames.length, "provider names are duplicated");
expect(configuredNames.length === 34, `expected 34 configured providers, got ${configuredNames.length}`);
expect(missingNames.length === 2, `expected 2 missing labs, got ${missingNames.length}`);
expect(JSON.stringify(missingNames) === JSON.stringify(IMPORTANT_MISSING_LABS), "missing lab list differs from dataset");
for (const entry of [...config.providers, ...(config.missingLabs ?? [])]) {
  expect(entry.primarySources.length > 0, `${entry.name}: no primary sources`);
  expect(entry.searchQueries.length > 0 && entry.searchQueries.every((query) => query.includes("{since}")), `${entry.name}: invalid search queries`);
}
const checker = execFileSync(process.execPath, [path.join(root, "scripts/check-provider-releases.mjs"), "--markdown"], { encoding: "utf8" });
const headings = checker.match(/^## (?!Explicitly missing labs$).+/gm) ?? [];
expect(headings.length === configuredNames.length + missingNames.length, `checklist headings ${headings.length} != ${configuredNames.length + missingNames.length}`);
for (const name of [...configuredNames, ...missingNames]) expect(checker.includes(`## ${name}\n`), `checklist missing ${name}`);

const urls = new Set();
for (const release of RELEASES) {
  urls.add(release.sourceUrl);
  if (release.scoreSourceUrl) urls.add(release.scoreSourceUrl);
  if (release.intelligenceIndexSourceUrl) urls.add(release.intelligenceIndexSourceUrl);
}
for (const source of DATA_SOURCES) urls.add(source.url);
for (const entry of [...config.providers, ...(config.missingLabs ?? [])]) {
  for (const url of entry.primarySources) urls.add(url);
}
const requiredUrls = [
  "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/",
  "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
  "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
  "https://research.meta.ai/blog/muse-glimmer-1-5",
  "https://artificialanalysis.ai/models/gemini-helium",
  "https://artificialanalysis.ai/models/muse-glimmer-1-5",
  "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16",
  "https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/",
  "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B",
  "https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement",
  "https://ark.volcengine.com/region:cn-beijing/docs/model-list",
  "https://ark.volcengine.com/region:cn-beijing/docs/deep-thinking",
  "https://api-docs.deepseek.com/news/news261214/",
  "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214",
  "https://modelscope.cn/api/v1/models/deepseek-ai/DeepSeek-V4.1-Flash-1214",
  "https://artificialanalysis.ai/models/deepseek-v4-1-flash",
  "https://easy-benchmarks.com/models/deepseek-v4-1-flash",
  "https://www.anthropic.com/claude-fable-and-mythos-5-2",
  "https://artificialanalysis.ai/models/claude-opus-5-6",
  "https://artificialanalysis.ai/models/claude-sonnet-5-6",
  "https://research.meta.ai/blog/muse-ember",
  "https://research.meta.ai/blog/muse-ember-1-1",
  "https://artificialanalysis.ai/models/muse-ember-1-1",
  "https://www.agnes-ai.com/zh-Hans/docs/agnes-25-pro-theta",
  "https://www.agnes-ai.com/zh-Hans/docs/agnes-30-pro",
  "https://artificialanalysis.ai/models/jt-4-1-flash-236b-a21b",
  "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
  "https://artificialanalysis.ai/models/gemini-4-hydrogen-high",
  "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
  "https://artificialanalysis.ai/models/gemini-4-neon",
  "https://artificialanalysis.ai/models/claude-fable-5-2",
  "https://artificialanalysis.ai/models/gpt-6-2-astra",
  "https://artificialanalysis.ai/models/gpt-6-2-sol",
  "https://huggingface.co/tencent/Hy4-flash",
  "https://huggingface.co/thinkingmachines/TML-d24-varloop-research",
  "https://huggingface.co/inclusionAI/LingSante-3.1-flash",
  "https://huggingface.co/inclusionAI/Ling-3.2-air",
  "https://www.ant-ling.com/en/",
  "https://developer.ant-ling.com/en/docs/getting-started/changelog/",
  "https://developer.ant-ling.com/en/docs/models/ling/",
  "https://developer.ant-ling.com/en/docs/getting-started/quickstart/",
  "https://artificialanalysis.ai/models/lingsante-3-1-flash-1119",
  "https://artificialanalysis.ai/models/ling-3-2-air",
  "https://artificialanalysis.ai/models/ling-3-2-flash",
  "https://www.modelscope.cn/models/inclusionAI/Ling-3.2-air",
  "https://artificialanalysis.ai/models/muse-ember",
  "https://artificialanalysis.ai/models/agnes-2-5-pro-theta",
  "https://www.anthropic.com/claude-haiku-5-5",
  "https://artificialanalysis.ai/models/claude-haiku-5-5",
  "https://www.stepfun.com/step-5",
  "https://platform.stepfun.ai/docs/en/guides/models/step-5",
  "https://artificialanalysis.ai/models/step-5",
  "https://www.aboutamazon.com/amazon-ergo",
  "https://huggingface.co/Amazon-FMR/Ergo",
  "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html",
  "https://artificialanalysis.ai/models/amazon-ergo",
  "https://huggingface.co/Nanbeige/Nanbeige4.3-3B",
  "https://modelscope.cn/models/Nanbeige/Nanbeige4.3-3B",
  "https://artificialanalysis.ai/models/nanbeige4-3-3b",
  "https://easy-benchmarks.com/models/nanbeige4-3-3b",
  "https://ai.azure.com/catalog/models/mai-code-2-1",
  "https://artificialanalysis.ai/models/mai-code-2-1",
  "https://openai.com/index/introducing-gpt-6-3-astra/",
  "https://artificialanalysis.ai/models/gpt-6-3-astra",
  "https://easy-benchmarks.com/models/gpt-6-3-astra",
  "https://artificialanalysis.ai/models/kimi-k3-2-flash",
  "https://huggingface.co/tencent/Hy4.1-flash",
  "https://huggingface.co/inclusionAI/Agent-Venus-125BA6B",
  "https://huggingface.co/inclusionAI/Agent-Venus-35BA3B",
  "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16",
  "https://research.nvidia.com/labs/nemotron/dory2.0/",
  "https://inclusion-ai.org/Uni-merge/",
  "https://github.com/inclusionAI/Uni-merge",
  "https://huggingface.co/collections/inclusionAI/uni-merge",
  "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-General-10in1",
  "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-DomainMix-16in1",
  "https://huggingface.co/inclusionAI/Uni-Merge-Qwen4-35B-A3B-General-10in1",
  "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1",
  "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-4B-General-10in1",
  "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-2B-General-10in1",
  "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-0.8B-General-10in1",
  "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-4B-DomainMix-16in1",
  "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-2B-DomainMix-16in1",
  "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-0.8B-DomainMix-16in1",
  "https://huggingface.co/inclusionAI/Ling-3.3-flash",
  "https://modelscope.cn/models/inclusionAI/Ling-3.3-flash",
  "https://github.com/OpenBMB/MiniCPM-o",
  "https://huggingface.co/openbmb/MiniCPM-o-5_5",
  "https://www.modelscope.cn/models/OpenBMB/MiniCPM-o-5_5",
  "https://artificialanalysis.ai/models/ling-3-3-flash",
  "https://subquadratic.ai/subq-savant-1-5",
  "https://artificialanalysis.ai/models/subq-savant-1-5",
  "https://easy-benchmarks.com/models/subq-savant-1-5",
  "https://huggingface.co/XingChen-AGI/Xing4.1-Flash",
  "https://github.com/XingChen-AGI",
  "https://www.teleai.com.cn/",
  "https://artificialanalysis.ai/models/xing4-1-flash",
  "https://easy-benchmarks.com/models/xing4-1-flash",
  "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base",
  "https://huggingface.co/arcee-ai/Neo-Flash-Base",
  "https://huggingface.co/api/models/arcee-ai/Neo-Flash-Base",
  "https://artificialanalysis.ai/leaderboards/models",
];
const benchmarkAuditUrls = [
  "https://artificialanalysis.ai/models/agnes-3-0-pro",
  "https://easy-benchmarks.com/models/agnes-3-0-pro",
  "https://artificialanalysis.ai/models/tencent-hy4-1-flash",
  "https://easy-benchmarks.com/models/hy4-1-flash",
  "https://artificialanalysis.ai/models/agent-venus-125ba6b",
  "https://artificialanalysis.ai/models/agent-venus-35ba3b",
  "https://easy-benchmarks.com/models/agent-venus-125ba6b",
  "https://easy-benchmarks.com/models/agent-venus-35ba3b",
  "https://artificialanalysis.ai/models/dory-2-0-4b",
  "https://easy-benchmarks.com/models/dory-2-0-4b",
  "https://artificialanalysis.ai/models/uni-merge-qwen3-5-9b-general-10in1",
  "https://easy-benchmarks.com/models/uni-merge-qwen3-5-9b-general-10in1",
  "https://artificialanalysis.ai/models/uni-merge-qwen3-5-9b-domainmix-16in1",
  "https://easy-benchmarks.com/models/uni-merge-qwen3-5-9b-domainmix-16in1",
  "https://artificialanalysis.ai/models/uni-merge-qwen3-5-4b-domainmix-16in1",
  "https://artificialanalysis.ai/models/uni-merge-qwen3-5-2b-domainmix-16in1",
  "https://artificialanalysis.ai/models/uni-merge-qwen3-5-0-8b-domainmix-16in1",
  "https://easy-benchmarks.com/models/uni-merge-qwen3-5-4b-domainmix-16in1",
  "https://artificialanalysis.ai/models/uni-merge-qwen3-5-4b-general-10in1",
  "https://artificialanalysis.ai/models/uni-merge-qwen3-5-2b-general-10in1",
  "https://artificialanalysis.ai/models/uni-merge-qwen3-5-0-8b-general-10in1",
  "https://easy-benchmarks.com/models/uni-merge-qwen3-5-4b-general-10in1",
  "https://easy-benchmarks.com/models/uni-merge-qwen3-5-2b-general-10in1",
  "https://easy-benchmarks.com/models/uni-merge-qwen3-5-0-8b-general-10in1",
  "https://easy-benchmarks.com/models/uni-merge-qwen3-5-2b-domainmix-16in1",
  "https://easy-benchmarks.com/models/uni-merge-qwen3-5-0-8b-domainmix-16in1",
  "https://easy-benchmarks.com/models/ling-3-3-flash",
  "https://artificialanalysis.ai/models/subq-savant-1-5",
  "https://easy-benchmarks.com/models/subq-savant-1-5",
  "https://artificialanalysis.ai/models/minicpm-o-5-5",
  "https://easy-benchmarks.com/models/minicpm-o-5-5",
  "https://artificialanalysis.ai/models/uni-merge-qwen4-35b-a3b-general-10in1",
  "https://easy-benchmarks.com/models/uni-merge-qwen4-35b-a3b-general-10in1",
  "https://artificialanalysis.ai/models/uni-merge-qwen3-8-27b-general-10in1",
  "https://easy-benchmarks.com/models/uni-merge-qwen3-8-27b-general-10in1",
  "https://artificialanalysis.ai/models/xing4-1-flash",
  "https://easy-benchmarks.com/models/xing4-1-flash",
  "https://artificialanalysis.ai/models/arcee-neo-flash-base",
  "https://easy-benchmarks.com/models/arcee-neo-flash-base",
];
for (const required of requiredUrls) urls.add(required);
for (const url of benchmarkAuditUrls) urls.add(url);
const urlList = [...urls].filter(httpUrl).sort();
const MAX_URLS = 500;
expect(urlList.length <= MAX_URLS, `URL smoke budget exceeded: ${urlList.length} > ${MAX_URLS}`);

const smokeResults = [];
if (runHttp) {
  const smokeUrls = urlList.slice(0, MAX_URLS);
  let cursor = 0;
  async function worker() {
    while (true) {
      const index = cursor++;
      if (index >= smokeUrls.length) return;
      const url = smokeUrls[index];
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      try {
        const response = await fetch(url, {
          headers: { "user-agent": "agentic-model-release-tracker-refresh" },
          redirect: "follow",
          signal: controller.signal,
        });
        try { await response.body?.cancel(); } catch {}
        smokeResults.push({ url, status: response.status, finalUrl: response.url });
      } catch (error) {
        smokeResults.push({ url, status: null, error: error.name === "AbortError" ? "timeout" : error.message });
      } finally {
        clearTimeout(timer);
      }
    }
  }
  await Promise.all(Array.from({ length: 8 }, () => worker()));
  for (const required of requiredUrls) {
    const result = smokeResults.find((entry) => entry.url === required);
    if (!result) errors.push(`required URL was not checked: ${required}`);
    else if (result.status === null) errors.push(`required URL network failure: ${required} (${result.error})`);
    else expect(result.status >= 200 && result.status < 300, `required URL failed: ${required} (${result.status})`);
  }
}

const smokeOk = smokeResults.filter((result) => result.status >= 200 && result.status < 300);
const smokeNon2xx = smokeResults.filter((result) => !(result.status >= 200 && result.status < 300));
console.log(JSON.stringify({
  cutoff,
  rows: RELEASES.length,
  uniqueModels: new Set(models).size,
  newestReleaseDate: RELEASES.reduce((latest, release) => (release.releaseDate > latest ? release.releaseDate : latest), ""),
  configuredProviders: configuredNames.length,
  missingLabs: missingNames.length,
  checklistHeadings: headings.length,
  benchmarkAuditUrls: benchmarkAuditUrls.length,
  urlUnion: urlList.length,
  httpSmoke: runHttp ? { checked: smokeResults.length, ok: smokeOk.length, non2xx: smokeNon2xx.length, failures: smokeNon2xx } : null,
  invariantErrors: errors,
}, null, 2));
if (errors.length > 0) process.exit(1);
