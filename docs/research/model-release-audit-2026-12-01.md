# Model-release audit — 2026-12-01

## Baseline, window, and policy

- **Repository/branch:** `agentic-model-release-tracker`, direct `main` working tree; no worktree and no PR.
- **Remote:** `origin` → `https://github.com/jgordijn/agentic-model-release-tracker.git`.
- **HEAD / `origin/main` before this refresh:** `81282ed671f07dce8d3784f92ec7c734a0e864b2`, `docs(research): record Pages deployment verification`, committed `2026-11-24T06:34:43Z`.
- **Latest data commit before this refresh:** `65ae3982afbb1f6db8f1eaade8bbbbe226a2825d`, `feat(data): add Ling-3.2-air release`, committed `2026-11-24T06:27:47Z`. The last data-commit date and newest tracked release date are separate facts.
- **Working-tree baseline:** 185 rows, 185 unique model names; newest tracked `releaseDate` was `2026-11-23` (`Ling-3.2-air`). The pre-existing untracked `screenshots/baseline-local.png` was left untouched. No unrelated tracked changes were present at start.
- **Research cutoff:** inclusive through `2026-12-01` in `Europe/Amsterdam`; the refresh research pass ran on `2026-12-01` after `07:00` local time.
- **Effective search window:** inclusive `2026-11-23` through `2026-12-01`, using the newest tracked release date as the lower boundary. The `Ling-3.2-air` baseline row was rechecked rather than duplicated.
- **Scope:** add only maker-released base model lines or clearly differentiated specialized-base lines relevant to programming or agentic work. Exclude product features, provider integrations, modality-only releases, quantizations, pure snapshots/checkpoints, API aliases, mini/nano/lite tiers, preview-only configurations, speed/serving variants, and fine-tuned decision/product artifacts.
- **Metric rule:** `codingIndex` is populated only from an exact Artificial Analysis Coding Index row for the exact model/configuration. Intelligence Index, Coding Agent Index, FrontierCode, Terminal-Bench, SWE-bench, DeepSWE, maker scores, and other metrics are never substituted. Unknown exact Coding Index values remain `null`. Intelligence Index is stored only in its separate fields when the exact AA model page exposes it.

## Required checklist and bounded retrieval

- The required pre-research command ran before external research: `node scripts/check-provider-releases.mjs --markdown`. Before the edit it derived `since 2026-11-23` and emitted **31 headings**: 27 configured providers plus 4 explicit missing labs.
- One bounded targeted web-search query was run for each of those 31 configured provider/missing-lab entries. Search snippets were treated only as discovery leads; no repeated broad sweep was used.
- Three narrow follow-up searches were used only for Artificial Analysis catalog leads: `Mi:dm K 3.0 Pro`, its exact AA page, and `ERNIE 5.5 Flash Preview`. The exact Step 5 and candidate pages were then fetched directly.
- A direct HTTP pass over the pre-edit configured source set covered **136 unique primary URLs**. It returned 126 HTTP 200, 7 HTTP 403, 1 HTTP 401, and 2 HTTP 404 responses. The known blocked/unavailable surfaces were IFM pages, Jiutian, xAI news, the DeepSeek news index, and the Z.ai blog; these limits were not converted into unsupported absence claims.
- The [Artificial Analysis model leaderboard](https://artificialanalysis.ai/leaderboards/models) was fetched directly with HTTP 200 and its embedded release catalog was parsed for discovery. In the window it exposed four records: the existing `Ling-3.2-air` (`2026-11-23`), `ERNIE 5.5 Flash Preview` (`2026-11-23`), `Mi:dm K 3.0 Pro` (`2026-11-29`), and `Step 5` (`2026-11-30`).
- Official Hugging Face organization API scans were used as registry fallbacks for Meta, OpenBMB, Tencent, NVIDIA, Agnes AI, InclusionAI, IBM Granite, LongCat, Thinking Machines, Arcee AI, Cohere, StepFun, and Xiaomi. Registry timestamps were treated as discovery/public-availability evidence only and reconciled against model-card semantics; quantizations, conversions, document/vision models, retrieval/decision models, and packaging were not treated as qualifying programming/agentic base releases.
- The post-edit checklist still emits 31 headings, now as 28 configured providers plus 3 explicit missing labs. The post-edit invariant URL union is 358 URLs, below the verifier's 360-URL smoke budget.

## Provider coverage and decisions

Every configured provider and explicit missing lab below was checked against its configured official source set and one bounded discovery query. “No add” means no new qualifying row was verified in the window; it does not mean every dynamic source was perfectly extractable.

### Configured providers

- **OpenAI — no add.** Official surfaces checked: [news](https://openai.com/news/), [index](https://openai.com/index/), and [model docs](https://platform.openai.com/docs/models). The current index's November 30 item is a company statement; November 24 items are science articles, and the November 23 Shirudo item is a partnership/security announcement. No newer qualifying base or specialized coding/agent model was verified; product and Codex-app material was excluded.
- **Anthropic — no add.** Official surfaces checked: [news](https://www.anthropic.com/news), [models archive](https://www.anthropic.com/news/models), [Claude Fable/Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2), and [model docs](https://docs.anthropic.com/en/docs/about-claude/models). The latest model announcement remains Claude Fable/Mythos 5.2 from November 9; later or older newsroom items do not establish an in-window model release.
- **Google — no add.** Official surfaces checked: [Gemini archive](https://blog.google/innovation-and-ai/models-and-research/gemini-models/), [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/), [developer-tools archive](https://blog.google/innovation-and-ai/technology/developers-tools/), and [Gemini API model docs](https://ai.google.dev/gemini-api/docs/models). Neon has `datePublished` November 18 and `dateModified` November 24; the modification is not a new release. The November 23 developer-tools item is file slicing/API functionality, not a model line.
- **Meta — no add.** Official surfaces checked: [Meta Hugging Face](https://huggingface.co/meta-models), [Meta AI blog](https://ai.meta.com/blog/), [Meta AI](https://www.meta.com/ai/), [Muse Wonder](https://research.meta.ai/blog/muse-wonder), [Muse Ember](https://research.meta.ai/blog/muse-ember), [developer catalog](https://developer.meta.com/ai/), and the [Muse Wonder](https://dev.meta.ai/models/muse-wonder), [Muse Spark Open](https://dev.meta.ai/models/muse-spark-open), and [Muse Ember](https://dev.meta.ai/models/muse-ember) pages. In-window registry activity was packaging or existing-family activity; no new qualifying base line was verified.
- **OpenBMB — no add.** Official surfaces checked: [Hugging Face organization](https://huggingface.co/OpenBMB), [GitHub organization](https://github.com/OpenBMB), and [MiniCPM repository](https://github.com/OpenBMB/MiniCPM). Recent activity was repository/model-card activity; no current-window qualifying model release was verified.
- **Apodex — no add.** Official surfaces checked: [home](https://www.apodex.com/), [Apodex 1.1 announcement](https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work), and [API](https://www.apodex.com/api). Apodex 1.1 remains the latest qualifying line; Mini, deep-research, product, benchmark, and integration material was excluded.
- **xAI — no add.** Official surfaces checked: [news](https://x.ai/news) and [model docs](https://docs.x.ai/developers/models). The news archive was access-limited (403), while the model docs were fetched and modified November 26; no dated in-window qualifying Grok release was verified. Voice, image/video, product, partnership, and Cursor-integration items were excluded.
- **Cursor — no add.** Official surface checked: [Cursor blog](https://cursor.com/blog). Composer history and current editor/product material were checked; product and integration announcements do not create a new dashboard base-model row.
- **Mistral — no add.** Official surfaces checked: [news](https://mistral.ai/news) and [model overview](https://docs.mistral.ai/getting-started/models/models_overview/). Documentation changes and deprecations dated November 24–30 do not establish a new model release; Mistral Large 4 remains the latest relevant line.
- **Alibaba — no add.** Official surfaces checked: [Qwen blog](https://qwenlm.github.io/blog), [Qwen blog](https://qwen.ai/blog), and [Qwen Cloud models](https://www.qwencloud.com/models). The marketplace's November 24 metadata update lists existing families; no newer qualifying release date was verified.
- **Tencent — no add; explicit scope skips.** Official surfaces checked: [UI-Mate](https://ui-mate.github.io/), [Tencent Hugging Face](https://huggingface.co/tencent), [Tencent GitHub](https://github.com/Tencent), [Hy-Memory card](https://huggingface.co/tencent/Hy-Memory-30B-A3B), [Hy-Memory repository](https://github.com/Tencent-Hunyuan/Hy-Memory), [Hy4 card](https://huggingface.co/tencent/Hy4-flash), [Hy4 repository](https://github.com/Tencent-Hunyuan/Hy4-flash), [Hy4 ModelScope](https://modelscope.cn/models/Tencent-Hunyuan/Hy4-flash), [Hunyuan product](https://cloud.tencent.com/product/hunyuan), and [TokenHub model list](https://cloud.tencent.com/document/product/1823/130051). The TokenHub page was updated November 27 and still lists existing Hy4/Hy4-flash families. `OmniEVIE-4B` is feature-extraction/retrieval, `WePocketModel` is a compact multimodal generation/embedding/decision family, `Hy-Embodied-Apexio-1.0` has no model card and is embodied/modality-focused, and WeMM-Ecom/GGUF/GPTQ cards are packaging or fine-tuned multimodal artifacts. All were skipped under the scope rules.
- **China Mobile — no add.** Official surfaces checked: [news index](https://www.10086.cn/aboutus/news/), [configured news article](https://www.10086.cn/aboutus/news/groupnews/index_detail_56169.html), [Jiutian](https://jiutian.10086.cn/), [Jiutian help center](https://jiutian.10086.cn/portal/common-helpcenter#/document/1181?platformCode=DMX_TYZX), and [JT-4.1 ModelScope](https://www.modelscope.cn/models/ChinaMobile/JT-4.1-Flash-236B-A21B). Jiutian remained 403/401; the accessible official article and registry did not expose a newer named base model.
- **DeepSeek — no add; configured news index unavailable.** Official surfaces checked: [news index](https://api-docs.deepseek.com/news/), [October release](https://api-docs.deepseek.com/news/news261017), and [transparency](https://www.deepseek.com/en/transparency/). The index returned 404; the exact older release and transparency surface were available, and no in-window qualifying replacement was inferred from the unavailable index.
- **Moonshot.ai — no add.** Official surfaces checked: [platform changelog](https://platform.moonshot.ai/blog/posts/changelog), [Moonshot](https://www.moonshot.ai/), [official Kimi account](https://x.com/Kimi_Moonshot), [Kimi blog](https://www.kimi.ai/blog/), [Kimi K3.1 Pro](https://www.kimi.ai/blog/kimi-k3-1-pro), [platform models](https://platform.kimi.ai/docs/models), and [K3.1 Pro quickstart](https://platform.kimi.ai/docs/guide/kimi-k3-1-pro-quickstart). Kimi K3.1 Pro remains the latest relevant line; Highspeed and serving variants remain collapsed.
- **MiniMax — no add; explicit scope skip.** Official surfaces checked: [news](https://www.minimax.io/news), [blog](https://www.minimax.io/blog), and [M3.1 Flash](https://www.minimax.io/blog/minimax-m31f). The [H3 article](https://www.minimax.io/blog/minimax-h3) is published July 31 and is a multimodal image/video/audio generation model; the [H3 Family article](https://www.minimax.io/blog/minimax-h3-family) is a November 26 ecosystem update about that family, not a programming/agentic base model. The November 26 internal cryptanalysis article describes an access-controlled research model, not a public release. No row was added.
- **Z.ai — no add; blog unavailable.** Official surfaces checked: [blog](https://z.ai/blog) and [release notes](https://docs.z.ai/release-notes/new-released). The blog returned 404; release notes exposed no newer qualifying GLM base line.
- **Xiaomi — no add.** Official surfaces checked: [Xiaomi MiMo GitHub](https://github.com/XiaomiMiMo), [Xiaomi MiMo Hugging Face](https://huggingface.co/XiaomiMiMo), and [MiMo-V2.6](https://mimo.xiaomi.com/mimo-v2-6). Recent MiMo-Code repository activity is a coding-agent harness; serving, audio, distillation, and existing-family artifacts were excluded.
- **NVIDIA — no add; explicit scope skips.** Official surfaces checked: [NVIDIA model catalog](https://build.nvidia.com/nvidia), [NVIDIA Hugging Face](https://huggingface.co/nvidia), and the configured [Nemotron Super VL](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16), [Nemotron Bolt](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16), and [Dory](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16) cards. The in-window `CodonFM-Encodon` cards are gene/codon foundation models, not programming/agentic model lines; reranking, speech, draft, quantization, and deployment artifacts were also excluded.
- **IFM — no add; web access limited.** Official surfaces checked: [K2](https://ifm.ai/k2/), [K2 press release](https://ifm.ai/k2/press-release/), [docs](https://docs.ifm.ai/), [Jais](https://ifm.ai/jais/), [Jais 3 press release](https://ifm.ai/jais3/press-release/), [Jais 3 blog](https://ifm.ai/blog/jais3/), [Jais docs](https://docs.ifm.ai/#/jais-3), and [Jais 3 Hugging Face collection](https://huggingface.co/collections/IFM/jais-3). Several IFM pages returned 403; the accessible collection exposed the existing Jais 3 family and conversions, not an in-window new family.
- **Agnes AI — no add; explicit scope skip.** Official surfaces checked: [home](https://agnes-ai.com/), [Agnes 3.0 Flash docs](https://www.agnes-ai.com/zh-Hans/docs/agnes-30-flash), [Agnes 2.5 Pro Theta docs](https://www.agnes-ai.com/zh-Hans/docs/agnes-25-pro-theta), [platform](https://platform.agnes-ai.com), [GitHub organization](https://github.com/AgnesAI-Labs), [Agnes 3.0 Qwen repository](https://github.com/AgnesAI-Labs/Agnes-3.0-Qwen), [Hugging Face organization](https://huggingface.co/Agnes-AI), and [Agnes 3.0 Qwen card](https://huggingface.co/Agnes-AI/Agnes-3.0-Qwen). The `Agnes-Video-H3-MoE` registry card is video-only and outside the window; no qualifying coding/agentic base release was verified.
- **InclusionAI — no new row; explicit scope skips and baseline recheck.** Official surfaces checked: [Hugging Face organization](https://huggingface.co/inclusionAI), [Ling-3.0-flash-VL](https://huggingface.co/inclusionAI/Ling-3.0-flash-VL), [model index](https://www.inclusion-ai.org/model), [LLaDA-UI](https://www.inclusion-ai.org/LLaDA-UI/), [GitHub organization](https://github.com/inclusionAI), [official account](https://x.com/AntLingAGI), [Ling Sante](https://huggingface.co/inclusionAI/Ling-3.0-flash-Sante), [LingSante 3.1](https://huggingface.co/inclusionAI/LingSante-3.1-flash), [Ling 3.2 air](https://huggingface.co/inclusionAI/Ling-3.2-air), [LingSante ModelScope](https://www.modelscope.cn/models/inclusionAI/LingSante-3.1-flash), [Ling 3.2 ModelScope](https://www.modelscope.cn/models/inclusionAI/Ling-3.2-air), [LBS-27B](https://huggingface.co/inclusionAI/LBS-27B), and [UI-Venus LBS](https://github.com/inclusionAI/UI-Venus/tree/LBS). In-window registry cards `ZwZ2-27B-Qwen3.8` (visual reasoning), `SingVL_S1_27B` (decision/vision), `Ming-Image`, `Skill-Venus-Embedding`, and probes were excluded as vision, image, embedding, decision, or probe artifacts. Existing `Ling-3.2-air` remains the latest qualifying InclusionAI row.
- **Inception — no add.** Official surfaces checked: [home](https://inceptionlabs.ai/), [Mercury 2.5](https://inceptionlabs.ai/blog/introducing-mercury-2-5), [Mercury 3](https://inceptionlabs.ai/blog/introducing-mercury-3), [models](https://inceptionlabs.ai/models), and [docs](https://docs.inceptionlabs.ai/get-started). Mercury 3 remains the latest relevant model; voice, router, and platform offerings were excluded.
- **IBM Granite — no add; explicit scope skip.** Official surfaces checked: [Granite 4.2 announcement](https://research.ibm.com/blog/introducing-granite-4-2), [Granite](https://www.ibm.com/granite), and [Hugging Face organization](https://huggingface.co/ibm-granite). `Granite Docling V2` cards created November 23/26 are vision-language document conversion/OCR models, not programming/agentic base lines; speech, vision, embedding, and quantized artifacts were excluded.
- **LongCat — no add.** Official surfaces checked: [home](https://longcat.ai/), [LongCat 2.0](https://longcat.ai/blog/longcat-2.0), [LongCat 2.5](https://longcat.ai/blog/longcat-2.5), [Hugging Face organization](https://huggingface.co/meituan-longcat), and [GitHub organization](https://github.com/meituan-longcat). No current-window general programming/agentic base release was verified; video/avatar artifacts were excluded.
- **Thinking Machines — no add; baseline recheck.** Official surfaces checked: [home](https://thinkingmachines.ai/), [Inkling 2 Small](https://thinkingmachines.ai/news/inkling-2-small/), [Hugging Face article](https://huggingface.co/blog/thinkingmachines-inkling), [Hugging Face organization](https://huggingface.co/thinkingmachines), [TML-d24-varloop](https://huggingface.co/thinkingmachines/TML-d24-varloop-research), and [GitHub organization](https://github.com/thinking-machines-lab). Inkling 2 Mini is an excluded Mini tier and remains outside the current window; no newer qualifying line was verified.
- **Arcee AI — no add.** Official surfaces checked: [home](https://arcee.ai/), [Trinity](https://arcee.ai/trinity), [Hugging Face organization](https://huggingface.co/arcee-ai), and [model docs](https://docs.arcee.ai/get-started/models-overview). The November 26 docs modification is not a new Trinity release; preview, Mini, Nano, and packaging activity remains excluded.
- **Celeris — no add.** Official surfaces checked: [home](https://celeris.ai/), [Celeris 1](https://celeris.ai/celeris-1), [Celeris 1 Magnus](https://celeris.ai/celeris-1-magnus), and [blog](https://celeris.ai/blog). No current-window model release was exposed.
- **StepFun — add one; promoted from missing lab to configured provider.** Official surfaces checked: [StepFun home](https://www.stepfun.com/), the exact [Step 5 maker page](https://www.stepfun.com/step-5), [StepFun Hugging Face](https://huggingface.co/stepfun-ai), and exact [Step 5 API docs](https://platform.stepfun.ai/docs/en/guides/models/step-5). The maker page describes Step 5 as an upgraded flagship for agentic work, coding/software engineering, tool use, and long-running tasks, and the API docs identify model ID `step-5`. The page says it is released “today” but exposes no calendar date in the fetched HTML; the exact AA page/catalog supplies the `2026-11-30` release-date fallback. Step 5 Preview was checked separately and remains excluded as a prior preview-only configuration, not a second row.

### Explicitly missing labs

- **Amazon — no add; remains missing.** Official surfaces checked: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/) and [Amazon Science RSS](https://www.amazon.science/index.rss). Current entries were product/features/integrations; no Amazon Nova/base-model release was verified.
- **Cohere — no add; remains missing.** Official surfaces checked: [Cohere blog](https://cohere.com/blog), [Cohere changelog](https://docs.cohere.com/changelog), and [CohereLabs Hugging Face](https://huggingface.co/CohereLabs). The November 30 blog item concerns an agent harness; recent HF activity is tiny Aya/translation or model-card modification activity. No qualifying programming/agentic base model was verified.
- **AI21 Labs — no add; remains missing.** Official surfaces checked: [AI21 blog](https://www.ai21.com/blog) and [AI21 Studio](https://studio.ai21.com/). No dated in-window Jamba/base-model release was exposed; coverage remains limited to the configured surfaces.

## Candidate ledger and discovery leads

| Candidate / lead | Provider | Evidence | Decision | Exact Artificial Analysis Coding Index |
|---|---|---|---|---|
| **Step 5** | StepFun | Official maker page and API docs establish a new available agentic/coding flagship; exact AA page/catalog date `2026-11-30` supplies the date fallback. | **Add** one `base` row; promote StepFun from missing lab to configured provider. | **Unknown/null.** Exact [AA Step 5 page](https://artificialanalysis.ai/models/step-5) exposes Intelligence Index 40 only. [Easy Benchmarks exact page](https://easy-benchmarks.com/models/step-5) returned Model Not Found. |
| Ling-3.2-air | InclusionAI | Existing baseline row; exact AA page still reports release November 23 and Intelligence Index 23. | **Recheck only; no duplicate.** | Remains null; no exact Coding Index field. |
| **Mi:dm K 3.0 Pro** | Korea Telecom | AA catalog/detail page reports release November 29, Intelligence Index 11, and creator Korea Telecom. Direct checks of [KT AX](https://ai.kt.com/), [KT](https://www.kt.com/), and [KT corporate](https://corp.kt.com/) did not expose a maker release/model card for this exact name. | **Unresolved; no row.** The benchmark catalog cannot replace a primary maker source. Korea Telecom was not added to the checklist because a qualifying maker release could not be verified. | No exact Coding Index field; [Easy Benchmarks exact page](https://easy-benchmarks.com/models/midm-k-3-0-pro) returned Model Not Found. |
| **ERNIE 5.5 Flash Preview** | Baidu | AA catalog/detail page reports November 23 and identifies the model as a Preview, open-weight text model. | **Skip.** Preview-only scope exclusion; no row and no new provider promotion. | No exact Coding Index field was used; the AA page reports Intelligence Index 31 only. |
| Tencent `OmniEVIE-4B` | Tencent | HF registry created November 24; feature-extraction/retrieval model. | **Skip:** modality/application-focused, not a programming/agentic base line. | Not stored. |
| Tencent `WePocketModel1.0` family | Tencent | HF cards created November 23–25; one shared multimodal generation/embedding/decision backbone with MLX/quantized variants. | **Skip:** compact multimodal/decision family and packaging, not a qualifying programming/agentic base line. | Not stored. |
| InclusionAI `ZwZ2-27B-Qwen3.8` / `SingVL_S1_27B` | InclusionAI | HF cards created November 30/December 1; visual reasoning and decision/vision models. | **Skip:** vision/decision scope, not programming/agentic base lines. | Not stored. |
| IBM `Granite Docling V2` | IBM Granite | HF cards created November 23/26; document conversion/OCR vision-language models. | **Skip:** modality/document-specialized scope. | Not stored. |
| NVIDIA `CodonFM-Encodon` | NVIDIA | HF cards created November 24/25; codon/gene foundation models. | **Skip:** biology-domain model, not programming/agentic scope. | Not stored. |
| MiniMax H3 / H3 Family | MiniMax | Official H3 article is dated July 31; H3 Family article is dated November 26 and describes a video/image/audio generation ecosystem. | **Skip:** modality-only generation and ecosystem update; no new programming/agentic base line. | Not stored. |

## Exact score and configuration audit

- **Rows added:** one — `Step 5`, dated `2026-11-30`, `releaseCategory: "base"`, `focus: ["agentic", "programming"]`.
- **Rows with changed Coding Index:** none.
- **New Coding Index value:** none. `Step 5.codingIndex` remains `null`; no sibling, family, Intelligence Index, FrontierCode, Terminal-Bench, SWE-Sweep, DeepSWE, or maker score was substituted.
- **Separate Intelligence Index value:** `40`, exact [Artificial Analysis Step 5 model page](https://artificialanalysis.ai/models/step-5), representative configuration `default`/no suffix. This is stored only in `intelligenceIndex`, `intelligenceIndexConfiguration`, and `intelligenceIndexSourceUrl`; it is not a Coding Index.
- **Exact benchmark evidence:** the AA Step 5 page was fetched directly with HTTP 200 and reports Intelligence Index 40; it exposes no exact dashboard Coding Index field. The [StepFun maker page](https://www.stepfun.com/step-5) and [official API docs](https://platform.stepfun.ai/docs/en/guides/models/step-5) establish coding/agentic scope and availability. The exact [Easy Benchmarks page](https://easy-benchmarks.com/models/step-5) returned `Model Not Found`; no mirror-derived score was used.
- **Configuration:** no Coding Index configuration is applicable because no exact Coding Index row/value was available. No `max`, `xhigh`, `high`, or other effort value was invented.
- **Alias policy:** canonical maker/API identity is `Step 5` / `step-5`; `Step 5 Preview` is a prior preview-only release and is not an alias or second row.

## Evidence limits

- Search retrieval was bounded to one provider query per configured provider/missing lab (31 total), plus narrow exact follow-ups for benchmark leads. Empty search results were not treated as proof of absence; configured official surfaces, registries, and exact pages were checked directly.
- Provider pages and registries are dynamic. The known direct-fetch limitations were IFM 403s, Jiutian 403/401, xAI news 403, the DeepSeek news index 404, and the Z.ai blog 404. Alternative configured/official surfaces were used where available.
- HF `createdAt`, ModelScope `dateModified`, and AA catalog release dates were used only as explicit fallback/discovery evidence when maker pages did not provide a calendar date. They did not override an explicit maker availability date.
- Artificial Analysis was used for exact model identity, release-date discovery, and separate Intelligence Index auditing. The live pages are Intelligence Index-oriented for the new row; visible coding-related text and non-Coding benchmark scores were not treated as a Coding Index score.
- No user-provided screenshot or visual-only evidence was used. No mirror-derived score was stored. The Korea Telecom lead remains unresolved because its maker release source was not independently verified.

## Machine-readable refresh facts

```json
{
  "cutoff": "2026-12-01",
  "window": {"fromInclusive": "2026-11-23", "toInclusive": "2026-12-01"},
  "baseline": {
    "rows": 185,
    "uniqueModels": 185,
    "newestReleaseDate": "2026-11-23",
    "head": "81282ed671f07dce8d3784f92ec7c734a0e864b2",
    "latestDataCommit": "65ae3982afbb1f6db8f1eaade8bbbbe226a2825d"
  },
  "newRows": [
    {
      "model": "Step 5",
      "provider": "StepFun",
      "releaseDate": "2026-11-30",
      "releaseCategory": "base",
      "focus": ["agentic", "programming"],
      "codingIndex": null,
      "intelligenceIndex": 40,
      "intelligenceIndexConfiguration": "default",
      "sourceUrl": "https://www.stepfun.com/step-5",
      "intelligenceIndexSourceUrl": "https://artificialanalysis.ai/models/step-5",
      "aliases": ["step-5"]
    }
  ],
  "scoreEvidence": {
    "metric": "Artificial Analysis Coding Index",
    "exactModelUrl": "https://artificialanalysis.ai/models/step-5",
    "retrieved": "2026-12-01",
    "codingIndex": "unknown",
    "configuration": "not applicable; no exact Coding Index row/value",
    "easyBenchmarksExactAlias": "Model Not Found",
    "mirror": "not used"
  },
  "finalInvariantTarget": {
    "rows": 186,
    "uniqueModels": 186,
    "newestReleaseDate": "2026-11-30",
    "configuredProviders": 28,
    "missingLabs": 3,
    "checklistHeadings": 31,
    "urlUnion": 358
  }
}
```

## Verification at edit stage

- **Expected final dataset:** 186 rows, 186 unique model names; newest `releaseDate` `2026-11-30`.
- **Cache key:** `20261201a` in `index.html`, the `src/app.js` model-data import, and the `src/app.js` dashboard-logic import.
- **Intended tracked paths:** `src/modelData.js`, `scripts/provider-release-sources.json`, `index.html`, `src/app.js`, `scripts/verify-model-refresh.mjs`, `tests/modelData.test.js`, `tests/staticAssets.test.js`, and this ledger. The pre-existing untracked screenshot remains untouched and uncommitted.
- **Tests:** `npm test` — **125 passed, 0 failed**.
- **Dataset/checklist invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-01` — **186 rows**, **186 unique models**, newest `2026-11-30`, **28 configured providers**, **3 missing labs**, **31 checklist headings**, **358 URL union**, no invariant errors.
- **Provider checklist:** `node scripts/check-provider-releases.mjs --markdown` after the edit emitted **31 provider headings** and now defaults to `since 2026-11-30`; the pre-edit run defining the research window defaulted to `since 2026-11-23`.
- **Diff hygiene:** `git diff --check` passed before the final review gate.
- **HTTP smoke/source check:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-01 --http` checked **358 URLs**. Its first final pass returned **300 HTTP 2xx** and **58 non-2xx/network results**; a retry with `NODE_OPTIONS=--dns-result-order=ipv4first` returned **297 HTTP 2xx** and **61 non-2xx/network results**. The concurrent verifier intermittently failed the new StepFun maker URL and the existing ModelScope URL, while the required sequential fallback probes returned HTTP **200** with `text/html` for `https://www.stepfun.com/step-5`, `https://platform.stepfun.ai/docs/en/guides/models/step-5`, and `https://artificialanalysis.ai/models/step-5`. The exact Easy Benchmarks page fetched successfully and returned `Model Not Found`, as expected for an unknown Coding Index. Known persistent non-2xx source limitations remain documented above; no new score or source claim depends on them.
- **Critical review:** a bounded fresh-context read-only reviewer returned **PASS** with no critical or important findings. It independently confirmed the Step 5 scope/provenance/metric separation, StepFun checklist promotion, 186-row invariants, the seven intended tracked files, the complete 138-URL post-edit primary-source set, and the untouched untracked screenshot. The only minor observation—the pending placeholders in this section—was fixed here; the follow-up verification suite and second bounded follow-up review also completed with **PASS**.

## Publication and live verification

- **Refresh commit:** `6e6081ceae68e2f1e34eef85b5e2dc3e939731d5` (`feat(data): add Step 5 release`) was pushed directly to `origin/main`; `git ls-remote` read back the same SHA.
- **GitHub Actions Pages run:** [46591813878](https://github.com/jgordijn/agentic-model-release-tracker/actions/runs/46591813878), head SHA `6e6081ceae68e2f1e34eef85b5e2dc3e939731d5`, completed **success**. Both the `test` job and `deploy` job passed; the workflow's artifact-metadata settling wait also passed.
- **Pages API:** reports `status: built`, workflow deployment from `main`, and live URL `https://jgordijn.github.io/agentic-model-release-tracker/`.
- **Live cache-busted verification:** `https://jgordijn.github.io/agentic-model-release-tracker/?commit=6e6081ceae68e2f1e34eef85b5e2dc3e939731d5` returned HTTP 200 `text/html`. The deployed `app.js`, `modelData.js`, and `dashboardLogic.js` imports resolved with HTTP 200 and JavaScript MIME types using `v=20261201a` plus the same commit cachebuster. Deployed `modelData.js` contained **186** `release({ ... })` rows, `Step 5`, `releaseDate: "2026-11-30"`, and `https://artificialanalysis.ai/models/step-5`; the live HTML/app imports contained cache key `20261201a`.
