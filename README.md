<p align="center">
  <img src="public/logos/plymhack-lattice.svg" alt="PlymHack 2027 logo" width="72" />
</p>

# PlymHack 2027

Web application for PlymHack 2027, an international 24-hour inter-university hackathon organized by the University of Plymouth on March 13, 2027 across partner universities in the UK, Sri Lanka, Egypt, Malaysia, and Pakistan. Hackathon Hub NSBM hosts the Sri Lanka site at NSBM Green University.

The app runs on Next.js 16 and Cloudflare Workers through OpenNext, with Convex for database storage, file storage, scheduled cleanup, and vector search. The live site is at [plymhack.hackathonhub.site](https://plymhack.hackathonhub.site).

## What this app includes

- **Event site.** Sections for the hero, about overview, eligibility criteria, horizontal event timeline, awards, past-edition memories, organizing committee, partners, FAQ, and the `/privacy` and `/terms` legal pages.
- **Team registration and portal.** Teams of 3 to 4 undergraduates verify the leader email with a 6-digit one-time code, register to receive a `PH27-XXXXX` team code for Devpost, sign back in with the leader email and team code, edit roster details, and resend confirmation emails.
- **Enigma AI assistant.** A retrieval-augmented Q&A chat at `/api/chat` embeds questions with Gemini, retrieves matching delegate booklet excerpts from Convex vector search, and generates plain-text replies through Groq.
- **Convex media delivery.** Site artwork, past-edition photos, and coordinator portraits live in Convex file storage and load through `loadPreloadedSiteMedia` during server rendering.
- **Layered rate limiting.** Cloudflare Workers rate limiters throttle traffic per IP, and `@convex-dev/rate-limiter` enforces per-email cooldowns and attempt caps in Convex.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.5.3, React 19.3.1 with React Compiler |
| Styling and motion | Tailwind CSS v4, GSAP, Lenis |
| Hosting | Cloudflare Workers via `@opennextjs/cloudflare` |
| Backend and storage | Convex 1.52.0, `@convex-dev/rate-limiter` |
| Email delivery | Loops transactional API |
| AI and embeddings | Gemini `gemini-embedding-001`, 768 dimensions; Groq `openai/gpt-oss-20b` |
| Linting and formatting | Biome 2.6.12 |
| Package manager | Bun 1.4.4 |

## Architecture

```mermaid
flowchart LR
  Browser["Browser"] --> Worker["Next.js on Cloudflare Workers"]
  Worker -->|"Bearer REGISTRATION_BRIDGE_SECRET"| ConvexHTTP["Convex HTTP actions"]
  ConvexHTTP --> ConvexDB["Convex tables and rate limiter"]
  Browser --> ConvexMedia["Convex queries and file storage"]
  Worker --> Loops["Loops transactional email API"]
  Worker --> Gemini["Gemini embeddings API"]
  Worker --> Groq["Groq chat completions API"]
  Worker -->|"vectorSearch"| ConvexVec["Convex knowledgeChunks index"]
```

Next.js API routes own cookie management, HMAC hashing of OTP codes, SHA-256 hashing of session and grant tokens, and outbound calls to Loops, Gemini, and Groq. Convex stores `siteAssets`, `memories`, `coordinators`, `knowledgeChunks`, `teams`, `emailVerifications`, and `teamSessions`.

Auth timings and limits defined in `convex/registration.ts` and `convex/rateLimits.ts`:

- Verification codes expire after 15 minutes and allow 5 wrong attempts.
- Registration grant cookies expire after 30 minutes.
- Team session cookies expire after 30 days.
- A cron job in `convex/crons.ts` deletes expired auth records every 6 hours.
- Per-IP edge limits in `wrangler.jsonc` cap `/api/chat` at 5 requests per 60 seconds and auth routes at 10 requests per 60 seconds.
- Convex rate limits enforce 1 OTP request per minute, 5 OTP requests per hour, 6 OTP verifications per 15 minutes, 5 team logins per 15 minutes, and 3 confirmation resends per hour.

## Prerequisites

- [Bun](https://bun.sh) 1.4.4 or newer
- A [Convex](https://convex.dev) project and CLI access
- A [Cloudflare](https://developers.cloudflare.com/workers/) account for Workers deployment
- A [Loops](https://loops.so) account with OTP and confirmation transactional templates
- [Gemini](https://ai.google.dev) and [Groq](https://console.groq.com) API keys for Enigma AI

## Environment variables

Store local Next.js variables in `.env.local` and local Worker secrets in `.dev.vars`. In production, add Worker secrets with `wrangler secret put <NAME>`.

### Next.js and Cloudflare Worker

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_CONVEX_URL` | Yes | None | Convex deployment URL used by the React client and server preloading |
| `NEXT_PUBLIC_CONVEX_SITE_URL` | Yes | None | Convex HTTP actions base URL called by registration routes |
| `REGISTRATION_BRIDGE_SECRET` | Yes | None | Shared bearer secret for `/internal/registration/*` calls and OTP HMAC hashing |
| `LOOPS_API_KEY` | For registration email | None | Loops API key for transactional email |
| `LOOPS_OTP_TEMPLATE_ID` | For OTP email | None | Loops template expecting `otpCode` and `expiresMinutes` |
| `LOOPS_CONFIRMATION_TEMPLATE_ID` | For confirmation email | None | Loops template expecting `leaderName`, `teamName`, `teamCode`, and `devpostUrl` |
| `GEMINI_API_KEY` | For Enigma AI | None | Gemini API key for query and booklet embeddings |
| `GEMINI_EMBEDDING_MODEL` | No | `gemini-embedding-001` | Override the Gemini embedding model name |
| `GROQ_API_KEY` | For Enigma AI | None | Groq API key for chat completions |
| `GROQ_MODEL` | No | `openai/gpt-oss-20b` | Override the Groq chat model name |

### Convex deployment

Set `REGISTRATION_BRIDGE_SECRET` in your Convex deployment so `convex/http.ts` can verify requests from the Next.js routes.

```bash
bunx convex env set REGISTRATION_BRIDGE_SECRET "<matching-secret>"
```

> [!IMPORTANT]
> `REGISTRATION_BRIDGE_SECRET` must match across the Next.js and Worker runtime and the Convex deployment. If it is missing or differs, all `/internal/registration/*` requests return `401 Unauthorized`.

## Local development

1. Install dependencies:

   ```bash
   bun install
   ```

2. Start Convex in development mode and sync schema and functions:

   ```bash
   bunx convex dev
   ```

3. In another terminal, start the Next.js development server:

   ```bash
   bun run dev
   ```

4. Open `http://localhost:3000`.

Check formatting and linting with Biome before committing.

```bash
bun run lint
bun run format
```

## Delegate booklet ingestion

Enigma AI answers questions using chunks stored in the `knowledgeChunks` table. Run the ingestion script whenever the official delegate booklet changes:

```bash
bun run ingest:booklet path/to/delegate-booklet.pdf
```

Supported flags:

- `--doc <id>` sets `documentId`. The default is `delegate-booklet`.
- `--prod` writes to the production Convex deployment instead of dev.

The script accepts `.pdf`, `.md`, and `.txt` files. It reads `GEMINI_API_KEY`, `GEMINI_EMBEDDING_MODEL`, `NEXT_PUBLIC_CONVEX_URL`, and `CONVEX_DEPLOYMENT` from the environment or `.env.local`, splits text into 1,200-character chunks with 200-character overlap, embeds batches of 20 chunks at 768 dimensions, clears prior chunks for that `documentId`, and inserts the new chunks.

## Media and artwork scripts

The `scripts/` directory contains helpers used to populate Convex file storage:

- `scripts/seed-convex-media.mjs` uploads brand assets, empty asset slots, past-edition photos, and coordinator cutouts. Flags include `--only-memories`, `--only-coordinators`, `--slugs <a,b>`, `--cutouts-dir <dir>`, `--preview-only`, `--prune`, and `--prod`.
- `scripts/seed-comic-assets.mjs` extracts artwork from a CBR archive with `scripts/extract-comic-assets.py`, encodes WebP files with `sharp`, and uploads them to `siteAssets`. Flags include `--cbr <path>`, `--out-dir <dir>`, `--only-category <name>`, `--preview-only`, and `--prod`.
- `scripts/remove-coordinator-bg.py` removes photo backgrounds using `rembg` when `seed-convex-media.mjs` invokes it through `uv`.

> [!NOTE]
> `seed-convex-media.mjs` and `seed-comic-assets.mjs` reference author-local file paths and expiring Instagram CDN URLs as defaults. Update those paths or pass `--cbr` and `--cutouts-dir` before running them on a different machine.

## API routes

| Route | Method | Rate limiter | Purpose |
| --- | --- | --- | --- |
| `/api/chat` | `POST` | `CHAT_RATE_LIMITER` | Embeds the latest user message, queries up to 5 chunks with score at least `0.35`, and returns a Groq reply. Accepts up to 6 messages and 600 characters per user message. |
| `/api/registration/request-otp` | `POST` | `AUTH_RATE_LIMITER`, Convex OTP limits | Creates an OTP challenge and sends a 6-digit code via Loops. Rolls back the challenge if email delivery fails. |
| `/api/registration/verify-otp` | `POST` | `AUTH_RATE_LIMITER`, `otpVerify` | Verifies the 6-digit code and sets the HttpOnly `plymhack_reg_grant` cookie. |
| `/api/registration/complete` | `POST` | `AUTH_RATE_LIMITER` | Validates 3 to 4 team members, creates the team with a `PH27-XXXXX` code, sets `plymhack_session`, and sends a confirmation email. |
| `/api/registration/login` | `POST` | `AUTH_RATE_LIMITER`, `teamLogin` | Signs a team in using its leader email and team code and sets `plymhack_session`. |
| `/api/registration/session` | `GET` | None | Returns the active team session or any pending verified email grant. |
| `/api/registration/team` | `PATCH` | `AUTH_RATE_LIMITER` | Updates the authenticated team name, university, and member roster. |
| `/api/registration/logout` | `POST` | None | Revokes the session token in Convex and clears auth cookies. |
| `/api/registration/resend-confirmation` | `POST` | `AUTH_RATE_LIMITER`, `resendConfirmation` | Resends the registration confirmation email for the signed-in team. |

## Project layout

```text
convex/
  crons.ts             Scheduled cleanup of expired OTPs and sessions
  http.ts              Bearer-protected /internal/registration/* routes
  knowledge.ts         Vector search action and chunk hydration query
  knowledgeAdmin.ts    Internal mutations used by ingest-booklet.mjs
  media.ts             Public queries resolving Convex storage URLs
  mediaAdmin.ts        Internal mutations used by media seeding scripts
  rateLimits.ts        @convex-dev/rate-limiter definitions
  registration.ts      OTP, registration, login, session, and update mutations
  schema.ts            Convex tables and indexes
public/logos/          SVG logos and favicon
scripts/               Booklet ingestion and media seeding scripts
src/app/               App Router pages, legal routes, and API routes
src/components/        Page sections, providers, and UI components
src/data/site.ts       Event copy, schedule, FAQ, navigation, and asset keys
src/lib/               Loops, media preloading, RAG, and registration helpers
```

## Commands

| Command | Action |
| --- | --- |
| `bun run dev` | Start the Next.js development server |
| `bun run build` | Build the Next.js application |
| `bun run start` | Start the production Next.js server |
| `bun run lint` | Run `biome check` |
| `bun run format` | Format files with `biome format --write` |
| `bun run preview` | Build and preview on local Workers via OpenNext |
| `bun run deploy` | Build and deploy to Cloudflare Workers |
| `bun run upload` | Build and upload a Worker version without activating traffic |
| `bun run cf-typegen` | Regenerate `cloudflare-env.d.ts` from `wrangler.jsonc` |
| `bun run ingest:booklet` | Chunk, embed, and upload a delegate booklet to Convex |

## Deployment

> [!WARNING]
> Deploy Convex schema and functions before deploying the Worker if you changed any table, index, or `/internal/registration/*` contract.

1. Push Convex changes to production:

   ```bash
   bunx convex deploy
   ```

2. Confirm production secrets exist on both Convex and Cloudflare Workers, then build and deploy the Worker:

   ```bash
   bun run deploy
   ```

`wrangler.jsonc` routes the Worker to `plymhack.hackathonhub.site` with observability enabled, `nodejs_compat`, static assets from `.open-next/assets`, and image optimization bound to `IMAGES`.
