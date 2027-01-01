# Model-release audit — 2027-01-01

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Run timestamp:** `2027-01-01T07:00:00+01:00` (Europe/Amsterdam).
- **Initial working tree:** `main...origin/main` at `ad55db340bafa7737b37910a39f0a026e0d9a4d3` (`feat(data): refresh model releases through 2026-12-31`). The only pre-existing filesystem change was the allowed untracked `screenshots/baseline-local.png`. There were no unrelated tracked changes. Nothing was reset, stashed, deleted, or overwritten.
- **Remote baseline:** `git ls-remote origin refs/heads/main` returned `ad55db340bafa7737b37910a39f0a026e0d9a4d3`; the local tracking ref was not used as a substitute.
- **Last data commit:** `ad55db3` at `2026-12-31T06:21:57Z`. **Newest tracked release at baseline:** `Xing4.1 Flash`, `2026-12-30`. These are recorded separately.
- **Baseline dataset:** 219 unique rows; newest `releaseDate` `2026-12-30`.
- **Research boundary:** inclusive from the baseline newest release date (`2026-12-30`) through cutoff `2027-01-01` in Europe/Amsterdam.
- **Final dataset:** 220 unique rows; newest `releaseDate` `2027-01-01`. One qualifying release was added: `Uni-Merge Qwen3.8 General 10-in-1` (`2027-01-01`).

## Inclusion and score policy

- Include only a base model or a clearly distinguished specialized-base model relevant to programming or agentic work.
- Exclude product features, partner/provider integrations, preview-only models/configurations, mini/nano/lite tiers, modality-only releases, quantizations, draft/speculative checkpoints, pure snapshots, rolling aliases, serving/price variants, and adapter-only revisions.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model and effort/configuration. Intelligence Index, AA-Briefcase, FrontierCode, Terminal-Bench, SWE-bench, LiveCodeBench, maker scores, and other metrics are not substitutes.
- No existing `codingIndex` value changed during this audit. The new row retains `codingIndex: null` because no exact Artificial Analysis Coding Index row was verifiable.
- No Intelligence Index value was copied to the new row. The base Qwen3.8 model's metrics and all Uni-Merge maker/benchmark values remain separate from the dashboard's Coding Index.

## Retrieval method and evidence limits

1. Read `AGENTS.md` and `README.md`, confirmed direct main-working-tree operation, and ran `node scripts/check-provider-releases.mjs --markdown` before external research using the baseline dataset. The baseline checklist emitted 36 headings (34 configured providers plus 2 explicit missing labs) beginning at `2026-12-30`.
2. Used a bounded discovery pass of one targeted search query per configured provider and explicit missing lab in fresh research contexts. The search backend returned empty result sets. A small number of narrow follow-ups were used only for direct leads (Qwen3.8/Uni-Merge, Youtu-VL-GUI, NVIDIA ASTER, LongCat-2.5); no repeated broad sweep was used.
3. Pivoted to direct extraction of configured official news/model surfaces, official GitHub repositories, official Hugging Face organizations/model APIs/model cards, QwenCloud, and the Artificial Analysis/Easy Benchmarks pages. Direct source content, not search snippets, controlled inclusion decisions.
4. The decisive official evidence is the [InclusionAI Uni-merge GitHub release section](https://github.com/inclusionAI/Uni-merge), which explicitly marks **Qwen3.8-27B General 10-in-1** as `[2027-01-01]`, and the [official Uni-merge project page](https://www.inclusion-ai.org/Uni-merge/), which lists the Qwen3.8-27B 10-in-1 series as live in the January 2027 release cadence. The [official Hugging Face model card](https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1) independently identifies the exact model and its coding/agent/tool-use specialists.
5. The official HF model API reports `createdAt` `2026-12-31T14:14:13Z` and `lastModified` `2027-01-01T03:47:15Z`. These registry timestamps support public availability but do not override the maker's explicit `2027-01-01` release marker used for `releaseDate`.
6. The direct Artificial Analysis candidate URL [`/models/uni-merge-qwen3-8-27b-general-10in1`](https://artificialanalysis.ai/models/uni-merge-qwen3-8-27b-general-10in1) triggered anti-bot retrieval failure in the dynamic extractor, and [Easy Benchmarks](https://easy-benchmarks.com/models/uni-merge-qwen3-8-27b-general-10in1) returned `Model Not Found`. Therefore no exact Coding Index, Intelligence Index, or mirror-derived substitute was stored.
7. A bounded concurrent Node HTTP smoke was run after implementation. It checked 492 URLs: 309 HTTP 2xx and 183 non-2xx/network results. It exited non-zero because the environment produced 21 required-URL network failures plus known historical 404/403 results. This is retained as a real reachability limitation, not represented as a pass. The new official HF model card, HF API, and Uni-merge GitHub/project pages were fetched individually through the working direct extractor; the AA candidate remained unverified and the Easy Benchmarks candidate was explicitly not found.

## Provider coverage and decisions

All 34 configured providers and both explicit missing labs received an explicit current-window decision. The listed surfaces are the configured official surfaces checked directly or through an official registry fallback.

### Configured providers

- **OpenAI** — Checked [OpenAI News](https://openai.com/news/), [OpenAI Index](https://openai.com/index/), and the configured API model docs. **Skip.** Voyager/GPT-Ada material is an early-access program/model from before the boundary and is not a generally released base line; no qualifying model after December 30 was verified.
- **Anthropic** — Checked the [Anthropic newsroom](https://www.anthropic.com/news), model overview, and [Opus/Sonnet 5.6 announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6). **Skip.** The newsroom's January 1 top marker points to the already tracked announcement whose article says `Published Dec 21, 2026`; no new current-window model was verified.
- **Google** — Checked the [Gemini models archive](https://blog.google/innovation-and-ai/models-and-research/gemini-models/) and [Gemini API model catalog](https://ai.google.dev/gemini-api/docs/models). **Skip.** Current catalog content is existing Gemini lines and product/modality material; no later qualifying programming/agentic base line was verified.
- **Meta** — Checked the [Meta Research blog](https://research.meta.ai/blog/), [Meta HF organization](https://huggingface.co/meta-models), and configured Muse developer/release pages. **Skip.** Current material is existing Muse packaging, assistant, research, or product content; no later Meta base-model release was verified.
- **OpenBMB** — Checked the [OpenBMB HF organization](https://huggingface.co/OpenBMB), [MiniCPM repository](https://github.com/OpenBMB/MiniCPM), [MiniCPM-o repository](https://github.com/OpenBMB/MiniCPM-o), and model cards. **Skip.** Recent activity is updates to the already tracked MiniCPM-o 5.5 and its packaging; no later qualifying base release was verified.
- **Apodex** — Checked [Apodex Blog](https://www.apodex.com/blog/), [Apodex 1.1](https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work), home, and API surfaces. **Skip.** Current material is product/workbench, benchmark, Mini, or Deep Research content; no current-window base model was verified.
- **xAI** — Checked [xAI News](https://x.ai/news) and model docs. **Skip `Grok 5`.** The official December 31 page says Grok 5 is launching **in beta**, with beta access/application language. It is therefore preview-only under the strict project scope, despite its coding/engineering focus. No other qualifying release was verified.
- **Cursor** — Checked the [Cursor blog](https://cursor.com/blog). **Skip.** Current material is product, security, Agent SDK, editor, or harness/integration activity; Cursor exposes no Cursor-owned base-model release in the window.
- **Mistral** — Checked [Mistral News](https://mistral.ai/news), the model documentation, and [Mistral 5 Nano and Flash](https://mistral.ai/news/mistral-5/). **Skip.** Mistral 5 Nano and Flash are December 17 preview releases; Nano is also an excluded size tier. No later qualifying non-preview model was verified.
- **Alibaba** — Checked [Qwen research](https://qwen.ai/research), QwenCloud model pages, [Qwen HF organization](https://huggingface.co/Qwen), and the official [Qwen3.8-27B card](https://huggingface.co/Qwen/Qwen3.8-27B). **Skip for this window.** Qwen3.8-27B is an official programming/agentic base model, but its HF API `createdAt` is `2026-08-05` and its collection/model metadata is from 2026, well before the current boundary. The new current-window row is the separately named InclusionAI Uni-Merge derivative, not an Alibaba Qwen3.8 release.
- **ByteDance Seed** — Checked the [Ark model-release announcement](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement), model list, and deep-thinking docs. **Skip.** The current table is dated December 29 and exposes already tracked models, rolling updates, or excluded video/world/preview material; no January 1 qualifying model was verified.
- **Tencent** — Checked the [Tencent HF organization](https://huggingface.co/tencent), configured GitHub/ModelScope/Hunyuan surfaces, and the [Youtu-VL-GUI paper](https://huggingface.co/papers/2612.48633). **Skip.** Youtu-VL-GUI is explicitly a GUI-only agent paper published December 30, with no linked model card; it is a modality/specialization lead, not a distinct programming/agentic base model release under the project scope.
- **China Mobile** — Checked [China Mobile news](https://www.10086.cn/aboutus/news/), Jiutian, and the configured ModelScope page. **Skip with reachability limits.** The December 31 item exposed in the news surface is a base-station monitoring notice, not a model release. No current-window qualifying model was verified.
- **China Telecom AI** — Checked the official [XingChen-AGI HF organization](https://huggingface.co/XingChen-AGI), exact [Xing4.1-Flash card](https://huggingface.co/XingChen-AGI/Xing4.1-Flash), GitHub, TeleAI, and ModelScope surfaces. **Skip for this refresh.** `Xing4.1 Flash` was already the baseline's newest tracked row at December 30; no later China Telecom AI model was verified.
- **DeepSeek** — Checked the configured news root and the accessible alternate [DeepSeek change log](https://api-docs.deepseek.com/updates). **Skip with evidence limit.** The alternate official change log's newest model entry is DeepSeek-V4.1-Flash-1214 on December 14, already tracked; later December 25 content is a Search API feature, not a model release.
- **Moonshot.ai** — Checked the [Kimi platform changelog](https://platform.moonshot.ai/blog/posts/changelog), Kimi blog/platform pages, and current model references. **Skip with evidence limit.** Kimi K3.2 Flash remains latest; no later base model was verified.
- **MiniMax** — Checked [MiniMax News](https://www.minimax.io/news) and blog surfaces. **Skip.** MiniMax M4 from December 4 remains latest; current material is product/research/company content.
- **Z.ai** — Checked [Z.AI release notes](https://docs.z.ai/release-notes/new-released), GLM documentation, and model catalog references. **Skip.** GLM-5.4 is already tracked and no later qualifying model was verified.
- **Xiaomi** — Checked the [Xiaomi MiMo GitHub organization](https://github.com/XiaomiMiMo), including MiMo-V2-Flash and current repository activity. **Skip.** Current activity is repository/harness work and pre-window model material; no new qualifying base model was verified.
- **NVIDIA** — Checked [NVIDIA HF](https://huggingface.co/nvidia), configured Nemotron research pages, and [ASTER](https://huggingface.co/nvidia/ASTER). **Skip `ASTER`.** ASTER is a video world simulator from Cosmos Lab, explicitly modality-only; it is not a programming/agentic base model line. Dory/Cascade/Decision rows are already tracked.
- **IFM** — Checked [K2 Horizon](https://ifm.ai/k2/), K2 press/docs, and [Jais 3](https://ifm.ai/blog/jais3/) surfaces. **Skip with reachability limits.** Jais 3/K2 remain the latest qualifying IFM lines; no current-window model was verified.
- **Agnes AI** — Checked the configured Agnes docs, including [Agnes 3.0 Pro](https://www.agnes-ai.com/zh-Hans/docs/agnes-30-pro), API/model references, and the HF/GitHub surfaces. **Skip with evidence limit.** Agnes 3.0 Pro from December 3 is already tracked; no later qualifying model was verified.
- **InclusionAI** — Checked the [InclusionAI HF organization](https://huggingface.co/inclusionAI), [Uni-merge project](https://www.inclusion-ai.org/Uni-merge/), [Uni-merge GitHub](https://github.com/inclusionAI/Uni-merge), HF collection, exact model cards, Ling, Agent-Venus, and current HF activity. **Add `Uni-Merge Qwen3.8 General 10-in-1`.** The official project explicitly marks the Qwen3.8-27B General 10-in-1 model as a January 1, 2027 release. It is a distinct specialized-base merge family with coding/SWE, terminal, agent execution, tool-use, GUI, and document specialists. Other current leads such as safety, speech/full-duplex, benchmark, preview, or embodied-only artifacts remain excluded.
- **Inception** — Checked [Inception blog/home](https://inceptionlabs.ai/blog), models, and docs. **Skip.** Mercury 3 remains latest; no later qualifying base model was verified.
- **IBM Granite** — Checked [Granite 4.2 announcement](https://research.ibm.com/blog/introducing-granite-4-2), Granite HF, and IBM Research articles. **Skip.** Later activity is research, speech, embedding, document, or packaging content; no current-window programming base release was verified.
- **LongCat** — Checked the configured LongCat pages, [LongCat HF organization](https://huggingface.co/meituan-longcat), exact [LongCat-2.5 card](https://huggingface.co/meituan-longcat/LongCat-2.5), and GitHub organization. **Skip.** LongCat-2.5 is a qualifying agentic-coding model but its official HF API `createdAt` is `2026-11-04`, outside this window. The configured `longcat.ai/blog/longcat-2.5` path was not extractable; the official model card supplied the date and scope evidence.
- **Thinking Machines** — Checked home, [News](https://thinkingmachines.ai/news/), HF organization, and Inkling surfaces. **Skip.** Current leads are interaction/research/checkpoint material; Inkling 2 Small remains the latest qualifying model line and the recent mini/research artifacts are excluded.
- **Arcee AI** — Checked [Arcee home](https://arcee.ai/), Trinity/model pages, and [Taskling](https://arcee.ai/blog/taskling). **Skip `Taskling`.** Taskling is explicitly a native desktop app for coordinating agents across models/providers, not a base model release. No later Arcee base model was verified.
- **Celeris** — Checked the [Celeris blog](https://celeris.ai/blog). **Skip.** The December 18 item is a partnership announcement; no current-window programming/agentic base model was verified.
- **StepFun** — Checked [StepFun home](https://www.stepfun.com/), Step 5, docs, and HF surfaces. **Skip.** Step 5 remains latest; current preview/audio/product material is excluded.
- **Subquadratic** — Checked [Subquadratic News](https://subquadratic.ai/news). **Skip.** SubQ Savant 1.5 from December 21 is already tracked; no later model release was verified.
- **Amazon** — Checked [AWS What's New](https://aws.amazon.com/about-aws/whats-new/), Amazon Science RSS, FMR HF, and Ergo sources. **Skip.** Amazon Ergo remains latest; current material is research/product/integration content.
- **Nanbeige** — Checked [Nanbeige HF](https://huggingface.co/Nanbeige), ModelScope, and model-card activity. **Skip.** Current activity is bugfixes and packaging for Nanbeige4.3-3B.
- **Microsoft** — Checked [Microsoft AI blog](https://microsoft.ai/blog/), models, and the MAI Code 2.1 Foundry catalog. **Skip with evidence limit.** MAI Code 2.1 is already tracked; no later qualifying Microsoft model was verified.

### Explicitly missing labs

- **Cohere** — Checked [Cohere Blog](https://cohere.com/blog), changelog/product surfaces, and [CohereLabs HF](https://huggingface.co/CohereLabs). **Skip.** Current activity is platform/product or embedding/reranking material; no current-window general programming/agentic base release was verified.
- **AI21 Labs** — Checked the configured [AI21 blog](https://www.ai21.com/blog) and Studio surface. **Skip with evidence limit.** December research/platform content did not expose a current-window programming/agentic base model release.

## Added row and exact provenance

### Uni-Merge Qwen3.8 General 10-in-1 — InclusionAI

- **Decision:** add, release date `2027-01-01`.
- **Canonical model:** `Uni-Merge Qwen3.8 General 10-in-1`; exact maker/registry identity `inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1`.
- **Release date:** `2027-01-01`, from the explicit date in the official [Uni-merge GitHub release notes](https://github.com/inclusionAI/Uni-merge) and the official project release cadence. The HF API `createdAt` marker (`2026-12-31T14:14:13Z`) is supporting registry evidence; it does not override the maker's explicit release date.
- **Scope:** `specialized-base`; a distinct BF16 merged model built from ten Qwen3.8-27B LLM/MLLM specialists, including coding/SWE, terminal verification, long-horizon agent execution, tool use, GUI grounding, and document/OCR specialists. It is a substantive named Uni-Merge family line, not the existing Qwen3.5/Qwen4 families, a harness, provider integration, quantization, serving alias, or pure snapshot.
- **Maker sources:** [exact official HF model card](https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1), [official Uni-merge project](https://www.inclusion-ai.org/Uni-merge/), [official GitHub release notes](https://github.com/inclusionAI/Uni-merge), and [HF API metadata](https://huggingface.co/api/models/inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1).
- **Aliases checked:** `Uni-Merge-Qwen3.8-27B-General-10in1`, `inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1`. The base `Qwen3.8-27B` model is a separate Alibaba release from August 2026 and was not copied into this current-window row.
- **Exact Artificial Analysis Coding Index:** `null`/unknown. The exact candidate URL [`https://artificialanalysis.ai/models/uni-merge-qwen3-8-27b-general-10in1`](https://artificialanalysis.ai/models/uni-merge-qwen3-8-27b-general-10in1) triggered anti-bot retrieval failure in the direct extractor. [Easy Benchmarks](https://easy-benchmarks.com/models/uni-merge-qwen3-8-27b-general-10in1) returned `Model Not Found`. LiveCodeBench, Terminal-Bench, maker scores, and the base Qwen3.8 metrics were not substituted.
- **Separate Intelligence Index:** `null`; no exact Artificial Analysis Intelligence Index row was independently verified.
- **Retrieval date:** `2027-01-01`.

## Explicit exclusions and unresolved evidence

- **Grok 5:** official December 31 beta launch; excluded as preview-only despite programming/engineering scope.
- **Mistral 5 Nano/Flash:** December 17 preview releases; Nano is also an excluded size tier.
- **Arcee Taskling:** native desktop agent-coordination app; excluded as a product/harness, not a model.
- **NVIDIA ASTER:** video world simulator; excluded as modality-only.
- **Tencent Youtu-VL-GUI:** December 30 GUI-only paper with no linked model card; excluded as a modality/specialization lead, not a base model release.
- **LongCat-2.5:** qualifying scope but official `createdAt` `2026-11-04`, outside the current window.
- **Alibaba Qwen3.8-27B:** qualifying scope but official `createdAt` `2026-08-05`, outside the current window; not added during this refresh.
- **Search evidence limit:** bounded search results were empty; direct official surfaces controlled discovery.
- **Source reachability limits:** the concurrent Node HTTP smoke was materially affected by transient `fetch failed` results across many providers, plus known Artificial Analysis 404s, IFM 403s, and the configured DeepSeek 404. The new maker/model sources were individually fetched through the working direct extractor; the dynamic AA candidate could not be independently fetched and remains unverified.

## Verification before publication

- **Provider checklist:** `node scripts/check-provider-releases.mjs --markdown` passed before research and after the source-set update; final output contains 36 headings (34 configured providers plus 2 explicit missing labs), with the new InclusionAI exact model source and bounded query.
- **Dataset invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2027-01-01` passed with 220 rows, 220 unique models, newest `2027-01-01`, 34 configured providers, 2 missing labs, 36 checklist headings, 37 benchmark-audit URLs, and a 492-URL union before HTTP smoke.
- **Tests:** `npm test` passed **147/147**.
- **Cache key/imports:** `20270101a` is used in `index.html` and the `src/app.js` imports for `modelData.js` and `dashboardLogic.js`; the prior `20261231a` key is absent from the shell/imports.
- **Diff hygiene:** `git diff --check` passed.
- **Bounded HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2027-01-01 --http` checked **492 URLs**: **309 HTTP 2xx** and **183 non-2xx/network results**. It exited non-zero because the concurrent environment produced required-URL network failures; known historical 404/403/network results are preserved in the command output. The new official HF model card, API metadata, and Uni-merge project/GitHub URLs were individually fetched successfully via direct extraction. This is not claimed as an all-source green HTTP pass.

This ledger distinguishes primary maker evidence, registry fallback/supporting timestamps, exact metric/configuration provenance, direct-vs-mirror evidence, current-window additions, explicit scope exclusions, aliases, and evidence limitations. It does not claim direct Coding Index verification for `Uni-Merge Qwen3.8 General 10-in-1`.
