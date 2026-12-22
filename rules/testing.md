# Testing Requirements

A change in behaviour ships with a test that failed before it and passes after, both seen in a real
run. Before writing tests, load the `tdd` skill: seams, the loop, coverage.

## Check once, where it counts

Run the tests for what changed once per change (red and green are two different checks) and the full
suite once at the end; an edit after a run makes its result stale. Benchmarks, old-versus-new
comparisons and re-runs of passing tests wait for my word. A bug that is hard to reproduce, a risky
change (a migration, a live system) or a loaded skill that asks for more gets as much checking as it
needs. This limits test runs, not `/code-review`.

## Never buy green

- Do not delete, skip, disable, weaken or narrow a test to make a task pass. A test that is genuinely
  wrong is fixed as its own change, with the reason stated. The same holds for every other gate (CI
  step, lint rule, hook, guard pattern, threshold): never edited in the change it judges.
- A flaky test is diagnosed to its root cause; a sleep, a retry or a skip is the same weakening. Root
  cause not found → report it and leave the call to me.
- Expected values come from an independent source (a known literal, a worked example, the spec),
  never recomputed the way the code does it.

## A green check must run what production runs

Before trusting a pass, name the difference between where it ran and where the code will run:

- **Environment**: timezone, locale, filesystem case sensitivity, OS.
- **Invocation**: the exact command the CI job builds, including arguments a wrapper injects.
- **Ambient state**: caches, global packages, credentials in a user profile.
- **Data source**: a mirror or proxy may answer "nothing found" where it should answer "cannot tell".

When a check cannot run where it matters, say what remains unverified.

## Walkthroughs are the agent's, not the user's

The agent clicks through a finished app itself, on a test account, with screenshots and a pass/fail
per step; a fresh subagent in the end user's role judges the screenshots. The user gets one page: 5-8
key screenshots with a sentence each, plus the items only they decide. Never a list of scenarios to
click through.

## A new gate starts in observe mode

A gate that blocks (hook, guard pattern, CI check) first logs what it would have blocked. It enforces
once the false-alarm count is known, and it keeps an exit: a blocked step proceeds with a stated reason.

## When it fails

- A fix that works is not a diagnosis. Before stating a cause, reproduce it in isolation; if it does
  not fail on demand, it goes on the record as a workaround.
- Still red after three fix rounds: stop and report what was tried and the current failure.
