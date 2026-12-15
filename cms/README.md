# Novara CMS

Strapi 5 (TypeScript) for the Novara marketing site. Editors change words, images and SEO here. Structure and motion live in the Astro site. Rules and contracts: `docs/implementation/05-cms.md`. Home fields: `docs/implementation/05a-home-fields.md`. Deploying: `docs/deploy.md`.

## Run locally (MySQL via Docker)

Start the database, then Strapi against it:

```bash
cd cms
cp .env.example .env     # then fill the five secrets plus MYSQL_PASSWORD; see the comment at the top of the file
docker compose up -d db  # MySQL 8 on a volume, published on 127.0.0.1:3306 only
pnpm install
pnpm seed                # fills site-settings and home from ../src/content/home.ts, then publishes. Safe to repeat.
pnpm dev                 # http://localhost:1337/admin (first run asks for the first admin)
```

`DATABASE_HOST` in `.env` is `127.0.0.1`, where compose publishes MySQL. The `strapi` container ignores it and uses `db`, the compose service name. To run Strapi against a MySQL outside compose, point `DATABASE_HOST`/`DATABASE_PORT` at it and leave the `docker compose up -d db` step out. `DATABASE_CLIENT=sqlite` with `DATABASE_FILENAME` still works for a throwaway local database, but MySQL is what production runs on.

`pnpm build` compiles the TypeScript and the admin panel. `pnpm start` runs the build. `pnpm seed --force` overwrites the draft with the copy files and publishes again.

Schemas are code (`src/api/*/content-types`, `src/components`). The Content-Type Builder only works in `pnpm dev`; commit what it writes.

## Edit content with AI (MCP)

Strapi has an MCP server built in, so Claude and other AI clients can read, draft and publish content. Nothing to install.

1. Set `MCP_ENABLED=true` in `.env` and restart Strapi. The endpoint is `/mcp`.
2. As a Super Admin, open Settings, Administration Panel, Admin Tokens, and create a token (not an API token, which `/mcp` refuses). Tick read, create and update on the content types, and read and create for the Media Library. Leave publish off if a person should approve changes in the admin first, and leave delete off. Media Library update also lets the AI delete files for good, so leave it off too.
3. Connect: `claude mcp add strapi --transport http http://localhost:1337/mcp -H "Authorization: Bearer <token>"`

Good to know:
- Edits are saved as drafts; the published page changes only on publish. **Redirects have no draft**, so those go live on save.
- An update must send the whole entry, not just the changed field. The AI should get the entry, change it and send it all back. Missing required fields are rejected and nothing is saved.
- Post `body` and legal section blocks are not described to the AI. Their fields are in `src/components/{blog,legal}/*.json`.
- The MCP server cannot upload files. The same token can: `curl -H "Authorization: Bearer <token>" -F files=@image.png http://localhost:1337/upload`. Post images are paths under the site's `/public`, not uploads.
- The token acts as the person who made it. Give each person or client their own, and delete it when it is no longer used.

## What lives where
- `src/api/{home,site-settings,redirect}`: content types. Read-only over REST.
- `src/components/{seo,home}`: `seo.meta` and the fixed home sections.
- `src/lib/rebuild.ts`: debounced deploy hook on publish, unpublish, delete and media changes.
- `src/lib/marketing-role.ts`: the Marketing admin role, rebuilt on every boot.
- `src/lib/preview.ts`: admin Preview button URL.
- `scripts/seed.ts`: the idempotent seed.
