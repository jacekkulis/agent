# agent

**My own layer on top of Claude: it makes the work of an AI agent something you can check.**

> *Slow is smooth, smooth is fast.*

An agent is what you actually talk to: a **model** that thinks, inside a **harness** that gives it tools and context.
I use the word the way Matt Pocock's [dictionary of AI coding](https://www.aihero.dev/ai-coding-dictionary/agent) does.
Here the model is one of the Anthropic models (Opus, Sonnet, Fable), the harness is [Claude Code](https://code.claude.com), and this repo is the layer I add:
rules, skills, guards, and a loop that turns repeated mistakes into proposed changes. New guards watch before they block.

![An Anthropic model, Claude Code and this repo form one agent; below it, an Obsidian vault and a GitHub repo hold the knowledge that stays](docs/img/how-it-works.svg)

**Contents:** [In plain words](#in-plain-words) · [Where the knowledge lives](#where-the-knowledge-lives) · [Under the hood](#under-the-hood) · [FAQ](#faq) · [Organization vs nature](#organization-vs-nature)

**Verify it yourself** (plain Node, no dependencies):

```
node tools/guard/test-retry-loop.mjs   # the retry-loop observer, 8 cases
node tools/evals/test-checks.mjs       # every eval check can both pass and fail
```

Full eval runs call the model and need a private config directory; see [Config evals](#under-the-hood).

## In plain words

The model is capable and eager, and it remembers nothing between sessions. This layer is what I give it so that it
works my way every time and I can see when it does not.

| | |
|---|---|
| **Rules** | How we work. Read at the start of every session, so they are kept short. |
| **Skills** | How to do one kind of task. Read only when the task comes up. |
| **Guards** | Cover secrets before the model sees them. A new guard blocks nobody at first: it writes down whom it *would* have stopped, so I can check how often it is wrong. |
| **Retro** | Goes through what went wrong in past sessions and proposes changes. A rule changes only with my OK. |
| **Evals** | Some old mistakes became tests (5 so far). They run against a changed set of rules: 3 tries each, one miss fails. |

The rules and skills are plain text, so they are not tied to one vendor. The guards and evals speak Claude Code's
dialect and would need an adapter. In my private setup a second vendor and a local model already work next to Claude.

## Where the knowledge lives

Two places, both plain text files, split by the question they answer:

| | Obsidian vault | GitHub repo |
|---|---|---|
| Answers | What do I know? | How do we work? |
| Holds | Notes, research, tasks | Rules, skills, decisions with their reasons |
| Synced by | iCloud | git |
| Reached by | Claude on my computer | Claude on my computer and in the cloud |

The repo is what lets an agent work while my computer is off: a cloud session starts from a clone of a repo and sees
nothing that exists only on my disk. Personal notes belong in the vault, not in the repo.

One detail if you copy this: a cloud session loads by itself only `CLAUDE.md` and what sits under `.claude/`
([docs](https://code.claude.com/docs/en/cloud-environments)). This repo is laid out to *be* `~/.claude`, so in the cloud
its `rules/` and `skills/` are files the agent can open, not ones it loads at the start. For cloud-first use, put them
under `.claude/`.

## Under the hood

> **Before you use any of it:** the scripts in `tools/` run on your machine with your permissions, whether you run them by hand or wire them as hooks. Read each one first. Provided as is, without warranty — MIT, see [`LICENSE`](LICENSE).

This is not an agent loop written from scratch. Claude Code runs the loop; this is the layer around it:
what the agent knows, what it may do, and how I find out that it behaves.

**Portability:** `CLAUDE.md`, `rules/` and `skills/` are plain Markdown any agent can load. The hooks read Claude Code's hook payloads and the eval runner calls `claude -p`; another vendor needs an adapter for those two, not a rewrite.

<details>
<summary><b>What is where</b></summary>

| Path | What it is |
|---|---|
| `CLAUDE.md`, `rules/` | Always-loaded instructions, kept small; [`rules/`](rules) has 8 language-agnostic files |
| `skills/` | On-demand skills, loaded by description; map in [`skills/README.md`](skills/README.md); the ones I wrote or rewrote are listed under [Skills I wrote or rewrote](#under-the-hood) |
| `agents/` | 3 subagents: `architect`, `csharp-expert`, `critical-thinking` |
| `tools/guard/`, `tools/check-docs.mjs` | Hook scripts; `retry-loop.mjs` is the retry-loop observer |
| `evals/`, `tools/evals/` | Config evals |
| `tools/history/`, `skills/retro/` | History log and `/retro` |
| `GLOSSARY.md` | Terms of the harness itself |
| `docs/` | Notes for experiments still running |

</details>

<details>
<summary><b>Skills I wrote or rewrote</b></summary>

Many skills here started from [mattpocock/skills](https://github.com/mattpocock/skills) (MIT) and keep their attribution line at the bottom of `SKILL.md`. These are the ones I wrote, or rewrote so far that little of the original is left.

**Written here**

| Skill | What it does |
|---|---|
| [`retro`](skills/retro) | Turns failures mined from the session history (interrupts, denied calls, corrections, repeated prompts) into proposed changes to rules, skills and hooks. Each proposal carries a command that proves the lesson holds; nothing lands without approval. |
| [`coordination`](skills/coordination) | Running several sessions at once: who reports to whom, how a decision is relayed, one live list of what waits on the user, loops that run overnight. |
| [`learn`](skills/learn) | Notes one lesson mid-session for the next `/retro`, without touching the harness now. |
| [`verification-strategies`](skills/verification-strategies) | Checks beyond the default test loop: a frozen outcome manifest for framework retargets, differential and golden-master tests, isolated probes for disputed tool behaviour, probes against the real dependency, large read-only jobs offloaded to the Claude API. |
| [`worktrees`](skills/worktrees) | Bootstraps a git worktree for one task: the gitignored config and secrets a fresh worktree lacks, dependencies, local services, ports. |
| [`ollama`](skills/ollama) | Sends a task to a local model when the data must not leave the machine, with the checks that keep it local and the measured limits of where it is worth using. |

**Adapted, heavily modified** (similarity to the closest upstream version)

| Skill | Similarity | What changed |
|---|---:|---|
| [`pr`](skills/pr) | 19% | Adds a test plan and a rule to pick the smallest visual of the change; trimmed to what a reviewer reads. |

Similarity is word-level (Python `difflib.SequenceMatcher` ratio) between each `SKILL.md` and every version of the same-named skill in the upstream history. A skill is listed here at 25% or below; `references/` files are not counted.

</details>

<details>
<summary><b>Hooks</b></summary>

`/setup-hooks` wires them into your `settings.json`. Every hook fails open (an internal error exits 0); all but `local-secrets.mjs`, which only prints, have an off switch.

| Event | Script | What it does |
|-------|--------|--------------|
| `SessionStart` (`startup`) | `tools/history/reminder.mjs` | Updates the history log; one line when failure cases piled up since the last `/retro`. |
| `SessionStart` (`startup`) | `tools/guard/local-secrets.mjs` | Observe only: path and count of secret-like values in local settings and memory. |
| `UserPromptSubmit` | `tools/guard/prompt-secrets.mjs` | Blocks a prompt with a secret-like value. `#nosecretcheck` for a false positive. |
| `PostToolUse` (`Bash\|Read\|Grep`) | `tools/guard/redact-output.mjs` | Masks secret-like values in the tool result before the model or the transcript sees them. |
| `PostToolUse`, `PostToolUseFailure` (`*`) | `tools/guard/retry-loop.mjs` | Observe only: logs 3+ consecutive failures with the same signature. Design: [`docs/frustration-hook-2026-12/`](docs/frustration-hook-2026-12/README.md). |
| `Stop` | `tools/check-docs.mjs` | Covered code changed, its doc did not: blocks the turn once (`rules/documentation.md`). |

Secret patterns: `tools/history/redaction.txt`, shared by the log, the hooks and `tools/publish/scan.mjs` (which needs a local `publish.deny`).
Secrets in the agent's own commands go through `tools/secrets/with-secret.mjs NAME -- <command>`; the model only writes the name.

**Not published:** the blocking denylist of shell commands and the pattern files of the observe-mode injection and risky-action gates. A public list of what a guard looks for is a map for getting around it.

**First observe-log review** (2026-11-26 → 12-05, 9.5 days): the enforcing command guard matched 24 of 24,573 commands, 1 a false alarm; every false alarm was traced to the rule that fired, four rules were fixed with a test each, and no logged entry was an actual injection. Whether the outbound and MCP-write gates switch to enforce is still my call.

</details>

<details>
<summary><b>Config evals</b></summary>

Each eval in `evals/` is a real failure found by `/retro`: a prompt, a fixture and checks.
`node tools/evals/run.mjs [name...]` runs each one headless on a fresh copy of its fixture, under a snapshot of the configuration being tested, 3 times; one failed run fails the eval.
`tools/evals/test-checks.mjs` proves every check can both pass and fail before it is trusted.
In a test run, removing a rule turned its eval red; a single run caught it 3 times in 5, hence 3 runs per eval.

The runner is written for my setup (a dedicated, logged-in config directory prepared by an unpublished bootstrap script). Read it as a reference; the eval format, checks and `tools/evals/transcript.mjs` work on their own.

</details>

<details>
<summary><b>History log and retro</b></summary>

`node tools/history/extract.mjs` turns transcripts into a compact log in `~/claude-history/` (raise `cleanupPeriodDays` to keep them): prompts, final answers, interrupts, denials, Stop-hook blocks, skill calls. Secrets are masked; personal data is not, so the log stays outside git.

`/retro` turns failure cases from `tools/history/cases.mjs` into proposals; nothing lands without you. `/learn` notes a lesson mid-session. `/retro consolidate` audits always-loaded size (`tools/index/budget.mjs`), skill usage (`tools/skills/lifecycle.mjs`), skill lint and memory.

</details>

<details>
<summary><b>Tests</b></summary>

One per tool folder, plain Node, no dependencies:

```
node tools/history/test-extract.mjs        node tools/history/test-cases.mjs
node tools/history/test-memory-review.mjs  node tools/skills/test-skills.mjs
node tools/index/test-index.mjs            node tools/test-check-docs.mjs
node tools/guard/test-retry-loop.mjs       node tools/guard/test-secret-hooks.mjs
node tools/guard/test-local-secrets.mjs    node tools/publish/test-scan.mjs
node tools/secrets/test-with-secret.mjs    node tools/evals/test-checks.mjs
node tools/evals/test-transcript.mjs       node tools/evals/test-aggregate.mjs
```

</details>

<details>
<summary><b>Where does a new thing go</b></summary>

`CLAUDE.md` + `rules/` = language- and OS-independent invariants · language skills = everything stack-specific · a project's own `CLAUDE.md` = its commands, libraries and glossary.

| Primitive | When | Who triggers it |
|-----------|------|-----------------|
| **Tool** | deterministic, eval, RAG query | model as needed |
| **Skill** | reusable, independent, on-demand knowledge/procedure | model auto-selects or `/name` |
| **Workflow** | pipeline with evidence + resume | invocation = new run |
| **Agent** | parallel search / context isolation | model delegates or user |

Don't duplicate built-ins. If two fit, take the one higher in the table: less power, less upkeep ([`rules/orchestration.md`](rules/orchestration.md)).

</details>

## FAQ

**Claude Code is already a harness. Why add your own?**
I don't replace it, I add a layer on top. Claude Code knows how to work with code. It does not know how I work, what
needs my OK here, or which mistakes it has already made with me. Think of a capable new hire: Claude Code is the person
with a laptop and access, this repo is the onboarding.

| Claude Code gives | This layer adds |
|---|---|
| The loop, the tools, the permission system | What needs my approval, such as a push or a message to other people |
| A place for rules, skills and hooks | What is in them |
| Session transcripts | Retro: repeated mistakes become proposed changes, and I decide |
| Ways to test skills and plugins | Tests made from my own past mistakes, 3 tries each |

**Won't Anthropic build this in?**
Some of it, and then I delete my version. Unused parts go too: the last clean-up removed 14 skills from this repo and
cut what my own setup loads in every session from about 14,300 to 9,200 tokens.

**How do you know it works?**
The evals show that the agent follows the rules they cover. I have not measured how much faster I work than with plain
Claude Code, so I make no claim about it.

**Do I need one?**
Not to start with. Write one page of rules, and add the next one when the same mistake comes back a second time.

## Organization vs nature

Many agent harnesses borrow their control model from organizations: a hierarchy that routes reports upward and a
rule set that grows with every incident (Fig. 1A). Rules are explicit and easy to audit, but they accumulate, and a
failure reaches the right place only through the chain. Living systems control behaviour differently: local signals
that rise with a stimulus and reset or fade without central coordination (Fig. 1B).

![Fig. 1. A: hierarchical control with a growing rule set. B: the retry-loop observer signal crossing two thresholds and resetting on progress](docs/img/organization-vs-nature.svg)

| Mechanism in living systems | Principle | Counterpart in this harness | Status |
|---|---|---|---|
| Reflex arc | Fixed local response to a stimulus, no central decision | Retry-loop observer: a same-signature failure streak, thresholds at 3 and 5, reset on progress. Today it only logs; the response is proposed | Observe-only since 2026-12-01; first review 2026-12-22: 20 log entries, no real loop while fixing code |
| Adaptive immune memory | Past exposure is stored and re-checked on the next contact | Config evals seeded from real failures | In use, run by hand |
| Stigmergy, pheromone decay | Agents coordinate by marking a shared environment; marks fade | Per-file failure history with decay, raising caution where things broke recently | Idea |
| Colony coordination | No central controller; members react to shared state | Sessions reacting to a shared board instead of reporting up a chain | Decided in my private setup, not piloted |

The observer is allowed to block only after its log shows how often it would have fired wrongly. Known blind spots:
failed edits and permission denials never reach it. Design notes: [`docs/frustration-hook-2026-12/`](docs/frustration-hook-2026-12/README.md).
