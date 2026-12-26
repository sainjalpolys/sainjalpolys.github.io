#!/usr/bin/env bash
# Builds _site/: each portfolio-vN branch at _site/vN/, the default version also at _site/,
# and a version dropdown on every page.
set -euo pipefail

default=$(tr -d '[:space:]' < default-version)
rm -rf _site && mkdir _site

versions=()
for ref in $(git for-each-ref --format='%(refname:short)' 'refs/remotes/origin/portfolio-v*' | sort -V); do
  v=${ref#origin/portfolio-}
  versions+=("$v")
  mkdir "_site/$v"
  git archive "$ref" | tar -x -C "_site/$v"
done

if [ ! -d "_site/$default" ]; then
  echo "default-version is '$default' but there is no portfolio-$default branch" >&2
  exit 1
fi
cp -r "_site/$default/." _site/

list=$(printf '"%s",' "${versions[@]}")
{
  echo "var PORTFOLIO_VERSIONS = [${list%,}], PORTFOLIO_DEFAULT = \"$default\";"
  cat version-switcher.js
} > _site/version-switcher.js
sed -i 's#</body>#<script src="/version-switcher.js" defer></script></body>#' _site/index.html _site/v*/index.html

# Browsers keep each file for 10 minutes on its own, so a new page could meet an old stylesheet or script.
# Stamping every local .css/.js link with this deploy keeps them together.
stamp=${GITHUB_RUN_ID:-$(date +%s)}
find _site -name '*.html' -exec sed -i -E \
  's#(href|src)="((/|\.\./)?[A-Za-z0-9_][A-Za-z0-9_./-]*\.(css|js))"#\1="\2?v='"$stamp"'"#g' {} +

echo "Published: ${versions[*]} · default at /: $default"
