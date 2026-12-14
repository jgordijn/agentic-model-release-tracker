# Model-release audit — 2026-12-14

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Working-tree rule:** the pre-refresh status was `main...origin/main [ahead 3]` with only the allowed untracked `screenshots/baseline-local.png`; there were no unrelated tracked changes. No pre-existing file was reset, stashed, removed, or overwritten.
- **Remote divergence:** local `main` contained the intended refresh commits `0db873a` (`feat(data): add MAI Code 2.1 release`), `b1f9132` (`feat(data): add GPT-6.3 Astra release`), and `a1c746b` (`feat(data): add GPT-6.3 Astra Intelligence Index provenance`), while `origin/main` still pointed to `84665a4` (`feat(data): add Nanbeige4.3-3B release`). Those commits remain intact and are intended to be published together after this run's gates pass.
- **Last local data commit before this audit:** `a1c746b98154cde2eef3b2ac79747cf0715e295c` — `feat(data): add GPT-6.3 Astra Intelligence Index provenance` (`2026-12-13T06:26:05Z`).
- **Pre-audit local dataset:** 195 unique rows; newest tracked release `2026-12-11` (`GPT-6.3 Astra`).
- **Provider inventory:** 31 configured providers and 2 explicit missing labs (`Cohere`, `AI21 Labs`), for 33 checklist headings.
- **Research boundary:** inclusive from the newest tracked release date, `2026-12-11`, through the current run date `2026-12-14` in `Europe/Amsterdam` (`07:00 CET`). Existing boundary rows were not duplicated.
- **Cutoff:** `2026-12-14`; no release dated after the cutoff was admitted.

## Inclusion and score policy applied

- Include only a base model or a clearly distinct specialized-base model relevant to programming or agentic work.
- Exclude previews, mini/nano/lite tiers, product features, provider/partner integrations, modality-only products, quantizations, adapters, checkpoints, and pure API aliases/snapshots.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model/configuration. Intelligence Index, Coding Agent Index-AA, FrontierCode, Terminal-Bench, SWE-bench, maker scores, and other metrics are not substitutes. Unknown exact Coding Index values remain `null`.
- Artificial Analysis's separate Intelligence Index remains in its separate fields. No Intelligence value or other benchmark was copied into `codingIndex`.
- Existing historical Coding Index and Intelligence Index values were not rewritten. No new exact Coding Index value or qualifying release was verified in this window.
- Artificial Analysis effort labels and persistent/preview/configuration variants were treated as benchmark identities, not separate maker release rows.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The generated checklist used `since: 2026-12-11` and emitted all 31 configured providers plus both explicit missing labs (33 headings).
2. Ran one bounded configured-provider search pass for each provider and explicit missing lab (33 targeted searches). Search results were discovery leads only; no search snippet was used as final maker or score proof. Repeated broad searches were not launched after empty or repetitive results.
3. Extracted the configured primary surfaces directly where they were readable, including OpenAI News, Anthropic's model/news pages, Google's Gemini archive, Meta Research, xAI News, Cursor's blog, Mistral News, Qwen/Tencent/NVIDIA/Xiaomi/InclusionAI/Nanbeige Hugging Face organizations, Z.ai release notes, Microsoft AI News, Cohere's blog, IBM Research, IFM, Agnes AI, Inception, Thinking Machines, Celeris, StepFun, Amazon Science RSS, and other configured pages. Pages that were blocked, client-rendered, empty, or scraper-limited are recorded as evidence limits rather than treated as proof of absence.
4. Fetched the Artificial Analysis [release catalog](https://artificialanalysis.ai/models/releases) and [model leaderboard](https://artificialanalysis.ai/leaderboards/models) directly. The newest catalog records remain `GPT-6.3 Astra` (already tracked), `Nex N3-Flash-Preview` (preview-only), `Beam 2.0 (Pre-RL Checkpoint)` (checkpoint), `MAI Code 2.1` (already tracked), `Nanbeige4.3-3B` (already tracked), `Muse Ember 1.1` (already tracked), `Solar Mini 4.5` (mini tier), and earlier December rows already represented in the dataset. No new post-boundary qualifying family was exposed.
5. The official Anthropic [model index](https://www.anthropic.com/news/models) and exact [Fable 5.2 announcement](https://www.anthropic.com/claude-fable-and-mythos-5-2) both date the current Fable/Mythos 5.2 model to November 9, 2026; the December 14 newsroom feature placement is not a new release date. No later Anthropic base line was found.
6. Current registry leads were scope-checked rather than copied as releases. InclusionAI's `Realtime-Venus` is an audio-visual full-duplex system whose paper is dated September 12 and is modality-focused; NVIDIA's December 12 `DiffusionGemma...SoloSpec` is an adapter for an existing base; Tencent's `Hy-Embodied-Apexio` is an embodied-robotics action checkpoint; all are excluded.
7. The bounded verifier checked the complete 393-URL union. The invariant-only run passed with zero invariant errors. The concurrent HTTP replay returned 302 HTTP 2xx and 91 non-2xx/network results; its five required URL failures were transient `fetch failed` results for Anthropic Fable 5.2, Anthropic Haiku 5.5, Ant Ling, ModelScope Ling-3.2-air, and StepFun. Direct page extraction successfully retrieved the Anthropic, InclusionAI, StepFun, and other decisive pages where shell DNS was unavailable. The HTTP result is retained as an environment/source-reachability limit, not converted into a release omission or deletion decision.

## Provider coverage and decisions

Each configured provider and explicit missing lab received an explicit add/skip decision. “Skip with limit” records blocked or sparse surfaces without pretending they were fully read. No qualifying candidate remained unresolved; access-limited surfaces are listed in the evidence limits above.

| Provider | Official surfaces checked | Decision |
|---|---|---|
| OpenAI | [News](https://openai.com/news/), index, API model docs, AA release catalog | **Skip new release.** GPT-6.3 Astra (`2026-12-11`) is already the boundary row; later material is research, safety, adoption, or security content. |
| Anthropic | [Model index](https://www.anthropic.com/news/models), Newsroom, exact Fable 5.2 page, Claude model docs | **Skip.** Fable/Mythos 5.2 is dated Nov 9 and already tracked; no later qualifying base line. |
| Google | Gemini model archive, developer-tools archive, Gemini API catalog | **Skip.** Current archive leads are audio, transcription, image/product, or evaluation material; no later qualifying programming/agent model. |
| Meta | [Research](https://research.meta.ai/), developer model pages, official Meta Hugging Face organization | **Skip.** Muse Ember 1.1 (`2026-12-08`) remains current; the Dec 11 PSIVal page is research, not a model release. |
| OpenBMB | Official [MiniCPM GitHub releases](https://github.com/OpenBMB/MiniCPM/releases), repository, Hugging Face | **Skip.** MiniCPM5-15B-A2.5B (`2026-12-03`) remains current; MiniCPM5-1B and later repository activity do not establish an in-window new family row. |
| Apodex | Apodex home, [blog](https://www.apodex.com/blog), API | **Skip with limit.** The newest model article remains Aug 24; later November material is a founder note, not a new model. |
| xAI | [News](https://x.ai/news), developer model docs | **Skip.** The official archive still ends with Grok 4.7 (`2026-09-21`); no later qualifying model. |
| Cursor | [Blog](https://cursor.com/blog), changelog, Composer pages | **Skip.** Recent entries are product, editor, security, or harness material; no new Cursor-owned model line. |
| Mistral | [News](https://mistral.ai/news), model overview | **Skip.** GLM-5.4 on Mistral Cloud is a provider integration; current research/speech/embedding items are excluded. |
| Alibaba | Qwen blog, Qwen Cloud catalog, official Qwen Hugging Face surfaces | **Skip.** Qwen4 35B A3B is an existing size variant; no later qualifying family release. |
| Tencent | Tencent Hugging Face/GitHub/ModelScope/Cloud surfaces, UI-Mate | **Skip.** Hy-Embodied-Apexio is a robotics/action checkpoint; recent embeddings, translation, and infrastructure activity is excluded. |
| China Mobile | 10086 news archive, Jiutian portal/help center, exact ModelScope card | **Skip with limit.** No newer model identity after the tracked JT-4.1 release; Jiutian/help-center access remains partially blocked. |
| DeepSeek | DeepSeek news/docs and transparency | **Skip with limit.** No new post-boundary programming/agentic base model; generic news index is 404 and one older exact page timed out. |
| Moonshot.ai | Kimi research/blog, platform changelog, Kimi API docs, official X profile | **Skip with limit.** No newer qualifying Kimi family was exposed; the readable changelog ends before the current window. |
| MiniMax | MiniMax news/blog, M4 page, API surfaces | **Skip with limit.** M4 (`2026-12-04`) remains current; the news page was scraper-limited and no newer model lead appeared in the bounded search. |
| Z.ai | [Release notes](https://docs.z.ai/release-notes/new-released), blog, GLM-5.4 docs | **Skip.** GLM-5.4 (`2026-12-02`) remains current; release notes show no later model. |
| Xiaomi | Xiaomi MiMo GitHub, Hugging Face, official MiMo site | **Skip.** Current activity is older MiMo-V2.6 family updates and variants; no new family release. |
| NVIDIA | NVIDIA Build/foundation-model pages, official Hugging Face organization/cards | **Skip.** Dec 12 DiffusionGemma SoloSpec is explicitly an adapter for an existing base; other current activity is packaging, draft/speculative decoding, robotics, or retrieval. |
| IFM | IFM K2/Jais pages/docs and official Hugging Face collection/cards | **Skip with limit.** K2 Horizon remains the latest qualifying family; several marketing pages are Cloudflare-blocked. |
| Agnes AI | Agnes home/docs/platform, GitHub, Hugging Face | **Skip.** Agnes 3.0 Flash and 2.5 Pro Theta remain the latest qualifying lines; no newer model. |
| InclusionAI | Ant Ling docs/changelog, Hugging Face/GitHub/ModelScope/X | **Skip.** Realtime-Venus is an older audio-visual system (paper Sep 12) and modality-focused; current Ling entries are existing families or packaging. |
| Inception | Inception blog, model catalog, docs | **Skip.** Mercury 3 remains the latest qualifying line; no later model release. |
| IBM Granite | IBM Research Granite, IBM Granite site, Hugging Face | **Skip.** Granite 4.2 remains the latest qualifying family; current page timestamps are not new release evidence. |
| LongCat | LongCat blog, Hugging Face/GitHub organizations | **Skip with limit.** The configured blog path returned a resource-not-found response; no later qualifying programming/agentic base line was verified, and current audio leads are excluded. |
| Thinking Machines | Thinking Machines Inkling page, Hugging Face/GitHub organizations | **Skip.** Inkling 2 Small remains dated Nov 5; page updates and serving integrations are not new releases. |
| Arcee AI | Arcee home/Trinity pages, docs, Hugging Face | **Skip.** Trinity Preview/Mini/Base are existing family checkpoints or excluded preview/mini/base artifacts; no in-window qualifying release. |
| Celeris | Celeris home/model pages and [blog](https://celeris.ai/blog) | **Skip.** Celeris-1.1 Decision (`2026-11-05`) is a hosted decision API, not a new programming/agentic base line. |
| StepFun | StepFun home/Step 5 page, docs, Hugging Face | **Skip.** Step 5 (`2026-11-30`) remains current; no later qualifying model. |
| Amazon | AWS What's New, Amazon Science RSS, Amazon-FMR Hugging Face, About Amazon, Bedrock card | **Skip.** Amazon Ergo (`2026-12-01`) remains current; later RSS material is research, not a model release. |
| Nanbeige | Nanbeige Hugging Face/ModelScope/GitHub/X and exact AA page | **Skip.** Nanbeige4.3-3B (`2026-12-08`) is already tracked; current activity is fixes and quantized/serving variants. |
| Microsoft | Microsoft AI News/models/blog and exact Foundry catalog | **Skip.** MAI Code 2.1 (`2026-12-10`) is already tracked; no later qualifying Microsoft model. |
| Cohere *(explicit missing lab)* | Cohere blog, docs changelog, CohereLabs Hugging Face | **Skip.** Transcribe 2 is speech-only; no in-window programming/agentic base model. |
| AI21 Labs *(explicit missing lab)* | AI21 blog/Studio search and configured surfaces | **Skip with limit.** The blog scraper failed and the bounded search returned no in-window candidate; no row is claimed. |

## Explicit skips, aliases, and discovery leads

- **Nex N3-Flash-Preview / Shanghai Innovation Institute:** Artificial Analysis exposes a December record, but the model is explicitly preview-only. It is excluded and does not justify adding a provider/source set.
- **Beam 2.0 (Pre-RL Checkpoint) / Reflection:** the name explicitly identifies a pre-RL checkpoint; it is excluded by the checkpoint/snapshot rule.
- **Solar Mini 4.5 / Upstage:** the AA catalog exposes a December record, but the maker labels it a Mini tier; it is excluded and Upstage is not promoted into the checklist.
- **NVIDIA DiffusionGemma SoloSpec:** the official card says it is an adapter for `google/diffusiongemma-26B-A4B-it` and gives a December 12 release date. It is excluded as an adapter/serving artifact, not a new base model.
- **InclusionAI Realtime-Venus:** the official card describes a 9B audio-visual full-duplex interaction system based on MiniCPM-o 4.5; its linked paper is dated September 12. It is modality-focused and outside the current release window, so no row is added.
- **Tencent Hy-Embodied-Apexio:** the official card describes a pre-trained embodied robotics PerAction/action checkpoint with nano/s/m tiers. It is robotics/action-specific and not a programming/agentic language-model base row.
- **Aliases/configurations:** `gpt-6.3-astra`, `mai-code-2-1`, AA `max`/`xhigh`/persistent/fallback labels, provider-hosted models, and serving modes map to existing rows or are not release rows. No alias or effort configuration was duplicated.
- **Provider configuration:** unchanged. No qualifying lab or official release surface outside the existing checklist was found.

## Exact Coding Index audit

- No new exact Artificial Analysis **Coding Index** value was verified in this window.
- The current Artificial Analysis pages and leaderboard expose the Intelligence Index and other evaluation material, not a dashboard Coding Index field for the current candidate rows. The live leaderboard shows GPT-6.3 Astra at Intelligence Index `64` for `max`; that value remains separate and is not copied into `codingIndex`.
- No Intelligence Index, Coding Agent Index-AA, FrontierCode, Terminal-Bench, SWE-bench, or maker score was copied into `codingIndex`.
- Existing historical Coding Index rows and their provenance were left unchanged. No mirror-derived value was presented as direct AA Coding Index evidence.

## Verification before publication

- **Dataset:** 195 unique model names; newest release `2026-12-11`; all dates are valid and no date exceeds cutoff `2026-12-14`.
- **Provider checklist:** 31 configured providers + 2 explicit missing labs, 33 headings; provider config unchanged.
- **Cache key:** existing `20261213a` remains correct because no dataset, provider config, or UI import changed during this audit.
- **Invariant verifier:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-14` passed with 0 invariant errors and a 393-URL union.
- **Tests:** `npm test` passed 134/134; `git diff --check origin/main...HEAD` passed.
- **HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-14 --http` checked 393 URLs, with 302 HTTP 2xx and 91 non-2xx/network results. The 91 failures were 3 HTTP 404s, 5 HTTP 403s, 1 HTTP 401, 1 timeout, and 81 transient `fetch failed` results. Five required URLs had transient failures (Anthropic Fable 5.2, Anthropic Haiku 5.5, Ant Ling, ModelScope Ling-3.2-air, and StepFun); direct page extraction supplied the decisive evidence where available. These are environment/source reachability limits, not release-deletion decisions.
- **Publication scope:** no new model row, exact Coding Index, score provenance update, or provider-config change was identified on 2026-12-14. This audit ledger is the only new tracked file for the current run; the three already-completed local data refresh commits remain in scope for direct publication to `origin/main` because they are ahead of the remote target.

This ledger distinguishes fetched maker evidence, benchmark discovery, exact metric evidence, excluded discovery leads, aliases, blocked-source limitations, and the local/remote baseline divergence. It does not claim that a blocked or client-rendered surface was directly read beyond the evidence actually retrieved.
