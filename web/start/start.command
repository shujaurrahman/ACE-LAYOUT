#!/bin/bash
# ACE Insurance office, 3D walkthrough.
# Double-click to start. Everything runs on this Mac; nothing is sent to the internet.
cd "$(dirname "$0")" || exit 1
clear
echo
echo "  ACE INSURANCE office, 3D walkthrough"
echo

if [ ! -f site/index.html ]; then
  echo "  The folder \"site\" is missing. Keep it beside this file."; read -r -p "  Press Return to close. "; exit 1
fi

# A browser cannot open these files directly, so a small file server runs while this window is open.
# macOS brings Ruby; Python and Node are used if they are really installed.
if command -v python3 >/dev/null && { [ "$(command -v python3)" != /usr/bin/python3 ] || xcode-select -p >/dev/null 2>&1; }; then RUN=(python3 -I server/serve.py)
elif command -v node >/dev/null; then RUN=(node server/serve.mjs)
elif command -v ruby >/dev/null && ruby -e 'require "webrick"' 2>/dev/null; then RUN=(ruby server/serve.rb)
else
  echo "  This Mac has neither Python, Node nor Ruby. Install Node from nodejs.org and start again."; read -r -p "  Press Return to close. "; exit 1
fi
[ -n "$ACE_SERVER" ] && RUN=($ACE_SERVER)          # for tests

PORT=8100
while lsof -nP -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; do PORT=$((PORT + 1)); done
URL="http://localhost:$PORT/"
"${RUN[@]}" site "$PORT" >/dev/null 2>&1 &
SERVER=$!
TMP=$(mktemp -d "${TMPDIR:-/tmp}/ace-walkthrough.XXXXXX")
BROWSER=
stop() {
  trap - EXIT INT TERM HUP
  kill "$SERVER" 2>/dev/null
  [ -n "$BROWSER" ] && kill "$BROWSER" 2>/dev/null && sleep 1
  case "$TMP" in */ace-walkthrough.*) rm -rf "$TMP" ;; esac
  exit 0
}
trap stop EXIT INT TERM HUP

for _ in $(seq 50); do curl -s -o /dev/null "$URL" && break; sleep .1; done
if ! curl -s -o /dev/null "$URL"; then echo "  The file server did not start."; read -r -p "  Press Return to close. "; exit 1; fi

# Chrome gets a window of its own with an empty profile: no extensions, and 3D graphics work
# even if the Chrome that is already open has switched them off after a crash.
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$CHROME" ] || CHROME="$HOME$CHROME"
if [ "$ACE_OPEN" = 0 ]; then :
elif [ -x "$CHROME" ]; then
  "$CHROME" --user-data-dir="$TMP" --no-first-run --no-default-browser-check --window-size=1600,1000 --app="$URL" >/dev/null 2>&1 &
  BROWSER=$!
else
  echo "  Google Chrome was not found, so your standard browser opens it."
  open "$URL"
fi

echo "  Running at $URL (this Mac only)"
echo
echo "  Walk   W A S D or arrow keys, drag to look, click the floor to go there"
echo "  Tour   T        Plan   M        All keys   H"
echo
echo "  To stop, close this window."
wait "$SERVER"
