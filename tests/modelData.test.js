import assert from "node:assert/strict";
import test from "node:test";

import { AA_INTELLIGENCE_SCORES, IMPORTANT_MISSING_LABS, RELEASES } from "../src/modelData.js";

test("release dataset starts in 2022 and spans every year through 2027", () => {
  const years = [...new Set(RELEASES.map((release) => release.releaseDate.slice(0, 4)))].sort();
  assert.deepEqual(years, ["2022", "2023", "2024", "2025", "2026", "2027"]);
});

test("every release stores a maker or benchmark source URL", () => {
  for (const release of RELEASES) {
    assert.ok(release.sourceUrl.startsWith("http://") || release.sourceUrl.startsWith("https://"), release.model);
  }
});

test("Intelligence Index data is metric-specific, sourced, and null for unmatched families", () => {
  assert.equal(RELEASES.filter((release) => release.intelligenceIndex !== null).length, 83);
  for (const release of RELEASES) {
    assert.ok(Object.hasOwn(release, "intelligenceIndex"), release.model);
    if (release.intelligenceIndex === null) {
      assert.equal(release.intelligenceIndexSourceUrl, null, release.model);
      assert.equal(release.intelligenceIndexConfiguration, null, release.model);
      continue;
    }
    assert.equal(Number.isFinite(release.intelligenceIndex), true, release.model);
    assert.ok(release.intelligenceIndexSourceUrl.startsWith("https://artificialanalysis.ai/models/"), release.model);
    assert.equal(typeof release.intelligenceIndexConfiguration, "string");
  }

  const expected = {
    "GPT-6 Sol": [48, "max"],
    "Kimi K3.1 Pro": [55, "max"],
    "Kimi K3.2 Flash": [43, "max"],
    "GPT-6 Luna": [37, "max"],
    "GPT-6 Astra": [53, "max"],
    "GPT-6.3 Astra": [64, "max"],
    "Claude Opus 5.5": [58, "max with fallback"],
    "Claude Opus 5.6": [65, "max with fallback"],
    "Claude Sonnet 5.6": [59, "max with fallback"],
    "Grok 4.7": [46, "xhigh"],
    "DeepSeek V4.1 Flash 1214": [41, "max"],
    "MiniCPM5-2B": [12, "default"],
    "Gemini 4 Argon": [53, "high"],
    "Gemini 4 Carbon": [59, "high"],
    "Gemini 4 Hydrogen": [51, "high"],
    "Gemini 4 Neon": [60, "high"],
    "Gemini Helium": [50, "high"],
    "Qwen4 Max": [43, "default"],
    "Ling 3.1 Flash": [41, "default"],
    "Ling 3.1 Flash 1019": [29, "default"],
    "Ling-3.2-air": [23, "default"],
    "Ling 3.2 Flash": [33, "default"],
    "Muse Wonder": [52, "max"],
    "Muse Wonder Full": [56, "max"],
    "Muse Spark Open": [39, "xhigh"],
    "Mistral Large 4": [26, "high"],
    "Nemotron 3.5 Super VL": [26, "default"],
    "Nemotron 3.5 Bolt 74B-A9B": [21, "default"],
    "Tencent Hy4": [35, "default"],
    "Agnes 2.5 Pro Theta": [24, "default"],
    "Claude Fable 5.2": [65, "max"],
    "Muse Ember": [36, "max"],
    "Muse Ember 1.1": [41, "max"],
    "Muse Glimmer 1.5": [31, "xhigh"],
    "Step 5": [40, "default"],
    "Amazon Ergo": [38, "default"],
    "Nanbeige4.3-3B": [15, "default"],
    "MiniMax M4": [47, "max"],
    "JT-4.1 Flash 236B A21B": [19, "default"],
    "Ling 3.3 Flash": [41, "default"],
    "Xing4.1 Flash": [33, "default"],
  };
  for (const [model, [score, configuration]] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);
    assert.equal(release?.intelligenceIndex, score, model);
    assert.equal(release?.intelligenceIndexConfiguration, configuration, model);
    assert.ok(release?.intelligenceIndexSourceUrl.startsWith("https://artificialanalysis.ai/models/"), model);
  }
  assert.equal(RELEASES.find((release) => release.model === "GPT-6 Sol")?.codingIndex, null);
  assert.equal(RELEASES.find((release) => release.model === "GPT-5.6 Sol")?.codingIndex, 77.4);
});

test("source URLs do not contain accidental whitespace", () => {
  for (const release of RELEASES) {
    assert.equal(decodeURIComponent(release.sourceUrl), decodeURIComponent(release.sourceUrl).trim(), release.model);
  }
});

test("every Intelligence Index mapping resolves to exactly one release row", () => {
  const mappedModels = Object.keys(AA_INTELLIGENCE_SCORES);
  const scoredModels = RELEASES.filter((release) => release.intelligenceIndex !== null).map((release) => release.model);

  assert.equal(new Set(mappedModels).size, mappedModels.length);
  assert.deepEqual([...mappedModels].sort(), [...scoredModels].sort());
  for (const model of mappedModels) {
    assert.equal(RELEASES.filter((release) => release.model === model).length, 1, model);
  }
});

test("release model names are unique", () => {
  const models = RELEASES.map((release) => release.model);

  assert.equal(new Set(models).size, models.length);
});

test("January 2 refresh preserves the December 2 baseline and adds the current model rows", () => {
  const newModels = new Set(["GLM-5.4", "MiniCPM5-15B-A2.5B", "MiniMax M4", "Muse Ember 1.1", "Nanbeige4.3-3B", "MAI Code 2.1", "GPT-6.3 Astra", "DeepSeek V4.1 Flash 1214", "Gemini Decision 2", "Nemotron 3.5 Decision 8B", "Seed 2.2 Turbo", "Coze 2.2 Turbo", "Gemini Titanium", "Gemini Helium", "Muse Glimmer 1.5", "Nemotron-Labs Cascade-3-30B-A3B", "Claude Opus 5.6", "Claude Sonnet 5.6", "GPT-6.2 Cyber", "Kimi K3.2 Flash", "Tencent Hy4.1 Flash", "Agent-Venus", "Dory 2.0 4B", "Uni-Merge Qwen3.5 General 10-in-1", "Uni-Merge Qwen3.5 Domain-Mix 16-in-1", "Ling 3.3 Flash", "Uni-Merge Qwen4 General 10-in-1", "MiniCPM-o 5.5", "Xing4.1 Flash", "Uni-Merge Qwen3.8 General 10-in-1", "Neo-Flash-Base"]);
  const correctionModels = new Set(["Ling 3.2 Flash", "Agnes 3.0 Pro", "SubQ Savant 1.5"]);
  const baseline = RELEASES.filter((release) => !newModels.has(release.model) && !correctionModels.has(release.model));

  assert.equal(baseline.length, 187, "December 2 baseline row count before the current refresh");
  assert.equal(new Set(baseline.map((release) => release.model)).size, 187);
  assert.equal(Math.max(...baseline.map((release) => Date.parse(release.releaseDate))), Date.parse("2026-12-01"));
  assert.equal(RELEASES.length, 221);
  assert.equal(new Set(RELEASES.map((release) => release.model)).size, 221);
  assert.equal(Math.max(...RELEASES.map((release) => Date.parse(release.releaseDate))), Date.parse("2027-01-01"));
  assert.ok(RELEASES.every((release) => release.releaseDate <= "2027-01-02"), "no row is later than the research cutoff");
});

test("December 28 correction adds Agnes 3.0 Pro with official provenance and exact metric unknowns", () => {
  const agnes = RELEASES.find((release) => release.model === "Agnes 3.0 Pro");

  assert.ok(agnes);
  assert.equal(agnes.provider, "Agnes AI");
  assert.equal(agnes.group, "Chinese+Other");
  assert.equal(agnes.releaseDate, "2026-12-03");
  assert.equal(agnes.releaseCategory, "base");
  assert.equal(agnes.sourceType, "official");
  assert.deepEqual(agnes.focus, ["agentic", "programming"]);
  assert.equal(agnes.sourceUrl, "https://www.agnes-ai.com/zh-Hans/docs/agnes-30-pro");
  assert.deepEqual(agnes.aliases, ["agnes-3.0-pro"]);
  assert.equal(agnes.codingIndex, null);
  assert.equal(agnes.scoreSourceUrl, undefined);
  assert.equal(agnes.intelligenceIndex, null);
  assert.equal(agnes.intelligenceIndexConfiguration, null);
  assert.equal(agnes.intelligenceIndexSourceUrl, null);
  assert.match(agnes.notes, /formally launched Pro model.*agent work.*scientific coding/i);
  assert.match(agnes.notes, /dateModified.*2026-12-03T12:39:36[.]011Z/i);
  assert.match(agnes.notes, /Artificial Analysis model URL.*returned 404/i);
  assert.match(agnes.notes, /Easy Benchmarks returned Model Not Found/i);
  assert.match(agnes.notes, /supersedes the prior no-add decision/i);
});

test("December 29 correction adds SubQ Savant 1.5 with official provenance and exact metric separation", () => {
  const savant = RELEASES.find((release) => release.model === "SubQ Savant 1.5");

  assert.ok(savant);
  assert.equal(savant.provider, "Subquadratic");
  assert.equal(savant.group, "Chinese+Other");
  assert.equal(savant.releaseDate, "2026-12-21");
  assert.equal(savant.releaseCategory, "base");
  assert.equal(savant.sourceType, "official");
  assert.deepEqual(savant.focus, ["agentic", "programming"]);
  assert.equal(savant.sourceUrl, "https://subquadratic.ai/subq-savant-1-5");
  assert.deepEqual(savant.aliases, ["subq-savant-1.5", "subq-savant-1-5"]);
  assert.equal(savant.codingIndex, null);
  assert.equal(savant.scoreSourceUrl, undefined);
  assert.equal(savant.intelligenceIndex, 38);
  assert.equal(savant.intelligenceIndexConfiguration, "high");
  assert.equal(savant.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/subq-savant-1-5");
  assert.match(savant.notes, /December 21, 2026.*stronger coding.*frontier-level tool calling.*long-horizon/i);
  assert.match(savant.notes, /maker comparison table.*December 20, 2026.*snapshot drift/i);
  assert.match(savant.notes, /rather than treated as a pure snapshot or serving alias/i);
  assert.match(savant.notes, /AA Coding Agent Index.*not.*exact Artificial Analysis Coding Index/i);
  assert.match(savant.notes, /Easy Benchmarks returned Model Not Found/i);
  assert.match(savant.notes, /predates the 2026-12-26 refresh boundary/i);
});

test("December 18 Nemotron Cascade 3 preserves specialized-base scope and exact Coding Index unknown", () => {
  const cascade = RELEASES.find((release) => release.model === "Nemotron-Labs Cascade-3-30B-A3B");

  assert.ok(cascade);
  assert.equal(cascade.provider, "NVIDIA");
  assert.equal(cascade.group, "Chinese+Other");
  assert.equal(cascade.releaseDate, "2026-12-18");
  assert.equal(cascade.releaseCategory, "specialized-base");
  assert.equal(cascade.sourceType, "official");
  assert.deepEqual(cascade.focus, ["agentic", "programming"]);
  assert.equal(cascade.sourceUrl, "https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/");
  assert.deepEqual(cascade.aliases, [
    "Nemotron-Labs-Cascade-3-30B-A3B",
    "nvidia/Nemotron-Labs-Cascade-3-30B-A3B",
    "nemotron-cascade-3",
  ]);
  assert.equal(cascade.codingIndex, null);
  assert.equal(cascade.scoreSourceUrl, undefined);
  assert.equal(cascade.intelligenceIndex, null);
  assert.equal(cascade.intelligenceIndexConfiguration, null);
  assert.equal(cascade.intelligenceIndexSourceUrl, null);
  assert.match(cascade.notes, /official Nemotron research page is published December 18, 2026/i);
  assert.match(cascade.notes, /open 30B MoE model with 3B activated parameters/i);
  assert.match(cascade.notes, /exact Artificial Analysis candidate URLs.*returned 404/i);
  assert.match(cascade.notes, /Easy Benchmarks' exact model page was reachable/i);
  assert.match(cascade.notes, /no exact Artificial Analysis Coding Index score/i);
});

test("December 10 MAI Code 2.1 preserves official registry provenance and exact metric separation", () => {
  const mai = RELEASES.find((release) => release.model === "MAI Code 2.1");

  assert.ok(mai);
  assert.equal(mai.provider, "Microsoft");
  assert.equal(mai.group, "Frontier labs");
  assert.equal(mai.releaseDate, "2026-12-10");
  assert.equal(mai.releaseCategory, "base");
  assert.equal(mai.sourceType, "official");
  assert.deepEqual(mai.focus, ["agentic", "programming"]);
  assert.equal(mai.sourceUrl, "https://ai.azure.com/catalog/models/mai-code-2-1");
  assert.deepEqual(mai.aliases, ["mai-code-2-1"]);
  assert.equal(mai.codingIndex, null);
  assert.equal(mai.scoreSourceUrl, undefined);
  assert.equal(mai.intelligenceIndex, null);
  assert.equal(mai.intelligenceIndexConfiguration, null);
  assert.equal(mai.intelligenceIndexSourceUrl, null);
  assert.match(mai.notes, /official model catalog.*exact `mai-code-2-1` model identity/i);
  assert.match(mai.notes, /proprietary Microsoft model released December 10, 2026/i);
  assert.match(mai.notes, /no separately dated Microsoft announcement.*version 2\.1/i);
  assert.match(mai.notes, /distinct named programming\/agentic model version/i);
  assert.match(mai.notes, /no dashboard Coding Index field/i);
  assert.equal(IMPORTANT_MISSING_LABS.includes("Microsoft"), false);
});

test("December 11 GPT-6.3 Astra preserves maker provenance, Intelligence Index provenance, and exact Coding Index unknown", () => {
  const astra = RELEASES.find((release) => release.model === "GPT-6.3 Astra");

  assert.ok(astra);
  assert.equal(astra.provider, "OpenAI");
  assert.equal(astra.group, "Frontier labs");
  assert.equal(astra.releaseDate, "2026-12-11");
  assert.equal(astra.releaseCategory, "base");
  assert.equal(astra.sourceType, "official");
  assert.deepEqual(astra.focus, ["agentic", "programming"]);
  assert.equal(astra.sourceUrl, "https://openai.com/index/introducing-gpt-6-3-astra/");
  assert.deepEqual(astra.aliases, ["gpt-6.3-astra"]);
  assert.equal(astra.codingIndex, null);
  assert.equal(astra.scoreSourceUrl, undefined);
  assert.equal(astra.intelligenceIndex, 64);
  assert.equal(astra.intelligenceIndexConfiguration, "max");
  assert.equal(astra.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/gpt-6-3-astra");
  assert.match(astra.notes, /official December 11, 2026 announcement.*GPT-6\.3 Astra/i);
  assert.match(astra.notes, /exact model ID `gpt-6\.3-astra`/i);
  assert.match(astra.notes, /no exact Artificial Analysis Coding Index field/i);
  assert.match(astra.notes, /Intelligence Index 64 at max/i);
  assert.match(astra.notes, /Easy Benchmarks model page returns Model Not Found/i);
  assert.match(astra.notes, /Terminal-Bench, FrontierCode, Vals.*not the requested Coding Index/i);
});

test("December 14 DeepSeek V4.1 Flash 1214 preserves substantive-update scope, registry provenance, and exact metric separation", () => {
  const deepseek = RELEASES.find((release) => release.model === "DeepSeek V4.1 Flash 1214");

  assert.ok(deepseek);
  assert.equal(deepseek.provider, "DeepSeek");
  assert.equal(deepseek.group, "Chinese+Other");
  assert.equal(deepseek.releaseDate, "2026-12-14");
  assert.equal(deepseek.releaseCategory, "base");
  assert.equal(deepseek.sourceType, "official");
  assert.deepEqual(deepseek.focus, ["agentic", "programming"]);
  assert.equal(deepseek.sourceUrl, "https://api-docs.deepseek.com/news/news261214/");
  assert.deepEqual(deepseek.aliases, ["DeepSeek-V4.1-Flash-1214", "deepseek-v4-1-flash-1214"]);
  assert.equal(deepseek.codingIndex, null);
  assert.equal(deepseek.scoreSourceUrl, undefined);
  assert.equal(deepseek.intelligenceIndex, 41);
  assert.equal(deepseek.intelligenceIndexConfiguration, "max");
  assert.equal(deepseek.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/deepseek-v4-1-flash");
  assert.match(deepseek.notes, /official `news261214` release notice.*parallel tool calls.*coding.*long-horizon/i);
  assert.match(deepseek.notes, /createdAt marker of 2026-12-12T15:40:56Z/i);
  assert.match(deepseek.notes, /substantive model update rather than a pure snapshot or API alias/i);
  assert.match(deepseek.notes, /Intelligence Index 41 at max/i);
  assert.match(deepseek.notes, /no dashboard Coding Index field/i);
  assert.match(deepseek.notes, /Easy Benchmarks returns Model Not Found/i);
});

test("December 15 and 16 specialized model rows preserve scope, maker provenance, and exact Coding Index unknowns", () => {
  const expected = {
    "Gemini Decision 2": {
      provider: "Google",
      releaseDate: "2026-12-15",
      releaseCategory: "specialized-base",
      focus: ["agentic"],
      sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/",
      aliases: ["gemini-decision-2"],
    },
    "Nemotron 3.5 Decision 8B": {
      provider: "NVIDIA",
      releaseDate: "2026-12-15",
      releaseCategory: "specialized-base",
      focus: ["agentic"],
      sourceUrl: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16",
      aliases: [
        "NVIDIA-Nemotron-3.5-Decision-8B-BF16",
        "nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16",
        "nvidia/nemotron-3.5-decision-8b",
      ],
    },
    "Seed 2.2 Turbo": {
      provider: "ByteDance Seed",
      releaseDate: "2026-12-15",
      releaseCategory: "base",
      focus: ["agentic"],
      sourceUrl: "https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement",
      aliases: ["doubao-seed-2-2-turbo-261215", "doubao-seed-2-2-turbo"],
    },
    "Coze 2.2 Turbo": {
      provider: "ByteDance Seed",
      releaseDate: "2026-12-15",
      releaseCategory: "specialized-base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement",
      aliases: ["coze-2-2-turbo-261215", "coze-2-2-turbo"],
    },
    "Gemini Titanium": {
      provider: "Google",
      releaseDate: "2026-12-16",
      releaseCategory: "specialized-base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
      aliases: ["gemini-titanium"],
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);
    assert.ok(release, model);
    assert.equal(release.sourceType, "official", model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    assert.equal(release.intelligenceIndex, null, model);
    assert.equal(release.intelligenceIndexConfiguration, null, model);
    assert.equal(release.intelligenceIndexSourceUrl, null, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
    assert.match(release.notes, /no exact (?:Artificial Analysis )?Coding Index/i, model);
  }
});

test("December 18 Gemini Helium and Muse Glimmer 1.5 preserve official scope and exact metric provenance", () => {
  const expected = {
    "Gemini Helium": {
      provider: "Google",
      releaseDate: "2026-12-18",
      releaseCategory: "base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
      aliases: ["gemini-helium"],
    },
    "Muse Glimmer 1.5": {
      provider: "Meta",
      releaseDate: "2026-12-18",
      releaseCategory: "base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://research.meta.ai/blog/muse-glimmer-1-5",
      aliases: ["Muse-Glimmer-1.5-30B", "muse-glimmer-1.5"],
    },
  };
  const expectedIntelligence = {
    "Gemini Helium": [50, "high", "https://artificialanalysis.ai/models/gemini-helium"],
    "Muse Glimmer 1.5": [31, "xhigh", "https://artificialanalysis.ai/models/muse-glimmer-1-5"],
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);
    assert.ok(release, model);
    assert.equal(release.sourceType, "official", model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    const [intelligenceIndex, intelligenceIndexConfiguration, intelligenceIndexSourceUrl] = expectedIntelligence[model];
    assert.equal(release.intelligenceIndex, intelligenceIndex);
    assert.equal(release.intelligenceIndexConfiguration, intelligenceIndexConfiguration);
    assert.equal(release.intelligenceIndexSourceUrl, intelligenceIndexSourceUrl);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
    assert.match(release.notes, /no exact dashboard Coding Index field/i, model);
    assert.match(release.notes, /Intelligence Index/i, model);
  }
});

test("December 21 and 22 rows preserve official scope and exact Coding Index unknowns", () => {
  const expected = {
    "Claude Opus 5.6": {
      provider: "Anthropic",
      group: "Frontier labs",
      releaseDate: "2026-12-21",
      releaseCategory: "base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
      aliases: ["claude-opus-5-6"],
    },
    "Claude Sonnet 5.6": {
      provider: "Anthropic",
      group: "Frontier labs",
      releaseDate: "2026-12-21",
      releaseCategory: "base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
      aliases: ["claude-sonnet-5-6"],
    },
    "GPT-6.2 Cyber": {
      provider: "OpenAI",
      group: "Frontier labs",
      releaseDate: "2026-12-21",
      releaseCategory: "specialized-base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://openai.com/index/introducing-gpt-6-2-cyber/",
      aliases: ["gpt-6.2-cyber"],
    },
    "Kimi K3.2 Flash": {
      provider: "Moonshot.ai",
      group: "Chinese+Other",
      releaseDate: "2026-12-22",
      releaseCategory: "base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://www.kimi.ai/blog/kimi-k3-2-flash",
      aliases: ["kimi-k3.2-flash", "kimi-k3-2-flash"],
    },
  };
  const expectedIntelligence = {
    "Claude Opus 5.6": [65, "max with fallback", "https://artificialanalysis.ai/models/claude-opus-5-6"],
    "Claude Sonnet 5.6": [59, "max with fallback", "https://artificialanalysis.ai/models/claude-sonnet-5-6"],
    "GPT-6.2 Cyber": [null, null, null],
    "Kimi K3.2 Flash": [43, "max", "https://artificialanalysis.ai/models/kimi-k3-2-flash"],
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);
    assert.ok(release, model);
    assert.equal(release.sourceType, "official", model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    const [intelligenceIndex, intelligenceIndexConfiguration, intelligenceIndexSourceUrl] = expectedIntelligence[model];
    assert.equal(release.intelligenceIndex, intelligenceIndex, model);
    assert.equal(release.intelligenceIndexConfiguration, intelligenceIndexConfiguration, model);
    assert.equal(release.intelligenceIndexSourceUrl, intelligenceIndexSourceUrl, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
    assert.match(release.notes, /no exact (?:dashboard|Artificial Analysis) Coding Index field/i, model);
    assert.match(release.notes, /not substitutes|not a substitute|not the dashboard's Coding Index/i, model);
  }

  assert.match(RELEASES.find((release) => release.model === "GPT-6.2 Cyber").notes, /select Daybreak Red customers/i);
  assert.match(RELEASES.find((release) => release.model === "Kimi K3.2 Flash").notes, /date.*December 22, 2026|December 22, 2026.*article/i);
});

test("December 8 Muse Ember 1.1 preserves official provenance and exact metric separation", () => {
  const ember = RELEASES.find((release) => release.model === "Muse Ember 1.1");

  assert.ok(ember);
  assert.equal(ember.provider, "Meta");
  assert.equal(ember.group, "Chinese+Other");
  assert.equal(ember.releaseDate, "2026-12-08");
  assert.equal(ember.releaseCategory, "base");
  assert.equal(ember.sourceType, "official");
  assert.deepEqual(ember.focus, ["agentic", "programming"]);
  assert.equal(ember.sourceUrl, "https://research.meta.ai/blog/muse-ember-1-1");
  assert.deepEqual(ember.aliases, ["muse-ember-1.1"]);
  assert.equal(ember.codingIndex, null);
  assert.equal(ember.scoreSourceUrl, undefined);
  assert.equal(ember.intelligenceIndex, 41);
  assert.equal(ember.intelligenceIndexConfiguration, "max");
  assert.equal(ember.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/muse-ember-1-1");
  assert.match(ember.notes, /substantive update.*high-volume agentic workflows.*coding subtasks/i);
  assert.match(ember.notes, /distinct Artificial Analysis family row/i);
  assert.match(ember.notes, /not a product feature.*preview-only.*mini\/nano\/lite/i);
  assert.match(ember.notes, /Intelligence Index 41.*max configuration/i);
  assert.match(ember.notes, /no exact Artificial Analysis Coding Index field/i);
  assert.match(ember.notes, /Coding Agent Index-AA.*not the dashboard's historical Coding Index/i);
});

test("December 7 Ling 3.2 Flash correction preserves official provenance and exact metric separation", () => {
  const ling = RELEASES.find((release) => release.model === "Ling 3.2 Flash");

  assert.ok(ling);
  assert.equal(ling.provider, "InclusionAI");
  assert.equal(ling.group, "Chinese+Other");
  assert.equal(ling.releaseDate, "2026-11-05");
  assert.equal(ling.releaseCategory, "base");
  assert.equal(ling.sourceType, "official");
  assert.deepEqual(ling.focus, ["agentic", "programming"]);
  assert.equal(ling.sourceUrl, "https://developer.ant-ling.com/en/docs/getting-started/changelog/");
  assert.deepEqual(ling.aliases, ["Ling-3.2-flash", "ling-3-2-flash"]);
  assert.equal(ling.codingIndex, null);
  assert.equal(ling.scoreSourceUrl, undefined);
  assert.equal(ling.intelligenceIndex, 33);
  assert.equal(ling.intelligenceIndexConfiguration, "default");
  assert.equal(ling.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/ling-3-2-flash");
  assert.match(ling.notes, /official developer changelog.*2026-11-05.*v2\.0\.6/i);
  assert.match(ling.notes, /560B total\/25B active.*1M context.*image\/text\/video/i);
  assert.match(ling.notes, /multimodal long-horizon agents.*3D interaction.*medical multimodal/i);
  assert.match(ling.notes, /catalog releaseDate is 2026-12-05.*discovery metadata/i);
  assert.match(ling.notes, /Intelligence Index 33.*default\/no-suffix/i);
  assert.match(ling.notes, /FrontierCode-AA result is not.*Coding Index/i);
  assert.match(ling.notes, /post-publication correction supersedes.*InclusionAI no-add decision/i);
});

test("December 5 rows preserve official provenance, scope, and exact Coding Index unknowns", () => {
  const expected = {
    "GLM-5.4": {
      provider: "Z.ai",
      releaseDate: "2026-12-02",
      releaseCategory: "base",
      sourceUrl: "https://docs.z.ai/guides/llm/glm-5.4",
      aliases: ["glm-5.4"],
    },
    "MiniCPM5-15B-A2.5B": {
      provider: "OpenBMB",
      releaseDate: "2026-12-03",
      releaseCategory: "base",
      sourceUrl: "https://github.com/OpenBMB/MiniCPM",
      aliases: ["MiniCPM5-15B-A2.5B", "openbmb/MiniCPM5-15B-A2.5B"],
      intelligenceIndex: null,
      intelligenceIndexConfiguration: null,
      intelligenceIndexSourceUrl: null,
    },
    "MiniMax M4": {
      provider: "MiniMax",
      releaseDate: "2026-12-04",
      releaseCategory: "base",
      sourceUrl: "https://www.minimax.io/blog/m4",
      aliases: ["MiniMax-M4", "minimax-m4"],
      intelligenceIndex: 47,
      intelligenceIndexConfiguration: "max",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/minimax-m4",
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.ok(release, model);
    assert.equal(release.group, "Chinese+Other", model);
    assert.equal(release.sourceType, "official", model);
    assert.deepEqual(release.focus, ["agentic", "programming"], model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    assert.equal(release.intelligenceIndex, fields.intelligenceIndex ?? null, model);
    assert.equal(release.intelligenceIndexConfiguration, fields.intelligenceIndexConfiguration ?? null, model);
    assert.equal(release.intelligenceIndexSourceUrl, fields.intelligenceIndexSourceUrl ?? null, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
  }

  const glm = RELEASES.find((release) => release.model === "GLM-5.4");
  const minicpm = RELEASES.find((release) => release.model === "MiniCPM5-15B-A2.5B");
  assert.match(glm.notes, /Loop Transformer.*Generalized Coding/i);
  assert.match(glm.notes, /2026-12-02T03:55:56\.552Z/);
  assert.match(glm.notes, /Artificial Analysis.*GLM-5\.4 \(Max\)/i);
  assert.match(glm.notes, /no exact Coding Index value/i);
  assert.match(minicpm.notes, /2026\.12\.03.*sparse-MoE.*on-device work agents/i);
  assert.match(minicpm.notes, /SFT, midtrain, base, quantized.*not separate rows/i);
  assert.match(minicpm.notes, /Artificial Analysis.*Intelligence Index 11/i);
  assert.match(minicpm.notes, /codingIndex remains null/i);
  const m4 = RELEASES.find((release) => release.model === "MiniMax M4");
  assert.match(m4.notes, /datePublished 2026-12-04T12:00:00\.000Z/i);
  assert.match(m4.notes, /Artificial Analysis.*Intelligence Index 47/i);
  assert.match(m4.notes, /no dashboard Coding Index field/i);
  assert.match(m4.notes, /Easy Benchmarks returns Model Not Found/i);
  assert.equal(RELEASES.some((release) => release.model === "Qwen4 35B A3B"), false, "Qwen size variant remains collapsed");
  assert.equal(RELEASES.some((release) => release.model === "MiniMax M4"), true, "MiniMax M4 is in-window at the current cutoff");
});

test("November 24 Ling-3.2-air preserves official provenance and exact metric separation", () => {
  const ling = RELEASES.find((release) => release.model === "Ling-3.2-air");

  assert.ok(ling);
  assert.equal(ling.provider, "InclusionAI");
  assert.equal(ling.group, "Chinese+Other");
  assert.equal(ling.releaseDate, "2026-11-23");
  assert.equal(ling.releaseCategory, "base");
  assert.equal(ling.sourceType, "official");
  assert.deepEqual(ling.focus, ["agentic", "programming"]);
  assert.equal(ling.sourceUrl, "https://huggingface.co/inclusionAI/Ling-3.2-air");
  assert.deepEqual(ling.aliases, ["Ling-3.2-air", "ling-3-2-air", "inclusionAI/Ling-3.2-air"]);
  assert.equal(ling.codingIndex, null);
  assert.equal(ling.scoreSourceUrl, undefined);
  assert.equal(ling.intelligenceIndex, 23);
  assert.equal(ling.intelligenceIndexConfiguration, "default");
  assert.equal(ling.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/ling-3-2-air");
  assert.match(ling.notes, /workflow automation.*professional-document reasoning.*tool-call parsers/i);
  assert.match(ling.notes, /createdAt marker is 2026-11-23T03:55:12Z/);
  assert.match(ling.notes, /distinct base model line.*not a lightweight air tier.*quantization/i);
  assert.match(ling.notes, /Intelligence Index 23.*default\/no-suffix/i);
  assert.match(ling.notes, /no exact Coding Index field/i);
  assert.match(ling.notes, /Easy Benchmarks returns Model Not Found/i);
});

test("November 23 rows preserve maker provenance and exact metric separation", () => {
  const expected = {
    "Gemini 4 Neon": {
      provider: "Google",
      group: "Frontier labs",
      sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
      aliases: ["gemini-4-neon"],
      intelligenceIndex: 60,
      intelligenceIndexConfiguration: "high",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/gemini-4-neon",
    },
    "GPT-6.2 Astra": {
      provider: "OpenAI",
      group: "Frontier labs",
      sourceUrl: "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
      aliases: ["gpt-6.2-astra"],
      intelligenceIndex: 62,
      intelligenceIndexConfiguration: "max",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/gpt-6-2-astra",
    },
    "GPT-6.2 Sol": {
      provider: "OpenAI",
      group: "Frontier labs",
      sourceUrl: "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
      aliases: ["gpt-6.2-sol"],
      intelligenceIndex: 57,
      intelligenceIndexConfiguration: "max",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/gpt-6-2-sol",
    },
    "Tencent Hy4 Flash": {
      provider: "Tencent",
      group: "Chinese+Other",
      sourceUrl: "https://huggingface.co/tencent/Hy4-flash",
      aliases: [
        "Hy4 flash",
        "hy4-flash",
        "tencent/Hy4-flash",
        "Tencent-Hunyuan/Hy4-flash",
        "Hy4 flash-FP8",
        "hy4-flash-FP8",
        "tencent/Hy4-flash-FP8",
        "Tencent-Hunyuan/Hy4-flash-FP8",
        "Hy4 flash-base",
        "hy4-flash-base",
        "tencent/Hy4-flash-base",
        "Tencent-Hunyuan/Hy4-flash-base",
      ],
      intelligenceIndex: null,
      intelligenceIndexConfiguration: null,
      intelligenceIndexSourceUrl: null,
    },
    "TML-d24-varloop-research": {
      provider: "Thinking Machines",
      group: "Chinese+Other",
      sourceUrl: "https://huggingface.co/thinkingmachines/TML-d24-varloop-research",
      aliases: ["thinkingmachines/TML-d24-varloop-research", "TML-d24-varloop-research"],
      intelligenceIndex: null,
      intelligenceIndexConfiguration: null,
      intelligenceIndexSourceUrl: null,
    },
    "LingSante-3.1-flash": {
      provider: "InclusionAI",
      group: "Chinese+Other",
      sourceUrl: "https://huggingface.co/inclusionAI/LingSante-3.1-flash",
      aliases: ["LingSante-3.1-flash", "inclusionAI/LingSante-3.1-flash", "lingsante-3-1-flash-1119"],
      intelligenceIndex: null,
      intelligenceIndexConfiguration: null,
      intelligenceIndexSourceUrl: null,
    },
  };

  const expectedDates = {
    "Gemini 4 Neon": "2026-11-18",
    "TML-d24-varloop-research": "2026-11-20",
    "LingSante-3.1-flash": "2026-11-22",
  };
  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.ok(release, model);
    assert.equal(release.releaseDate, expectedDates[model] ?? "2026-11-17", model);
    const expectedCategory = ["TML-d24-varloop-research", "LingSante-3.1-flash"].includes(model) ? "specialized-base" : "base";
    assert.equal(release.releaseCategory, expectedCategory, model);
    assert.equal(release.sourceType, "official", model);
    assert.deepEqual(release.focus, model === "LingSante-3.1-flash" ? ["agentic"] : ["agentic", "programming"], model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
  }

  const neon = RELEASES.find((release) => release.model === "Gemini 4 Neon");
  const tml = RELEASES.find((release) => release.model === "TML-d24-varloop-research");
  const lingSante = RELEASES.find((release) => release.model === "LingSante-3.1-flash");
  assert.match(RELEASES.find((release) => release.model === "GPT-6.2 Astra").notes, /distinct base line.*Astra for Law/i);
  assert.match(RELEASES.find((release) => release.model === "GPT-6.2 Sol").notes, /distinct base line.*Ultrafast/i);
  assert.match(RELEASES.find((release) => release.model === "Tencent Hy4 Flash").notes, /distinct hybrid-attention.*LatentMoE.*Engram/i);
  assert.match(RELEASES.find((release) => release.model === "Tencent Hy4 Flash").notes, /Easy Benchmarks returned Model Not Found/i);
  assert.match(neon.notes, /distinct Gemini 4 base line/i);
  assert.match(neon.notes, /Intelligence Index 61 at xhigh and 60 at high/i);
  assert.match(neon.notes, /Coding Agent Index 58\.6.*not the requested/i);
  assert.match(neon.notes, /Easy Benchmarks returned Model Not Found/i);
  assert.match(tml.notes, /distinct specialized-base line/i);
  assert.match(tml.notes, /variable-loop.*Inkling 2 Mini/i);
  assert.match(tml.notes, /agentic-coding, tool-use, and long-horizon evaluations/i);
  assert.match(tml.notes, /Artificial Analysis page https:\/\/artificialanalysis\.ai\/models\/tml-d24-varloop-research returned 404/i);
  assert.match(tml.notes, /Coding Index.*remains null/i);
  assert.match(lingSante.notes, /healthcare-specialized.*Ling-3\.1-flash/i);
  assert.match(lingSante.notes, /long-horizon medical workflows.*tool-using agents/i);
  assert.match(lingSante.notes, /2026\.11\.22/);
  assert.match(lingSante.notes, /Artificial Analysis.*lingsante-3-1-flash-1119.*November 22, 2026/i);
  assert.match(lingSante.notes, /Easy Benchmarks returned Model Not Found/i);
  assert.match(lingSante.notes, /codingIndex remains null/i);
});

test("November 17 historical NVIDIA correction preserves Sigma family scope and score unknowns", () => {
  const sigma = RELEASES.find((release) => release.model === "Nemotron-Labs Sigma");

  assert.ok(sigma);
  assert.equal(sigma.provider, "NVIDIA");
  assert.equal(sigma.group, "Chinese+Other");
  assert.equal(sigma.releaseDate, "2026-11-12");
  assert.equal(sigma.releaseCategory, "base");
  assert.equal(sigma.sourceType, "official");
  assert.deepEqual(sigma.focus, ["programming"]);
  assert.equal(sigma.sourceUrl, "https://huggingface.co/nvidia/Nemotron-Labs-Sigma-3B");
  assert.deepEqual(sigma.aliases, [
    "Nemotron-Labs-Sigma-3B",
    "Nemotron-Labs-Sigma-8B",
    "nvidia/Nemotron-Labs-Sigma-3B",
    "nvidia/Nemotron-Labs-Sigma-8B",
  ]);
  assert.equal(sigma.codingIndex, null);
  assert.equal(sigma.scoreSourceUrl, undefined);
  assert.equal(sigma.intelligenceIndex, null);
  assert.equal(sigma.intelligenceIndexConfiguration, null);
  assert.equal(sigma.intelligenceIndexSourceUrl, null);
  assert.match(sigma.notes, /2026-11-12/i);
  assert.match(sigma.notes, /pretrained continuous-diffusion language models.*code-generation evaluation/i);
  assert.match(sigma.notes, /3B and 8B.*collapsed into one family row/i);
  assert.match(sigma.notes, /instruct, distilled, and self-speculative variants/i);
  assert.match(sigma.notes, /exact Artificial Analysis model URLs returned 404/i);
  assert.match(sigma.notes, /Easy Benchmarks pages returned Model Not Found/i);
  assert.match(sigma.notes, /historical correction supersedes the prior no-add decision/i);
});

test("November 9 releases preserve maker provenance and separate Intelligence/Coding metrics", () => {
  const expected = {
    "Agnes 2.5 Pro Theta": {
      provider: "Agnes AI",
      releaseCategory: "base",
      sourceUrl: "https://www.agnes-ai.com/zh-Hans/docs/agnes-25-pro-theta",
      aliases: ["agnes-2.5-pro-theta"],
      intelligenceIndex: 24,
      intelligenceIndexConfiguration: "default",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/agnes-2-5-pro-theta",
    },
    "Claude Fable 5.2": {
      provider: "Anthropic",
      releaseCategory: "base",
      sourceUrl: "https://www.anthropic.com/claude-fable-and-mythos-5-2",
      aliases: ["claude-fable-5-2", "claude-mythos-5-2"],
      intelligenceIndex: 65,
      intelligenceIndexConfiguration: "max",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/claude-fable-5-2",
    },
    "Muse Ember": {
      provider: "Meta",
      releaseCategory: "base",
      sourceUrl: "https://research.meta.ai/blog/muse-ember",
      aliases: ["muse-ember-1.0"],
      intelligenceIndex: 36,
      intelligenceIndexConfiguration: "max",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/muse-ember",
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.ok(release, model);
    assert.equal(release.releaseDate, "2026-11-09", model);
    assert.equal(release.group, model === "Claude Fable 5.2" ? "Frontier labs" : "Chinese+Other", model);
    assert.equal(release.sourceType, "official", model);
    assert.deepEqual(release.focus, ["agentic", "programming"], model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    assert.match(release.notes, /no exact Coding Index field|no exact Coding Index/i, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
  }

  assert.match(RELEASES.find((release) => release.model === "Claude Fable 5.2").notes, /same underlying model.*rather than duplicated/i);
  assert.match(RELEASES.find((release) => release.model === "Agnes 2.5 Pro Theta").notes, /dateModified.*2026-11-09/i);
  assert.match(RELEASES.find((release) => release.model === "Muse Ember").notes, /Coding Agent Index-AA.*not the requested/i);
});

test("November 11 China Mobile release preserves registry provenance and mirror score limits", () => {
  const jt = RELEASES.find((release) => release.model === "JT-4.1 Flash 236B A21B");

  assert.ok(jt);
  assert.equal(jt.provider, "China Mobile");
  assert.equal(jt.group, "Chinese+Other");
  assert.equal(jt.releaseDate, "2026-11-11");
  assert.equal(jt.releaseCategory, "base");
  assert.equal(jt.sourceType, "official");
  assert.deepEqual(jt.focus, ["agentic", "programming"]);
  assert.equal(jt.sourceUrl, "https://www.modelscope.cn/models/ChinaMobile/JT-4.1-Flash-236B-A21B");
  assert.deepEqual(jt.aliases, ["JT-4.1-Flash-236B-A21B", "jt-4-1-flash-236b-a21b", "ChinaMobile/JT-4.1-Flash-236B-A21B"]);
  assert.equal(jt.codingIndex, null);
  assert.equal(jt.scoreSourceUrl, undefined);
  assert.equal(jt.intelligenceIndex, 19);
  assert.equal(jt.intelligenceIndexConfiguration, "default");
  assert.equal(jt.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/jt-4-1-flash-236b-a21b");
  assert.match(jt.notes, /ModelScope registry.*ChinaMobile/i);
  assert.match(jt.notes, /Artificial Analysis catalog release-date fallback/i);
  assert.match(jt.notes, /Easy Benchmarks.*Coding Index 52\.4.*Release Jul 9, 2026/i);
  assert.match(jt.notes, /older snapshot\/alias.*codingIndex remains null/i);
});

test("November 12 Gemini Hydrogen release preserves Google provenance and exact metric separation", () => {
  const hydrogen = RELEASES.find((release) => release.model === "Gemini 4 Hydrogen");

  assert.ok(hydrogen);
  assert.equal(hydrogen.provider, "Google");
  assert.equal(hydrogen.group, "Frontier labs");
  assert.equal(hydrogen.releaseDate, "2026-11-12");
  assert.equal(hydrogen.releaseCategory, "base");
  assert.equal(hydrogen.sourceType, "official");
  assert.deepEqual(hydrogen.focus, ["agentic", "programming"]);
  assert.equal(hydrogen.sourceUrl, "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/");
  assert.deepEqual(hydrogen.aliases, ["gemini-4-hydrogen"]);
  assert.equal(hydrogen.codingIndex, null);
  assert.equal(hydrogen.scoreSourceUrl, undefined);
  assert.equal(hydrogen.intelligenceIndex, 51);
  assert.equal(hydrogen.intelligenceIndexConfiguration, "high");
  assert.equal(hydrogen.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/gemini-4-hydrogen-high");
  assert.match(hydrogen.notes, /everyday coding.*agentic workflows/i);
  assert.match(hydrogen.notes, /high displays Intelligence Index 51.*xhigh displays 54/i);
  assert.match(hydrogen.notes, /no exact Coding Index field/i);
  assert.match(hydrogen.notes, /Easy Benchmarks returns Model Not Found/i);
});

test("November 16 Qwen4 Max release preserves maker provenance and exact metric separation", () => {
  const qwen = RELEASES.find((release) => release.model === "Qwen4 Max");

  assert.ok(qwen);
  assert.equal(qwen.provider, "Alibaba");
  assert.equal(qwen.group, "Chinese+Other");
  assert.equal(qwen.releaseDate, "2026-11-16");
  assert.equal(qwen.releaseCategory, "base");
  assert.equal(qwen.sourceType, "official");
  assert.deepEqual(qwen.focus, ["agentic", "programming"]);
  assert.equal(qwen.sourceUrl, "https://qwen.ai/blog?id=qwen4-max");
  assert.deepEqual(qwen.aliases, ["qwen4-max"]);
  assert.equal(qwen.aliases.includes("qwen4-max-preview"), false);
  assert.equal(qwen.codingIndex, null);
  assert.equal(qwen.scoreSourceUrl, undefined);
  assert.equal(qwen.intelligenceIndex, 43);
  assert.equal(qwen.intelligenceIndexConfiguration, "default");
  assert.equal(qwen.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/qwen4-max");
  assert.match(qwen.notes, /new Qwen4 base model.*coding.*agentic workflows/i);
  assert.match(qwen.notes, /qwen4-max-preview.*excluded preview-only candidate.*not a second dashboard row/i);
  assert.match(qwen.notes, /no exact Artificial Analysis Coding Index field/i);
  assert.match(qwen.notes, /Easy Benchmarks returns Model Not Found/i);
});

test("November 6 refresh adds Inkling 2 Small with maker provenance and metric-specific unknowns", () => {
  const inkling = RELEASES.find((release) => release.model === "Inkling 2 Small");

  assert.ok(inkling);
  assert.equal(inkling.provider, "Thinking Machines");
  assert.equal(inkling.group, "Chinese+Other");
  assert.equal(inkling.releaseDate, "2026-11-05");
  assert.equal(inkling.releaseCategory, "base");
  assert.equal(inkling.sourceType, "official");
  assert.deepEqual(inkling.focus, ["agentic", "programming"]);
  assert.equal(inkling.sourceUrl, "https://thinkingmachines.ai/news/inkling-2-small/");
  assert.deepEqual(inkling.aliases, ["inkling-2-small", "inkling-small-1102-rc17"]);
  assert.equal(inkling.codingIndex, null);
  assert.equal(inkling.scoreSourceUrl, undefined);
  assert.equal(inkling.intelligenceIndex, 31);
  assert.equal(inkling.intelligenceIndexConfiguration, "default");
  assert.equal(inkling.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/inkling-2-small");
  assert.match(inkling.notes, /second model generation.*594B-total\/17B-active.*agentic coding/i);
  assert.match(inkling.notes, /no exact Coding Index field/i);
  assert.match(inkling.notes, /Easy Benchmarks returned Model Not Found/i);
  assert.match(inkling.notes, /2026-11-06/);
});

test("November 5 rows preserve exact scope, maker provenance, and metric-specific unknowns", () => {
  const longcat = RELEASES.find((release) => release.model === "LongCat 2.5");
  assert.ok(longcat);
  assert.equal(longcat.provider, "LongCat");
  assert.equal(longcat.group, "Chinese+Other");
  assert.equal(longcat.releaseDate, "2026-11-01");
  assert.equal(longcat.releaseCategory, "base");
  assert.equal(longcat.sourceType, "official");
  assert.deepEqual(longcat.focus, ["agentic", "programming"]);
  assert.equal(longcat.sourceUrl, "https://longcat.ai/blog/longcat-2.5");
  assert.deepEqual(longcat.aliases, ["LongCat-2.5", "longcat-2.5"]);
  assert.equal(longcat.codingIndex, null);
  assert.equal(longcat.intelligenceIndex, null);
  assert.equal(longcat.scoreSourceUrl, undefined);
  assert.match(longcat.notes, /2026-11-01/);
  assert.match(longcat.notes, /full-project builds.*tool use/i);
  assert.match(longcat.notes, /returned 404/i);

  const hy4 = RELEASES.find((release) => release.model === "Tencent Hy4");
  assert.ok(hy4);
  assert.equal(hy4.provider, "Tencent");
  assert.equal(hy4.group, "Chinese+Other");
  assert.equal(hy4.releaseDate, "2026-11-03");
  assert.equal(hy4.releaseCategory, "base");
  assert.equal(hy4.sourceType, "official");
  assert.deepEqual(hy4.focus, ["agentic", "programming"]);
  assert.equal(hy4.sourceUrl, "https://cloud.tencent.com/document/product/1823/130051");
  assert.deepEqual(hy4.aliases, ["Hy4", "hy4", "Tencent Hy4"]);
  assert.equal(hy4.codingIndex, null);
  assert.equal(hy4.scoreSourceUrl, undefined);
  assert.equal(hy4.intelligenceIndex, 35);
  assert.equal(hy4.intelligenceIndexConfiguration, "default");
  assert.equal(hy4.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/tencent-hy4");
  assert.equal(RELEASES.some((release) => release.model === "Hy4 preview"), false);
  assert.equal(hy4.aliases.includes("hy4-preview"), false);
  assert.match(hy4.notes, /Hy4 preview.*2026-08-28/i);
  assert.match(hy4.notes, /no exact Coding Index field/i);
});

test("Ling 3.1 Flash is included as the September 30 InclusionAI agentic model release", () => {
  const ling = RELEASES.find((release) => release.model === "Ling 3.1 Flash");

  assert.ok(ling);
  assert.equal(ling.provider, "InclusionAI");
  assert.equal(ling.group, "Chinese+Other");
  assert.equal(ling.releaseDate, "2026-09-30");
  assert.equal(ling.releaseCategory, "base");
  assert.equal(ling.sourceType, "official");
  assert.deepEqual(ling.focus, ["agentic", "programming"]);
  assert.equal(ling.sourceUrl, "https://x.com/AntLingAGI/status/2105335205741596911");
  assert.deepEqual(ling.aliases, ["Ling-3.1-flash", "ling-3-1-flash", "inclusionai/ling-3.1-flash"]);
  assert.equal(ling.codingIndex, null);
  assert.equal(ling.scoreSourceUrl, undefined);
  assert.match(ling.notes, /2026-10-01/);
  assert.match(ling.notes, /no Coding Index field/i);
});

test("Claude Haiku 5.5 is included as the October 7 Anthropic agentic base release", () => {
  const haiku = RELEASES.find((release) => release.model === "Claude Haiku 5.5");

  assert.ok(haiku);
  assert.equal(haiku.provider, "Anthropic");
  assert.equal(haiku.group, "Frontier labs");
  assert.equal(haiku.releaseDate, "2026-10-07");
  assert.equal(haiku.releaseCategory, "base");
  assert.equal(haiku.sourceType, "official");
  assert.deepEqual(haiku.focus, ["agentic", "programming"]);
  assert.equal(haiku.sourceUrl, "https://www.anthropic.com/claude-haiku-5-5");
  assert.deepEqual(haiku.aliases, ["claude-haiku-5-5"]);
  assert.equal(haiku.codingIndex, null);
  assert.equal(haiku.scoreSourceUrl, undefined);
  assert.equal(haiku.intelligenceIndex, 43);
  assert.equal(haiku.intelligenceIndexConfiguration, "max");
  assert.equal(haiku.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/claude-haiku-5-5");
  assert.match(haiku.notes, /subagent on coding work/i);
  assert.match(haiku.notes, /no exact Coding Index field/i);
  assert.match(haiku.notes, /2026-10-08/);
});

test("Agnes 3.0 Qwen is included as the October 10 Agnes agentic specialized-base release", () => {
  const agnes = RELEASES.find((release) => release.model === "Agnes 3.0 Qwen");

  assert.ok(agnes);
  assert.equal(agnes.provider, "Agnes AI");
  assert.equal(agnes.group, "Chinese+Other");
  assert.equal(agnes.releaseDate, "2026-10-10");
  assert.equal(agnes.releaseCategory, "specialized-base");
  assert.equal(agnes.sourceType, "official");
  assert.deepEqual(agnes.focus, ["agentic", "programming"]);
  assert.equal(agnes.sourceUrl, "https://huggingface.co/Agnes-AI/Agnes-3.0-Qwen");
  assert.deepEqual(agnes.aliases, ["agnes-3.0-qwen"]);
  assert.equal(agnes.codingIndex, null);
  assert.equal(agnes.scoreSourceUrl, undefined);
  assert.equal(agnes.intelligenceIndex, null);
  assert.match(agnes.notes, /release date of October 2026/);
  assert.match(agnes.notes, /createdAt marker is 2026-10-10T14:27:15Z/);
  assert.match(agnes.notes, /Qwen3\.8-Flash-Next/);
  assert.match(agnes.notes, /no exact Coding Index row/i);
});

test("Meta Muse Wonder models are included as distinct October 12 agentic coding base lines", () => {
  const expected = {
    "Muse Wonder": {
      aliases: ["muse-wonder-1.0"],
      intelligenceIndex: 52,
      sourceUrl: "https://research.meta.ai/blog/muse-wonder",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/muse-wonder",
    },
    "Muse Wonder Full": {
      aliases: ["muse-wonder-full-1.0"],
      intelligenceIndex: 56,
      sourceUrl: "https://research.meta.ai/blog/muse-wonder",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/muse-wonder-full",
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.ok(release, model);
    assert.equal(release.provider, "Meta", model);
    assert.equal(release.group, "Chinese+Other", model);
    assert.equal(release.releaseDate, "2026-10-12", model);
    assert.equal(release.releaseCategory, "base", model);
    assert.equal(release.sourceType, "official", model);
    assert.deepEqual(release.focus, ["agentic", "programming"], model);
    assert.deepEqual(release.aliases, fields.aliases, model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    assert.equal(release.intelligenceIndex, fields.intelligenceIndex, model);
    assert.equal(release.intelligenceIndexConfiguration, "max", model);
    assert.equal(release.sourceUrl, fields.sourceUrl, model);
    assert.equal(release.intelligenceIndexSourceUrl, fields.intelligenceIndexSourceUrl, model);
    assert.match(release.notes, /Coding Index field/i, model);
    assert.match(release.notes, /named Muse Wonder series|distinct/i, model);
  }
});

test("October 16 refresh adds Muse Spark Open and NVIDIA Nemotron base lines with metric-specific provenance", () => {
  const expected = {
    "Muse Spark Open": {
      provider: "Meta",
      releaseCategory: "base",
      sourceUrl: "https://dev.meta.ai/models/muse-spark-open",
      aliases: ["muse-spark-open", "meta-models/Muse-Spark-Open-816B-A42B"],
      intelligenceIndex: 39,
      intelligenceIndexConfiguration: "xhigh",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/muse-spark-open",
    },
    "Nemotron 3.5 Super VL": {
      provider: "NVIDIA",
      releaseCategory: "base",
      sourceUrl: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16",
      aliases: ["nemotron-3.5-super-vl", "NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16"],
      intelligenceIndex: 26,
      intelligenceIndexConfiguration: "default",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/nemotron-3-5-super-vl",
    },
    "Nemotron 3.5 Bolt 74B-A9B": {
      provider: "NVIDIA",
      releaseCategory: "specialized-base",
      sourceUrl: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16",
      aliases: ["nemotron-3-5-bolt-74b-a9b", "NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16"],
      intelligenceIndex: 21,
      intelligenceIndexConfiguration: "default",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/nemotron-3-5-bolt-74b-a9b",
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.ok(release, model);
    assert.equal(release.group, "Chinese+Other", model);
    assert.equal(release.releaseDate, "2026-10-15", model);
    assert.equal(release.sourceType, "official", model);
    assert.deepEqual(release.focus, ["agentic", "programming"], model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    assert.match(release.notes, /no Coding Index field/i, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
  }

  const superModel = RELEASES.find((item) => item.model === "Nemotron 3.5 Super VL");
  const bolt = RELEASES.find((item) => item.model === "Nemotron 3.5 Bolt 74B-A9B");
  assert.match(superModel.notes, /NVFP4.*quantized deployment package/i);
  assert.match(bolt.notes, /24GB IQ2, GGUF, and LiLiCorr artifacts.*packaging/i);
});

test("October 18 refresh adds Tencent Hy-Memory and NVIDIA Dory with scope and score evidence limits", () => {
  const expected = {
    "Hy-Memory 30B-A3B": {
      provider: "Tencent",
      releaseDate: "2026-10-15",
      releaseCategory: "specialized-base",
      sourceUrl: "https://huggingface.co/tencent/Hy-Memory-30B-A3B",
      aliases: ["Hy-Memory-30B-A3B", "tencent/Hy-Memory-30B-A3B", "hy-memory"],
    },
    "Dory 1.0 4B": {
      provider: "NVIDIA",
      releaseDate: "2026-10-16",
      releaseCategory: "base",
      sourceUrl: "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16",
      aliases: ["Dory1.0-4B", "NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16", "nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16"],
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.ok(release, model);
    assert.equal(release.group, "Chinese+Other", model);
    assert.equal(release.sourceType, "official", model);
    assert.deepEqual(release.focus, ["agentic", "programming"], model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    assert.equal(release.intelligenceIndex, null, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
  }

  const memory = RELEASES.find((item) => item.model === "Hy-Memory 30B-A3B");
  const dory = RELEASES.find((item) => item.model === "Dory 1.0 4B");
  assert.match(memory.notes, /Chat, Working, and Coding scenarios/);
  assert.match(memory.notes, /createdAt marker is 2026-10-15T09:52:00Z/);
  assert.match(memory.notes, /no exact Hy-Memory row/);
  assert.match(dory.notes, /Coding & Agentic evaluations/);
  assert.match(dory.notes, /MXFP8, NVFP4, and Q5_K_M/);
  assert.match(dory.notes, /candidate URL returned 404/);
  assert.match(dory.notes, /internal AA v4\.3\.2 estimate/);
});

test("OpenAI GPT-6 Sol and Luna are included as September 22 coding-agent releases", () => {
  for (const model of ["GPT-6 Sol", "GPT-6 Luna"]) {
    const rows = RELEASES.filter((release) => release.model === model);
    assert.equal(rows.length, 1, model);
    assert.equal(rows[0].provider, "OpenAI");
    assert.equal(rows[0].releaseDate, "2026-09-22");
    assert.equal(rows[0].codingIndex, null);
    assert.equal(rows[0].sourceUrl, "https://openai.com/index/introducing-gpt-6-sol-and-luna/");
    assert.deepEqual(rows[0].focus, ["agentic", "programming"]);
  }
});

test("every scored release stores a valid score source URL", () => {
  for (const release of RELEASES) {
    if (release.codingIndex === null) continue;

    assert.equal(Number.isFinite(release.codingIndex), true, release.model);
    assert.match(release.scoreSourceUrl, /^https?:\/\//, release.model);
    if (release.scoreSourceType === "secondary-mirror") {
      assert.equal(release.scoreConfiguration, "no effort suffix", release.model);
      assert.match(release.scoreSourceUrl, /^https:\/\/easy-benchmarks\.com\/models\//, release.model);
      assert.match(release.scoreAuthorityUrl, /^https:\/\/artificialanalysis\.ai\/models\//, release.model);
    }
  }
});

test("every release is classified as a base model or distinct specialized base line", () => {
  for (const release of RELEASES) {
    assert.ok(["base", "specialized-base"].includes(release.releaseCategory), release.model);
  }
});

test("Qwen rows are family-level and do not include size or distilled variants", () => {
  const qwenRows = RELEASES.filter((release) => release.provider === "Alibaba");

  for (const release of qwenRows) {
    assert.doesNotMatch(release.model, /\b\d+(?:\.\d+)?B\b|A\d+B|Distill/i, release.model);
  }
});

test("Gemini tier models are tracked as separate model lines", () => {
  const geminiModels = new Set(RELEASES.filter((release) => release.provider === "Google").map((release) => release.model));

  assert.ok(geminiModels.has("Gemini 1.5 Pro"));
  assert.ok(geminiModels.has("Gemini 1.5 Flash"));
  assert.ok(geminiModels.has("Gemini 2.0 Flash"));
  assert.ok(geminiModels.has("Gemini 2.5 Pro"));
  assert.ok(geminiModels.has("Gemini 2.5 Flash"));
  assert.ok(geminiModels.has("Gemini 3 Pro"));
  assert.ok(geminiModels.has("Gemini 3 Flash"));
  assert.ok(geminiModels.has("Gemini 3.5 Flash"));
  assert.ok(!geminiModels.has("Gemini 3"));
  assert.ok(!geminiModels.has("Gemini 3.5"));
  assert.ok(!geminiModels.has("Gemini 3.5 Pro"));
});

test("xAI releases cover base Grok generations and distinct coding lines", () => {
  const grokModels = new Set(RELEASES.filter((release) => release.provider === "xAI").map((release) => release.model));

  assert.deepEqual([...grokModels].sort(), [
    "Grok 1",
    "Grok 1.5",
    "Grok 2",
    "Grok 3",
    "Grok 4",
    "Grok 4 Fast",
    "Grok 4.1",
    "Grok 4.1 Fast",
    "Grok 4.20",
    "Grok 4.3",
    "Grok 4.5",
    "Grok 4.6",
    "Grok 4.7",
    "Grok Build 0.1",
    "Grok Code Fast 1",
  ]);
  assert.equal(RELEASES.find((release) => release.model === "Grok 4")?.codingIndex, 40.5);
  assert.equal(RELEASES.find((release) => release.model === "Grok 4.20")?.codingIndex, 42.2);
});

test("dataset does not include preview, mini, nano, spark, air, plus, lite, or speciale config rows as standalone releases", () => {
  const canonicalNamesContainingTierWords = new Set(["Grok Code Fast 1", "Ling-3.2-air", "Muse Spark 1.3", "Muse Spark Open"]);

  for (const release of RELEASES) {
    if (canonicalNamesContainingTierWords.has(release.model)) continue;
    assert.doesNotMatch(release.model, /\b(Preview|mini|nano|Spark|Air|Plus|Lite|Speciale)\b/i, release.model);
  }
});

test("August 2026 preview, safety, and modality-only candidates remain excluded", () => {
  const models = new Set(RELEASES.map((release) => release.model));

  for (const excluded of [
    "HY4.0-Preview",
    "Hunyuan HY4.0 Preview",
    "DeepSeek V4 Flash Vision",
    "Qwen3.8-Flash-Next",
    "Shieldstral",
    "MiniMax Music 3.0",
    "Imagine Image 2.0",
  ]) {
    assert.equal(models.has(excluded), false, excluded);
  }
});

test("MiniMax M3 is tracked as the latest MiniMax base release", () => {
  const m3 = RELEASES.find((release) => release.model === "MiniMax M3");

  assert.equal(m3?.provider, "MiniMax");
  assert.equal(m3?.releaseDate, "2026-06-01");
  assert.equal(m3?.codingIndex, 58.6);
  assert.equal(m3?.scoreSourceUrl, "https://artificialanalysis.ai/models/minimax-m3");
  assert.match(m3?.sourceUrl, /minimax-m3/);
});

test("known February 5 2026 coding frontier releases are correct", () => {
  assert.equal(RELEASES.find((release) => release.model === "Claude Opus 4.6")?.releaseDate, "2026-02-05");
  assert.equal(RELEASES.find((release) => release.model === "GPT-5.3-Codex")?.releaseDate, "2026-02-05");
});

test("Claude Fable 5 carries the available Artificial Analysis coding score", () => {
  const fable = RELEASES.find((release) => release.model === "Claude Fable 5");

  assert.equal(fable?.codingIndex, 76.5);
  assert.match(fable?.scoreSourceUrl, /artificial_analysis_coding_index/);
});

test("July-August 2026 release refresh records verified scores and unknowns", () => {
  const expected = new Map([
    ["Leanstral 1.5", ["2026-07-02", null]],
    ["GPT-5.6 Sol", ["2026-07-09", 77.4]],
    ["GPT-5.6 Terra", ["2026-07-09", 76.7]],
    ["GPT-5.6 Luna", ["2026-07-09", 71.4]],
    ["Qwen3.7-Flash", ["2026-07-15", null]],
    ["Grok 4.5", ["2026-07-16", 72.4]],
    ["Gemini 3.6 Flash", ["2026-07-21", 69.2]],
    ["Gemini 3.5 Flash Cyber", ["2026-07-21", null]],
    ["Kimi K3", ["2026-07-22", 76.2]],
    ["Claude Opus 5", ["2026-07-24", 78.0]],
    ["DeepSeek V4 Flash", ["2026-07-31", 69.1]],
    ["Qwen3.8-Max", ["2026-08-02", 71.8]],
    ["Muse-Glimmer-30B", ["2026-08-09", 49.0]],
    ["Grok 4.6", ["2026-08-12", 76.8]],
    ["Gemini 3.7 Flash", ["2026-08-13", 76.1]],
    ["DeepSeek-V4-Pro-0813", ["2026-08-13", null]],
    ["NVIDIA-Nemotron-Labs-Teacher-Competition-Coding", ["2026-08-14", null]],
    ["UI-Mate", ["2026-08-16", null]],
    ["GLM-5.3", ["2026-08-18", 74.8]],
    ["GLM-5.3-Flash", ["2026-08-26", 71.5]],
    ["Qwen3.8-Flash", ["2026-08-26", 73.1]],
  ]);

  for (const [model, [releaseDate, codingIndex]] of expected) {
    const release = RELEASES.find((item) => item.model === model);

    assert.ok(release, model);
    assert.equal(release.releaseDate, releaseDate, model);
    assert.equal(release.codingIndex, codingIndex, model);
    assert.match(release.sourceUrl, /^https?:\/\//, model);
    if (codingIndex !== null) assert.match(release.scoreSourceUrl, /^https?:\/\//, model);
  }
});

test("new August 2026 rows preserve exact provider, category, and maker provenance", () => {
  const expected = {
    "Muse-Glimmer-30B": ["Meta", "base", "https://huggingface.co/meta-models/Muse-Glimmer-30B"],
    "Grok 4.6": ["xAI", "base", "https://x.ai/news/grok-4-6"],
    "Gemini 3.7 Flash": [
      "Google",
      "base",
      "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/",
    ],
    "DeepSeek-V4-Pro-0813": ["DeepSeek", "base", "https://api-docs.deepseek.com/news/news260813"],
    "NVIDIA-Nemotron-Labs-Teacher-Competition-Coding": [
      "NVIDIA",
      "specialized-base",
      "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Teacher-Competition-Coding",
    ],
    "UI-Mate": ["Tencent", "specialized-base", "https://ui-mate.github.io/"],
    "GLM-5.3": ["Z.ai", "base", "https://docs.z.ai/guides/llm/glm-5.3"],
    "GLM-5.3-Flash": ["Z.ai", "base", "https://docs.z.ai/guides/vlm/glm-5.3-flash"],
    "Qwen3.8-Flash": ["Alibaba", "base", "https://www.qwencloud.com/models/qwen3.8-flash"],
  };

  for (const [model, [provider, releaseCategory, sourceUrl]] of Object.entries(expected)) {
    const releases = RELEASES.filter((release) => release.model === model);

    assert.equal(releases.length, 1, model);
    assert.equal(releases[0].provider, provider, model);
    assert.equal(releases[0].releaseCategory, releaseCategory, model);
    assert.equal(releases[0].sourceUrl, sourceUrl, model);
    assert.equal(releases[0].sourceType, "official", model);
  }
});

test("included Meta and Tencent providers are no longer marked missing", () => {
  assert.equal(IMPORTANT_MISSING_LABS.includes("Meta"), false);
  assert.equal(IMPORTANT_MISSING_LABS.includes("Tencent"), false);
});

test("the explicitly missing lab list reflects StepFun promotion", () => {
  assert.deepEqual(IMPORTANT_MISSING_LABS, ["Cohere", "AI21 Labs"]);
});

test("December 1 promotes StepFun from missing lab to configured provider", () => {
  const step = RELEASES.find((release) => release.model === "Step 5");

  assert.ok(step);
  assert.equal(step.provider, "StepFun");
  assert.equal(IMPORTANT_MISSING_LABS.includes("StepFun"), false);
  assert.equal(step.releaseDate, "2026-11-30");
  assert.equal(step.releaseCategory, "base");
  assert.equal(step.sourceType, "official");
  assert.deepEqual(step.focus, ["agentic", "programming"]);
  assert.equal(step.sourceUrl, "https://www.stepfun.com/step-5");
  assert.deepEqual(step.aliases, ["step-5"]);
  assert.equal(step.codingIndex, null);
  assert.equal(step.scoreSourceUrl, undefined);
  assert.equal(step.intelligenceIndex, 40);
  assert.equal(step.intelligenceIndexConfiguration, "default");
  assert.equal(step.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/step-5");
  assert.match(step.notes, /upgraded flagship model for agentic work.*coding\/software engineering.*tool use/i);
  assert.match(step.notes, /release-date fallback/i);
  assert.match(step.notes, /no Coding Index field/i);
  assert.match(step.notes, /Step 5 Preview.*not a second dashboard row/i);
});

test("December 2 promotes Amazon from missing lab to a configured provider", () => {
  const ergo = RELEASES.find((release) => release.model === "Amazon Ergo");

  assert.ok(ergo);
  assert.equal(ergo.provider, "Amazon");
  assert.equal(ergo.group, "Chinese+Other");
  assert.equal(ergo.releaseDate, "2026-12-01");
  assert.equal(ergo.releaseCategory, "base");
  assert.equal(ergo.sourceType, "official");
  assert.deepEqual(ergo.focus, ["agentic", "programming"]);
  assert.equal(ergo.sourceUrl, "https://www.aboutamazon.com/amazon-ergo");
  assert.deepEqual(ergo.aliases, ["Amazon Ergo-1.0", "amazon.ergo-1.0", "Amazon-FMR/Ergo"]);
  assert.equal(ergo.codingIndex, null);
  assert.equal(ergo.scoreSourceUrl, undefined);
  assert.equal(ergo.intelligenceIndex, 38);
  assert.equal(ergo.intelligenceIndexConfiguration, "default");
  assert.equal(ergo.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/amazon-ergo");
  assert.match(ergo.notes, /frontier open-weights model.*software engineering and agentic workflows/i);
  assert.match(ergo.notes, /December 1 launch date/);
  assert.match(ergo.notes, /Ergo-bf16, Ergo-mxfp8, and Ergo-dspark.*not separate releases/i);
  assert.match(ergo.notes, /Intelligence Index 38.*default\/no-suffix/i);
  assert.match(ergo.notes, /no exact Artificial Analysis Coding Index field/i);
  assert.match(ergo.notes, /Easy Benchmarks returns Model Not Found/i);
  assert.equal(IMPORTANT_MISSING_LABS.includes("Amazon"), false);
});

test("IFM is tracked as a newly discovered provider rather than a missing lab", () => {
  assert.equal(IMPORTANT_MISSING_LABS.includes("IFM"), false);
  assert.equal(RELEASES.find((release) => release.provider === "IFM")?.model, "K2 Horizon 375B A23B");
});

test("September 3 refresh records the five verified release decisions", () => {
  const expected = {
    "Apodex 1.1": {
      provider: "Apodex",
      group: "Chinese+Other",
      releaseDate: "2026-08-24",
      codingIndex: 60.8,
      releaseCategory: "base",
      sourceUrl: "https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work",
      scoreSourceUrl: "https://artificialanalysis.ai/models/apodex-1-1",
    },
    ContextPilot: {
      provider: "Tencent",
      group: "Chinese+Other",
      releaseDate: "2026-08-30",
      codingIndex: null,
      releaseCategory: "specialized-base",
      sourceUrl: "https://github.com/Tencent/ContextPilot",
      scoreSourceUrl: undefined,
    },
    "Claude Fable 5.1": {
      provider: "Anthropic",
      group: "Frontier labs",
      releaseDate: "2026-09-01",
      codingIndex: 81.6,
      releaseCategory: "base",
      sourceUrl: "https://www.anthropic.com/claude-fable-and-mythos-5-1",
      scoreSourceUrl: "https://artificialanalysis.ai/models/claude-fable-5-1",
    },
    "Gemini 3.8 Flash": {
      provider: "Google",
      group: "Frontier labs",
      releaseDate: "2026-09-02",
      codingIndex: 76.3,
      releaseCategory: "base",
      sourceUrl: "https://ai.google.dev/gemini-api/docs/changelog",
      scoreSourceUrl: "https://artificialanalysis.ai/models/gemini-3-8-flash",
    },
    "Muse Spark 1.3": {
      provider: "Meta",
      group: "Chinese+Other",
      releaseDate: "2026-09-02",
      codingIndex: 76.5,
      releaseCategory: "base",
      sourceUrl: "https://research.meta.ai/blog/introducing-muse-spark-1-3",
      scoreSourceUrl: "https://artificialanalysis.ai/models/muse-spark-1-3-xhigh",
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const rows = RELEASES.filter((release) => release.model === model);

    assert.equal(rows.length, 1, model);
    assert.equal(rows[0].sourceType, "official", model);
    for (const [field, value] of Object.entries(fields)) assert.equal(rows[0][field], value, `${model}: ${field}`);
  }
});

test("late September 3 refresh records Astra, Cyber, and K2 Horizon decisions", () => {
  const expected = {
    "Gemini 3.8 Flash Cyber": {
      provider: "Google",
      group: "Frontier labs",
      releaseDate: "2026-09-02",
      codingIndex: null,
      releaseCategory: "specialized-base",
      sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/",
    },
    "GPT-6 Astra": {
      provider: "OpenAI",
      group: "Frontier labs",
      releaseDate: "2026-09-03",
      codingIndex: 76.9,
      releaseCategory: "base",
      sourceUrl: "https://openai.com/index/safety-overview-gpt-6-astra/",
      scoreSourceUrl: "https://artificialanalysis.ai/models/gpt-6-astra",
    },
    "K2 Horizon 375B A23B": {
      provider: "IFM",
      group: "Chinese+Other",
      releaseDate: "2026-09-03",
      codingIndex: 61.5,
      releaseCategory: "base",
      sourceUrl: "https://ifm.ai/k2/press-release/",
      scoreSourceUrl: "https://artificialanalysis.ai/models/k2-horizon-375b-a23b",
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const rows = RELEASES.filter((release) => release.model === model);

    assert.equal(rows.length, 1, model);
    assert.equal(rows[0].sourceType, "official", model);
    for (const [field, value] of Object.entries(fields)) assert.equal(rows[0][field], value, `${model}: ${field}`);
  }
});

test("late September 3 AA scores retain exact configurations and evidence limits", () => {
  const astra = RELEASES.find((item) => item.model === "GPT-6 Astra");
  const k2 = RELEASES.find((item) => item.model === "K2 Horizon 375B A23B");
  const cyber = RELEASES.find((item) => item.model === "Gemini 3.8 Flash Cyber");

  assert.match(astra?.notes, /GPT-6 Astra \(max\)/);
  assert.match(astra?.notes, /76\.9433173810514/);
  assert.match(astra?.notes, /other effort\/configuration rows are not separate releases/);
  assert.match(k2?.notes, /375B-A23B identity/);
  assert.match(k2?.notes, /61\.5203218199473/);
  assert.match(cyber?.notes, /no exact Coding Index row/i);
  assert.equal(cyber?.scoreSourceUrl, undefined);
});

test("September 3 AA scores retain exact configurations and retrieval provenance", () => {
  const expected = {
    "Apodex 1.1": [60.8, "Apodex 1.1 (no effort suffix)"],
    "Claude Fable 5.1": [81.6, "Claude Fable 5.1 (Adaptive Reasoning, Max Effort, Default Fallback)"],
    "Gemini 3.8 Flash": [76.3, "Gemini 3.8 Flash (high)"],
    "Muse Spark 1.3": [76.5, "Muse Spark 1.3 (xhigh)"],
  };

  for (const [model, [codingIndex, configuration]] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.equal(release?.codingIndex, codingIndex, model);
    assert.ok(release?.notes.includes(configuration), model);
    assert.ok(release?.notes.includes("2026-09-03"), model);
  }
});

test("September 3 family variants and excluded candidates are not duplicated", () => {
  const models = new Set(RELEASES.map((release) => release.model));
  const contextPilot = RELEASES.find((release) => release.model === "ContextPilot");

  assert.match(contextPilot?.notes, /8B, 14B, and E4B/);
  assert.match(contextPilot?.notes, /2026-09-03/);
  assert.match(contextPilot?.notes, /no exact AA Coding Index row/i);

  for (const excluded of [
    "Apodex 1.1 Mini",
    "ContextPilot-8B",
    "ContextPilot-14B",
    "ContextPilot-E4B",
    "Claude Mythos 5.1",
    "Gemini Omni Flash",
    "Gemini 3.5 Transcribe",
    "Gemini 3.5 Transcribe Live",
    "Muse Spark 1.3 (max)",
    "Qwen3.8-Max-0902",
  ]) {
    assert.equal(models.has(excluded), false, excluded);
  }
});

test("GPT-5.6 variant scores use exact Artificial Analysis max model rows", () => {
  const expected = {
    "GPT-5.6 Sol": [77.4, "https://artificialanalysis.ai/models/gpt-5-6-sol"],
    "GPT-5.6 Terra": [76.7, "https://artificialanalysis.ai/models/gpt-5-6-terra"],
    "GPT-5.6 Luna": [71.4, "https://artificialanalysis.ai/models/gpt-5-6-luna"],
  };

  for (const [model, [codingIndex, scoreSourceUrl]] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.equal(release?.codingIndex, codingIndex, model);
    assert.equal(release?.scoreSourceUrl, scoreSourceUrl, model);
    assert.match(release?.notes, /max configuration/, model);
    assert.match(release?.notes, /2026-08-30/, model);
  }
});

test("refreshed AA Coding Index rows use the direct leaderboard and name the exact configuration", () => {
  const expected = {
    "Kimi K2.5": [46.8, "Kimi K2.5 (Reasoning)", "kimi-k2-5"],
    "MiniMax M2.7": [52.6, "MiniMax-M2.7 reasoning", "minimax-m2-7"],
    "GPT-5.4": [71.1, "GPT-5.4 (xhigh)", "gpt-5-4"],
    "GLM-5.1": [55.8, "GLM-5.1 (Reasoning)", "glm-5-1"],
    "Kimi K2.6": [61.8, "Kimi K2.6 reasoning", "kimi-k2-6"],
    "MiMo-V2.5-Pro": [60.2, "MiMo-V2.5-Pro reasoning", "mimo-v2-5-pro"],
    "Qwen3.7-Max": [66.0, "Qwen3.7 Max reasoning", "qwen3-7-max"],
    "MiniMax M3": [58.6, "MiniMax-M3 reasoning", "minimax-m3"],
    "NVIDIA Nemotron 3 Ultra 550B-A55B": [49.3, "Nemotron 3 Ultra 550B A55B (Reasoning)", "nvidia-nemotron-3-ultra-550b-a55b"],
    DiffusionGemma: [19.7, "DiffusionGemma 26B A4B reasoning", "diffusiongemma-26b-a4b"],
    "Qwen3.8-Max": [71.8, "Qwen3.8 Max reasoning", "qwen3-8-max"],
    "Muse-Glimmer-30B": [49.0, "Muse Glimmer (high)", "muse-glimmer"],
    "Grok 4.6": [76.8, "Grok 4.6 (high)", "grok-4-6"],
    "Gemini 3.7 Flash": [76.1, "Gemini 3.7 Flash (high)", "gemini-3-7-flash"],
    "GLM-5.3": [74.8, "GLM-5.3 (max)", "glm-5-3"],
    "GLM-5.3-Flash": [71.5, "GLM-5.3-Flash reasoning", "glm-5-3-flash"],
    "Qwen3.8-Flash": [73.1, "Qwen3.8-Flash-Next reasoning", "qwen3-8-flash-next"],
  };

  for (const [model, [codingIndex, configuration, scoreSlug]] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.equal(release?.codingIndex, codingIndex, model);
    assert.equal(release?.scoreSourceUrl, `https://artificialanalysis.ai/models/${scoreSlug}`, model);
    assert.ok(release?.notes.includes(configuration), model);
    assert.ok(release?.notes.includes("2026-08-30"), model);
  }
});

test("Mistral Medium 3.5 carries the Artificial Analysis coding score", () => {
  const medium = RELEASES.find((release) => release.model === "Mistral Medium 3.5");

  assert.equal(medium?.provider, "Mistral");
  assert.equal(medium?.codingIndex, 46.9);
  assert.match(medium?.scoreSourceUrl, /artificial_analysis_coding_index/);
});

test("Cursor Composer model history is represented without AA scores", () => {
  const composerRows = RELEASES.filter((release) => release.provider === "Cursor");

  assert.deepEqual(
    composerRows.map((release) => [release.model, release.releaseDate, release.codingIndex]),
    [
      ["Composer 1", "2025-10-29", null],
      ["Composer 1.5", "2026-02-09", null],
      ["Composer 2", "2026-03-19", null],
      ["Composer 2.5", "2026-05-18", null],
    ],
  );
  assert.ok(composerRows.every((release) => release.releaseCategory === "specialized-base"));
});

test("frontier labs include pre-2025 releases for the requested chart range", () => {
  const frontierBefore2025 = RELEASES.filter(
    (release) => release.group === "Frontier labs" && release.releaseDate < "2025-01-01",
  );

  assert.ok(frontierBefore2025.length >= 10);
});

test("September 7 2026 OpenBMB release preserves scope, provenance, and exact AA evidence", () => {
  const release = RELEASES.find((item) => item.model === "MiniCPM5-2B");

  assert.ok(release);
  assert.equal(release.provider, "OpenBMB");
  assert.equal(release.group, "Chinese+Other");
  assert.equal(release.releaseDate, "2026-09-07");
  assert.equal(release.releaseCategory, "base");
  assert.equal(release.sourceType, "official");
  assert.equal(release.codingIndex, 14.5);
  assert.equal(release.sourceUrl, "https://github.com/OpenBMB/MiniCPM");
  assert.equal(release.scoreSourceUrl, "https://artificialanalysis.ai/leaderboards/models");
  assert.match(release.notes, /coding agents, tool-use workflows, and agentic tasks/);
  assert.match(release.notes, /reasoning, no effort suffix/);
  assert.match(release.notes, /14\.5005375225413/);
  assert.match(release.notes, /not an Intelligence Index substitution/);
});

test("OpenBMB is covered as a configured provider rather than an explicit missing lab", () => {
  assert.equal(IMPORTANT_MISSING_LABS.includes("OpenBMB"), false);
  assert.equal(RELEASES.filter((release) => release.provider === "OpenBMB").length, 3);
});

test("September 8 2026 Agnes AI release preserves scope, maker-date limitation, and unknown AA score", () => {
  const release = RELEASES.find((item) => item.model === "Agnes 3.0 Flash");

  assert.ok(release);
  assert.equal(release.provider, "Agnes AI");
  assert.equal(release.group, "Chinese+Other");
  assert.equal(release.releaseDate, "2026-09-08");
  assert.equal(release.releaseCategory, "base");
  assert.equal(release.sourceType, "official");
  assert.equal(release.codingIndex, null);
  assert.equal(release.sourceUrl, "https://www.agnes-ai.com/zh-Hans/docs/agnes-30-flash");
  assert.match(release.notes, /agent programming, tool-driven tasks/);
  assert.match(release.notes, /2026-09-08T07:30:32\.100Z/);
  assert.match(release.notes, /Agnes 3\.0 Flash \(reasoning, no effort suffix\)/);
  assert.match(release.notes, /score remains unknown/);
});

test("September 10 2026 DeepSeek release preserves official alias mapping and unknown AA score", () => {
  const release = RELEASES.find((item) => item.model === "DeepSeek V4.1 Flash");

  assert.ok(release);
  assert.equal(release.provider, "DeepSeek");
  assert.equal(release.group, "Chinese+Other");
  assert.equal(release.releaseDate, "2026-09-10");
  assert.equal(release.releaseCategory, "base");
  assert.equal(release.sourceType, "official");
  assert.equal(release.codingIndex, null);
  assert.equal(release.sourceUrl, "https://api-docs.deepseek.com/news/news260910");
  assert.match(release.notes, /deepseek-flash/);
  assert.match(release.notes, /Reasoning, Max Effort/);
  assert.match(release.notes, /maker Terminal-Bench\/other benchmark claims are not substitutes/);
  assert.match(release.notes, /score remains unknown/);
});

test("September 18 refresh preserves InclusionAI backfills, scope, and score evidence limits", () => {
  const expected = {
    "Ling-3.0-flash-Fin": {
      releaseDate: "2026-09-03",
      releaseCategory: "specialized-base",
      focus: ["agentic"],
      sourceUrl: "https://huggingface.co/inclusionAI/Ling-3.0-flash-Fin",
    },
    "LLaDA-UI": {
      releaseDate: "2026-09-09",
      releaseCategory: "specialized-base",
      focus: ["agentic"],
      sourceUrl: "https://www.inclusion-ai.org/LLaDA-UI/",
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.ok(release, model);
    assert.equal(release.provider, "InclusionAI", model);
    assert.equal(release.group, "Chinese+Other", model);
    assert.equal(release.sourceType, "official", model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
  }

  const finance = RELEASES.find((item) => item.model === "Ling-3.0-flash-Fin");
  const llada = RELEASES.find((item) => item.model === "LLaDA-UI");
  assert.match(finance.notes, /weights.*next week/i);
  assert.match(finance.notes, /createdAt marker is 2026-09-03T06:09:53Z/);
  assert.match(finance.notes, /no Coding Index field/i);
  assert.match(llada.notes, /2026-09-09T05:53:39Z/);
  assert.match(llada.notes, /direct candidate URL returned 404/);
  assert.match(llada.notes, /backfill one day before/);
});

test("September 4 2026 InclusionAI release preserves backfilled agentic scope and unknown AA score", () => {
  const release = RELEASES.find((item) => item.model === "Ling-3.0-flash-VL");

  assert.ok(release);
  assert.equal(release.provider, "InclusionAI");
  assert.equal(release.group, "Chinese+Other");
  assert.equal(release.releaseDate, "2026-09-04");
  assert.equal(release.releaseCategory, "specialized-base");
  assert.equal(release.sourceType, "official");
  assert.equal(release.codingIndex, null);
  assert.equal(release.sourceUrl, "https://x.com/AntLingAGI/status/2095935971556782372");
  assert.match(release.notes, /visual-agent capabilities/);
  assert.match(release.notes, /frontend coding/);
  assert.match(release.notes, /modality-only skip/);
  assert.match(release.notes, /no exact Coding Index field/);
});

test("Agnes AI is covered as a configured provider rather than an explicit missing lab", () => {
  assert.equal(IMPORTANT_MISSING_LABS.includes("Agnes AI"), false);
  assert.equal(RELEASES.filter((release) => release.provider === "Agnes AI").length, 4);
  assert.ok(RELEASES.some((release) => release.model === "Agnes 3.0 Qwen"));
});

test("September 21-22 refresh adds only verified base releases with unknown exact AA Coding scores", () => {
  const expected = {
    "Grok 4.7": {
      provider: "xAI",
      releaseDate: "2026-09-21",
      releaseCategory: "base",
      sourceUrl: "https://x.ai/news/grok-4-7",
      focus: ["agentic", "programming"],
    },
    "Claude Opus 5.5": {
      provider: "Anthropic",
      releaseDate: "2026-09-22",
      releaseCategory: "base",
      sourceUrl: "https://www.anthropic.com/claude-opus-5-5",
      focus: ["agentic", "programming"],
    },
    "MiMo-V2.6-Pro": {
      provider: "Xiaomi",
      releaseDate: "2026-09-22",
      releaseCategory: "base",
      sourceUrl: "https://mimo.xiaomi.com/mimo-v2-6",
      focus: ["agentic", "programming"],
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const rows = RELEASES.filter((release) => release.model === model);

    assert.equal(rows.length, 1, model);
    const release = rows[0];
    assert.equal(release.sourceType, "official", model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
    assert.match(release.notes, /no exact Coding Index field/);
    assert.match(release.notes, /Easy Benchmarks mirror snapshot retrieved 2026-09-23/);
    assert.match(release.notes, /score remains unknown/);
  }
});

test("September 21-22 scope decisions exclude Xiaomi serving and non-Pro variants", () => {
  const models = new Set(RELEASES.map((release) => release.model));

  for (const excluded of ["MiMo-V2.6-Flash", "MiMo-V2.6-Pro-UltraSpeed", "Grok 4.7 (high)", "Grok 4.7 (xhigh)"]) {
    assert.equal(models.has(excluded), false, excluded);
  }
});

test("continued September 29-October 1 refresh preserves new provider scope and score provenance", () => {
  const expected = {
    "Trinity-Large-Thinking": ["Arcee AI", "2026-04-01", "specialized-base", null],
    "LongCat 2.0": ["LongCat", "2026-06-29", "base", 45.3],
    Inkling: ["Thinking Machines", "2026-07-15", "base", null],
    "Granite 4.2 3B": ["IBM Granite", "2026-08-25", "base", 17.5],
    "Granite 4.2 8B": ["IBM Granite", "2026-08-25", "base", 22.4],
    "Granite 4.2 30B": ["IBM Granite", "2026-08-25", "base", 29.9],
    "Celeris-1 Magnus": ["Celeris", "2026-08-31", "specialized-base", null],
    "Mercury 2.5": ["Inception", "2026-09-08", "base", null],
    "Claude Sonnet 5.5": ["Anthropic", "2026-09-28", "base", null],
    "GPT-6.1 Sol": ["OpenAI", "2026-09-29", "base", null],
    "Gemini 4 Argon": ["Google", "2026-09-30", "base", null],
  };

  for (const [model, [provider, releaseDate, releaseCategory, codingIndex]] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.ok(release, model);
    assert.equal(release.provider, provider, model);
    assert.equal(release.releaseDate, releaseDate, model);
    assert.equal(release.releaseCategory, releaseCategory, model);
    assert.equal(release.sourceType, "official", model);
    assert.equal(release.codingIndex, codingIndex, model);
    assert.match(release.sourceUrl, /^https?:\/\//, model);
    if (codingIndex === null) {
      assert.equal(release.scoreSourceUrl, undefined, model);
      assert.match(release.notes, /score remains unknown|no exact Coding Index|codingIndex remains null/i, model);
    } else {
      assert.match(release.scoreSourceUrl, /^https:\/\/easy-benchmarks\.com\/models\//, model);
      assert.match(release.scoreAuthorityUrl, /^https:\/\/artificialanalysis\.ai\/models\//, model);
      assert.equal(release.scoreConfiguration, "no effort suffix", model);
      assert.equal(release.scoreSourceType, "secondary-mirror", model);
      assert.match(release.notes, /Easy Benchmarks.*secondary extraction evidence/i, model);
    }
  }

  const gpt = RELEASES.find((item) => item.model === "GPT-6.1 Sol");
  assert.equal(gpt?.intelligenceIndex, 52);
  assert.equal(gpt?.intelligenceIndexConfiguration, "max");
  assert.equal(gpt?.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/gpt-6-1-sol");
  assert.match(gpt?.notes, /2026-09-29/);
  assert.match(gpt?.notes, /effort configurations are not separate release rows/);

  const argon = RELEASES.find((item) => item.model === "Gemini 4 Argon");
  assert.equal(argon?.intelligenceIndex, 53);
  assert.equal(argon?.intelligenceIndexConfiguration, "high");
  assert.equal(argon?.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/gemini-4-argon");
  assert.equal(argon?.sourceUrl, "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/");
  assert.match(argon?.notes, /Fairwind Program/);
  assert.match(argon?.notes, /Coding n\/a/);
  assert.match(argon?.notes, /high effort configuration is not a separate release row/);
});

test("October 20 refresh adds the verified DeepSeek, MiniMax, and Inception model lines", () => {
  const expected = {
    "DeepSeek V4.1 Flash 1017": {
      provider: "DeepSeek",
      releaseDate: "2026-10-17",
      sourceUrl: "https://api-docs.deepseek.com/news/news261017",
      aliases: ["DeepSeek-V4.1-Flash-1017", "deepseek-v4.1-flash-1017"],
      intelligenceIndex: 45,
      intelligenceIndexConfiguration: "max",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/deepseek-v4-1-flash-1017",
    },
    "MiniMax M3.1 Flash": {
      provider: "MiniMax",
      releaseDate: "2026-10-19",
      sourceUrl: "https://www.minimax.io/blog/minimax-m31f",
      aliases: ["MiniMax-M3.1-Flash", "minimax-m3.1-flash"],
      intelligenceIndex: 43,
      intelligenceIndexConfiguration: "reasoning",
      intelligenceIndexSourceUrl: "https://artificialanalysis.ai/models/minimax-m3-1-flash",
    },
    "Mercury 3": {
      provider: "Inception",
      releaseDate: "2026-10-19",
      sourceUrl: "https://inceptionlabs.ai/blog/introducing-mercury-3",
      aliases: ["mercury-3"],
      intelligenceIndex: null,
      intelligenceIndexConfiguration: null,
      intelligenceIndexSourceUrl: null,
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);

    assert.ok(release, model);
    assert.equal(release.group, "Chinese+Other", model);
    assert.equal(release.releaseCategory, "base", model);
    assert.equal(release.sourceType, "official", model);
    assert.deepEqual(release.focus, ["agentic", "programming"], model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
  }

  assert.match(RELEASES.find((item) => item.model === "DeepSeek V4.1 Flash 1017").notes, /substantive minor model update.*pure snapshot/i);
  assert.match(RELEASES.find((item) => item.model === "MiniMax M3.1 Flash").notes, /distinct model line.*no exact Coding Index/i);
  assert.match(RELEASES.find((item) => item.model === "Mercury 3").notes, /live flagship.*no exact Artificial Analysis Mercury 3 model/i);
});

test("October 23 refresh adds Ling Sante as an official specialized agentic base line with unknown Coding Index", () => {
  const sante = RELEASES.find((release) => release.model === "Ling-3.0-flash-Sante");

  assert.ok(sante);
  assert.equal(sante.provider, "InclusionAI");
  assert.equal(sante.group, "Chinese+Other");
  assert.equal(sante.releaseDate, "2026-10-19");
  assert.equal(sante.releaseCategory, "specialized-base");
  assert.equal(sante.sourceType, "official");
  assert.deepEqual(sante.focus, ["agentic"]);
  assert.equal(sante.sourceUrl, "https://huggingface.co/inclusionAI/Ling-3.0-flash-Sante");
  assert.deepEqual(sante.aliases, ["Ling-3.0-flash-Sante", "ling-3-0-flash-sante", "inclusionAI/Ling-3.0-flash-Sante"]);
  assert.equal(sante.codingIndex, null);
  assert.equal(sante.scoreSourceUrl, undefined);
  assert.equal(sante.intelligenceIndex, null);
  assert.match(sante.notes, /healthcare-specialized model.*tool-assisted workflows.*multi-agent collaboration/i);
  assert.match(sante.notes, /createdAt marker is 2026-10-19T17:30:04Z/);
  assert.match(sante.notes, /candidate pages returned 404/i);
  assert.match(sante.notes, /codingIndex remains null/i);
});

test("October 24 correction adds Jais 3 after the prior IFM access-limited omission", () => {
  const jais = RELEASES.find((release) => release.model === "Jais 3");

  assert.ok(jais);
  assert.equal(jais.provider, "IFM");
  assert.equal(jais.group, "Chinese+Other");
  assert.equal(jais.releaseDate, "2026-10-15");
  assert.equal(jais.releaseCategory, "specialized-base");
  assert.equal(jais.sourceType, "official");
  assert.deepEqual(jais.focus, ["agentic", "programming"]);
  assert.equal(jais.sourceUrl, "https://ifm.ai/jais3/press-release/");
  assert.deepEqual(jais.aliases, ["Jais-3", "IFM/Jais-3-375B-A23B", "inception42/Jais-3-375B-A23B"]);
  assert.equal(jais.codingIndex, null);
  assert.equal(jais.scoreSourceUrl, undefined);
  assert.equal(jais.intelligenceIndex, null);
  assert.match(jais.notes, /2026-10-15 press release/);
  assert.match(jais.notes, /Arabic-specialized foundation-model family.*tool use.*agentic workflows.*coding/i);
  assert.match(jais.notes, /six size variants.*collapsed into one family row/i);
  assert.match(jais.notes, /candidate model URL returned 404/i);
  assert.match(jais.notes, /earlier no-add decision.*superseded/i);

  const models = new Set(RELEASES.map((release) => release.model));
  for (const excluded of [
    "Jais 3 0.9B",
    "Jais 3 3.7B",
    "Jais 3 7B",
    "Jais 3 32B",
    "Jais 3 36B-A4B",
    "Jais 3 375B-A23B",
    "Jais Speech",
    "Jais-ASR",
  ]) assert.equal(models.has(excluded), false, excluded);
});

test("October 25 refresh adds Kimi K3.1 Pro as the Moonshot agentic coding base release", () => {
  const kimi = RELEASES.find((release) => release.model === "Kimi K3.1 Pro");

  assert.ok(kimi);
  assert.equal(kimi.provider, "Moonshot.ai");
  assert.equal(kimi.group, "Chinese+Other");
  assert.equal(kimi.releaseDate, "2026-10-24");
  assert.equal(kimi.releaseCategory, "base");
  assert.equal(kimi.sourceType, "official");
  assert.deepEqual(kimi.focus, ["agentic", "programming"]);
  assert.equal(kimi.sourceUrl, "https://www.kimi.ai/blog/kimi-k3-1-pro");
  assert.deepEqual(kimi.aliases, ["kimi-k3.1-pro", "kimi-k3.1-pro-highspeed"]);
  assert.equal(kimi.codingIndex, null);
  assert.equal(kimi.scoreSourceUrl, undefined);
  assert.equal(kimi.intelligenceIndex, 55);
  assert.equal(kimi.intelligenceIndexConfiguration, "max");
  assert.equal(kimi.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/kimi-k3-1-pro");
  assert.match(kimi.notes, /first K3\.1 model.*coding and agentic-capability improvements/i);
  assert.match(kimi.notes, /Highspeed.*same model's speed variant.*rather than a separate release row/i);
  assert.match(kimi.notes, /no exact Coding Index field/i);
  assert.match(kimi.notes, /Easy Benchmarks.*Model Not Found/i);
});

test("October 27 refresh adds GPT-6.1 Terra with separate Intelligence Index provenance", () => {
  const terra = RELEASES.find((release) => release.model === "GPT-6.1 Terra");

  assert.ok(terra);
  assert.equal(terra.provider, "OpenAI");
  assert.equal(terra.group, "Frontier labs");
  assert.equal(terra.releaseDate, "2026-10-26");
  assert.equal(terra.releaseCategory, "base");
  assert.equal(terra.sourceType, "official");
  assert.deepEqual(terra.focus, ["agentic", "programming"]);
  assert.equal(terra.sourceUrl, "https://openai.com/index/introducing-gpt-6-1-terra/");
  assert.deepEqual(terra.aliases, ["gpt-6.1-terra"]);
  assert.equal(terra.codingIndex, null);
  assert.equal(terra.scoreSourceUrl, undefined);
  assert.equal(terra.intelligenceIndex, 48);
  assert.equal(terra.intelligenceIndexConfiguration, "max");
  assert.equal(terra.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/gpt-6-1-terra");
  assert.match(terra.notes, /2026-10-26 release/);
  assert.match(terra.notes, /no exact Coding Index field/i);
  assert.match(terra.notes, /Model Not Found/i);
});

test("October 27 refresh adds InclusionAI LBS-27B as an agentic specialized-base line with unknown Coding Index", () => {
  const lbs = RELEASES.find((release) => release.model === "LBS-27B");

  assert.ok(lbs);
  assert.equal(lbs.provider, "InclusionAI");
  assert.equal(lbs.group, "Chinese+Other");
  assert.equal(lbs.releaseDate, "2026-10-26");
  assert.equal(lbs.releaseCategory, "specialized-base");
  assert.equal(lbs.sourceType, "official");
  assert.deepEqual(lbs.focus, ["agentic"]);
  assert.equal(lbs.sourceUrl, "https://huggingface.co/inclusionAI/LBS-27B");
  assert.deepEqual(lbs.aliases, ["LBS-27B", "inclusionAI/LBS-27B"]);
  assert.equal(lbs.codingIndex, null);
  assert.equal(lbs.scoreSourceUrl, undefined);
  assert.equal(lbs.intelligenceIndex, null);
  assert.match(lbs.notes, /agentic vision-language model.*GUI grounding/i);
  assert.match(lbs.notes, /UI-Venus LBS project/);
  assert.match(lbs.notes, /training-recipe\/project commit dated 2026-10-20/);
  assert.match(lbs.notes, /createdAt marker is 2026-10-26T05:36:52Z/);
  assert.match(lbs.notes, /Artificial Analysis returned 404/i);
  assert.match(lbs.notes, /codingIndex remains null/i);
});

test("October 28 refresh adds Ling 3.1 Flash 1019 as a substantive InclusionAI agentic model update", () => {
  const ling = RELEASES.find((release) => release.model === "Ling 3.1 Flash 1019");

  assert.ok(ling);
  assert.equal(ling.provider, "InclusionAI");
  assert.equal(ling.group, "Chinese+Other");
  assert.equal(ling.releaseDate, "2026-10-27");
  assert.equal(ling.releaseCategory, "base");
  assert.equal(ling.sourceType, "official");
  assert.deepEqual(ling.focus, ["agentic", "programming"]);
  assert.equal(ling.sourceUrl, "https://x.com/AntLingAGI/status/2115062200687878157");
  assert.deepEqual(ling.aliases, ["Ling-3.1-flash-1019", "ling-3-1-flash-1019", "inclusionAI/Ling-3.1-flash-1019"]);
  assert.equal(ling.codingIndex, null);
  assert.equal(ling.scoreSourceUrl, undefined);
  assert.equal(ling.intelligenceIndex, 29);
  assert.equal(ling.intelligenceIndexConfiguration, "default");
  assert.equal(ling.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/ling-3-1-flash-1019");
  assert.match(ling.notes, /upgraded version.*post-training improvements.*agentic/i);
  assert.match(ling.notes, /not a pure snapshot/i);
  assert.match(ling.notes, /2026-10-22.*introduces/i);
  assert.match(ling.notes, /2026-10-27.*now open source/i);
  assert.match(ling.notes, /createdAt marker is 2026-10-27T05:46:51Z/);
  assert.match(ling.notes, /catalog releaseDate 2026-10-22/);
  assert.match(ling.notes, /no Coding Index field/i);
  assert.match(ling.notes, /Model Not Found/i);
});

test("October 28 correction adds Gemini 4 Carbon with separate Intelligence Index provenance", () => {
  const carbon = RELEASES.find((release) => release.model === "Gemini 4 Carbon");

  assert.ok(carbon);
  assert.equal(carbon.provider, "Google");
  assert.equal(carbon.group, "Frontier labs");
  assert.equal(carbon.releaseDate, "2026-10-28");
  assert.equal(carbon.releaseCategory, "base");
  assert.equal(carbon.sourceType, "official");
  assert.deepEqual(carbon.focus, ["agentic", "programming"]);
  assert.equal(carbon.sourceUrl, "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/");
  assert.deepEqual(carbon.aliases, ["gemini-4-carbon"]);
  assert.equal(carbon.codingIndex, null);
  assert.equal(carbon.scoreSourceUrl, undefined);
  assert.equal(carbon.intelligenceIndex, 59);
  assert.equal(carbon.intelligenceIndexConfiguration, "high");
  assert.equal(carbon.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/gemini-4-carbon");
  assert.match(carbon.notes, /2026-10-28 announcement.*coding.*long-horizon agentic/i);
  assert.match(carbon.notes, /Fairwind Program/);
  assert.match(carbon.notes, /no exact historical Coding Index field/i);
  assert.match(carbon.notes, /prior no-add decision.*superseded/i);
});

test("October 30 refresh adds Mistral Large 4 after the open-weight release", () => {
  const mistral = RELEASES.find((release) => release.model === "Mistral Large 4");

  assert.ok(mistral);
  assert.equal(mistral.provider, "Mistral");
  assert.equal(mistral.group, "Chinese+Other");
  assert.equal(mistral.releaseDate, "2026-10-29");
  assert.equal(mistral.releaseCategory, "base");
  assert.equal(mistral.sourceType, "official");
  assert.deepEqual(mistral.focus, ["agentic", "programming"]);
  assert.equal(mistral.sourceUrl, "https://mistral.ai/news/mistral-large-4-oss/");
  assert.deepEqual(mistral.aliases, ["mistral-large-4", "mistral-large-4-0", "mistralai/Mistral-Large-4-1T-A52B", "Le Chonk"]);
  assert.equal(mistral.codingIndex, null);
  assert.equal(mistral.scoreSourceUrl, undefined);
  assert.equal(mistral.intelligenceIndex, 26);
  assert.equal(mistral.intelligenceIndexConfiguration, "high");
  assert.equal(mistral.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/mistral-large-4");
  assert.match(mistral.notes, /2026-10-29 release.*open weights/i);
  assert.match(mistral.notes, /2026-10-06 public-preview/i);
  assert.match(mistral.notes, /substantive base-model release/i);
  assert.match(mistral.notes, /Intelligence Index 26.*stored separately/i);
  assert.match(mistral.notes, /Coding Agent Index.*not substituted/i);
  assert.match(mistral.notes, /no exact dashboard Coding Index field/i);
});

test("November 7 refresh adds GPT-6 Cyber as a specialized OpenAI line with an unknown exact Coding Index", () => {
  const cyber = RELEASES.find((release) => release.model === "GPT-6 Cyber");

  assert.ok(cyber);
  assert.equal(cyber.provider, "OpenAI");
  assert.equal(cyber.group, "Frontier labs");
  assert.equal(cyber.releaseDate, "2026-11-05");
  assert.equal(cyber.releaseCategory, "specialized-base");
  assert.equal(cyber.sourceType, "official");
  assert.deepEqual(cyber.focus, ["agentic", "programming"]);
  assert.equal(cyber.sourceUrl, "https://openai.com/index/introducing-gpt-6-cyber/");
  assert.deepEqual(cyber.aliases, ["gpt-6-cyber"]);
  assert.equal(cyber.codingIndex, null);
  assert.equal(cyber.scoreSourceUrl, undefined);
  assert.equal(cyber.intelligenceIndex, null);
  assert.equal(cyber.intelligenceIndexConfiguration, null);
  assert.equal(cyber.intelligenceIndexSourceUrl, null);
  assert.match(cyber.notes, /vulnerability discovery.*exploit validation.*code review.*patch development/i);
  assert.match(cyber.notes, /specialized agentic\/programming base line/i);
  assert.match(cyber.notes, /exact Artificial Analysis candidate page returned 404/i);
  assert.match(cyber.notes, /no GPT-6 Cyber row/i);
  assert.match(cyber.notes, /codingIndex remains null/i);
});

test("December 10 Nanbeige4.3-3B preserves official scope, registry-date fallback, and metric separation", () => {
  const nanbeige = RELEASES.find((release) => release.model === "Nanbeige4.3-3B");

  assert.ok(nanbeige);
  assert.equal(nanbeige.provider, "Nanbeige");
  assert.equal(nanbeige.group, "Chinese+Other");
  assert.equal(nanbeige.releaseDate, "2026-12-08");
  assert.equal(nanbeige.releaseCategory, "base");
  assert.equal(nanbeige.sourceType, "official");
  assert.deepEqual(nanbeige.focus, ["agentic", "programming"]);
  assert.equal(nanbeige.sourceUrl, "https://huggingface.co/Nanbeige/Nanbeige4.3-3B");
  assert.deepEqual(nanbeige.aliases, ["Nanbeige4.3-3B", "Nanbeige/Nanbeige4.3-3B"]);
  assert.equal(nanbeige.codingIndex, null);
  assert.equal(nanbeige.scoreSourceUrl, undefined);
  assert.equal(nanbeige.intelligenceIndex, 15);
  assert.equal(nanbeige.intelligenceIndexConfiguration, "default");
  assert.equal(nanbeige.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/nanbeige4-3-3b");
  assert.match(nanbeige.notes, /compact agentic model.*coding.*tool use.*deep research/i);
  assert.match(nanbeige.notes, /createdAt marker is 2026-12-08T01:40:01Z/);
  assert.match(nanbeige.notes, /ModelScope registry createdTime is 2026-12-08T13:08:11Z/);
  assert.match(nanbeige.notes, /public-availability fallback/i);
  assert.match(nanbeige.notes, /Intelligence Index 15.*default\/no-suffix/i);
  assert.match(nanbeige.notes, /catalog releaseDate 2026-12-10.*does not override/i);
  assert.match(nanbeige.notes, /no dashboard Coding Index field/i);
  assert.match(nanbeige.notes, /Easy Benchmarks returns Model Not Found/i);
  assert.match(nanbeige.notes, /FP8, INT8, INT4, GGUF, and DFlash2.*not separate rows/i);
});

test("December 24 rows preserve official scope, aliases, and exact Coding Index unknowns", () => {
  const expected = {
    "Tencent Hy4.1 Flash": {
      provider: "Tencent",
      releaseDate: "2026-12-22",
      releaseCategory: "base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://huggingface.co/tencent/Hy4.1-flash",
      aliases: ["Hy4.1 flash", "hy4.1-flash", "tencent/Hy4.1-flash", "Tencent-Hunyuan/Hy4.1-flash", "Hy4.1 flash-INT4"],
    },
    "Agent-Venus": {
      provider: "InclusionAI",
      releaseDate: "2026-12-22",
      releaseCategory: "specialized-base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://www.inclusion-ai.org/Agent-Venus/",
      aliases: ["Agent-Venus-125BA6B", "Agent-Venus-35BA3B", "inclusionAI/Agent-Venus-125BA6B", "inclusionAI/Agent-Venus-35BA3B"],
    },
    "Dory 2.0 4B": {
      provider: "NVIDIA",
      releaseDate: "2026-12-22",
      releaseCategory: "base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16",
      aliases: ["Dory2.0-4B", "NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16", "nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16", "NVIDIA-Nemotron-Labs-Dory2.0-4B-NVFP4", "NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF"],
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);
    assert.ok(release, model);
    assert.equal(release.sourceType, "official", model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    assert.equal(release.intelligenceIndex, null, model);
    assert.equal(release.intelligenceIndexConfiguration, null, model);
    assert.equal(release.intelligenceIndexSourceUrl, null, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
    assert.match(release.notes, /Coding Index/i, model);
    assert.match(release.notes, /returned 404/i, model);
    assert.match(release.notes, /Model Not Found/i, model);
  }

  assert.match(RELEASES.find((release) => release.model === "Tencent Hy4.1 Flash").notes, /created on 2026-12-22T12:27:47Z/i);
  assert.match(RELEASES.find((release) => release.model === "Agent-Venus").notes, /created on 2026-12-22T08:24:08Z and 2026-12-22T08:24:24Z/i);
  assert.match(RELEASES.find((release) => release.model === "Dory 2.0 4B").notes, /explicitly dates Dory2\.0 4B to December 22, 2026/i);
});

test("December 26 InclusionAI refresh preserves Uni-Merge family scope and Ling 3.3 metric separation", () => {
  const expected = {
    "Uni-Merge Qwen3.5 General 10-in-1": {
      releaseDate: "2026-12-22",
      releaseCategory: "specialized-base",
      aliases: [
        "Uni-Merge-Qwen3.5-9B-General-10in1",
        "Uni-Merge-Qwen3.5-4B-General-10in1",
        "Uni-Merge-Qwen3.5-2B-General-10in1",
        "Uni-Merge-Qwen3.5-0.8B-General-10in1",
        "inclusionAI/Uni-Merge-Qwen3.5-9B-General-10in1",
        "inclusionAI/Uni-Merge-Qwen3.5-4B-General-10in1",
        "inclusionAI/Uni-Merge-Qwen3.5-2B-General-10in1",
        "inclusionAI/Uni-Merge-Qwen3.5-0.8B-General-10in1",
      ],
      sourceUrl: "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-General-10in1",
    },
    "Uni-Merge Qwen3.5 Domain-Mix 16-in-1": {
      releaseDate: "2026-12-23",
      releaseCategory: "specialized-base",
      aliases: [
        "Uni-Merge-Qwen3.5-9B-DomainMix-16in1",
        "Uni-Merge-Qwen3.5-4B-DomainMix-16in1",
        "Uni-Merge-Qwen3.5-2B-DomainMix-16in1",
        "Uni-Merge-Qwen3.5-0.8B-DomainMix-16in1",
        "inclusionAI/Uni-Merge-Qwen3.5-9B-DomainMix-16in1",
        "inclusionAI/Uni-Merge-Qwen3.5-4B-DomainMix-16in1",
        "inclusionAI/Uni-Merge-Qwen3.5-2B-DomainMix-16in1",
        "inclusionAI/Uni-Merge-Qwen3.5-0.8B-DomainMix-16in1",
      ],
      sourceUrl: "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-DomainMix-16in1",
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);
    assert.ok(release, model);
    assert.equal(release.provider, "InclusionAI", model);
    assert.equal(release.group, "Chinese+Other", model);
    assert.equal(release.sourceType, "official", model);
    assert.deepEqual(release.focus, ["agentic", "programming"], model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    assert.equal(release.intelligenceIndex, null, model);
    assert.equal(release.intelligenceIndexConfiguration, null, model);
    assert.equal(release.intelligenceIndexSourceUrl, null, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
    assert.match(release.notes, /distinct downloadable BF16 merged model weights/i, model);
    assert.match(release.notes, /code\/SWE|LiveCodeBench/i, model);
    assert.match(release.notes, /returned 404/i, model);
    assert.match(release.notes, /Model Not Found/i, model);
  }

  const ling = RELEASES.find((release) => release.model === "Ling 3.3 Flash");
  assert.ok(ling);
  assert.equal(ling.provider, "InclusionAI");
  assert.equal(ling.releaseDate, "2026-12-26");
  assert.equal(ling.releaseCategory, "base");
  assert.equal(ling.sourceType, "official");
  assert.deepEqual(ling.focus, ["agentic", "programming"]);
  assert.deepEqual(ling.aliases, ["Ling-3.3-flash", "ling-3-3-flash", "inclusionAI/Ling-3.3-flash"]);
  assert.equal(ling.codingIndex, null);
  assert.equal(ling.scoreSourceUrl, undefined);
  assert.equal(ling.intelligenceIndex, 41);
  assert.equal(ling.intelligenceIndexConfiguration, "default");
  assert.equal(ling.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/ling-3-3-flash");
  assert.equal(ling.sourceUrl, "https://developer.ant-ling.com/en/blogs/ling-3.3-flash");
  assert.equal(ling.group, "Chinese+Other");
  assert.match(ling.notes, /creation marker 2026-12-24T06:30:25Z/i);
  assert.match(ling.notes, /official developer blog.*December 26, 2026/i);
  assert.match(ling.notes, /supersedes the earlier registry-date decision/i);
  assert.match(ling.notes, /Intelligence Index 41.*default\/no-suffix/i);
  assert.match(ling.notes, /no exact dashboard Coding Index field/i);
  assert.match(ling.notes, /Easy Benchmarks returned Model Not Found/i);
});

test("December 30 refresh adds MiniCPM-o 5.5 and Uni-Merge Qwen4 with official scope and unknown Coding Index", () => {
  const expected = {
    "Uni-Merge Qwen4 General 10-in-1": {
      provider: "InclusionAI",
      releaseDate: "2026-12-27",
      releaseCategory: "specialized-base",
      focus: ["agentic", "programming"],
      sourceUrl: "https://huggingface.co/inclusionAI/Uni-Merge-Qwen4-35B-A3B-General-10in1",
      aliases: [
        "Uni-Merge-Qwen4-35B-A3B-General-10in1",
        "inclusionAI/Uni-Merge-Qwen4-35B-A3B-General-10in1",
        "UniMerge Qwen4-35B-A3B",
        "Qwen4-35B-A3B-General-10in1",
      ],
    },
    "MiniCPM-o 5.5": {
      provider: "OpenBMB",
      releaseDate: "2026-12-29",
      releaseCategory: "specialized-base",
      focus: ["agentic"],
      sourceUrl: "https://github.com/OpenBMB/MiniCPM-o",
      aliases: ["MiniCPM-o 5.5", "MiniCPM-o-5_5", "openbmb/MiniCPM-o-5_5"],
    },
  };

  for (const [model, fields] of Object.entries(expected)) {
    const release = RELEASES.find((item) => item.model === model);
    assert.ok(release, model);
    assert.equal(release.group, "Chinese+Other", model);
    assert.equal(release.sourceType, "official", model);
    assert.equal(release.codingIndex, null, model);
    assert.equal(release.scoreSourceUrl, undefined, model);
    assert.equal(release.intelligenceIndex, null, model);
    assert.equal(release.intelligenceIndexConfiguration, null, model);
    assert.equal(release.intelligenceIndexSourceUrl, null, model);
    for (const [field, value] of Object.entries(fields)) assert.deepEqual(release[field], value, `${model}: ${field}`);
    assert.match(release.notes, /no exact Artificial Analysis model row|no exact Artificial Analysis.*Coding Index|Coding Index row was verifiable/i, model);
    assert.match(release.notes, /Model Not Found/i, model);
  }

  const qwen4 = RELEASES.find((release) => release.model === "Uni-Merge Qwen4 General 10-in-1");
  const minicpm = RELEASES.find((release) => release.model === "MiniCPM-o 5.5");
  assert.match(qwen4.notes, /three full and seven LoRA\/surgical specialists/i);
  assert.match(qwen4.notes, /code\/SWE.*GUI\/computer use.*Agent-Venus/i);
  assert.match(qwen4.notes, /createdAt marker is 2026-12-27T01:32:28Z/i);
  assert.match(qwen4.notes, /base Qwen4 35B A3B row.*not copied/i);
  assert.match(minicpm.notes, /open-source model\/weights release on 2026-12-29/i);
  assert.match(minicpm.notes, /native full-duplex omni-modal agent model.*autonomous tool calling/i);
  assert.match(minicpm.notes, /rather than a modality-only model/i);
  assert.match(minicpm.notes, /direct candidate page returned 404/i);
  assert.equal(RELEASES.some((release) => release.model === "LLaDA3.0-Live"), false, "speech-only LLaDA release remains excluded");
  assert.equal(RELEASES.some((release) => release.model === "MiniCPM-o 5.5 DSpark"), false, "DSpark draft remains excluded");
});

test("December 31 Xing4.1 Flash adds China Telecom AI with official scope and exact metric separation", () => {
  const xing = RELEASES.find((release) => release.model === "Xing4.1 Flash");

  assert.ok(xing);
  assert.equal(xing.provider, "China Telecom AI");
  assert.equal(xing.group, "Chinese+Other");
  assert.equal(xing.releaseDate, "2026-12-30");
  assert.equal(xing.releaseCategory, "base");
  assert.equal(xing.sourceType, "official");
  assert.deepEqual(xing.focus, ["agentic", "programming"]);
  assert.equal(xing.sourceUrl, "https://huggingface.co/XingChen-AGI/Xing4.1-Flash");
  assert.deepEqual(xing.aliases, ["Xing4.1-Flash", "Xing4.1-flash", "XingChen-AGI/Xing4.1-Flash"]);
  assert.equal(xing.codingIndex, null);
  assert.equal(xing.scoreSourceUrl, undefined);
  assert.equal(xing.intelligenceIndex, 33);
  assert.equal(xing.intelligenceIndexConfiguration, "default");
  assert.equal(xing.intelligenceIndexSourceUrl, "https://artificialanalysis.ai/models/xing4-1-flash");
  assert.match(xing.notes, /distinct 285B-total\/17B-active sparse-MoE model.*agentic coding.*long-horizon/i);
  assert.match(xing.notes, /MLA \+ DSA \+ IndexShare.*Ascend 910C\/MindSpore/i);
  assert.match(xing.notes, /rather than the earlier Xing4\.1-Preview/i);
  assert.match(xing.notes, /createdAt marker is 2026-12-30T07:27:12Z/i);
  assert.match(xing.notes, /Intelligence Index 33.*single\/default effort level/i);
  assert.match(xing.notes, /Easy Benchmarks returned Model Not Found/i);
  assert.match(xing.notes, /not the dashboard's exact Coding Index/i);
});

test("January 1 adds InclusionAI Uni-Merge Qwen3.8 with official scope and exact metric unknowns", () => {
  const merge = RELEASES.find((release) => release.model === "Uni-Merge Qwen3.8 General 10-in-1");

  assert.ok(merge);
  assert.equal(merge.provider, "InclusionAI");
  assert.equal(merge.group, "Chinese+Other");
  assert.equal(merge.releaseDate, "2027-01-01");
  assert.equal(merge.releaseCategory, "specialized-base");
  assert.equal(merge.sourceType, "official");
  assert.deepEqual(merge.focus, ["agentic", "programming"]);
  assert.equal(merge.sourceUrl, "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1");
  assert.deepEqual(merge.aliases, [
    "Uni-Merge-Qwen3.8-27B-General-10in1",
    "inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1",
  ]);
  assert.equal(merge.codingIndex, null);
  assert.equal(merge.scoreSourceUrl, undefined);
  assert.equal(merge.intelligenceIndex, null);
  assert.equal(merge.intelligenceIndexConfiguration, null);
  assert.equal(merge.intelligenceIndexSourceUrl, null);
  assert.match(merge.notes, /2027-01-01 release/i);
  assert.match(merge.notes, /ten Qwen3\.8-27B LLM\/MLLM specialists.*coding\/SWE/i);
  assert.match(merge.notes, /createdAt marker is 2026-12-31T14:14:13Z/i);
  assert.match(merge.notes, /anti-bot retrieval failure/i);
  assert.match(merge.notes, /Easy Benchmarks returned Model Not Found/i);
  assert.match(merge.notes, /codingIndex remains null/i);
});

test("January 2 adds Arcee Neo-Flash-Base with official scope and exact metric unknown", () => {
  const neo = RELEASES.find((release) => release.model === "Neo-Flash-Base");

  assert.ok(neo);
  assert.equal(neo.provider, "Arcee AI");
  assert.equal(neo.group, "Chinese+Other");
  assert.equal(neo.releaseDate, "2027-01-01");
  assert.equal(neo.releaseCategory, "base");
  assert.equal(neo.sourceType, "official");
  assert.deepEqual(neo.focus, ["agentic", "programming"]);
  assert.equal(neo.sourceUrl, "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base");
  assert.deepEqual(neo.aliases, ["Neo-Flash-Base", "arcee-ai/Neo-Flash-Base", "neo-flash-base"]);
  assert.equal(neo.codingIndex, null);
  assert.equal(neo.scoreSourceUrl, undefined);
  assert.equal(neo.intelligenceIndex, null);
  assert.equal(neo.intelligenceIndexConfiguration, null);
  assert.equal(neo.intelligenceIndexSourceUrl, null);
  assert.match(neo.notes, /January 1, 2027 announcement.*426B-parameter sparse MoE/i);
  assert.match(neo.notes, /40% code.*agentic-coding targeting/i);
  assert.match(neo.notes, /Neo-Lite-Base.*explicit lite tiers/i);
  assert.match(neo.notes, /Artificial Analysis candidate URL.*returned 404/i);
  assert.match(neo.notes, /Easy Benchmarks returned Model Not Found/i);
  assert.match(neo.notes, /codingIndex remains null/i);
});
