# Deploy runbook

For one person deploying Novara to a company cloud. Two parts: the CMS (Strapi, on a VM with Docker) and the site (static Astro on Cloudflare). Contracts and rules: `docs/implementation/05-cms.md`.

## 1. CMS (Strapi)

You need: a Linux VM with Docker and the compose plugin, a DNS name for the CMS (for example `cms.novara.my`), TLS in front of it, a disk that survives restarts, and this repo cloned on the VM.

### Secrets and env
```bash
cd cms
cp .env.example .env
# one secret:
node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"
```
Fill `.env`. Every variable is explained in `cms/.env.example`; the ones you must set:

| Variable | Value |
|---|---|
| `APP_KEYS` | four secrets, comma-separated |
| `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY` | one secret each |
| `MYSQL_PASSWORD`, `MYSQL_ROOT_PASSWORD` | one secret each (`MYSQL_DATABASE` and `MYSQL_USER` default to `strapi`) |
| `PUBLIC_URL`, `IS_PROXIED` | `https://cms.novara.my`, `true` |
| `S3_*` | leave as they are. Uploads stay on the VM (see "Media") |
| `SITE_URL`, `PREVIEW_SECRET` | the site's origin, and one secret you also set on the site |
| `DEPLOY_HOOK_URL` (+ body, headers) | see "Rebuild on publish" |

Never commit `.env`. Keep a copy in your password manager: losing `ENCRYPTION_KEY` or the salts breaks stored tokens.

### Media
Uploads are stored on the VM, in the `uploads` Docker volume. They survive restarts and rebuilds. `docker compose down -v` deletes them, and the database with them.

Only social-share images (`seo.ogImage` and the default in Site settings) are uploads. Blog images and screenshots are files in the site's `/public`, so page visitors load nothing from Strapi.

Keep `https://cms.novara.my/uploads/` public: Facebook, LinkedIn and others fetch share images from it. If you put the admin behind a VPN or a login, leave that path out. Check it: upload an image in the Media Library, then `curl -sI <its URL>` from outside the company network. Expect `200`.

Use S3 and CloudFront instead (last section of this part) if editors start uploading many images or videos, if Strapi runs on more than one server, or if the host wipes its disk on each deploy.

### Start
```bash
docker compose up -d --build        # Strapi on 127.0.0.1:1337, MySQL 8 on a volume
docker compose logs -f strapi       # wait for "Strapi started successfully"
```
Strapi listens on localhost only. Point a reverse proxy at it. Caddy is one line: `cms.novara.my { reverse_proxy 127.0.0.1:1337 }`. A cloud load balancer works too; keep `IS_PROXIED=true`.

### First admin
Open `https://cms.novara.my/admin`. The first registration becomes Super Admin. (Locked out later? `docker compose exec strapi node node_modules/@strapi/strapi/bin/strapi.js admin:reset-user-password --email you@company.com --password '<new>'`.) Then:
1. Settings, API Tokens: delete the two tokens Strapi created on first boot ("Read Only", "Full Access"). Their secrets were never shown.
2. Seed the content, once: `docker compose exec strapi npm run seed`. It fills Site settings and Home from the repo's copy files and publishes. It skips anything that exists. `npm run seed -- --force` overwrites the draft and publishes again.

### API tokens (Settings, API Tokens)
A token's secret is shown once. Copy it straight into the place that uses it.
- **`site-build`**: type Read-only, no expiry (or set one and diary the rotation). Goes in the site's build env as `STRAPI_TOKEN`.
- **`site-preview`**: type Custom, with Find and Find one on Home, Site settings and Redirect (add each new type later). Goes only in the preview route's secrets.

Strapi has no separate "read drafts" permission: any token that can find can add `?status=draft`. So the split is about where each token lives and what you can revoke, not what Strapi blocks. Keep the preview token out of the build env.

Check a token:
```bash
curl -s -H "Authorization: Bearer $TOKEN" https://cms.novara.my/api/home | head -c 300
curl -s -H "Authorization: Bearer $TOKEN" https://cms.novara.my/api/site-settings | head -c 300
```

### Invite the marketing user
Settings, Users, Invite new user, role **Marketing**. The role is created by code on every boot, with create, read, update, delete and publish on content, plus the media library, and nothing else (no settings, plugins, roles, users, webhooks, tokens or schema). Do not edit it in the admin: the next boot undoes it. Change `cms/src/lib/marketing-role.ts` instead. If no email provider is configured, Strapi shows an invitation link; send it yourself.

### Rebuild on publish
After a publish, unpublish, delete or media change, Strapi waits 60 seconds, then sends one POST to `DEPLOY_HOOK_URL`. Unset means off. Two ways:
- **Cloudflare deploy hook:** set only `DEPLOY_HOOK_URL` to the hook URL.
- **GitHub `repository_dispatch`:** `DEPLOY_HOOK_URL=https://api.github.com/repos/<owner>/<repo>/dispatches`, `DEPLOY_HOOK_BODY={"event_type":"strapi-publish"}`, `DEPLOY_HOOK_HEADERS={"Authorization":"Bearer <token with repo scope>","Accept":"application/vnd.github+json"}`. The Actions workflow builds and deploys.

Which one applies depends on how the site deploys (see Site, below). Check it: publish something, wait a minute, then `docker compose logs strapi | grep rebuild`. A failed hook is retried twice and then logged; trigger the deploy by hand.

### Backups
Nightly, the database and the uploads, on the VM (`/opt/novara/backup.sh`, mode 755):
```bash
#!/bin/sh
set -eu
cd /opt/novara/cms
docker compose exec -T db sh -c 'exec mysqldump -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" --single-transaction --routines --triggers "$MYSQL_DATABASE"' > "/var/backups/novara/strapi-$(date +%F).sql"
docker compose exec -T strapi tar -czf - -C /app/public uploads > "/var/backups/novara/uploads-$(date +%F).tar.gz"
find /var/backups/novara \( -name 'strapi-*.sql' -o -name 'uploads-*.tar.gz' \) -mtime +14 -delete
```
`0 2 * * * /opt/novara/backup.sh` in the crontab, and copy `/var/backups/novara` off the VM.

Restore both from the same day, from `cms/`. The database must be empty:
```bash
docker compose exec -T db sh -c 'exec mysql -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE"' < strapi-YYYY-MM-DD.sql
docker compose exec -T strapi tar -xzf - -C /app/public < uploads-YYYY-MM-DD.tar.gz
```
Test a restore before you need one.

### Upgrades
1. Take a backup (above).
2. `cd cms && pnpm run upgrade:dry`, read it, then `pnpm run upgrade` (Strapi's codemods; plain `pnpm upgrade` is pnpm's own command, not this one). Run `pnpm build` and `pnpm seed` locally on MySQL first. Commit `package.json` and `pnpm-lock.yaml`.
3. On the VM: `git pull && cd cms && docker compose up -d --build`.
4. MySQL 8 minor updates: `docker compose pull db && docker compose up -d db`. A major version needs a dump and restore into a new volume.
5. Roll back: check out the previous commit, `docker compose up -d --build`, and restore the dump if the schema moved.

Schemas are code (`cms/src/api/*/content-types`, `cms/src/components`). The Content-Type Builder only works in local dev. Change a schema locally, commit it, deploy.

### Optional: media on AWS S3 + CloudFront
Not needed for a few images: see "Media" for when it is. Strapi writes uploads to a private S3 bucket, and `media.novara.my` serves them through CloudFront.

Only new uploads go to the bucket. Files uploaded earlier are still served from the `uploads` volume, so keep it and its backup, or upload them again. Strapi stores each file's full URL in the database, so settle on `S3_PUBLIC_URL` first: changing it later means rewriting those URLs.

`cms/aws/media-cdn.yaml` creates the bucket (versioned), the CDN and an IAM user that can only touch this bucket. DNS stays at MSC Hosting: two CNAMEs are added, nothing else changes. You need the AWS CLI, signed in to the company account (`aws login`).

1. **Certificate.** It must be in `us-east-1`, whatever region the bucket is in:
   ```bash
   aws acm request-certificate --region us-east-1 --domain-name media.novara.my --validation-method DNS
   aws acm describe-certificate --region us-east-1 --certificate-arn <arn> --query 'Certificate.DomainValidationOptions[0].ResourceRecord'
   ```
   Add the CNAME it prints at MSC and leave it there for good (renewals use it). Then `aws acm wait certificate-validated --region us-east-1 --certificate-arn <arn>`.
2. **Bucket and CDN.** From `cms/`:
   ```bash
   aws cloudformation deploy --region ap-southeast-1 --stack-name novara-media --template-file aws/media-cdn.yaml --capabilities CAPABILITY_IAM --parameter-overrides CertificateArn=<arn>
   aws cloudformation describe-stacks --region ap-southeast-1 --stack-name novara-media --query 'Stacks[0].Outputs'
   ```
3. **DNS.** At MSC, add a CNAME from `media` to the `CnameTarget` output (`….cloudfront.net`).
4. **Keys.** `aws iam create-access-key --user-name <StrapiUserName output>`. The secret is shown once.
5. **Env.** In `cms/.env` on the VM, then `docker compose up -d`:
   ```
   S3_BUCKET=<S3Bucket output>
   S3_REGION=ap-southeast-1
   S3_ENDPOINT=
   S3_ACCESS_KEY_ID=<key id>
   S3_SECRET_ACCESS_KEY=<secret>
   S3_PUBLIC_URL=https://media.novara.my
   S3_FORCE_PATH_STYLE=false
   S3_ACL=
   ```
6. **Check.** Upload an image in the Media Library. Its URL must start with `https://media.novara.my/`. Run `curl -sI <url>` twice: expect `200`, then `x-cache: Hit from cloudfront`.

"Replace media" in Strapi keeps the same URL, so the old image can show for up to 24 hours. Upload it as a new file instead, or clear the cache: `aws cloudfront create-invalidation --distribution-id <id> --paths '/*'`.

The bucket keeps deleted and replaced files for 90 days (S3 console, the bucket, Show versions).

## 2. Site (Cloudflare)

TODO (site agent): not written yet. Cover:
- Which adapter target applies (Workers or Pages) and how the project is created.
- Build env: `STRAPI_URL`, `STRAPI_TOKEN` (the `site-build` token), `PUBLIC_SITE_ENV` (`production` or `staging`).
- Preview route env: the `site-preview` token and `PREVIEW_SECRET` (same value as in `cms/.env`).
- Creating the deploy hook (or the Actions workflow) and pasting it into `DEPLOY_HOOK_URL`.
- `_redirects` and `_headers`. The `/preview/*` response must be framable by the CMS admin origin (`frame-ancestors https://cms.novara.my`) and carry `X-Robots-Tag: noindex`.
- DNS and the custom domain.
