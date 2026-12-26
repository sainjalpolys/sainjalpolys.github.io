#!/usr/bin/env bash
# Builds _site/: each portfolio-vN branch at _site/vN/, the default version also at _site/.
set -euo pipefail

default=$(tr -d '[:space:]' < default-version)
rm -rf _site && mkdir _site

for ref in $(git for-each-ref --format='%(refname:short)' 'refs/remotes/origin/portfolio-v*'); do
  v=${ref#origin/portfolio-}
  mkdir "_site/$v"
  git archive "$ref" | tar -x -C "_site/$v"
done

if [ ! -d "_site/$default" ]; then
  echo "default-version is '$default' but there is no portfolio-$default branch" >&2
  exit 1
fi
cp -r "_site/$default/." _site/

echo "Published: $(cd _site && ls -d v*/ | tr -d / | tr '\n' ' ')· default at /: $default"
