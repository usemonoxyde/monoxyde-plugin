#!/usr/bin/env bash
# Builds dist/monoxyde-openai.zip for the OpenAI plugin portal (platform.openai.com/plugins):
# the Codex-format manifest, its MCP config, the skills and the icons. Nothing else goes in.
set -euo pipefail
cd "$(dirname "$0")/.."

out=dist/monoxyde-openai.zip
files=(.codex-plugin/plugin.json .mcp.json skills assets/logo.png assets/icon.png)

if grep -rl SUPPORT_CONTACT_TBD "${files[@]}" >/dev/null; then
  echo "warning: SUPPORT_CONTACT_TBD is still in: $(grep -rl SUPPORT_CONTACT_TBD "${files[@]}" | tr '\n' ' ')" >&2
fi

mkdir -p dist
rm -f "$out"
zip -qrX "$out" "${files[@]}" -x '*.DS_Store'
unzip -l "$out"
