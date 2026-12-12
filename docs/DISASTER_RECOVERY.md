# Disaster recovery

What is backed up, where, and how to bring SchoolDhundo back. No addresses, keys or URLs belong in this file (the
repository is public); they live on the owner's PC and on the servers only.

## What is kept where

| Copy | Where | How often | Kept | Encrypted |
|---|---|---|---|---|
| `pg_dump -Fc` of the database | database server, `/var/backups/schooldhundo` | daily 02:30 UTC | 7 days | no (root/postgres only) |
| Same dump, off-server | Oracle Object Storage, private bucket `schooldhundo-db-backups`, `db/<year>/` | daily 03:15 UTC | 90 days (lifecycle rule) | yes, gpg, owner's key |
| Deployment configuration (backend.env, Caddy, nginx, systemd, cron, sysctl) | same bucket, `config/<year>/` | weekly, Sunday 03:40 UTC | kept | yes |
| Source, migrations, seed questions | GitHub repository | every push | history | n/a |

- The servers upload through a pre-authenticated request that may only **write**: they cannot list, read or delete the
  bucket. It expires on **12 Dec 2027**: create a new one before then (bucket → Management → Pre-authenticated requests,
  bucket target, "Permit object writes") and put its URL in `/etc/schooldhundo/offsite/par.url` on both servers (root,
  mode 600).
- The gpg **private key is only on the owner's PC** (`Documents/oracle-keys/backup-gpg/`, the file ending
  `PRIVATE-KEEP-SAFE.asc`). Keep a second copy somewhere safe offline (password manager or a USB stick): without it the
  off-server copies cannot be decrypted.
- Each upload also stores `<name>.sha256`, the checksum of the unencrypted file.
- Status: `sudo cat /var/lib/schooldhundo-backup/status-db.json` (database server), `journalctl -t schooldhundo-offsite`.
  The health check (`deploy/health-check.sh`) warns when the last upload failed or is more than 26 hours old.

## Restore the database

1. Get the file. Either the local dump on the database server, or from Object Storage: console → Storage → Buckets →
   `schooldhundo-db-backups` → Objects → `db/<year>/…dump.gpg` → Download (the owner's console sign-in).
2. Decrypt on the PC (Git Bash):
   ```bash
   export GNUPGHOME=~/Documents/oracle-keys/backup-gpg     # or: gpg --import …PRIVATE-KEEP-SAFE.asc on a new PC
   gpg --output india_school_finder.dump --decrypt india_school_finder-YYYY-MM-DD.dump.gpg
   sha256sum india_school_finder.dump                        # compare with the .sha256 object
   ```
3. Copy it to the database server (`scp` through the web server, as `deploy/oracle-micro-deploy.ps1` does) and check it:
   `pg_restore --list india_school_finder.dump | head`.
4. Restore into a **new** database first, never over the live one:
   ```bash
   sudo -u postgres createdb restore_check
   sudo -u postgres pg_restore --no-owner -d restore_check india_school_finder.dump
   sudo -u postgres psql -d restore_check -c "select count(*) from school"   # 33,634 on 12 Dec 2026
   ```
5. To switch: stop the backend (`sudo systemctl stop schooldhundo` on the web server), rename the databases
   (`ALTER DATABASE india_school_finder RENAME TO india_school_finder_old; ALTER DATABASE restore_check RENAME TO
   india_school_finder;`), give the application user ownership if needed (`REASSIGN OWNED` / `ALTER DATABASE … OWNER TO`),
   start the backend and check `https://schooldhundo.in/actuator/health`. Keep the old database until the site is
   checked.

Restore test on 12 Dec 2026: the dump restored into a scratch database in 11 seconds; 33,634 schools, 59 migrations,
all tables present; the scratch database was then dropped. The encrypted copy decrypted on the PC to a file with the
same SHA-256 as the dump on the server. Repeat the test every three months, or after any change to the backup scripts.

## Rebuild a server

- **Database server lost:** create an Always Free VM (Ubuntu 24.04), run `deploy/oracle-micro-db.sh` with
  `deploy/offsite-backup.sh` and `deploy/health-check.sh` next to it, restore the newest dump (above), put the new
  private address in `DB_URL` of `/etc/schooldhundo/backend.env` on the web server and restart the backend.
- **Web server lost:** create the VM, decrypt the newest `config/` archive for `backend.env` and the Caddy and nginx
  files, place `backend.env` in `/etc/schooldhundo/`, then run `deploy/oracle-micro-deploy.ps1 -Server <new address>` and
  point the DNS A record at the new address. Caddy obtains a new certificate by itself.
- Put the upload URL and public key back in `/etc/schooldhundo/offsite/` on the new server and re-run the setup script
  so the backup cron is installed.
