#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .tools
curl -fsSL https://cli.moonbitlang.com/install/unix.sh -o .tools/install-official.sh
python3 - <<'INSTALL_PATCH'
from pathlib import Path
source=Path('.tools/install-official.sh').read_text()
assert 'moonbit_dest=$HOME/moonbit.tar.gz' in source and 'tildify()' in source, 'Official installer changed; review it before proceeding.'
source=source.replace('moonbit_dest=$HOME/moonbit.tar.gz','moonbit_dest=$moon_home/moonbit.tar.gz')
source=source[:source.index('tildify()')]+'\n"$exe" version --all\n'
Path('.tools/install-local.sh').write_text(source)
INSTALL_PATCH
MOON_HOME="$PWD/.tools/moon" bash .tools/install-local.sh
