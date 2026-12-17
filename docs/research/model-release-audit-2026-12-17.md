# Model-release audit — 2026-12-17

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is explicitly authorized to publish directly to `origin/main`; no PR is created.
- **Run timestamp:** `2026-12-17T06:11:43Z` (`07:11:43 Europe/Amsterdam`).
- **Initial working tree:** `main...origin/main [ahead 1]`; the only pre-existing change was the allowed untracked `screenshots/baseline-local.png`. There were no unrelated tracked changes. No pre-existing file was reset, stashed, removed, or overwritten.
- **Remote divergence:** local `HEAD` was `7d670f4` (`feat(data): add DeepSeek V4.1 Flash 1214 release`, `2026-12-16T06:36:39Z`), one intended prior refresh commit ahead of the `origin/main` tip `6ace56f` (`docs(research): record December 14 refresh audit`, `2026-12-14T06:18:11Z`). The last commit changing remote dashboard data was `a1c746b` (`feat(data): add GPT-6.3 Astra Intelligence Index provenance`, `2026-12-13T06:26:05Z`). The current publication will preserve and push that existing intended commit together with this refresh.
- **Pre-refresh local dataset:** 196 unique rows; newest tracked release `2026-12-14` (`DeepSeek V4.1 Flash 1214`). The remote dataset was one prior refresh behind at 195 rows/newest `2026-12-11`.
- **Initial research window:** inclusive from the newest local `releaseDate`, `2026-12-14`, through cutoff `2026-12-17` in Europe/Amsterdam. No release dated after the cutoff was admitted.
- **Initial checklist:** `node scripts/check-provider-releases.mjs --markdown` ran before external research and emitted 31 configured providers plus 2 explicit missing labs (33 provider/lab entries). The final configuration adds one qualifying lab, ByteDance Seed; the final checklist emits 32 configured providers plus 2 missing labs (34 provider/lab entries, plus the markdown section heading).
- **Final cutoff:** `2026-12-17`; newest tracked release after this refresh is `2026-12-16` (`Gemini Titanium`).

## Inclusion and score policy

- Include only a base model or a clearly distinguished specialized-base model relevant to programming or agentic work.
- Exclude product features, partner/provider integrations, preview-only models/configurations, mini/nano/lite tiers, modality-only models, quantizations, checkpoints, pure snapshots, rolling aliases, and serving/price variants.
- A dedicated decision model qualifies only when the maker exposes it as a distinct model line for agent routing, tool selection, action review, or similar agentic workflows. A modality-only decision or media model does not qualify.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model and configuration. Intelligence Index, Decision Index, Agentic Index, Coding Agent Index-AA, FrontierCode, Terminal-Bench, SWE-bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- No existing historical Coding Index or Intelligence Index value was changed in this refresh. None of the five new rows has an exact dashboard Coding Index or Intelligence Index value.
- No benchmark effort/configuration was selected for the new rows because no exact Coding Index row was verifiable. The separate maker/benchmark Decision Index values for Gemini Decision 2 and Nemotron 3.5 Decision 8B were explicitly rejected as non-Coding metrics.

## Retrieval method and evidence limits

1. Ran the repository checklist generator before research. The final run after the provider addition was also executed and validated 32 configured providers plus 2 missing labs.
2. Used one bounded discovery query per configured provider and explicit missing lab, with only narrow exact-candidate follow-ups. Search snippets and secondary trackers were discovery leads only; no snippet was used as final maker evidence. Repeated broad searches were not launched.
3. Fetched decisive official sources directly:
   - Google’s official [Gemini Decision 2 announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) dated December 15, 2026.
   - Google’s official [Gemini Titanium announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) dated December 16, 2026.
   - NVIDIA’s official [Nemotron 3.5 Decision 8B BF16 model card](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16), which explicitly dates both Hugging Face and NVIDIA API availability to December 15, 2026.
   - ByteDance/Volcano Engine Ark’s official [model-release announcement](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement.md), [model list](https://ark.volcengine.com/region:cn-beijing/docs/model-list), and [deep-thinking documentation](https://ark.volcengine.com/region:cn-beijing/docs/deep-thinking). The 202612 release section marks both `doubao-seed-2-2-turbo-261215` and `coze-2-2-turbo-261215` as new releases and describes their agent/tool or coding/agent capabilities.
4. A secondary [LLM Releases radar/changelog](https://www.llm-releases.com/reports/release-radar) and [release calendar](https://www.scriptbyai.com/ai-model-release-calendar/) exposed discovery leads for the December 15/16 candidates. Those pages are not treated as authoritative maker sources. Official maker pages control identity, scope, and dates.
5. The final Artificial Analysis leaderboard was included in the bounded URL smoke. Exact candidate page checks were also attempted separately:
   - `gemini-decision-2`, `gemini-titanium`, and `nemotron-3-5-decision-8b` returned 404 on the direct Artificial Analysis model URL; the corresponding Easy Benchmarks pages returned `Model Not Found`.
   - The exact ByteDance AA candidates were not independently extractable because the direct pages were anti-bot limited; their Easy Benchmarks pages returned `Model Not Found`.
   - No exact Artificial Analysis Coding Index row was therefore claimed for any new model. No mirror-derived value was presented as direct AA Coding Index evidence.
6. All configured provider source URLs, dataset maker URLs, benchmark URLs, and required new official URLs were included in the bounded HTTP smoke. Non-2xx/network results are recorded below as source-reachability limits, not as evidence that a provider had no release.

## Provider coverage and decisions

Every final configured provider and explicit missing lab has an explicit decision. **No candidate remained unresolved**; `skip with evidence limit` means the official surface was blocked, sparse, or client-rendered and the decision is limited to evidence actually retrieved rather than treating absence as proof.

| Provider / lab | Official surfaces checked | Decision and evidence-backed reason |
|---|---|---|
| OpenAI | [News](https://openai.com/news/), [index](https://openai.com/index/), [API models](https://platform.openai.com/docs/models), exact Skydive page | **Skip new release.** GPT-6.3 Astra (`2026-12-11`) is already tracked. Skydive (`2026-12-14`) is a ChatGPT computer-use product feature, not a model line. |
| Anthropic | [Newsroom](https://www.anthropic.com/news), [model docs](https://docs.anthropic.com/en/docs/about-claude/models), exact Fable/Mythos 5.2 page | **Skip.** No post-boundary qualifying model; the current Fable/Mythos material is an already tracked November release. |
| Google | [Gemini archive](https://blog.google/innovation-and-ai/models-and-research/gemini-models/), [developer tools](https://blog.google/innovation-and-ai/technology/developers-tools/), [Gemini API models](https://ai.google.dev/gemini-api/docs/models), exact [Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/), exact [Titanium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) | **Add `Gemini Decision 2` (`2026-12-15`) and `Gemini Titanium` (`2026-12-16`).** Decision 2 is a distinct agentic decision/tool-routing model; Titanium is a distinct cyber-security model used for code auditing, vulnerability discovery, patching, and defensive agents. Gemini Live/Duplex/Transcribe material is modality-only; Argon retirement is not a release. |
| Meta | [Meta AI blog](https://ai.meta.com/blog/), [Research](https://research.meta.ai/blog/), [developer models](https://dev.meta.ai/models/), official [Hugging Face organization](https://huggingface.co/meta-models) | **Skip.** Muse Ember 1.1 (`2026-12-08`) remains the latest qualifying model. Muse Video 2 and Muse Image 2 are video/image modality-only releases. |
| OpenBMB | [MiniCPM GitHub](https://github.com/OpenBMB/MiniCPM), [Hugging Face organization](https://huggingface.co/OpenBMB), MiniCPM5 card | **Skip.** No post-boundary qualifying model; current activity is packaging, quantization, checkpoints, or datasets. |
| Apodex | [home](https://www.apodex.com/), [blog](https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work), [API](https://www.apodex.com/api) | **Skip with evidence limit.** No newer dated model article was verified; direct access was intermittently unavailable and later material was not a qualifying model release. |
| xAI | [news](https://x.ai/news), [model docs](https://docs.x.ai/developers/models) | **Skip with evidence limit.** No post-boundary qualifying model was verified; the official archive/search surface was sparse and shell access to `x.ai/news` returned 403 in the final smoke. |
| Cursor | [blog](https://cursor.com/blog), Composer pages | **Skip.** Recent material is product/editor/harness activity; no new Cursor-owned model line. |
| Mistral | [news](https://mistral.ai/news), [model overview](https://docs.mistral.ai/getting-started/models/models_overview/) | **Skip.** No post-boundary qualifying programming/agent model. Clipstral and other modality/research/platform material do not change the tracked base lines. |
| Alibaba | [Qwen blog](https://qwen.ai/blog), [Qwen Cloud models](https://www.qwencloud.com/models), official [Qwen HF](https://huggingface.co/Qwen/Qwen4-35B-A3B) | **Skip.** No post-boundary qualifying release; audio/image candidates are modality-only and existing Qwen family/size variants remain collapsed. |
| ByteDance Seed *(new configured lab)* | Official [Ark release announcement](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement.md), [model list](https://ark.volcengine.com/region:cn-beijing/docs/model-list), [deep-thinking docs](https://ark.volcengine.com/region:cn-beijing/docs/deep-thinking) | **Add `Seed 2.2 Turbo` and `Coze 2.2 Turbo` (`2026-12-15`).** Seed is a new general agent model with planning/tool calling; Coze is a distinct first Coze-series model explicitly enhanced for enterprise coding and agent work. The preview-only Seed World model and rolling `doubao-seed-evolving` update are skipped. The new official source set and bounded queries were added to `provider-release-sources.json`. |
| Tencent | [UI-Mate](https://ui-mate.github.io/), [HF](https://huggingface.co/tencent), [GitHub](https://github.com/Tencent), [ModelScope Hy4](https://modelscope.cn/models/Tencent-Hunyuan/Hy4-flash), Tencent Cloud Hunyuan docs | **Skip.** No post-boundary qualifying language-model family; Youtu-VL-A4B-Base and other current leads are modality/packaging/infrastructure lines. |
| China Mobile | [10086 news](https://www.10086.cn/aboutus/news/), [Jiutian](https://jiutian.10086.cn/), [ModelScope](https://www.modelscope.cn/models/ChinaMobile/JT-4.1-Flash-236B-A21B), exact AA JT page | **Skip with evidence limit.** No newer qualifying model; current JT-35B discovery lead is explicitly dated May 14, outside the window, while the tracked JT-4.1 line remains current. Jiutian access was unstable. |
| DeepSeek | [API news](https://api-docs.deepseek.com/news/), exact [1214 notice](https://api-docs.deepseek.com/news/news261214/), [transparency](https://www.deepseek.com/en/transparency/), official registry/Ark references | **Skip new row.** `DeepSeek V4.1 Flash 1214` (`2026-12-14`) is already present in the local baseline. The Ark `economy` ID uses the same weights and is a price/serving variant, not another model row. |
| Moonshot.ai | [Kimi blog](https://www.kimi.ai/blog/), [platform changelog](https://platform.moonshot.ai/blog/posts/changelog), [model docs](https://platform.kimi.ai/docs/models), official X account | **Skip with evidence limit.** No post-boundary qualifying Kimi family was exposed. |
| MiniMax | [news](https://www.minimax.io/news), [blog](https://www.minimax.io/blog), exact [M4](https://www.minimax.io/blog/m4) page | **Skip.** M4 (`2026-12-04`) is already tracked; M4-Highspeed is a serving/speed variant, not a new base line. |
| Z.ai | [blog](https://z.ai/blog), [release notes](https://docs.z.ai/release-notes/new-released), [GLM-5.4 docs](https://docs.z.ai/guides/llm/glm-5.4) | **Skip with evidence limit.** GLM-5.4 remains current; no later qualifying release. The generic blog root returned 404 in the smoke. |
| Xiaomi | [GitHub](https://github.com/XiaomiMiMo), [Hugging Face](https://huggingface.co/XiaomiMiMo), [MiMo site](https://mimo.xiaomi.com/mimo-v2-6) | **Skip.** No post-boundary qualifying MiMo release. |
| NVIDIA | [Build](https://build.nvidia.com/nvidia), [NVIDIA HF](https://huggingface.co/nvidia), exact [Nemotron Decision card](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16), existing Nemotron cards | **Add `Nemotron 3.5 Decision 8B` (`2026-12-15`).** Distinct open specialized agent decision model for tool/model selection, safety review, triage, and escalation. NVFP4 is collapsed as quantized packaging. |
| IFM | [K2/Jais pages](https://ifm.ai/k2/), [Jais press release](https://ifm.ai/jais3/press-release/), [docs](https://docs.ifm.ai/), [HF collection](https://huggingface.co/collections/IFM/jais-3) | **Skip with evidence limit.** No post-boundary qualifying model; configured IFM surfaces are Cloudflare-blocked in the shell smoke, and existing Jais 3 is outside the window. |
| Agnes AI | [home](https://agnes-ai.com/), [docs](https://www.agnes-ai.com/zh-Hans/docs/agnes-30-flash), [platform](https://platform.agnes-ai.com), [GitHub](https://github.com/AgnesAI-Labs), [HF](https://huggingface.co/Agnes-AI) | **Skip with evidence limit.** No later qualifying model was verified; configured site access is scraper-limited. |
| InclusionAI | [HF](https://huggingface.co/inclusionAI), [developer docs](https://developer.ant-ling.com/en/docs/getting-started/changelog/), [GitHub](https://github.com/inclusionAI), [ModelScope](https://www.modelscope.cn/models/inclusionAI/Ling-3.2-air), Ant Ling site | **Skip.** No post-boundary qualifying line; current Ling/Ring activity is existing families, packaging, or older registry activity. |
| Inception | [blog](https://inceptionlabs.ai/blog), [models](https://inceptionlabs.ai/models), [docs](https://docs.inceptionlabs.ai/get-started) | **Skip.** Mercury 3 remains current; no later model release. |
| IBM Granite | [IBM Research](https://research.ibm.com/blog/introducing-granite-4-2), [Granite](https://www.ibm.com/granite), [HF](https://huggingface.co/ibm-granite) | **Skip.** No post-boundary qualifying Granite family. |
| LongCat | [home](https://longcat.ai/), [blog](https://longcat.ai/blog/longcat-2.5), [HF](https://huggingface.co/meituan-longcat), [GitHub](https://github.com/meituan-longcat) | **Skip with evidence limit.** No later qualifying line was verified; the configured blog path was unavailable. |
| Thinking Machines | [news](https://thinkingmachines.ai/news/inkling-2-small/), [HF](https://huggingface.co/thinkingmachines), [GitHub](https://github.com/thinking-machines-lab) | **Skip.** Inkling 2 Mini/Base activity is a disallowed mini/base-checkpoint packaging path, not a new qualifying base model. |
| Arcee AI | [home](https://arcee.ai/), [Trinity](https://arcee.ai/trinity), [docs](https://docs.arcee.ai/get-started/models-overview), [HF](https://huggingface.co/arcee-ai) | **Skip.** No post-boundary qualifying release; Trinity tier variants remain collapsed. |
| Celeris | [home](https://celeris.ai/), [model pages](https://celeris.ai/celeris-1), [blog](https://celeris.ai/blog) | **Skip.** No post-boundary qualifying model; current decision API activity is not a new programming/agentic base line. |
| StepFun | [home](https://www.stepfun.com/), [Step 5](https://www.stepfun.com/step-5), [docs](https://platform.stepfun.ai/docs/en/guides/models/step-5), [HF](https://huggingface.co/stepfun-ai) | **Skip.** Step 5 (`2026-11-30`) remains current. |
| Amazon | [AWS What's New](https://aws.amazon.com/about-aws/whats-new/), [Amazon Science RSS](https://www.amazon.science/index.rss), [Amazon-FMR HF](https://huggingface.co/Amazon-FMR), [About Amazon Ergo](https://www.aboutamazon.com/amazon-ergo), Bedrock model card | **Skip.** Amazon Ergo (`2026-12-01`) remains current. Nova 2 Lite is a disallowed lite tier; Nova 2 Sonic and related speech lines are modality-only. |
| Nanbeige | [HF](https://huggingface.co/Nanbeige), exact [Nanbeige4.3-3B card](https://huggingface.co/Nanbeige/Nanbeige4.3-3B), [ModelScope](https://modelscope.cn/models/Nanbeige/Nanbeige4.3-3B), [GitHub](https://github.com/Nanbeige) | **Skip.** Nanbeige4.3-3B (`2026-12-08`) is already tracked; later activity is fixes/quantized/serving variants. |
| Microsoft | [Microsoft AI](https://microsoft.ai/), [models](https://microsoft.ai/models/), [news](https://microsoft.ai/blog/), [Foundry](https://ai.azure.com/catalog/models/mai-code-2-1) | **Skip with evidence limit.** MAI Code 2.1 (`2026-12-10`) is already tracked; no later qualifying model was verified. The Microsoft AI pages failed from the shell in the final smoke. |
| Cohere *(explicit missing lab)* | [blog](https://cohere.com/blog), [changelog](https://docs.cohere.com/changelog), [HF](https://huggingface.co/CohereLabs) | **Skip.** No in-window programming/agentic base model; Transcribe 2 (`2026-12-07`) is speech-only and before the boundary. |
| AI21 Labs *(explicit missing lab)* | [blog](https://www.ai21.com/blog), [Studio](https://studio.ai21.com/) | **Skip with evidence limit.** No in-window candidate was found; the blog surface was anti-bot limited. |

## Added rows and exact provenance

### Gemini Decision 2 — Google

- **Release date:** `2026-12-15`, explicit in the official Google announcement.
- **Maker source:** [Google DeepMind announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/).
- **Identity/aliases:** display `Gemini Decision 2`; model ID `gemini-decision-2`.
- **Scope:** distinct specialized agent decision model. The maker explicitly describes long-context/multimodal decisions, agentic routing, tool selection, escalation, and downstream tool calls. The public-preview business channel does not make the entire release preview-only because the model is also available through the Decisions API and Google AI Studio.
- **Score:** `codingIndex: null`; Google’s Decision Index `79` is a different metric. Direct AA slug `gemini-decision-2` returned 404; Easy Benchmarks returned `Model Not Found`. No exact Coding Index configuration was stored.

### Nemotron 3.5 Decision 8B — NVIDIA

- **Release date:** `2026-12-15`, explicit in the official HF model card for both Hugging Face and the NVIDIA API Catalog.
- **Maker source:** [official NVIDIA HF BF16 card](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16); the card links the official [NVIDIA API model](https://build.nvidia.com/nvidia/nemotron-3.5-decision-8b).
- **Identity/aliases:** `NVIDIA-Nemotron-3.5-Decision-8B-BF16`, `nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16`, `nvidia/nemotron-3.5-decision-8b`.
- **Scope:** distinct open specialized agent decision model for model/tool selection, proposed-action review, safety checks, triage, and escalation. The NVFP4 HF artifact is quantized packaging and is not a separate row.
- **Score:** `codingIndex: null`; the card’s Artificial Analysis Decision Index `66` is not Coding Index. Direct AA slug returned 404; Easy Benchmarks returned `Model Not Found`. No exact Coding Index configuration was stored.

### Seed 2.2 Turbo — ByteDance Seed

- **Release date:** `2026-12-15`, derived from the official Ark `202612` release section plus the model ID suffix `261215`, which is tied in the same official record to a `新发布` (new release) model with live API/model-list availability. No separate day-level publication timestamp was exposed.
- **Maker source:** [official Ark release announcement](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement.md); corroborating [model list](https://ark.volcengine.com/region:cn-beijing/docs/model-list) and [deep-thinking docs](https://ark.volcengine.com/region:cn-beijing/docs/deep-thinking).
- **Identity/aliases:** `doubao-seed-2-2-turbo-261215`, `doubao-seed-2-2-turbo`.
- **Scope:** distinct Seed model line for general agents, planning, tool calling, research, data analysis, and long-document delivery. The rolling `doubao-seed-evolving` update, preview-only Seed World, and modality-only Seed lines were skipped.
- **Score:** `codingIndex: null`; the exact AA candidates were not independently extractable because the dynamic pages were anti-bot limited, and Easy Benchmarks returned `Model Not Found`. No exact Coding Index value was inferred.

### Coze 2.2 Turbo — ByteDance Seed

- **Release date:** `2026-12-15`, same official Ark `202612`/`261215` availability evidence as Seed 2.2 Turbo.
- **Maker source:** [official Ark release announcement](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement.md); corroborating [model list](https://ark.volcengine.com/region:cn-beijing/docs/model-list).
- **Identity/aliases:** `coze-2-2-turbo-261215`, `coze-2-2-turbo`.
- **Scope:** the first distinct Coze-series model, explicitly enhanced for enterprise Coding and Agent work across full-stack, game, and chip development. It is not collapsed into Seed because the maker exposes a separate named model line and model ID.
- **Score:** `codingIndex: null`; no exact Artificial Analysis Coding Index row was verifiable; Easy Benchmarks returned `Model Not Found`. No non-Coding benchmark was substituted.

### Gemini Titanium — Google

- **Release date:** `2026-12-16`, explicit in the official Google announcement.
- **Maker source:** [Google DeepMind announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/).
- **Identity/aliases:** display `Gemini Titanium`; model alias `gemini-titanium`.
- **Scope:** distinct specialized cyber model for authorized vulnerability discovery, code auditing, patching, penetration testing, and defensive agent workflows. Availability to approved Fairwind Beacon partners is a governance/access tier, not a product feature or preview-only model.
- **Score:** `codingIndex: null`; the announcement’s security figures are maker-reported and not the dashboard metric. Direct AA slug returned 404; Easy Benchmarks returned `Model Not Found`. No exact Coding Index configuration was stored.

## Explicit skips, aliases, and evidence boundaries

- `Gemini Live 1`, `Gemini Live Duplex 1`, `Gemini Transcribe 1`, `Muse Video 2`, `Muse Image 2`, and Tencent `Youtu-VL-A4B-Base` were treated as modality-only and excluded.
- `Maximo Atlas 1.6` was released as `Maximo Atlas 1.6 Preview` on December 9 and only left preview on December 15. The December 15 lifecycle transition does not create a new model release in this dataset; the original row was preview-only and outside the current release boundary.
- `doubao-seed-evolving` is a rolling update under one stable model ID, not a new model row. `doubao-seed-world-1-0-preview-261215` is explicitly an invited-test preview and excluded. Seed image/video/audio models are modality-only.
- DeepSeek `deepseek-v4-1-flash-economy-261214` uses the same model weights as the standard 1214 release and is a price/serving variant, not a second model row.
- MiniMax M4-Highspeed is a speed/serving variant of the already tracked M4 family; NVIDIA NVFP4 is quantized packaging of the canonical BF16 decision model.
- No provider outside the configured set was added except ByteDance Seed, whose official Ark source-set and bounded search queries were added and tested because it supplied two qualifying new model lines.
- Exact Artificial Analysis URLs for the five new candidates were checked where fetchable. A 404, anti-bot response, or Easy Benchmarks `Model Not Found` is recorded as evidence that no exact score was verifiable; it is not treated as a deletion or age decision.
- No mirror-derived score, screenshot-only evidence, Intelligence Index, Decision Index, Agentic Index, SWE-bench, Terminal-Bench, or maker score was copied into `codingIndex`.

## Verification before publication

- **Dataset invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-17` passed with 0 invariant errors: **201 rows**, **201 unique models**, newest `2026-12-16`, **32 configured providers**, **2 missing labs**, **34 checklist headings**, and **403 URL union**.
- **Provider checklist:** final `node scripts/check-provider-releases.mjs --markdown` emitted 32 configured provider headings and 2 explicit missing-lab headings (34 provider/lab entries; the output also contains the `Explicitly missing labs` section heading).
- **Tests:** `npm test` passed **136/136**.
- **Diff hygiene:** `git diff --check` passed.
- **Cache key:** `20261217a` is present in `index.html` and the `src/app.js` imports for `modelData.js` and `dashboardLogic.js`.
- **Bounded HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-17 --http` checked **403 URLs**: **388 HTTP 2xx**, **15 non-2xx/network results**, 0 invariant errors, and exit status 0. The 15 known limitations were: 4 HTTP 404s (`api-docs.deepseek.com/news/`, two stale AA model URLs, and `z.ai/blog`), 5 IFM HTTP 403s, 1 Jiutian HTTP 502, 3 Microsoft fetch failures, 1 Jiutian timeout, and 1 xAI HTTP 403. All required new maker/source URLs passed the required-URL checks. These are endpoint/network limitations, not omitted-release evidence.
- **Intended tracked paths:** `src/modelData.js`, `scripts/provider-release-sources.json`, `scripts/verify-model-refresh.mjs`, `index.html`, `src/app.js`, `tests/modelData.test.js`, `tests/staticAssets.test.js`, and this ledger. The pre-existing untracked `screenshots/baseline-local.png` remains untouched and out of scope.

This ledger distinguishes primary maker evidence, secondary discovery leads, exact metric/configuration evidence, aliases, scope exclusions, and source-reachability limitations. It does not claim direct verification beyond the pages and data actually retrieved.
