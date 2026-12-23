#!/usr/bin/env bash
# Sets up paparaski.blurt.trade on the server. Run once, as root. Running it again is safe.
set -euo pipefail

name=paparaski.blurt.trade
dir=/var/www/games/paparaski
repo=https://github.com/lebbe/skiparazzi
site=/etc/nginx/sites-available/$name

[ "$(id -u)" = 0 ] || { echo "Run with sudo" >&2; exit 1; }
for tool in git nginx certbot systemctl; do
  command -v "$tool" >/dev/null || { echo "$tool is missing" >&2; exit 1; }
done
# nginx from nginx.org reads only conf.d unless told otherwise.
nginx -T 2>/dev/null | grep -q 'sites-enabled' || { echo "nginx does not read sites-enabled" >&2; exit 1; }
getent hosts "$name" >/dev/null || { echo "$name has no DNS record yet. Add it, wait a little, run this again." >&2; exit 1; }

# A user of its own fetches the files; nginx only reads them.
id paparaski >/dev/null 2>&1 || useradd --system --home-dir /nonexistent --shell /usr/sbin/nologin paparaski
install -d -m 755 /var/www/games
install -d -m 755 -o paparaski -g paparaski "$dir"
[ -d "$dir/.git" ] || runuser -u paparaski -- git clone --depth 1 --branch main "$repo" "$dir"

cat > /etc/systemd/system/paparaski-update.service <<UNIT
[Unit]
Description=Fetch the newest Paparaski
Wants=network-online.target
After=network-online.target

[Service]
Type=oneshot
User=paparaski
WorkingDirectory=$dir
ExecStart=/usr/bin/git fetch --quiet --depth 1 origin main
ExecStart=/usr/bin/git reset --quiet --hard FETCH_HEAD
ProtectSystem=strict
ReadWritePaths=$dir
ProtectHome=true
PrivateTmp=true
NoNewPrivileges=true
UNIT
cat > /etc/systemd/system/paparaski-update.timer <<UNIT
[Unit]
Description=Fetch the newest Paparaski every five minutes

[Timer]
OnBootSec=1min
OnUnitActiveSec=5min

[Install]
WantedBy=timers.target
UNIT
systemctl daemon-reload
systemctl start paparaski-update.service
systemctl enable --now paparaski-update.timer

# Keep an installed config: certbot has written the HTTPS part into it.
[ -f "$site" ] || install -m 644 "$dir/deploy/nginx.conf" "$site"
ln -sfn "$site" "/etc/nginx/sites-enabled/$name"
nginx -t
systemctl reload nginx
certbot --nginx -d "$name" --redirect --keep-until-expiring

echo "Done: https://$name/"
