# Coding Style

## Module Design

Prefer **deep modules** (`CLAUDE.md` §5).

- Splitting is justified by a boundary (a distinct responsibility, a hidden decision, a reuse site),
  never by line count. A split that adds interface without hiding anything makes things worse.
- Extract when a helper has its own reason to exist - not to satisfy a size target.
- Organize by feature/domain, not by type.

Size is a **symptom, not a target**: past ~800 lines a file is almost certainly carrying more than
one responsibility - look for the boundary. If you cannot name one, leave it long.

## Language

Everything that ships in the repository is written in English: code comments, doc comments, commit
messages, identifiers, log and exception messages, and the project's own documentation. This holds
whatever language the conversation is in.

The exception is text quoted from elsewhere: localised tool output pasted into a report, a message
from an upstream system, or a domain term that has no English equivalent and is the name the business
actually uses. Quote those verbatim rather than translating them.

When reporting a localised build or test summary, quote the counts rather than the wording.

## Bulk edits

Regex edits across many files on macOS go through `perl -pi -e`, not `sed`: BSD sed has no
alternation and fails silently. After any bulk link rewrite, verify by resolving every link, not by
counting changed files.

## Code Quality

- Guard clauses instead of nesting deeper than 4 levels.
- Every exception is handled or passed on, never swallowed.
