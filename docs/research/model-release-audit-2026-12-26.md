# Model-release audit — 2026-12-26

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Run timestamp:** `2026-12-26T07:00:00+01:00` (Europe/Amsterdam).
- **Initial working tree:** `main...origin/main` at `6e6cd14a85539f1a3aaa626d96849b68ccd6d577` (`feat(data): refresh December 24 model releases`). The only pre-existing filesystem change was the allowed untracked `screenshots/baseline-local.png`. There were no unrelated tracked changes. Nothing was reset, stashed, deleted, or overwritten.
- **Remote baseline:** `git ls-remote origin refs/heads/main` returned `6e6cd14a85539f1a3aaa626d96849b68ccd6d577`; the local tracking ref was not used as a substitute for this check.
- **Last data commit:** `6e6cd14` on December 24, 2026. **Newest tracked release at baseline:** `2026-12-22` (`Kimi K3.2 Flash`). These are recorded separately.
- **Baseline dataset:** 211 unique rows; newest `releaseDate` `2026-12-22`.
- **Research boundary:** inclusive from the baseline newest release date (`2026-12-22`) through cutoff `2026-12-26` in Europe/Amsterdam. The required provider checklist ran before external research and emitted `since: 2026-12-22`.
- **Final dataset:** 214 unique rows; the three additions are `Uni-Merge Qwen3.5 General 10-in-1` (`2026-12-22`), `Uni-Merge Qwen3.5 Domain-Mix 16-in-1` (`2026-12-23`), and `Ling 3.3 Flash` (`2026-12-24`).

## Inclusion and score policy

- Include only a base model or a clearly distinguished specialized-base model relevant to programming or agentic work.
- Exclude product features, partner/provider integrations, preview-only models/configurations, mini/nano/lite tiers, modality-only releases, quantizations, draft/speculative checkpoints, pure snapshots, rolling aliases, serving/price variants, and adapter-only revisions.
- The two Uni-Merge rows represent named, publicly downloadable BF16 merged model families with distinct output weights and explicit code/SWE, tool-use, GUI, reasoning, and/or LiveCodeBench scope. The four size checkpoints inside each named series are collapsed under the repository's existing family/size policy; the General-10in1 and Domain-Mix-16-in-1 series remain separate rows.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model and effort/configuration. Intelligence Index, FrontierCode, Terminal-Bench, SWE-bench, LiveCodeBench, maker scores, and other metrics are not substitutes.
- `Ling 3.3 Flash` has `intelligenceIndex: 41`, configuration `default`, and source `https://artificialanalysis.ai/models/ling-3-3-flash`; this is stored separately from `codingIndex`, which remains `null`.
- All three new rows retain `codingIndex: null`; no sibling/family score, maker score, Intelligence Index, FrontierCode, LiveCodeBench, or mirror value was copied.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The final checklist emits **35 `##` headings**: **34 provider/lab headings** (32 configured providers plus 2 explicit missing labs) and the `Explicitly missing labs` section heading.
2. Ran one bounded targeted discovery search for every configured provider and explicit missing lab (34 provider/lab queries). The search backend returned no indexed results for the future-dated queries. No repeated broad sweep was used; direct official surfaces controlled the decisions.
3. The bounded direct scan of the pre-refresh configured primary-source set covered **182 unique URLs**: **171 HTTP 2xx**, **6 HTTP 403**, **2 HTTP 404**, and **3 network failures**. The non-2xx results were retained as evidence limits, not upgraded into a false all-URLs pass. China Mobile's three configured surfaces failed at the network layer; xAI/IFM restrictions and known missing archive endpoints accounted for the other inaccessible results.
4. The newly discovered InclusionAI release surfaces were fetched individually before being added to the checklist: [Uni-merge project](https://inclusion-ai.org/Uni-merge), [Uni-merge GitHub repository](https://github.com/inclusionAI/Uni-merge), [Uni-Merge Hugging Face collection](https://huggingface.co/collections/inclusionAI/uni-merge), all eight General-10in1/Domain-Mix model cards, [Ling 3.3 Flash Hugging Face card](https://huggingface.co/inclusionAI/Ling-3.3-flash), [Ling 3.3 ModelScope card](https://modelscope.cn/models/inclusionAI/Ling-3.3-flash), and the official [Ant Ling model documentation](https://developer.ant-ling.com/en/docs/models/ling/).
5. The official HF API records public model-card creation markers of `2026-12-22T09:36:02Z` for the first General-10in1 checkpoint, `2026-12-23T01:45:04Z` for the first Domain-Mix checkpoint, and `2026-12-24T06:30:25Z` for Ling 3.3 Flash. ModelScope independently created Ling 3.3 Flash on December 24. Registry creation time is used only as the public-availability fallback because no earlier dated maker announcement was found.
6. Artificial Analysis directly exposes [Ling 3.3 Flash](https://artificialanalysis.ai/models/ling-3-3-flash) with Intelligence Index 41 and no exact dashboard Coding Index field. The live AA leaderboard includes Ling 3.3 Flash but no Uni-Merge alias. Direct AA candidate slugs for all eight Uni-Merge size/series aliases returned 404; Easy Benchmarks returned **Model Not Found** for all eight exact Uni-Merge aliases and for the exact [Ling 3.3 Flash mirror URL](https://easy-benchmarks.com/models/ling-3-3-flash). These are absence/evidence-limit findings, not scores.
7. No qualifying lab outside the configured provider set was found. The InclusionAI checklist was expanded because the new official Uni-merge/Ling surfaces were absent from the previous source set; the provider itself was already configured.

## Provider coverage and decisions

All 32 configured providers and both explicit missing labs received an explicit current-window decision.

| Provider / lab | Official surfaces checked | Decision and reason |
|---|---|---|
| OpenAI | [news](https://openai.com/news/), [index](https://openai.com/index/), GPT-6.2 Cyber page, API model docs | **Skip.** December 23 material was research/safety content (`A Sonnet for Another Machine`); GPT-6.2 Cyber is the December 21 release already tracked. |
| Anthropic | [newsroom](https://www.anthropic.com/news), model docs, Fable 5.2, Opus/Sonnet 5.6 | **Skip.** The newsroom's December 26 page date is an editorial/current-page marker; Opus 5.6 and Sonnet 5.6 were published December 21 and no newer model release was verified. |
| Google | Gemini archive, Helium announcement, API catalog, developer surfaces | **Skip.** The December 23 Helium edit only adds approved cyber availability to the December 18 model; it is not a new base model. |
| Meta | research index, HF organization, developer-model surfaces | **Skip.** Current activity is packaging, inference, media/product, or repository work; no later qualifying base line was verified. |
| OpenBMB | HF organization, GitHub organization, MiniCPM repository | **Skip.** MiniCPM-o repository activity on December 23–25 is an update to existing model/harness work, not a new public base model release; the qualifying MiniCPM5 family is already tracked. |
| Apodex | home, blog, API | **Skip with evidence limit.** No newer dated model article or public model line was verified through accessible configured surfaces. |
| xAI | news (403), model docs | **Skip with evidence limit.** No post-boundary qualifying Grok line was verified through accessible configured surfaces; the news archive remains blocked. |
| Cursor | [blog](https://cursor.com/blog) | **Skip.** Current items are editor/product, harness, security, or integration work; no Cursor-owned base-model release. |
| Mistral | news and model docs | **Skip.** No post-boundary qualifying model; the recent Nano/Flash preview activity is outside the window and excluded by policy. |
| Alibaba | Qwen research/Cloud model pages and HF cards | **Skip.** Qwen4 Max remains the latest qualifying release; no newer Qwen base line was verified. |
| ByteDance Seed | release announcements, model list, deep-thinking docs | **Skip.** December 24 documentation lists Seedance video generation, existing Seed/Coze rows, rolling updates, and preview/test material; no new qualifying programming/agentic base model. |
| Tencent | HF/GitHub organization, TokenHub model list, Hy4.1 card | **Skip.** Hy4.1 Flash was publicly available December 22 and already tracked; December 24 TokenHub updates only refresh the existing catalog. |
| China Mobile | 10086 news, Jiutian, ModelScope | **Unresolved/skip.** The three 10086/Jiutian requests failed at the network layer and the configured ModelScope surface did not independently verify a later qualifying model. No row was added. |
| DeepSeek | API news, transparency, official registry links | **Skip with evidence limit.** No model later than the tracked December 14 V4.1 Flash 1214 was verified. |
| Moonshot.ai | Kimi blog, platform changelog, model docs | **Skip.** Kimi K3.2 Flash from December 22 remains the latest verified qualifying release; later documentation edits are not model releases. |
| MiniMax | news, blog, M4 | **Skip.** M4 from December 4 remains latest; later material is research/product context. |
| Z.ai | release notes, GLM docs, blog | **Skip with evidence limit.** GLM-5.4 from December 2 remains latest; no later qualifying model was verified. |
| Xiaomi | MiMo GitHub, HF organization, MiMo site | **Skip.** December 26 repository activity is not a new qualifying MiMo model release. |
| NVIDIA | Build, HF organization, Nemotron research/HF surfaces | **Skip.** Current HF activity is packaging, robotics, retrieval, or research work; Dory2.0 and Cascade-3 are already tracked. |
| IFM | K2/Jais/docs/HF collection | **Skip with evidence limit.** Several IFM pages remain access-restricted; no later qualifying model was verified through accessible alternatives. |
| Agnes AI | docs, HF organization, GitHub organization | **Skip.** December 25–26 activity is harness/plugin/research tooling, not a new public model line. |
| InclusionAI | HF organization, Ant Ling docs, new [Uni-merge project](https://inclusion-ai.org/Uni-merge), [Uni-merge GitHub](https://github.com/inclusionAI/Uni-merge), HF collection/cards, ModelScope | **Add three rows.** General-10in1, Domain-Mix 16-in-1, and Ling 3.3 Flash are distinct public model families/weights with coding/agentic scope. DSpark is a draft/speculative artifact and is excluded; MergeBench-VL is a benchmark/dataset and is excluded. |
| Inception | home/models, Mercury 2.5/3, docs | **Skip.** Mercury 3 remains latest; no later qualifying language model. |
| IBM Granite | Granite announcement, Granite home, HF organization | **Skip.** No later qualifying Granite base-model release; date strings are page/update metadata or related research. |
| LongCat | home, LongCat 2.5, HF/GitHub | **Skip.** Current activity is WBench/world-model/research tooling, not a new programming/agentic base model. |
| Thinking Machines | home, Inkling 2 Small, HF/GitHub | **Skip.** Current repository activity does not establish a newer qualifying base line. |
| Arcee AI | home, Trinity, HF organization, docs | **Skip.** No post-boundary qualifying model. |
| Celeris | home, blog, Celeris-1 Magnus | **Skip.** Current activity is partnership/product context, not a new model release. |
| StepFun | home, Step 5, docs, HF | **Skip.** Step 5 remains latest; no later qualifying model. |
| Amazon | AWS What's New, Amazon Science RSS, Amazon-FMR HF, Ergo pages | **Skip.** Amazon Ergo remains latest; later activity is research/platform/packaging. |
| Nanbeige | HF organization/card, ModelScope, GitHub | **Skip.** Current activity is quantization, serving, and bugfix work for the tracked December 8 release. |
| Microsoft | Microsoft AI/news/models, Foundry catalog | **Skip.** No post-boundary programming/agentic base model; current activity is product/catalog context. |
| Cohere *(explicit missing lab)* | blog, changelog, HF organization | **Skip.** December 23 sovereign-AI/research material and North Code platform/harness activity do not establish a public base model release. |
| AI21 Labs *(explicit missing lab)* | blog, Studio | **Skip.** No post-boundary public programming/agentic base model was verified. |

## Added rows and exact provenance

### Uni-Merge Qwen3.5 General 10-in-1 — InclusionAI

- **Release date:** `2026-12-22`, from the earliest official HF model-card creation marker `2026-12-22T09:36:02Z` across the 9B/4B/2B/0.8B General-10in1 cards.
- **Maker sources:** [official Uni-merge project](https://inclusion-ai.org/Uni-merge), [official GitHub repository](https://github.com/inclusionAI/Uni-merge), [9B model card](https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-General-10in1), and the [HF collection](https://huggingface.co/collections/inclusionAI/uni-merge).
- **Identity/aliases:** the four General-10in1 BF16 checkpoints at 9B, 4B, 2B, and 0.8B, with both canonical HF IDs and `inclusionAI/...` aliases retained in the dataset.
- **Scope:** `specialized-base`; ten general specialists fuse code/SWE, tool-use/GUI, reasoning, and multimodal capabilities into a downloadable model family with LiveCodeBench coverage. Four size checkpoints are collapsed into one named series row.
- **Exact Coding Index:** `codingIndex: null`. All four size-specific AA slugs and Easy Benchmarks URLs for this series returned 404/Model Not Found, the live leaderboard contained no Uni-Merge alias, and no score was copied between sizes. LiveCodeBench, FrontierCode, and maker metrics are not the requested Artificial Analysis Coding Index.

### Uni-Merge Qwen3.5 Domain-Mix 16-in-1 — InclusionAI

- **Release date:** `2026-12-23`, from the earliest official HF model-card creation marker `2026-12-23T01:45:04Z` for the 9B card. The 0.8B card was created December 24; it is not a separate release row.
- **Maker sources:** [official Uni-merge project](https://inclusion-ai.org/Uni-merge), [official GitHub repository](https://github.com/inclusionAI/Uni-merge), [9B model card](https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-DomainMix-16in1), and the [HF collection](https://huggingface.co/collections/inclusionAI/uni-merge).
- **Identity/aliases:** the four Domain-Mix-16-in-1 BF16 checkpoints at 9B, 4B, 2B, and 0.8B, with both canonical HF IDs and `inclusionAI/...` aliases retained in the dataset.
- **Scope:** `specialized-base`; sixteen general/vertical specialists include code/SWE, tool-use, GUI, multilingual, medical, and embodied specialists with LiveCodeBench coverage. Four size checkpoints are collapsed into one named series row.
- **Exact Coding Index:** `codingIndex: null`. All four size-specific AA slugs and Easy Benchmarks URLs for this series returned 404/Model Not Found, the live leaderboard contained no Uni-Merge alias, and no score was copied between sizes. LiveCodeBench, FrontierCode, and maker metrics are not the requested Artificial Analysis Coding Index.

### Ling 3.3 Flash — InclusionAI

- **Release date:** `2026-12-24`, from the official HF model-card creation marker `2026-12-24T06:30:25Z`, corroborated by the official ModelScope record created on December 24.
- **Maker sources:** [official HF model card](https://huggingface.co/inclusionAI/Ling-3.3-flash), [official ModelScope card](https://modelscope.cn/models/inclusionAI/Ling-3.3-flash), and [Ant Ling model documentation](https://developer.ant-ling.com/en/docs/models/ling/).
- **Identity/aliases:** `Ling-3.3-flash`, `ling-3-3-flash`, and `inclusionAI/Ling-3.3-flash`.
- **Scope:** `base`; substantive native multimodal Ling generation with 560B total / 25B active parameters, 1M context, multi-step workflows, tool-capable inference, and coding-related evaluations. The DSpark draft model is excluded as speculative decoding packaging.
- **Exact Artificial Analysis metric:** the exact AA page reports **Intelligence Index 41**, configuration `default`, at [the exact AA model page](https://artificialanalysis.ai/models/ling-3-3-flash). The page exposes no exact dashboard Coding Index field. Easy Benchmarks returns Model Not Found; the maker's LiveCodeBench, FrontierCode, Terminal-Bench, and other values are not substituted.

## Alias, snapshot, scope, and score decisions

- No exact Artificial Analysis Coding Index value was available for any new row. The three new rows therefore have no `scoreSourceUrl`, no mirror-derived score, and no Coding Index mapping.
- Ling 3.3 Flash's Intelligence Index 41 is stored in `intelligenceIndex` with `intelligenceIndexConfiguration: "default"`; it is never copied into `codingIndex`.
- Uni-Merge General-10in1 and Domain-Mix-16-in-1 remain separate named series while collapsing only their size checkpoints. Their public BF16 merged weights are not quantizations, aliases, harnesses, or pure snapshots.
- No existing score was changed during this refresh; the historical Coding Index count remains 66 and the Intelligence Index count is now 81.

## Verification before publication

- **Provider checklist:** final `node scripts/check-provider-releases.mjs --markdown` emitted **34 provider/lab headings** plus the explicit missing-labs section.
- **Dataset invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-26` passed with **214 rows**, **214 unique models**, newest `2026-12-24`, **32 configured providers**, **2 missing labs**, **34 checklist headings**, **25 benchmark-audit URLs**, and a **463-URL union**; invariant errors: 0.
- **Tests:** `npm test` passed **141/141**.
- **Diff hygiene:** `git diff --check` passed after implementation.
- **Bounded HTTP smoke:** the final `node scripts/verify-model-refresh.mjs --cutoff=2026-12-26 --http` run checked **463 URLs**: **322 HTTP 2xx** and **141 non-2xx/network results**. It exited non-zero because **13 required URLs** had transient `fetch failed` errors in the concurrent shell scan, alongside known 403/404 endpoints. The exact newly added InclusionAI pages and benchmark evidence were independently fetched through direct page extraction; the concurrent smoke limitation is retained rather than repeated indefinitely or upgraded into a false all-URLs pass.
- **Cache key/imports:** `20261226a` is present in `index.html` and the `src/app.js` imports for `modelData.js` and `dashboardLogic.js`; the previous `20261224a` key is absent from the shell/imports.
- **Final intended tracked paths:** `src/modelData.js`, `src/app.js`, `index.html`, `tests/modelData.test.js`, `tests/staticAssets.test.js`, `scripts/verify-model-refresh.mjs`, `scripts/provider-release-sources.json`, and this ledger. The pre-existing untracked `screenshots/baseline-local.png` remains untouched and out of scope.

The ledger distinguishes primary maker evidence, registry-date fallback, dynamic benchmark absence, exact metric/configuration limits, scope exclusions, aliases, and source-reachability limitations. It does not claim direct Coding Index verification beyond the pages and data actually retrieved.
