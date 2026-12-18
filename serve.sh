#!/bin/sh
# 本地预览 Wiki：sh serve.sh [端口]
PORT=${1:-8080}
cd "$(dirname "$0")" || exit 1
echo "Wiki: http://127.0.0.1:$PORT/"
exec python3 -m http.server "$PORT" --bind 0.0.0.0
