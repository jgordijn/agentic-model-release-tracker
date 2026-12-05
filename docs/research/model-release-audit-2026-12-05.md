# Model-release audit — 2026-12-05

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker`
- **Branch/target:** `main` / `origin/main`; direct publication is authorized for this job; no PR is created.
- **Working-tree rule:** before this refresh the only pre-existing change was the allowed untracked `screenshots/baseline-local.png`; no tracked or unrelated changes were reset, stashed, or removed.
- **Last repository/data commit before this refresh:** `04f2ca7808168969bfeb1286a12066d52f8882c4` — `feat(data): refresh model releases through December 4` (`2026-12-04T06:27:32Z`).
- **Pre-refresh dataset:** 189 unique rows; newest tracked release `2026-12-03` (`MiniCPM5-15B-A2.5B`).
- **Provider inventory:** 29 configured providers and 2 explicit missing labs (`Cohere`, `AI21 Labs`), 31 checklist headings.
- **Cutoff:** inclusive from the newest tracked release date through `2026-12-05 07:00 Europe/Amsterdam` (`2026-12-05 06:00 UTC`). The MiniMax M4 maker publication at `2026-12-04T12:00:00Z` is therefore in scope.
- **Research retrievals:** bounded provider searches and direct-source/benchmark retrievals were performed on 2026-12-05; the live Artificial Analysis leaderboard and exact M4 page were fetched directly.

## Inclusion and score policy applied

- Include only a base model or a clearly distinct specialized-base model relevant to programming or agentic work.
- Exclude previews, mini/nano/lite tiers, product features, provider/partner integrations, modality-only products, quantizations, checkpoints, and pure API aliases/snapshots.
- Preserve the repository's Qwen family-level collapse rule: parameter-size variants are not separate Qwen rows.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model/configuration. Intelligence Index, Artificial Analysis Coding Agent Index, AA-aligned internal benchmarks, SWE-bench, Terminal-Bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- Artificial Analysis's separate Intelligence Index is stored only in its separate fields. For MiniMax M4, the displayed Intelligence Index `47` at `max` is recorded as separate provenance; it is not a Coding Index value.
- Existing historical Coding Index values were not rewritten: Artificial Analysis no longer updates that historical index, and no new exact Coding Index value was verified in this window.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The generated checklist contains all 29 configured providers and both explicit missing labs; its headings count is 31.
2. Ran one bounded configured-query search pass per provider/missing lab with the checklist's `after:2026-12-03` boundary. Search results were treated only as discovery leads; exact release dates and scope were verified from maker pages or official registries where possible. A few result pages were older than the query boundary, including Meta Muse Spark 1.1 (July 9), Google Gemma 4 12B (June 3), Cursor Composer 2.5 (May 18), and xAI Grok 4.7 (September 21), so they were not treated as in-window releases.
3. Used direct official-page fallbacks for the candidate surfaces. MiniMax's exact M4 page returned HTTP 200 and its JSON-LD explicitly reports `datePublished: 2026-12-04T12:00:00.000Z`; the article describes coding, computer use, tool-heavy work, API access, and a distinct M4 base model. The planned open-weight publication is future packaging, not a reason to omit the live model.
4. Fetched the Artificial Analysis model leaderboard HTML directly and parsed its embedded catalog. The in-window families visible there were `MiniMax-M4` (`releaseDate: 2026-12-03` catalog metadata), `Qwen4 35B A3B` (`2026-12-04`, exact row `Qwen4 35B A3B (Xhigh)`), and the already tracked `MiniCPM5-15B-A2.5B` (`2026-12-03`). The maker publication timestamp takes precedence over the AA catalog timestamp for M4, so the dashboard release date is `2026-12-04`.
5. The exact AA M4 model page `https://artificialanalysis.ai/models/minimax-m4` reports displayed Intelligence Index `47` with default effort `max`. The page does not expose the dashboard's historical Coding Index. `https://artificialanalysis.ai/models/capabilities/coding` redirects to the current **Coding Agent Index** page, a different composite metric; it was rejected as a Coding Index source. `https://easy-benchmarks.com/models/minimax-m4` returns Model Not Found, so no mirror score was used.
6. The bounded final invariant/HTTP check attempted all 369 URLs in the repository's URL union: 352 returned 2xx and 17 returned non-2xx. The non-2xx set is retained below as an evidence limitation; the script reported no invariant errors, and all required URLs passed its required-source checks. This is a bounded smoke result, not a claim that blocked surfaces were directly read.

## Review decision record

- A bounded fresh-context, read-only critical review was performed before publication and returned **PASS** with no critical or important findings. The reviewer confirmed the maker date/scope, separate Intelligence/Coding metrics, row/schema/provider coverage, Qwen size-variant skip, cache keys, tests, and ledger consistency. Minor observations were retained as evidence limits: concurrent HTTP smoke counts can vary with transient network failures, and the M4 URLs are covered by the dynamic URL union plus direct fetch evidence rather than the verifier's older static required-URL list.
- The key metric gate is explicit: M4's exact AA Intelligence Index `47` is kept only in the separate Intelligence Index fields; `codingIndex` stays `null` because neither the direct AA page nor the reachable current Coding Agent Index page supplies the dashboard's exact historical Coding Index row.
- No provider-config change is needed: the MiniMax exact M4 page and related search query were already present in `scripts/provider-release-sources.json` from the previous refresh.

## Provider coverage and decisions

Each configured provider and explicit missing lab received an explicit decision. “Skip” means no additional in-window base/specialized-base model was verified after the project scope rules; blocked surfaces are called out instead of being silently treated as checked.

| Provider | Official surfaces checked | Decision |
|---|---|---|
| OpenAI | `openai.com/news/`; `openai.com/index/`; Platform model docs | **Skip.** The bounded search returned older GPT/Codex pages or research/product material; no new Dec 3–5 qualifying model identity was verified. |
| Anthropic | `anthropic.com/news`; Claude model page; model docs | **Skip.** The current relevant newsroom/model material is already tracked; no new Dec 3–5 qualifying base line was verified. Several older exact newsroom URLs had transient fetch failures in the concurrent smoke, so no claim is made that those failed pages were read during this run. |
| Google | Gemini model archive; Gemini 4 pages; developer-tools archive; Gemini API catalog; Gemma 4 pages | **Skip.** Gemma 4 12B was directly dated June 3, 2026 and the broader Gemma 4 family April 2, outside the window; no new Dec 3–5 qualifying Google model was verified. |
| Meta | Meta AI blog; Meta Research Muse pages; Meta developer/model pages; Meta Hugging Face org | **Skip.** Muse Spark 1.1 was directly dated July 9, 2026; no new qualifying model identity in the window was verified. |
| OpenBMB | OpenBMB GitHub org/repository/releases; official Hugging Face org and exact model card | **Skip for this window.** The Dec 3 `MiniCPM5-15B-A2.5B` row is already the baseline; no newer qualifying OpenBMB family was found. SFT, midtrain, base-checkpoint, quantized, LiteRT, and DSpark artifacts remain excluded. |
| Apodex | Apodex home, blog, API | **Skip.** No qualifying in-window model release was verified. |
| xAI | xAI news and developer model docs | **Skip with limit.** The news surface returned 403 in the smoke; reachable docs and the bounded search showed no new qualifying model. Grok 4.7 is the already tracked September release. |
| Cursor | Cursor blog and model docs | **Skip.** Composer 2.5 was directly dated May 18, 2026 and is outside the window; no new Composer model release was verified. |
| Mistral | Mistral news/RSS; Mistral model docs | **Skip.** No new qualifying Mistral release was verified. Provider availability of other makers' models is an integration, not a Mistral model release. |
| Alibaba | Qwen blog; Qwen Cloud catalog and `qwen4-35b-a3b`; official Qwen Hugging Face card | **Skip `Qwen4 35B A3B`.** The maker/AA evidence is real and AA exposes `Qwen4 35B A3B (Xhigh)` on Dec 4, but the established Qwen family-level/size-collapse rule prevents a standalone parameter-size row. Its exact Coding Index remains unknown. |
| Tencent | Tencent Hunyuan/ModelScope/Hugging Face/GitHub surfaces; TokenHub model list | **Skip.** No new Tencent base family was verified; current updates concern existing Hy4/Hy4 flash availability or preview retirement. |
| China Mobile | 10086 news; Jiutian portal/help center; ModelScope exact model card | **Skip with limit.** No new qualifying model beyond the existing JT-4.1 row; Jiutian/10086 surfaces remained partially blocked. |
| DeepSeek | Exact DeepSeek news pages, transparency center, official docs | **Skip with limit.** No new in-window model identity. The generic `/news/` index returned 404, while exact configured pages and alternate official surfaces were checked. |
| Moonshot.ai | Kimi blog/index; Moonshot changelog; Kimi API model docs | **Skip.** No new qualifying Kimi model in the cutoff window. |
| MiniMax | MiniMax news/blog, exact M4 page, API model documentation | **Add `MiniMax M4` (`2026-12-04`).** The maker page is a distinct general-purpose base model with coding, computer use, tool-heavy work, and API access. It is not a preview-only configuration, modality-only product, quantization, checkpoint, or alias. |
| Z.ai | Z.ai blog; release notes; exact GLM-5.4 documentation | **Skip.** `GLM-5.4` is already tracked from Dec 2; no newer qualifying Z.ai family was verified. The generic `z.ai/blog` smoke URL returned 404, but the exact release docs are reachable. |
| Xiaomi | Xiaomi MiMo GitHub/Hugging Face and official MiMo page | **Skip.** No new qualifying MiMo release in the window. |
| NVIDIA | NVIDIA Build catalog; NVIDIA Hugging Face org and configured exact cards | **Skip.** No new canonical qualifying base family; registry/deployment/quantized updates remain excluded. |
| IFM | IFM K2/Jais pages, docs, Hugging Face collection | **Skip with limit.** No new in-window model was verified; IFM pages returned 403 in the smoke. |
| Agnes AI | Agnes home/docs, GitHub, platform, Hugging Face | **Skip.** The updated Agnes documentation concerns the already tracked model, not a new identity; no new qualifying release was verified. |
| InclusionAI | InclusionAI Hugging Face/GitHub/ModelScope, Ant Ling, LLaDA-UI and UI-Venus surfaces | **Skip.** No new qualifying model in the window. |
| Inception | Inception blog/models/docs | **Skip.** No new qualifying model in the window. |
| IBM Granite | IBM Research Granite announcement, IBM Granite page, Hugging Face org | **Skip.** No new qualifying Granite family in the window; registry/page updates are not release evidence by themselves. |
| LongCat | LongCat blog, Hugging Face org, GitHub org | **Skip.** No new qualifying model in the window. |
| Thinking Machines | Thinking Machines news/homepage, Hugging Face org/cards, GitHub org | **Skip.** Existing Inkling/TML rows remain current; no new base line was verified. |
| Arcee AI | Arcee home/Trinity pages, docs, Hugging Face org | **Skip.** No new qualifying release in the window. |
| Celeris | Celeris home/blog/model pages | **Skip.** No new qualifying release in the window. |
| StepFun | StepFun home/Step 5 page, docs, Hugging Face org | **Skip.** Step 5 is the existing Nov 30 release; no newer qualifying model was verified. |
| Amazon | AWS news, Amazon Science RSS, Amazon-FMR Hugging Face, About Amazon, Bedrock card | **Skip.** Amazon Ergo is the existing Dec 1 baseline; subsequent registry activity is packaging/availability, not a new family. |
| Cohere *(explicit missing lab)* | Cohere blog, docs changelog, CohereLabs Hugging Face | **Skip.** No new programming/agentic base model was verified in the window. |
| AI21 Labs *(explicit missing lab)* | AI21 blog and Studio | **Skip.** No qualifying in-window model release was verified. |

## Added row and benchmark provenance

### MiniMax M4 — MiniMax

- **Maker source:** https://www.minimax.io/blog/m4
- **Release date:** `2026-12-04`, controlled by the official page's JSON-LD `datePublished: 2026-12-04T12:00:00.000Z` (HTTP 200). The page introduces M4, describes 2.74T total/66B active parameters, a 1M-token context window, coding, computer use, and API access. The planned open-weight release is future packaging for the same family.
- **Scope:** base model; general-purpose multimodal model with explicit programming/agentic relevance. No preview, mini/nano/lite, modality-only, quantization, checkpoint, partner integration, or alias row was added.
- **Aliases checked:** `MiniMax-M4`; `minimax-m4`; AA slug `minimax-m4`.
- **Artificial Analysis:** exact model page https://artificialanalysis.ai/models/minimax-m4; displayed Intelligence Index `47`, default effort `max`, stored separately as `intelligenceIndex: 47`, `intelligenceIndexConfiguration: "max"`, and that exact AA model URL. The AA catalog metadata says `releaseDate: 2026-12-03`; maker publication precedence controls the dashboard release date.
- **Coding Index:** `codingIndex: null`. The direct AA model page does not expose the dashboard's historical Coding Index. The current AA capability URL redirects to the distinct Coding Agent Index page, and the exact Easy Benchmarks mirror page returns Model Not Found. No Intelligence Index, Coding Agent Index, FrontierCode, Terminal-Bench, or MiniMax benchmark value was substituted.

## Explicit skips, aliases, and unresolved evidence

- **Qwen4 35B A3B:** verified maker/HF/Qwen Cloud evidence and exact AA row (`Xhigh`) exist, but the repository's family-level Qwen policy intentionally collapses parameter-size variants. This is a scope skip, not a claim that the model does not exist; its exact Coding Index is unknown.
- **Older discovery hits:** OpenAI GPT-5.3-Codex, Google Gemma 4 12B, Meta Muse Spark 1.1, Cursor Composer 2.5, and xAI Grok 4.7 were directly dated before the window and were not duplicated or moved.
- **Exact Coding Index:** no new exact Coding Index value was independently verified for M4 or Qwen4 35B A3B. The prior GLM-5.4 and MiniCPM5-15B-A2.5B rows likewise retain `codingIndex: null`; no older Coding Index values were refreshed.
- **Blocked/failed source URLs in the bounded smoke:** 404 DeepSeek news index, 404 Agnes AA candidate page, 404 Ling 3.1 Flash 1019 AA candidate page, 404 Z.ai generic blog; 403 IFM pages, Jiutian homepage, and xAI news; 401 Jiutian help-center; transient fetch failures for several older Anthropic newsroom pages. These results are not relabeled as successful source reads. Exact reachable alternatives and maker pages were used where available.
- **Provider checklist/config:** unchanged; no qualifying lab outside the configured 29 providers and 2 explicit missing labs was found, and MiniMax M4 was already covered by the existing MiniMax source set.

## Verified post-refresh state

- **Rows:** 190 unique model names.
- **Newest tracked release:** `2026-12-04` (`MiniMax M4`).
- **Current refresh additions:** 1 row relative to the 189-row pre-refresh baseline.
- **New exact Coding Index scores:** 0; MiniMax M4 retains `codingIndex: null`.
- **Separate Intelligence Index addition:** 1 (`MiniMax M4`, displayed `47`, `max`), explicitly not a Coding Index score.
- **Provider checklist:** 29 configured providers + 2 explicit missing labs, 31 headings.
- **URL smoke:** 369 attempted, 352 HTTP 2xx, 17 non-2xx; invariant errors: 0.

This ledger records the evidence available at the cutoff and deliberately separates verified maker release facts, benchmark catalog discovery, separate Intelligence Index provenance, exact Coding Index unknowns, scope skips, and retrieval limitations. It does not claim that a blocked source was directly read or that an Intelligence Index value is a Coding Index value.
