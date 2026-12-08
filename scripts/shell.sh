#!/usr/bin/env bash

set -euo pipefail

if [[ $# -gt 1 ]]; then
  echo "Usage: $0 [-c|--container]" >&2
  exit 1
fi

if [[ -n ${GUIX_ENVIRONMENT:-} ]]; then
  echo "A Guix shell is already active." >&2
  exit 1
fi

root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
cd -- "$root"

options=()
if [[ $# -eq 1 ]]; then
  case "$1" in
    -c|--container)
      options+=(--container --network --emulate-fhs --writable-root)
      ;;
    *)
      echo "Usage: $0 [-c|--container]" >&2
      exit 1
      ;;
  esac
fi

exec guix time-machine --channels="$root/channels.scm" -- shell \
  --manifest="$root/manifest.scm" \
  "${options[@]}" \
  -- bash
