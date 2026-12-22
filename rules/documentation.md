# Documentation

Covers documentation inside a worked-on project (`README.md`, `docs/`, its `CLAUDE.md`, ADRs).

- **What belongs in a doc**: what the code cannot say - why a decision was made and what was rejected,
  contracts with other systems, commands, the glossary, failure modes and runbooks. Not lists of
  classes, endpoints or fields, directory trees, or walkthroughs of the code. A doc that mirrors the
  code: propose deleting it.
- **Updating**: fix the claim your change falsified, in the doc's own voice, nothing more. No changelog
  prose ("updated", "previously"). A large stale document gets a proposed patch, not a silent rewrite.
- **Try it**: before reporting a change as done, check it in the running app the way I would, using the
  project's `CLAUDE.md` › Try it. A change you could not try is reported as untried.
- **Staleness check**: after a change and before a commit, run from the project root
  `node ~/.claude/tools/check-docs.mjs --report` and report what it printed. Code newer than the doc
  makes the doc suspect, not wrong: read it. No docs map → grep the docs for the names you touched.
- **Project CLAUDE.md**: a project missing one of its sections (description, commands, routing table,
  reference implementations, try it, quality criteria, docs map) gets it proposed the first time you
  work there. What each holds: `writing-for-agents`, `references/rules-and-tiers.md`.

## Knowledge base

ADRs stay in the repo; everything else the work produces leaves it. A spec, a research note or a
handover records what was true on the day it was written - once the code drifts away from it, a copy
left in the repo poisons the next read of it, so a stale one is worse than none.

- **Working state** - a spec, tickets, a map, a questionnaire, an RFC - lives in `.scratch/` while the
  work is in flight, and `.scratch/` is in the project's `.gitignore`. When the work is done, move
  what is worth keeping to the knowledge base and delete the rest.
- **Research notes**, task docs, handovers and start prompts go straight to the knowledge base, dated.
- The **knowledge base** is wherever the user keeps work knowledge outside code repos - a notes vault,
  a wiki workspace, an issue tracker. Its location is in the user's `CLAUDE.md`; with none named,
  ask before the first write.
- A decision the code still has to honour after the work is done becomes an ADR (`domain-modeling`) -
  the one record that stays.
