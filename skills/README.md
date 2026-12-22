# Skills

**This directory must stay flat.** Claude Code reads `~/.claude/skills/<name>/SKILL.md` and the
directory name *is* the command name, so category subfolders would hide every skill inside them.
Symlinks would be the supported alternative, but they do not survive every checkout — so the grouping
lives here, in prose, not on disk.

`disable-model-invocation: true` in the frontmatter means only you can reach a skill, by typing `/name`;
without it, Claude reaches for it on its own.

## Disciplines

Reusable method, reached for automatically when the task fits.

| Skill | Holds |
|---|---|
| `grilling` | The interview itself — design tree, frontier, one round at a time. |
| `domain-modeling` | The ubiquitous language in `GLOSSARY.md` and decisions in `docs/adr/`. |
| `codebase-design` | Deep-module vocabulary: module, interface, depth, seam, adapter, leverage, locality. |
| `diagnosing-bugs` | The six-phase diagnosis loop. Phase 1 — a tight, red-capable feedback loop — is the whole skill. |
| `writing-for-agents` | How to write anything an agent reads, including these files. |
| `tdd` | What a good test is, seams, the red-green loop, coverage, anti-patterns, mocking. |
| `verification-strategies` | Retarget freeze (zero-diff manifest), differential tests, isolated probes, real-dependency probes, Claude API offload. |
| `research` | A background agent reads primary sources and files a cited note in the repo. |
| `pr` | The PR body: smallest visual, before/after evidence, test plan, merge danger. |
| `worktrees` | Bootstrapping a fresh worktree: local config, dependencies, services, ports, generated output. |
| `ollama` | Task to a local model when the data must not leave the machine; bulk labelling over private data, weaker on review, design and tests. |

## Productivity

Session and knowledge management. User-invoked except where noted.

| Skill | Comes in when |
|---|---|
| `coordination` | *(automatic)* A session runs other sessions: reports, relayed decisions, launching and closing. |
| `decisions` | Work is finishing and unexamined choices were made along the way. |
| `wait-what` | The last message did not land - re-pitch it plainly in the glossary's terms. |
| `learn` | A lesson surfaced mid-session; note it for the next retro without changing the harness now. |
| `setup-hooks` | Wiring the session-start reminder and the docs check into your settings. |
| `retro` | Failure cases have piled up (the session-start reminder says so). Turns them into proposals you land or reject; `/retro consolidate` audits budget, skill usage, lint and memory instead. |

## Stack and project

| Skill | Scope |
|---|---|
| `dotnet-reference` | C# / ASP.NET Core / EF Core conventions and patterns. |

## Adding a skill

1. Read `writing-for-agents`, and `references/authoring-checklist.md` in it before shipping.
2. Directory name must equal frontmatter `name`.
3. Single-quote the `description` if its value contains a colon followed by a space — strict YAML
   parsers reject it and the skill vanishes with no error.
4. Decide the invocation mode: orchestrators that take over a session are user-invoked; reusable
   method is not.
5. Add it to the right table above. A user-invoked skill also gets a `README.md`
   beside its `SKILL.md`: when to reach for it and where it fits, never the steps.
6. `node ~/.claude/tools/skills/lint.mjs` exits 0.

Retiring a skill is `git mv skills/<name> skills/.archive/<name>` - the dot-folder is invisible to
Claude Code and skipped by the lint. `/retro consolidate` proposes it; usage comes from
`tools/skills/lifecycle.mjs`.

## Left out on purpose

The spec-to-tickets chain (`wayfinder`, `grill-with-docs`, `to-spec`, `to-tickets`, `implement`, `spec-review`), its router
`route-work`, and `analyze`, `chief-of-staff`, `handoff`, `improve-codebase-architecture`, `loop-me`, `teach` and
`to-questionnaire` were here and went out unused; the git history has them.

Each entry is a decision, not an oversight; proposing one again needs its reason to have changed.
Source: mattpocock/skills at `4ae2317` unless noted.

| Skill | Why it is out | Would change if |
|---|---|---|
| `implement-spec` | Creates branches, merges through a merger subagent and opens draft PRs - the agent here commits only when asked and never pushes. | Commit and push policy changes. |
| `triage` | An issue and PR state machine built on tracker labels; there is no issue tracker in this workflow - specs and tickets are local files. | Work moves onto GitHub or GitLab issues. |
| `setup-matt-pocock-skills` | Configures the tracker and triage labels for the skills above, and offers to `git mv` the glossary - nothing here needs it. | `triage` comes in. |
| `setup-ts-deep-modules`, `migrate-to-shoehorn`, `setup-pre-commit`, `scaffold-exercises` | TypeScript and course tooling; the main stack here is .NET. | A TypeScript project becomes a main line of work. |
| `software-factory` | A factory vocabulary for autonomous ticket runners, CI runners and observability platforms - assumes infrastructure this workflow does not run. | Unattended agent runs become a goal. |
| `writing-beats`, `writing-fragments`, `writing-shape` | Article-writing workflows, outside the coding harness. | - |
| autoharness plugin (tigerless-labs) | Lands skills without review, runs background sessions with `--dangerously-skip-permissions`, and sends transcript slices to an extra model. Its mechanisms were taken instead. | - |
