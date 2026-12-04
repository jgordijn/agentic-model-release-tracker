# Model-release audit — 2026-12-04

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker`
- **Branch/target:** `main` / `origin/main`; direct publication is authorized for this job; no PR is created.
- **Working-tree rule:** the only pre-existing change was the allowed untracked `screenshots/baseline-local.png`; no tracked or unrelated changes were reset, stashed, or removed.
- **Last repository commit:** `f4d38cfb332361f049bc8f5642a34f8b5e148018` — `docs(research): record Amazon Ergo deployment verification` (2026-12-02 06:31:46 UTC).
- **Last data commit:** `7933b8d73a9595ba1c76ab4d6159a87cbb683e25` — `feat(data): add Amazon Ergo release` (2026-12-02 06:28:40 UTC).
- **Pre-refresh dataset:** 187 unique rows; newest tracked release `2026-12-01` (`Amazon Ergo`).
- **Provider inventory:** 29 configured providers and 2 explicit missing labs (`Cohere`, `AI21 Labs`), 31 checklist headings.
- **Cutoff:** inclusive from the newest tracked release date through the job cutoff, `2026-12-04 07:00 Europe/Amsterdam` (`2026-12-04 06:00 UTC`). A page whose maker publication timestamp is later on December 4 is not treated as released yet.
- **Research retrievals:** the provider surface scan completed at `2026-12-04T06:04:18Z`; the live Artificial Analysis leaderboard was fetched directly during this run.

## Inclusion and score policy applied

- Include only a base model or a clearly distinct specialized-base model relevant to programming or agentic work.
- Exclude previews, mini/nano/lite tiers, product features, provider/partner integrations, modality-only products, quantizations, checkpoints, and pure API aliases/snapshots.
- Preserve the repository's Qwen family-level collapse rule: parameter-size variants are not separate Qwen rows.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model/configuration. Intelligence Index, AA-aligned internal benchmarks, SWE-bench, Terminal-Bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- Existing historical Coding Index values were not rewritten: Artificial Analysis no longer updates that index, and no new exact Coding Index value was verified in this window.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The refreshed checklist contains all configured providers and both missing labs.
2. Ran one bounded search pass per provider/missing lab using the configured queries with `after:2026-12-01`. The search backend returned mostly empty or non-load-bearing results, so it was not treated as final evidence.
3. Directly fetched all 142 unique **pre-refresh** configured primary-source URLs as a bounded fallback: 130 returned 2xx, 10 returned non-2xx, and 2 failed at the network layer. The final provider config contains 147 unique primary-source URLs after adding five exact candidate surfaces. Those five added URLs were fetched individually after the bounded scan and all returned HTTP 200: the GLM-5.4 docs page, the OpenBMB exact HF card, the Qwen4-35B-A3B Qwen Cloud page, the Qwen4-35B-A3B HF card, and the MiniMax M4 page. The blocked surfaces were recorded rather than silently treated as checked:
   - 404: DeepSeek news index; Z.ai generic blog (the exact Z.ai documentation page was reachable).
   - 403: IFM pages, Jiutian homepage, xAI news.
   - 401: Jiutian help-center page.
   - network failure: two China Mobile `10086.cn` news URLs.
4. Used reachable alternate official surfaces where possible: DeepSeek's exact release page, ModelScope for China Mobile, xAI developer documentation, Z.ai's exact GLM-5.4 documentation, and official GitHub/Hugging Face model cards.
5. Fetched the Artificial Analysis model leaderboard HTML directly and parsed its embedded catalog. In-window catalog families were:
   - `GLM-5.4` — `2026-12-02`, exact row `GLM-5.4 (Max)`;
   - `MiniCPM5-15B-A2.5B` — `2026-12-03`;
   - `Qwen4 35B A3B` — `2026-12-04`, exact row `Qwen4 35B A3B (Xhigh)`;
   - `Amazon Ergo` — `2026-12-01`, already in the baseline.
   The embedded leaderboard exposed Intelligence Index/operational fields for these candidates, not an exact Coding Index field. No candidate score was copied.
6. Artificial Analysis is used here as a benchmark/catalog discovery source, not as the maker release source. Mirror pages were not used to invent a score.

## Review decision record

- The independent read-only review flagged that exact Artificial Analysis **Intelligence Index** values were available for the two new rows. That finding was rejected for this refresh because the explicit job rule says to use only the exact Coding Index and never use Intelligence Index as the dashboard's score. Both rows therefore intentionally keep `intelligenceIndex` and `codingIndex` unknown; no metric substitution was made.

## Provider coverage and decisions

The surfaces below are the configured `primarySources` after the coverage updates made by this refresh. Each provider received an explicit decision; “no qualifying release” means no additional in-window base/specialized-base model was verified after applying the project scope rules.

| Provider | Official surfaces checked | Decision |
|---|---|---|
| OpenAI | `openai.com/news/`; `openai.com/index/`; Platform model docs | **Skip.** Dec 1–3 items were alignment, research, partnership, security, or product posts; no new model release. |
| Anthropic | `anthropic.com/news`; Fable 5.2 page; Claude model docs | **Skip.** The current newsroom model item is the already tracked Fable 5.2 release from Nov 9; Dec 2 security material is not a model release. |
| Google | Gemini model archive; Gemini 4 Neon page; developer-tools archive; Gemini API model catalog | **Skip.** Gemma 4 was verified as an April 2 release, outside the window; no new Dec 1–4 qualifying Google model was verified. |
| Meta | Meta AI blog; Meta Research Muse pages; Meta developer/model pages; Meta Hugging Face org | **Skip.** No new qualifying model identity in the window; GitHub/Hugging Face date hits were activity or existing model updates. |
| OpenBMB | OpenBMB GitHub org/repository/releases; official Hugging Face org and exact model card | **Add `MiniCPM5-15B-A2.5B` (2026-12-03).** The repo changelog and exact official card describe a distinct sparse-MoE on-device agent/coding model. SFT, midtrain, base, quantized, LiteRT, and DSpark artifacts are excluded. |
| Apodex | Apodex home, blog, API | **Skip.** No qualifying in-window model release. |
| xAI | xAI news and developer model docs | **Skip.** News surface was blocked (403), but the reachable official docs and bounded search produced no new qualifying model; no claim of exhaustive news-page body retrieval is made. |
| Cursor | Cursor blog | **Skip.** No new Composer model release in the window; existing Composer rows remain unchanged. |
| Mistral | Mistral news/RSS; Mistral model docs | **Skip.** GLM-5.4 appearing as “available on Mistral Cloud” is a Z.ai model/provider integration, not a Mistral release. Other current articles were physics, embedding, transcription, or product content. |
| Alibaba | Qwen blog; Qwen Cloud catalog and exact `qwen4-35b-a3b` page; official Qwen Hugging Face card | **Skip `Qwen4 35B A3B`.** It is a verified December open Qwen4 size/model variant and appears in AA as `Qwen4 35B A3B (Xhigh)` on Dec 4, but the repository's Qwen policy collapses parameter-size variants at the family level; adding a `35B-A3B` row would violate that established convention. The exact Coding Index remains unknown. |
| Tencent | Tencent Hunyuan/ModelScope/Hugging Face/GitHub surfaces; TokenHub model list | **Skip.** The Dec 3 TokenHub update lists existing Hy4/Hy4 flash and preview retirement; it does not establish a new Tencent base model. |
| China Mobile | 10086 news; Jiutian portal; ModelScope exact model card | **Skip.** No new qualifying model beyond the existing JT-4.1 row; some news surfaces were unavailable. |
| DeepSeek | DeepSeek exact news pages and transparency center; official docs | **Skip.** No new in-window model identity. The generic `/news/` index returned 404, but exact configured release pages and the transparency surface were checked. |
| Moonshot.ai | Kimi blog/index; Moonshot changelog; Kimi API model docs | **Skip.** No new qualifying Kimi model in the cutoff window. |
| MiniMax | MiniMax news/blog, including exact M4 page | **Skip for this run / future-dated.** The official M4 page has JSON-LD `datePublished: 2026-12-04T12:00:00.000Z`, six hours after the job cutoff (`06:00Z`), so it must not be pre-added. The page was added to the checklist for the next sweep. No AA M4 row or exact Coding Index was verified. |
| Z.ai | Z.ai blog; release notes; exact GLM-5.4 documentation | **Add `GLM-5.4` (2026-12-02).** The exact official docs were modified at `2026-12-02T03:55:56.552Z` and establish API/Coding Plan availability plus coding, tool use, and long-horizon capabilities. The AA catalog independently gives the same release date. |
| Xiaomi | Xiaomi MiMo GitHub/Hugging Face and official MiMo page | **Skip.** No new qualifying MiMo release in the window. |
| NVIDIA | NVIDIA Build catalog; NVIDIA Hugging Face org and configured exact cards | **Skip.** Dec 1–3 registry/org updates did not verify a new canonical qualifying base family; quantized/deployment artifacts remain excluded. |
| IFM | IFM K2/Jais pages, docs, Hugging Face collection | **Skip.** No new in-window model; several IFM pages were 403, so the evidence limit is retained. |
| Agnes AI | Agnes home/docs, GitHub, platform, Hugging Face | **Skip.** The Agnes 2.5 Pro Theta page was updated Dec 3 but is the already tracked Nov 9 model, not a new identity. |
| InclusionAI | InclusionAI Hugging Face/GitHub/ModelScope, Ant Ling, LLaDA-UI and UI-Venus surfaces | **Skip.** No new qualifying model in the window. |
| Inception | Inception blog/models/docs | **Skip.** No new qualifying model in the window. |
| IBM Granite | IBM Research Granite announcement, IBM Granite page, Hugging Face org | **Skip.** Granite 4.2 is the existing Aug 25 release; Dec page dates were page/registry updates, not a new model release. |
| LongCat | LongCat blog, Hugging Face org, GitHub org | **Skip.** No new qualifying model in the window. |
| Thinking Machines | Thinking Machines news/homepage, Hugging Face org/cards, GitHub org | **Skip.** Inkling 2 Small and TML-d24-varloop-research are already tracked; Dec GitHub/org activity did not establish a new base line. |
| Arcee AI | Arcee home/Trinity pages, docs, Hugging Face org | **Skip.** No new qualifying release in the window. |
| Celeris | Celeris home/blog/model pages | **Skip.** No new qualifying release in the window. |
| StepFun | StepFun home/Step 5 page, docs, Hugging Face org | **Skip.** Step 5 is the existing Nov 30 release; no newer qualifying model. |
| Amazon | AWS news, Amazon Science RSS, Amazon-FMR Hugging Face, About Amazon, Bedrock card | **Skip.** Amazon Ergo is the existing Dec 1 baseline; subsequent registry activity is packaging/availability, not a new family. |
| Cohere *(explicit missing lab)* | Cohere blog, docs changelog, CohereLabs Hugging Face | **Skip.** Dec surfaces were company/product/integration material; no new programming/agentic base model. The latest relevant model releases are outside the window. |
| AI21 Labs *(explicit missing lab)* | AI21 blog and Studio | **Skip.** No qualifying in-window model release was found. |

## Added rows and benchmark provenance

### GLM-5.4 — Z.ai

- **Maker source:** https://docs.z.ai/guides/llm/glm-5.4
- **Release date:** `2026-12-02`, using the official documentation modification/availability marker and corroborating AA catalog release date. This is not inferred from a generic page update.
- **Scope:** base model; GLM-5.4 is documented for generalized coding, software engineering, tool/function calling, 1M context, and long-horizon work.
- **Aliases:** `glm-5.4`; API model code `glm-5.4`.
- **Artificial Analysis:** exact catalog family `GLM-5.4`, exact row `GLM-5.4 (Max)`, catalog `releaseDate: 2026-12-02`. The directly fetched leaderboard exposed Intelligence Index/operational data, not the dashboard's Coding Index. `codingIndex: null`; no Intelligence Index or Z.ai benchmark was substituted.

### MiniCPM5-15B-A2.5B — OpenBMB

- **Maker sources:** https://github.com/OpenBMB/MiniCPM and https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B
- **Release date:** `2026-12-03`, explicitly recorded in the official repository changelog. The HF card's public metadata independently shows the exact final model card and Dec 3 update.
- **Scope:** base model; distinct sparse MoE architecture with 2.5B active parameters for local work agents, coding agents, tool use, and long-context reasoning.
- **Aliases:** `MiniCPM5-15B-A2.5B`; `openbmb/MiniCPM5-15B-A2.5B`.
- **Artificial Analysis:** exact catalog family `MiniCPM5-15B-A2.5B`, release date `2026-12-03`; the visible leaderboard row reports Intelligence Index 11 but no exact Coding Index. `codingIndex: null`; maker/AA-aligned SWE-bench, Terminal-Bench, AA-Briefcase, and other non-Coding values were not substituted.

## Explicit skips and unresolved evidence

- **Qwen4 35B A3B:** maker/HF/Qwen Cloud evidence and AA catalog entry are real, but the established Qwen family-level/size-collapse rule prevents a standalone parameter-size row. This is a scope skip, not a claim that the model does not exist.
- **MiniMax M4:** official page is reachable and qualifies by content, but its maker JSON-LD publication time is `2026-12-04T12:00:00Z`, after this run's `06:00Z` cutoff. It is intentionally left for the next run rather than pre-dated from an asset filename.
- **Exact Coding Index:** no new exact Coding Index value was independently verified for GLM-5.4, MiniCPM5-15B-A2.5B, or Qwen4 35B A3B. Artificial Analysis's current visible leaderboard is an Intelligence/operations leaderboard; a mirror or maker benchmark would not satisfy this dashboard's metric rule.
- **No score refresh:** older historical Coding Index rows were left untouched because no current exact Coding Index snapshot was available and changing them would require a source-parity decision not supported by this run's evidence.

## Expected post-refresh state

- **Rows:** 189 unique model names.
- **Newest tracked release:** `2026-12-03` (`MiniCPM5-15B-A2.5B`).
- **New rows:** 2.
- **New exact Coding Index scores:** 0; both new rows retain `codingIndex: null`.
- **Provider checklist:** 29 configured providers + 2 explicit missing labs, 31 headings.
- **Future candidate retained for next sweep:** MiniMax M4, publication timestamp after this run cutoff.

The repository's final `verify-model-refresh.mjs --http` pass attempted all 368 URLs, with 300 HTTP 2xx responses and 68 transient/non-2xx results; two required URLs failed during that concurrent sweep because of network fetch failures. This bounded result is retained as an environment limitation, not relabeled as source success. The six individually fetched new/related exact surfaces above all returned 200.

This ledger records the evidence available at the cutoff and deliberately separates verified maker release facts, benchmark catalog discovery, scope skips, and retrieval limitations. It does not claim that a blocked source was directly read or that an Intelligence Index value is a Coding Index value.
