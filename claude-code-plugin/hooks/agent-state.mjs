#!/usr/bin/env node
// Vibe Vote agent-state hook. Claude Code runs this on lifecycle events and passes
// the desired state as the first argument ("working" | "awaiting" | "idle"). We
// write it to ~/.vibevote/agent-state.json, which the `vibevote` CLI watches so the
// game only surfaces while your agent is actually working.
//
// COMPLIANCE: observe-only. We record the *fact* of a lifecycle event (timing
// only); we never read the prompt, the agent's output, model traffic, tokens, or
// auth, and we never block (always exit 0). The stdin payload is intentionally
// ignored.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const state = process.argv[2] || "idle";
const dir = path.join(os.homedir(), ".vibevote");

try {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, "agent-state.json"),
    JSON.stringify({ state, at: Date.now() })
  );
} catch {
  // Never let a write failure interfere with the agent.
}

process.exit(0);
