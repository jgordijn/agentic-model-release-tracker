# Model-release audit — 2026-12-11

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Working-tree rule:** the pre-refresh status was `main...origin/main` with only the allowed untracked `screenshots/baseline-local.png`; there were no unrelated tracked changes. No pre-existing file was reset, stashed, or removed.
- **Last data commit before this refresh:** `84665a49b36a8bbf31037e486e7429278e0d0df7` — `feat(data): add Nanbeige4.3-3B release` (`2026-12-10T06:35:08Z`).
- **Pre-refresh dataset:** 193 unique rows; newest tracked release `2026-12-08` (`Muse Ember 1.1` and `Nanbeige4.3-3B`).
- **Provider inventory before the refresh:** 30 configured providers and 2 explicit missing labs (`Cohere`, `AI21 Labs`), for 32 checklist headings.
- **Research boundary:** inclusive from the newest tracked release date, `2026-12-08`, through the current run date `2026-12-11` in Europe/Amsterdam (`07:00 CET`). Existing boundary rows were not duplicated.
- **Post-refresh provider inventory:** 31 configured providers and 2 explicit missing labs, for 33 checklist headings. Microsoft was added after the Artificial Analysis catalog exposed a qualifying MAI Code 2.1 family absent from the provider configuration.

## Inclusion and score policy applied

- Include only a base model or a clearly distinct specialized-base model relevant to programming or agentic work.
- Exclude previews, mini/nano/lite tiers, product features, provider/partner integrations, modality-only products, quantizations, adapters, checkpoints, and pure API aliases/snapshots.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model/configuration. Intelligence Index, Coding Agent Index-AA, FrontierCode-AA, SWE-bench, Terminal-Bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- Artificial Analysis's separate Intelligence Index remains in its separate fields. MAI Code 2.1 has no exact Intelligence Index value and no Coding Index value in the fetched model page; no non-Coding score was copied.
- Existing historical Coding Index values were not rewritten. No new exact Coding Index value was verified in this run.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The baseline checklist contained all 30 configured providers and both explicit missing labs; the final configuration contains 31 configured providers and 2 explicit missing labs (33 headings) and 163 unique official primary-source URLs.
2. Ran one bounded configured-provider search pass per baseline provider and explicit missing lab (32 targeted searches). Search results were treated as discovery leads only; no search snippet was used as final maker or score proof. Narrow follow-ups were limited to exact Artificial Analysis/model-registry leads for Qwen4-35B-A3B, Solar Mini 4.5, and MAI Code 2.1.
3. Performed a bounded direct scan of the baseline configured official primary-source set (158 URLs) and then individually fetched the new Microsoft source set. Shell DNS was transient for several domains later in the run; direct page extraction and earlier successful HTTP fetches are retained as the evidence for the new Microsoft pages. The final repository verifier covered the complete 390-URL union.
4. Fetched the Artificial Analysis model leaderboard directly (`HTTP 200`, 1,515,875 bytes) and inspected its embedded release catalog. The relevant post-boundary records were `Muse Ember 1.1` (`2026-12-08`, already tracked), `Solar Mini 4.5` (`2026-12-08`, excluded Mini tier), `Nanbeige4.3-3B` (`2026-12-10`, already tracked), and `MAI Code 2.1` (`2026-12-10`, Microsoft). The catalog is discovery/benchmark evidence, not a replacement for maker release evidence.
5. Fetched the exact AA page `https://artificialanalysis.ai/models/mai-code-2-1` directly. It identifies Microsoft as creator, labels the model proprietary, says it was released in December 2026, and the FAQ specifies December 10, 2026. It reports Intelligence N/A and exposes no dashboard Artificial Analysis Coding Index field. No score was substituted.
6. Fetched Microsoft's official model and news surfaces: `https://microsoft.ai/`, `https://microsoft.ai/models/`, `https://microsoft.ai/blog/`, and the official MAI Code 2 announcement. The maker announcement confirms the MAI Code family and agentic/programming scope but is dated November 17, 2026 for MAI Code 2, not version 2.1. The official Microsoft Foundry registry URL `https://ai.azure.com/catalog/models/mai-code-2-1` resolves and its raw page embeds the exact `modelName` `mai-code-2-1`; the normal extractor renders `No Data Available` because the catalog is client-rendered/auth-aware. The official registry therefore supplies exact identity/availability, while the AA catalog supplies the explicit December 10 date fallback. No separately dated Microsoft 2.1 announcement or public model card was found.
7. Fetched the exact Qwen4-35B-A3B official Hugging Face card and registry metadata. The HF API `createdAt` is `2026-12-03T02:45:46Z`; the Dec 8 card update only changes the MTP module while main weights remain unchanged. It is a Qwen size variant outside the boundary and remains collapsed under the repository's Qwen family policy.
8. Reconciled registry leads from the official organizations. Post-boundary entries were packaging/quantization (`Nanbeige`), an MLX quantization (`Tencent WePocketModel1.0-2B-MLX-4bit`), and LongCat audio/TTS models; none qualifies. No other configured HF organization exposed a new qualifying programming/agentic base line.
9. The final bounded HTTP verifier checked 390 URLs: 353 HTTP 2xx and 37 non-2xx/network results. Reachability limits were: **404** `https://api-docs.deepseek.com/news/`, `https://artificialanalysis.ai/models/agnes-3-0-flash`, and `https://artificialanalysis.ai/models/ling-3-1-flash-1019`; **403** `https://ifm.ai/blog/jais3/`, `https://ifm.ai/jais/`, `https://ifm.ai/jais3/press-release/`, `https://ifm.ai/k2/`, and `https://ifm.ai/k2/press-release/`; **401** `https://jiutian.10086.cn/portal/common-helpcenter`; and transient `fetch failed` for `https://www.qwencloud.com/models/qwen3.8-flash`, `https://www.qwencloud.com/models/qwen4-35b-a3b`, `https://www.stepfun.com/`, `https://www.stepfun.com/step-5`, `https://x.ai/news`, `https://x.ai/news/grok`, `https://x.ai/news/grok-1.5`, `https://x.ai/news/grok-2`, `https://x.ai/news/grok-3`, `https://x.ai/news/grok-4`, `https://x.ai/news/grok-4-1-fast`, `https://x.ai/news/grok-4-5`, `https://x.ai/news/grok-4-6`, `https://x.ai/news/grok-4-7`, `https://x.ai/news/grok-4-fast`, `https://x.ai/news/grok-build-0-1`, `https://x.ai/news/grok-code-fast-1`, `https://x.com/Alibaba_Qwen/status/2069720365442719867`, `https://x.com/AntLingAGI`, `https://x.com/AntLingAGI/status/2095935971556782372`, `https://x.com/AntLingAGI/status/2105335205741596911`, `https://x.com/AntLingAGI/status/2115062200687878157`, `https://x.com/Kimi_Moonshot`, `https://x.com/Kimi_Moonshot/status/2065377579130142937`, `https://x.com/nanbeige`, `https://z.ai/blog`, `https://z.ai/blog/glm-4.5`, and `https://z.ai/blog/glm-5`. The StepFun page and new Microsoft/AA pages were separately fetched through working direct retrieval paths before/after shell DNS degradation; these smoke limitations are not absence claims.

## Provider coverage and decisions

Each configured provider and explicit missing lab received an explicit decision. “Skip with limit” records blocked or sparse surfaces without pretending they were fully read.

| Provider | Official surfaces checked | Decision |
|---|---|---|
| OpenAI | `openai.com/news/`; `openai.com/index/`; OpenAI API model docs | **Skip.** Dec 8–10 items were research, safety, energy, adoption, or security material; no new qualifying model. |
| Anthropic | `anthropic.com/news`; exact Fable 5.2 page; Claude model docs | **Skip.** The Dec 11 newsroom lead is the already tracked Nov 9 Fable 5.2 release; current security/cryptography material is not a model release. |
| Google | Gemini model archive; developer-tools archive; Gemini API catalog | **Skip.** Gemini 4 Live/Translate is modality/product material; no new in-window qualifying text/agent model. |
| Meta | Meta Research/AI pages; developer model pages; official HF organization | **Skip.** Muse Ember 1.1 is the boundary row already present; no later Meta release. |
| OpenBMB | Official GitHub/MiniCPM repository; HF organization/card | **Skip.** MiniCPM5-15B-A2.5B remains current; later activity is repository, checkpoint, app, or packaging material. |
| Apodex | Apodex home, blog, and API | **Skip with limit.** No new dated qualifying model was exposed. |
| xAI | xAI news and developer model docs | **Skip with limit.** News was intermittently unreachable; no newer qualifying model was verified through the bounded surfaces. |
| Cursor | Cursor blog and changelog | **Skip.** Current entries are product/editor/harness features, not new base models. |
| Mistral | Mistral news and model docs | **Skip.** GLM-5.4 on Mistral Cloud is an integration; current research/speech/physics items are not qualifying programming/agent models. |
| Alibaba | Qwen blog; Qwen Cloud catalog/model pages; Qwen HF card | **Skip.** Qwen4-35B-A3B was created Dec 3 and is a collapsed Qwen size variant; no later qualifying family release. |
| Tencent | UI-Mate; Tencent/Hunyuan GitHub/HF/ModelScope; TokenHub docs | **Skip.** Registry activity was packaging, quantization, audio, or infrastructure; no new qualifying language-model base line. |
| China Mobile | 10086 archive; Jiutian portal/help center; exact ModelScope card | **Skip with limit.** No newer model identity after the tracked JT-4.1 release. |
| DeepSeek | DeepSeek news/docs and transparency | **Skip with limit.** No new post-Dec 8 programming/agentic base model was verified; generic news index is 404. |
| Moonshot.ai | Kimi research/blog; changelog; Kimi API docs; X profile | **Skip.** No new qualifying Kimi family release. |
| MiniMax | MiniMax news/blog; M4 page; API surfaces | **Skip.** M4 is the Dec 4 baseline; later research, MFlashKV, Forge, and product entries are not new qualifying model releases. |
| Z.ai | Z.ai blog/release notes; GLM-5.4 docs | **Skip with limit.** No later qualifying GLM release; blog URLs were intermittently unreachable/404. |
| Xiaomi | MiMo GitHub/HF; official MiMo page | **Skip.** No new qualifying MiMo release. |
| NVIDIA | NVIDIA Build catalog; official HF organization/cards | **Skip.** Recent items were retrieval, robotics, safety, or packaging artifacts; no new qualifying Nemotron language-model base line. |
| IFM | IFM K2/Jais pages/docs; HF collection/cards | **Skip with limit.** Blocked marketing pages were supplemented by readable official HF cards; no new qualifying base model. |
| Agnes AI | Agnes home/docs/platform; GitHub; HF organization | **Skip.** No new qualifying model. |
| InclusionAI | Ant Ling docs/changelog; HF/GitHub/ModelScope/X | **Skip.** Existing Ling family activity and packaging; no later qualifying line. |
| Inception | Inception blog, model catalog, and docs | **Skip.** No new qualifying model. |
| IBM Granite | IBM Research Granite page; IBM Granite; HF organization | **Skip.** No new release; current dated page metadata is not release evidence. |
| LongCat | LongCat blog; HF/GitHub organizations | **Skip.** Dec 9 LongCat-AudioDiT2 entries are text-to-speech/audio and modality-only. |
| Thinking Machines | Thinking Machines news/homepage; HF/GitHub organizations | **Skip.** Inkling 2 Small page updates are not a new publication; no new release. |
| Arcee AI | Arcee home/Trinity pages; docs; HF organization | **Skip.** No new qualifying release. |
| Celeris | Celeris home/blog/model pages | **Skip.** No new qualifying release. |
| StepFun | StepFun home/Step 5 page; docs; HF organization | **Skip.** Step 5 remains the Nov 30 row; no newer qualifying model. |
| Amazon | AWS news; Amazon Science RSS; Amazon-FMR HF; About Amazon; Bedrock card | **Skip.** Ergo remains the Dec 1 row; later material is packaging/research. |
| Nanbeige | HF organization/card; ModelScope; GitHub; X; exact AA page | **Skip.** Nanbeige4.3-3B is already tracked from the Dec 10 refresh; variants are packaging. |
| **Microsoft** *(new configured provider)* | `microsoft.ai/`; Microsoft models/news/blog; exact Foundry `mai-code-2-1` catalog; exact AA page | **Add `MAI Code 2.1` (`2026-12-10`).** Exact official Foundry registry identity plus AA catalog release date; programming/agentic scope; exact Coding Index unavailable. Microsoft source set and bounded queries were added to `provider-release-sources.json`. |
| Cohere *(explicit missing lab)* | Cohere blog; docs changelog; CohereLabs HF | **Skip.** No in-window qualifying programming/agentic base model; speech/transcription material is modality-only. |
| AI21 Labs *(explicit missing lab)* | AI21 blog and Studio | **Skip.** No qualifying in-window model. |

## Added row and provenance

### MAI Code 2.1 — Microsoft

- **Maker/registry source:** [Microsoft Foundry model catalog — `mai-code-2-1`](https://ai.azure.com/catalog/models/mai-code-2-1). The exact official registry URL resolves and embeds `modelName: "mai-code-2-1"`; the normal unauthenticated extractor renders `No Data Available`, so no claims are made from hidden catalog fields.
- **Corroborating benchmark catalog:** [Artificial Analysis model page](https://artificialanalysis.ai/models/mai-code-2-1), fetched 2026-12-11. It identifies Microsoft, marks the model proprietary, specifies release December 10, 2026, and lists MAI Code 2.1 (Max) with reasoning, text/image input, text output, and a 922k-token context.
- **Exact identity and aliases:** dashboard model `MAI Code 2.1`; alias `mai-code-2-1`. The `Max` label is an AA configuration, not a separate release row.
- **Scope:** base programming/agentic model version. It is distinct from the older Nov 17 MAI Code 2 announcement and is not recorded as a Copilot feature, provider integration, preview-only configuration, modality-only product, pure snapshot, or serving alias. Because no separately dated Microsoft 2.1 announcement/model card was found, the row's date is explicitly an AA catalog fallback rather than a claimed maker publication date.
- **Coding Index:** `codingIndex: null`. The exact AA page exposes Intelligence N/A and no dashboard Artificial Analysis Coding Index field. No Intelligence Index, maker coding score, FrontierCode, Terminal-Bench, or other non-Coding metric was substituted.

## Explicit skips, aliases, and discovery leads

- **Upstage Solar Mini 4.5:** AA exposed a Dec 8 catalog record, but prior official Upstage-page verification recorded maker release Dec 3 and explicitly labels the model Mini. It is outside the baseline-to-cutoff new-release boundary and excluded by the mini-tier rule; Upstage was not promoted into the checklist.
- **Qwen4-35B-A3B:** official HF metadata shows `createdAt: 2026-12-03T02:45:46Z`; the Dec 8 card update only updates MTP while main weights remain unchanged. It is outside the boundary and collapsed under the Qwen family-size rule.
- **Nanbeige variants, Tencent WePocketModel1.0-2B-MLX-4bit, and LongCat AudioDiT2:** registry leads were quantization/serving or audio/TTS artifacts; no rows were added.
- **Aliases and integrations:** no separate rows were created for API aliases, Copilot/Muse Code access, provider-hosted models, Qwen size variants, or effort configurations.
- **Exact Coding Index:** no new exact Coding Index value was independently verified. All unknowns remain `null`; no sibling/family score was copied.

## Critical review gate

- Initial fresh-context, read-only review: **PASS** on data, scope, provenance, provider coverage, cache key, tests, and unrelated-file hygiene. It identified one minor auditability gap: the ledger had aggregate HTTP-smoke counts but did not enumerate the complete failure set.
- Fix applied: this ledger now records every 404/403/401/transient-failure URL and distinguishes the transient StepFun/Microsoft direct-retrieval evidence from absence claims.
- Bounded follow-up review after the ledger correction: **PASS**, with no critical, important, or remaining minor findings.

## Verified post-refresh state after review

- **Rows:** 194 unique model names.
- **Newest tracked release:** `2026-12-10` (`MAI Code 2.1`).
- **Data change:** one qualifying Microsoft base-model version added.
- **New exact Coding Index scores:** 0; `MAI Code 2.1` retains `codingIndex: null`.
- **Provider checklist:** 31 configured providers + 2 explicit missing labs, 33 headings. Microsoft official MAI/Foundry surfaces and bounded queries were added.
- **Cache key:** `20261211a` in `index.html` and both `src/app.js` module imports.
- **Invariant checks:** `npm test` passed 133/133; `git diff --check` passed; `node scripts/verify-model-refresh.mjs --cutoff=2026-12-11` passed with 0 invariant errors and a 390-URL union.
- **HTTP smoke:** the parent run checked 390 URLs, with 353 HTTP 2xx and 37 non-2xx/network results; one required StepFun URL was a transient network failure. The post-review replay also checked 390 URLs but, during a broader shell-DNS outage, returned 300 HTTP 2xx and 90 non-2xx/network results, with five required transient failures (`https://www.anthropic.com/claude-fable-and-mythos-5-2`, `https://www.ant-ling.com/en/`, `https://www.modelscope.cn/models/inclusionAI/Ling-3.2-air`, `https://www.anthropic.com/claude-haiku-5-5`, and `https://www.stepfun.com/step-5`). The new Microsoft/AA URLs were separately fetched through working direct retrieval paths; the replay variance is retained as an environment limitation, not converted into source absence.
- **Review:** fresh-context bounded review and follow-up review both passed; the only minor finding was fixed in this ledger before publication.

This ledger distinguishes fetched maker evidence, official registry identity, AA catalog release-date fallback, separate Intelligence/Coding metrics, scope decisions, aliases, and blocked-source evidence limits. It does not claim that a client-rendered or blocked source was directly read beyond the evidence actually retrieved.
