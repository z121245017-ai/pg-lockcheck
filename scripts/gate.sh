set -euo pipefail
cd "$(dirname "$0")/.."
source scripts/env.sh
moon fmt --check
moon check
moon test
moon test --target js
moon test --target wasm-gc
