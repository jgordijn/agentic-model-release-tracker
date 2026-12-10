# Model-release audit — 2026-12-10

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Working-tree rule:** the pre-refresh status was `main...origin/main` with only the allowed untracked `screenshots/baseline-local.png`; there were no unrelated tracked changes. No pre-existing file was reset, stashed, or removed.
- **Last data commit before this refresh:** `03fc033b085625a9de395a83c825b28e235cd549` — `feat(data): add Muse Ember 1.1 release` (`2026-12-09T06:36:59Z`).
- **Pre-refresh dataset:** 192 unique rows; newest tracked release `2026-12-08` (`Muse Ember 1.1`).
- **Provider inventory before the refresh:** 29 configured providers and 2 explicit missing labs (`Cohere`, `AI21 Labs`), for 31 checklist headings.
- **Research boundary:** inclusive from the newest tracked release date, `2026-12-08`, through the current run date `2026-12-10` in Europe/Amsterdam (`07:00 CET` scheduled slot). Existing rows on the boundary were not duplicated.
- **Post-refresh provider inventory:** 30 configured providers and 2 explicit missing labs, for 32 checklist headings. Nanbeige was added after the benchmark catalog exposed a qualifying family absent from the provider configuration.

## Inclusion and score policy applied

- Include only a base model or a clearly distinct specialized-base model relevant to programming or agentic work.
- Exclude previews, mini/nano/lite tiers, product features, provider/partner integrations, modality-only products, quantizations, adapters, checkpoints, and pure API aliases/snapshots.
- Preserve the repository's Qwen family-level collapse rule: parameter-size variants are not separate Qwen rows.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model/configuration. Intelligence Index, Coding Agent Index-AA, FrontierCode-AA, SWE-bench, Terminal-Bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- Artificial Analysis's separate Intelligence Index remains in its separate fields. For the added row, `intelligenceIndex: 15`, configuration `default`, and the exact AA model URL are separate provenance; this is not a Coding Index value.
- Existing historical Coding Index values were not rewritten. No new exact Coding Index value was verified in this run.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The baseline checklist contained all 29 configured providers and both explicit missing labs; the final checklist contains 30 configured providers and 2 explicit missing labs (32 headings). The final configuration contains 158 unique official primary-source URLs.
2. Ran one bounded configured-provider search pass per provider and explicit missing lab using the checklist boundary. Results were treated as discovery leads only. Narrow follow-ups were limited to the exact Artificial Analysis discovery leads for Nanbeige and Upstage; no second broad sweep was launched.
3. Performed a bounded direct scan of the baseline configured official primary-source set: 152 URLs, with 142 HTTP 2xx, 1 HTTP 401, 7 HTTP 403, and 2 HTTP 404 responses. The scan was used to identify dated leads, not to claim that blocked pages were read. The new Nanbeige surfaces were then fetched individually: the official Hugging Face model card, ModelScope model card, GitHub organization, and X profile were reachable through direct HTTP; the X page was not usable through the normal page extractor.
4. Fetched the Artificial Analysis model leaderboard directly (`HTTP 200`, 1,509,876 bytes) and inspected its embedded release catalog. The only post-boundary release records were `Muse Ember 1.1` (`2026-12-08`, already tracked), `Solar Mini 4.5` (`2026-12-08`, excluded mini tier and maker date Dec 3), and `Nanbeige4.3-3B` (`2026-12-10`, creator Nanbeige). `Nanbeige4.3-33B` was also a discovery lead with an October release date and is outside this refresh window. Benchmark catalog dates were used for discovery and score lookup only, never as an automatic replacement for maker availability dates.
5. Fetched the exact AA model page `https://artificialanalysis.ai/models/nanbeige4-3-3b` directly. It reports Intelligence Index `15`, identifies the exact `Nanbeige4.3-3B` family, and exposes no dashboard Artificial Analysis Coding Index field. The exact Easy Benchmarks mirror URL `https://easy-benchmarks.com/models/nanbeige4-3-3b` returned `Model Not Found`; no sibling or maker benchmark score was substituted.
6. Fetched Nanbeige's official Hugging Face model card `https://huggingface.co/Nanbeige/Nanbeige4.3-3B` and the matching ModelScope card. The card explicitly describes coding, tool use, code-agent workflows, long-horizon agentic work, and reasoning. The official Hugging Face registry `createdAt` marker is `2026-12-08T01:40:01Z`; ModelScope's model record has `CreatedTime` `2026-12-08T13:08:11Z`. No separate day-level maker announcement was exposed, so `2026-12-08` is retained as the public-availability fallback. The AA catalog's `releaseDate: 2026-12-10` is recorded as benchmark discovery metadata and does not override the earlier official registry availability.
7. Fetched the exact Upstage model catalog page and confirmed that `Solar Mini 4.5` has maker release date `2026-12-03`; the official documentation calls it a compact/Mini model. It is both outside the new-release boundary and excluded by the project's mini-tier rule, so Upstage was not promoted into the provider checklist.
8. The direct-source scan contains transient access limits: the affected status codes are retained as evidence limits rather than relabeled as successful reads. Known dynamic/blocked/404 sources include some provider archives, X pages, and model registries. No qualifying candidate remained unresolved after the targeted follow-ups; no claim below depends on an unread blocked page.

## Provider coverage and decisions

Each configured provider and explicit missing lab received an explicit decision. “Skip” means no additional qualifying model was verified for the current window after applying the project scope rules. “Skip with limit” records a blocked or sparse surface without pretending it was fully read.

| Provider | Official surfaces checked | Decision |
|---|---|---|
| OpenAI | `openai.com/news/`; `openai.com/index/`; OpenAI API model docs | **Skip.** Dec 8–9 items were safety, research, adoption, security, or partnership material; no new qualifying base/specialized-base model was verified. |
| Anthropic | `anthropic.com/news`; exact Fable 5.2 page; Claude model docs | **Skip.** The Dec 10 newsroom lead still points to the already tracked Nov 9 Fable 5.2 release; current cryptography/security material is not a model release. |
| Google | Gemini model archive; developer-tools archive; Gemini API model catalog | **Skip.** Existing Gemini 4 lines and older Gemma material were exposed; no new in-window qualifying text/agent model was verified. |
| Meta | Meta Research/AI pages; developer model pages; official Hugging Face organization | **Skip.** Muse Ember 1.1 is the Dec 8 row already present at the baseline; no later qualifying Meta release was verified. |
| OpenBMB | Official GitHub organization/MiniCPM repository; official Hugging Face organization/card | **Skip.** MiniCPM5-15B-A2.5B remains the latest qualifying family in scope; later activity was repository, app, multimodal, or packaging material. |
| Apodex | Apodex home, blog, and API | **Skip with limit.** No new dated qualifying model was exposed by the configured surfaces or bounded query. |
| xAI | xAI news and developer model docs | **Skip with limit.** The relevant current Grok line is already tracked; no newer qualifying base model was verified through the bounded surfaces. |
| Cursor | Cursor blog | **Skip.** Current coding-agent/editor announcements are product or harness features, not a new base model line. |
| Mistral | Mistral news and model documentation | **Skip.** No new Mistral base/specialized-base release was verified; hosted third-party models and unrelated modality/research material were excluded. |
| Alibaba | Qwen blog; Qwen Cloud catalog and model pages; official Qwen Hugging Face card | **Skip.** Qwen4-35B-A3B is the earlier Dec 3 size variant and remains collapsed under the Qwen family rule; no later qualifying family release was verified. |
| Tencent | UI-Mate; Tencent/Hunyuan GitHub, Hugging Face, ModelScope, and Cloud docs | **Skip.** New registry leads such as WeMM embeddings, embodied models, and agent tooling are embedding, robotics, or infrastructure artifacts, not qualifying programming/agentic language-model base lines. |
| China Mobile | 10086 news archive; Jiutian portal/help center; exact ModelScope card | **Skip with limit.** No newer model identity was verified after the tracked JT-4.1 release. |
| DeepSeek | DeepSeek news/docs and transparency surfaces | **Skip with limit.** No new post-Dec 8 programming/agentic base model was verified; generic news access was incomplete. |
| Moonshot.ai | Kimi blog/index; Moonshot changelog; Kimi API model docs | **Skip.** No new qualifying Kimi family release was verified. |
| MiniMax | MiniMax news/blog; exact M4 page; API surfaces | **Skip.** MiniMax M4 is the Dec 4 baseline; later MFlashKV, research, Forge, and product entries are not newer qualifying model releases. |
| Z.ai | Z.ai blog/release notes and exact GLM-5.4 documentation | **Skip.** GLM-5.4 is already tracked from Dec 2; no later qualifying GLM release was verified. |
| Xiaomi | Xiaomi MiMo GitHub, Hugging Face, and official MiMo page | **Skip.** No new qualifying MiMo release was verified. |
| NVIDIA | NVIDIA Build catalog and official Hugging Face organization/cards | **Skip.** Recent registry entries were embeddings, rerankers, draft/speculator artifacts, or modality/robotics models; no new qualifying Nemotron language-model base line was verified. |
| IFM | IFM K2/Jais pages and docs; official Hugging Face collection/cards | **Skip.** Recent K2 Horizon Uno-Plus entries are speculative-decoding adapters for frozen bases and are explicitly excluded. |
| Agnes AI | Agnes home/docs/platform; GitHub organization; Hugging Face organization | **Skip.** The new `agh-app-posttrain` repository is app/post-training infrastructure, not a qualifying model release. |
| InclusionAI | Ant Ling developer docs/changelog/model docs; Hugging Face, GitHub, ModelScope, and X surfaces | **Skip.** `Ling-3.2-flash` registry activity is the already represented family, and `ZwZ2-27B-Qwen3.8` was created before the window and is vision-specialized; no newer qualifying line was verified. |
| Inception | Inception blog, model catalog, and docs | **Skip.** No new qualifying model was verified. |
| IBM Granite | IBM Research Granite page; IBM Granite site; official Hugging Face organization | **Skip.** The Granite 4.2 announcement retains its maker publication date of Aug 25; Dec 8–10 page/related-content timestamps are not a new model release. |
| LongCat | LongCat blog; official Hugging Face and GitHub organizations | **Skip.** `LongCat-AudioDiT2` appeared as a Dec 9 lead but is a text-to-speech/audio model and therefore modality-only. |
| Thinking Machines | Thinking Machines news/homepage; Hugging Face and GitHub organizations | **Skip.** The Inkling 2 Small page was modified Dec 9 but explicitly published Nov 5; no new release was verified. |
| Arcee AI | Arcee home/Trinity pages; docs; Hugging Face organization | **Skip.** No new qualifying release was verified. |
| Celeris | Celeris home, model pages, and blog | **Skip.** No new qualifying release was verified. |
| StepFun | StepFun home/Step 5 page; docs; Hugging Face organization | **Skip.** Step 5 remains the Nov 30 row; no newer qualifying model was verified. |
| Amazon | AWS What's New; Amazon Science RSS; Amazon-FMR Hugging Face; About Amazon; Bedrock card | **Skip.** Amazon Ergo remains the Dec 1 row; later entries are packaging/research material for the same family. |
| **Nanbeige** *(new configured provider)* | Official Hugging Face organization/card; ModelScope organization/card; GitHub organization; X profile; exact AA model page | **Add `Nanbeige4.3-3B` (`2026-12-08`).** The official card describes a distinct compact agentic base model for coding, tool use, code agents, professional work, and deep research. The provider source set and bounded queries were added to `provider-release-sources.json`. `Nanbeige4.3-33B` is a qualifying older discovery lead but is outside this refresh window and was not backfilled. |
| Cohere *(explicit missing lab)* | Cohere blog; docs changelog; CohereLabs Hugging Face | **Skip.** No in-window qualifying programming/agentic base model was verified; speech/transcription material is modality-only. |
| AI21 Labs *(explicit missing lab)* | AI21 blog and Studio | **Skip.** No qualifying in-window model was verified. |

## Added row and provenance

### Nanbeige4.3-3B — Nanbeige

- **Maker source:** [Nanbeige4.3-3B official Hugging Face model card](https://huggingface.co/Nanbeige/Nanbeige4.3-3B). The card describes the model as a compact agentic model spanning coding, tool use, professional office work, deep research, and reasoning, with tool-call templates and code-agent workflows.
- **Corroborating official registry:** [Nanbeige4.3-3B on ModelScope](https://modelscope.cn/models/Nanbeige/Nanbeige4.3-3B). The HF model record's `createdAt` is `2026-12-08T01:40:01Z`; ModelScope's `CreatedTime` is `2026-12-08T13:08:11Z`. No separate day-level maker announcement was exposed, so the row uses `2026-12-08` as a public-availability fallback.
- **Exact identity and aliases:** dashboard model `Nanbeige4.3-3B`; aliases `Nanbeige4.3-3B` and `Nanbeige/Nanbeige4.3-3B`. FP8, INT8, INT4, GGUF, and DFlash2 repositories are quantized/serving variants, not separate release rows.
- **Scope:** base model line. The official card explicitly covers coding, agentic/tool-use tasks, long-horizon work, and reasoning. It is not a preview-only configuration, mini/nano/lite tier, adapter, quantization, or serving alias.
- **Artificial Analysis:** exact model page [nanbeige4-3-3b](https://artificialanalysis.ai/models/nanbeige4-3-3b), fetched 2026-12-10, reports Intelligence Index `15` for the default/no-suffix presentation. This is stored in the separate `intelligenceIndex` fields.
- **Coding Index:** `codingIndex: null`. The exact AA page exposes no dashboard Artificial Analysis Coding Index field. The exact [Easy Benchmarks mirror page](https://easy-benchmarks.com/models/nanbeige4-3-3b) returned `Model Not Found`. Nanbeige's Terminal-Bench, SWE-bench, DeepSWE, and other model-card figures are not substitutes.
- **Date precedence:** Artificial Analysis's catalog/model page says `releaseDate: 2026-12-10`, but that is benchmark discovery metadata. The earlier official HF/ModelScope public-availability timestamps control the row's `2026-12-08` date under the repository's registry fallback convention.

## Explicit skips, aliases, and discovery leads

- **Upstage Solar Mini 4.5:** Artificial Analysis exposed it as a new catalog lead, but Upstage's official model catalog gives release date `2026-12-03`; it is a compact **Mini** tier and outside the current baseline-to-cutoff window. It remains a documented skip and does not promote Upstage into the checklist.
- **Nanbeige4.3-33B:** The official [Nanbeige4.3-33B model card](https://huggingface.co/Nanbeige/Nanbeige4.3-33B) confirms a distinct agentic coding/cowork base model, while the AA catalog identifies its release as `2026-10-25`. It predates the current `2026-12-08` boundary, so it is recorded as an outside-window discovery lead rather than silently added during this bounded refresh.
- **No aliases or integrations:** no separate rows were created for Meta Model API/Muse Code access, model-serving aliases, hosted third-party models, Qwen size variants, Nanbeige quantizations, or OpenAI/Anthropic-compatible endpoints.
- **Exact Coding Index:** no new exact Coding Index value was independently verified. All newly unverified Coding Index values remain `null`; no Intelligence Index, Coding Agent Index-AA, FrontierCode, Terminal-Bench, SWE-bench, or maker score was substituted.

## Critical review gate

- A fresh-context, read-only follow-up reviewer inspected the complete tracked diff plus the untracked dated ledger after the implementation checks. **PASS:** no critical, important, or minor findings.
- The reviewer specifically confirmed exact URL parity for `https://artificialanalysis.ai/models/nanbeige4-3-3b`; the malformed singular-size URL `https://artificialanalysis.ai/models/nanbeige4-3b` is absent from the repository. It also confirmed 193 unique rows, 30 configured providers, 2 missing labs, 32 checklist headings, the `20261210a` cache key, and the ledger's internally consistent HTTP-smoke totals.

## Verified post-refresh state

- **Rows:** 193 unique model names.
- **Newest tracked release:** `2026-12-08` (`Muse Ember 1.1` and `Nanbeige4.3-3B` share the newest tracked date).
- **Data change:** one qualifying Nanbeige base-model row added.
- **New exact Coding Index scores:** 0; `Nanbeige4.3-3B` retains `codingIndex: null`.
- **Separate Intelligence Index addition:** 1 (`Nanbeige4.3-3B`, `15`, `default`), explicitly not Coding Index.
- **Provider checklist:** 30 configured providers + 2 explicit missing labs, 32 headings. Nanbeige's official HF/ModelScope/GitHub/X surfaces and bounded search queries were added.
- **Cache key:** `20261210a` in `index.html` and both `src/app.js` module imports.
- **Evidence limits:** the baseline 152-URL direct scan recorded 142 2xx, 1 401, 7 403, and 2 404 responses. The final bounded verifier checked 384 URLs: 371 HTTP 2xx and 13 non-2xx/network results. The final non-2xx set was: 404 for the generic DeepSeek news index, two stale AA model URLs (`agnes-3-0-flash` and `ling-3-1-flash-1019`), and `z.ai/blog`; 403 for five IFM pages, Jiutian's homepage, and xAI news; 401 for the Jiutian help-center route; and one transient fetch failure for the 10086 group-news URL. These are retained as source-reachability limits. Nanbeige's exact maker cards and AA page were fetched directly; the Easy Benchmarks exact page resolved to a `Model Not Found` page, which is why no Coding Index score is claimed.
- **Tests and publication checks:** `npm test` passed 131/131; `git diff --check` passed; `node scripts/verify-model-refresh.mjs --cutoff=2026-12-10` passed with 0 invariant errors; and the final `--http` run checked 384 URLs with 371 HTTP 2xx and 13 recorded non-2xx/network results. All required URLs, including the new Nanbeige maker/model/AA/mirror URLs, were checked without a required-URL invariant failure. The direct commit, Actions run, and Pages verification are recorded in the publication handoff after they complete.

This ledger distinguishes fetched maker evidence, registry-timestamp fallback, AA catalog/model-page discovery, separate Intelligence Index provenance, exact Coding Index unknowns, scope decisions, aliases, and blocked-source evidence limits. It does not claim that a blocked source was directly read or that an Intelligence Index value is a Coding Index value.
