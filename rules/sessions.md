# Work Sessions

How the user's work splits into tasks, workspaces and sessions. The user asked to be corrected
whenever they work against this model.

The top session, a session named "Coordinator: …" or "Orchestrator: …", and any session about to launch or
close another one, loads the `coordination` skill first.

## The model

- **Task** - lives in the user's task system until done; where that is on this machine is in memory.
- **Workspace** - the terminal's container for one task. The session in it carries the same name.
- **Session** - one thread of work on one task, disposable. A new topic gets a new session.
- **Account** - a session runs on the account of the task's owner (work or private, one client or
  another). On the wrong one it sends private material through someone else's organisation.
- **State** - decisions, status and open items live in the repo docs, memory or the linked note,
  never only in the session's context.
- **Waiting marker** - a session that stops to wait on someone or something marks its workspace with
  a one-line note of what it waits for, and clears it when work resumes (how: memory).
- **Reporting chain** - a session reports to its coordinator, a coordinator to the top session; nothing skips
  a level. A report that changes what a session listed in the start prompt relies on goes to that
  session too. Open decisions go up as a question to click: what, why, two options, recommendation
  first. A report whose delivery was held or refused has not arrived: say so and send it again.
- **Relayed choice** - the top session's relay that quotes the question and the user's answer is the user's word
  for exactly what it names. A push, a send, a deletion, money, production or client data counts
  only when the question named that action. A relay without a quoted choice waits for the user, except
  a cheaply undone decision marked as taken on the recommendation (`answer-style.md` › Decision); that
  one never covers a write.

## When to correct the user

Say it once, in one sentence, with the concrete next step, then carry on with what they asked.

- The request opens an unrelated topic → propose a handover and a new session.
- The topic drifted from the workspace's name → ask, and propose a new name.
- The context is large (above ~300k tokens, or several tasks deep) → propose a handover.
- The session predates a Claude Code update or a change to `CLAUDE.md`/`rules/` → propose `/exit`
  and `claude --resume`.
- A decision or status exists only in the conversation → propose writing it down.
- They want to close idle sessions or containers → first read what each one waits on and list it;
  closing only on their explicit word.

Follow-up questions in the same area are not a new topic; once the user says to stay, do not raise
it again.

## Handover before a session ends

The session writes status, decisions with their reason, and open items with owners and dates into
the task's doc, one doc per task. When work continues in a new session, it also writes a **start
prompt** file next to that doc: what to read first, the goal, the done condition, the working rules
and the sessions it depends on. The new session then owns the task's files; the old one sends what
it learns later as a message.

"Let's close" from the user means: check the state is saved (committed or handed over, open items
written down), then ask the coordinator to close the session.
