# Model-release audit — 2026-12-09

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Working-tree rule:** the pre-refresh status was `main...origin/main` with only the allowed untracked `screenshots/baseline-local.png`; there were no unrelated tracked changes. No pre-existing file was reset, stashed, or removed.
- **Last data commit before this refresh:** `89cd177f3688292194e63a18abe7ee117a7240cf` — `feat(data): backfill Ling 3.2 Flash release` (`2026-12-07T06:24:34Z`).
- **Pre-refresh dataset:** 191 unique rows; newest tracked release `2026-12-04` (`MiniMax M4`).
- **Provider inventory:** 29 configured providers and 2 explicit missing labs (`Cohere`, `AI21 Labs`), for 31 checklist headings.
- **Research cutoff:** inclusive from the newest tracked release date, `2026-12-04`, through `2026-12-09 07:00 Europe/Amsterdam` (`2026-12-09 06:00 UTC`). Existing rows dated on the boundary were not duplicated.

## Inclusion and score policy applied

- Include only a base model or a clearly distinct specialized-base model relevant to programming or agentic work.
- Exclude previews, mini/nano/lite tiers, product features, provider/partner integrations, modality-only products, quantizations, adapters, checkpoints, and pure API aliases/snapshots.
- Preserve the repository's Qwen family-level collapse rule: parameter-size variants are not separate Qwen rows.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model/configuration. Intelligence Index, Coding Agent Index-AA, FrontierCode-AA, SWE-bench, Terminal-Bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- Artificial Analysis's separate Intelligence Index remains in its separate fields. For the added row, `intelligenceIndex: 41`, configuration `max`, and the exact AA model URL are separate provenance; this is not a Coding Index value.
- Existing historical Coding Index values were not rewritten. No new exact Coding Index value was verified in this run.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The generated checklist contained all 29 configured providers and both explicit missing labs; its heading count was 31. After the new Meta release surface was found, the provider configuration was extended with the official page and a bounded `{since}` query; the final configuration has 152 unique primary-source URLs.
2. Ran one bounded configured-query search pass per provider/missing lab (31 targeted queries, using the checklist boundary). Results were treated as discovery leads only. Narrow follow-ups were limited to the exact Meta Muse Ember 1.1 lead and the exact Upstage Solar Mini 4.5 lead; no second broad sweep was launched.
3. Performed a bounded direct scan of the configured official primary-source set. The scan attempted 151 URLs before the Meta addition; the added Meta page was then fetched directly and the final configured set contains 152 unique primary surfaces. Search snippets were never used as release or score proof.
4. Queried official Hugging Face organization registries for the configured labs that publish there. In-window registry leads included the InclusionAI `Ling-3.2-flash` weights publication, IFM `Uno-Plus` adapters, Cohere Transcribe 2, and NVIDIA EgoHand-v2-EA; each was reconciled against maker evidence and the scope rules below.
5. Fetched the Artificial Analysis model-leaderboard HTML directly (`HTTP 200`, 1,503,767 bytes) and mechanically inspected its embedded release catalog. The relevant post-boundary entries were `Muse Ember 1.1` (`2026-12-08`, Meta), `Ling 3.2 Flash` (`2026-12-05` catalog metadata, already represented with maker date `2026-11-05`), and `Solar Mini 4.5` (`2026-12-08` catalog metadata, but the maker page says `2026-12-03` and the model is an explicitly excluded Mini tier). AA catalog dates were used for discovery only, never as a replacement for maker release evidence.
6. Fetched the exact AA model page `https://artificialanalysis.ai/models/muse-ember-1-1` directly. It reports Intelligence Index `41` for `Muse Ember 1.1 (Max)` and exposes no exact dashboard Artificial Analysis Coding Index field. The page exposes Intelligence Index and non-Coding evaluation material; Meta's official maker page reports Coding Agent Index-AA, Terminal-Bench, and FrontierCode results, but those are not the dashboard's historical Coding Index. The exact Easy Benchmarks mirror URL `https://easy-benchmarks.com/models/muse-ember-1-1` returned `Model Not Found`, so no mirror score was available and no value was substituted.
7. Fetched Meta's official research announcement `https://research.meta.ai/blog/muse-ember-1-1` and verified its metadata publication timestamp `2026-12-08T00:00:00.000Z`, distinct API model ID `muse-ember-1.1`, agentic/coding scope, and substantive version/capability/cost changes. The official developer model page independently presents Muse Ember 1.1 as the current model.
8. The concurrent repository HTTP verifier completed 376 URL attempts: 324 HTTP 2xx results and 52 non-2xx/network results. Its non-HTTP invariant checks passed. Two required URLs were network failures in that shell run (`https://www.modelscope.cn/models/inclusionAI/Ling-3.2-air` and `https://www.stepfun.com/step-5`); 404/403/401 results and transient DNS/fetch failures are retained as evidence limits rather than relabeled as successful reads. The newly added Meta maker page and exact AA model page were independently fetched through the working direct page extractor.

## Review decision record

- **Initial bounded critical review:** **FAIL** with two important findings: the ledger lacked an explicit review-decision record, and it attributed Coding Agent Index-AA to the AA model page rather than Meta's maker evidence while omitting the exact Easy Benchmarks mirror result.
- **Fixes applied:** this ledger now records the review gate, attributes Coding Agent Index-AA to Meta's official announcement, records the exact Easy Benchmarks `Model Not Found` result, and keeps `codingIndex: null`.
- **Follow-up critical review:** **PASS** in a fresh read-only context after the provenance/ledger corrections. The duplicate baseline assertions were then consolidated, checks were rerun, and a final bounded read-only recheck returned **PASS** with no critical, important, or minor findings.

## Provider coverage and decisions

Each configured provider and explicit missing lab received an explicit add/skip decision. A “skip” means no additional qualifying model was verified for the current window after applying the project scope rules. A “limit” records blocked or incomplete surfaces instead of silently claiming exhaustive body retrieval.

| Provider | Official surfaces checked | Decision |
|---|---|---|
| OpenAI | `openai.com/news/`; `openai.com/index/`; OpenAI API model docs | **Skip.** Dec 5–8 items were security, research, company, or product material; the API model catalog showed no new qualifying base/specialized-base model after the Dec 4 baseline. |
| Anthropic | `anthropic.com/news`; exact Fable 5.2 page; Claude Platform model docs | **Skip.** The current newsroom still highlights the already tracked Fable 5.2 release; its maker date is Nov 9. Dec 5 cryptography material is not a model release. |
| Google | Gemini model archive; developer-tools archive; Gemini API/AI Studio model catalog; exact Gemma 4 page | **Skip.** Current catalogs expose existing Gemini 4 Carbon/Neon/Hydrogen and audio-only Gemini 4 Live/Live Translate. Gemma 4 is an April release; no new in-window qualifying text/agent model was verified. |
| Meta | Meta AI/Research; developer model pages; official Hugging Face organization; new `muse-ember-1-1` announcement | **Add `Muse Ember 1.1` (`2026-12-08`).** The maker announces a distinct API model version with agentic coding/subagent scope and substantive capability, architecture, context-efficiency, and pricing changes. The new official research page and bounded query were added to the Meta checklist. |
| OpenBMB | Official GitHub org/repository/releases; official Hugging Face org/card | **Skip.** `MiniCPM5-15B-A2.5B` is the Dec 3 baseline; no newer qualifying family was found. SFT, midtrain, base-checkpoint, quantized, LiteRT, and DSpark artifacts remain excluded. |
| Apodex | Apodex home, blog, and API | **Skip with limit.** No qualifying in-window model was verified; no reliable new dated model evidence was exposed by the configured surfaces or bounded query. |
| xAI | xAI news and current developer model docs | **Skip with limit.** The docs identify Grok 4.7 as the current relevant model; xAI news was blocked/transiently unavailable in the concurrent shell smoke. No new qualifying model was verified. |
| Cursor | Cursor blog and changelog | **Skip.** Dec 7's “Multiplayer Agents Everywhere you Work” is a product feature, not a new base model. |
| Mistral | Mistral news/RSS and model docs | **Skip.** GLM-5.4 being available on Mistral Cloud is a provider integration; other current items are physics, speech, embedding, or product material. No new Mistral base/specialized-base release was verified. |
| Alibaba | Qwen blog; Qwen Cloud catalog and exact `qwen4-35b-a3b`; official Qwen Hugging Face card | **Skip.** Qwen4-35B-A3B is a real Dec 3 open-source size variant, outside the new-release boundary and excluded by the established Qwen family-level size-collapse rule. No later qualifying Qwen family release was verified. |
| Tencent | Hunyuan/TokenHub docs; Hugging Face/GitHub/ModelScope surfaces | **Skip.** Current registry/catalog activity did not establish a new programming/agentic base family after the baseline. Existing Hy4 and Hy4 Flash rows remain current. |
| China Mobile | 10086 news archive and exact group article; Jiutian portal/help center; exact ModelScope card | **Skip with limit.** The official group article confirms the existing Nov 8 Jiutian/MaaS activity; no newer model identity was verified. Jiutian pages were blocked in the shell smoke, but the official 10086 archive and ModelScope surface were separately extracted. |
| DeepSeek | Exact DeepSeek news page; transparency center; official docs | **Skip with limit.** The transparency center exposes V4 and V3.2; no new post-Dec-4 model was verified. The generic news index is 404 and one exact news URL timed out in the shell smoke. |
| Moonshot.ai | Kimi blog/index; Moonshot changelog; Kimi API model docs | **Skip.** The official Kimi index stops at K3.1 Pro on Oct 24 for the relevant model line; no new qualifying release was verified. |
| MiniMax | MiniMax news/blog; exact M4 page; API surfaces | **Skip.** MiniMax M4 is already the Dec 4 baseline; later blog entries are MFlashKV, research, tooling, or the pre-existing H3 family, not a newer qualifying model release. |
| Z.ai | Z.ai release notes; exact GLM-5.4 docs; official model docs | **Skip.** GLM-5.4 is already tracked from Dec 2; the official release-notes page has no later qualifying entry. The generic `z.ai/blog` URL is currently 404. |
| Xiaomi | Xiaomi MiMo GitHub/Hugging Face; official MiMo page | **Skip.** No new qualifying MiMo release was verified. |
| NVIDIA | NVIDIA Build catalog; official Hugging Face organization/cards | **Skip.** `EgoHand-v2-EA` was an in-window registry lead, but it is an embodied hand/vision artifact and not a programming/agentic language-model base line. No new qualifying Nemotron family was verified. |
| IFM | IFM K2/Jais pages and docs; official Hugging Face collection/cards | **Skip with limit.** The five Dec 5 `K2-Horizon-*-Uno-Plus` registry entries are speculative-decoding adapters whose cards name frozen K2 Horizon base models; adapters are explicitly excluded. IFM marketing pages were Cloudflare-blocked in the shell smoke, while the official HF adapter cards were directly readable. |
| Agnes AI | Agnes home/docs/platform/GitHub/Hugging Face | **Skip.** No new qualifying model after the tracked Agnes 2.5 Pro Theta; recent registry activity was not a new eligible programming/agentic base line. |
| InclusionAI | Ant Ling developer docs/changelog/model docs/quickstart; HF/GitHub/ModelScope/X; exact Ling 3.2 Flash card | **Skip new row.** The AA catalog's Dec 5 date for Ling 3.2 Flash is catalog metadata; the existing row already records the maker's Nov 5 launch. The Dec 7 HF weights publication is the same family, not a second release. No newer qualifying model was verified. |
| Inception | Inception blog, models, and docs | **Skip.** No new qualifying model was verified. |
| IBM Granite | IBM Research Granite page; IBM Granite; official Hugging Face organization | **Skip.** Granite 4.2 is already tracked from Aug 25. Later registry activity was speech/document/vision or packaging material, not a new qualifying programming/agentic base line. |
| LongCat | LongCat blog; official Hugging Face/GitHub organizations | **Skip.** No new qualifying model was verified. |
| Thinking Machines | Thinking Machines news/homepage; Hugging Face org/cards; GitHub org | **Skip.** Existing Inkling/TML rows remain current; no new base line was verified. |
| Arcee AI | Arcee home/Trinity pages; docs; Hugging Face org | **Skip.** No new qualifying release was verified. |
| Celeris | Celeris home/blog/model pages | **Skip.** No new qualifying release was verified. |
| StepFun | StepFun home/Step 5 page; docs; Hugging Face org | **Skip.** Step 5 is the existing Nov 30 row; no newer qualifying model was verified. The exact Step 5 URL had a transient network failure in the final concurrent shell smoke, while the configured surface probe returned the page successfully. |
| Amazon | AWS news; Amazon Science RSS; Amazon-FMR Hugging Face; About Amazon; Bedrock card | **Skip.** Amazon Ergo is already tracked from Dec 1; later HF entries are packaging/draft artifacts for the same family. |
| Cohere *(explicit missing lab)* | Cohere blog; docs changelog; CohereLabs Hugging Face | **Skip.** Cohere Transcribe 2 was announced Dec 7, but it is a speech-recognition model and therefore modality-only under the dashboard scope. No qualifying programming/agentic base model was verified. |
| AI21 Labs *(explicit missing lab)* | AI21 blog and Studio | **Skip.** No qualifying in-window model was found. |

## Added row and provenance

### Muse Ember 1.1 — Meta

- **Maker source:** [Meta Research — Muse Ember 1.1](https://research.meta.ai/blog/muse-ember-1-1). The fetched page metadata gives `datePublished: 2026-12-08T00:00:00.000Z`; the announcement states that Muse Ember 1.1 is available immediately on Muse Code and the Meta Model API as `muse-ember-1.1`.
- **Exact identity and aliases:** dashboard model `Muse Ember 1.1`; stored alias `muse-ember-1.1`. The maker presents it as a new model version with distinct capability, efficiency, pricing, and context behavior, not merely an API alias or effort configuration.
- **Scope:** base model line; the maker explicitly documents high-volume agentic workflows, coding subtasks, tool calls, multimodal work, and subagent use. The row is not a product feature, preview-only configuration, mini/nano/lite tier, quantization, adapter, or serving alias. The existing `Muse Ember` row remains the 1.0 release; the new version is represented separately because the maker gives it a distinct model ID and substantive update.
- **Artificial Analysis:** exact model page [muse-ember-1-1](https://artificialanalysis.ai/models/muse-ember-1-1), fetched 2026-12-09. Separate Intelligence Index: `41`, configuration `max`; the page identifies `Muse Ember 1.1 (Max)` and the live AA catalog has a distinct `muse-ember-1-1` family row.
- **Coding Index:** `codingIndex: null`. The exact AA page exposes Intelligence Index and non-Coding evaluation material; Meta's maker page reports Coding Agent Index-AA, Terminal-Bench, and FrontierCode, none of which is the dashboard's historical Artificial Analysis Coding Index. The exact Easy Benchmarks mirror URL [muse-ember-1-1](https://easy-benchmarks.com/models/muse-ember-1-1) returned `Model Not Found`. No sibling score was copied.

## Explicit skips, aliases, and discovery leads

- **Ling 3.2 Flash:** AA's catalog release date is `2026-12-05`, but the official Ant Ling changelog records the launch on `2026-11-05` (`v2.0.6`). The existing row is retained; the later HF checkpoint publication is not a second family release.
- **Solar Mini 4.5 / Upstage:** AA catalog metadata surfaced a Dec 8 row, but Upstage's official model docs say the stable version was released `2026-12-03` and the official announcement calls it a compact **Mini** model. It is outside the new-release boundary and explicitly excluded by the mini-tier rule. Upstage remains a non-qualifying discovery lead, so no provider config object was added.
- **IFM K2 Horizon Uno-Plus:** official HF cards describe a speculative-decoding adapter for frozen K2 Horizon base models, with exact output/distribution parity and a named base model. All five size variants are adapter artifacts, not new base releases; no row or score was added.
- **Cohere Transcribe 2:** official Dec 7 post and HF registry entries describe speech recognition; modality-only products are excluded.
- **NVIDIA EgoHand-v2-EA:** official HF registry lead dated Dec 8 is an embodied hand/vision artifact with no programming/agentic language-model identity; excluded.
- **Aliases and integrations:** no separate rows were created for Meta Model API/Muse Code access, OpenAI-compatible or Anthropic-compatible endpoints, Mistral's GLM-5.4 hosting, Qwen size variants, or provider aliases.
- **Exact Coding Index:** no new exact Coding Index value was independently verified. The new row and all other unknowns remain `null`; no Intelligence Index, Coding Agent Index-AA, FrontierCode, Terminal-Bench, SWE-bench, or maker score was substituted.
- **HTTP evidence limits:** the parent job's bounded verifier run recorded 376 attempts, 324 2xx responses, and 52 non-2xx/network results. A fresh independent replay later recorded 302 2xx and 74 non-2xx/network results over the same 376 URLs, confirming transient shell-network volatility; the same required ModelScope Ling-3.2-air and StepFun Step 5 URLs remained network failures. Other limits included known AA/DeepSeek 404s, IFM/xAI/Jiutian blocks, and transient DNS/fetch failures for several domains. These are retained as limits; direct extraction of the new Meta maker and AA pages succeeded.

## Verified post-refresh state

- **Rows:** 192 unique model names.
- **Newest tracked release:** `2026-12-08` (`Muse Ember 1.1`).
- **Data change:** one qualifying Meta base-model version added.
- **New exact Coding Index scores:** 0; `Muse Ember 1.1` retains `codingIndex: null`.
- **Separate Intelligence Index addition:** 1 (`Muse Ember 1.1`, `41`, `max`), explicitly not Coding Index.
- **Provider checklist:** 29 configured providers + 2 explicit missing labs, 31 headings. Meta now includes the official Muse Ember 1.1 research page and a bounded search query.
- **Cache key:** `20261209a` in `index.html` and both `src/app.js` module imports.
- **Invariant checks:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-09` passed with 0 invariant errors; `npm test` passed 130/130; `git diff --check` passed. The final `--http` run checked 376 URLs, with 324 2xx and 52 non-2xx/network results; an independent replay observed 302 2xx and 74 non-2xx/network results because of transient shell-network volatility. The actual failures and the two transient required-URL failures are retained above.

This ledger distinguishes fetched maker evidence, AA catalog/model-page discovery, separate Intelligence Index provenance, exact Coding Index unknowns, scope decisions, aliases, and blocked-source evidence limits. It does not claim that a blocked source was directly read or that an Intelligence Index value is a Coding Index value.
