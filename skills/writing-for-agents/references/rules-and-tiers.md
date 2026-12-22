# Rules and tiers

How to word a rule in `CLAUDE.md` or `rules/`, and which file a rule belongs in.

## How to phrase a rule

- **Split hard negatives from defaults.** Absolute "MUST NOT" rules are *constraints*; "usually do X"
  patterns are *conventions*. Filing them together makes both read as advisory, and adherence to the
  constraints drops. Keep them under separate headings.
- **No absolute ALWAYS/NEVER without its exception.** A rule with an unstated edge case gets ignored
  wholesale the first time reality contradicts it. "Never commit secrets EXCEPT `.env.example`" beats
  "never commit secrets".
- **Prompt the positive.** Steering by prohibition drags the forbidden behaviour into context and
  makes it *more* available, not less. State the target behaviour so the banned one is never named.
  Keep a prohibition only as a guardrail that cannot be phrased positively - and pair it with the
  positive target.
- **Never auto-shorten these files.** Summarising collapses the context that makes a rule bind. Grow
  deliberately, prune by hand.

## Where a rule belongs

This config is shared via git and used across many languages, so the tiers are strict:

| Tier | Holds | Never holds |
| ---- | ----- | ----------- |
| `CLAUDE.md` + `rules/` | Language-agnostic, OS-agnostic invariants: how to think, verify, review, commit | Syntax, formatters, frameworks, package managers, OS-specific commands, absolute paths |
| Language skills (on-demand) | Everything stack-specific: formatting, idiom, framework patterns, per-stack workflow limits | Project-specific names and commands |
| Project `CLAUDE.md` | Build/test/coverage commands, stack, chosen libraries, domain glossary, deployment | Restated global rules |

## Project CLAUDE.md sections

- **Description** - one sentence: what the codebase is, on which stack.
- **Commands** - build, test, coverage, run (`CLAUDE.md §4`).
- **Routing table** - where to read before exploring: key parts of this codebase, adjacent repos,
  external docs, telemetry. Having to explore the codebase to find something is a missing row; add it.
  It is the read direction; the docs map is the write direction, so a project has both.

  ```markdown
  ## Routing table
  | When looking for | Look into |
  | ---------------- | --------- |
  | Domain terms | `GLOSSARY.md` |
  | The API this frontend calls | `../api/CLAUDE.md` |
  ```

- **Reference implementations** - two or three paths to the best existing code per kind of work (a
  form, an endpoint, a test). New code imitates these, not the codebase average. The user chooses
  them: ask.
- **Try it** - the exact command, URL or test account to check a finished change in the running app,
  the way the user would try it.
- **Quality criteria** - measurable thresholds the output must meet (latency, error handling,
  accessibility). Only thresholds the user gave; a missing number is a question, not a guess.
- **Docs map** - which docs cover which paths:

  ```markdown
  ## Docs map
  - `README.md` — src/**
  - `docs/integration.md` — src/Api/**, src/Contracts/**
  - `docs/runbook.md` — deploy/**, src/Worker/**
  ```

  Or, for a large `docs/` tree, per-file frontmatter:

  ```yaml
  ---
  covers:
    - src/Orders/**
    - src/Orders.Contracts/**
  ---
  ```

  No map yet: propose one derived from the docs that exist. `tools/check-docs.mjs` reads it and reports
  DIRTY (uncommitted change to covered code, doc untouched) and BEHIND (covered code has a newer
  commit). A doc read and found still true gets `reviewed: <sha> - <where the review is recorded>` in
  its frontmatter, which clears BEHIND; a touch made only to silence the check does not count. The
  Stop hook runs the check too, but a managed policy can drop hooks (`/hooks` shows what is
  registered). A doc whose covered paths were deleted is deleted.

## Hygiene

Hygiene for these files: refer to `~/.claude/...`, never an absolute path; keep shell-specific invocations out of the generic tier; anything genuinely per-machine goes in local settings, not here.
