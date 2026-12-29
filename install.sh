#!/usr/bin/env bash
# Link Sightline's skills and agent into Claude Code (~/.claude). Idempotent; re-run after pulling.
# Use this instead of the plugin install if you want to edit the skills in place.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILLS_DIR="${HOME}/.claude/skills"
AGENTS_DIR="${HOME}/.claude/agents"
mkdir -p "$SKILLS_DIR" "$AGENTS_DIR"

for s in ui-design ui-web ui-mobile product-video; do
  ln -sfn "$ROOT/skills/$s" "$SKILLS_DIR/$s"
  echo "linked skill $s"
done
cp "$ROOT/agents/ui-reviewer.md" "$AGENTS_DIR/ui-reviewer.md"
echo "installed agent ui-reviewer"

# Optional extras, only if present on this machine.
if [ -d "$HOME/.dsh/skills" ]; then
  for s in ui-design ui-web ui-mobile product-video; do ln -sfn "$ROOT/skills/$s" "$HOME/.dsh/skills/$s"; done
  echo "linked skills into ~/.dsh"
fi
if [ -d "$ROOT/vendor-skills/accesslint/accessibility-inspect" ]; then
  ln -sfn "$ROOT/vendor-skills/accesslint/accessibility-inspect" "$SKILLS_DIR/accessibility-inspect"
  echo "linked accessibility-inspect"
fi

[ -f "$ROOT/skills/ui-design/taste.md" ] || echo "Tip: cp skills/ui-design/taste.example.md skills/ui-design/taste.md and keep it current."
echo "Done. Start a new Claude Code session to load the skills."
