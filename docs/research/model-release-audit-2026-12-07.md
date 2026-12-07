# Model-release audit — 2026-12-07

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Working-tree rule:** the pre-refresh status was `main...origin/main` with only the allowed untracked `screenshots/baseline-local.png`; there were no unrelated tracked changes. No pre-existing file was reset, stashed, or removed.
- **Last data commit before this refresh:** `565bec43eeeabc61291aa45b88a4f3c34294b0f4` — `feat(data): add MiniMax M4 release` (`2026-12-05T06:21:22Z`).
- **Pre-refresh dataset:** 190 unique rows; newest tracked release `2026-12-04` (`MiniMax M4`).
- **Provider inventory:** 29 configured providers and 2 explicit missing labs (`Cohere`, `AI21 Labs`), for 31 checklist headings.
- **Research cutoff:** inclusive from the newest tracked release date, `2026-12-04`, through `2026-12-07 07:00 Europe/Amsterdam` (`2026-12-07 06:00 UTC`).
- **Correction boundary:** the Artificial Analysis catalog exposed `Ling 3.2 Flash` with a catalog `releaseDate` of `2026-12-05`. Its official maker changelog gives the earlier public release date `2026-11-05`; maker availability takes precedence. This is recorded as a post-publication backfill/correction, not as a fabricated December release.

## Inclusion and score policy applied

- Include only a base model or a clearly distinct specialized-base model relevant to programming or agentic work.
- Exclude previews, mini/nano/lite tiers, product features, provider/partner integrations, modality-only products, quantizations, checkpoints, and pure API aliases/snapshots.
- Preserve the repository's Qwen family-level collapse rule: parameter-size variants are not separate Qwen rows.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model/configuration. Intelligence Index, FrontierCode-AA, Artificial Analysis Coding Agent Index, SWE-bench, Terminal-Bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- Artificial Analysis's separate Intelligence Index remains in its separate fields. For the added row, `intelligenceIndex: 33`, configuration `default`, and the exact AA model URL are separate provenance; this is not a Coding Index value.
- Existing historical Coding Index values were not rewritten. No new exact Coding Index value was verified in this run.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The generated checklist contained all 29 configured providers and both explicit missing labs; its heading count was 31.
2. Ran one bounded configured-query search pass per provider/missing lab with the checklist's `after:2026-12-04` boundary. Results were treated as discovery leads only. Most queries were empty or returned older/currently tracked material; no second broad sweep was launched.
3. Performed a bounded direct scan of the configured official primary-source set, then added and checked the newly discovered Ant Ling source set, including the official API quickstart. Direct retrieval is not equivalent to successful body extraction for every URL: the final verifier's URL union contained 374 URLs, of which 361 returned 2xx and 13 returned non-2xx/network-failure results in the concurrent shell smoke.
4. Fetched the Artificial Analysis model leaderboard HTML directly and parsed its embedded catalog. In-window discovery leads included `Qwen4 35B A3B` (`2026-12-04`, exact `Xhigh` row) and `Ling 3.2 Flash` (`2026-12-05` catalog date). `MiniMax-M4` and `MiniCPM5-15B-A2.5B` were already represented. AA catalog dates were used for discovery only, never as a replacement for maker release evidence.
5. Fetched the exact AA model page `https://artificialanalysis.ai/models/ling-3-2-flash` directly. It exposes Intelligence Index `33` with no effort suffix/default presentation and non-Coding evaluation material, including FrontierCode-AA `17.4%`; it exposes no exact dashboard Coding Index field. No score was copied from FrontierCode-AA or another metric.
6. Fetched Ant Ling's official homepage, developer changelog, model documentation, API reference, and API quickstart directly. The changelog records `Ling-3.2-flash` as launched on **2026-11-05**, version `v2.0.6`; the API quickstart identifies the exact model ID `Ling-3.2-flash`.
7. The bounded HTTP verifier completed 374 URL attempts with 361 HTTP 2xx and 13 non-2xx/network failures. Its invariant check passed; the only static required-URL failure in the final run was a timeout for the Ant Ling homepage. The newly added Ant Ling changelog, model docs, API quickstart, and exact AA Ling page were independently fetched successfully through direct page extraction; the actual bounded counts and blocked URL are retained rather than relabeled as success.

## Review decision record

- **Implementation status:** one qualifying correction row added; one official InclusionAI source set extended; cache keys advanced to `20261207a`.
- **Initial critical review:** a bounded fresh-context read-only reviewer returned **FAIL** with three findings: the review status was still pending in this ledger; the official Ant Ling API quickstart was not yet in the provider checklist/verifier/test coverage; and one refresh-specific cutoff assertion still used `2026-12-05`. All three findings were fixed: the quickstart source/query/required URL/test assertion were added, the cutoff was updated to `2026-12-07`, and the ledger was updated with the final smoke evidence.
- **Follow-up critical review:** the same fresh-context reviewer independently rechecked the full diff, ledger, source coverage, invariants, tests, and cache keys and returned **PASS** with no remaining critical or important findings.
- **Metric gate:** `Ling 3.2 Flash` keeps `codingIndex: null`. The separate AA Intelligence Index `33` is explicitly not used as Coding Index.

## Provider coverage and decisions

Each configured provider and explicit missing lab received an explicit add/skip decision. A “skip” means no additional qualifying model was verified for the current window after applying the project scope rules. A “limit” records blocked or incomplete surfaces instead of silently claiming exhaustive body retrieval.

| Provider | Official surfaces checked | Decision |
|---|---|---|
| OpenAI | `openai.com/news/`; `openai.com/index/`; Platform model docs | **Skip.** The Dec 5 item was a cryptography/security statement; no new qualifying model identity after the Dec 4 baseline was verified. |
| Anthropic | `anthropic.com/news`; model index; Claude model docs; exact Fable 5.2 page | **Skip.** The Dec 7 featured item is the already tracked Fable 5.2 release; the exact page and model index date it Nov 9. Dec 5 cryptography material is not a model release. |
| Google | Gemini model archive; Gemini 4 pages; developer-tools archive; Gemini API catalog | **Skip.** No new qualifying Dec 4–7 base model was verified. Existing Gemini/Gemma pages and updates were outside the window or already tracked. |
| Meta | Meta AI/Research; developer model pages; official Hugging Face org | **Skip.** No new qualifying model identity was verified; registry/activity dates were updates or already tracked Muse lines. |
| OpenBMB | Official GitHub org/repository/releases; official Hugging Face org/card | **Skip.** `MiniCPM5-15B-A2.5B` is the Dec 3 baseline; no newer qualifying family was found. SFT, midtrain, base-checkpoint, quantized, LiteRT, and DSpark artifacts remain excluded. |
| Apodex | Apodex home, blog, API | **Skip with limit.** No qualifying in-window model was verified; concurrent HTTP fetches for the source set failed transiently. |
| xAI | xAI news and developer model docs | **Skip with limit.** Official docs still present Grok 4.7 as the current relevant model; xAI news URLs were blocked/transiently unavailable. No new qualifying model was verified. |
| Cursor | Cursor blog and changelog | **Skip.** Dec 7's “Multiplayer Agents Everywhere you Work” is a product/changelog feature, not a new base model. |
| Mistral | Mistral news/RSS; Mistral model docs | **Skip.** GLM-5.4 is Z.ai's model made available through Mistral Cloud, therefore an integration; no new Mistral base/specialized-base release was verified. |
| Alibaba | Qwen blog; Qwen Cloud catalog and exact `qwen4-35b-a3b`; official Qwen Hugging Face card | **Skip `Qwen4 35B A3B`.** Maker/AA evidence is real and AA exposes the exact `Xhigh` row on Dec 4, but the established Qwen family-level size-collapse rule forbids a standalone size row. |
| Tencent | Hunyuan/TokenHub docs; Hugging Face/GitHub/ModelScope surfaces | **Skip.** TokenHub's Dec 4 page lists existing Hy4/Hy4 flash and marks Hy4 preview for Dec 7 retirement; this is availability/retirement activity, not a new base model. |
| China Mobile | 10086 news; Jiutian portal/help center; exact ModelScope card | **Skip with limit.** No new model beyond JT-4.1 was verified; several official news/help surfaces were blocked or unavailable. |
| DeepSeek | Exact DeepSeek news pages; transparency center; official docs | **Skip with limit.** Transparency lists V4 and V3.2 only; no new Dec 4–7 model identity was verified. The generic news index returned 404 and the concurrent smoke had transient failures. |
| Moonshot.ai | Kimi blog/index; Moonshot changelog; Kimi API docs | **Skip.** No new qualifying Kimi model was verified. |
| MiniMax | MiniMax news/blog, exact M4 page, API surfaces | **Skip.** MiniMax M4 is already the Dec 4 baseline; no newer qualifying model was verified through Dec 7. |
| Z.ai | Z.ai release notes; exact GLM docs; official model docs | **Skip.** The official release-notes page's latest qualifying entry is GLM-5.3-Flash from Aug 26; GLM-5.4 is already tracked from Dec 2. |
| Xiaomi | Xiaomi MiMo GitHub/Hugging Face; official MiMo page | **Skip.** No new qualifying MiMo release was verified. |
| NVIDIA | NVIDIA Build catalog; official Hugging Face org/cards | **Skip.** Recent registry changes were Sigma distill/instruct variants, deployment packages, robotics artifacts, or other non-canonical updates; no new qualifying base family was verified. |
| IFM | IFM K2/Jais pages, docs, Hugging Face collection | **Skip with limit.** No new in-window model was verified; IFM pages were Cloudflare-blocked in the direct smoke. Existing K2/Jais rows remain. |
| Agnes AI | Agnes home/docs, GitHub, platform, Hugging Face | **Skip.** No new qualifying model after the tracked Agnes 2.5 Pro Theta; recent preview/registry activity did not establish a new eligible base line. |
| InclusionAI | Existing InclusionAI HF/GitHub/ModelScope/Ant Ling X surfaces; newly discovered Ant Ling homepage, developer changelog, model docs, API reference, and quickstart | **Add correction: `Ling 3.2 Flash` (`2026-11-05`).** AA's Dec 5 catalog date exposed the omission; official Ant Ling evidence controls the earlier maker date and confirms a distinct general-purpose agentic/multimodal base model. `SingVL S1` was checked and skipped as a typed decision model/quantization family, and `LemonDecider-4B-preview` was excluded as preview-only. |
| Inception | Inception blog/models/docs | **Skip.** No new qualifying model was verified. |
| IBM Granite | IBM Research Granite page; IBM Granite; official Hugging Face org | **Skip.** Granite 4.2 is already tracked; recent registry activity concerned speech/document models or packaging, not a new qualifying programming/agentic base line. |
| LongCat | LongCat blog; official Hugging Face/GitHub orgs | **Skip.** No new qualifying model was verified. |
| Thinking Machines | Thinking Machines news/homepage; Hugging Face org/cards; GitHub org | **Skip.** Existing Inkling/TML rows remain current; no new base line was verified. |
| Arcee AI | Arcee home/Trinity pages; docs; Hugging Face org | **Skip.** No new qualifying release was verified. |
| Celeris | Celeris home/blog/model pages | **Skip.** No new qualifying release was verified. |
| StepFun | StepFun home/Step 5 page; docs; Hugging Face org | **Skip.** Step 5 is the existing Nov 30 row; no newer qualifying model was verified. The exact Step 5 URL had a transient network failure in the final concurrent smoke. |
| Amazon | AWS news; Amazon Science RSS; Amazon-FMR Hugging Face; About Amazon; Bedrock card | **Skip.** Amazon Ergo is already the Dec 1 baseline; subsequent HF activity is packaging/availability. |
| Cohere *(explicit missing lab)* | Cohere blog; docs changelog; CohereLabs Hugging Face | **Skip.** Dec 4 posts were research/sovereign-AI material; no new programming/agentic base model was verified. |
| AI21 Labs *(explicit missing lab)* | AI21 blog and Studio | **Skip.** No qualifying in-window model was found. |

## Added row and provenance

### Ling 3.2 Flash — InclusionAI / Ant Ling

- **Maker sources:** [Ant Ling official homepage](https://www.ant-ling.com/en/), [official developer changelog](https://developer.ant-ling.com/en/docs/getting-started/changelog/), [official Ling model documentation](https://developer.ant-ling.com/en/docs/models/ling/), and [official API quickstart](https://developer.ant-ling.com/en/docs/getting-started/quickstart/).
- **Maker release date:** `2026-11-05`, explicitly listed under changelog version `v2.0.6`.
- **Exact model identity:** `Ling-3.2-flash`; dashboard aliases checked/stored: `Ling-3.2-flash`, `ling-3-2-flash`.
- **Scope:** base model; 560B total / 25B active, 1M context, native image/text/video input, multimodal long-horizon agent execution, 3D understanding/interaction, medical multimodal work, and API tool-call support. It is not a modality-only product because the maker documents a general-purpose Ling model line with text/API/tool/agent use; no quantization, preview, checkpoint, or alias row was added.
- **Artificial Analysis:** exact model page [ling-3-2-flash](https://artificialanalysis.ai/models/ling-3-2-flash), fetched 2026-12-07. Separate Intelligence Index: `33`, configuration `default`/no suffix. The embedded AA catalog reports `releaseDate: 2026-12-05`; this is treated as benchmark catalog discovery metadata, not the public maker release date.
- **Coding Index:** `codingIndex: null`. The exact AA page exposes no exact historical Artificial Analysis Coding Index; FrontierCode-AA `17.4%`, Intelligence Index `33`, Terminal-Bench, and maker metrics are not substitutes.
- **Correction rationale:** this row was omitted from the earlier InclusionAI “no qualifying release” decisions. The AA catalog's current Dec 5 entry exposed the omission; the official Nov 5 Ant Ling changelog confirms it and controls the stored date. The correction supersedes the earlier decision without rewriting the earlier audit file.

## Explicit skips, aliases, and unresolved evidence

- **Qwen4 35B A3B:** exact maker and AA evidence exist, including `Qwen4 35B A3B (Xhigh)`, but the established family-level size-collapse rule keeps it out of the dataset.
- **InclusionAI SingVL S1:** official HF cards describe a typed decision model; `SingVL_S1_27B_GGUF` is explicitly a GGUF packaging release. It is not a programming/agentic base-model release under the dashboard policy. `LemonDecider-4B-preview` remains excluded as preview-only.
- **Aliases and variants:** Ant Ling's API model ID `Ling-3.2-flash` is stored as the canonical alias; no separate row is created for the OpenAI-compatible API, Anthropic-compatible API, chat experience, or AA catalog slug.
- **Exact Coding Index:** no new exact Coding Index value was independently verified. The new row and all existing unknowns remain `null`; no sibling/family score was copied.
- **HTTP evidence limits:** the final bounded verifier recorded 13 non-2xx/network results: 404 DeepSeek/AA candidate pages and Z.ai's retired generic blog, 403 IFM/Jiutian/xAI surfaces, 401 Jiutian help-center, and one timeout for the Ant Ling homepage. These are retained as limits, not relabeled as successful source reads. The newly added Ant Ling changelog, model docs, API quickstart, and exact AA Ling page were directly extracted successfully.

## Verified post-refresh state

- **Rows:** 191 unique model names.
- **Newest tracked release:** `2026-12-04` (`MiniMax M4`); the correction row has maker release date `2026-11-05`.
- **Current data change:** one correction/backfill row (`Ling 3.2 Flash`); no new model after the Dec 4 baseline was separately dated in the maker window.
- **New exact Coding Index scores:** 0; `Ling 3.2 Flash` retains `codingIndex: null`.
- **Separate Intelligence Index addition:** 1 (`Ling 3.2 Flash`, `33`, default/no suffix), explicitly not Coding Index.
- **Provider checklist:** 29 configured providers + 2 explicit missing labs, 31 headings. InclusionAI now includes Ant Ling official homepage/developer changelog/model-doc/API-quickstart surfaces and corresponding bounded queries.
- **Cache key:** `20261207a` in `index.html` and `src/app.js` imports.
- **Invariant checks:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-07` passed with 0 invariant errors; `npm test` passed 129/129; `git diff --check` passed. The final `--http` run checked 374 URLs, with 361 2xx and 13 non-2xx/network results; the Ant Ling homepage timeout is covered by the successful direct extractor evidence above.

This ledger distinguishes fetched maker evidence, AA catalog/model-page discovery, separate Intelligence Index provenance, exact Coding Index unknowns, scope decisions, post-publication correction, and blocked-source evidence limits. It does not claim that a blocked source was directly read or that an Intelligence Index value is a Coding Index value.
