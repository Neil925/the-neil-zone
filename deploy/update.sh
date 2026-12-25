#!/usr/bin/env bash
# deploy/update.sh — the only entry point. Run by cron; also the manual deploy.
set -euo pipefail

export PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin

cd /opt/the-neil-zone

exec 9>/tmp/the-neil-zone-deploy.lock
flock -n 9

old=$(git rev-parse HEAD)
git fetch --prune origin prod
git reset --hard origin/prod

# No new commits and service healthy: skip the rebuild. Unhealthy still
# rebuilds below, so cron doubles as self-heal.
if [ "$old" = "$(git rev-parse HEAD)" ] && curl -fsS --max-time 2 http://127.0.0.1:3000/ >/dev/null; then
  exit 0
fi

npm ci
npm run build

/usr/bin/sudo -n /usr/bin/systemctl restart the-neil-zone.service

for _ in {1..10}; do
  if curl -fsS --max-time 2 http://127.0.0.1:3000/ >/dev/null; then
    exit 0
  fi
  sleep 1
done
echo "health check failed: http://127.0.0.1:3000/" >&2
exit 1
