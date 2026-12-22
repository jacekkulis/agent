# Git Workflow

## Sync with the remote

Several people commit to the same branches, so divergence is caught at
`git fetch`, where it costs a look, not at push, where it costs a merge.

- Fetch and compare the branch with its upstream (`git rev-list --left-right --count HEAD...@{u}`):
  at session start, before planning a change, and before handing over for commit.
- Report incoming commits and name those that touch files of the current or planned change.
- Integrating them (pull/rebase) rewrites the working tree: propose it, it runs on the user's word.
- No upstream or no network: say so in one line and continue.

## Commit Message Format

Conventional commits: `<type>: <description>`, then an optional body.

No attribution in commits or PRs: no Co-Authored-By trailer, no "Generated with" line, no mention of
Claude Code or any model. `~/.claude/settings.json` sets `attribution` to empty strings so the harness
adds none either.

## Worktrees

One task = one worktree = one agent session. The primary checkout stays on the main branch and is the
integration point, not a scratchpad. Nothing auto-merges: the diff is reviewed, then merged, then the
worktree is removed. Before creating or working in one, load the `worktrees` skill - a fresh worktree
lacks every gitignored file and needs bootstrapping.

Say when you create a worktree, and name its folder (not only the branch) in every report of work
done there. The user looks in the primary checkout by default.

## Feature Implementation Workflow

Goal: a change I can review and commit without redoing any of it. Done when:

- the plan was agreed before code (`CLAUDE.md` §1) and tests follow `rules/testing.md`;
- `/code-review` ran on the finished diff and CRITICAL and HIGH findings are fixed, MEDIUM ones where
  possible. Two rounds at most: the second only when the fixes changed behaviour beyond the findings;
  after small fixes the tests are enough. Still CRITICAL or HIGH after the second → report it;
- the docs staleness check ran and the claims this change falsified are fixed, nothing more
  (`rules/documentation.md`; `docs:` commit type, or folded into the feature commit);
- a detailed conventional-commit message is proposed. I review and commit myself - run commit only
  when I explicitly ask for it, never push.
