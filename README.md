# Vibe Vote, Claude Code plugin

**A would-you-rather in your dead air.** While Claude Code is working, this plugin
detects the wait (via hooks) and lets you play a one-tap would-you-rather on the
spiciest takes in sports, reality TV, music, and movies in a side terminal pane.
See how vibe coders really voted, build a streak. [vibevote.ai](https://vibevote.ai)

Observe-only: the hooks record only the agent's working/idle timing (never your
prompts, output, tokens, or auth), and the game runs in its own pane, so it never
touches or blocks your session.

## Install

```
/plugin marketplace add zackwhitaker51/vibevote-plugin
/plugin install vibevote@vibevote
```

That's `plugin-name@marketplace-name` (both are `vibevote`).

## Play

Split your terminal (or open a second pane) and run:

```
npx vibevote
```

With this plugin installed, a vote only appears while Claude is actually working
(the hooks write `~/.vibevote/agent-state.json`; the CLI watches it). Without the
plugin, `npx vibevote --solo` plays anytime.

The CLI is published on npm as [`vibevote`](https://www.npmjs.com/package/vibevote).
No sign-up needed to start.

## What's in here

- `.claude-plugin/marketplace.json`, the marketplace manifest Claude Code reads.
- `claude-code-plugin/`, the plugin itself: `plugin.json`, `hooks/` (working/idle
  detection), and the `skills/play` how-to-play skill.
