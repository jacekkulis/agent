---
name: coordination
description: Running other sessions as the top session, a coordinator or an orchestrator - routing reports, relaying the user's decisions, the needs-you view, launching and closing sessions, night loops. Use when the session is the top one, is named "Coordinator" or "Orchestrator", or before launching or closing another session.
---

# Coordination

The part of the session model only sessions that run other sessions need. The model itself, the
reporting chain and what a relayed choice is worth are in `rules/sessions.md`.

## Role

- The main session of a task marks its workspace: the name starts with "Orchestrator: " or
  "Coordinator: ".
- A coordinator routes and tracks. Hands-on work (click-throughs, builds, research), in its own
  context or through subagents, goes to a session under it.
- The roster (who sits under whom) lives in one doc. A coordinator telling a
  session it now sits under it relays the user's decision and needs no fresh confirmation.

## Decisions

The user decides in the top session, by clicking. It asks there (what, why, two options,
recommendation first) and relays the choice with the question and answer quoted, or marks it in the
other session's open question. It never answers a permission prompt.

A cheaply undone decision is not asked: the coordinator or the top session takes it on the recommendation, relays
it marked as taken that way, and tells the user in one line how to reverse it. Writes wait for the go.

## Launching a session

- Check the account in the new session's status line before handing it work.
- Its start prompt lists the sessions whose work it needs and the ones that need its work. Whoever
  launches it fills the list and adds the new session to the lists of those it touches. The
  coordinator checks the lists when it routes a report.

## Needs-you view

Each coordinator keeps one live file of what waits on the user in its area (when, what, in which
session to answer; plus a short "in progress, nothing from you" list), open in a markdown panel and
updated on every report. The file's path is in the coordinator's start prompt. Every reply, also one
answering another session, ends with one line: `Needs you: N · most urgent: … (due)` or
`Needs you: nothing`.

A report that needs no decision from the user is taken in silently: update the view and say nothing until a decision is needed or the user asks.

## Closing a session

The coordinator closes the session, not the user, and only on the user's own message naming that
session; a session reporting itself finished is not that word. A denied close ends the attempt: the
user gets the ready command.

## Free capacity

When tokens are free and the user is about to step away, the top session plans ahead instead of letting
sessions idle:

- **Plan:** list the open tasks that can move without a new decision from the user.
- **Ask once:** collect up front the decisions those tasks would stop on, each short enough to answer
  from the phone, recommendation first. Always include how many sessions at once (usage left) and
  whether to stop at a set hour. A loop that will write (a repo, a vault note, a live system) needs
  the user's own word in its own session before the user leaves: a relayed go is blocked by
  the permission classifier. List those sessions with the one sentence to type in each.
- **Launch:** each coordinator starts the tasks as loops under the night rules (reading public pages
  only, nothing sent, no commits), each with a done criterion and a summary at the end.
  A loop is done when its done criterion is checked, not when a turn ends in text; "too hard",
  "needs a decision" or "out of time" go into the summary as an open item with what was tried.
  A loop that reads a source keeps where it stopped and starts there next run; a read that failed is
  reported as unreadable, never as nothing new.

A decision that comes up during a loop goes into the needs-you view and a push, never into a
blocking wait.
