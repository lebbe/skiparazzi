#!/usr/bin/env bash
# Puts a game made of static files on the blurt.trade server, at <name>.blurt.trade. Run as root, once per game.
# Running it again is safe.
#
#   sudo bash setup.sh                                                     # Skiparazzi
#   sudo bash setup.sh othergame https://github.com/lebbe/othergame       # any other
set -euo pipefail

name=${1:-skiparazzi}
repo=${2:-https://github.com/lebbe/skiparazzi}
host=$name.blurt.trade
games=/var/www/games
dir=$games/$name
site=/etc/nginx/sites-available/$host

[[ $name =~ ^[a-z0-9]([a-z0-9-]*[a-z0-9])?$ ]] || { echo "The name can only have a-z, 0-9 and -" >&2; exit 1; }
[ $# -ne 1 ] || { echo "Give the repository too: setup.sh $name https://github.com/…" >&2; exit 1; }
[ "$(id -u)" = 0 ] || { echo "Run with sudo" >&2; exit 1; }
for tool in git nginx certbot systemctl; do
  command -v "$tool" >/dev/null || { echo "$tool is missing" >&2; exit 1; }
done
# nginx from nginx.org reads only conf.d unless told otherwise.
nginx_config=$(nginx -T 2>/dev/null) || { echo "The nginx config has an error already. See: nginx -t" >&2; exit 1; }
[[ $nginx_config == *sites-enabled* ]] || { echo "nginx does not read sites-enabled" >&2; exit 1; }
getent hosts "$host" >/dev/null || { echo "$host has no DNS record" >&2; exit 1; }

# A user of its own fetches the files; nginx only reads them.
id blurtgames >/dev/null 2>&1 || useradd --system --user-group --home-dir /nonexistent --shell /usr/sbin/nologin blurtgames
install -d -m 755 "$games"
install -d -m 755 -o blurtgames -g blurtgames "$dir"
[ -d "$dir/.git" ] || (cd "$dir" && runuser -u blurtgames -- git clone --depth 1 "$repo" "$dir")

# One pair of units for all games; %i is the name.
cat > /etc/systemd/system/blurtgame-update@.service <<UNIT
[Unit]
Description=Fetch the newest version of %i
Wants=network-online.target
After=network-online.target

[Service]
Type=oneshot
User=blurtgames
WorkingDirectory=$games/%i
ExecStart=/usr/bin/git fetch --quiet --depth 1 origin HEAD
ExecStart=/usr/bin/git reset --quiet --hard FETCH_HEAD
ProtectSystem=strict
ReadWritePaths=$games/%i
ProtectHome=true
PrivateTmp=true
NoNewPrivileges=true
UNIT
cat > /etc/systemd/system/blurtgame-update@.timer <<UNIT
[Unit]
Description=Fetch the newest version of %i every five minutes

[Timer]
OnActiveSec=5min
OnUnitActiveSec=5min

[Install]
WantedBy=timers.target
UNIT
systemctl daemon-reload
systemctl start "blurtgame-update@$name.service"
systemctl enable --now "blurtgame-update@$name.timer"

# An installed config is left alone: certbot has written the HTTPS part into it.
[ -f "$site" ] || cat > "$site" <<NGINX
server {
    listen 80;
    listen [::]:80;
    server_name $host;
    root $dir;

    gzip on;
    gzip_types text/css text/javascript application/javascript application/json image/svg+xml;
    gzip_vary on;

    # Browsers keep the files, but ask every time whether they are still current.
    add_header Cache-Control "no-cache";
    add_header X-Content-Type-Options "nosniff";

    location / {
        try_files \$uri \$uri/ =404;
    }

    # A game that moves here from GitHub Pages reads this to see that it has arrived (Skiparazzi: js/move.js).
    location = /package.json {
        add_header Cache-Control "no-cache";
        add_header Access-Control-Allow-Origin "https://lebbe.github.io";
    }

    # .git and the like
    location ~ /\. {
        return 404;
    }
}
NGINX
ln -sfn "$site" "/etc/nginx/sites-enabled/$host"
nginx -t
systemctl reload nginx
certbot --nginx -d "$host" --redirect --keep-until-expiring

echo "Done: https://$host/"
