#!/bin/bash
# deliver/walkthrough: the built page, its data and the double-click starter, as real files
set -e
cd "$(dirname "$0")/.."
export PATH=/opt/homebrew/bin:$PATH
OUT=deliver/walkthrough
[ "$1" = --no-build ] || node web/build.mjs
mkdir -p $OUT/site/data
rsync -aL --delete --exclude='*.map' --exclude='/data' --exclude='.DS_Store' web/dist/ $OUT/site/
rsync -aL --delete --exclude='.DS_Store' web/data/ $OUT/site/data/
rsync -aL --delete web/start/server/ $OUT/server/
cp web/start/start.command $OUT/start.command
chmod +x $OUT/start.command
find $OUT/site -type f -print0 | xargs -0 stat -f '%z %N' | awk '{s+=$1; if ($1>m) {m=$1; n=$2}} END {printf "%.1f MB in all, largest file %.1f MB (%s)\n", s/1e6, m/1e6, n}'
