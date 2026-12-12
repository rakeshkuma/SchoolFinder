#!/bin/bash
# Copies a backup off this server, encrypted, to the private Object Storage bucket "schooldhundo-db-backups".
#
#   offsite-backup.sh db       (database server, daily after the 02:30 UTC pg_dump): the newest nightly dump is checked
#                              (pg_restore reads its table of contents and every table's data), encrypted and uploaded.
#   offsite-backup.sh config   (web server, weekly): the deployment configuration (backend.env, Caddy, nginx, systemd,
#                              cron and sysctl files) as one encrypted archive.
#
# The upload goes through a pre-authenticated request that may only WRITE objects: it cannot list, read or delete what
# is already in the bucket, so a compromised server cannot read or remove the off-server copies. Files are encrypted with
# the owner's public key (gpg); the private key is not on any server, so a server cannot decrypt old backups either.
#
# Needs, created once by the owner (never in the repository):
#   /etc/schooldhundo/offsite/par.url             the request URL, ending in /o/ (root only, mode 600)
#   /etc/schooldhundo/offsite/backup-public.asc   the public key
# Writes /var/lib/schooldhundo-backup/status.json (last result) and logs to the journal (tag schooldhundo-offsite):
#   journalctl -t schooldhundo-offsite
# Restoring is described in docs/DISASTER_RECOVERY.md.
set -euo pipefail
umask 077
MODE=${1:-db}
CONF=/etc/schooldhundo/offsite
STATE=/var/lib/schooldhundo-backup
DUMPS=/var/backups/schooldhundo
mkdir -p "$STATE/gnupg"
chmod 700 "$STATE" "$STATE/gnupg"

log() { logger -t schooldhundo-offsite -- "$*"; echo "$(date -u +%FT%TZ) $*"; }
status() { printf '{"mode":"%s","ok":%s,"at":"%s","detail":"%s"}\n' "$MODE" "$1" "$(date -u +%FT%TZ)" "$2" > "$STATE/status-$MODE.json"; }
fail() { log "FAILED ($MODE): $*"; status false "$*"; exit 1; }
trap 'fail "unexpected error on line $LINENO"' ERR

[ -s "$CONF/par.url" ] || fail "missing $CONF/par.url"
[ -s "$CONF/backup-public.asc" ] || fail "missing $CONF/backup-public.asc"

# The URL is given to curl in a config file, never on the command line, so it does not show in the process list.
upload() { # file, object name
    curl -fsS --retry 3 --retry-delay 30 --max-time 900 -X PUT --upload-file "$1" \
        -K <(printf 'url = "%s%s"\n' "$(cat "$CONF/par.url")" "$2") -o /dev/null
}

encrypt() { # input, output
    gpg --batch --yes --quiet --homedir "$STATE/gnupg" --trust-model always \
        --recipient-file "$CONF/backup-public.asc" --output "$2" --encrypt "$1"
}

year=$(date -u +%Y)
case "$MODE" in
    db)
        dump=$(ls -1t "$DUMPS"/*.dump 2>/dev/null | head -1 || true)
        [ -n "$dump" ] || fail "no dump in $DUMPS"
        age_h=$(( ($(date +%s) - $(stat -c %Y "$dump")) / 3600 ))
        [ "$age_h" -le 26 ] || fail "newest dump $(basename "$dump") is ${age_h} h old: the nightly pg_dump did not run"
        pg_restore --list "$dump" > "$STATE/toc.txt" || fail "pg_restore cannot read the table of contents of $(basename "$dump")"
        tables=$(grep -c ' TABLE DATA ' "$STATE/toc.txt" || true)
        [ "$tables" -ge 20 ] || fail "$(basename "$dump") holds only $tables tables' data"
        nice -n 19 pg_restore -f /dev/null "$dump" || fail "pg_restore cannot read every part of $(basename "$dump")"
        src=$dump
        name=$(basename "$dump").gpg
        ;;
    config)
        list=()
        for f in /etc/schooldhundo /etc/caddy/Caddyfile /etc/nginx/sites-available/schooldhundo /etc/nginx/snippets \
                 /etc/systemd/system/schooldhundo.service /etc/cron.d /etc/sysctl.d/99-schooldhundo.conf; do
            [ -e "$f" ] && list+=("$f")
        done
        src="$STATE/schooldhundo-config-$(hostname -s)-$(date -u +%F).tar.gz"
        tar -czf "$src" --exclude='/etc/schooldhundo/offsite' "${list[@]}" 2>/dev/null
        tables=0
        name=$(basename "$src").gpg
        ;;
    *) fail "unknown mode $MODE (db or config)" ;;
esac

sha=$(sha256sum "$src" | cut -d' ' -f1)
encrypt "$src" "$STATE/$name" || fail "encryption failed"
size=$(stat -c %s "$STATE/$name")
printf '%s  %s\n' "$sha" "$(basename "$src")" > "$STATE/$name.sha256"
upload "$STATE/$name" "$MODE/$year/$name" || fail "upload of $name failed"
upload "$STATE/$name.sha256" "$MODE/$year/$name.sha256" || fail "upload of $name.sha256 failed"
rm -f "$STATE/$name"
[ "$MODE" = config ] && rm -f "$src"
log "OK ($MODE): $name, $size bytes encrypted, $tables tables, sha256 of the plain file $sha"
status true "$name $size bytes"
