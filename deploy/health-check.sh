#!/bin/bash
# Lightweight health record and alerts for the SchoolDhundo servers: a shell script run by cron every 5 minutes, no agent
# and no extra service (the micro servers have 1 GB of memory).
#
#   health-check.sh web   memory, swap activity, CPU steal, disk, the Java process (memory, restarts, OutOfMemoryError),
#                         HTTP checks of the site and the API through Caddy, 5xx answers in nginx's log, TLS expiry.
#   health-check.sh db    memory, swap activity, disk, PostgreSQL (up, connections, database size, temporary files) and
#                         the last off-server backup.
#
# Each run appends one CSV line to /var/log/schooldhundo/health-<role>.csv (about 90 days are kept) and logs problems
# to the journal (journalctl -t schooldhundo-health -p warning). If /etc/schooldhundo/alert.url exists (for example a
# private https://ntfy.sh/<random topic> address chosen by the owner), each new problem is also posted there, at most
# once an hour per kind of problem.
set -uo pipefail
ROLE=${1:-web}
LOG_DIR=/var/log/schooldhundo
STATE=/var/lib/schooldhundo-health
mkdir -p "$LOG_DIR" "$STATE"
CSV=$LOG_DIR/health-$ROLE.csv
now=$(date -u +%FT%TZ)
problems=()
warn() { problems+=("$1|$2"); }

# --- common: memory, swap traffic, CPU steal, disk -----------------------------------------------------------------
avail_mb=$(awk '/MemAvailable/ {print int($2/1024)}' /proc/meminfo)
swap_used_mb=$(awk '/SwapTotal/ {t=$2} /SwapFree/ {f=$2} END {print int((t-f)/1024)}' /proc/meminfo)
read -r pswpin pswpout < <(awk '/^pswpin/ {i=$2} /^pswpout/ {o=$2} END {print i, o}' /proc/vmstat)
read -r cpu_total cpu_idle cpu_steal < <(awk '/^cpu / {t=0; for (i=2;i<=NF;i++) t+=$i; print t, $5+$6, $9}' /proc/stat)
prev=$STATE/counters-$ROLE
swapin_rate=0; swapout_rate=0; cpu_busy=0; steal=0
if [ -f "$prev" ]; then
    read -r p_t p_in p_out p_ct p_ci p_cs < "$prev"
    dt=$(( $(date +%s) - p_t )); [ "$dt" -gt 0 ] || dt=1
    swapin_rate=$(( (pswpin - p_in) * 4 / dt ))     # kB/s (4 kB pages)
    swapout_rate=$(( (pswpout - p_out) * 4 / dt ))
    d=$(( cpu_total - p_ct )); [ "$d" -gt 0 ] || d=1
    cpu_busy=$(( 100 * (d - (cpu_idle - p_ci)) / d ))
    steal=$(( 100 * (cpu_steal - p_cs) / d ))
fi
echo "$(date +%s) $pswpin $pswpout $cpu_total $cpu_idle $cpu_steal" > "$prev"
disk_pct=$(df --output=pcent / | tail -1 | tr -dc 0-9)

[ "$avail_mb" -lt 120 ] && warn memory "only ${avail_mb} MB of memory available"
[ "$swapin_rate" -gt 500 ] && warn swap "swapping in ${swapin_rate} kB/s"
[ "$disk_pct" -ge 80 ] && warn disk "disk ${disk_pct}% full"
[ "$steal" -ge 30 ] && warn steal "CPU steal ${steal}%"

if [ "$ROLE" = web ]; then
    pid=$(systemctl show -p MainPID --value schooldhundo)
    java_rss_mb=0; java_swap_mb=0
    if [ -n "$pid" ] && [ "$pid" != 0 ]; then
        java_rss_mb=$(awk '/VmRSS/ {print int($2/1024)}' /proc/$pid/status 2>/dev/null || echo 0)
        java_swap_mb=$(awk '/VmSwap/ {print int($2/1024)}' /proc/$pid/status 2>/dev/null || echo 0)
    fi
    restarts=$(systemctl show -p NRestarts --value schooldhundo)
    last=$(cat "$STATE/restarts" 2>/dev/null || echo "$restarts"); echo "$restarts" > "$STATE/restarts"
    [ "$restarts" -gt "$last" ] && warn restart "the backend restarted ($restarts restarts since boot)"
    oom=$(journalctl -u schooldhundo --since '-6 min' --no-pager -q 2>/dev/null | grep -c 'OutOfMemoryError' || true)
    [ "$oom" -gt 0 ] && warn oom "Java OutOfMemoryError in the last 5 minutes"
    # Through Caddy and nginx, as a visitor would (on this server, so no traffic leaves it).
    probe() { curl -s -o /dev/null -w '%{http_code} %{time_total}' --max-time 20 --resolve schooldhundo.in:443:127.0.0.1 "https://schooldhundo.in$1" || echo "000 20"; }
    read -r home_code home_s < <(probe /)
    read -r api_code api_s < <(probe /api/v1/practice-sets?exam=jnvst)
    read -r health_code _ < <(probe /actuator/health)
    [ "$home_code" = 200 ] || warn site "home page answered $home_code"
    [ "$api_code" = 200 ] || warn api "API answered $api_code"
    [ "$health_code" = 200 ] || warn health "backend health answered $health_code"
    # 5xx among the last 5 minutes of nginx's access log (combined format: status is field 9).
    since=$(date -d '-5 min' '+%d/%b/%Y:%H:%M')
    read -r req5 err5 < <(tail -n 20000 /var/log/nginx/access.log 2>/dev/null | awk -v s="$since" '{t=substr($4,2,17)} t>=s {n++; if ($9 ~ /^5/) e++} END {print n+0, e+0}')
    [ "$req5" -ge 20 ] && [ $(( 100 * err5 / req5 )) -ge 5 ] && warn 5xx "$err5 of $req5 answers were 5xx in 5 minutes"
    cert_days=$(cat "$STATE/cert-days" 2>/dev/null || echo -1)
    if [ ! -f "$STATE/cert-days" ] || [ -n "$(find "$STATE/cert-days" -mmin +720)" ]; then
        end=$(echo | timeout 10 openssl s_client -connect 127.0.0.1:443 -servername schooldhundo.in 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)
        [ -n "$end" ] && cert_days=$(( ($(date -d "$end" +%s) - $(date +%s)) / 86400 )) && echo "$cert_days" > "$STATE/cert-days"
    fi
    [ "$cert_days" -ge 0 ] && [ "$cert_days" -lt 14 ] && warn tls "TLS certificate expires in $cert_days days"
    [ -s "$CSV" ] || echo "time,avail_mb,swap_used_mb,swapin_kBps,swapout_kBps,cpu_busy_pct,steal_pct,disk_pct,java_rss_mb,java_swap_mb,restarts,home_code,home_s,api_code,api_s,req_5min,err5xx_5min,cert_days" > "$CSV"
    echo "$now,$avail_mb,$swap_used_mb,$swapin_rate,$swapout_rate,$cpu_busy,$steal,$disk_pct,$java_rss_mb,$java_swap_mb,$restarts,$home_code,$home_s,$api_code,$api_s,$req5,$err5,$cert_days" >> "$CSV"
else
    Q() { sudo -u postgres psql -X -q -A -t -d india_school_finder -c "$1" 2>/dev/null; }
    if pg_isready -q; then pg=up; else pg=down; warn postgres "PostgreSQL is not accepting connections"; fi
    conns=$(Q "select count(*) from pg_stat_activity where datname = current_database()" || echo -1)
    maxc=$(Q "show max_connections" || echo 0)
    [ "$maxc" -gt 0 ] && [ "$conns" -ge $(( maxc * 8 / 10 )) ] && warn connections "$conns of $maxc connections in use"
    db_mb=$(Q "select pg_database_size(current_database()) / 1048576" || echo -1)
    read -r temp_files temp_mb < <(Q "select temp_files, temp_bytes / 1048576 from pg_stat_database where datname = current_database()" | tr '|' ' ' || echo "-1 -1")
    backup_ok=$(grep -o '"ok":[a-z]*' /var/lib/schooldhundo-backup/status-db.json 2>/dev/null | cut -d: -f2)
    backup_age_h=-1
    [ -f /var/lib/schooldhundo-backup/status-db.json ] && backup_age_h=$(( ($(date +%s) - $(stat -c %Y /var/lib/schooldhundo-backup/status-db.json)) / 3600 ))
    if [ "$backup_ok" != true ]; then warn backup "the last off-server backup failed or never ran"
    elif [ "$backup_age_h" -gt 26 ]; then warn backup "the last off-server backup is ${backup_age_h} h old"; fi
    [ -s "$CSV" ] || echo "time,avail_mb,swap_used_mb,swapin_kBps,swapout_kBps,cpu_busy_pct,steal_pct,disk_pct,postgres,connections,db_mb,temp_files_total,temp_mb_total,backup_ok,backup_age_h" > "$CSV"
    echo "$now,$avail_mb,$swap_used_mb,$swapin_rate,$swapout_rate,$cpu_busy,$steal,$disk_pct,$pg,$conns,$db_mb,$temp_files,$temp_mb,${backup_ok:-none},$backup_age_h" >> "$CSV"
fi

# Keep about 90 days (one line every 5 minutes).
if [ "$(wc -l < "$CSV")" -gt 26000 ]; then
    { head -1 "$CSV"; tail -n 25920 "$CSV"; } > "$CSV.tmp" && mv "$CSV.tmp" "$CSV"
fi

alert_url=$(cat /etc/schooldhundo/alert.url 2>/dev/null || true)
for p in "${problems[@]}"; do
    kind=${p%%|*}; text=${p#*|}
    logger -t schooldhundo-health -p user.warning -- "$ROLE: $text"
    stamp=$STATE/alerted-$ROLE-$kind
    if [ -n "$alert_url" ] && { [ ! -f "$stamp" ] || [ -n "$(find "$stamp" -mmin +60)" ]; }; then
        curl -s --max-time 10 -H "Title: SchoolDhundo $ROLE" -d "$text" -K <(printf 'url = "%s"\n' "$alert_url") -o /dev/null && touch "$stamp"
    fi
done
exit 0
