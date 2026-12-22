# Model-release audit — 2026-12-22

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Run timestamp:** `2026-12-22T07:00:00+01:00` (Europe/Amsterdam).
- **Initial working tree:** `main...origin/main [ahead 3]`; local `HEAD` was `5507c446491507269ba7022cae8a1399dc25750c` (`feat(data): refresh December 21 model provenance`) with the preceding December 19–20 refresh commits intentionally preserved for direct publication. The only pre-existing filesystem change was the allowed untracked `screenshots/baseline-local.png`. There were no unrelated tracked changes. Nothing was reset, stashed, deleted, or overwritten.
- **Remote baseline:** `origin/main` was `38bf8d394f6b707047e026956bd96e77e7fb6b6c` (`feat(data): add December 15-16 agentic model releases`).
- **Working baseline data:** 204 unique rows; newest tracked `releaseDate` `2026-12-18` (`Gemini Helium`, `Muse Glimmer 1.5`, and `Nemotron-Labs Cascade-3-30B-A3B`). The newest release date and last data-changing commit remain separate facts: `HEAD` is the December 21 provenance commit, while the newest model date is December 18.
- **Research boundary:** inclusive from the baseline newest `releaseDate` (`2026-12-18`) through cutoff `2026-12-22` in Europe/Amsterdam. The initial required checklist command ran before external research and used the `2026-12-18` baseline. Existing December 18 rows were rechecked for duplicates.
- **Final dataset:** 208 unique rows; newest release `2026-12-22`. Four qualifying rows were added: three dated December 21 and one dated December 22.

## Inclusion and score policy

- Include only a base model or a clearly distinguished specialized-base model relevant to programming or agentic work.
- Exclude product features, partner/provider integrations, preview-only models/configurations, mini/nano/lite tiers, modality-only releases, quantizations, checkpoints, pure snapshots, rolling aliases, serving/price variants, and adapter-only revisions.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model and effort/configuration. Intelligence Index, Decision Index, Agentic Index, FrontierCode, Terminal-Bench, SWE-bench, maker scores, and other metrics are not substitutes.
- All four new rows retain `codingIndex: null`; no sibling/family score, maker score, Intelligence Index, or mirror value was copied.
- The new Kimi Flash line is not a mini/nano/lite row: the maker names it as a distinct K3.2 Flash model, and the repository already tracks other substantive Flash model lines. OpenAI GPT-6.2 Cyber is a restricted-access specialized model, not a preview-only configuration; its restricted Daybreak availability is documented explicitly.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The baseline checklist emitted all 32 configured providers and both explicit missing labs (34 headings) exactly once, with `since: 2026-12-18`.
2. Ran one bounded targeted discovery search for every configured provider and explicit missing lab (34 provider/lab queries total). The search backend returned no indexed results for these future-dated queries. Narrow exact follow-ups were limited to the current official candidate pages and exact benchmark pages; direct official pages controlled the decisions rather than empty search output.
3. Directly fetched the pre-edit configured primary source set: **170 URLs**, **160 HTTP 2xx**, and **10 non-2xx/network results** in the bounded source scan. After the three exact maker pages were added to the provider config, each was independently fetched successfully through direct extraction/HTTP. Current-date strings on registry pages, GitHub/Hugging Face organization activity, site-wide `updatedAt` values, and page `last-modified` markers were not treated as model release dates unless the same record established model identity and release/availability semantics.
4. Decisive direct-page evidence:
   - Anthropic's official announcement is dated December 21, 2026 and introduces both Claude Opus 5.6 and Claude Sonnet 5.6 for coding and agentic work.
   - OpenAI's official December 21, 2026 article introduces GPT-6.2 Cyber as a distinct cyber-critical model for exploit discovery, software/firmware analysis, patching, and authorized agentic security work.
   - Moonshot's official Kimi research article has `datePublished: 2026-12-22` and introduces Kimi K3.2 Flash, available in Kimi Work, Kimi Code, Kimi.ai, and the Kimi app.
5. The configured Artificial Analysis leaderboard was fetched directly. Its visible/embedded data exposes the new Anthropic and Kimi families in the Intelligence/operational catalog, but not a new exact historical Coding Index field for these rows. GPT-6.2 Cyber was absent from the fetched leaderboard.
6. An initial bounded HTTP smoke after row implementation but before the exact provider-source and required-AA additions checked **412 URLs** and returned **306 HTTP 2xx / 106 non-2xx-network**, with 11 required transient failures. After the provider config and required-AA URL list were expanded, the final bounded smoke checked the **415-URL** union and returned **302 HTTP 2xx / 113 non-2xx-network**, again with 11 required transient failures. Both are network-variable snapshots; the final result is the publication-gate result. Exact new maker and benchmark pages were independently fetched through direct-page extraction/HTTP, and the concurrent smoke limitations are retained rather than repeated indefinitely or upgraded into a false all-URLs pass.

## Provider coverage and decisions

All 32 configured providers and both explicit missing labs received an explicit current-window decision. The direct source scan covered every configured `primarySources` entry; the table lists the relevant official surfaces and the current decision.

| Provider / lab | Official surfaces checked | Decision and reason |
|---|---|---|
| OpenAI | [news](https://openai.com/news/), [index](https://openai.com/index/), [API models](https://platform.openai.com/docs/models), [GPT-6.2 Cyber](https://openai.com/index/introducing-gpt-6-2-cyber/), [Voyager](https://openai.com/index/voyager/) | **Add GPT-6.2 Cyber.** The Cyber article describes a distinct specialized model for coding/security research and authorized agentic work. **Skip GPT-Ada/Voyager:** the article describes a small partner program with emerging/in-development capabilities, which is preview/partner-program scope rather than a broadly released tracker row. |
| Anthropic | [newsroom](https://www.anthropic.com/news), [model docs](https://docs.anthropic.com/en/docs/about-claude/models), [Opus/Sonnet 5.6 announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | **Add Claude Opus 5.6 and Claude Sonnet 5.6.** The maker announcement is dated December 21 and says both are available today across the Claude Platform, cloud platforms, and apps. |
| Google | [Gemini archive](https://blog.google/innovation-and-ai/models-and-research/gemini-models/), [API models](https://ai.google.dev/gemini-api/docs/models), developer surfaces | **Skip.** Gemini Helium from December 18 remains the latest qualifying Google line; no December 19–22 model was verified. |
| Meta | [research index](https://research.meta.ai/blog/), [HF organization](https://huggingface.co/meta-models), developer-model surfaces | **Skip.** Current activity is Muse Glimmer packaging, media products, assistant artifacts, or repository activity; no later qualifying base line. |
| OpenBMB | [HF organization](https://huggingface.co/OpenBMB), [GitHub](https://github.com/OpenBMB), [MiniCPM repository](https://github.com/OpenBMB/MiniCPM) | **Skip.** Current activity is MiniCPM5 packaging, checkpoints, discussions, and datasets; the qualifying December 3 family is already tracked. |
| Apodex | [home](https://www.apodex.com/), [blog](https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work), [API](https://www.apodex.com/api) | **Skip with evidence limit.** No newer dated model article was verified; current material is product/research context. |
| xAI | [news](https://x.ai/news), [model docs](https://docs.x.ai/developers/models) | **Skip with evidence limit.** No post-boundary qualifying Grok line was verified through the configured archive/docs; the direct smoke path remains unreliable. |
| Cursor | [blog](https://cursor.com/blog) and product/model history | **Skip.** Current items are editor/product, SDK, harness, security, or integration work; no Cursor-owned base-model release. |
| Mistral | [news](https://mistral.ai/news), [model overview](https://docs.mistral.ai/getting-started/models/models_overview/) | **Skip.** Mistral 5 Nano and Flash are December 17 public previews, outside the window and excluded by the preview/nano policy. |
| Alibaba | [Qwen research](https://qwen.ai/research), [QwenCloud models](https://www.qwencloud.com/models), [Qwen4-35B-A3B](https://www.qwencloud.com/models/qwen4-35b-a3b), HF card | **Skip.** Qwen4 Max is a November release and already tracked; Qwen4-35B-A3B has official HF `createdAt: 2026-12-03` and is a collapsed pre-window size variant. Current catalog metadata does not establish a newer release date. |
| ByteDance Seed | [release announcements](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement), [model list](https://ark.volcengine.com/region:cn-beijing/docs/model-list), [deep-thinking docs](https://ark.volcengine.com/region:cn-beijing/docs/deep-thinking) | **Skip.** Current records are existing Seed/Coze releases, rolling `doubao-seed-evolving`, video-only Seedance, or invited-test Seed World. |
| Tencent | UI-Mate, [HF organization](https://huggingface.co/tencent), [GitHub](https://github.com/Tencent), TokenHub/Hunyuan docs | **Skip.** No new Tencent base line; current activity is organization/repository activity, GUI/media work, or packaging. |
| China Mobile | [10086 news](https://www.10086.cn/aboutus/news/), [Jiutian](https://jiutian.10086.cn/), [JT-4.1 card](https://www.modelscope.cn/models/ChinaMobile/JT-4.1-Flash-236B-A21B) | **Skip with evidence limit.** No later qualifying model was verified; Jiutian/10086 access was transiently unreliable. |
| DeepSeek | [API news](https://api-docs.deepseek.com/news/), [transparency](https://www.deepseek.com/en/transparency/), official registry/Ark links | **Skip.** DeepSeek V4.1 Flash 1214 from December 14 remains latest; no later model was verified. |
| Moonshot.ai | [Kimi blog](https://www.kimi.ai/blog/), [platform changelog](https://platform.moonshot.ai/blog/posts/changelog), [model docs](https://platform.kimi.ai/docs/models), [Kimi K3.2 Flash](https://www.kimi.ai/blog/kimi-k3-2-flash) | **Add Kimi K3.2 Flash.** The official December 22 article establishes model identity, availability in Kimi products, coding/agentic scope, and the distinct Flash line. |
| MiniMax | [news](https://www.minimax.io/news), [blog](https://www.minimax.io/blog), exact [M4](https://www.minimax.io/blog/m4) page | **Skip.** MiniMax M4 from December 4 remains latest; later material is research/product context. |
| Z.ai | [release notes](https://docs.z.ai/release-notes/new-released), [GLM-5.4 docs](https://docs.z.ai/guides/llm/glm-5.4), blog | **Skip with evidence limit.** GLM-5.4 remains latest; no later qualifying model was verified. |
| Xiaomi | [MiMo GitHub](https://github.com/XiaomiMiMo), [HF organization](https://huggingface.co/XiaomiMiMo), [MiMo site](https://mimo.xiaomi.com/mimo-v2-6) | **Skip.** No post-boundary qualifying MiMo release. |
| NVIDIA | [Build](https://build.nvidia.com/nvidia), [Nemotron research](https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/), [HF organization](https://huggingface.co/nvidia) | **Skip.** Nemotron Cascade-3 is already tracked at December 18; current activity does not establish a later qualifying line. |
| IFM | [K2](https://ifm.ai/k2/), [Jais 3](https://ifm.ai/jais3/press-release/), docs, HF collection | **Skip with evidence limit.** Several IFM pages remain Cloudflare-blocked; no later qualifying model was found through accessible alternatives. |
| Agnes AI | [docs](https://www.agnes-ai.com/zh-Hans/docs/agnes-30-flash), [HF organization](https://huggingface.co/Agnes-AI), [GitHub](https://github.com/AgnesAI-Labs) | **Skip.** Current activity does not establish a new model. |
| InclusionAI | [model catalog](https://www.inclusion-ai.org/model), [HF organization](https://huggingface.co/inclusionAI), [LLaDA-UI](https://www.inclusion-ai.org/LLaDA-UI/), Ant Ling docs | **Skip.** Current activity is existing Ling packaging, benchmark, GUI, or infrastructure work. |
| Inception | [home](https://inceptionlabs.ai/), [models](https://inceptionlabs.ai/models), [Mercury 3](https://inceptionlabs.ai/blog/introducing-mercury-3), docs | **Skip.** Mercury 3 remains latest; no later qualifying language model. |
| IBM Granite | [Granite 4.2](https://research.ibm.com/blog/introducing-granite-4-2), [HF organization](https://huggingface.co/ibm-granite) | **Skip.** Granite 4.2 is an August release; December page hits are related research/revision activity, not a new base release. |
| LongCat | [home](https://longcat.ai/), [LongCat 2.5](https://longcat.ai/blog/longcat-2.5), [HF](https://huggingface.co/meituan-longcat), [GitHub](https://github.com/meituan-longcat) | **Skip.** LongCat 2.5 remains latest; current activity is audio/search/repository work. |
| Thinking Machines | [home](https://thinkingmachines.ai/), [Inkling 2 Small](https://thinkingmachines.ai/news/inkling-2-small/), [HF organization](https://huggingface.co/thinkingmachines) | **Skip.** Current Inkling Mini/base-checkpoint activity is excluded and no newer qualifying base line was found. |
| Arcee AI | [home](https://arcee.ai/), [Trinity](https://arcee.ai/trinity), [HF organization](https://huggingface.co/arcee-ai), docs | **Skip.** No post-boundary qualifying model. |
| Celeris | [home](https://celeris.ai/), [blog](https://celeris.ai/blog), Celeris-1 Magnus | **Skip.** December partnership activity is not a new model release. |
| StepFun | [home](https://www.stepfun.com/), [Step 5](https://www.stepfun.com/step-5), docs, HF | **Skip.** Step 5 remains latest; no later model. |
| Amazon | [AWS What's New](https://aws.amazon.com/about-aws/whats-new/), [Amazon Science RSS](https://www.amazon.science/index.rss), [Amazon-FMR HF](https://huggingface.co/Amazon-FMR), Ergo pages | **Skip.** Amazon Ergo remains latest; later activity is research/platform/packaging. |
| Nanbeige | [HF organization](https://huggingface.co/Nanbeige), [Nanbeige4.3 card](https://huggingface.co/Nanbeige/Nanbeige4.3-3B), ModelScope/GitHub | **Skip.** Current activity is quantization/serving artifacts for the tracked December 8 release. |
| Microsoft | [Microsoft AI](https://microsoft.ai/), [models](https://microsoft.ai/models/), [Foundry](https://ai.azure.com/catalog/models/mai-code-2-1) | **Skip.** No post-boundary programming/agentic base model; current activity is product/speech/catalog material. |
| Cohere *(explicit missing lab)* | [blog](https://cohere.com/blog), [changelog](https://docs.cohere.com/changelog), [HF organization](https://huggingface.co/CohereLabs) | **Skip.** North Code is an enterprise coding platform/harness, not a base model; current releases are parser/speech/translation/packaging work. |
| AI21 Labs *(explicit missing lab)* | [blog](https://www.ai21.com/blog), [Studio](https://studio.ai21.com/) | **Skip.** No current model release was verified; the accessible material is platform/product context. |

## Added rows and exact provenance

### Claude Opus 5.6 — Anthropic

- **Release date:** `2026-12-21`, from the official announcement's published date.
- **Maker source:** [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6).
- **Identity/aliases:** `Claude Opus 5.6`; `claude-opus-5-6`.
- **Scope:** `base`; generally available coding/analysis/agentic model.
- **Exact Coding Index:** `codingIndex: null`. The exact AA page [Claude Opus 5.6](https://artificialanalysis.ai/models/claude-opus-5-6) returned 200 and reports Intelligence Index **65 / Max, Default Fallback**. Following the repository's existing Anthropic `max with fallback` convention, this is stored separately as `intelligenceIndex: 65`; it is not a Coding Index value. No exact dashboard Coding Index field was exposed. The exact Easy Benchmarks page [Claude Opus 5.6](https://easy-benchmarks.com/models/claude-opus-5-6) returned Model Not Found. No non-Coding metric or sibling score was copied.

### Claude Sonnet 5.6 — Anthropic

- **Release date:** `2026-12-21`, shared maker announcement date.
- **Maker source:** [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6).
- **Identity/aliases:** `Claude Sonnet 5.6`; `claude-sonnet-5-6`.
- **Scope:** `base`; generally available coding/analysis/agentic model. It remains a separate named row rather than inheriting Opus's metrics.
- **Exact Coding Index:** `codingIndex: null`. The exact AA page [Claude Sonnet 5.6](https://artificialanalysis.ai/models/claude-sonnet-5-6) returned 200 and reports Intelligence Index **59 / Max, Default Fallback**. Following the repository's existing Anthropic `max with fallback` convention, this is stored separately as `intelligenceIndex: 59`; it is not a Coding Index value. No exact dashboard Coding Index field was exposed. The exact Easy Benchmarks page [Claude Sonnet 5.6](https://easy-benchmarks.com/models/claude-sonnet-5-6) returned Model Not Found.

### GPT-6.2 Cyber — OpenAI

- **Release date:** `2026-12-21`, explicit in OpenAI's official article.
- **Maker source:** [Introducing GPT-6.2 Cyber and cyber-critical models in Daybreak](https://openai.com/index/introducing-gpt-6-2-cyber/).
- **Identity/aliases:** `GPT-6.2 Cyber`; `gpt-6.2-cyber`.
- **Scope:** `specialized-base`; distinct cybersecurity model for exploit discovery, binary/firmware analysis, patching, code, and authorized long-running agentic work. Select-customer availability is a governance restriction, not a preview-only configuration under the same policy used for the tracked GPT-6 Cyber and Gemini Titanium specialized lines.
- **Exact Coding Index:** `codingIndex: null`. The exact candidate AA URL [GPT-6.2 Cyber](https://artificialanalysis.ai/models/gpt-6-2-cyber) returned 404 and the fetched AA leaderboard contained no exact row. ExploitBench, ExploitGym, and OpenAI security results are not Artificial Analysis Coding Index values.

### Kimi K3.2 Flash — Moonshot.ai

- **Release date:** `2026-12-22`, from the official page's `datePublished` and visible article date.
- **Maker source:** [Meet Kimi K3.2 Flash](https://www.kimi.ai/blog/kimi-k3-2-flash).
- **Identity/aliases:** `Kimi K3.2 Flash`; `kimi-k3.2-flash`; `kimi-k3-2-flash`.
- **Scope:** `base`; distinct named Flash line for coding, reasoning, and agentic tasks. It is available in Kimi Work, Kimi Code, Kimi.ai, and the app; API/weights are announced for the coming weeks. The maker's Flash naming does not make it a disallowed mini/nano/lite tier.
- **Exact Coding Index:** `codingIndex: null`. The exact AA page [Kimi K3.2 Flash](https://artificialanalysis.ai/models/kimi-k3-2-flash) returned 200 and reports Intelligence Index **43 / max**, stored separately as `intelligenceIndex: 43` / `max`; it exposes no exact dashboard Coding Index field. Its FAQ says December 21, 2026, while the maker page has an explicit `datePublished: 2026-12-22` and says the model is available that day. The maker source controls `releaseDate` under the repository's maker-source precedence, and this is recorded as date-source drift rather than silently ignored. The exact Easy Benchmarks page [Kimi K3.2 Flash](https://easy-benchmarks.com/models/kimi-k3-2-flash) returned Model Not Found. No maker score or Intelligence Index value was copied into the Coding Index fields.

## Alias, family, snapshot, and score decisions

- The two Anthropic names are separate maker model lines in one announcement and remain separate rows. No family-best score was copied between them.
- GPT-6.2 Cyber is a substantive named specialized model, not a GPT-6.2 Astra configuration, Daybreak product feature, or API alias; no Astra score was copied.
- Kimi K3.2 Flash is separate from Kimi K3.1 Pro and Kimi K3; no sibling score was copied.
- All new rows have `codingIndex: null` and no `scoreSourceUrl`. Three rows also store separately sourced `intelligenceIndex` values (`65/max with fallback`, `59/max with fallback`, and `43/max`); none is used as a Coding Index substitute.
- The exact maker pages and model-specific queries for Anthropic, OpenAI, and Moonshot were added to `scripts/provider-release-sources.json` so future bounded sweeps retain these discovered official surfaces. No qualifying lab outside the configured provider set was found.

## Verification before publication

- **Provider checklist:** final `node scripts/check-provider-releases.mjs --markdown` emitted **34 headings** (32 configured providers plus 2 explicit missing labs), included the explicit missing-lab section, and naturally advanced its final default `since` to `2026-12-22` after the new rows were added.
- **Dataset invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-22` passed: **208 rows**, **208 unique models**, newest `2026-12-22`, **32 configured providers**, **2 missing labs**, **34 checklist headings**, **415 URL union**, 0 invariant errors. The bounded URL smoke ceiling was raised from 409 to 500 to accommodate the new unique source URLs while remaining finite.
- **Tests:** `npm test` passed **139/139**.
- **Diff hygiene:** `git diff --check` passed.
- **Bounded HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-22 --http` checked **415 URLs**: **302 HTTP 2xx** and **113 non-2xx/network results** in this network-variable snapshot. It exited non-zero because 11 required URLs had transient `fetch failed` errors, alongside known 403/404 stale or blocked endpoints. This is recorded as an environment/reachability limitation; the decisive new maker and exact AA URLs were independently fetched through direct extraction/HTTP and the three reachable AA URLs are in the required URL list.
- **Cache key/imports:** `20261222a` is present in `index.html` and the `src/app.js` imports for `modelData.js` and `dashboardLogic.js`; the prior `20261221a` key is absent from the HTML/app shell.
- **Intended tracked paths:** `src/modelData.js`, `src/app.js`, `index.html`, `tests/modelData.test.js`, `tests/staticAssets.test.js`, `scripts/verify-model-refresh.mjs`, `scripts/provider-release-sources.json`, and this ledger. The pre-existing untracked `screenshots/baseline-local.png` remains untouched and out of scope.

This ledger distinguishes primary maker evidence, dynamic benchmark discovery, exact metric/configuration limits, scope exclusions, aliases, and source-reachability limitations. It does not claim direct benchmark verification beyond the pages and data actually retrieved.
