# Model-release audit — 2026-12-30

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Run timestamp:** `2026-12-30T07:08:18+01:00` (Europe/Amsterdam).
- **Initial working tree:** `main...origin/main` at `f749676976287f842821af03ef28fd15b7bd664e` (`fix(data): backfill SubQ Savant 1.5 release`). The only pre-existing filesystem change was the allowed untracked `screenshots/baseline-local.png`. There were no unrelated tracked changes. Nothing was reset, stashed, deleted, or overwritten.
- **Remote baseline:** `git ls-remote origin refs/heads/main` returned `f749676976287f842821af03ef28fd15b7bd664e`; the local tracking ref was not used as a substitute.
- **Last data commit:** `f749676` at `2026-12-29T06:28:59Z`. **Newest tracked release at baseline:** `Ling 3.3 Flash`, `2026-12-26`. These are recorded separately.
- **Baseline dataset:** 216 unique rows; newest `releaseDate` `2026-12-26`.
- **Research boundary:** inclusive from the baseline newest release date (`2026-12-26`) through cutoff `2026-12-30` in Europe/Amsterdam.
- **Baseline provider coverage:** 33 configured providers plus 2 explicit missing labs (35 checklist headings).
- **Final dataset:** 218 unique rows; newest `releaseDate` `2026-12-29`. Two qualifying releases were added: `Uni-Merge Qwen4 General 10-in-1` (`2026-12-27`) and `MiniCPM-o 5.5` (`2026-12-29`).

## Inclusion and score policy

- Include only a base model or a clearly distinguished specialized-base model relevant to programming or agentic work.
- Exclude product features, partner/provider integrations, preview-only models/configurations, mini/nano/lite tiers, modality-only releases, quantizations, draft/speculative checkpoints, pure snapshots, rolling aliases, serving/price variants, and adapter-only revisions.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model and effort/configuration. Intelligence Index, AA-Briefcase, FrontierCode, Terminal-Bench, SWE-bench, LiveCodeBench, Full-Duplex-Bench, maker scores, and other metrics are not substitutes.
- No existing `codingIndex` value changed during this audit. Both new rows retain `codingIndex: null` because no exact Artificial Analysis Coding Index row was verifiable.
- No Intelligence Index value was copied from a base/sibling model. In particular, the AA Qwen4 35B A3B family row was not copied onto the merged Uni-Merge model.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research, using the baseline dataset. It emitted the complete 35-provider/lab checklist beginning at `2026-12-26`.
2. Ran one bounded web-search discovery query for every configured provider and explicit missing lab (35 queries total). Every search call returned an empty result set. No repeated broad sweep was used.
3. Pivoted to direct extraction of configured official release/news/model surfaces, official GitHub repositories, Hugging Face/ModelScope registries, and the Artificial Analysis release catalog. Direct source content, not search snippets, controlled inclusion decisions.
4. Fetched the Artificial Analysis model-release catalog at [`/models/releases`](https://artificialanalysis.ai/models/releases). Its current December catalog exposed existing rows such as Ling 3.3 Flash, the tracked December models, and explicit excluded leads (`dfs-flash1`, `Nex N3-Flash-Preview`, `Beam 2.0 (Pre-RL Checkpoint)`, Mistral 5 Nano/Flash, and Solar Mini 4.5); it exposed no additional qualifying post-boundary model requiring a third row.
5. Exact benchmark audit: direct HTTP probes returned HTTP 404 for `https://artificialanalysis.ai/models/minicpm-o-5-5` and `https://artificialanalysis.ai/models/uni-merge-qwen4-35b-a3b-general-10in1`; both Easy Benchmarks URLs returned a `Model Not Found` page. No benchmark value was inferred from base-model rows, maker metrics, or other AA indexes.
6. Some official surfaces were inaccessible or incomplete: DeepSeek and Kimi DNS failed through the extractor; Agnes AI and AI21 pages were blocked; a few provider pages returned anti-bot or shell content. Alternate official pages, registries, and previously verified prior-audit evidence were used. No new row relies solely on an inaccessible page.
7. Qualifying official surfaces absent from the provider checklist were added to existing provider source sets: OpenBMB's MiniCPM-o repository, Hugging Face card, and ModelScope card, plus InclusionAI's Qwen4 Uni-Merge model card, with bounded search queries and regression assertions.

## Provider coverage and decisions

All 33 configured providers and both explicit missing labs received an explicit current-window decision.

### Configured providers

- **OpenAI** — Checked [OpenAI News](https://openai.com/news/) and [OpenAI Index](https://openai.com/index/). **Skip.** The current news surface ends with December 23 research, safety, product, and company material; GPT-6.2 Cyber and GPT-6.3 Astra are already tracked. No later qualifying base or specialized-base model was verified.
- **Anthropic** — Checked the [Anthropic newsroom](https://www.anthropic.com/news) and model overview. **Skip.** The December 30 top marker points to the already tracked Opus 5.6/Sonnet 5.6 announcement dated December 21; no later model release was exposed.
- **Google** — Checked the [Gemini archive](https://blog.google/innovation-and-ai/models-and-research/gemini-models/) and [Gemini API catalog](https://ai.google.dev/gemini-api/docs/models). **Skip.** Current activity is existing Gemini Helium/other tracked lines and modality/product entries; no later qualifying programming/agentic base line was verified.
- **Meta** — Checked the [Meta AI blog](https://ai.meta.com/blog/), [Meta HF organization](https://huggingface.co/meta-models), and Muse release surfaces. **Skip.** Current activity is Muse Glimmer packaging/ExecuTorch/assistant artifacts and research; no later Meta base-model release was verified.
- **OpenBMB** — Checked the [OpenBMB HF organization](https://huggingface.co/OpenBMB), [MiniCPM repository](https://github.com/OpenBMB/MiniCPM), the new [MiniCPM-o repository](https://github.com/OpenBMB/MiniCPM-o), and [MiniCPM-o 5.5 model card](https://huggingface.co/openbmb/MiniCPM-o-5_5). **Add `MiniCPM-o 5.5`.** OpenBMB's repository records the API launch on December 23 and open-source model/weights release on December 29. The checkpoint is a distinct 35B-A3B native full-duplex omni-modal agent with autonomous tool calling and background-agent execution. It is not a modality-only product or a draft/quantization row.
- **Apodex** — Checked [Apodex 1.1](https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work), home, and API surfaces. **Skip.** Apodex 1.1 from August 24 remains the latest qualifying model; current material is product/workbench, Mini, or Deep Research content.
- **xAI** — Checked [xAI News](https://x.ai/news). **Skip.** Grok 4.7 from September 21 remains the latest frontier model; later material is company/partner context.
- **Cursor** — Checked the [Cursor blog](https://cursor.com/blog). **Skip.** Current material is security, product, Agent SDK, and harness/integration activity; Cursor exposes no Cursor-owned base-model release.
- **Mistral** — Checked [Mistral News](https://mistral.ai/news) and model documentation. **Skip.** Mistral 5 Nano and Flash are December 17 preview releases; Nano is also an excluded size tier. No later qualifying non-preview model was verified.
- **Alibaba** — Checked the [Qwen blog](https://qwen.ai/blog), Qwen Cloud surfaces, and [Qwen HF organization](https://huggingface.co/Qwen). **Skip.** No later qualifying Qwen family release was verified. Qwen4 35B A3B remains a size/family variant and is not copied into a second Alibaba row.
- **ByteDance Seed** — Checked the [Ark model-release announcement](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement), model list, and deep-thinking docs. **Skip.** The December 29 page lists already tracked Seed 2.2 Turbo and Coze 2.2 Turbo, a rolling `doubao-seed-evolving` update, and video/world models; all are excluded from a new row under the current rules.
- **Tencent** — Checked the [Tencent HF organization](https://huggingface.co/tencent), official repositories, and configured TokenHub surfaces. **Skip.** Current activity includes Joi C1 Avatar (image-to-video, modality-only), DSpine2 (draft/speculative checkpoint), and previously tracked Hy4.1 artifacts. `WeMM-Decision-27B` was created November 20 and is outside the window; its decision/image model is not a new programming/agentic base release.
- **China Mobile** — Checked [China Mobile news](https://www.10086.cn/aboutus/news/), Jiutian, and the configured ModelScope card. **Skip with evidence limit.** The December 27 top item is a work conference, not a model release; no later qualifying model was verified through accessible official surfaces.
- **DeepSeek** — Checked the configured API news and HF/Ark references. **Skip with evidence limit.** The release-news domain was not resolvable in the extractor; DeepSeek V4.1 Flash 1214 from December 14 remains the latest verified qualifying release, with no later model exposed by the direct catalog evidence.
- **Moonshot.ai** — Checked Kimi blog/platform references and Ark's current model-release table. **Skip with evidence limit.** Kimi K3.2 Flash from December 22 remains latest; the Kimi domain was not resolvable through the extractor and no later model was verified elsewhere.
- **MiniMax** — Checked [MiniMax News](https://www.minimax.io/news) and blog surfaces. **Skip.** MiniMax M4 from December 4 remains latest; current material is product/research/company content.
- **Z.ai** — Checked [Z.AI release notes](https://docs.z.ai/release-notes/new-released), GLM documentation, and the Artificial Analysis catalog. **Skip.** GLM-5.4 is already tracked; no later qualifying model was verified.
- **Xiaomi** — Checked the [Xiaomi MiMo GitHub organization](https://github.com/XiaomiMiMo), including the repository updated December 29. **Skip.** Current activity is MiMo-Code/harness and repository work; no new qualifying base model was verified.
- **NVIDIA** — Checked [NVIDIA Build](https://build.nvidia.com/nvidia), [NVIDIA HF](https://huggingface.co/nvidia), and Nemotron research surfaces. **Skip.** Current catalog activity is retrieval, speech, decision, and packaging work; Dory 2.0 and Cascade-3 are already tracked. No later qualifying programming/agentic base line was verified.
- **IFM** — Checked K2 Horizon, Jais 3, docs, and HF collection surfaces. **Skip.** No later qualifying IFM model was verified.
- **Agnes AI** — Checked home/docs and the configured official model surfaces. **Skip with evidence limit.** Agnes 3.0 Pro from December 3 is already tracked as a correction; no later qualifying model was verified.
- **InclusionAI** — Checked the [InclusionAI HF organization](https://huggingface.co/inclusionAI), [Uni-merge project page](https://www.inclusion-ai.org/Uni-merge/), [Uni-merge GitHub](https://github.com/inclusionAI/Uni-merge), exact Qwen4 model card, and current Ling/LLaDA surfaces. **Add `Uni-Merge Qwen4 General 10-in-1`.** The official project identifies a Qwen4-35B-A3B MoE 10-in-1 checkpoint with code/SWE, GUI, tool-use, security, and Agent-Venus specialists; the HF createdAt marker is December 27. **Skip `LLaDA3.0-Live`** because it is a speech-to-speech/full-duplex modality model, and skip MergeBench-VL because it is a benchmark/expert-checkpoint suite rather than a dashboard release.
- **Inception** — Checked [Mercury 3](https://inceptionlabs.ai/blog/introducing-mercury-3) and models/docs. **Skip.** Mercury 3 from October 19 remains latest.
- **IBM Granite** — Checked [Granite 4.2](https://research.ibm.com/blog/introducing-granite-4-2), Granite HF, and current articles. **Skip.** Later activity is Granite Switch, speech, embedding, document, or packaging content; no new qualifying programming base line.
- **LongCat** — Checked [LongCat home](https://longcat.ai/), [LongCat HF](https://huggingface.co/meituan-longcat), and current research. **Skip.** Recent activity is embodied research, WBench, and infrastructure; LongCat 2.5 remains latest language base release.
- **Thinking Machines** — Checked home, HF organization, and Inkling surfaces. **Skip.** `TML-d24-reward-seeker-research` is a pre-alignment research checkpoint, not a final user-facing model release; Inkling 2 Small remains latest qualifying line.
- **Arcee AI** — Checked home, Trinity, and HF organization. **Skip.** Existing Trinity preview/size variants predate the boundary and remain excluded under the preview/size policy.
- **Celeris** — Checked the [Celeris blog](https://celeris.ai/blog). **Skip.** December 18 is a partnership announcement; the latest model lines predate the window.
- **StepFun** — Checked StepFun home, Step 5, docs, and HF. **Skip.** Step 5 from November 30 remains latest; current audio and preview surfaces are excluded.
- **Subquadratic** — Checked [Subquadratic News](https://subquadratic.ai/news). **Skip for current-window additions.** SubQ Savant 1.5 from December 21 is already tracked by the prior correction; December 17 rate-limit material is not a model release.
- **Amazon** — Checked AWS What's New, Amazon Science RSS, FMR HF, and Ergo sources. **Skip.** Amazon Ergo from December 1 remains latest; current material is research or product/integration content.
- **Nanbeige** — Checked Nanbeige HF, ModelScope, and model-card activity. **Skip.** Current activity is bugfixes and FP8/INT/GGUF packaging for Nanbeige4.3-3B.
- **Microsoft** — Checked [Microsoft AI News](https://microsoft.ai/blog/) and configured MAI Code surfaces. **Skip.** Latest qualifying MAI Code line predates the window; current December items are speech/product/company material.

### Explicitly missing labs

- **Cohere** — Checked [Cohere Blog](https://cohere.com/blog), release notes, and [CohereLabs HF](https://huggingface.co/CohereLabs). **Skip.** North Code from December 17 is a coding platform/product, while current model activity is speech/translation; no general programming/agentic base release was verified.
- **AI21 Labs** — Checked the configured blog/studio surfaces; extraction was blocked. **Skip with evidence limit.** Current known material is platform/harness/research content; no public current-window programming/agentic base model was verified.

## Added rows and exact provenance

### Uni-Merge Qwen4 General 10-in-1 — InclusionAI

- **Decision:** add, release date `2026-12-27`.
- **Canonical model:** `Uni-Merge Qwen4 General 10-in-1`; exact model-card identity `Uni-Merge-Qwen4-35B-A3B-General-10in1`.
- **Release date:** `2026-12-27`, from the official Hugging Face model-card `createdAt` marker `2026-12-27T01:32:28Z`; this is the public-availability fallback because the project page and arXiv paper do not expose an earlier day-level model-release date.
- **Scope:** `specialized-base`; a named Qwen4 MoE merged checkpoint built from three full and seven LoRA/surgical specialists, including code/SWE, GUI/computer use, tool use, security, and Agent-Venus. It is a distinct merged family from the already tracked Qwen3.5 Uni-Merge series.
- **Maker sources:** [exact HF model card](https://huggingface.co/inclusionAI/Uni-Merge-Qwen4-35B-A3B-General-10in1), [official Uni-merge project](https://www.inclusion-ai.org/Uni-merge/), [official GitHub toolkit](https://github.com/inclusionAI/Uni-merge).
- **Aliases checked:** `Uni-Merge-Qwen4-35B-A3B-General-10in1`, `inclusionAI/Uni-Merge-Qwen4-35B-A3B-General-10in1`, `UniMerge Qwen4-35B-A3B`, `Qwen4-35B-A3B-General-10in1`.
- **Exact Artificial Analysis Coding Index:** `null`/unknown. The exact candidate URL returned HTTP 404; Easy Benchmarks returned `Model Not Found`. No Qwen4 base-family Intelligence Index or other score was copied.
- **Retrieval date:** `2026-12-30`.

### MiniCPM-o 5.5 — OpenBMB

- **Decision:** add, open-source model/weights release date `2026-12-29`.
- **Canonical model:** `MiniCPM-o 5.5`; aliases `MiniCPM-o-5_5`, `openbmb/MiniCPM-o-5_5`.
- **Release date:** `2026-12-29`, from the official [MiniCPM-o repository release note](https://github.com/OpenBMB/MiniCPM-o), which distinguishes the December 23 API launch from the December 29 open-source model/weights release. The HF registry `createdAt` marker is December 28 and is discovery evidence only.
- **Scope:** `specialized-base`; a distinct 35B-A3B native full-duplex omni-modal agent with autonomous tool calling, reasoning, and parallel long-horizon background-agent execution. It is not tracked as a modality-only model because the checkpoint itself exposes agent/tool execution; Codex and Claude Code are external tools integrated by the model, not separate rows. DSpark is a draft model and is excluded.
- **Maker sources:** [official GitHub repository](https://github.com/OpenBMB/MiniCPM-o), [exact HF model card](https://huggingface.co/openbmb/MiniCPM-o-5_5), [ModelScope model card](https://www.modelscope.cn/models/OpenBMB/MiniCPM-o-5_5).
- **Aliases checked:** `MiniCPM-o 5.5`, `MiniCPM-o-5_5`, `openbmb/MiniCPM-o-5_5`.
- **Exact Artificial Analysis Coding Index:** `null`/unknown. The exact candidate URL returned HTTP 404; Easy Benchmarks returned `Model Not Found`. Omni-StreamingEval, Full-Duplex-Bench, and maker metrics are not the dashboard's Coding Index.
- **Retrieval date:** `2026-12-30`.

## Explicit exclusions and unresolved evidence

- **LLaDA3.0-Live:** official HF card created December 28; it is a full-duplex speech-to-speech/text-to-speech model whose agent delegation is routed through an external runtime. It is excluded as modality-only, not silently omitted.
- **Tencent Joi C1-Avatar:** official HF card is an image-to-video/talking-avatar model based on MiniMax H3; excluded as modality-only and fine-tuned media generation.
- **Tencent DSpine2:** official card identifies a speculative draft model for DeepSeek V4.1 Flash 1214; excluded as draft/speculative checkpoint.
- **Thinking Machines TML-d24-reward-seeker-research:** recent HF activity is a pre-alignment research checkpoint; excluded as research checkpoint, not a final model release.
- **Uni-Merge Qwen4 score:** exact Coding Index unknown; base Qwen4 and other non-Coding metrics are not substitutes.
- **MiniCPM-o 5.5 score:** exact Coding Index unknown; full-duplex/omni-modal and maker metrics are not substitutes.
- **Search evidence limit:** all 35 bounded web-search calls returned empty results, so direct official surfaces controlled discovery.
- **Source reachability limits:** DeepSeek/Kimi DNS failures and some anti-bot/blocked pages remain recorded; no new row was based solely on a failed fetch.

## Verification before publication

- **Provider checklist:** `node scripts/check-provider-releases.mjs --markdown` passed before research at the baseline boundary; the final configuration emits 35 headings (33 configured providers plus 2 explicit missing labs). The final default checklist begins at `2026-12-29` because the dataset now contains the new `2026-12-29` row; the bounded refresh boundary remains the baseline `2026-12-26` through `2026-12-30`.
- **Dataset invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-30` passed with 218 rows, 218 unique models, newest `2026-12-29`, 33 configured providers, 2 missing labs, 35 checklist headings, 33 benchmark-audit URLs, and a 481-URL union before HTTP smoke.
- **Tests:** `npm test` passed **144/144**.
- **Cache key/imports:** `20261230a` is used in `index.html` and the `src/app.js` imports for `modelData.js` and `dashboardLogic.js`; the prior `20261229a` key is absent from the shell/imports.
- **Diff hygiene:** final `git diff --check` passed after the source-set, test, verifier, and ledger updates.
- **Bounded HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-30 --http` checked **481 URLs**: **314 HTTP 2xx** and **167 non-2xx/network results**. It exited non-zero with **18 required-URL network failures** caused by volatile shell DNS/fetch failures. The non-2xx set also includes known exact Artificial Analysis 404s for historical unknown aliases and both newly added candidates, known DeepSeek 404, IFM 403 responses, and intermittent ModelScope/provider/source failures. The exact new maker/model sources were individually fetched successfully earlier in this run through the direct page extractor (OpenBMB GitHub/Hugging Face/ModelScope and InclusionAI Qwen4 HF/project/GitHub pages); a later repeat extractor call was itself blocked, so this is not claimed as a reproducible all-source pass. The source evidence remains supported, but the concurrent smoke is retained as an environment/reachability limitation rather than hidden behind a false green result.

The ledger distinguishes primary maker evidence, registry fallback dates, exact metric/configuration provenance, mirror/unknown-score limits, current-window additions, explicit scope exclusions, aliases, and evidence limitations. It does not claim direct Coding Index verification for either new row.
