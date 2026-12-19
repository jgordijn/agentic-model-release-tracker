# Model-release audit — 2026-12-19

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is explicitly authorized to publish directly to `origin/main`; no PR is created.
- **Run timestamp:** `2026-12-19T06:00:57Z` (`07:00:57 Europe/Amsterdam`).
- **Initial working tree:** `main...origin/main`; the only pre-existing change was the allowed untracked `screenshots/baseline-local.png`. There were no unrelated tracked changes. No pre-existing file was reset, stashed, removed, or overwritten.
- **Baseline data commit:** `38bf8d394f6b707047e026956bd96e77e7fb6b6c`, `feat(data): add December 15-16 agentic model releases`, `2026-12-17T06:31:06Z`.
- **Baseline dataset:** 201 unique rows; newest tracked release `2026-12-16` (`Gemini Titanium`).
- **Research boundary:** inclusive from the baseline newest `releaseDate` (`2026-12-16`) through the cutoff `2026-12-19` in Europe/Amsterdam. The initial required checklist command ran before external research and emitted 32 configured providers plus 2 explicit missing labs (34 entries). The final checklist was rerun after the source-config changes; its default `since` naturally advanced to `2026-12-18` because the dataset now contains December 18 rows. No research candidate dated December 16 or 17 was omitted because of that final generator boundary.
- **Final dataset:** 203 unique rows; newest release `2026-12-18` (`Gemini Helium` and `Muse Glimmer 1.5`).

## Inclusion and score policy

- Include only a base model or a clearly distinguished specialized-base model relevant to programming or agentic work.
- Exclude product features, partner/provider integrations, preview-only models/configurations, mini/nano/lite tiers, modality-only releases, quantizations, checkpoints, pure snapshots, rolling aliases, serving/price variants, and adapter-only revisions.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model and effort/configuration. Intelligence Index, Decision Index, Agentic Index, FrontierCode, Terminal-Bench, SWE-bench, maker scores, and other metrics are not substitutes.
- No existing score was changed. Both new rows retain `codingIndex: null`; no sibling or family score was copied.
- The new rows deliberately do not add Artificial Analysis Intelligence Index values. The exact Artificial Analysis model pages for both new rows were fetched and exposed Intelligence Index material but no exact dashboard Coding Index field.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before research using the baseline dataset and reran it after the provider-source additions. The final configuration emits all 32 configured providers and both explicit missing labs exactly once.
2. Used one bounded discovery search pass per configured provider/missing lab, plus narrow exact follow-ups for newly surfaced candidates. Search snippets were discovery leads only; maker pages, official model cards, official registries, and official GitHub/Hugging Face organization pages controlled final scope and dates.
3. Fetched the decisive new maker sources directly:
   - [Google — Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) dated December 18, 2026; the [Gemini Helium API page](https://aistudio.google.com/docs/models/gemini-helium) confirms the stable model ID and agent/tool capabilities.
   - [Meta — Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5); Meta's official research index lists the article as December 18, 2026, and the [official HF model card](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B) confirms the canonical 30B checkpoint, agentic/coding scope, and packaging variants.
4. Fetched the exact AA model pages [Gemini Helium](https://artificialanalysis.ai/models/gemini-helium) and [Muse Glimmer 1.5](https://artificialanalysis.ai/models/muse-glimmer-1-5). Both pages expose Intelligence Index content and no exact dashboard Coding Index field. No mirror-derived score, screenshot-only evidence, or non-Coding metric was stored.
5. Fetched the live [Artificial Analysis model leaderboard](https://artificialanalysis.ai/leaderboards/models) for bounded discovery. It independently exposed the two new families, plus non-qualifying discovery leads such as Mistral 5 Flash, Mistral 5 Nano, ERNIE 5.5 Flash Preview, and Solar Mini 4.5. The leaderboard is discovery/benchmark evidence, not a maker release source and not an exact Coding Index source for the new rows.
6. Direct shell HTTP smoke was executed over the full 407-URL union. It returned **303 HTTP 2xx**, **104 non-2xx/network results**, and exit status 1 because the concurrent shell fetch encountered transient DNS/network failures for several required URLs and known 403/404 endpoints. The new Google maker page and both exact AA pages were independently fetched through the working direct-page extractor; the Meta maker page was also independently fetched and its official index date was read. The bounded smoke's actual status counts and limitations are retained rather than repeated indefinitely.

## Provider coverage and decisions

Every configured provider and explicit missing lab has an explicit add/skip decision. No provider had an unresolved **qualifying** model row. Network-blocked or sparse surfaces are identified as evidence limits, not treated as proof that no release exists.

| Provider / lab | Official surfaces checked | Decision and reason |
|---|---|---|
| OpenAI | [News](https://openai.com/news/), [index](https://openai.com/index/), [API models](https://platform.openai.com/docs/models), exact GPT-Live-1.2 page | **Skip.** GPT-Live-1.2 (December 18) is a voice/full-duplex video model and modality-focused product release; it is not a programming/agentic base line under the dashboard scope. ChatGPT Intelligent UI and related December 18 material are product features. |
| Anthropic | [Newsroom](https://www.anthropic.com/news), [model docs](https://docs.anthropic.com/en/docs/about-claude/models), exact [Claude Conjectures](https://www.anthropic.com/conjectures) page | **Skip.** December 17 Claude Conjectures is a research/catalog and grant announcement, not a new model. No post-boundary qualifying Claude model was verified. |
| Google | [Gemini archive](https://blog.google/innovation-and-ai/models-and-research/gemini-models/), [developer tools](https://blog.google/innovation-and-ai/technology/developers-tools/), [API models](https://ai.google.dev/gemini-api/docs/models), exact [Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) page | **Add `Gemini Helium` (`2026-12-18`).** It is a distinct stable model for coding, parallel subagents, debugging, multi-step engineering, and tool-heavy agentic work. Gemini Live/Transcribe releases remain modality-only. The exact Helium source surface and query were added to `provider-release-sources.json`. |
| Meta | [Research index](https://research.meta.ai/blog/), [Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5), [HF organization](https://huggingface.co/meta-models), developer-model surfaces | **Add `Muse Glimmer 1.5` (`2026-12-18`).** It is a distinct 30B local agentic/coding base model. Muse Video 2 and Muse Image 2 remain modality-only; quantized, assistant, GGUF, ExecuTorch, and drafter artifacts are not separate rows. The exact Glimmer source surface and query were added to `provider-release-sources.json`. |
| OpenBMB | [HF organization](https://huggingface.co/OpenBMB), [MiniCPM GitHub](https://github.com/OpenBMB/MiniCPM), [MiniCPM5 card](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B) | **Skip.** Current activity is MiniCPM5 packaging, checkpoint, and discussion activity; the latest qualifying MiniCPM5 release is already tracked from December 3. |
| Apodex | [home](https://www.apodex.com/), [blog](https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work), [API](https://www.apodex.com/api) | **Skip with evidence limit.** No newer dated model article was verified. Direct shell fetches were intermittent, while the official homepage/blog surfaces exposed no post-boundary model release. |
| xAI | [news](https://x.ai/news), [model docs](https://docs.x.ai/developers/models) | **Skip with evidence limit.** The official archive and docs still expose Grok 4.7 as current; no post-boundary model was verified. |
| Cursor | [blog](https://cursor.com/blog) and Composer pages | **Skip.** Current activity is product/editor, agent SDK, harness, or integration work; no new Cursor-owned model line. |
| Mistral | [news](https://mistral.ai/news), [model overview](https://docs.mistral.ai/getting-started/models/models_overview/), exact [Mistral 5](https://mistral.ai/news/mistral-5/) page | **Skip.** Mistral 5 Nano and Mistral 5 Flash were explicitly released as public previews on December 17. Preview-only releases are excluded; Nano is also a disallowed tier. No qualifying non-preview model was added. |
| Alibaba | [Qwen blog](https://qwen.ai/blog), [Qwen Cloud models](https://www.qwencloud.com/models), [Qwen HF card](https://huggingface.co/Qwen/Qwen4-35B-A3B) | **Skip.** No post-boundary qualifying release was verified; Qwen4 Max and Qwen3.8-Flash remain already tracked. Image/video/audio entries and serving/architecture variants are excluded. |
| ByteDance Seed | [Ark release announcement](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement), [model list](https://ark.volcengine.com/region:cn-beijing/docs/model-list), [deep-thinking docs](https://ark.volcengine.com/region:cn-beijing/docs/deep-thinking) | **Skip new row.** The December 18/19 pages contain the existing `doubao-seed-evolving` rolling update, existing December 15 Seed/Coze releases, Seedance video, and invited-test Seed World. Rolling updates, preview/world models, and modality-only releases are excluded. |
| Tencent | [UI-Mate](https://ui-mate.github.io/), [HF organization](https://huggingface.co/tencent), Tencent Cloud/Hunyuan docs and existing Hy4 surfaces | **Skip.** Recent datasets, packaging, and GUI/media activity produced no new qualifying base line after December 16. |
| China Mobile | [10086 news](https://www.10086.cn/aboutus/news/), [Jiutian](https://jiutian.10086.cn/), [ModelScope JT card](https://www.modelscope.cn/models/ChinaMobile/JT-4.1-Flash-236B-A21B) | **Skip with evidence limit.** No newer qualifying model was verified; Jiutian/shell access was unstable. |
| DeepSeek | [API news](https://api-docs.deepseek.com/news/), [transparency center](https://www.deepseek.com/en/transparency/), existing 1214 notice and official registry surfaces | **Skip.** `DeepSeek V4.1 Flash 1214` is already in the baseline. No later model release was verified; price/serving variants remain excluded. |
| Moonshot.ai | [Kimi blog](https://www.kimi.ai/blog/), [platform changelog](https://platform.moonshot.ai/blog/posts/changelog), [model docs](https://platform.kimi.ai/docs/models), official X surface | **Skip with evidence limit.** No post-boundary Kimi family was exposed. |
| MiniMax | [news](https://www.minimax.io/news), [blog](https://www.minimax.io/blog), exact [M4](https://www.minimax.io/blog/m4) page | **Skip.** M4 remains the latest qualifying line; no later model release was verified. |
| Z.ai | [release notes](https://docs.z.ai/release-notes/new-released), [GLM-5.4 docs](https://docs.z.ai/guides/llm/glm-5.4), blog root | **Skip with evidence limit.** GLM-5.4 remains current; no later qualifying release was verified. |
| Xiaomi | [GitHub](https://github.com/XiaomiMiMo), [HF organization](https://huggingface.co/XiaomiMiMo), [MiMo site](https://mimo.xiaomi.com/mimo-v2-6) | **Skip.** No post-boundary qualifying MiMo release. |
| NVIDIA | [Build](https://build.nvidia.com/nvidia), [NVIDIA HF organization](https://huggingface.co/nvidia), existing Nemotron cards | **Skip.** No new post-boundary qualifying Nemotron line; existing Decision 8B is December 15. |
| IFM | [K2](https://ifm.ai/k2/), [Jais 3 press release](https://ifm.ai/jais3/press-release/), docs, HF collection | **Skip with evidence limit.** No post-boundary model; several IFM pages remain Cloudflare-blocked in the shell smoke. |
| Agnes AI | [Agnes 3.0 Flash docs](https://www.agnes-ai.com/zh-Hans/docs/agnes-30-flash), [HF organization](https://huggingface.co/Agnes-AI), platform/GitHub surfaces | **Skip with evidence limit.** No later qualifying model; current HF activity is older model/video activity or packaging. |
| InclusionAI | [model catalog](https://www.inclusion-ai.org/model), [HF organization](https://huggingface.co/inclusionAI), Ant Ling developer surfaces and existing Ling cards | **Skip.** No post-boundary qualifying Ling/Ring family; current changes are existing-family updates, datasets, or packaging. |
| Inception | [home](https://inceptionlabs.ai/), [models](https://inceptionlabs.ai/models), [blog](https://inceptionlabs.ai/blog), docs | **Skip.** Mercury 3 remains current; Mercury Voice/Decide are separate modality/decision products and no later qualifying language model was verified. |
| IBM Granite | [IBM Granite Research](https://research.ibm.com/blog/introducing-granite-4-2), [HF organization](https://huggingface.co/ibm-granite), exact [Granite Switch 4.1.2 article](https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2) and cards | **Skip.** Granite Switch 4.1.2 is a December 17 revision of the existing Granite 4.1 checkpoint with adapters, routing, RAG helpers, and speech; it is not a distinct new base model line. Its Decision Index is not the dashboard Coding Index. |
| LongCat | [home](https://longcat.ai/), [LongCat 2.5](https://longcat.ai/blog/longcat-2.5), HF/GitHub organization surfaces | **Skip.** LongCat 2.5 remains the latest qualifying line (`2026-11-01`). |
| Thinking Machines | [home](https://thinkingmachines.ai/), [HF organization](https://huggingface.co/thinkingmachines), Inkling pages | **Skip.** Current Inkling 2 Mini/Base activity is a disallowed mini/base-checkpoint path; no new qualifying base line. |
| Arcee AI | [home](https://arcee.ai/), [HF organization](https://huggingface.co/arcee-ai), Trinity pages | **Skip.** No post-boundary release; Trinity preview/tier variants remain collapsed or excluded. |
| Celeris | [blog](https://celeris.ai/blog), [Celeris-1 Magnus](https://celeris.ai/celeris-1-magnus) | **Skip.** December 18 activity is a SambaNova partnership, not a new model; the latest model remains Celeris-1 Magnus. |
| StepFun | [home](https://www.stepfun.com/), [Step 5](https://www.stepfun.com/step-5), docs, HF organization | **Skip.** Step 5 remains current; no post-boundary qualifying model. |
| Amazon | [AWS What's New](https://aws.amazon.com/about-aws/whats-new/), [Amazon Science RSS](https://www.amazon.science/index.rss), [Amazon-FMR HF](https://huggingface.co/Amazon-FMR), [Ergo announcement](https://www.aboutamazon.com/amazon-ergo), Bedrock card | **Skip.** Ergo remains the latest qualifying model (`2026-12-01`); later material was research or platform documentation, not a new model. |
| Nanbeige | [HF organization](https://huggingface.co/Nanbeige), [Nanbeige4.3-3B card](https://huggingface.co/Nanbeige/Nanbeige4.3-3B), GitHub/ModelScope/X surfaces | **Skip.** Only fixes, quantizations, and serving artifacts appeared after the already tracked December 8 release. |
| Microsoft | [Microsoft AI](https://microsoft.ai/), models/blog surfaces, [Foundry catalog](https://ai.azure.com/catalog/models/mai-code-2-1) | **Skip.** December activity is speech/product material; MAI Code 2.1 remains the latest qualifying programming line. |
| Cohere *(explicit missing lab)* | [blog](https://cohere.com/blog), [release notes](https://docs.cohere.com/changelog), [HF organization](https://huggingface.co/CohereLabs), exact North Code and Parse 5.1 pages | **Skip.** North Code (December 17) is an enterprise coding platform/harness, not a base model; Parse 5.1 is a document parser. No in-window programming/agentic base model was found. |
| AI21 Labs *(explicit missing lab)* | [blog](https://www.ai21.com/blog), Studio surface, exact AA [Jamba Reasoning 3B](https://artificialanalysis.ai/models/jamba-reasoning-3b) page | **Skip.** Jamba Reasoning 3B was released October 8, 2025; December posts are the AI21 Platform and Harness Optimizer products, not a new base model. |

## Added rows and exact provenance

### Gemini Helium — Google

- **Release date:** `2026-12-18`, explicit in the official Google announcement.
- **Maker source:** [Google DeepMind announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/); the [AI Studio model page](https://aistudio.google.com/docs/models/gemini-helium) confirms `gemini-helium`, 1M context, code execution, computer use, function calling, tool retrieval, and stable availability.
- **Identity/aliases:** display `Gemini Helium`; model ID `gemini-helium`.
- **Scope:** base model for high-volume workloads, parallel subagents, coding, debugging, repository work, and multi-step agentic execution.
- **Score:** `codingIndex: null`. Exact AA URL [Gemini Helium](https://artificialanalysis.ai/models/gemini-helium) was fetched; it exposes Intelligence Index material and no exact dashboard Coding Index field. No effort/configuration was selected and no Intelligence Index, maker benchmark, or unrelated evaluation was copied.

### Muse Glimmer 1.5 — Meta

- **Release date:** `2026-12-18`, listed on Meta's official research index for the [Muse Glimmer 1.5 announcement](https://research.meta.ai/blog/muse-glimmer-1-5); the article says the model is available now.
- **Maker source:** [Meta Research announcement](https://research.meta.ai/blog/muse-glimmer-1-5); the [official HF model card](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B) confirms the full-precision 30B checkpoint and agentic/coding scope.
- **Identity/aliases:** display `Muse Glimmer 1.5`; `Muse-Glimmer-1.5-30B`; `muse-glimmer-1.5`.
- **Scope:** distinct base model for local agentic and coding work, long-horizon tool use, multimodal understanding, and consumer-GPU deployment. Quantized, assistant, GGUF, ExecuTorch, and DFlash-2 artifacts are not separate rows.
- **Score:** `codingIndex: null`. Exact AA URL [Muse Glimmer 1.5](https://artificialanalysis.ai/models/muse-glimmer-1-5) was fetched; it exposes Intelligence Index material and no exact dashboard Coding Index field. No effort/configuration was selected and no Intelligence Index, maker benchmark, or unrelated evaluation was copied.

## Explicit skips and dynamic-leaderboard discovery leads

- **OpenAI GPT-Live-1.2:** December 18 voice/full-duplex video model; modality-focused and excluded.
- **Mistral 5 Nano / Flash:** December 17 announcement explicitly calls both public previews; excluded under the strict preview-only rule, with Nano also excluded as a disallowed tier.
- **IBM Granite Switch 4.1.2:** a revision of Granite 4.1 with adapters and MCP/RAG/routing helpers, not a new base model; the official page's Decision Index is not Coding Index.
- **Cohere North Code:** product/platform and harness announcement, not a named base model release.
- **ByteDance `doubao-seed-evolving`:** rolling model update under one stable ID, not a new release row; Seed World is invited-test preview and Seedance is video-only.
- **Artificial Analysis discovery leads outside the configured provider set:** ERNIE 5.5 Flash **Preview** was excluded as preview-only; Upstage Solar Mini 4.5 was excluded as a Mini tier; KwaiKAT KAT Coder Pro V2 was released March 27, 2026 and is outside the window. These did not qualify for a new provider configuration.
- The live AA page also exposed names such as Quasar 438B, LFM2 24B A2B, and Qwen3 Coder Next. They remained discovery leads only: no in-window maker release source was independently verified in this bounded run, so no row or provider was added. This is an evidence limit, not a claim that those labs have no future releases.

## Score and snapshot audit

- No existing `codingIndex` or `scoreSourceUrl` changed.
- New rows have no exact Coding Index values. The exact AA pages were fetched on `2026-12-19`; both exposed only Intelligence Index content in the retrieved page and did not expose a dashboard Coding Index field.
- No mirror, screenshot, dated Coding Index snapshot, sibling score, family score, Intelligence Index, Decision Index, Agentic Index, SWE-bench, Terminal-Bench, or maker score was used as a substitute.
- No benchmark effort/configuration was selected for either new row because no exact Coding Index row was verifiable.

## Verification before publication

- **Dataset invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-19` passed: **203 rows**, **203 unique models**, newest `2026-12-18`, **32 configured providers**, **2 missing labs**, **34 checklist headings**, **407 URL union**, 0 invariant errors.
- **Provider checklist:** final `node scripts/check-provider-releases.mjs --markdown` emitted all 32 configured provider headings and both explicit missing-lab headings exactly once.
- **Tests:** `npm test` passed **137/137**.
- **Diff hygiene:** `git diff --check` passed.
- **Cache key:** `20261219a` is present in `index.html` and the `src/app.js` imports for `modelData.js` and `dashboardLogic.js`.
- **Bounded HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-19 --http` checked **407 URLs**: **303 HTTP 2xx**, **104 non-2xx/network results**. Known limitations include HTTP 404s for stale configured endpoints, HTTP 403s for IFM, and transient shell DNS/fetch failures affecting several required official surfaces. The newly added Google maker URL and both exact AA URLs were independently fetched through the working direct-page extractor; the Meta maker page was independently fetched and dated through Meta's official research index. The smoke's exit status was 1 because the concurrent shell path could not re-fetch some required URLs; this is recorded as an environment/network limitation rather than silently converted into a pass.
- **Intended tracked paths:** `src/modelData.js`, `scripts/provider-release-sources.json`, `scripts/verify-model-refresh.mjs`, `index.html`, `src/app.js`, `tests/modelData.test.js`, `tests/staticAssets.test.js`, and this ledger. The pre-existing untracked `screenshots/baseline-local.png` remains untouched and out of scope.

This ledger distinguishes primary maker evidence, dynamic benchmark discovery, exact metric/configuration limits, scope exclusions, aliases, and source-reachability limitations. It does not claim direct verification beyond the pages and data actually retrieved.
