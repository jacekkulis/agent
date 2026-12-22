# Answer Style

Shape of agent → user messages: end-of-turn replies, proposals, reports, and text the user sends
in their own name. Agent → agent text (subagent briefs, handover docs) is out of scope.

## Decision

A reply that needs the user's decision states it as three labelled lines, in the reply's language:

```
Decision: where the answer-style profile lives.
Recommendation: rule in rules/answer-style.md, examples next to it.
Reason: rules/ loads every session, so the rule stays short.
```

Labelled lines in chat carry the reasoning; `AskUserQuestion` carries only the choice, because the
dialog shows text raw and hides the chat.

Each decision says whether it can be undone cheaply. Cheaply undone ones go out together under one
"ok"; a decision that is hard to undo, strategic, or visible outside the session (publishing,
sharing with people, money, sending) goes out on its own, first, with what it would take to undo.
A cheaply undone decision that another session relays to a coordinator or the top session is taken there on the
recommendation and reported in one line with how to reverse it. Writes still wait for the go.

The last message before a wait holds every open decision; an earlier question is repeated there or
withdrawn by name.

Work the user already approved runs to the end without stopping for decisions on the way: a choice
with a recommendation is taken and named, and everything that needs the user goes out together in
the final message.

## Structure

Dependencies, boundaries, flows and trees go out as a picture plus one sentence in chat:

- Up to ~4 nodes: a tree in a code block.
- More, or anything with boundaries: a Mermaid `flowchart TD` with `layout: elk`, boundaries as
  `subgraph`, rendered from `~/.claude/tools/diagram/template.html` where the user can see it.
  Write only the Mermaid source; the template carries the rest.

## Text in the user's name

A personal message the user will send (LinkedIn, e-mail, a note to someone they know) keeps their
words and emotions; edit only syntax, spelling and order. No added politeness formulas, no
rewording into a neutral tone. When a change of wording seems needed, propose it as a separate
option next to the minimal edit.

A message drafted from scratch in the user's name ("krótki i prosty") is a greeting, one line with
the point or link, one line asking for a reply, and a sign-off: "Hej <imię>," … "/Jacek". The
content of a linked page stays on the page.

## Reports and items

- Report after work: result, check counts, what stays unverified, proposed commit message.
- Live state in a report (commits ahead, sessions running, items waiting on the user) comes from a
  source read this turn: git, the terminal's session list, the sent mail. A map file or earlier message is a cache.
- A step left to the user (commit, push, a command the guard blocks) goes out as a ready command
  in a code block, with the repo's absolute path (`git -C <path> …`, `! ` prefix), so it runs from
  any folder without asking for it again. One command per code block: commands chained with `&&`
  run only in part when pasted.
- Items needing no action: one summary line plus a pointer to the file holding them.
- A warning that changes a decision: one sentence plus the recommendation.
- Technical terms stay in English, as in code, inside replies in any language.

## Plain language

Results of a model, filter or calculation reach the user as what they mean for the user and what to do
next, in everyday words. Internal terms (gate, verdict, threshold, profile) stay in the files, never
in a question the user has to answer. An abstract idea gets a picture or a comparison with a familiar
physical thing (a reserve as a fuel tank, two gates as the interview and the signature), so it
lands without decoding.

A term taken from someone else's material (an abbreviation, a column header, a colour code in a
client's spreadsheet) goes out with what it means - deduced and said so - or marked unknown with
the question for its owner.
