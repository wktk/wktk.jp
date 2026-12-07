#!/bin/bash
# Hugo の公式リリースを取得し、同じリリースのチェックサムと照合してから PATH に加える
set -euo pipefail

HUGO_VERSION=0.171.1

archive="hugo_${HUGO_VERSION}_linux-amd64.tar.gz"
base="https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}"
dir="${RUNNER_TEMP}/hugo"

mkdir -p "$dir"
cd "$dir"
curl -fsSLO "${base}/${archive}"
curl -fsSL "${base}/hugo_${HUGO_VERSION}_checksums.txt" | awk -v f="$archive" '$2 == f' > checksum.txt
sha256sum -c checksum.txt
tar -xzf "$archive" hugo
echo "$dir" >> "$GITHUB_PATH"
