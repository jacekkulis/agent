# Orchestration & Primitives

## Where does this go

Match a new entity to one category; if it fits two, pick the one higher on this list (less power,
less upkeep).

1. **Tool** - deterministic, a single contract, no reasoning: call → result.
2. **Skill** - reusable knowledge or procedure, loaded on demand by its `description`. It is
   independent: one that relies on the state of another skill or hook is a Workflow step.
3. **Workflow** - a pipeline with a journal: evidence of the run, resume after interruption.
4. **Agent** - parallel search or context isolation.

Before writing a skill, agent or command, check whether the harness or a plugin already has it.
Custom only when genuinely better or domain-specific.

## Working outside the session

- **External systems through scripts first** - reach an external API with a
  script or the project's tool that reads its credential at runtime (`security.md` → Secrets in the
  agent's own commands). An MCP server or connector is for a system with no API or script route, or
  for interactive exploration that does not draw on that system's usage or rate limits.
- **Fewest actions for the client** - work the client performs comes down to one installable thing or
  one link, and the tool does the rest; step-by-step text is the last resort. A bulk task that would
  cost a click per record takes its selection from a rule (filtered view, segment) or one bulk action.

## Subagents and parallel sessions

- **Never the same files in parallel.** Partition the work by file, keep it in one loop, or isolate
  via worktree (`isolation: "worktree"`).
- **Stop only your own processes**: record the PID or port at start, never stop by process name.
- **Briefs name where kept output goes** - a durable folder; the scratchpad is wiped on restart.
- **Fixes go to the agent that built the thing** (`SendMessage` resumes it with its context).
- **Models**: bulk narrow work runs on `haiku` or `sonnet`. `fable` draws from usage credits: single
  planning, synthesis or advice calls, never workers or a whole session.
- **Decision check**: before a set of decisions about an offer, a price or a policy goes into a note
  other notes depend on, and it sets or reverses a choice, `critical-thinking` on `fable` gets the
  text and the notes it touches, without your conclusion, and tries to refute it. Skip it for text
  that only aligns with existing notes. A fix that reverses the user's choice goes back to the user
  as a question.
