#!/bin/sh
P=/Applications/Blender.app/Contents/Resources/5.3/python/bin/python3.13
exec "$P" -I "$(dirname "$0")/grade.py" "$@"
