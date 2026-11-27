#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
umask 077
data="$PWD/.local/pgdata"
port=55432

if [ "${1:-}" = stop ]; then
  if pg_ctl -D "$data" status >/dev/null 2>&1; then
    pg_ctl -D "$data" -m fast -w stop
  fi
  exit 0
fi

mkdir -p .local
if [ ! -s .local/pg-password ]; then
  openssl rand -hex 32 > .local/pg-password
fi
if [ ! -s "$data/PG_VERSION" ]; then
  initdb -D "$data" -U forma --encoding=UTF8 --locale=C \
    --auth=scram-sha-256 --pwfile=.local/pg-password >/dev/null
fi
if ! pg_ctl -D "$data" status >/dev/null 2>&1; then
  pg_ctl -D "$data" -l "$PWD/.local/postgres.log" \
    -o "-p $port -h 127.0.0.1 -c unix_socket_directories=''" -w start
fi
export PGHOST=127.0.0.1 PGPORT="$port" PGUSER=forma
PGPASSWORD=$(cat .local/pg-password)
export PGPASSWORD
if [ "$(psql -d postgres -Atqc "SELECT 1 FROM pg_database WHERE datname = 'forma_medusa'")" != 1 ]; then
  createdb forma_medusa
fi
if [ ! -e .env ]; then
  {
    echo "DATABASE_URL=postgres://forma:$PGPASSWORD@127.0.0.1:$port/forma_medusa"
    echo "JWT_SECRET=$(openssl rand -hex 32)"
    echo "COOKIE_SECRET=$(openssl rand -hex 32)"
  } > .env
fi
