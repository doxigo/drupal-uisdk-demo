#!/bin/sh
set -eu
archive=$(realpath "${1:?Pass the path to uisdk-demo.zip}")
scratch=$(mktemp -d)
server=
cleanup() {
  if [ -n "$server" ]; then kill "$server" 2>/dev/null || true; fi
  chmod -R u+w "$scratch"
  rm -rf "$scratch"
}
trap cleanup EXIT
trap 'exit 1' INT TERM
unzip -q "$archive" -d "$scratch"
cd "$scratch/uisdk-demo"
composer install --no-interaction --no-progress
php vendor/bin/dr install ../recipe --site-name='UI SDK Lab' --no-interaction > "$scratch/install.log" || {
  echo "Drupal could not install the packaged recipe." >&2
  exit 1
}
port=$(php -r '$s=stream_socket_server("tcp://127.0.0.1:0"); echo parse_url("tcp://".stream_socket_get_name($s,false), PHP_URL_PORT);')
php -S "127.0.0.1:$port" -t web "$PWD/web/.ht.router.php" > "$scratch/server.log" 2>&1 &
server=$!
gallery="$PWD/web/themes/contrib/uisdk_lab"
mkdir "$scratch/test-tools"
cd "$scratch/test-tools"
cp "$gallery/package.json" "$gallery/package-lock.json" .
npm ci --ignore-scripts --no-audit --no-fund
NODE_PATH="$PWD/node_modules" LAB_URL="http://127.0.0.1:$port/" node --test "$gallery/tests/catalog.test.cjs"
