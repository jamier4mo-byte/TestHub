# TestHub

A private, login-gated personal command center — dark navy + glowing green futuristic UI, with a Homepage, AI chat, Files, Projects, and Settings.

## Stack

Next.js 14 (App Router) + TypeScript + Tailwind CSS, NextAuth (credentials) for auth, Prisma + Postgres for data, local-disk file storage for the MVP.

## Deploying to Vercel (no terminal required)

This is the easiest path — Vercel runs `npm install` and the database setup for you on every deploy, so you never need Node or npm on your own machine.

**1. Create a free Postgres database on Neon**
Go to neon.tech, sign up, create a new project. Copy the connection string it gives you (starts with `postgresql://` and ends with `?sslmode=require`) — you'll need it in step 4.

**2. Get the code onto GitHub**
Go to github.com, sign in (or create a free account), click "New repository", name it `testhub`. On the next screen, use "uploading an existing file" and drag in everything from the unzipped `aether` folder (or use GitHub Desktop if you have it). No `git` command needed.

**3. Import into Vercel**
Go to vercel.com, sign in with your GitHub account, click "Add New Project", and select the `testhub` repo you just created.

**4. Set environment variables**
Before deploying, add these under the project's Environment Variables:

| Key | Value |
|---|---|
| `DATABASE_URL` | the Neon connection string from step 1 |
| `NEXTAUTH_SECRET` | `zCxbIWsSMKI5WWElD4/ESWArNPTWdrdHhDrytfZDSaM=` (already generated for you — fine to use, or generate your own) |
| `NEXTAUTH_URL` | leave blank for now |
| `ANTHROPIC_API_KEY` | optional — leave blank to use the placeholder AI replies for now |

**5. Deploy**
Click Deploy. Vercel will install dependencies, push the database schema, seed your account, and build the app automatically (see the `build` script in `package.json` — it runs `prisma db push` and the seed script every time, both safe to repeat).

**6. Fix the login redirect URL**
Once it's deployed, copy the `.vercel.app` URL Vercel gives you, go back to Environment Variables, set `NEXTAUTH_URL` to that exact URL, then click Redeploy (no code changes needed, just re-run the deploy so the new env var takes effect).

**7. Log in**
Visit your site. Login is:
- Email: `jamie.ramskill@outlook.com`
- Password: `ChangeMe123!`

Go straight to Settings and change that password.

## Running it locally instead (requires Node/npm)

```bash
npm install
cp .env.example .env
# paste your Neon DATABASE_URL into .env, and a NEXTAUTH_SECRET
npm run dev
```

The `build` script (used above for Vercel) handles `prisma db push` and seeding automatically; locally you can also run them individually with `npm run db:push` and `npm run db:seed` if you're using `next dev` directly.

## Wiring up the AI tab

The AI chat works out of the box with a clearly-labeled stub reply. To connect it to real Claude responses, set `ANTHROPIC_API_KEY` as an environment variable (in Vercel, or in `.env` locally), and optionally `ANTHROPIC_MODEL` (default `claude-sonnet-4-5`).

## Known limitation: file uploads on Vercel

The Files tab currently writes uploads to local disk (`UPLOAD_DIR`). On Vercel's serverless hosting, that storage doesn't persist between deploys or scale across instances — uploaded files may disappear. This is fine for trying the app out, but before relying on Files for real, swap the upload code in `src/app/api/files/route.ts` and `src/app/api/files/[id]/route.ts` for a cloud blob store (Vercel Blob is the most drop-in option). Flagging this clearly rather than letting it surprise you later.

## Project structure

- `src/app/login` — the login screen (particle field + scan-grid background, glowing wordmark)
- `src/app/(dashboard)` — everything behind the auth gate: `home`, `ai`, `files`, `projects`, `settings`
- `src/app/api` — route handlers for auth, AI chat, files, projects, settings
- `src/components` — shared UI (Sidebar, TopBar, GlowCard, ChatWindow, FilesManager, ProjectsBoard, SettingsForm, ParticleField, Logo)
- `prisma/schema.prisma` — User, Project, FileAsset, ChatMessage, LoginEvent models

## Notes on the MVP scope

- Settings and the Files list/detail view use a light (white/black) theme as recommended; the rest of the app stays in the dark navy/glow-green theme. This split is easy to revisit in `src/app/(dashboard)/files/page.tsx` and `src/app/(dashboard)/settings/page.tsx`.
- New trusted-user signup is manual for now (edit `prisma/seed.ts` and redeploy, or add directly to the database) — a self-service invite flow is flagged as a v2 item.
