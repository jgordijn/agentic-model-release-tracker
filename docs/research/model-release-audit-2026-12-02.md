# Model-release audit — 2026-12-02

## Baseline, window, and policy

- **Repository/branch:** `agentic-model-release-tracker`, direct `main` working tree; no worktree and no PR.
- **Remote:** `origin` → `https://github.com/jgordijn/agentic-model-release-tracker.git`.
- **HEAD / `origin/main` before this refresh:** `35076b53a03855236b58bb9e3ec2b77072f2bc3e`, `docs(research): record Step 5 deployment verification`, committed `2026-12-01T06:39:09Z`; the local branch was synchronized with `origin/main` before editing.
- **Latest data commit before this refresh:** `6e6081ceae68e2f1e34eef85b5e2dc3e939731d5`, `feat(data): add Step 5 release`, committed `2026-12-01T06:36:43Z`. The last data-commit date and newest tracked release date are separate facts.
- **Working-tree baseline:** 186 rows, 186 unique model names; newest tracked `releaseDate` was `2026-11-30` (`Step 5`). The pre-existing untracked `screenshots/baseline-local.png` was left untouched. No unrelated tracked changes were present at start.
- **Research cutoff:** inclusive through `2026-12-02` in `Europe/Amsterdam`.
- **Effective search window:** inclusive `2026-11-30` through `2026-12-02`; the `Step 5` baseline row was rechecked rather than duplicated.
- **Scope:** add only maker-released base model lines or clearly differentiated specialized-base lines relevant to programming or agentic work. Exclude product features, provider integrations, modality-only releases, quantizations, pure snapshots/checkpoints, API aliases, mini/nano/lite tiers, preview-only configurations, speed/serving variants, and fine-tuned decision/product artifacts.
- **Metric rule:** `codingIndex` is populated only from an exact Artificial Analysis Coding Index row for the exact model/configuration. Intelligence Index, Coding Agent Index, FrontierCode, Terminal-Bench, SWE-bench, DeepSWE, maker scores, and other metrics are never substituted. Unknown exact Coding Index values remain `null`. Intelligence Index is stored only in its separate fields when the exact AA model page exposes it.

## Required checklist and bounded retrieval

- The required pre-research command ran before external research: `node scripts/check-provider-releases.mjs --markdown`. Before the edit it derived `since 2026-11-30` and emitted **31 headings**: 28 configured providers plus 3 explicit missing labs.
- One bounded targeted web-search query was run for each of those 31 pre-edit provider/missing-lab entries, using the inclusive current-window discovery boundary. Search snippets were treated only as discovery leads; no repeated broad sweep was used.
- Four narrow follow-up searches were run for the Artificial Analysis lead `Amazon Ergo`; the search backend returned no usable snippet, so the exact candidate was verified through direct official pages and the AA catalog/model page instead.
- A direct HTTP pass over the pre-edit configured source set covered **138 unique primary URLs**. It returned **126 HTTP 200**, **1 HTTP 401**, **7 HTTP 403**, **2 HTTP 404**, and **2 network failures**. Blocked/unavailable surfaces were retained as evidence limits rather than converted into unsupported absence claims.
- The [Artificial Analysis model leaderboard](https://artificialanalysis.ai/leaderboards/models) was fetched directly with HTTP 200 and its embedded release catalog was parsed. In the inclusive current window it exposed exactly two records: the existing `Step 5` (`2026-11-30`) and `Amazon Ergo` (`2026-12-01`). No model record dated `2026-12-02` was exposed. Catalog records after the cutoff were ignored.
- Official Hugging Face organization scans were used as registry/discovery fallbacks for configured organizations. The only qualifying current-window lead was Amazon's official `Amazon-FMR/Ergo`; current InclusionAI and IBM activity was inspected and excluded as documented below. Registry timestamps were not used as release dates when a maker announcement or model card supplied one.
- The post-edit checklist still emits **31 headings**, now as **29 configured providers plus 2 explicit missing labs**. The post-edit invariant URL union is **363 URLs**, below the verifier's expanded **370-URL** smoke budget.

## Provider coverage and decisions

Every configured provider and explicit missing lab below was checked against its configured official source set and one bounded discovery query. “No add” means no new qualifying row was verified in the window; it does not mean every dynamic source was perfectly extractable.

### Configured providers

- **OpenAI — no add.** Official surfaces checked: [news](https://openai.com/news/), [index](https://openai.com/index/), and [model docs](https://platform.openai.com/docs/models). The latest in-window index item was the December 1 AWS partnership; the November 30 item was a company statement. No newer qualifying base or specialized coding/agent model was verified; Codex-app/product material was excluded.
- **Anthropic — no add.** Official surfaces checked: [newsroom](https://www.anthropic.com/news), [Claude Fable/Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2), and [model docs](https://docs.anthropic.com/en/docs/about-claude/models). The newsroom page current on December 2 still identifies Claude Fable/Mythos 5.2 from November 9 as the latest model announcement; later newsroom items are corporate, policy, or partnership material.
- **Google — no add.** Official surfaces checked: [Gemini archive](https://blog.google/innovation-and-ai/models-and-research/gemini-models/), [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/), [developer-tools archive](https://blog.google/innovation-and-ai/technology/developers-tools/), and [Gemini API model docs](https://ai.google.dev/gemini-api/docs/models). The current developer-tools item concerns file slicing/API functionality; no new qualifying model line was verified after the November 18 Neon release.
- **Meta — no add.** Official surfaces checked: [Meta Hugging Face](https://huggingface.co/meta-models), [Meta AI blog](https://ai.meta.com/blog/), [Meta AI](https://www.meta.com/ai/), [Muse Wonder](https://research.meta.ai/blog/muse-wonder), [Muse Ember](https://research.meta.ai/blog/muse-ember), [developer catalog](https://developer.meta.com/ai/), and [Muse Wonder](https://dev.meta.ai/models/muse-wonder), [Muse Spark Open](https://dev.meta.ai/models/muse-spark-open), and [Muse Ember](https://dev.meta.ai/models/muse-ember) pages. Current registry activity was visual, image, embedding, or existing-family activity; no new qualifying base line was verified.
- **OpenBMB — no add.** Official surfaces checked: [Hugging Face organization](https://huggingface.co/OpenBMB), [GitHub organization](https://github.com/OpenBMB), and [MiniCPM repository](https://github.com/OpenBMB/MiniCPM). Recent repository/model-card activity did not establish a new current-window qualifying release.
- **Apodex — no add.** Official surfaces checked: [home](https://www.apodex.com/), [Apodex 1.1 announcement](https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work), and [API](https://www.apodex.com/api). Apodex 1.1 remains the latest qualifying line; Mini, deep-research, product, benchmark, and integration material was excluded.
- **xAI — coverage limited; no add.** Official surfaces checked: [news](https://x.ai/news) and [model docs](https://docs.x.ai/developers/models). The news archive returned HTTP 403; the accessible documentation did not expose a dated current-window qualifying Grok release. Voice, image/video, product, partnership, and Cursor-integration material was excluded.
- **Cursor — no add.** Official surface checked: [Cursor blog](https://cursor.com/blog). The current blog shows product/security items through November 13; Composer history was checked and no new model line was published in the window. Product and integration announcements do not create a new dashboard base-model row.
- **Mistral — no add.** Official surfaces checked: [news](https://mistral.ai/news) and [model overview](https://docs.mistral.ai/getting-started/models/models_overview/). Current news is dominated by Studio, Voxtral, multimodal embedding, and existing Le Chonk/Large 4 material; no new programming/agentic base model was verified.
- **Alibaba — no add.** Official surfaces checked: [legacy Qwen blog](https://qwenlm.github.io/blog), [Qwen research/blog](https://qwen.ai/blog), and [Qwen Cloud models](https://www.qwencloud.com/models). Qwen Cloud lists existing Qwen4 Max and Qwen3.8-Flash lines; no newer qualifying maker release date was verified.
- **Tencent — no add; explicit skips.** Official surfaces checked: [UI-Mate](https://ui-mate.github.io/), [Tencent Hugging Face](https://huggingface.co/tencent), [Tencent GitHub](https://github.com/Tencent), [Hy-Memory card](https://huggingface.co/tencent/Hy-Memory-30B-A3B), [Hy-Memory repository](https://github.com/Tencent-Hunyuan/Hy-Memory), [Hy4 card](https://huggingface.co/tencent/Hy4-flash), [Hy4 repository](https://github.com/Tencent-Hunyuan/Hy4-flash), [Hy4 ModelScope](https://modelscope.cn/models/Tencent-Hunyuan/Hy4-flash), [Hunyuan product](https://cloud.tencent.com/product/hunyuan), and [TokenHub model list](https://cloud.tencent.com/document/product/1823/130051). Current registry activity was translation, video, or packaging activity; no new qualifying coding/agentic base line was verified.
- **China Mobile — coverage limited; no add.** Official surfaces checked: [news index](https://www.10086.cn/aboutus/news/), [configured news article](https://www.10086.cn/aboutus/news/groupnews/index_detail_56169.html), [Jiutian](https://jiutian.10086.cn/), [Jiutian help center](https://jiutian.10086.cn/portal/common-helpcenter), and [JT-4.1 ModelScope](https://www.modelscope.cn/models/ChinaMobile/JT-4.1-Flash-236B-A21B). Jiutian remained access-limited and the registry/accessible article exposed no newer named base model.
- **DeepSeek — coverage limited; no add.** Official surfaces checked: [news index](https://api-docs.deepseek.com/news/), [October release](https://api-docs.deepseek.com/news/news261017), and [transparency center](https://www.deepseek.com/en/transparency/). The news index returned 404; the exact older release and transparency surface were available, and no in-window replacement was inferred from the unavailable index.
- **Moonshot.ai — no add.** Official surfaces checked: [platform changelog](https://platform.moonshot.ai/blog/posts/changelog), [Moonshot](https://www.moonshot.ai/), [official Kimi account](https://x.com/Kimi_Moonshot), [Kimi blog](https://www.kimi.ai/blog/), [Kimi K3.1 Pro](https://www.kimi.ai/blog/kimi-k3-1-pro), [platform models](https://platform.kimi.ai/docs/models), and [K3.1 Pro quickstart](https://platform.kimi.ai/docs/guide/kimi-k3-1-pro-quickstart). Kimi K3.1 Pro remains the latest relevant line; Highspeed and serving variants remain collapsed.
- **MiniMax — no add; explicit skips.** Official surfaces checked: [news](https://www.minimax.io/news), [blog](https://www.minimax.io/blog), and [M3.1 Flash](https://www.minimax.io/blog/minimax-m31f). The current H3 Family article is a multimodal image/video/audio ecosystem update; the cryptanalysis item describes an internal research model; neither qualifies as a new public programming/agentic base line.
- **Z.ai — coverage limited; no add.** Official surfaces checked: [blog](https://z.ai/blog) and [release notes](https://docs.z.ai/release-notes/new-released). The blog returned 404 and the release notes exposed no newer qualifying GLM base line.
- **Xiaomi — no add.** Official surfaces checked: [Xiaomi MiMo GitHub](https://github.com/XiaomiMiMo), [Xiaomi MiMo Hugging Face](https://huggingface.co/XiaomiMiMo), and [MiMo-V2.6](https://mimo.xiaomi.com/mimo-v2-6). Recent MiMo-Code activity is a coding-agent harness; serving, audio, distillation, and existing-family artifacts were excluded.
- **NVIDIA — no add; explicit skips.** Official surfaces checked: [NVIDIA model catalog](https://build.nvidia.com/nvidia), [NVIDIA Hugging Face](https://huggingface.co/nvidia), [Nemotron Super VL](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16), [Nemotron Bolt](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16), and [Dory](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16). Current cards/activity were CodonFM biology models, retrieval, speech, vision, or deployment artifacts; they are outside programming/agentic model scope.
- **IFM — coverage limited; no add.** Official surfaces checked: [K2](https://ifm.ai/k2/), [K2 press release](https://ifm.ai/k2/press-release/), [docs](https://docs.ifm.ai/), [Jais](https://ifm.ai/jais/), [Jais 3 press release](https://ifm.ai/jais3/press-release/), [Jais 3 blog](https://ifm.ai/blog/jais3/), [Jais docs](https://docs.ifm.ai/#/jais-3), and [Jais 3 Hugging Face collection](https://huggingface.co/collections/IFM/jais-3). Several IFM pages returned 403; accessible surfaces exposed existing K2/Jais families and no verified current-window model.
- **Agnes AI — no add; explicit skip.** Official surfaces checked: [home](https://agnes-ai.com/), [Agnes 3.0 Flash docs](https://www.agnes-ai.com/zh-Hans/docs/agnes-30-flash), [Agnes 2.5 Pro Theta docs](https://www.agnes-ai.com/zh-Hans/docs/agnes-25-pro-theta), [platform](https://platform.agnes-ai.com), [GitHub organization](https://github.com/AgnesAI-Labs), [Agnes 3.0 Qwen repository](https://github.com/AgnesAI-Labs/Agnes-3.0-Qwen), [Hugging Face organization](https://huggingface.co/Agnes-AI), and [Agnes 3.0 Qwen card](https://huggingface.co/Agnes-AI/Agnes-3.0-Qwen). Current registry activity was `Agnes-Video-H3-MoE`, a video-only model, and was excluded.
- **InclusionAI — no add; explicit skips and baseline recheck.** Official surfaces checked: [Hugging Face organization](https://huggingface.co/inclusionAI), [Ling-3.0-flash-VL](https://huggingface.co/inclusionAI/Ling-3.0-flash-VL), [model index](https://www.inclusion-ai.org/model), [LLaDA-UI](https://www.inclusion-ai.org/LLaDA-UI/), [GitHub organization](https://github.com/inclusionAI), [official account](https://x.com/AntLingAGI), [Ling Sante](https://huggingface.co/inclusionAI/Ling-3.0-flash-Sante), [LingSante 3.1](https://huggingface.co/inclusionAI/LingSante-3.1-flash), [Ling 3.2 air](https://huggingface.co/inclusionAI/Ling-3.2-air), [LingSante ModelScope](https://www.modelscope.cn/models/inclusionAI/LingSante-3.1-flash), [Ling 3.2 ModelScope](https://www.modelscope.cn/models/inclusionAI/Ling-3.2-air), [LBS-27B](https://huggingface.co/inclusionAI/LBS-27B), and [UI-Venus LBS](https://github.com/inclusionAI/UI-Venus/tree/LBS). `Qwen3.8-27B-UBTree` was checked directly: its card says it is a 1.842B draft network that must be loaded together with target `Qwen/Qwen3.8-27B`, so it is an inference accelerator/fine-tuned draft artifact, not a base model. `ZwZ2-27B-Qwen3.8` is visual reasoning and `SingVL_S1_27B` is a multimodal decision model; both were skipped.
- **Inception — no add.** Official surfaces checked: [home](https://inceptionlabs.ai/), [Mercury 2.5](https://inceptionlabs.ai/blog/introducing-mercury-2-5), [Mercury 3](https://inceptionlabs.ai/blog/introducing-mercury-3), [models](https://inceptionlabs.ai/models), and [docs](https://docs.inceptionlabs.ai/get-started). Mercury 3 remains the latest relevant model; voice, router, and platform offerings were excluded.
- **IBM Granite — no add; explicit skips.** Official surfaces checked: [Granite 4.2 announcement](https://research.ibm.com/blog/introducing-granite-4-2), [Granite](https://www.ibm.com/granite), and [Hugging Face organization](https://huggingface.co/ibm-granite). Current activity was Granite Docling V2, Granite Embedding Vision, and Granite Vision 5.0/GGUF document/vision or quantized artifacts, not programming/agentic base lines.
- **LongCat — no add.** Official surfaces checked: [home](https://longcat.ai/), [LongCat 2.0](https://longcat.ai/blog/longcat-2.0), [LongCat 2.5](https://longcat.ai/blog/longcat-2.5), [Hugging Face organization](https://huggingface.co/meituan-longcat), and [GitHub organization](https://github.com/meituan-longcat). LongCat 2.5 from November 1 remains the latest qualifying line; no current-window model was verified.
- **Thinking Machines — no add; explicit mini-tier skip.** Official surfaces checked: [home](https://thinkingmachines.ai/), [Inkling 2 Small](https://thinkingmachines.ai/news/inkling-2-small/), [Hugging Face article](https://huggingface.co/blog/thinkingmachines-inkling), [Hugging Face organization](https://huggingface.co/thinkingmachines), [TML-d24-varloop](https://huggingface.co/thinkingmachines/TML-d24-varloop-research), and [GitHub organization](https://github.com/thinking-machines-lab). Inkling 2 Mini remains excluded under the explicit mini-tier rule; no newer qualifying line was verified.
- **Arcee AI — no add.** Official surfaces checked: [home](https://arcee.ai/), [Trinity](https://arcee.ai/trinity), [Hugging Face organization](https://huggingface.co/arcee-ai), and [model docs](https://docs.arcee.ai/get-started/models-overview). No current-window model release was exposed; preview, Mini, Nano, and packaging activity remains excluded.
- **Celeris — no add.** Official surfaces checked: [home](https://celeris.ai/), [Celeris 1](https://celeris.ai/celeris-1), [Celeris 1 Magnus](https://celeris.ai/celeris-1-magnus), and [blog](https://celeris.ai/blog). No current-window model release was exposed.
- **StepFun — baseline recheck; no duplicate.** Official surfaces checked: [home](https://www.stepfun.com/), [Step 5](https://www.stepfun.com/step-5), [Hugging Face organization](https://huggingface.co/stepfun-ai), and [Step 5 API docs](https://platform.stepfun.ai/docs/en/guides/models/step-5). The exact AA catalog still identifies Step 5 as `2026-11-30`; the existing row remains correct. Step 5 Preview is excluded as a prior preview-only configuration.
- **Amazon — add one; promoted from missing lab to configured provider.** Official surfaces checked: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/), [Amazon Science RSS](https://www.amazon.science/index.rss), [Amazon FMR Hugging Face organization](https://huggingface.co/Amazon-FMR), [Amazon Ergo model card](https://huggingface.co/Amazon-FMR/Ergo), [Amazon launch announcement](https://www.aboutamazon.com/amazon-ergo), and [Amazon Bedrock model card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html). The maker announcement is published December 1, 2026 and describes Ergo as an open-weights model for software engineering and agentic workflows; the HF and AWS cards independently confirm the launch date and scope. The model family is represented by one row; `Ergo-bf16`, `Ergo-mxfp8`, and `Ergo-dspark` are packaging/draft artifacts, not separate rows.

### Explicitly missing labs

- **Cohere — no add; remains missing.** Official surfaces checked: [Cohere blog](https://cohere.com/blog), [Cohere changelog](https://docs.cohere.com/changelog), and [CohereLabs Hugging Face](https://huggingface.co/CohereLabs). No dated current-window programming/agentic base-model release was verified; harness, tiny/translation, and model-card activity was excluded.
- **AI21 Labs — no add; remains missing.** Official surfaces checked: [AI21 blog](https://www.ai21.com/blog) and [AI21 Studio](https://studio.ai21.com/). No dated current-window Jamba/base-model release was exposed; coverage remains limited to the configured surfaces.

## Candidate ledger and discovery leads

| Candidate / lead | Provider | Evidence | Decision | Exact Artificial Analysis Coding Index |
|---|---|---|---|---|
| **Amazon Ergo** | Amazon | [Amazon announcement](https://www.aboutamazon.com/amazon-ergo), [official HF card](https://huggingface.co/Amazon-FMR/Ergo), and [AWS Bedrock card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html) establish a December 1 public open-weights model for software engineering and agentic workflows. | **Add** one `base` row; promote Amazon from missing lab to configured provider and add the newly discovered official HF/launch/Bedrock surfaces to the checklist. | **Unknown/null.** Exact [AA Amazon Ergo page](https://artificialanalysis.ai/models/amazon-ergo), fetched December 2, exposes Intelligence Index 38 only. [Easy Benchmarks exact page](https://easy-benchmarks.com/models/amazon-ergo) returned Model Not Found. |
| Step 5 | StepFun | Existing baseline row; direct maker/API/AA recheck confirms the November 30 release and no duplicate. | **Recheck only; no new row.** | Remains null; no exact Coding Index field. |
| InclusionAI `Qwen3.8-27B-UBTree` | InclusionAI | [Official HF card](https://huggingface.co/inclusionAI/Qwen3.8-27B-UBTree) says it is a 1.842B draft network loaded with target `Qwen/Qwen3.8-27B`; the draft alone is not a text-generation service. | **Skip:** speculative-decoding/inference accelerator and fine-tuned draft artifact, not a base or specialized-base model line. | Not stored. |
| InclusionAI `ZwZ2-27B-Qwen3.8` | InclusionAI | [Official HF card](https://huggingface.co/inclusionAI/ZwZ2-27B-Qwen3.8) describes visual evidence aggregation and image-text reasoning. | **Skip:** visual-reasoning/modality-focused model, outside programming/agentic base scope. | Not stored. |
| InclusionAI `SingVL_S1_27B` | InclusionAI | [Official HF card](https://huggingface.co/inclusionAI/SingVL_S1_27B) describes a multimodal decision model and a Decision Index. | **Skip:** decision/vision model; its Decision Index is not the dashboard's Coding Index. | Not stored. |
| IBM `granite-vision-5.0-4b-GGUF` | IBM Granite | [Official HF card](https://huggingface.co/ibm-granite/granite-vision-5.0-4b-GGUF) explicitly calls it a GGUF conversion with quantizations of a Granite vision base model. | **Skip:** quantized/document-vision packaging. | Not stored. |
| NVIDIA current HF activity | NVIDIA | Current official organization activity included CodonFM biology models, retrieval/reranking, speech, and vision artifacts. | **Skip:** biology/modality/retrieval/deployment scope, not programming/agentic base releases. | Not stored. |
| MiniMax H3 Family / internal cryptanalysis | MiniMax | Official [H3 Family](https://www.minimax.io/blog/minimax-h3-family) and [cryptanalysis](https://www.minimax.io/blog/practical-cryptanalysis-with-minimaxs-latest-internal-model) pages were checked. | **Skip:** multimodal generation ecosystem and access-controlled research item; no public coding/agentic base release. | Not stored. |

## Exact score and configuration audit

- **Rows added:** one — `Amazon Ergo`, dated `2026-12-01`, `releaseCategory: "base"`, `focus: ["agentic", "programming"]`.
- **Rows with changed Coding Index:** none.
- **New Coding Index value:** none. `Amazon Ergo.codingIndex` remains `null`; no sibling, family, Intelligence Index, FrontierCode, Terminal-Bench, SWE-bench, DeepSWE, AutomationBench-AA, FMR-Bench, or maker score was substituted.
- **Separate Intelligence Index value:** `38`, exact [Artificial Analysis Amazon Ergo model page](https://artificialanalysis.ai/models/amazon-ergo), representative configuration `default`/no suffix. This is stored only in `intelligenceIndex`, `intelligenceIndexConfiguration`, and `intelligenceIndexSourceUrl`; it is not a Coding Index.
- **Exact benchmark evidence:** the AA Amazon Ergo page was fetched directly with HTTP 200 and reports Intelligence Index 38; it exposes no exact dashboard Coding Index field. The [Amazon maker page](https://www.aboutamazon.com/amazon-ergo), [official HF model card](https://huggingface.co/Amazon-FMR/Ergo), and [AWS Bedrock card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html) establish release date and programming/agentic scope. The [Easy Benchmarks exact page](https://easy-benchmarks.com/models/amazon-ergo) returned `Model Not Found`; no mirror-derived score was used.
- **Configuration:** no Coding Index configuration is applicable because no exact Coding Index row/value was available. No `max`, `xhigh`, `high`, or other effort value was invented.
- **Aliases:** canonical display name is `Amazon Ergo`; official product/API identities checked were `Amazon Ergo-1.0`, `amazon.ergo-1.0`, and `Amazon-FMR/Ergo`. The BF16/MXFP8 repositories and Ergo-dspark draft artifact are packaging/serving artifacts, not additional release rows.

## Evidence limits

- Search retrieval was bounded to one provider query per pre-edit configured provider/missing lab (31 total), plus four narrow exact Amazon Ergo follow-ups. Empty search results were not treated as proof of absence; configured official surfaces, registries, and exact pages were checked directly.
- Provider pages and registries are dynamic. Known direct-fetch limitations were xAI news HTTP 403, Jiutian HTTP 403/401, IFM HTTP 403, DeepSeek's news index HTTP 404, Z.ai's blog HTTP 404, and two network failures for China Mobile surfaces. These limits are called out above and were not converted into positive absence claims.
- Hugging Face `createdAt` values and AA catalog `releaseDate` values were used for discovery/reconciliation only. Amazon's maker announcement and AWS/HF model cards supplied the December 1 release date; no registry timestamp overrode maker evidence.
- The live Artificial Analysis leaderboard was fetched directly and parsed for the current window. Future catalog dates visible in the HTML (including dates after December 2) were excluded from this run. AA was used for exact model identity, release-date discovery, and separate Intelligence Index auditing; no visible Coding-related or non-Coding benchmark score was treated as a Coding Index score.
- No user-provided screenshot or visual-only evidence was used. No mirror-derived score was stored. No existing Coding Index value was changed.

## Machine-readable refresh facts

```json
{
  "cutoff": "2026-12-02",
  "window": {"fromInclusive": "2026-11-30", "toInclusive": "2026-12-02"},
  "baseline": {
    "rows": 186,
    "uniqueModels": 186,
    "newestReleaseDate": "2026-11-30",
    "head": "35076b53a03855236b58bb9e3ec2b77072f2bc3e",
    "latestDataCommit": "6e6081ceae68e2f1e34eef85b5e2dc3e939731d5"
  },
  "newRows": [
    {
      "model": "Amazon Ergo",
      "provider": "Amazon",
      "releaseDate": "2026-12-01",
      "releaseCategory": "base",
      "focus": ["agentic", "programming"],
      "codingIndex": null,
      "intelligenceIndex": 38,
      "intelligenceIndexConfiguration": "default",
      "sourceUrl": "https://www.aboutamazon.com/amazon-ergo",
      "intelligenceIndexSourceUrl": "https://artificialanalysis.ai/models/amazon-ergo",
      "aliases": ["Amazon Ergo-1.0", "amazon.ergo-1.0", "Amazon-FMR/Ergo"]
    }
  ],
  "scoreEvidence": {
    "metric": "Artificial Analysis Coding Index",
    "exactModelUrl": "https://artificialanalysis.ai/models/amazon-ergo",
    "retrieved": "2026-12-02",
    "codingIndex": "unknown",
    "configuration": "not applicable; no exact Coding Index row/value",
    "easyBenchmarksExactAlias": "Model Not Found",
    "mirror": "not used"
  },
  "finalInvariantTarget": {
    "rows": 187,
    "uniqueModels": 187,
    "newestReleaseDate": "2026-12-01",
    "configuredProviders": 29,
    "missingLabs": 2,
    "checklistHeadings": 31,
    "urlUnion": 363
  }
}
```

## Verification at edit stage

- **Expected final dataset:** 187 rows, 187 unique model names; newest `releaseDate` `2026-12-01`.
- **Cache key:** `20261202a` in `index.html`, the `src/app.js` model-data import, and the `src/app.js` dashboard-logic import.
- **Intended tracked paths:** `src/modelData.js`, `scripts/provider-release-sources.json`, `index.html`, `src/app.js`, `scripts/verify-model-refresh.mjs`, `tests/modelData.test.js`, `tests/staticAssets.test.js`, and this ledger. The pre-existing untracked screenshot remains untouched and uncommitted.
- **Tests:** `npm test` — **127 passed, 0 failed**.
- **Dataset/checklist invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-02` — **187 rows**, **187 unique models**, newest `2026-12-01`, **29 configured providers**, **2 missing labs**, **31 checklist headings**, **363 URL union**, no invariant errors.
- **Provider checklist:** `node scripts/check-provider-releases.mjs --markdown` after the edit emitted **31 provider headings**, defaults to `since 2026-11-30`, includes Amazon as configured, and lists only Cohere and AI21 Labs under explicit missing labs.
- **Diff hygiene:** `git diff --check` passed.
- **HTTP smoke/source check:** the verifier's bounded `--http` pass checked **363 URLs** but the shell environment lost DNS resolution during the run, producing transient network failures (the invariant portion still passed). Before the edit, the direct source scan checked **138 URLs** with **126 HTTP 200**, **1 HTTP 401**, **7 HTTP 403**, **2 HTTP 404**, and **2 network failures**. The four newly added Amazon source/model URLs and the exact AA/Easy Benchmarks pages were independently fetched through direct page extraction: the maker/HF/AWS pages resolved with their stated content, AA returned the exact Intelligence-only page, and Easy Benchmarks returned the expected Model Not Found. Known blocked source limitations remain documented above; no data claim depends on the transient shell-DNS failures.
- **Critical review:** an independent bounded fresh-context read-only reviewer returned **PASS** with no critical or important findings. It confirmed the complete intended diff, Amazon Ergo scope/provenance/metric separation, provider promotion, 187-row invariants, 31-heading checklist, and untouched untracked screenshot. The review's only minor finding was the incomplete verification section; it now contains the executed results, and the bounded follow-up review also returned PASS with no findings.

## Publication and live verification

- **Refresh commit:** `7933b8d73a9595ba1c76ab4d6159a87cbb683e25` (`feat(data): add Amazon Ergo release`) was pushed directly to `origin/main`; `git ls-remote` read back the same SHA.
- **GitHub Actions Pages run:** [46824944328](https://github.com/jgordijn/agentic-model-release-tracker/actions/runs/46824944328), head SHA `7933b8d73a9595ba1c76ab4d6159a87cbb683e25`, completed **success**. Both the `test` job and `deploy` job passed; the workflow's artifact-metadata settling wait also passed.
- **Pages API:** reports `status: built`, workflow deployment from `main`, and live URL `https://jgordijn.github.io/agentic-model-release-tracker/`.
- **Live cache-busted verification:** `https://jgordijn.github.io/agentic-model-release-tracker/?commit=7933b8d73a9595ba1c76ab4d6159a87cbb683e25` returned HTTP 200 `text/html`. The deployed `app.js`, `modelData.js`, and `dashboardLogic.js` imports resolved with HTTP 200 and JavaScript MIME types using `v=20261202a` plus the same commit cachebuster. Deployed `modelData.js` contained **187** `release({ ... })` rows, `Amazon Ergo`, `releaseDate: "2026-12-01"`, `https://www.aboutamazon.com/amazon-ergo`, `https://artificialanalysis.ai/models/amazon-ergo`, and `codingIndex: null`; the live HTML/app imports contained cache key `20261202a`. The rendered live page showed **Totaal 187**, provider `Amazon 1 38`, and missing labs `Cohere, AI21 Labs`.
