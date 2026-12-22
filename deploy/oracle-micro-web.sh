#!/usr/bin/env bash
# Sets up the website on the small Oracle Always Free server "schooldhundo-web" (VM.Standard.E2.1.Micro, 1 GB).
# Caddy (HTTPS, ports 80/443) -> nginx on 127.0.0.1:8081 (the project's frontend/nginx.conf) -> Spring Boot on
# 127.0.0.1:8080 -> PostgreSQL on schooldhundo-db (oracle-micro-db.sh). Nothing is built here: the jar and the React
# build are made elsewhere and uploaded first (deploy/oracle-micro-deploy.ps1 does both). Safe to run again.
#
# Expects in /tmp/schooldhundo: app.jar, www/ (frontend dist), nginx.conf, security-headers.conf, and on the first
# run db.txt (DB_HOST/DB_NAME/DB_USER/DB_PASSWORD from the database server).
set -euo pipefail

DOMAIN="${DOMAIN:-schooldhundo.in}"
UPLOAD=/tmp/schooldhundo
ENV_FILE=/etc/schooldhundo/backend.env
say() { printf '\n==> %s\n' "$*"; }

if ! command -v caddy >/dev/null || ! command -v nginx >/dev/null || ! command -v java >/dev/null; then
  say "Installing Java 25, nginx and Caddy"
  sudo apt-get update -y
  sudo DEBIAN_FRONTEND=noninteractive apt-get upgrade -y
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y nginx curl gpg openssl debian-keyring debian-archive-keyring apt-transport-https
  curl -fsSL https://packages.adoptium.net/artifactory/api/gpg/key/public | sudo gpg --batch --yes --dearmor -o /usr/share/keyrings/adoptium.gpg
  echo "deb [signed-by=/usr/share/keyrings/adoptium.gpg] https://packages.adoptium.net/artifactory/deb $(. /etc/os-release; echo "$VERSION_CODENAME") main" \
    | sudo tee /etc/apt/sources.list.d/adoptium.list >/dev/null
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --batch --yes --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list >/dev/null
  sudo apt-get update -y
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y temurin-25-jre caddy
fi

if ! swapon --show | grep -q /swapfile; then
  say "Adding 2 GB of swap"
  sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
  grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
fi

# Oracle's Ubuntu images block everything except SSH in iptables, in addition to the cloud security list.
say "Opening ports 80 and 443"
for port in 80 443; do
  if ! sudo iptables -C INPUT -p tcp --dport "$port" -m state --state NEW -j ACCEPT 2>/dev/null; then
    reject=$(sudo iptables -L INPUT --line-numbers | awk '/REJECT/ {print $1; exit}')
    sudo iptables -I INPUT "${reject:-1}" -p tcp --dport "$port" -m state --state NEW -j ACCEPT
  fi
done
if command -v netfilter-persistent >/dev/null; then sudo netfilter-persistent save; fi

if ! sudo test -f "$ENV_FILE"; then
  say "Creating $ENV_FILE with fresh secrets"
  # shellcheck disable=SC1091
  . "$UPLOAD/db.txt"
  admin_password=$(openssl rand -base64 18 | tr -d '/+=' | cut -c1-20)
  sudo install -d -m 750 /etc/schooldhundo
  sudo tee "$ENV_FILE" >/dev/null <<EOF
SPRING_PROFILES_ACTIVE=prod
SERVER_PORT=8080
DB_URL=jdbc:postgresql://$DB_HOST:5432/$DB_NAME
DB_USERNAME=$DB_USER
DB_PASSWORD=$DB_PASSWORD
DB_POOL_SIZE=5
JWT_SECRET=$(openssl rand -base64 48 | tr -d '\n')
PUBLIC_SITE_URL=https://$DOMAIN
CORS_ALLOWED_ORIGINS=https://$DOMAIN
ADMIN_BOOTSTRAP_USERNAME=admin
ADMIN_BOOTSTRAP_PASSWORD=$admin_password
SWAGGER_ENABLED=false
SESSION_TIMEOUT=2h
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
# Account email: uncomment and fill in all of these together. An empty SPRING_MAIL_HOST still switches mail on
# (and fails the health check), so the lines stay commented out until there is an SMTP provider.
#MAIL_FROM=
#SPRING_MAIL_HOST=
#SPRING_MAIL_PORT=587
#SPRING_MAIL_USERNAME=
#SPRING_MAIL_PASSWORD=
#SPRING_MAIL_PROPERTIES_MAIL_SMTP_AUTH=true
#SPRING_MAIL_PROPERTIES_MAIL_SMTP_STARTTLS_ENABLE=true
EOF
  sudo chmod 640 "$ENV_FILE"
  (umask 077; printf 'SchoolDhundo admin\nusername: admin\npassword: %s\n' "$admin_password" > "$HOME/schooldhundo-admin.txt")
  rm -f "$UPLOAD/db.txt"
  echo "First admin password saved in $HOME/schooldhundo-admin.txt (not shown here)."
fi

say "Installing the backend"
id schooldhundo >/dev/null 2>&1 || sudo useradd --system --home /opt/schooldhundo --shell /usr/sbin/nologin schooldhundo
sudo install -d -o schooldhundo -g schooldhundo /opt/schooldhundo
sudo chgrp schooldhundo "$ENV_FILE" /etc/schooldhundo
sudo install -o schooldhundo -g schooldhundo -m 640 "$UPLOAD/app.jar" /opt/schooldhundo/app.jar
# Java memory follows the server: the 1 GB micro server keeps a small heap, serial GC and a light JIT; a server with
# 4 GB or more (the free Ampere A1) gets a 2 GB heap, G1 and the full JIT.
mem_mb=$(awk '/MemTotal/ {print int($2/1024)}' /proc/meminfo)
if [ "$mem_mb" -ge 3500 ]; then
  JAVA_OPTS="-Xms512m -Xmx2g -XX:MaxMetaspaceSize=300m -XX:+UseG1GC -XX:+ExitOnOutOfMemoryError"
else
  # The heap was 400 MB until 22 Dec 2026. Java then took about 630 MB (heap plus 250 MB outside it) on a 952 MB server,
  # so the kernel moved up to 300 MB of the heap's unused old objects into swap. A full GC has to read that swap back
  # in, and between 13 and 22 Dec those full GCs paused the site for 20-40 s, almost daily (gc.log; the longest was
  # 39.8 s). Live data after a full GC stayed between 75 and 190 MB, and at 190 MB the nightly ranking, which now streams
  # its schools, was holding all of them at once. 320 MB still leaves room for that peak. MaxHeapFreeRatio lets the heap
  # give memory back after a full GC frees most of it, and MALLOC_ARENA_MAX (in the unit below) caps glibc's per-thread
  # memory pools. The C1-only JIT gets a 48 MB code cache, and Java 25 runs a full GC each time compiled code grows by
  # 15% of it (about 7 MB): 22 of those between 13 and 22 Dec, up to 13.5 s each. 96 MB at 40% means a full GC only
  # after 38 MB of new code, which a fixed set of classes rarely reaches. The code cache only uses memory for code
  # actually compiled.
  JAVA_OPTS="-Xms128m -Xmx320m -XX:MinHeapFreeRatio=20 -XX:MaxHeapFreeRatio=50 -XX:ReservedCodeCacheSize=96m -XX:SweeperThreshold=40 -XX:MaxMetaspaceSize=200m -Xss512k -XX:+UseSerialGC -XX:TieredStopAtLevel=1 -XX:+ExitOnOutOfMemoryError"
fi
# A small rotating GC log (5 x 5 MB) to measure heap use and pauses; it changes nothing about how memory is managed.
JAVA_OPTS="$JAVA_OPTS -Xlog:gc:file=/var/log/schooldhundo/gc.log:time,uptime,level:filecount=5,filesize=5m"
sudo tee /etc/systemd/system/schooldhundo.service >/dev/null <<EOF
[Unit]
Description=SchoolDhundo backend (Spring Boot)
After=network-online.target
Wants=network-online.target

[Service]
User=schooldhundo
WorkingDirectory=/opt/schooldhundo
EnvironmentFile=/etc/schooldhundo/backend.env
Environment=MALLOC_ARENA_MAX=2
# The backend's memory stays in RAM: other idle processes are swapped instead. With swap allowed, the kernel moved up
# to 300 MB of Java's heap into swap even with swappiness 10, and every full GC then waited for it to be read back.
# Java is bounded (heap 320 MB, metaspace 200 MB, code 96 MB), and the cgroup has no memory limit of its own.
MemorySwapMax=0
LogsDirectory=schooldhundo
ExecStart=/usr/bin/java $JAVA_OPTS -jar /opt/schooldhundo/app.jar
Restart=always
RestartSec=10
TimeoutStartSec=300
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=full

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable schooldhundo >/dev/null
sudo systemctl restart schooldhundo

say "Installing the website (nginx on 127.0.0.1:8081)"
sudo rm -rf /var/www/schooldhundo.new
sudo cp -r "$UPLOAD/www" /var/www/schooldhundo.new
# Uploads from Windows can arrive without read permission for others; nginx runs as www-data.
sudo chown -R root:root /var/www/schooldhundo.new
sudo chmod -R u=rwX,go=rX /var/www/schooldhundo.new
sudo rm -rf /var/www/schooldhundo.old
if [ -d /var/www/schooldhundo ]; then sudo mv /var/www/schooldhundo /var/www/schooldhundo.old; fi
sudo mv /var/www/schooldhundo.new /var/www/schooldhundo
sudo install -d /etc/nginx/snippets
# Where nginx keeps the last good copy of public API answers (see proxy_cache_path in nginx.conf).
sudo install -d -o www-data -g www-data -m 700 /var/cache/schooldhundo-api
SITE=/etc/nginx/sites-available/schooldhundo
# The running configuration is kept until the new one passes nginx -t: a rejected file must not stay on disk, where the
# next restart or reboot would load it and take the site down.
if [ -f "$SITE" ]; then sudo cp "$SITE" "$SITE.previous"; fi
if [ -f /etc/nginx/snippets/security-headers.conf ]; then
  sudo cp /etc/nginx/snippets/security-headers.conf /etc/nginx/snippets/security-headers.conf.previous
fi
sudo cp "$UPLOAD/security-headers.conf" /etc/nginx/snippets/security-headers.conf
sed -e 's#listen 80;#listen 127.0.0.1:8081;#' \
    -e 's#http://backend:8080#http://127.0.0.1:8080#g' \
    -e 's#root /usr/share/nginx/html;#root /var/www/schooldhundo;#' \
    "$UPLOAD/nginx.conf" | sudo tee "$SITE" >/dev/null
sudo ln -sf "$SITE" /etc/nginx/sites-enabled/schooldhundo
sudo rm -f /etc/nginx/sites-enabled/default
if ! sudo nginx -t; then
  echo "nginx rejected the new configuration; the previous one is put back and nginx keeps running it." >&2
  if [ -f "$SITE.previous" ]; then sudo mv "$SITE.previous" "$SITE"; fi
  if [ -f /etc/nginx/snippets/security-headers.conf.previous ]; then
    sudo mv /etc/nginx/snippets/security-headers.conf.previous /etc/nginx/snippets/security-headers.conf
  fi
  sudo nginx -t
  exit 1
fi
sudo systemctl enable nginx >/dev/null
sudo systemctl reload nginx || sudo systemctl restart nginx

# Keep the backend's working memory in RAM: with the default swappiness (60) this 1 GB server moved idle Java heap
# into swap (11 Dec 2026: 421 MB of swap used, 173 MB of it Java's) and a GC touching it pauses. 10 makes the kernel
# drop file cache first. Undo by deleting the file and running sudo sysctl vm.swappiness=60.
echo "vm.swappiness=10" | sudo tee /etc/sysctl.d/99-schooldhundo.conf >/dev/null
sudo sysctl -q -p /etc/sysctl.d/99-schooldhundo.conf || true

say "Configuring Caddy (HTTPS) for $DOMAIN"
# Written to a new file and checked before it replaces the live one: a reload with a broken file keeps the old config,
# but the restart fallback below would start Caddy with nothing working.
sudo tee /etc/caddy/Caddyfile.new >/dev/null <<EOF
$DOMAIN {
    encode gzip
    reverse_proxy 127.0.0.1:8081 {
        header_up X-Forwarded-Proto https
    }
    header Strict-Transport-Security "max-age=31536000; includeSubDomains"
}

# http://www goes straight to https://$DOMAIN in one hop (Caddy's own HTTPS redirect went to https://www first: 2 hops).
www.$DOMAIN, http://www.$DOMAIN {
    redir https://$DOMAIN{uri} permanent
}
EOF
if sudo caddy validate --config /etc/caddy/Caddyfile.new --adapter caddyfile >/dev/null 2>&1; then
  sudo mv /etc/caddy/Caddyfile.new /etc/caddy/Caddyfile
else
  say "WARNING: the new Caddyfile does not validate; keeping the current one"
  sudo rm -f /etc/caddy/Caddyfile.new
fi
sudo systemctl enable caddy >/dev/null
sudo systemctl reload caddy || sudo systemctl restart caddy

say "Waiting for the backend to start (can take a few minutes on this small server)"
for _ in $(seq 1 60); do
  if curl -fsS http://127.0.0.1:8080/actuator/health 2>/dev/null | grep -q UP; then echo "Backend is UP"; break; fi
  sleep 10
done
curl -fsS http://127.0.0.1:8080/actuator/health || { echo "Backend not up yet; see: sudo journalctl -u schooldhundo -n 100"; exit 1; }
echo
curl -fsS -o /dev/null -w "Website through nginx: HTTP %{http_code}\n" http://127.0.0.1:8081/

say "Keeping the search-engine copies of every sitemap page warm"
# deploy/warm-seo-cache.sh asks nginx for every sitemap page, one a second (about an hour), so a search engine is not
# the first to ask for a page that is not cached. It runs daily at 02:45 IST, and 10 minutes after each deploy: by then
# every copy made before the deploy has expired, so each one is refreshed from the new version while visitors keep being
# served the old copy. It never stops a deploy. Until 2 Dec 2026 it ran at 06:45 IST, overlapping the 06:00 notification
# sync, the 07:30 IndexNow run and the morning visitors: on 2 Dec at 07:40 the 1 GB server was swapping hard (sar -W) and
# a feed request timed out after 40 s. GA4, 16 Nov-1 Dec: 0-2 sessions an hour between 02:00 and 06:00 IST, 23 at 07:00.
# Pages changed by the 06:00 sync are refreshed on demand (each cached copy is valid for 10 minutes).
if [ -f "$UPLOAD/warm-seo-cache.sh" ]; then
  sed 's/\r$//' "$UPLOAD/warm-seo-cache.sh" | sudo tee /usr/local/bin/schooldhundo-warm-cache >/dev/null
  sudo chmod 755 /usr/local/bin/schooldhundo-warm-cache
  sudo tee /etc/systemd/system/schooldhundo-warm.service >/dev/null <<'EOF'
[Unit]
Description=Refresh nginx's cached copy of every SchoolDhundo sitemap page
After=nginx.service schooldhundo.service

[Service]
Type=oneshot
# A throwaway user for each run (systemd warns that User=nobody is not safe); the script only sends GET requests.
DynamicUser=yes
Nice=10
ExecStart=/usr/local/bin/schooldhundo-warm-cache
EOF
  sudo tee /etc/systemd/system/schooldhundo-warm.timer >/dev/null <<'EOF'
[Unit]
Description=Daily refresh of nginx's cached copies of SchoolDhundo pages

[Timer]
OnCalendar=*-*-* 02:45:00 Asia/Kolkata
RandomizedDelaySec=300
Persistent=true

[Install]
WantedBy=timers.target
EOF
  sudo systemctl daemon-reload
  sudo systemctl enable --now schooldhundo-warm.timer >/dev/null 2>&1 || echo "Could not enable the daily cache refresh (schooldhundo-warm.timer)"
  if sudo systemd-run --quiet --collect --on-active=600 --unit="schooldhundo-warm-after-deploy-$(date +%s)" \
      /bin/systemctl start --no-block schooldhundo-warm.service; then
    echo "The cache refresh starts in 10 minutes and takes about an hour (journalctl -u schooldhundo-warm)"
  else
    echo "Could not schedule the cache refresh; start it with: sudo systemctl start schooldhundo-warm.service"
  fi
fi
# How often search and AI answer engines fetch the site, from nginx's log: sudo schooldhundo-crawler-report
if [ -f "$UPLOAD/crawler-report.sh" ]; then
  sed 's/\r$//' "$UPLOAD/crawler-report.sh" | sudo tee /usr/local/bin/schooldhundo-crawler-report >/dev/null
  sudo chmod 755 /usr/local/bin/schooldhundo-crawler-report
fi
# Health record and alerts every 5 minutes (deploy/health-check.sh): memory, swap, Java, HTTP, 5xx, TLS.
if [ -f "$UPLOAD/health-check.sh" ]; then
  sed 's/\r$//' "$UPLOAD/health-check.sh" | sudo tee /usr/local/sbin/schooldhundo-health >/dev/null
  sudo chmod 755 /usr/local/sbin/schooldhundo-health
  echo "*/5 * * * * root /usr/local/sbin/schooldhundo-health web >/dev/null 2>&1" | sudo tee /etc/cron.d/schooldhundo-health >/dev/null
fi
# Weekly encrypted off-server copy of this configuration (deploy/offsite-backup.sh). It needs the owner's upload URL and
# public key in /etc/schooldhundo/offsite (see docs/DISASTER_RECOVERY.md); without them it is installed but not scheduled.
if [ -f "$UPLOAD/offsite-backup.sh" ]; then
  sed 's/\r$//' "$UPLOAD/offsite-backup.sh" | sudo tee /usr/local/sbin/schooldhundo-offsite-backup >/dev/null
  sudo chmod 755 /usr/local/sbin/schooldhundo-offsite-backup
  if sudo test -s /etc/schooldhundo/offsite/par.url; then
    echo "40 3 * * 0 root /usr/local/sbin/schooldhundo-offsite-backup config >/dev/null 2>&1" | sudo tee /etc/cron.d/schooldhundo-offsite-backup >/dev/null
  fi
fi
# Services a cloud VM never uses (modems, desktop disk mounting, firmware updates): about 15-30 MB of memory. Undo with
# systemctl enable --now ModemManager udisks2 fwupd-refresh.timer. multipathd, snapd (the Oracle Cloud agent) and
# unattended-upgrades stay. The journal is capped at 250 MB (the default allows 10% of the disk).
sudo systemctl disable --now ModemManager udisks2 fwupd-refresh.timer >/dev/null 2>&1 || true
sudo systemctl stop fwupd >/dev/null 2>&1 || true
sudo install -d /etc/systemd/journald.conf.d
printf '[Journal]\nSystemMaxUse=250M\n' | sudo tee /etc/systemd/journald.conf.d/50-schooldhundo.conf >/dev/null
sudo systemctl restart systemd-journald
sudo apt-get clean
free -m
