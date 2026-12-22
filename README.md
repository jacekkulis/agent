# agent

**My own layer on top of Claude: it makes the work of an AI agent something you can check.**

> *Slow is smooth, smooth is fast.*

An agent is what you actually talk to: a **model** that thinks, inside a **harness** that gives it tools and context
(the way Matt Pocock's [dictionary](https://www.aihero.dev/ai-coding-dictionary/agent) uses the word).
My model is Opus, Sonnet or Fable, my harness is [Claude Code](https://code.claude.com), and this repo is the layer I add.

![An Anthropic model, Claude Code and this repo form one agent; it reaches the real world through tools, MCP and scripts, and every step is logged so you can see what it did; below it, an Obsidian vault and a GitHub repo hold the knowledge that stays](docs/img/how-it-works.svg)

## Does my computer have to be on?

![On my computer the agent waits when the laptop sleeps; in the cloud it keeps working but does not see my disk](docs/img/where.svg)

Yes, if the agent needs files from your disk; no, if it runs in the cloud. ([phone as remote](https://code.claude.com/docs/en/remote-control), [cloud schedule](https://code.claude.com/docs/en/routines))

```
I want this done every morning, also when my laptop is off: [task].
Tell me where it should run and what it will not see there. Set nothing up yet.
```

## How do two agents work together?

![A writer and a critic pass a draft back and forth, two rounds at most, then you decide](docs/img/loop.svg)

One writes, a fresh one looks for mistakes, and you decide. The limit on rounds keeps them from polishing forever.

```
Write an email telling our customers that prices go up in March. Short, honest, kind.
Let a fresh agent criticise it, two rounds at most. Then show me the email and what is still weak.
```

## Where do I keep passwords and keys?

![The agent gives only the name of a key, the key store adds the key, the service returns the result](docs/img/keys.svg)

Never in the conversation. The agent knows the name of the key, and something else adds the key itself. ([in the cloud](https://code.claude.com/docs/en/cloud-environments#add-network-secrets))

```
I want you to use [service]. Don't ask me for the key here.
Show me where to store it, so that you only ever use its name.
```

## FAQ

**Claude Code is already a harness. Why add your own?**
Think of a capable new hire. Claude Code is the person with a laptop and access; this repo is the onboarding: how I work,
what needs my OK, and which mistakes we have already made.

**Won't Anthropic build this in?**
Some of it, and then I delete my version. This repo should get smaller over time.

**How do you know it works?**
Evals: a few real tasks where the agent once went wrong, run again to see if it now follows the rules. I have not measured
whether I work faster, so I don't claim it.

**Do I need one?**
Not to start with. Write one page of rules, and add the next one when the same mistake comes back.

**I don't use a terminal. Where do I start?**
With [Claude Projects](https://code.claude.com/docs/en/claude-projects): one conversation that hands tasks to several agents in the
cloud and shows you which one is waiting for you. A project belongs to one person, so it is not a shared team space.
I work on my own computer instead, because my rules and safeguards live there.

## For engineers

[`CLAUDE.md`](CLAUDE.md) and [`rules/`](rules) load every session, [`skills/`](skills/README.md) on demand;
[`evals/`](evals) and [`tools/`](tools) hold the tests, hooks and scripts, plain Node with no dependencies.
`/setup-hooks` wires the hooks. The list of shell commands my private guard blocks is left out on purpose.

> The scripts run on your machine with your permissions, so read them first. No warranty: MIT, see [`LICENSE`](LICENSE).

Many skills started from [mattpocock/skills](https://github.com/mattpocock/skills) (MIT); each keeps its attribution, see [`NOTICE`](NOTICE).
