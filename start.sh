#!/data/data/com.termux/files/usr/bin/bash
set -e
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Chưa có Node.js. Chạy: pkg update && pkg install nodejs-lts unzip"
  exit 1
fi
mkdir -p data uploads
chmod 700 data uploads
node server.js
