#!/usr/bin/env bash
set -euo pipefail

# Manually update Casks/seek.rb in amboorg/homebrew-tap from a GitHub release.
# Usage:
#   ./scripts/update-homebrew-cask.sh [tag] [--dry-run]
# Examples:
#   ./scripts/update-homebrew-cask.sh
#   ./scripts/update-homebrew-cask.sh v1.1.11
#   ./scripts/update-homebrew-cask.sh v1.1.11 --dry-run

SOURCE_REPO="amboorg/seek-macos"
TAP_REPO="amboorg/homebrew-tap"
CASK_PATH="Casks/seek.rb"
TAG=""
DRY_RUN=0

for arg in "$@"; do
  case "${arg}" in
    --dry-run) DRY_RUN=1 ;;
    -h|--help)
      sed -n '3,10p' "$0"
      exit 0
      ;;
    *)
      if [ -z "${TAG}" ]; then
        TAG="${arg}"
      else
        echo "Unexpected argument: ${arg}" >&2
        exit 1
      fi
      ;;
  esac
done

for cmd in gh git ruby; do
  if ! command -v "${cmd}" >/dev/null 2>&1; then
    echo "Missing required command: ${cmd}" >&2
    exit 1
  fi
done

if [ -z "${TAG}" ]; then
  TAG="$(gh release view --repo "${SOURCE_REPO}" --json tagName --jq '.tagName')"
fi

VERSION="${TAG#v}"
ASSET="Seek-${VERSION}-universal.zip"
TMPDIR="$(mktemp -d)"
trap 'rm -rf "${TMPDIR}"' EXIT

echo "Downloading ${ASSET} from ${SOURCE_REPO} (${TAG})..."
gh release download "${TAG}" \
  --repo "${SOURCE_REPO}" \
  --pattern "${ASSET}" \
  --dir "${TMPDIR}" \
  --clobber

if command -v sha256sum >/dev/null 2>&1; then
  SHA256="$(sha256sum "${TMPDIR}/${ASSET}" | awk '{print $1}')"
else
  SHA256="$(shasum -a 256 "${TMPDIR}/${ASSET}" | awk '{print $1}')"
fi

if gh release download "${TAG}" --repo "${SOURCE_REPO}" --pattern "SHA256SUMS.txt" --dir "${TMPDIR}" --clobber 2>/dev/null; then
  EXPECTED="$(awk -v asset="${ASSET}" '$2 == asset {print $1}' "${TMPDIR}/SHA256SUMS.txt" | head -n 1)"
  if [ -n "${EXPECTED}" ] && [ "${EXPECTED}" != "${SHA256}" ]; then
    echo "SHA256 mismatch: computed=${SHA256}, SHA256SUMS.txt=${EXPECTED}" >&2
    exit 1
  fi
fi

echo "Resolved version=${VERSION} sha256=${SHA256}"

TAP_DIR="${TMPDIR}/homebrew-tap"
gh repo clone "${TAP_REPO}" "${TAP_DIR}" -- --depth 1

VERSION="${VERSION}" SHA256="${SHA256}" CASK_FILE="${TAP_DIR}/${CASK_PATH}" ruby -e '
  path = ENV.fetch("CASK_FILE")
  version = ENV.fetch("VERSION")
  sha256 = ENV.fetch("SHA256")
  content = File.read(path)
  updated = content
    .sub(/^(\s*version\s+)"[^"]*"/, "\\1\"#{version}\"")
    .sub(/^(\s*sha256\s+)"[0-9a-f]{64}"/, "\\1\"#{sha256}\"")
  abort "Failed to update version line in #{path}" unless updated.match?(/^\s*version\s+"#{Regexp.escape(version)}"$/)
  abort "Failed to update sha256 line in #{path}" unless updated.match?(/^\s*sha256\s+"#{sha256}"$/)
  File.write(path, updated)
'

ruby -c "${TAP_DIR}/${CASK_PATH}"

cd "${TAP_DIR}"
if git diff --quiet -- "${CASK_PATH}"; then
  echo "${CASK_PATH} is already up to date at version ${VERSION}."
  exit 0
fi

git diff -- "${CASK_PATH}"

if [ "${DRY_RUN}" -eq 1 ]; then
  echo "Dry run enabled; skipping commit and push."
  exit 0
fi

git config user.name "amboorg"
git config user.email "release@amboorg.dev"
git add "${CASK_PATH}"
git commit -m "seek ${VERSION}"
git push origin main
echo "Updated ${TAP_REPO} to seek ${VERSION}."
