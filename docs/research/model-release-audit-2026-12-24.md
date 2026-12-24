# Model-release audit — 2026-12-24

## Boundary and baseline

- **Repository:** `jgordijn/agentic-model-release-tracker` (`https://github.com/jgordijn/agentic-model-release-tracker.git`).
- **Branch/target:** `main` / `origin/main`; this scheduled job is authorized to publish directly to `origin/main`; no PR is created.
- **Run timestamp:** `2026-12-24T07:00:00+01:00` (Europe/Amsterdam).
- **Initial working tree:** `main...origin/main` at `c6f616eafa65f54e8b79676f90d70d236d6394da` (`feat(data): refresh December 22 model releases`). The only pre-existing filesystem change was the allowed untracked `screenshots/baseline-local.png`. There were no unrelated tracked changes. Nothing was reset, stashed, deleted, or overwritten.
- **Remote baseline:** `git ls-remote origin refs/heads/main` returned `c6f616eafa65f54e8b79676f90d70d236d6394da`; the local tracking ref was not used as a substitute for this check.
- **Last data commit:** `c6f616e` on December 22, 2026. **Newest tracked release:** `2026-12-22` (`Kimi K3.2 Flash`). These are recorded separately even though the current baseline has the same calendar date.
- **Baseline dataset:** 208 unique rows; newest `releaseDate` `2026-12-22`.
- **Research boundary:** inclusive from the baseline newest release date (`2026-12-22`) through cutoff `2026-12-24` in Europe/Amsterdam. The required provider checklist ran before external research and emitted `since: 2026-12-22`.
- **Final dataset:** 211 unique rows; all three additions use the official December 22 public-availability marker, so the newest release remains `2026-12-22`. No qualifying model release dated December 23 or 24 was verified.

## Inclusion and score policy

- Include only a base model or a clearly distinguished specialized-base model relevant to programming or agentic work.
- Exclude product features, partner/provider integrations, preview-only models/configurations, mini/nano/lite tiers, modality-only releases, quantizations, checkpoints, pure snapshots, rolling aliases, serving/price variants, and adapter-only revisions.
- `codingIndex` is populated only for an exact Artificial Analysis **Coding Index** value for the exact model and effort/configuration. Intelligence Index, Safety Index, Decision Index, Agentic Index, FrontierCode, Terminal-Bench, SWE-bench, maker scores, and other metrics are not substitutes.
- All three new rows retain `codingIndex: null`; no sibling/family score, maker score, Intelligence Index, or mirror value was copied.
- Agent-Venus exposes two named checkpoints (`125BA6B` and `35BA3B`) on different Qwen backbones. They are represented as one family row because no independent exact Artificial Analysis Coding Index row exists and the repository's existing size/family policy collapses such variants; both names remain explicit aliases.
- Hy4.1 Flash's INT4 artifact and Dory2.0's NVFP4/GGUF artifacts are packaging, not separate releases. Dory2.0 loop counts are inference configurations of one checkpoint, not separate model rows.

## Retrieval method and evidence limits

1. Ran `node scripts/check-provider-releases.mjs --markdown` before external research. The baseline checklist emitted all 32 configured providers and both explicit missing labs (34 headings) exactly once.
2. Ran one bounded targeted discovery search for every configured provider and explicit missing lab (34 provider/lab queries). The search backend returned no indexed results for the future-dated queries. Narrow follow-ups were limited to the exact candidate/model pages discovered through configured official surfaces; direct official pages controlled the decisions rather than empty search output.
3. The final direct scan covered **182 unique configured primary-source URLs**: **170 HTTP 2xx**, **6 HTTP 403**, **2 HTTP 404**, and **4 network failures**. The non-2xx results were the known xAI/IFM access restrictions, the DeepSeek/Z.ai root/archive URLs, and transient China Mobile connectivity failures. Exact new maker pages were independently fetched through direct HTTP/page extraction and are listed below. The concurrent scan result is retained as a network-variable evidence limit, not upgraded into a false all-URLs pass.
4. Exact new-source evidence:
   - Tencent's official Hugging Face card for [Hy4.1 flash](https://huggingface.co/tencent/Hy4.1-flash) describes the 220B/12B-active model, its architectural changes from Hy4, frontend development, computer use, tool-capable workflows, and the `2026-12-22T12:27:47Z` registry creation marker. Official [ModelScope](https://modelscope.cn/models/Tencent-Hunyuan/Hy4.1-flash) and [GitHub](https://github.com/Tencent-Hunyuan/Hy4.1-flash) cards expose the same family.
   - InclusionAI's official [Agent-Venus project page](https://www.inclusion-ai.org/Agent-Venus/), [GitHub repository](https://github.com/inclusionAI/Agent-Venus), and [125BA6B](https://huggingface.co/inclusionAI/Agent-Venus-125BA6B)/[35BA3B](https://huggingface.co/inclusionAI/Agent-Venus-35BA3B) model cards describe terminal coding, file, browser/search, tool, skill, and computer-use agents. The two official HF cards were created at `2026-12-22T08:24:08Z` and `2026-12-22T08:24:24Z`; the linked [technical report](https://arxiv.org/abs/2612.39625) was published December 23. The earliest public model-card markers control the release date.
   - NVIDIA's official [Dory2.0 research page](https://research.nvidia.com/labs/nemotron/dory2.0/) and [BF16 model card](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16) explicitly date the release to December 22, 2026 and describe a distinct looped GDP/attention 4B model with coding and agentic evaluations.
5. Artificial Analysis exact candidate pages were fetched directly. The checked Hy4.1 Flash, Agent-Venus, and Dory2.0 slug variants returned 404; the fetched live AA model leaderboard contained no exact alias for any of the three. Easy Benchmarks returned **Model Not Found** for each exact candidate page. These are direct absence/evidence-limit findings, not scores. No mirror-derived value was stored.
6. The final provider config adds the newly discovered official release surfaces for Tencent, NVIDIA, and InclusionAI. No qualifying lab outside the configured provider set was found.

## Provider coverage and decisions

All 32 configured providers and both explicit missing labs received an explicit current-window decision. The direct scan covered every configured `primarySources` entry; the table records the decisive surfaces and the current-window decision.

| Provider / lab | Official surfaces checked | Decision and reason |
|---|---|---|
| OpenAI | [news](https://openai.com/news/), [index](https://openai.com/index/), [GPT-6.2 Cyber](https://openai.com/index/introducing-gpt-6-2-cyber/), API model docs | **Skip.** December 22–23 items were product, science, safety, and research articles. GPT-6.2 Cyber is the December 21 pre-window release already tracked. |
| Anthropic | [newsroom](https://www.anthropic.com/news), model docs, [Fable 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2), [Opus/Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | **Skip.** The current newsroom date is a page/editorial display; Opus/Sonnet 5.6 were published December 21 and are already tracked. December 22–24 material did not establish a newer model release. |
| Google | [Gemini archive](https://blog.google/innovation-and-ai/models-and-research/gemini-models/), [Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/), [Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/), [API catalog](https://ai.google.dev/gemini-api/docs/models) | **Skip.** Neon is a November 18 release with a later page update; Helium is the December 18 release with a December 23 cyber-availability edit. No newer qualifying base line was verified. |
| Meta | research index, [HF organization](https://huggingface.co/meta-models), developer-model surfaces | **Skip.** Current activity is Muse packaging, media/product work, or repository activity; no later qualifying base line. |
| OpenBMB | [HF organization](https://huggingface.co/OpenBMB), [GitHub](https://github.com/OpenBMB), [MiniCPM repository](https://github.com/OpenBMB/MiniCPM) | **Skip.** Current activity is MiniCPM5 packaging, checkpoints, datasets, and discussion fixes; the qualifying December 3 family is already tracked. |
| Apodex | [home](https://www.apodex.com/), [blog](https://www.apodex.com/blog/apodex-1.1-scaling-agentic-intelligence-for-complex-work), API | **Skip with evidence limit.** No newer dated model article was verified; current material is product/research context. |
| xAI | news (403), model docs | **Skip with evidence limit.** No post-boundary qualifying Grok line was verified through accessible configured surfaces; the news archive remains blocked by 403. |
| Cursor | [blog](https://cursor.com/blog) | **Skip.** Current items are editor/product, harness, security, or integration work; no Cursor-owned base-model release. |
| Mistral | [news](https://mistral.ai/news/), model docs | **Skip.** Mistral 5 Nano and Flash were December 17 preview releases, outside the window and excluded by the preview/nano policy. |
| Alibaba | Qwen research/Cloud model pages and HF cards | **Skip.** Qwen4 Max remains the latest qualifying release. Qwen4-35B-A3B is a pre-window size/checkpoint family artifact, not a new December 22–24 release. |
| ByteDance Seed | [release announcements](https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement), [model list](https://ark.volcengine.com/region:cn-beijing/docs/model-list), [deep-thinking docs](https://ark.volcengine.com/region:cn-beijing/docs/deep-thinking) | **Skip.** The December 22 documentation update lists the already tracked December 15 Seed 2.2 Turbo and Coze 2.2 Turbo, a rolling `doubao-seed-evolving` update, video-only Seedance, and invited-test Seed World. No new in-window qualifying base line. |
| Tencent | UI-Mate, HF/GitHub organization surfaces, TokenHub, new [Hy4.1 HF card](https://huggingface.co/tencent/Hy4.1-flash), [ModelScope card](https://modelscope.cn/models/Tencent-Hunyuan/Hy4.1-flash), [GitHub card](https://github.com/Tencent-Hunyuan/Hy4.1-flash) | **Add Tencent Hy4.1 Flash.** The official card identifies a distinct model with substantive architecture changes, agentic/tool use, frontend coding, computer use, and a December 22 public-availability marker. INT4 is packaging. |
| China Mobile | 10086 news, Jiutian, ModelScope | **Unresolved/skip.** Four China Mobile archive/Jiutian requests failed at the network layer; no later qualifying model was independently verified through the configured ModelScope card. |
| DeepSeek | API news, transparency, official registry links | **Skip with evidence limit.** No model later than the tracked December 14 V4.1 Flash 1214 was verified. The news root returned 404, while the configured release evidence did not expose a later qualifying line. |
| Moonshot.ai | Kimi blog, platform changelog, model docs | **Skip.** Kimi K3.2 Flash on December 22 remains the latest verified qualifying release. |
| MiniMax | [blog](https://www.minimax.io/blog), news, [M4](https://www.minimax.io/blog/m4) | **Skip.** M4 from December 4 remains latest; later material is research, chip-design partnership, or product context. |
| Z.ai | release notes, GLM-5.4 docs, blog (404) | **Skip with evidence limit.** GLM-5.4 from December 2 remains latest; no later qualifying model was verified. |
| Xiaomi | MiMo GitHub, HF organization, MiMo site | **Skip.** No post-boundary qualifying MiMo release. |
| NVIDIA | Build, HF organization, Nemotron research/HF surfaces, [Dory2.0 research](https://research.nvidia.com/labs/nemotron/dory2.0/), [Dory2.0 card](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16) | **Add Dory 2.0 4B.** The official BF16 card explicitly dates the distinct Dory2.0 line to December 22 and documents coding/agentic scope. NVFP4/GGUF and loop counts are not separate rows. Other current HF activity is packaging, safety, retrieval, or robotics work. |
| IFM | K2/Jais/docs/HF collection; several IFM pages returned 403 | **Skip with evidence limit.** No later qualifying model was verified through accessible alternatives. |
| Agnes AI | docs, HF organization, GitHub | **Skip.** Current activity does not establish a new model release in the window. |
| InclusionAI | Ling catalog/docs, HF/GitHub organization, [Agent-Venus project](https://www.inclusion-ai.org/Agent-Venus/), [Agent-Venus GitHub](https://github.com/inclusionAI/Agent-Venus), both official HF cards | **Add Agent-Venus.** The new family is an open-weight multimodal agent line with terminal coding, browser/search, tool use, and computer use. Ling updates and packaging remain excluded. |
| Inception | home/models, Mercury 2.5/3, docs | **Skip.** Mercury 3 remains latest; no later qualifying language model. |
| IBM Granite | Granite 4.2 announcement, Granite home, HF organization | **Skip.** December date strings were page/update metadata or related research, not a new Granite base-model release. |
| LongCat | home, LongCat 2.5, HF/GitHub | **Skip.** LongCat 2.5 remains latest; current activity is repository/research work. |
| Thinking Machines | home, Inkling 2 Small, HF/GitHub | **Skip.** Current Inkling Mini/base-checkpoint activity is excluded and no newer qualifying base line was found. |
| Arcee AI | home, Trinity, HF organization, docs | **Skip.** No post-boundary qualifying model. |
| Celeris | home, blog, Celeris-1 Magnus | **Skip.** December partnership activity is not a new model release. |
| StepFun | home, Step 5, docs, HF | **Skip.** Step 5 remains latest; no later qualifying model. |
| Amazon | AWS What's New, Amazon Science RSS, Amazon-FMR HF, Ergo pages | **Skip.** Amazon Ergo remains latest; later activity is research/platform/packaging. |
| Nanbeige | HF organization/card, ModelScope, GitHub | **Skip.** Current activity is quantization, serving, and bugfix work for the tracked December 8 release. |
| Microsoft | Microsoft AI/news/models, Foundry catalog | **Skip.** No post-boundary programming/agentic base model; current activity is product/catalog context. |
| Cohere *(explicit missing lab)* | [blog](https://cohere.com/blog), changelog, [HF organization](https://huggingface.co/CohereLabs) | **Skip.** North Code is an enterprise coding platform/harness, not a base model; current activity is parser, speech, translation, and packaging work. |
| AI21 Labs *(explicit missing lab)* | [blog](https://www.ai21.com/blog), Studio | **Skip.** December material is the post-training platform and research, not a public base-model release. |

## Added rows and exact provenance

### Tencent Hy4.1 Flash — Tencent

- **Release date:** `2026-12-22`, from the official Hugging Face public model-card creation marker `2026-12-22T12:27:47Z`; no separately dated maker announcement was extractable.
- **Maker source:** [Tencent Hy4.1 flash model card](https://huggingface.co/tencent/Hy4.1-flash), corroborated by [ModelScope](https://modelscope.cn/models/Tencent-Hunyuan/Hy4.1-flash) and [GitHub](https://github.com/Tencent-Hunyuan/Hy4.1-flash).
- **Identity/aliases:** `Hy4.1 flash`; `hy4.1-flash`; `tencent/Hy4.1-flash`; `Tencent-Hunyuan/Hy4.1-flash`; INT4 packaging alias retained only for traceability.
- **Scope:** `base`; 220B total / 12B active multimodal model with frontend development, computer use, and tool-capable agent workflows. Hy4.1's hybrid-attention, LatentMoE, and Engram changes distinguish it from Hy4.
- **Exact Coding Index:** `codingIndex: null`. The checked Artificial Analysis slug variants returned 404, the live leaderboard had no matching alias, and [Easy Benchmarks](https://easy-benchmarks.com/models/hy4-1-flash) returned Model Not Found. No maker or non-Coding metric was substituted.

### Agent-Venus — InclusionAI

- **Release date:** `2026-12-22`, from the official HF model-card creation markers `2026-12-22T08:24:08Z` (`125BA6B`) and `2026-12-22T08:24:24Z` (`35BA3B`). The project paper was published December 23; the earlier public weights control the dashboard date.
- **Maker sources:** [project page](https://www.inclusion-ai.org/Agent-Venus/), [GitHub repository](https://github.com/inclusionAI/Agent-Venus), [125BA6B card](https://huggingface.co/inclusionAI/Agent-Venus-125BA6B), and [35BA3B card](https://huggingface.co/inclusionAI/Agent-Venus-35BA3B).
- **Identity/aliases:** `Agent-Venus-125BA6B`, `Agent-Venus-35BA3B`, and both official HF organization paths.
- **Scope:** `specialized-base`; multimodal agents for tools/skills, terminal and file operations, browser/search, and computer use. The two named checkpoints are deliberately collapsed into one family row because no independent exact AA Coding Index rows exist and the repository's size/family policy permits that collapse.
- **Exact Coding Index:** `codingIndex: null`. The checked Artificial Analysis candidate slugs returned 404, the live leaderboard had no exact alias, and [Easy Benchmarks](https://easy-benchmarks.com/models/agent-venus-125ba6b) returned Model Not Found. Terminal-Bench, OSWorld, safety, and other reported metrics are not substitutes.

### Dory 2.0 4B — NVIDIA

- **Release date:** `2026-12-22`, explicit in the official BF16 model card.
- **Maker sources:** [NVIDIA Dory2.0 research page](https://research.nvidia.com/labs/nemotron/dory2.0/) and [official BF16 card](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16).
- **Identity/aliases:** `Dory2.0-4B`; BF16 canonical path; NVFP4 and GGUF packaging paths.
- **Scope:** `base`; distinct successor to Dory1.0 with hybrid GDP/attention layers, elastic latent recurrence, coding and agentic evaluation coverage, and 1–4 loop inference configurations. Formats and loop counts are not separate releases.
- **Exact Coding Index:** `codingIndex: null`. The checked Artificial Analysis Dory2.0 slug variants returned 404, the live leaderboard had no exact alias, and [Easy Benchmarks](https://easy-benchmarks.com/models/dory-2-0-4b) returned Model Not Found. SWE-bench, Terminal-Bench, SciCode, and other NVIDIA metrics are not substitutes.

## Alias, snapshot, scope, and score decisions

- No exact Artificial Analysis Coding Index value was available for any new row. The three new rows therefore have no `scoreSourceUrl`, no mirror-derived score, and no Intelligence Index mapping.
- Tencent Hy4.1 Flash is distinct from the existing Hy4 and Hy4 flash rows because the official card documents new architecture and post-training changes; its INT4 artifact is packaging.
- Agent-Venus is represented as one family row with both named checkpoints as aliases. No score was copied between the checkpoints or from their Qwen backbones.
- Dory2.0 is distinct from Dory1.0 because the official research page documents architecture, loop-update, and post-training changes; BF16/NVFP4/GGUF and loop counts are not separate rows.
- Mistral 5 Nano/Flash, ByteDance Seed World preview, rolling Seed-Evolving, Cohere North Code, and all current modality-only/product/integration/packaging candidates were explicitly skipped under the project rules.

## Verification before publication

- **Provider checklist:** final `node scripts/check-provider-releases.mjs --markdown` emitted **34 headings** (32 configured providers plus 2 explicit missing labs).
- **Dataset invariants:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-24` passed with **211 rows**, **211 unique models**, newest `2026-12-22`, **32 configured providers**, **2 missing labs**, **34 checklist headings**, **8 benchmark-audit URLs**, and a **432-URL union**; invariant errors: 0.
- **Tests:** `npm test` passed **140/140**.
- **Bounded HTTP smoke:** `node scripts/verify-model-refresh.mjs --cutoff=2026-12-24 --http` checked **432 URLs**: **308 HTTP 2xx** and **124 non-2xx/network results**. It exited non-zero because **13 required URLs** had transient `fetch failed` errors in the concurrent shell scan, alongside known 403/404 endpoints; the eight newly added benchmark-audit URLs are included in this bounded check, with the three new AA candidate pages returning the expected 404/Model Not Found evidence. The exact new Tencent, InclusionAI, and NVIDIA maker pages were independently fetched through direct page extraction during research; the concurrent smoke limitation is retained rather than repeated indefinitely or upgraded into a false all-URLs pass.
- **Cache key/imports:** `20261224a` is present in `index.html` and the `src/app.js` imports for `modelData.js` and `dashboardLogic.js`; the prior `20261222a` key is not used by the shell/imports.
- **Diff hygiene:** `git diff --check` passed before the final test/review gate.
- **Final intended tracked paths:** `src/modelData.js`, `src/app.js`, `index.html`, `tests/modelData.test.js`, `tests/staticAssets.test.js`, `scripts/verify-model-refresh.mjs`, `scripts/provider-release-sources.json`, and this ledger. The pre-existing untracked `screenshots/baseline-local.png` remains untouched and out of scope.

The ledger distinguishes primary maker evidence, registry-date fallback, dynamic benchmark absence, exact metric/configuration limits, scope exclusions, aliases, and source-reachability limitations. It does not claim direct benchmark verification beyond the pages and data actually retrieved.
