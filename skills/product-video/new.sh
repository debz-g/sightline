#!/usr/bin/env bash
# Copies the video kit into a project: bash new.sh /path/to/project/tools/video
set -euo pipefail
kit="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/kit"; to="${1:?Give the folder to create, for example ~/app/tools/video}"
[ -e "$to" ] && { echo "$to already exists. Nothing was changed."; exit 1; }
for tool in node ffmpeg ffprobe; do command -v "$tool" >/dev/null || { echo "Install $tool first."; exit 1; }; done
mkdir -p "$to"; (cd "$kit" && tar --exclude node_modules --exclude out --exclude '*.wav' --exclude '*.m4a' -cf - .) | tar -xf - -C "$to"
cd "$to"; npm ci --no-audit --no-fund --loglevel=error; npm run -s sound; npm run -s typecheck; echo "Ready in $to. Check it with: npm run stills -- /tmp/stills 1 4 8"
