# Model-release audit — 2026-12-20

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Run timestamp:** `2026-12-20T07:00:00+01:00` (`2026-12-20T06:00:00Z`, Europe/Amsterdam).
- **Initial working tree:** `main...origin/main [ahead 1]`; the local `HEAD` was the intended prior refresh commit `d919cd08e801b04835c02fedd2c8d9bcad63eb6d` (`feat(data): add December 18 agentic model releases`). The only pre-existing filesystem change was the allowed untracked `screenshots/baseline-local.png`. There were no unrelated tracked changes. Nothing was reset, stashed, deleted, or overwritten.
- **Remote baseline:** `origin/main` was `38bf8d394f6b707047e026956bd96e77e7fb6b6c` (`feat(data): add December 15-16 agentic model releases`); the local December 19 refresh remained ahead and is intentionally preserved for this direct publication.
- **Working baseline data:** 203 unique rows; newest tracked `releaseDate` `2026-12-18` (`Gemini Helium` and `Muse Glimmer 1.5`).
- **Research boundary:** inclusive from the newest tracked release date (`2026-12-18`) through cutoff `2026-12-20` in Europe/Amsterdam. Registry records older than the boundary were recorded as pre-window discovery leads, not silently promoted into this refresh.
- **Final dataset:** 204 unique rows; newest release remains `2026-12-18`; one new qualifying row was added.

## Inclusion and score policy

- Include only a base model or a clearly distinguished specialized-base model relevant to programming or agentic work.
- Exclude product features, partner/provider integrations, preview-only models/configurations, mini/nano/lite tiers, modality-only releases, quantizations, checkpoints, pure snapshots, rolling aliases, serving/price variants, and adapter-only revisions.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model and effort/configuration. Intelligence Index, Decision Index, Agentic Index, FrontierCode, Terminal-Bench, SWE-bench, maker scores, and other metrics are not substitutes.
- The new row deliberately retains `codingIndex: null`; no sibling/family score, maker score, Terminal-Bench result, SWE-bench result, or Intelligence Index value was copied.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before research. The checklist emitted all 32 configured providers and both explicit missing labs (34 headings) exactly once. It was rerun after the NVIDIA source-set update with the same complete coverage.
2. Used one bounded discovery search pass for every configured provider and explicit missing lab (34 targeted queries), plus two narrow exact follow-ups for the Qwen4-35B-A3B and Nemotron-Labs Cascade-3 candidates. Search snippets were discovery leads only; maker pages, official registries, official GitHub/Hugging Face pages, and direct official archives controlled scope and dates.
3. Directly fetched the configured official primary-source set after the source-config update: **170 URLs**, **158 HTTP 2xx**, **8 non-2xx**, and **4 network failures**. Non-2xx/network limits were retained rather than treated as evidence of absence:
   - `x.ai/news`: 403;
   - DeepSeek news root and `z.ai/blog`: 404;
   - five IFM pages: 403;
   - four China Mobile/Jiutian pages: transient fetch failures.
4. Scanned the official Hugging Face model registries for the configured organizations that expose HF APIs, filtering `createdAt >= 2026-12-18`. The qualifying discovery was NVIDIA's `Nemotron-Labs-Cascade-3-30B-A3B`; other current activity was packaging, quantization, a disallowed tier, an older release, or non-model activity. The Qwen4-35B-A3B card was created `2026-12-03`, outside this run's window, and was not added.
5. Fetched the live Artificial Analysis model leaderboard HTML and searched it for Cascade-3 identity/aliases; no Cascade-3 row was present. Exact Artificial Analysis candidate URLs returned 404. The exact Easy Benchmarks model URL returned HTTP 200, but the retrieved page did not expose a verifiable displayed Coding Index value for this model. These sources therefore support an unknown score, not a score claim.
6. The bounded source scan and dynamic benchmark fetch were performed read-only before implementation. No benchmark mirror value was described as direct Artificial Analysis evidence.

## Provider coverage and decisions

All 32 configured providers and both explicit missing labs received an explicit decision. The table carries forward the prior December 19 audit's verified coverage for releases through December 18 and records the current December 19–20 pass. Current-date strings on registry/activity pages were not treated as model release dates unless the same record established model identity and availability semantics.

| Provider / lab | Official surfaces checked in this run | Decision and reason |
|---|---|---|
| OpenAI | [news](https://openai.com/news/), [index](https://openai.com/index/), API model surface | **Skip.** December 18 entries are GPT-Live-1.2/full-duplex video and ChatGPT/product/research material. The exact GPT-5.3-Codex page is dated February 5, 2026; Codex-Spark is dated February 12 and explicitly a research preview and smaller model. No December 19–20 qualifying base line. |
| Anthropic | [newsroom](https://www.anthropic.com/news), [model docs](https://docs.anthropic.com/en/docs/about-claude/models), exact Claude pages | **Skip.** December 20 is Claude Conjectures, a research/catalog and grant announcement; December 18 is safeguards material. No new Claude model was verified. |
| Google | [Gemini archive](https://blog.google/innovation-and-ai/models-and-research/gemini-models/), developer surfaces, API models, [Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) | **Skip.** Gemini Helium is already tracked at December 18. Gemini 4 Neon and Carbon are older tracked releases; Gemma 4 12B is June 3 and pre-window. No later qualifying model. |
| Meta | [research index](https://research.meta.ai/blog/), [Muse Glimmer 1.5](https://research.meta.ai/blog/muse-glimmer-1-5), [HF organization](https://huggingface.co/meta-models), developer-model surfaces | **Skip.** Muse Glimmer 1.5 is already tracked at December 18. Current HF activity is Glimmer packaging/assistant/GGUF/ExecuTorch artifacts, not a new base line. |
| OpenBMB | [HF organization](https://huggingface.co/OpenBMB), [GitHub](https://github.com/OpenBMB), [MiniCPM repository](https://github.com/OpenBMB/MiniCPM), [MiniCPM5 card](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B) | **Skip.** Current activity is MiniCPM5 packaging, discussions, checkpoints, and datasets; the qualifying MiniCPM5 release is already tracked from December 3. |
| Apodex | [home](https://www.apodex.com/), [blog](https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work), [API](https://www.apodex.com/api) | **Skip.** Latest qualifying model article remains Apodex 1.1 from August; November material is research/product context, not a new model. |
| xAI | [news](https://x.ai/news), model docs | **Skip with evidence limit.** The archive was 403 in the direct scan, but the configured archive/search pass exposes Grok 4.7 from September as current and no December model. No later qualifying model was verified. |
| Cursor | [blog](https://cursor.com/blog), Composer pages/changelog | **Skip.** Current material is product, multiplayer agents, SDK, security, or integration work; no Cursor-owned model release after the tracked Composer lines. |
| Mistral | [news](https://mistral.ai/news), [model docs](https://docs.mistral.ai/getting-started/models/models_overview/) | **Skip.** Mistral 5 Nano/Flash are public previews from December 17 and excluded; current archive material after the boundary is not a qualifying new base line. |
| Alibaba | [Qwen blog](https://qwen.ai/blog), [Qwen Cloud models](https://www.qwencloud.com/models), [Qwen4-35B-A3B page](https://www.qwencloud.com/models/qwen4-35b-a3b), [HF card](https://huggingface.co/Qwen/Qwen4-35B-A3B) | **Skip for this window.** Qwen4-35B-A3B is a real agentic/coding model, but the official HF registry `createdAt` is December 3, 2026, outside the December 18–20 boundary; the Qwen Cloud page only says “released in December 2026” and does not establish a December 18–20 availability date. It remains a pre-window discovery lead, not a current omission claim. No new in-window Qwen family was verified. |
| ByteDance Seed | [release announcements](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement), [model list](https://ark.volcengine.com/region:cn-beijing/docs/model-list), [deep-thinking docs](https://ark.volcengine.com/region:cn-beijing/docs/deep-thinking) | **Skip.** December 18–19 updates repeat the existing December 15 Seed/Coze releases, rolling `doubao-seed-evolving`, Seedance video, and invited-test Seed World. Rolling updates, preview/world models, and modality-only releases are excluded. |
| Tencent | [HF organization](https://huggingface.co/tencent), [GitHub](https://github.com/Tencent), [TokenHub model list](https://cloud.tencent.com/document/product/1823/130051), existing Hy4 surfaces | **Skip.** Current activity is organization/repository activity, packaging, or a pre-window Qwen4-35B-A3B DSpine artifact; no new Tencent base line after December 18. |
| China Mobile | [10086 news](https://www.10086.cn/aboutus/news/), [Jiutian](https://jiutian.10086.cn/), [JT-4.1 card](https://www.modelscope.cn/models/ChinaMobile/JT-4.1-Flash-236B-A21B) | **Skip with evidence limit.** The China Mobile/Jiutian surfaces were transiently unreachable in the direct scan; the bounded search/checklist pass exposed no later qualifying model. |
| DeepSeek | [API news](https://api-docs.deepseek.com/news/), [transparency](https://www.deepseek.com/en/transparency/), official registry surfaces | **Skip.** DeepSeek V4.1 Flash 1214 from December 14 remains the latest qualifying release. No later model was verified. |
| Moonshot.ai | [Kimi blog](https://www.kimi.ai/blog/), [platform changelog](https://platform.moonshot.ai/blog/posts/changelog), model docs, official X surface | **Skip.** No post-boundary Kimi family or specialized base line was exposed. |
| MiniMax | [news](https://www.minimax.io/news), [blog](https://www.minimax.io/blog), exact [M4](https://www.minimax.io/blog/m4) page | **Skip.** MiniMax M4 from December 4 remains latest; December 19–20 page activity is research/product material, not a new model. |
| Z.ai | [release notes](https://docs.z.ai/release-notes/new-released), [GLM-5.4 docs](https://docs.z.ai/guides/llm/glm-5.4), blog root | **Skip with evidence limit.** GLM-5.4 from December 2 remains latest; the blog root was 404 and no later qualifying model was verified through the configured docs/archive surfaces. |
| Xiaomi | [MiMo GitHub](https://github.com/XiaomiMiMo), [HF organization](https://huggingface.co/XiaomiMiMo), [MiMo site](https://mimo.xiaomi.com/mimo-v2-6) | **Skip.** Current repository activity did not establish a new model release after the tracked MiMo family. |
| NVIDIA | [HF organization](https://huggingface.co/nvidia), [Nemotron research](https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/), [Cascade-3 card](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B), existing Nemotron cards | **Add `Nemotron-Labs Cascade-3-30B-A3B` (`2026-12-18`).** Official NVIDIA research page is published December 18 and describes an open 30B/3B-active agentic coding model; exact scope and aliases are documented below. Existing Dory/Sigma/Decision artifacts and formats remain separate prior decisions. |
| IFM | [K2](https://ifm.ai/k2/), [Jais 3](https://ifm.ai/jais3/press-release/), docs, [HF collection](https://huggingface.co/collections/IFM/jais-3) | **Skip with evidence limit.** IFM pages remained 403 in the direct scan; HF registry activity is older K2 Horizon packaging and no qualifying December 18–20 model. |
| Agnes AI | [docs](https://www.agnes-ai.com/zh-Hans/docs/agnes-30-flash), [HF organization](https://huggingface.co/Agnes-AI), [GitHub organization](https://github.com/AgnesAI-Labs), platform surfaces | **Skip.** Current GitHub activity does not establish a new model; the latest qualifying Agnes model remains November 15/9-era material. |
| InclusionAI | [model catalog](https://www.inclusion-ai.org/model), [HF organization](https://huggingface.co/inclusionAI), [GitHub](https://github.com/inclusionAI), Ant Ling developer surfaces | **Skip.** Current activity is existing Ling packaging/updates; the latest qualifying tracked family is Ling 3.2 Flash from December 7. |
| Inception | [home](https://inceptionlabs.ai/), [models](https://inceptionlabs.ai/models), [blog](https://inceptionlabs.ai/blog), docs | **Skip.** Mercury 3 remains current; no later qualifying language model was verified. |
| IBM Granite | [Granite research](https://research.ibm.com/blog/introducing-granite-4-2), [HF organization](https://huggingface.co/ibm-granite), exact Granite Switch materials | **Skip.** Granite 4.2 is an August release; current page-date hits come from related December posts. Granite Switch 4.1.2/4.2 preview is a revision/preview path, not a distinct qualifying base release. |
| LongCat | [home](https://longcat.ai/), [LongCat 2.5](https://longcat.ai/blog/longcat-2.5), [HF](https://huggingface.co/meituan-longcat), [GitHub](https://github.com/meituan-longcat) | **Skip.** Current HF/GitHub activity is audio, search, or repository activity; LongCat 2.5 remains latest qualifying base line. |
| Thinking Machines | [home](https://thinkingmachines.ai/), [Inkling 2 Small](https://thinkingmachines.ai/news/inkling-2-small/), [HF](https://huggingface.co/thinkingmachines), [GitHub](https://github.com/thinking-machines-lab) | **Skip.** Inkling 2 Mini/Base artifacts are disallowed mini/base-checkpoint variants; no newer qualifying base line. |
| Arcee AI | [home](https://arcee.ai/), [Trinity](https://arcee.ai/trinity), [HF](https://huggingface.co/arcee-ai), docs | **Skip.** No post-boundary model; preview/tier/format variants remain excluded. |
| Celeris | [blog](https://celeris.ai/blog), [Celeris-1 Magnus](https://celeris.ai/celeris-1-magnus) | **Skip.** December 18 is a Celeris/SambaNova partnership announcement, not a new model. |
| StepFun | [home](https://www.stepfun.com/), [Step 5](https://www.stepfun.com/step-5), docs, [HF](https://huggingface.co/stepfun-ai) | **Skip.** Step 5 remains latest; current HF activity does not establish a new qualifying model. |
| Amazon | [AWS What's New](https://aws.amazon.com/about-aws/whats-new/), [Amazon Science RSS](https://www.amazon.science/index.rss), [Amazon-FMR HF](https://huggingface.co/Amazon-FMR), Ergo pages | **Skip.** Amazon Ergo from December 1 remains latest; current registry activity is Ergo packaging. |
| Nanbeige | [HF organization](https://huggingface.co/Nanbeige), [Nanbeige4.3 card](https://huggingface.co/Nanbeige/Nanbeige4.3-3B), ModelScope/GitHub/X surfaces | **Skip.** Current activity is quantization/serving artifacts for the tracked December 8 release. |
| Microsoft | [Microsoft AI](https://microsoft.ai/), models/blog surfaces, [Foundry catalog](https://ai.azure.com/catalog/models/mai-code-2-1) | **Skip.** No post-boundary programming/agentic base model; current activity is product/speech/catalog material. |
| Cohere *(explicit missing lab)* | [blog](https://cohere.com/blog), [HF organization](https://huggingface.co/CohereLabs), docs/changelog | **Skip.** North Code is a sovereign enterprise coding platform/harness; current HF activity is speech/translation/packaging. No qualifying base model. |
| AI21 Labs *(explicit missing lab)* | [blog](https://www.ai21.com/blog), Studio surface | **Skip.** No current model release was verified; December material is platform/product context. |

## Added row and exact provenance

### Nemotron-Labs Cascade-3-30B-A3B — NVIDIA

- **Release date:** `2026-12-18`, from the official NVIDIA Nemotron research page's `Published: December 18, 2026` marker.
- **Maker source:** [NVIDIA Nemotron-Labs Cascade-3](https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/).
- **Official model card:** [nvidia/Nemotron-Labs-Cascade-3-30B-A3B](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B), whose official registry record has `createdAt: 2026-12-18T05:31:50Z` and `lastModified: 2026-12-19T00:12:06Z`.
- **Canonical display/aliases:** `Nemotron-Labs Cascade-3-30B-A3B`; `Nemotron-Labs-Cascade-3-30B-A3B`; `nvidia/Nemotron-Labs-Cascade-3-30B-A3B`; `nemotron-cascade-3`.
- **Scope:** `specialized-base`. The maker describes an open 30B MoE model with 3B activated parameters, trained for agentic coding across software engineering, terminal use, front-end coding, cybersecurity, and 3D creation. This is a distinct post-trained Cascade-3 family line, not a BF16/quantized packaging row, API alias, or product integration.
- **Exact Coding Index:** `codingIndex: null`.
- **Benchmark audit:** `https://artificialanalysis.ai/models/nemotron-labs-cascade-3-30b-a3b` and `https://artificialanalysis.ai/models/nemotron-cascade-3-30b-a3b` both returned 404; the fetched [Artificial Analysis model leaderboard](https://artificialanalysis.ai/leaderboards/models) contained no Cascade-3 identity or alias; the exact [Easy Benchmarks page](https://easy-benchmarks.com/models/nemotron-labs-cascade-3-30b-a3b) was reachable but did not expose a verifiable displayed Coding Index value in the retrieved page. No effort/configuration was selected and no score was copied from NVIDIA's SWE-bench, Terminal-Bench, or other reported metrics.
- **Evidence limitation:** the exact AA row is not yet independently verifiable. The mirror was used only as a secondary existence/page check, not as direct AA evidence.

## Explicit skips and pre-window discovery leads

- **Qwen4-35B-A3B:** official HF registry `createdAt` is December 3, 2026 and the Qwen Cloud page only says “released in December 2026”; this is outside the current December 18–20 window. It remains a discovery lead for a future correction or bounded historical audit, not a current row.
- **OpenAI GPT-5.3-Codex / Codex-Spark:** the exact maker pages are February releases; Codex-Spark is explicitly a research preview and smaller model, so neither is a current December candidate.
- **Google Gemma 4 12B:** official maker page is June 3, 2026 and its laptop/edge size is outside the current window; no current row added.
- **Mistral 5 Nano/Flash:** public previews from December 17; preview-only and Nano-tier exclusions apply.
- **ByteDance Seed World:** invited-test world-model preview; excluded. Seed-Evolving is a rolling update under an existing ID; excluded.
- **IBM Granite Switch:** revision/preview path with adapters/routing helpers, not a new base model.
- **Current-date GitHub/HF organization activity:** activity timestamps alone were not treated as model release dates. Dory formats, MiniCPM5 artifacts, Muse Glimmer packaging, Inkling Mini/Base, Ergo packaging, and other registry artifacts remain collapsed/excluded under project rules.

## Score and snapshot audit

- No existing `codingIndex` or `scoreSourceUrl` changed.
- The added Cascade-3 row has no exact Coding Index value. Direct AA candidate pages were 404 and the live leaderboard had no exact row.
- No mirror-derived score, screenshot-only evidence, Intelligence Index, Decision Index, Agentic Index, SWE-bench, Terminal-Bench, maker score, or sibling/family score was substituted.
- No benchmark effort/configuration was selected for the new row because no exact Coding Index row was verifiable.

## Verification before publication

- **Dataset invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-20` passed: **204 rows**, **204 unique models**, newest `2026-12-18`, **32 configured providers**, **2 missing labs**, **34 checklist headings**, **409 URL union**, 0 invariant errors.
- **Provider checklist:** `node scripts/check-provider-releases.mjs --markdown` emitted all 32 configured provider headings and both missing-lab headings exactly once; NVIDIA's Cascade-3 source and queries are covered by the config and tests.
- **Tests:** `npm test` passed **138/138**.
- **Diff hygiene:** `git diff --check` passed.
- **Cache key:** `20261220a` is present in `index.html` and the `src/app.js` imports for `modelData.js` and `dashboardLogic.js`; the prior `20261219a` key is absent from the HTML/app shell.
- **Bounded official-source scan:** 170 configured primary URLs: 158 HTTP 2xx, 8 non-2xx, 4 network failures. Known limitations are recorded above; the new NVIDIA maker and exact HF card both returned 2xx.
- **Bounded HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-20 --http` checked **409 URLs**: **397 HTTP 2xx**, **12 non-2xx/network results**, and 0 invariant errors. The two new NVIDIA URLs passed; the non-2xx/network set consists of known stale/blocked IFM, xAI, Z.ai, DeepSeek, Agnes/Ling candidate URLs, and China Mobile/Jiutian reachability limits listed by the command output.
- **Intended tracked paths:** `src/modelData.js`, `scripts/provider-release-sources.json`, `scripts/verify-model-refresh.mjs`, `index.html`, `src/app.js`, `tests/modelData.test.js`, `tests/staticAssets.test.js`, and this ledger. The pre-existing untracked `screenshots/baseline-local.png` remains untouched and out of scope.

This ledger distinguishes primary maker evidence, registry discovery, dynamic benchmark evidence, exact metric/configuration limits, scope exclusions, aliases, and source-reachability limitations. It does not claim direct benchmark verification beyond the pages and data actually retrieved.
