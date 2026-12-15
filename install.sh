#!/usr/bin/env bash
# Install taste-finder and the design skills it works with.
# Any arguments are passed through to `npx skills add`, e.g.:
#   ./install.sh -g                       # global install, all detected agents
#   ./install.sh -g -a claude-code codex  # global, specific agents
#   curl -fsSL https://raw.githubusercontent.com/Zedonkay/taste-finder/main/install.sh | bash -s -- -g
set -euo pipefail

add() { echo "==> $*"; npx -y skills add "$@" -y "${ARGS[@]}"; }
ARGS=("$@")

add Zedonkay/taste-finder
add pbakaus/impeccable
add Leonxlnx/taste-skill --skill design-taste-frontend
add emilkowalski/skills --skill emil-design-eng animate review-animations improve-animations find-animation-opportunities fix-layout-shift mobile-native

cat <<'EOF'

Done. Optional MCP servers (add them in your agent's config):
  Playwright (screenshots, local testing):  npx -y @playwright/mcp@latest --headless
  Figma (remote, OAuth):                    https://mcp.figma.com/mcp
EOF
