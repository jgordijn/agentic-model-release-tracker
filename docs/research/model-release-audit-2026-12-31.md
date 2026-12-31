# Model-release audit — 2026-12-31

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Run timestamp:** `2026-12-31T07:00:00+01:00` (Europe/Amsterdam).
- **Initial working tree:** `main...origin/main` at `8f75246365491ba08cc5f7e6c33140ab91684dc4` (`feat(data): refresh model releases through 2026-12-30`). The only pre-existing filesystem change was the allowed untracked `screenshots/baseline-local.png`. There were no unrelated tracked changes. Nothing was reset, stashed, deleted, or overwritten.
- **Remote baseline:** `git ls-remote origin refs/heads/main` returned `8f75246365491ba08cc5f7e6c33140ab91684dc4`; the local tracking ref was not used as a substitute.
- **Last data commit:** `8f75246` at `2026-12-30T06:28:15Z`. **Newest tracked release at baseline:** `MiniCPM-o 5.5`, `2026-12-29`. These are recorded separately.
- **Baseline dataset:** 218 unique rows; newest `releaseDate` `2026-12-29`.
- **Research boundary:** inclusive from the baseline newest release date (`2026-12-29`) through cutoff `2026-12-31` in Europe/Amsterdam.
- **Final dataset:** 219 unique rows; newest `releaseDate` `2026-12-30`. One qualifying release was added: `Xing4.1 Flash` (`2026-12-30`).

## Inclusion and score policy

- Include only a base model or a clearly distinguished specialized-base model relevant to programming or agentic work.
- Exclude product features, partner/provider integrations, preview-only models/configurations, mini/nano/lite tiers, modality-only releases, quantizations, draft/speculative checkpoints, pure snapshots, rolling aliases, serving/price variants, and adapter-only revisions.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model and effort/configuration. Intelligence Index, AA-Briefcase, FrontierCode, Terminal-Bench, SWE-bench, LiveCodeBench, maker scores, and other metrics are not substitutes.
- No existing `codingIndex` value changed during this audit. The new row retains `codingIndex: null` because no exact Artificial Analysis Coding Index row was verifiable.
- `Xing4.1 Flash` has a separately stored Artificial Analysis Intelligence Index value of `33` at the single/default effort level. This is not a Coding Index value and is not used as one.
- No sibling score was copied from `Xing4.1-Preview`, a base model, or any other Xing family row.

## Retrieval method and evidence limits

1. Read `AGENTS.md` and `README.md`, confirmed direct main-working-tree operation, and ran `node scripts/check-provider-releases.mjs --markdown` before external research using the baseline dataset. The baseline checklist emitted 35 headings (33 configured providers plus 2 explicit missing labs) beginning at `2026-12-29`.
2. Ran one bounded web-search discovery query for every baseline configured provider and explicit missing lab: 35 calls total. Every call returned an empty result set. No repeated broad sweep was used. After the Artificial Analysis catalog exposed a new creator, one additional narrow query for `Xing4.1 Flash` and China Telecom AI also returned no results.
3. Pivoted to direct extraction of configured official news/model surfaces, official GitHub repositories, Hugging Face/ModelScope registries, TeleAI, and the Artificial Analysis model-release catalog. Direct source content, not search snippets, controlled inclusion decisions.
4. Fetched the live Artificial Analysis release catalog at [`/models/releases`](https://artificialanalysis.ai/models/releases) and the model leaderboard at [`/leaderboards/models`](https://artificialanalysis.ai/leaderboards/models). The first current December catalog entry not represented in the baseline dataset was `Xing4.1-flash` from China Telecom AI. Other current December leads were already tracked or explicitly excluded: `dfs-flash1` (image-only), `Nex N3-Flash-Preview` (preview-only), `Beam 2.0 (Pre-RL Checkpoint)` (research checkpoint), Mistral 5 Nano/Flash (preview/size policy), and Solar Mini 4.5 (mini tier).
5. The qualifying new creator was absent from both the provider config and the explicit missing-lab list. China Telecom AI was added to `scripts/provider-release-sources.json` with official Hugging Face, GitHub, TeleAI, and ModelScope surfaces plus bounded search queries. The final checklist emits 36 headings (34 configured providers plus 2 explicit missing labs).
6. The exact maker evidence for the new row is the official [`XingChen-AGI/Xing4.1-Flash` model card](https://huggingface.co/XingChen-AGI/Xing4.1-Flash), which identifies China Telecom Artificial Intelligence Technology as the developer and describes a 285B-total/17B-active model for agentic coding and long-horizon tasks. The official HF model API reports `createdAt` `2026-12-30T07:27:12Z`; its `lastModified` `2026-12-31T03:50:29Z` was not used as a release date. The exact [`Artificial Analysis model page`](https://artificialanalysis.ai/models/xing4-1-flash) independently states release December 30, 2026 and reports Intelligence Index 33 for the one-effort/default row.
7. Exact Coding Index audit: the direct Artificial Analysis page exposed Intelligence Index content and no dashboard Coding Index field. [`Easy Benchmarks`](https://easy-benchmarks.com/models/xing4-1-flash) returned `Model Not Found`. The model card's Terminal-Bench, SWE-bench, AutomationBench, FrontierCode, and other scores were not substituted.
8. The bounded HTTP smoke checked 489 URLs: 445 HTTP 2xx and 44 non-2xx/network results. It exited non-zero because the required existing `https://www.ant-ling.com/en/` URL timed out in the concurrent Node fetch. The new maker/model URLs were individually retrieved successfully through the direct extractor in this run; the smoke limitation is retained rather than hidden. The remaining non-2xx results are known historical AA 404s for unmatched aliases, IFM 403s, X/Twitter/China Mobile DNS/fetch failures, and other previously documented provider reachability limits.

## Provider coverage and decisions

All 34 configured providers and both explicit missing labs received an explicit current-window decision. The listed surfaces are the official surfaces checked directly or through an official registry fallback.

### Configured providers

- **OpenAI** — Checked [OpenAI News](https://openai.com/news/) and [OpenAI Index](https://openai.com/index/). **Skip.** The newest model-related item exposed was the already tracked GPT-6.2 Cyber release; later December material was research, safety, company, or product content. No qualifying model after the baseline boundary was verified.
- **Anthropic** — Checked the [Anthropic newsroom](https://www.anthropic.com/news) and model overview. **Skip.** The newsroom page's December 31 top marker points to the already tracked Opus 5.6/Sonnet 5.6 announcement dated December 21; no later model release was exposed.
- **Google** — Checked the [Gemini models archive](https://blog.google/innovation-and-ai/models-and-research/gemini-models/) and [Gemini API model catalog](https://ai.google.dev/gemini-api/docs/models). **Skip.** Current activity is existing Gemini lines and product/modality material; no later qualifying programming/agentic base line was verified.
- **Meta** — Checked the [Meta AI blog](https://ai.meta.com/blog/), [Meta HF organization](https://huggingface.co/meta-models), and configured Muse release surfaces. **Skip.** Current activity is existing Muse packaging, assistant, and research content; no later Meta base-model release was verified.
- **OpenBMB** — Checked the [OpenBMB HF organization](https://huggingface.co/OpenBMB), [MiniCPM repository](https://github.com/OpenBMB/MiniCPM), [MiniCPM-o repository](https://github.com/OpenBMB/MiniCPM-o), and [MiniCPM-o 5.5 card](https://huggingface.co/openbmb/MiniCPM-o-5_5). **Skip.** MiniCPM-o 5.5, released December 29, is already tracked; no later qualifying OpenBMB release was verified.
- **Apodex** — Checked [Apodex 1.1](https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work), home, and API surfaces. **Skip.** Current material is product/workbench, Mini, or Deep Research content; Apodex 1.1 remains the latest qualifying model.
- **xAI** — Checked [xAI News](https://x.ai/news). **Skip with reachability limits.** Grok 4.7 remains the latest verified frontier model; later material is company, partnership, or integration content. The direct page was available through extraction, while concurrent HTTP returned 403/fetch failures.
- **Cursor** — Checked the [Cursor blog](https://cursor.com/blog). **Skip.** Current material is security, product, Agent SDK, and harness/integration activity; Cursor exposes no Cursor-owned base-model release.
- **Mistral** — Checked [Mistral News](https://mistral.ai/news) and [model documentation](https://docs.mistral.ai/getting-started/models/models_overview/). **Skip.** Mistral 5 Nano and Flash are December preview releases; Nano is also an excluded size tier. No later qualifying non-preview model was verified.
- **Alibaba** — Checked [Qwen blog](https://qwen.ai/blog), Qwen Cloud surfaces, and [Qwen HF organization](https://huggingface.co/Qwen). **Skip.** No later qualifying Qwen family release was verified; Qwen4 size/family variants are not copied into a second row.
- **ByteDance Seed** — Checked the [Ark model-release announcement](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement), model list, and deep-thinking docs. **Skip.** The December 29 table lists already tracked Seed 2.2 Turbo and Coze 2.2 Turbo, a rolling `doubao-seed-evolving` update, and video/world models; the latter are excluded.
- **Tencent** — Checked the [Tencent HF organization](https://huggingface.co/tencent), official repositories, and configured TokenHub surfaces. **Skip.** Current activity includes Joi C1 Avatar (image/video) and DSpine2 draft/speculative checkpoints; no later programming/agentic base release was verified.
- **China Mobile** — Checked [China Mobile news](https://www.10086.cn/aboutus/news/), Jiutian, and the configured ModelScope card. **Skip with reachability limits.** The December 31 item exposed in the news surface is a base-station monitoring notice, not a model release. No later qualifying model was verified.
- **China Telecom AI** — Checked the official [XingChen-AGI HF organization](https://huggingface.co/XingChen-AGI), exact [Xing4.1-Flash model card](https://huggingface.co/XingChen-AGI/Xing4.1-Flash), [XingChen-AGI GitHub organization](https://github.com/XingChen-AGI), [TeleAI](https://www.teleai.com.cn/), the [TeleAI Xing model product surface](https://www.teleai.com.cn/product/Xing4-1-Preview), and [ModelScope organization](https://modelscope.cn/organization/XingChen-AGI). **Add `Xing4.1 Flash`.** The final open-weight model card is a distinct substantive iteration for agentic coding and long-horizon tasks, not the earlier Xing4.1-Preview hosted product, a preview-only configuration, quantization, or alias. Release date is `2026-12-30` from the official HF `createdAt` fallback, corroborated by the exact AA model page. Exact Coding Index remains unknown; AA Intelligence Index 33/default is stored separately.
- **DeepSeek** — Checked the configured [DeepSeek API news surface](https://api-docs.deepseek.com/news/), Ark references, and existing registry evidence. **Skip with evidence limit.** The configured API news root returned 404; DeepSeek V4.1 Flash 1214 remains the latest verified qualifying release, and no later model was exposed by the direct catalog or alternate official surfaces.
- **Moonshot.ai** — Checked the [Kimi platform changelog](https://platform.moonshot.ai/blog/posts/changelog), Kimi blog/platform references, and Ark's current model-release table. **Skip with evidence limit.** Kimi K3.2 Flash remains latest; no later model was verified.
- **MiniMax** — Checked [MiniMax News](https://www.minimax.io/news) and blog surfaces. **Skip.** MiniMax M4 from December 4 remains latest; current material is product/research/company content.
- **Z.ai** — Checked [Z.AI release notes](https://docs.z.ai/release-notes/new-released), GLM documentation, and the AA catalog. **Skip with reachability limits.** GLM-5.4 is already tracked; no later qualifying model was verified.
- **Xiaomi** — Checked the [Xiaomi MiMo GitHub organization](https://github.com/XiaomiMiMo), including the repository activity updated December 29. **Skip.** Current activity is MiMo-Code/harness and repository work; no new qualifying base model was verified.
- **NVIDIA** — Checked [NVIDIA HF](https://huggingface.co/nvidia), [NVIDIA Build](https://build.nvidia.com/nvidia), and Nemotron research surfaces. **Skip.** Recent activity is Dory packaging/discussions, retrieval, speech, decision, and other non-qualifying work; Dory 2.0 and Cascade-3 are already tracked.
- **IFM** — Checked [K2 Horizon](https://ifm.ai/k2/), the K2 press release/docs, and Jais 3 surfaces. **Skip with reachability limits.** K2 Horizon remains the latest qualifying IFM model; no later model was verified. Several IFM pages returned 403 in the HTTP smoke.
- **Agnes AI** — Checked the configured Agnes home/docs, including [Agnes 3.0 Pro](https://www.agnes-ai.com/zh-Hans/docs/agnes-30-pro), plus official model references. **Skip with evidence limit.** Agnes 3.0 Pro from December 3 is already tracked; the home page was blocked to the extractor and no later qualifying model was verified.
- **InclusionAI** — Checked the [InclusionAI HF organization](https://huggingface.co/inclusionAI), Uni-Merge project/GitHub/model cards, Ling surfaces, and current HF activity. **Skip.** New activity included `SingGuard-RSI-4B` (a safety guardrail), `LLaDA3.0-Air-Preview` (preview-only), `LLaDA3.0-Live`/GUFF (speech/full-duplex modality), `MergeBench-VL` (benchmark suite), and `Uni-Merge-Qwen3.5-9B-Embodied-9in1` (embodied/spatial perception model); none qualifies as a new programming/agentic base line under the strict scope. Existing Ling and Uni-Merge rows remain unchanged.
- **Inception** — Checked [Inception blog/home](https://inceptionlabs.ai/blog), models, and docs. **Skip.** Mercury 3 remains latest; no later qualifying base model was verified.
- **IBM Granite** — Checked [Granite 4.2 announcement](https://research.ibm.com/blog/introducing-granite-4-2), Granite HF, and current IBM Research articles. **Skip.** Later activity is Granite Switch, speech, embedding, document, or packaging content; no new qualifying programming base line.
- **LongCat** — Checked [LongCat home](https://longcat.ai/), [LongCat HF organization](https://huggingface.co/meituan-longcat), and current research. **Skip.** LongCat 2.5 remains the latest language base release; later material is research/infrastructure.
- **Thinking Machines** — Checked home, HF organization, and Inkling surfaces. **Skip.** Current AA/HF leads such as Inkling Interaction are modality/interaction material; the recent `TML-d24` research checkpoints are not final user-facing model releases. Inkling 2 Small remains latest qualifying line.
- **Arcee AI** — Checked [Arcee home](https://arcee.ai/), Trinity, and HF organization. **Skip.** Current Trinity rows are preview/size variants and predate the boundary; no qualifying new base line was verified.
- **Celeris** — Checked the [Celeris blog](https://celeris.ai/blog). **Skip.** December 18 is a partnership announcement; the latest model lines are older decision/diffusion models and do not add a new programming/agentic base release.
- **StepFun** — Checked [StepFun home](https://www.stepfun.com/), Step 5, docs, and HF. **Skip.** Step 5 remains latest; current audio and preview surfaces are excluded.
- **Subquadratic** — Checked [Subquadratic News](https://subquadratic.ai/news). **Skip.** SubQ Savant 1.5 from December 21 is already tracked; December 17 rate-limit material is not a model release.
- **Amazon** — Checked [AWS What's New](https://aws.amazon.com/about-aws/whats-new/), Amazon Science RSS, FMR HF, and Ergo sources. **Skip.** Amazon Ergo remains latest; current material is research/product/integration content.
- **Nanbeige** — Checked [Nanbeige HF](https://huggingface.co/Nanbeige), ModelScope, and model-card activity. **Skip.** Current activity is bugfixes and FP8/INT/GGUF packaging for Nanbeige4.3-3B.
- **Microsoft** — Checked [Microsoft AI blog](https://microsoft.ai/blog/) and configured MAI Code surfaces; the blog was anti-bot blocked, so the AA catalog and configured catalog evidence were also checked. **Skip with evidence limit.** MAI Code 2.1 is already tracked and no later qualifying Microsoft model was verified.

### Explicitly missing labs

- **Cohere** — Checked [Cohere Blog](https://cohere.com/blog), release/product surfaces, and [CohereLabs HF](https://huggingface.co/CohereLabs). **Skip.** North Code from December 17 is a coding product/platform, not a new base model; no current-window general programming/agentic base release was verified.
- **AI21 Labs** — Checked the configured [AI21 blog](https://www.ai21.com/blog) and Studio surface; extraction was blocked. **Skip with evidence limit.** No public current-window programming/agentic base model was verified through accessible evidence.

## Added row and exact provenance

### Xing4.1 Flash — China Telecom AI

- **Decision:** add, release date `2026-12-30`.
- **Canonical model:** `Xing4.1 Flash`; exact maker/registry identity `XingChen-AGI/Xing4.1-Flash`; AA label `Xing4.1-flash`.
- **Release date:** `2026-12-30`, from the official HF model API `createdAt` marker `2026-12-30T07:27:12Z`, used as the public-availability fallback because no separately dated maker announcement was exposed. The exact AA model page independently says released December 30, 2026. The HF `lastModified` marker (`2026-12-31T03:50:29Z`) was explicitly not treated as the release date.
- **Scope:** `base`; a distinct 285B-total/17B-active sparse-MoE model for agentic coding and long-horizon complex agent tasks, with native 1M context, tool calling, and compatibility with mainstream agent harnesses. The model card documents substantive MLA + DSA + IndexShare architecture, coding/agent trajectory vocabulary, and Ascend 910C/MindSpore co-design. It is not the earlier Xing4.1-Preview, a preview-only configuration, quantization, snapshot, alias, or modality-only release.
- **Maker sources:** [exact official HF model card](https://huggingface.co/XingChen-AGI/Xing4.1-Flash), [official XingChen-AGI organization](https://huggingface.co/XingChen-AGI), [official GitHub organization](https://github.com/XingChen-AGI), [TeleAI](https://www.teleai.com.cn/), and [ModelScope organization](https://modelscope.cn/organization/XingChen-AGI).
- **Aliases checked:** `Xing4.1-Flash`, `Xing4.1-flash`, `XingChen-AGI/Xing4.1-Flash`. `Xing4.1-Preview` was checked separately and retained as an earlier distinct model/product identity, not treated as an alias.
- **Exact Artificial Analysis Coding Index:** `null`/unknown. The exact [AA model page](https://artificialanalysis.ai/models/xing4-1-flash) exposed Intelligence Index content but no exact Coding Index field. [Easy Benchmarks](https://easy-benchmarks.com/models/xing4-1-flash) returned `Model Not Found`. Terminal-Bench, SWE-bench, AutomationBench, FrontierCode, and maker metrics were not substituted.
- **Separate Intelligence Index:** `33`, configuration `default`/single effort level, source [`https://artificialanalysis.ai/models/xing4-1-flash`](https://artificialanalysis.ai/models/xing4-1-flash). This value remains separate from `codingIndex`.
- **Retrieval date:** `2026-12-31`.

## Explicit exclusions and unresolved evidence

- **Mistral 5 Nano/Flash:** current AA/catalog leads are December preview releases; Nano is also a disallowed size tier. No row added.
- **Tencent Joi C1 Avatar:** image-to-video/talking-avatar modality model; excluded.
- **Tencent DSpine2:** speculative draft model; excluded.
- **InclusionAI SingGuard-RSI-4B:** safety guardrail built on Qwen3.5-4B; not a programming/agentic base model line.
- **InclusionAI LLaDA3.0-Air-Preview:** explicit preview-only model; excluded.
- **InclusionAI LLaDA3.0-Live/GUFF:** speech/full-duplex modality release; excluded.
- **InclusionAI Uni-Merge-Qwen3.5-9B-Embodied-9in1:** embodied/spatial perception merge, not a programming/agentic base line under the current scope.
- **Thinking Machines Inkling Interaction:** multimodal interaction model; no maker evidence established a qualifying programming/agentic base release in the window.
- **Xing4.1 Flash Coding score:** exact Coding Index unknown; Intelligence Index and all maker/other benchmark values were kept separate.
- **Search evidence limit:** all 35 baseline bounded web-search calls plus one narrow Xing follow-up returned empty results. Direct official surfaces controlled discovery.
- **Source reachability limits:** DeepSeek root 404, IFM 403s, X/Twitter and China Mobile fetch failures, Microsoft/AI21/Agnes anti-bot or blocked pages, and one existing Ant Ling timeout in the concurrent smoke remain recorded. Direct extractor retrieval succeeded for the new Xing maker sources and for the Ant Ling URL that timed out in the concurrent smoke; this is not claimed as an all-source green HTTP pass.

## Verification before publication

- **Provider checklist:** `node scripts/check-provider-releases.mjs --markdown` passed before research at the baseline boundary. After adding China Telecom AI, the final default checklist emits 36 headings (34 configured providers plus 2 explicit missing labs) and begins at `2026-12-30` because the new row is now the latest tracked release.
- **Dataset invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-31` passed with 219 rows, 219 unique models, newest `2026-12-30`, 34 configured providers, 2 missing labs, 36 checklist headings, 35 benchmark-audit URLs, and a 489-URL union before HTTP smoke.
- **Tests:** `npm test` passed **145/145**.
- **Cache key/imports:** `20261231a` is used in `index.html` and the `src/app.js` imports for `modelData.js` and `dashboardLogic.js`; the prior `20261230a` key is absent from the shell/imports.
- **Diff hygiene:** `git diff --check` passed before final review.
- **Bounded HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-31 --http` checked **489 URLs**: **445 HTTP 2xx**, **44 non-2xx/network results**. It exited non-zero with **one required URL network failure** (`https://www.ant-ling.com/en/`, timeout) plus known historical 404/403/network results listed in the run output. The new Xing official model/source URLs were individually fetched successfully; the smoke limitation is preserved as an environment/reachability limitation rather than represented as a false pass.

The ledger distinguishes primary maker evidence, registry fallback dates, exact metric/configuration provenance, mirror/unknown-score limits, current-window additions, explicit scope exclusions, aliases, and evidence limitations. It does not claim direct Coding Index verification for `Xing4.1 Flash`.
