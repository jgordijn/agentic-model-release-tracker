# Model-release audit — 2026-12-12

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Working-tree rule:** the pre-refresh status was `main...origin/main [ahead 1]` with only the allowed untracked `screenshots/baseline-local.png`; there were no unrelated tracked changes. No pre-existing file was reset, stashed, removed, or overwritten.
- **Remote divergence:** local `main` already contained the intended prior `MAI Code 2.1` refresh commit `0db873af4a3c58fe6fc3ce6a5e6109c48827ad9e`, while `origin/main` still pointed to `84665a49b36a8bbf31037e486e7429278e0d0df7` (`feat(data): add Nanbeige4.3-3B release`, 2026-12-10T06:35:08Z). The local prior commit is preserved and will be pushed together with this refresh if all gates pass.
- **Last local data commit before this refresh:** `0db873af4a3c58fe6fc3ce6a5e6109c48827ad9e` — `feat(data): add MAI Code 2.1 release` (2026-12-11T06:39:36Z).
- **Pre-refresh dataset:** 194 unique rows; newest tracked release `2026-12-10` (`MAI Code 2.1`).
- **Provider inventory:** 31 configured providers and 2 explicit missing labs (`Cohere`, `AI21 Labs`), for 33 checklist headings. No new provider was required in this window.
- **Research boundary:** inclusive from the newest tracked release date, `2026-12-10`, through the current run date `2026-12-12` in Europe/Amsterdam (`07:00 CET`). Existing boundary rows were not duplicated.
- **Cutoff:** `2026-12-12`; no release dated after the cutoff was admitted.

## Inclusion and score policy applied

- Include only a base model or a clearly distinct specialized-base model relevant to programming or agentic work.
- Exclude previews, mini/nano/lite tiers, product features, provider/partner integrations, modality-only products, quantizations, adapters, checkpoints, and pure API aliases/snapshots.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model/configuration. Intelligence Index, Coding Agent Index-AA, FrontierCode, Terminal-Bench, Vals, SWE-bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- Existing historical Coding Index values were not rewritten. No existing score was changed in this run and no new exact Coding Index value was verified.
- Artificial Analysis model-page effort labels were retained as evidence only; no effort variant received a copied or inferred Coding Index score.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The generated checklist used `since: 2026-12-10` and enumerated all 31 configured providers plus both explicit missing labs. The post-refresh checklist remained 33 headings and 665 lines.
2. Ran one bounded configured-provider search pass for each provider and each explicit missing lab (33 targeted searches). Search results were discovery leads only; no search snippet was used as final maker or score proof. Narrow follow-ups were limited to the exact GPT-6.3 Astra maker/registry pages and exact Artificial Analysis discovery leads.
3. Fetched the Artificial Analysis model leaderboard directly (`HTTP 200`, 1,525,261 bytes) and inspected its embedded release catalog. The in-window catalog records were: `GPT-6.3 Astra` (`2026-12-11`, new), `Beam 2.0 (Pre-RL Checkpoint)` (`2026-12-11`, excluded checkpoint), `MAI Code 2.1` (`2026-12-10`, already tracked), and `Nanbeige4.3-3B` (`2026-12-10`, already tracked). `Qwen3 Coder Next` was present as a discovery lead with catalog release date `2026-02-03`, outside this window. The leaderboard is discovery/benchmark evidence, not a replacement for maker release evidence.
4. Fetched OpenAI's official news listing, the exact GPT-6.3 Astra announcement, and the official API model catalog. The news listing dates the announcement December 11, 2026; the announcement describes coding, software engineering, and long-running agentic work and exposes API model ID `gpt-6.3-astra`; the API catalog identifies the same model as a flagship model for complex reasoning and coding. The maker source is [`Introducing GPT-6.3 Astra`](https://openai.com/index/introducing-gpt-6-3-astra/).
5. Fetched the exact Artificial Analysis page [`GPT-6.3 Astra`](https://artificialanalysis.ai/models/gpt-6-3-astra). It identifies OpenAI, reports release December 11, 2026, and exposes Artificial Analysis Intelligence Index material and benchmark-evaluation entries, but no exact dashboard Artificial Analysis Coding Index field. The exact [Easy Benchmarks model page](https://easy-benchmarks.com/models/gpt-6-3-astra) returned `Model Not Found`. No Intelligence Index, FrontierCode, Terminal-Bench, Vals, or maker score was used as `codingIndex`.
6. Checked primary surfaces for all providers listed below. Direct extraction was available for key archives and model cards; sparse, blocked, 401, 403, 404, and timeout results are recorded as evidence limits rather than treated as proof that a provider has no release.
7. The first bounded verifier pass checked the complete 391-URL union of release sources, score/model sources, data sources, and provider primary sources: 378 HTTP 2xx responses and 13 non-2xx/network results, with zero invariant errors. After the independent review requested explicit required entries for the newly added maker and benchmark URLs, the verifier was hardened with those URLs and its bounded budget was raised to the resulting 393-URL union. A replay during a transient shell-DNS outage checked all 393 URLs and returned 302 HTTP 2xx responses and 91 non-2xx/network results; six required URLs were transient `fetch failed` results. The new OpenAI/Artificial Analysis/Easy Benchmarks URLs were not among those replay failures and had already returned 2xx in the first pass; their page content was independently fetched with the direct page extractor described above. The exact first-pass failure set and replay failure classes are preserved below.

## Provider coverage and decisions

Each configured provider and explicit missing lab received an explicit add/skip/unresolved decision. “Skip with limit” records blocked or sparse surfaces without pretending they were fully read.

| Provider | Official surfaces checked | Decision |
|---|---|---|
| **OpenAI** | `openai.com/news/`; exact [`introducing-gpt-6-3-astra`](https://openai.com/index/introducing-gpt-6-3-astra/); API model docs | **Add `GPT-6.3 Astra` (`2026-12-11`).** Distinct official flagship base line for coding and agentic work; exact Coding Index unavailable. |
| Anthropic | `anthropic.com/news`; exact Fable/Mythos 5.2 page; Claude model docs | **Skip.** The current newsroom model card is the already tracked November 9 Fable 5.2 release; no later qualifying base model was verified. |
| Google | Gemini model archive; developer-tools archive; Gemini API catalog | **Skip.** Current Gemini 4 Live/Translate material is a live-audio/translation product or modality release, not a new qualifying programming/agentic text-model line. |
| Meta | Meta Research/AI pages; developer model pages; official `meta-models` Hugging Face organization | **Skip.** Muse Ember 1.1 remains the latest tracked Meta base line. Muse Glimmer's official card says August 2026; later card activity is packaging/update activity, not an in-window release. |
| OpenBMB | Official MiniCPM GitHub repository/releases; OpenBMB Hugging Face organization | **Skip.** MiniCPM5-15B-A2.5B remains current; later repository/checkpoint/deployment activity did not establish a newer qualifying base line. |
| Apodex | Apodex home, blog, and API | **Skip.** The official blog's latest dated model material predates the boundary; no new dated qualifying model was exposed. |
| xAI | `x.ai/news`; developer model docs | **Skip with limit.** The official archive's latest frontier-model entry is Grok 4.7 from September 21; the bounded verifier saw a 403 for the archive, but the direct extractor exposed the archive content. No newer qualifying model was verified. |
| Cursor | Cursor blog and changelog; Composer 2 page | **Skip.** Current entries are product/editor/harness material. The Composer 2 page contains no in-window release date in the fetched content, and its related technical report is dated March 27, 2026; no new window release was verified. |
| Mistral | Mistral news archive and model documentation | **Skip.** Current archive entries include GLM-5.4 on Mistral Cloud, which is an integration, plus research, speech, physics, and product material; no new Mistral base coding/agent model was found. |
| Alibaba | Qwen blog; Qwen Cloud/catalog surfaces; official Qwen Hugging Face surfaces | **Skip.** `Qwen3 Coder Next` is an Artificial Analysis discovery record dated February 3, 2026, outside the window. No newer official maker release was verified; Qwen size variants remain collapsed under the existing family policy. |
| Tencent | UI-Mate; Tencent/Hunyuan GitHub, Hugging Face, ModelScope, and Cloud surfaces | **Skip.** No new qualifying language-model base line after the tracked Hy4 family; observed activity was packaging, quantization, audio, or infrastructure. |
| China Mobile | 10086 news archive; Jiutian portal/help center; exact ModelScope card | **Skip with limit.** No newer model identity after the tracked JT-4.1 release was verified. |
| DeepSeek | DeepSeek news/docs and transparency | **Skip with limit.** No post-boundary programming/agentic base model was verified; the generic news URL is 404 and two older news URLs timed out in the bounded smoke. |
| Moonshot.ai | Kimi research/blog; platform changelog and model docs; official X profile | **Skip.** No newer qualifying Kimi family release was verified. |
| MiniMax | MiniMax news/blog; M4 page; API surfaces | **Skip.** M4 remains the latest tracked base line; later material did not establish a new qualifying model. |
| Z.ai | Z.ai blog/release notes; GLM-5.4 docs | **Skip with limit.** No later qualifying GLM release was verified; the blog root returned 404 in the bounded smoke. |
| Xiaomi | MiMo GitHub/Hugging Face; official MiMo site | **Skip.** No newer qualifying MiMo release was verified. |
| NVIDIA | NVIDIA Build catalog; official NVIDIA Hugging Face organization/cards | **Skip.** No newer qualifying Nemotron language-model base line was verified; current leads were retrieval, robotics, safety, or packaging artifacts. |
| IFM | IFM K2/Jais pages/docs; official Hugging Face collection/cards | **Skip with limit.** Several marketing pages are Cloudflare-blocked with 403; readable official registry/card surfaces did not expose a newer qualifying base model. |
| Agnes AI | Agnes home/docs/platform; GitHub; Hugging Face organization | **Skip.** No newer qualifying model was verified. |
| InclusionAI | Ant Ling docs/changelog; Hugging Face, GitHub, ModelScope, and X surfaces | **Skip.** Existing Ling family activity and packaging did not establish a later qualifying line. |
| Inception | Inception blog, model catalog, and docs | **Skip.** No newer qualifying model was verified. |
| IBM Granite | IBM Research Granite page; IBM Granite; Hugging Face organization | **Skip.** No newer qualifying release was verified; dated page metadata was not treated as release evidence. |
| LongCat | LongCat blog; official Hugging Face/GitHub organizations | **Skip.** Recent audio/TTS material is modality-only and no newer programming/agentic base line was verified. |
| Thinking Machines | Thinking Machines news/homepage; Hugging Face/GitHub organizations | **Skip.** No newer qualifying release was verified; Inkling Small/mini-tier and page-update activity do not qualify. |
| Arcee AI | Arcee home/Trinity pages; docs; Hugging Face organization | **Skip.** No newer qualifying release was verified. |
| Celeris | Celeris home/blog/model pages | **Skip.** No newer qualifying release was verified. |
| StepFun | StepFun home/Step 5 page; docs; Hugging Face organization | **Skip.** Step 5 remains the November 30 row; no later qualifying model was verified. |
| Amazon | AWS news; Amazon Science RSS; Amazon-FMR Hugging Face; About Amazon; Bedrock card | **Skip.** Ergo remains the latest qualifying Amazon base line; no later model was verified. |
| Nanbeige | Hugging Face organization/card; ModelScope; GitHub; X; exact AA page | **Skip.** Nanbeige4.3-3B was already tracked from December 8; variants and quantized artifacts are not separate rows. |
| Microsoft | Microsoft AI/models/news/blog; exact Foundry catalog; exact AA page | **Skip.** MAI Code 2.1 is the December 10 boundary row; no later qualifying Microsoft model was verified. |
| Cohere *(explicit missing lab)* | Cohere blog; docs changelog; CohereLabs Hugging Face | **Skip.** No in-window qualifying programming/agentic base model was verified. |
| AI21 Labs *(explicit missing lab)* | AI21 blog; AI21 Studio | **Skip.** No in-window qualifying model was verified. |

## Added row and provenance

### GPT-6.3 Astra — OpenAI

- **Release date:** `2026-12-11`, from the dated official OpenAI news listing and exact announcement; the Artificial Analysis catalog independently identifies the same date.
- **Maker source:** [`https://openai.com/index/introducing-gpt-6-3-astra/`](https://openai.com/index/introducing-gpt-6-3-astra/).
- **Official identity:** `GPT-6.3 Astra`; API alias/model ID `gpt-6.3-astra`, confirmed in the [OpenAI model catalog](https://platform.openai.com/docs/models).
- **Scope:** base programming/agentic model line. The official announcement describes coding, software engineering, and persistent/long-running agentic work. It is not a product feature, partner integration, preview-only configuration, modality-only release, checkpoint, quantization, or API alias.
- **Dataset fields:** `releaseCategory: "base"`, `sourceType: "official"`, `focus: ["agentic", "programming"]`, `codingIndex: null`.
- **Exact Coding Index audit:** the exact [Artificial Analysis model page](https://artificialanalysis.ai/models/gpt-6-3-astra) was fetched and checked for the dashboard metric and effort/configurations. It exposes Intelligence Index/evaluation material and effort variants, but no exact Artificial Analysis Coding Index field. The exact [Easy Benchmarks page](https://easy-benchmarks.com/models/gpt-6-3-astra) returned `Model Not Found`. The page's other benchmark values, including FrontierCode, Terminal-Bench, and maker-reported scores, were rejected as non-equivalent metrics. No sibling or family score was copied.
- **Aliases/configuration:** `gpt-6.3-astra`; the AA page exposes model effort variants, but no variant received a Coding Index value. No separate row was created for effort modes or persistent mode.

## Explicit skips, aliases, and discovery leads

- **Beam 2.0 (Pre-RL Checkpoint):** Artificial Analysis exposed an in-window December 11 catalog record, but the name explicitly identifies a pre-RL checkpoint. It is excluded by the checkpoint/pure-snapshot rule and does not justify promoting Reflection into the provider checklist.
- **Qwen3 Coder Next:** Artificial Analysis exposed the family as a discovery record dated February 3, 2026, outside the `2026-12-10` to `2026-12-12` window. No new official maker source was found in the bounded follow-up; no row or provider-config change was made.
- **Muse Glimmer:** the official Meta Hugging Face card says August 2026, outside the window; its weights, GGUF, ExecuTorch, and drafter artifacts remain one existing family row.
- **Cursor Composer 2:** the official page is a model/harness-related discovery lead but did not expose an in-window release date; the fetched related technical report is dated March 27, 2026, outside the window. No new row was added.
- **Aliases and integrations:** no separate rows were created for API aliases, provider-hosted models, Copilot/Muse Code access, effort configurations, Qwen size variants, or model packaging artifacts.
- **Provider configuration:** no new qualifying lab or official release surface outside the existing checklist was found, so `scripts/provider-release-sources.json` was intentionally unchanged.

## Bounded HTTP smoke and evidence limits

- **Initial verifier result:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-12 --http` checked 391 URLs: 378 HTTP 2xx and 13 non-2xx/network results; invariant errors: 0. The complete URL union included the new GPT-6.3 Astra maker, exact Artificial Analysis, and Easy Benchmarks URLs.
- **Post-review verifier hardening:** the exact new maker, Artificial Analysis, and Easy Benchmarks URLs are now explicit `requiredUrls` entries in `scripts/verify-model-refresh.mjs`, and the bounded union is 393 URLs.
- **Replay during transient shell-DNS outage:** 393 URLs checked, 302 HTTP 2xx and 91 non-2xx/network results. The replay's 91 failures break down into 4 HTTP 404s, 6 HTTP 403s, 1 HTTP 401, and 80 `fetch failed` results; six required pre-existing URLs were among the transient failures. This replay is retained as an environment limitation, not converted into source absence. A targeted Node fetch attempted the five new OpenAI/AA/Easy URLs during the same outage and also failed at DNS, while the earlier direct page-extractor retrievals independently verified their status/content.
- **Non-2xx/network set:**
  - **404:** `https://api-docs.deepseek.com/news/`; `https://artificialanalysis.ai/models/agnes-3-0-flash`; `https://artificialanalysis.ai/models/ling-3-1-flash-1019`; `https://z.ai/blog`.
  - **403:** `https://ifm.ai/jais/`; `https://ifm.ai/blog/jais3/`; `https://ifm.ai/jais3/press-release/`; `https://ifm.ai/k2/`; `https://ifm.ai/k2/press-release/`; `https://x.ai/news`.
  - **401:** `https://jiutian.10086.cn/portal/common-helpcenter#/document/1181?platformCode=DMX_TYZX` (final URL omitted the fragment).
  - **Timeout:** `https://api-docs.deepseek.com/news/news250120`; `https://api-docs.deepseek.com/news/news250821`.
- The replay's 80 `fetch failed` results were transient failures across Anthropic, Agnes AI, Amazon Science, AI21, Apodex, DeepSeek, InclusionAI, IBM, Kimi, MiniMax, ModelScope, Moonshot, Qwen Cloud, StepFun, xAI, X, and Z.ai surfaces; the six required failures were `https://www.anthropic.com/claude-fable-and-mythos-5-2`, `https://www.agnes-ai.com/zh-Hans/docs/agnes-25-pro-theta`, `https://www.ant-ling.com/en/`, `https://www.modelscope.cn/models/inclusionAI/Ling-3.2-air`, `https://www.anthropic.com/claude-haiku-5-5`, and `https://www.stepfun.com/step-5`. These reachability results are environment/source limitations, not claims that the affected providers released nothing. Direct extraction was separately used for key pages where the bounded shell fetch was blocked or sparse. The new OpenAI maker source, OpenAI API catalog, exact Artificial Analysis page, and exact Easy Benchmarks page were independently fetched and included in the first-pass 2xx smoke set.
- The generic Artificial Analysis leaderboard was used for bounded discovery. Exact scored-row claims would require an exact metric/configuration row; no new such Coding Index row was available.

## Verification before publication

- **Dataset:** 195 unique model names; newest release `2026-12-11`; all dates are valid and no date exceeds cutoff `2026-12-12`.
- **Provider checklist:** 31 configured providers + 2 explicit missing labs, 33 headings; provider config unchanged because OpenAI was already covered.
- **Cache key:** `20261212a` in `index.html` and both `src/app.js` module imports.
- **Tests:** `npm test` passed 134/134; `git diff --check` passed.
- **Invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-12` passed with 0 invariant errors and a 393-URL union. The initial bounded HTTP smoke passed its invariant gate with 378/391 URLs returning 2xx; the later replay was environment-limited as documented above.
- **Critical review:** initial fresh-context read-only review returned `REQUEST_CHANGES` only for missing explicit required entries for the new evidence URLs in the verifier and for the pending review marker. The verifier now explicitly requires the new maker, exact Artificial Analysis, and Easy Benchmarks URLs; all data/scope/provenance findings were otherwise clear. Bounded fresh-context follow-up review after the fix: **APPROVED** — no critical, important, or minor findings; the unrelated `screenshots/baseline-local.png` remains outside the intended diff.

This ledger distinguishes fetched maker evidence, benchmark discovery, exact metric evidence, excluded discovery leads, blocked-source limitations, and the local/remote baseline divergence. It does not claim that a blocked or client-rendered surface was directly read beyond the evidence actually retrieved.
