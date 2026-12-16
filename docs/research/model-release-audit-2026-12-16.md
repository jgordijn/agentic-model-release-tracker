# Model-release audit — 2026-12-16

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Working-tree rule:** the pre-refresh status was `main...origin/main` with only the allowed untracked `screenshots/baseline-local.png`; there were no unrelated tracked changes. No pre-existing file was reset, stashed, removed, or overwritten.
- **Last overall commit:** `6ace56f` (`docs(research): record December 14 refresh audit`), present on both local `main` and `origin/main`.
- **Last commit changing dashboard data:** `a1c746b98154cde2eef3b2ac79747cf0715e295c` — `feat(data): add GPT-6.3 Astra Intelligence Index provenance` (`2026-12-13T06:26:05Z`).
- **Pre-refresh dataset:** 195 unique rows; newest tracked release `2026-12-11` (`GPT-6.3 Astra`).
- **Provider inventory:** 31 configured providers and 2 explicit missing labs (`Cohere`, `AI21 Labs`), for 33 checklist headings.
- **Research boundary:** inclusive from the newest tracked release date, `2026-12-11`, through the current run date `2026-12-16` in `Europe/Amsterdam` (`07:00 CET`). Existing boundary rows were not duplicated.
- **Cutoff:** `2026-12-16`; no release dated after the cutoff was admitted.

## Inclusion and score policy applied

- Include only a base model or a clearly distinct specialized-base model relevant to programming or agentic work.
- Exclude previews, mini/nano/lite tiers, product features, provider/partner integrations, modality-only products, quantizations, adapters, checkpoints, and pure API aliases/snapshots.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model/configuration. Intelligence Index, Coding Agent Index-AA, FrontierCode, Terminal-Bench, SWE-bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- Artificial Analysis's separate Intelligence Index remains in its separate fields. No Intelligence value or other benchmark was copied into `codingIndex`.
- Existing historical Coding Index and Intelligence Index values were not rewritten. One qualifying model update was verified in this window; its exact Coding Index remains unknown.
- Artificial Analysis effort labels, persistent/fallback modes, provider-hosted variants, and dated snapshots were treated as benchmark/configuration identities, not separate maker release rows.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The generated checklist used `since: 2026-12-11` and emitted all 31 configured providers plus both explicit missing labs (33 headings).
2. Ran one bounded configured-provider search pass for each provider and explicit missing lab (33 targeted searches). Search results were discovery leads only; no search snippet was used as final maker or score proof. Empty or repetitive searches were not repeated broadly; direct official pages, registries, feeds, and exact model pages were used as fallbacks.
3. Extracted decisive official surfaces directly, including OpenAI News, the exact Skydive page, Anthropic's model/news pages, Google's Gemini/Gemma/API pages, Meta's AI/developer pages, OpenBMB and other Hugging Face organizations, Apodex, xAI, Cursor, Mistral, Qwen, Tencent, China Mobile, DeepSeek, MiniMax, Xiaomi, NVIDIA, IFM, InclusionAI, Thinking Machines, Arcee, Celeris, StepFun, Amazon/AWS, Nanbeige, Cohere, IBM, and other configured pages. Some surfaces were client-rendered, blocked, empty, or scraper-limited; those limits are recorded below rather than treated as proof of absence.
4. Fetched the Artificial Analysis [release catalog](https://artificialanalysis.ai/models/releases) and [model leaderboard](https://artificialanalysis.ai/leaderboards/models) directly. The current catalog's December records are `DeepSeek V4.1 Flash 1214`, `GPT-6.3 Astra`, `Nex N3-Flash-Preview`, `Beam 2.0 (Pre-RL Checkpoint)`, `MAI Code 2.1`, `Nanbeige4.3-3B`, `Muse Ember 1.1`, `Solar Mini 4.5`, `Ling 3.2 Flash`, `Qwen4 35B A3B`, `MiniCPM5-15B-A2.5B`, `MiniMax-M4`, `GLM-5.4`, and `Amazon Ergo`. `DeepSeek V4.1 Flash 1214` is the one qualifying new row; the other qualifying entries are already represented, while the remaining entries are existing family/size variants or scope exclusions. The catalog is discovery/benchmark evidence, not a replacement for maker release evidence.
5. The official [DeepSeek December 14 notice](https://api-docs.deepseek.com/news/news261214/) describes `DeepSeek-V4.1-Flash-1214` as live across the website, app, and API with stronger agentic capabilities, parallel tool calls, and substantially improved coding/long-horizon task completion. The separate official [Hugging Face model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214), its `2026-12-12T15:40:56Z` registry creation marker, the [ModelScope record](https://modelscope.cn/api/v1/models/deepseek-ai/DeepSeek-V4.1-Flash-1214), and the dedicated weights/release commit establish a distinct named model update rather than a pure snapshot or API alias; this follows the existing DeepSeek V4.1 Flash 1017 precedent. The maker notice date controls the row's `2026-12-14` release date because the weights were uploaded before the announcement. Artificial Analysis's exact [DeepSeek V4.1 Flash page](https://artificialanalysis.ai/models/deepseek-v4-1-flash) reports Intelligence Index 41 at max, stored separately; it exposes no exact dashboard Coding Index field.
6. The exact [JT-35B-Flash Artificial Analysis page](https://artificialanalysis.ai/models/jt-35b-flash) was checked as a China Mobile discovery lead. It explicitly dates the model to **May 14, 2026**, outside the window, and reports no exact dashboard Coding Index. The corresponding [ModelScope page](https://www.modelscope.cn/models/ChinaMobile/JT-35B-Flash) has no model card and the ModelScope API returns `record not found`; no later release is inferred.
7. Other material that looked recent was scope/date checked against primary evidence: OpenAI's December 14 [Skydive](https://openai.com/index/meet-skydive/) is a ChatGPT product feature; Thinking Machines' current [Inkling 2 Mini](https://huggingface.co/thinkingmachines/Inkling-2-Mini) activity is a disallowed mini tier; Cohere's December 7 [Transcribe 2](https://docs.cohere.com/v2/changelog/transcribe-2) is speech-only; Amazon's [Nova 2 Lite](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-2-lite.html) and [Nova 2 Sonic](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-2-sonic.html) are excluded as a lite tier or speech modality; [Qwen3 Coder Next](https://qwen.ai/blog?id=qwen3-coder-next) is dated February 2, 2026; [Google Gemma 4 12B](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemma-4-12b/) is dated June 3, 2026; [Mistral Small 4](https://mistral.ai/news/mistral-small-4/) is dated March 16, 2026; and [InclusionAI Ring-2.6-1T](https://huggingface.co/inclusionAI/Ring-2.6-1T) is dated May 2026. None is an in-window qualifying row.
8. The bounded verifier checked the complete URL union after the DeepSeek row and required evidence URLs were added. The invariant-only and HTTP results are recorded in the verification section below. Direct page extraction supplied decisive evidence for several pages where the concurrent shell fetch was transiently unavailable. HTTP results are retained as source-reachability/environment limits, not converted into release omissions or deletion decisions.

## Provider coverage and decisions

Each configured provider and explicit missing lab received an explicit add/skip decision. No qualifying candidate remained unresolved; blocked or sparse surfaces are labelled as limits rather than silently treated as checked.

| Provider | Official surfaces checked | Decision |
|---|---|---|
| OpenAI | [News](https://openai.com/news/), index, API model docs, exact GPT-6.3 Astra and Skydive pages | **Skip new release.** GPT-6.3 Astra (`2026-12-11`) is already the boundary row. Skydive (`2026-12-14`) is a ChatGPT computer-use product feature, not a model line. |
| Anthropic | [Model index](https://www.anthropic.com/news/models), Newsroom, exact [Fable/Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2), Claude model docs | **Skip.** Fable/Mythos 5.2 is explicitly dated Nov 9 and already tracked; newsroom placement on Dec 16 is not a new release. |
| Google | Gemini model archive, developer-tools archive, [Gemini API catalog](https://ai.google.dev/gemini-api/docs/models), exact Gemma 4 pages | **Skip.** Current Gemini Live/Translate material is audio/modality-only and Argon is a deprecation; Gemma 4 12B is June 3. No later qualifying programming/agent model. |
| Meta | Meta AI/Research, developer model pages, official Meta Hugging Face surfaces | **Skip.** Muse Ember 1.1 (`2026-12-08`) remains current; later developer/product material is not a new base model. |
| OpenBMB | Official [MiniCPM GitHub](https://github.com/OpenBMB/MiniCPM) and Hugging Face organization/card | **Skip.** MiniCPM5-15B-A2.5B (`2026-12-03`) remains current; current HF activity is packaging, quantization, checkpoints, or datasets. |
| Apodex | Apodex home, [blog](https://www.apodex.com/blog), API | **Skip with limit.** The newest dated model article remains Apodex 1.1 from Aug 24; later material is a founder note/research content, not a new model. Direct access was intermittently unavailable. |
| xAI | [News](https://x.ai/news), developer model docs | **Skip with limit.** The official archive still ends with Grok 4.7 (`2026-09-21`); no later qualifying model was verified. Shell HTTP access was intermittent, while direct extraction exposed the archive. |
| Cursor | [Blog](https://cursor.com/blog), changelog, Composer pages | **Skip.** Recent entries are product, editor, security, or harness material; no new Cursor-owned model line. |
| Mistral | [News](https://mistral.ai/news), model overview, exact [Mistral Small 4](https://mistral.ai/news/mistral-small-4/) | **Skip.** Mistral Small 4 is dated March 16; GLM-5.4 on Mistral Cloud is a provider integration and current speech/embedding/research items are excluded. |
| Alibaba | Qwen blog, Qwen Cloud/catalog, official Qwen Hugging Face surfaces and exact Qwen model cards | **Skip.** Qwen3 Coder Next is dated Feb 2; Qwen3.5 model registry dates are Feb/Apr; Qwen4 35B A3B is an existing collapsed size variant. |
| Tencent | Tencent Hugging Face/GitHub/ModelScope/Cloud surfaces and UI-Mate | **Skip.** No new qualifying language-model family; current activity is packaging, translation, embedding, audio, or infrastructure. |
| China Mobile | 10086 news archive, Jiutian portal/help center, ModelScope, exact AA JT-35B-Flash page | **Skip.** JT-35B-Flash is explicitly released May 14, outside the window; the tracked JT-4.1 line remains current. Jiutian/ModelScope access is partly limited. |
| DeepSeek | [December 14 notice](https://api-docs.deepseek.com/news/news261214/), [Hugging Face model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214), ModelScope API, transparency center, exact AA page | **Add `DeepSeek V4.1 Flash 1214` (`2026-12-14`).** Distinct named weights/card with substantive agentic/coding improvements; exact Coding Index unavailable, Intelligence Index 41 at max stored separately. |
| Moonshot.ai | Kimi research/blog, platform changelog, Kimi API/model docs | **Skip with limit.** No newer qualifying Kimi family was exposed; the readable official blog index has no post-boundary model article. |
| MiniMax | MiniMax news/blog, exact M4 page, API surfaces | **Skip.** MiniMax M4 (`2026-12-04`) remains current; no later model identity was verified. Some pages were scraper-limited. |
| Z.ai | Z.ai release notes/blog and GLM-5.4 documentation | **Skip with limit.** GLM-5.4 (`2026-12-02`) remains current; no later qualifying GLM release was verified. The generic blog root returned 404/was intermittently unreachable. |
| Xiaomi | Xiaomi MiMo GitHub, Hugging Face, official MiMo site | **Skip.** No newer qualifying MiMo release was verified; current repository activity is existing tooling or older family material. |
| NVIDIA | NVIDIA Build/foundation-model pages and official Hugging Face organization/cards | **Skip.** No newer qualifying Nemotron language-model base line was verified; registry leads are retrieval, robotics, safety, packaging, or adapters. |
| IFM | IFM K2/Jais pages/docs and official Hugging Face collection/cards | **Skip with limit.** Jais 3 is dated Oct 15 and outside the window; several IFM pages are Cloudflare-blocked. No later qualifying base line was verified. |
| Agnes AI | Agnes docs/platform, GitHub, Hugging Face | **Skip with limit.** No later qualifying model was found; the configured website was scraper-limited. |
| InclusionAI | Ant Ling docs/changelog, Hugging Face/GitHub/ModelScope/X | **Skip.** Current Ling and Ring entries are existing families or older registry/packaging activity; no later qualifying line. |
| Inception | Inception blog, model catalog, docs | **Skip.** Mercury 3 remains the latest qualifying line; no later model release. |
| IBM Granite | IBM Research Granite, IBM Granite site, Hugging Face | **Skip.** Granite 4.2 remains the latest qualifying family; current page/related-content timestamps are not new release evidence. |
| LongCat | LongCat blog, Hugging Face/GitHub organizations | **Skip with limit.** The configured blog path was unavailable; no later qualifying programming/agentic base line was verified. |
| Thinking Machines | [Inkling 2 page](https://thinkingmachines.ai/news/inkling-2-small/), Hugging Face/GitHub organizations | **Skip.** Inkling 2 Small remains dated Nov 5; Inkling 2 Mini is explicitly excluded by the mini-tier rule and current HF activity is packaging/release-channel activity. |
| Arcee AI | Arcee home/[Trinity](https://arcee.ai/trinity), docs, Hugging Face | **Skip.** Trinity variants are an existing family with Nano/Mini tiers and no in-window qualifying release. |
| Celeris | Celeris home/model pages and [blog](https://celeris.ai/blog) | **Skip.** Celeris-1.1 Decision (`2026-11-05`) is a hosted decision API, not a new programming/agentic base line. |
| StepFun | StepFun home/[Step 5](https://www.stepfun.com/step-5), docs, Hugging Face | **Skip.** Step 5 (`2026-11-30`) remains current; no later qualifying model. |
| Amazon | AWS What's New, Amazon Science RSS, Amazon-FMR Hugging Face, About Amazon, Bedrock/Nova docs | **Skip.** Amazon Ergo (`2026-12-01`) remains current. Nova 2 Lite is a disallowed lite tier, Nova 2 Sonic is speech-only, and later AWS entries are integrations/research. |
| Nanbeige | Hugging Face/ModelScope/GitHub/X and exact AA page | **Skip.** Nanbeige4.3-3B (`2026-12-08`) is already tracked; current activity is fixes and quantized/serving variants. |
| Microsoft | Microsoft AI/models/news/blog and exact Foundry catalog | **Skip with limit.** MAI Code 2.1 (`2026-12-10`) is already tracked; the exact catalog currently returned no data and the blog was anti-bot limited, with no later qualifying model verified. |
| Cohere *(explicit missing lab)* | Cohere blog, docs [changelog](https://docs.cohere.com/changelog), CohereLabs Hugging Face | **Skip.** Transcribe 2 (`2026-12-07`) is speech-only and before the boundary; no in-window programming/agentic base model. |
| AI21 Labs *(explicit missing lab)* | AI21 blog and Studio | **Skip with limit.** The blog was anti-bot limited and the bounded search returned no in-window candidate; no row is claimed. |

## Added row and provenance

### DeepSeek V4.1 Flash 1214 — DeepSeek

- **Release date:** `2026-12-14`, controlled by the official `news261214` maker notice. The official Hugging Face registry was created on `2026-12-12T15:40:56Z`, before the public maker notice, and is retained as public-availability evidence rather than the maker release date.
- **Maker source:** [`https://api-docs.deepseek.com/news/news261214/`](https://api-docs.deepseek.com/news/news261214/).
- **Official identity and registry evidence:** [`deepseek-ai/DeepSeek-V4.1-Flash-1214`](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214), [Hugging Face API metadata](https://huggingface.co/api/models/deepseek-ai/DeepSeek-V4.1-Flash-1214), and [ModelScope API metadata](https://modelscope.cn/api/v1/models/deepseek-ai/DeepSeek-V4.1-Flash-1214). Aliases are `DeepSeek-V4.1-Flash-1214` and `deepseek-v4-1-flash-1214`.
- **Scope:** base programming/agentic model line. The official notice and card describe parallel tool calls, computer use, coding, long-horizon task execution, and substantive improvements over the 1017 release. It is not a pure snapshot, API alias, provider integration, quantization, or checkpoint; the named dated update is retained as a separate row in accordance with the existing 1017 precedent.
- **Artificial Analysis:** exact page [`https://artificialanalysis.ai/models/deepseek-v4-1-flash`](https://artificialanalysis.ai/models/deepseek-v4-1-flash) reports Intelligence Index `41` at `max`; this is stored in the separate `intelligenceIndex` fields.
- **Coding Index:** `codingIndex: null`. The exact AA page exposes no dashboard Artificial Analysis Coding Index field; [Easy Benchmarks](https://easy-benchmarks.com/models/deepseek-v4-1-flash) returns `Model Not Found`. DeepSeek's DeepSWE, Terminal-Bench, OSWorld, and other model-card/maker metrics are not substitutes, so no score was copied.

## Explicit skips, aliases, and discovery leads

- **DeepSeek V4.1 Flash 1214:** API calls remain unchanged, but the official notice, separate weights/model card, registry metadata, and documented parallel-tool/coding improvements establish a substantive named model update. It is therefore added as a separate dated row rather than classified as a pure snapshot or alias.
- **OpenAI Skydive:** the Dec 14 official page describes a ChatGPT desktop computer-use interface powered by the existing GPT-6 family. It is a product feature, not a model release.
- **JT-35B-Flash:** Artificial Analysis dates it May 14, 2026; the official ModelScope page has no model card and its API reports `record not found`. It is outside the window and remains a China Mobile discovery skip.
- **Inkling 2 Mini:** current Hugging Face activity is a named mini tier. It is excluded even though it appears in current benchmark catalogs.
- **Nex N3-Flash-Preview / Shanghai Innovation Institute:** preview-only; excluded and does not justify adding a provider/source set.
- **Beam 2.0 (Pre-RL Checkpoint) / Reflection:** the name explicitly identifies a pre-RL checkpoint; excluded.
- **Solar Mini 4.5 / Upstage:** mini tier; excluded and outside the maker-date window.
- **Qwen3 Coder Next, Gemma 4 12B, Mistral Small 4, Ring-2.6-1T:** [Qwen](https://qwen.ai/blog?id=qwen3-coder-next), [Google](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemma-4-12b/), [Mistral](https://mistral.ai/news/mistral-small-4/), and [InclusionAI](https://huggingface.co/inclusionAI/Ring-2.6-1T) sources date these to February, June, March, and May respectively; all predate the current boundary.
- **Aliases/configurations:** `gpt-6.3-astra`, `mai-code-2-1`, AA `max`/`xhigh`/persistent/fallback labels, provider-hosted variants, and serving modes map to existing rows or are not release rows. DeepSeek `1214` is retained only as the named substantive update above, not as an extra effort/configuration row.
- **Provider configuration:** unchanged. No qualifying lab or official release surface outside the existing checklist was found, so `scripts/provider-release-sources.json` was not modified.

## Exact Coding Index audit

- No new exact Artificial Analysis **Coding Index** value was verified in this window.
- The current Artificial Analysis release catalog/leaderboard and exact pages expose Intelligence Index and other evaluation material for current candidates, not a dashboard Coding Index field that can be stored for a new row.
- No Intelligence Index, Coding Agent Index-AA, FrontierCode, Terminal-Bench, SWE-bench, or maker score was copied into `codingIndex`.
- Existing historical Coding Index rows and their provenance were left unchanged. No mirror-derived value was presented as direct AA Coding Index evidence.

## Verification before publication

- **Dataset:** 196 unique model names; newest release `2026-12-14` (`DeepSeek V4.1 Flash 1214`); all dates are valid and no date exceeds cutoff `2026-12-16`.
- **Provider checklist:** 31 configured providers + 2 explicit missing labs, 33 headings; provider config unchanged.
- **Cache key:** `20261216a` is present in `index.html` and both `src/app.js` module imports because the DeepSeek model row and its separate Intelligence Index provenance changed `src/modelData.js`.
- **Invariant verifier:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-16` passed with 0 invariant errors and a 397-URL union.
- **Tests:** `npm test` passed 135/135 after the DeepSeek row, provenance, cache-key, verifier, test, and ledger changes.
- **HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-16 --http` captured at `2026-12-16T07:35:27+01:00` checked 397 URLs: 384 HTTP 2xx and 13 non-2xx/network results. The 13 failures include 4 HTTP 404s, 6 HTTP 403s, 1 HTTP 502, and 2 timeouts. One required URL, `https://www.ant-ling.com/en/`, timed out; all five new DeepSeek maker/Hugging Face/ModelScope/AA/mirror URLs passed the required-URL check. Direct extraction was used for decisive pages where possible. These are source-reachability/environment limits, not release-deletion decisions.
- **Publication scope:** one qualifying model row (`DeepSeek V4.1 Flash 1214`) and one separate Intelligence Index provenance mapping (`41`, `max`) were added; no exact Coding Index or provider-config change was identified. The dated audit ledger and intended tracked implementation/test changes are in scope; `screenshots/baseline-local.png` remains untracked and untouched.

This ledger distinguishes fetched maker evidence, benchmark discovery, exact metric evidence, excluded discovery leads, aliases, blocked-source limitations, and the local/remote baseline. It does not claim that a blocked or client-rendered surface was directly read beyond the evidence actually retrieved.
