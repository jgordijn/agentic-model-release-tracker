# Model-release audit — 2026-12-13

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Working-tree rule:** the pre-refresh status was `main...origin/main [ahead 2]` with only the allowed untracked `screenshots/baseline-local.png`; there were no unrelated tracked changes. No pre-existing file was reset, stashed, removed, or overwritten.
- **Remote divergence:** local `main` contained the two intended, previously completed refresh commits `0db873a` (`feat(data): add MAI Code 2.1 release`) and `b1f9132` (`feat(data): add GPT-6.3 Astra release`), while `origin/main` still pointed to `84665a4` (`feat(data): add Nanbeige4.3-3B release`). Those commits remain intact and are intended to be published together after this run's gates pass.
- **Last local data commit before this audit:** `b1f9132325561a52dcf5b532eb748c732836e2f4` — `feat(data): add GPT-6.3 Astra release` (`2026-12-12T06:23:56Z`).
- **Pre-audit local dataset:** 195 unique rows; newest tracked release `2026-12-11` (`GPT-6.3 Astra`).
- **Provider inventory:** 31 configured providers and 2 explicit missing labs (`Cohere`, `AI21 Labs`), for 33 checklist headings.
- **Research boundary:** inclusive from the newest tracked release date, `2026-12-11`, through the current run date `2026-12-13` in `Europe/Amsterdam` (`07:00 CET`). Existing boundary rows were not duplicated.
- **Cutoff:** `2026-12-13`; no release dated after the cutoff was admitted.

## Inclusion and score policy applied

- Include only a base model or a clearly distinct specialized-base model relevant to programming or agentic work.
- Exclude previews, mini/nano/lite tiers, product features, provider/partner integrations, modality-only products, quantizations, adapters, checkpoints, and pure API aliases/snapshots.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model/configuration. Intelligence Index, Coding Agent Index-AA, FrontierCode, Terminal-Bench, SWE-bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- Artificial Analysis's separate Intelligence Index remains in its separate fields. No Intelligence value or other benchmark was copied into `codingIndex`.
- Existing historical Coding Index values were not rewritten. No new exact Coding Index value was verified in this window.
- AA effort labels and persistent/preview/configuration variants were treated as benchmark identities, not separate maker release rows.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The generated checklist used `since: 2026-12-11` and emitted all 31 configured providers plus both explicit missing labs (33 headings).
2. Ran one bounded configured-provider search pass for each provider and explicit missing lab (33 targeted searches). Search results were discovery leads only; no search snippet was used as final maker or score proof. Repeated broad searches were not launched after empty or repetitive results.
3. Fetched the Artificial Analysis model release catalog directly at [`https://artificialanalysis.ai/models/releases`](https://artificialanalysis.ai/models/releases). Its newest December 2026 records were `GPT-6.3 Astra` (already tracked), `Nex N3-Flash-Preview` (preview-only), `Beam 2.0 (Pre-RL Checkpoint)` (checkpoint), `MAI Code 2.1` (already tracked), `Nanbeige4.3-3B` (already tracked), `Muse Ember 1.1` (already tracked), and `Solar Mini 4.5` (mini tier). The catalog exposes month-level dates for this view and was used for discovery, not as a substitute for maker release evidence.
4. Fetched the current exact AA page [`GPT-6.3 Astra`](https://artificialanalysis.ai/models/gpt-6-3-astra). It reports Artificial Analysis Intelligence Index `64` at the `max` configuration and exposes other evaluations, including non-equivalent coding/agentic benchmarks, but no exact dashboard Artificial Analysis Coding Index field. The refresh backfills that Intelligence Index value in its separate field; `codingIndex` remains `null` and no family or sibling score was copied.
5. Directly extracted decisive official pages for bounded leads and older search results: Anthropic's official model/news surfaces, Google's Gemma 4 12B page, Meta's Muse Spark 1.1 announcement, Cursor's Composer 2.5 page, and the current AA release/model pages. Their explicit dates are outside the current window or their model class is excluded. The OpenAI GPT-6.3 Astra maker evidence and Microsoft MAI Code 2.1 registry evidence remain preserved in the prior dated ledgers and local data commits.
6. The bounded HTTP verifier checked the complete 393-URL union: 305 HTTP 2xx and 88 non-2xx/network results. The invariant-only verifier passed with zero invariant errors. The concurrent HTTP replay encountered transient network failures for five required URLs (`https://www.anthropic.com/claude-fable-and-mythos-5-2`, `https://www.ant-ling.com/en/`, `https://www.modelscope.cn/models/inclusionAI/Ling-3.2-air`, `https://www.anthropic.com/claude-haiku-5-5`, and `https://www.stepfun.com/step-5`). These failures are retained as environment/source reachability limits, not converted into claims that those providers had no release. Direct page extraction was used where available.
7. The non-transient smoke failures were three HTTP 404s (`https://api-docs.deepseek.com/news/`, `https://artificialanalysis.ai/models/agnes-3-0-flash`, `https://artificialanalysis.ai/models/ling-3-1-flash-1019`), six HTTP 403s (`https://ifm.ai/blog/jais3/`, `https://ifm.ai/jais/`, `https://ifm.ai/k2/`, `https://ifm.ai/jais3/press-release/`, `https://ifm.ai/k2/press-release/`, `https://jiutian.10086.cn/`), and one HTTP 401 (`https://jiutian.10086.cn/portal/common-helpcenter`). The remaining 78 failures were transient `fetch failed` results across older Anthropic, Apodex, DeepSeek, IBM, InclusionAI, Kimi, Meta, MiniMax, ModelScope, Moonshot, Qwen Cloud, StepFun, xAI, X, and Z.ai surfaces; no required current candidate source depended solely on those transient results.

## Provider coverage and decisions

Each configured provider and explicit missing lab received an explicit add/skip decision. “Skip with limit” records blocked or sparse surfaces without pretending they were fully read.

| Provider | Official surfaces checked | Decision |
|---|---|---|
| OpenAI | `openai.com/news/`; `openai.com/index/`; Platform model docs; exact GPT-6.3 Astra maker and AA pages | **Skip new release.** GPT-6.3 Astra (`2026-12-11`) is already the boundary row; no later qualifying base line was verified. **Backfill:** exact AA Intelligence Index `64` at `max` is stored separately from the unknown Coding Index. |
| Anthropic | `anthropic.com/news`; official model index; Fable/Mythos 5.2 page; Claude model docs | **Skip.** The current qualifying model material is the already tracked Nov 9 Fable/Mythos 5.2 release; no later base model was verified. News/security/cryptography entries are not model releases. |
| Google | Gemini model archive; developer-tools archive; Gemini API catalog; Gemma 4 pages | **Skip.** Gemini 4 Neon remains the latest qualifying Google line. Gemma 4 12B is explicitly dated June 3, 2026; no in-window qualifying model was verified. |
| Meta | Meta Research/AI pages; developer model pages; official Meta Hugging Face organization | **Skip.** Muse Ember 1.1 (`2026-12-08`) remains current. Muse Spark 1.1 is explicitly dated July 9, 2026; no later qualifying line was verified. |
| OpenBMB | Official GitHub/MiniCPM repository and releases; Hugging Face organization/card | **Skip.** MiniCPM5-15B-A2.5B (`2026-12-03`) remains current; later checkpoint, repository, or packaging activity does not qualify. |
| Apodex | Apodex home, blog, and API | **Skip with limit.** No new dated qualifying model was exposed by the bounded search or configured surfaces. Several direct smoke requests were transiently unreachable. |
| xAI | xAI news and developer model docs | **Skip with limit.** No newer qualifying model than Grok 4.7 (`2026-09-21`) was verified. The news surface was intermittently unreachable in the shell smoke; this is not treated as proof of absence. |
| Cursor | Cursor blog/changelog and Composer pages | **Skip.** Composer 2.5 is explicitly dated May 18, 2026 and later entries are product/editor/harness material; no new Cursor-owned model line was verified. |
| Mistral | Mistral news and model overview | **Skip.** No new qualifying Mistral programming/agentic base line was verified; provider integrations and research/speech material are excluded. |
| Alibaba | Qwen blog; Qwen Cloud catalog/model pages; official Qwen Hugging Face surfaces | **Skip.** No later qualifying Qwen family release was verified. `Qwen3 Coder Next` is an older AA discovery lead outside the window; size variants remain collapsed under the existing family policy. |
| Tencent | UI-Mate; Tencent/Hunyuan GitHub, Hugging Face, ModelScope, and Cloud surfaces | **Skip.** No new qualifying language-model family was verified; observed activity is packaging, quantization, audio, or infrastructure. |
| China Mobile | 10086 news archive; Jiutian portal/help center; exact ModelScope card | **Skip with limit.** No newer model identity after the tracked JT-4.1 release was verified; Jiutian surfaces remain partially blocked. |
| DeepSeek | DeepSeek news/docs and transparency | **Skip with limit.** No new post-boundary programming/agentic base model was verified; the generic news index is 404 and exact alternative surfaces did not expose a new family. |
| Moonshot.ai | Kimi research/blog; platform changelog and model docs; official X profile | **Skip.** No newer qualifying Kimi family release was verified. `Kimi K2.7 Code` is explicitly released June 2026, outside the window. |
| MiniMax | MiniMax news/blog; M4 page; API surfaces | **Skip.** MiniMax M4 (`2026-12-04`) remains the latest qualifying base line; no later model identity was verified. |
| Z.ai | Z.ai blog/release notes; GLM-5.4 docs | **Skip with limit.** GLM-5.4 (`2026-12-02`) remains current; no later qualifying GLM release was verified. The generic blog was intermittently unreachable/404. |
| Xiaomi | Xiaomi MiMo GitHub/Hugging Face and official MiMo site | **Skip.** No newer qualifying MiMo release was verified. |
| NVIDIA | NVIDIA Build catalog; official NVIDIA Hugging Face organization/cards | **Skip.** No newer qualifying Nemotron language-model base line was verified; retrieval, robotics, safety, and packaging leads are excluded. |
| IFM | IFM K2/Jais pages/docs and official Hugging Face collection/cards | **Skip with limit.** No new qualifying base model was verified; several marketing pages returned 403 and were not treated as fully read. |
| Agnes AI | Agnes home/docs/platform; GitHub; Hugging Face organization | **Skip.** No newer qualifying model was verified. |
| InclusionAI | Ant Ling docs/changelog; Hugging Face/GitHub/ModelScope/X surfaces | **Skip.** No qualifying line after the existing Ling family rows was verified; packaging and existing-family entries are not new releases. |
| Inception | Inception blog, model catalog, and docs | **Skip.** No new qualifying model was verified. |
| IBM Granite | IBM Research Granite page; IBM Granite; Hugging Face organization | **Skip.** No new qualifying Granite family was verified; page metadata or registry activity alone is not release evidence. |
| LongCat | LongCat blog; official Hugging Face/GitHub organizations | **Skip.** Recent audio/TTS material is modality-only; no newer programming/agentic base line was verified. |
| Thinking Machines | Thinking Machines news/homepage; Hugging Face/GitHub organizations | **Skip.** No new qualifying base line was verified; Inkling mini/small and page-update activity do not qualify for this window. |
| Arcee AI | Arcee home/Trinity pages; docs; Hugging Face organization | **Skip.** No new qualifying release was verified. |
| Celeris | Celeris home/blog/model pages | **Skip.** No new qualifying release was verified. |
| StepFun | StepFun home/Step 5 page; docs; Hugging Face organization | **Skip.** Step 5 (`2026-11-30`) remains current; no later qualifying model was verified. |
| Amazon | AWS news; Amazon Science RSS; Amazon-FMR Hugging Face; About Amazon; Bedrock card | **Skip.** Amazon Ergo (`2026-12-01`) remains the latest qualifying line; later activity is packaging/research or integration material. |
| Nanbeige | Hugging Face organization/card; ModelScope; GitHub; X; exact AA page | **Skip.** Nanbeige4.3-3B (`2026-12-08`) is already tracked; size variants and quantized artifacts are not separate rows. |
| Microsoft | Microsoft AI/models/news/blog; exact Foundry `mai-code-2-1` catalog; exact AA page | **Skip.** MAI Code 2.1 (`2026-12-10`) is already tracked; no later qualifying Microsoft model was verified. |
| Cohere *(explicit missing lab)* | Cohere blog; docs changelog; CohereLabs Hugging Face | **Skip.** No in-window qualifying programming/agentic base model was verified. |
| AI21 Labs *(explicit missing lab)* | AI21 blog and Studio | **Skip.** No qualifying in-window model was verified. |

## Explicit skips, aliases, and discovery leads

- **Nex N3-Flash-Preview / MOSS AI:** the AA release catalog exposes a December 2026 record, but the model is explicitly preview-only. It is excluded and does not justify adding a new provider/source set.
- **Beam 2.0 (Pre-RL Checkpoint) / Reflection:** the AA release catalog exposes a December 2026 record, but the name explicitly identifies a pre-RL checkpoint. It is excluded by the checkpoint/snapshot rule.
- **Solar Mini 4.5 / Upstage:** the AA release catalog exposes a December 2026 record, but the model is explicitly a Mini tier. It is excluded by the mini/nano/lite rule; Upstage was not promoted into the checklist because no qualifying release was found.
- **Older discovery leads:** `Kimi K2.7 Code` (June 2026), `KAT Coder Pro V2` (March 2026), `Qwen3 Coder Next` (February 2026), Google Gemma 4 12B (June 3, 2026), Meta Muse Spark 1.1 (July 9, 2026), and Cursor Composer 2.5 (May 18, 2026) are outside the current boundary and were not duplicated.
- **Aliases/configurations:** `gpt-6.3-astra` maps to the existing `GPT-6.3 Astra` row; `mai-code-2-1` maps to the existing `MAI Code 2.1` row. AA `max`, `xhigh`, persistent, preview, and fallback labels are configurations, not separate release rows.
- **Provider configuration:** unchanged. No qualifying lab or official release surface outside the existing checklist was found, so `scripts/provider-release-sources.json` was not modified.

## Exact Coding Index audit

- No new exact Artificial Analysis **Coding Index** value was verified in this window.
- `GPT-6.3 Astra`'s current AA page reports Intelligence Index `64` at `max` and lists other evaluation values, but those are not the dashboard's historical Coding Index. The `64`/`max` value is stored in `intelligenceIndex`, `intelligenceIndexConfiguration`, and `intelligenceIndexSourceUrl`; its `codingIndex` remains `null`.
- No Intelligence Index, Coding Agent Index-AA, FrontierCode, Terminal-Bench, SWE-bench, or maker score was copied into `codingIndex`.
- Existing historical Coding Index rows and their provenance were left unchanged. No mirror-derived value was presented as direct AA Coding Index evidence.

## Verification before publication

- **Dataset:** 195 unique model names; newest release `2026-12-11`; all dates are valid and no date exceeds cutoff `2026-12-13`.
- **Provider checklist:** 31 configured providers + 2 explicit missing labs, 33 headings; provider config unchanged.
- **Cache key:** `20261213a` is present in `index.html` and both `src/app.js` module imports because the GPT-6.3 Astra Intelligence Index provenance backfill changed `src/modelData.js`.
- **Invariant verifier:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-13` passed with 0 invariant errors and a 393-URL union.
- **Tests:** `npm test` passed 134/134 after the Intelligence Index backfill, cache-key update, and ledger edits.
- **HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-13 --http` checked 393 URLs, with 305 HTTP 2xx and 88 non-2xx/network results. The required transient failures and non-transient status groups are recorded above; the replay is an environment limitation, not a release-deletion decision.
- **Publication scope:** no new model row or exact Coding Index score was identified in the 2026-12-11–2026-12-13 window. One verified Intelligence Index provenance backfill for the existing GPT-6.3 Astra row and this dated audit ledger are the intended current-run changes; the two already-completed local data refresh commits remain in scope for direct publication to `origin/main` because they are ahead of the remote target.

This ledger distinguishes fetched maker evidence, benchmark discovery, exact metric evidence, excluded discovery leads, aliases, blocked-source limitations, and the local/remote baseline divergence. It does not claim that a blocked or client-rendered surface was directly read beyond the evidence actually retrieved.
