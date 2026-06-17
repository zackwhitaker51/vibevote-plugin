# Vibe Vote, Claude Code plugin

**A would-you-rather in your dead air.** While Claude Code is working, this plugin
lets the [`vibevote`](../cli) CLI (running in a side pane) pop a one-tap
would-you-rather, only while the agent is actually busy. Vote, see where you stand
with the crowd, build a streak. [vibevote.ai](https://vibevote.ai)

## Why a plugin + a CLI (the architecture)

Claude Code owns its terminal, so a third party cannot render an interactive vote
*inside* the session (and shouldn't, it would collide with Claude's own prompts).
So Vibe Vote splits into two cooperating pieces that talk through one small file:

```
Claude Code  ──hooks──▶  ~/.vibevote/agent-state.json  ◀──watches──  vibevote CLI
(this plugin)            { state: working|awaiting|idle }            (your side pane)
```

- **This plugin** registers lifecycle **hooks**: `UserPromptSubmit` / `PreToolUse`
  → `working`, `Notification` → `awaiting`, `Stop` → `idle`. Each runs
  `hooks/agent-state.mjs`, which writes the state to `~/.vibevote/agent-state.json`.
- **The `vibevote` CLI** (a separate npm package) watches that file and surfaces a
  vote **only when the state is `working`** (real dead-air gating), standing down
  when Claude needs you. Run it in a split pane next to Claude Code.

This is the same observe-only posture as the rest of Vibe Vote: hooks record the
*timing* of lifecycle events, never the prompt, the agent's output, model traffic,
tokens, or auth, and they never block (always exit 0).

## Install

```
# 1. Add this repo as a plugin marketplace, then install the plugin
/plugin marketplace add zackwhitaker51/vibevote
/plugin install vibevote@vibevote

# 2. In a SECOND terminal pane, run the game
npx vibevote
```

The CLI plays standalone too (`npx vibevote --solo`); the plugin is what makes it
appear only in the dead air.

## Optional: spinner teaser

Claude Code only lets *you* set spinner verbs (a plugin can't). If you want a
nudge in the spinner while Claude works, add to your `~/.claude/settings.json`:

```json
{ "spinnerVerbs": { "mode": "append", "verbs": ["…vibe voting", "…would you rather"] } }
```

## Commands

- `/vibevote:play`, prints how to start the game in a side pane.

## What it does NOT do

- It does not render the vote inside Claude's terminal (not possible/compliant);
  the CLI is the surface.
- It does not read or modify anything Claude says or does; hooks only see event
  timing and write a tiny state file.
- It does not detect "generating this exact token", granularity is per-turn
  (`working` from prompt/tool start, `idle` on stop), which is all the wait-state
  game needs.

## Files

```
claude-code-plugin/
├── .claude-plugin/plugin.json   # manifest
├── hooks/hooks.json             # lifecycle hooks -> agent-state.mjs
├── hooks/agent-state.mjs        # writes ~/.vibevote/agent-state.json
├── skills/play/SKILL.md         # /vibevote:play command
└── README.md
```

The marketplace manifest is at the repo root: `.claude-plugin/marketplace.json`.
