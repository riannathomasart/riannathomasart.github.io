#!/bin/bash
# Previews the site at http://localhost:8000, rebuilding whenever a file is
# saved. Stop it with Ctrl+C. Run from anywhere:
#
#   tools/preview.sh
#
# Needs Homebrew's Ruby and Jekyll 3.10 (the version GitHub Pages uses). To
# set them up on a new Mac:
#
#   brew install ruby
#   SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk \
#     /opt/homebrew/opt/ruby/bin/gem install --no-document jekyll -v 3.10.0
#   /opt/homebrew/opt/ruby/bin/gem install --no-document webrick csv base64 bigdecimal logger kramdown-parser-gfm
#
# SDKROOT works around this Mac's compiler not yet matching the newest SDK;
# pick whichever older SDK is in that folder.

set -e
cd "$(dirname "$0")/.."
RUBY_BIN=/opt/homebrew/opt/ruby/bin
GEM_BIN="$("$RUBY_BIN/gem" env gemdir)/bin"
exec "$GEM_BIN/jekyll" serve --host 127.0.0.1 --port 8000 "$@"
