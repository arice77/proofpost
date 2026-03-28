# ProofPost Build Phases

## Architecture note

Explicit architecture deviation flag:

- The folder diagram inside [ARCHITECTURE.md](/Users/abinsaji/dev/GL/ARCHITECTURE.md) still references `gk/ARCHITECTURE.md`, but your instruction says the source of truth is root [ARCHITECTURE.md](/Users/abinsaji/dev/GL/ARCHITECTURE.md). This plan follows the root file as canonical and does not otherwise deviate from the architecture.

## Phase 1 — Project Scaffold And Static Shell

### What gets built
- Create `package.json`
- Create `tsconfig.json`
- Create `next.config.js`
- Create `app/layout.tsx`
- Create `app/page.tsx`
- Create `app/globals.css`
- Create `app/verify/[cid]/page.tsx`
- Create `app/dashboard/page.tsx`
- Create `components/publish-composer.tsx`
- Create `components/publish-submit.tsx`
- Create `components/proof-receipt.tsx`
- Create `components/verify-panel.tsx`
- Create `components/verify-result-badge.tsx`
- Create `components/cid-chip.tsx`
- Create `components/demo-steps.tsx`
- Create `components/dashboard-list.tsx`
- Create `components/empty-state.tsx`
- Create `public/badge-preview.svg`
- Create `lib/env.ts`
- Create `types/api.ts`
- Create `types/proof.ts`
- Create `types/db.ts`
- Write static placeholder versions of the pages and components only
- No API routes
- No Storacha integration
- No Supabase integration
- No hashing yet

### How to manually test this phase
- In terminal, install dependencies:
```bash
npm install
```
- Start the app:
```bash
npm run dev
```
- Visit [http://localhost:3000](http://localhost:3000)
- Visit [http://localhost:3000/verify/test-cid](http://localhost:3000/verify/test-cid)
- Visit [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
- In terminal, confirm the home page responds:
```bash
curl -i http://localhost:3000
```
- Expected success:
  - All three pages render without a Next.js crash
  - Home page shows the ProofPost pitch and placeholder publish UI
  - Verify page shows a placeholder verifier UI and echoes the route CID
  - Dashboard page shows a placeholder empty state
  - `curl` returns `HTTP/1.1 200 OK`
- Expected failure mode:
  - Browser shows Next.js compilation error, missing module error, or hydration error
  - `curl` returns `500` or connection refused

### Do not proceed to Phase 2 until
- `npm run dev` starts successfully
- `/`, `/verify/test-cid`, and `/dashboard` all render with no runtime error

### Common failures and fixes
- `next: command not found` → dependencies not installed → run `npm install`
- App compiles but route crashes → incorrect App Router file placement → verify the page files are under `app/`
- CSS not loading → missing `app/globals.css` import in `app/layout.tsx` → import the global stylesheet there

## Phase 2 — Core Proof Utilities

### What gets built
- Create `lib/canonicalize.ts`
- Create `lib/hash.ts`
- Create `lib/proof-payload.ts`
- Create `lib/validators.ts`
- Create `lib/gateway.ts`
- Expand `types/proof.ts`
- Expand `types/api.ts`
- Update `lib/env.ts` for normalization version and body length config
- Update `components/publish-composer.tsx`
- Update `components/publish-submit.tsx`
- Update `app/page.tsx`
- Write:
  - canonical text normalization function
  - SHA-256 helper
  - proof payload builder
  - request validation helpers
  - Storacha gateway URL builder
- Add client-side hash preview behavior on the homepage publish form only
- No API routes yet
- No Storacha client yet
- No Supabase yet

### How to manually test this phase
- Start the app:
```bash
npm run dev
```
- Visit [http://localhost:3000](http://localhost:3000)
- Enter this title:
```text
Water shortage update
```
- Enter this body:
```text
Government confirms water shortage in Bangalore affecting 2M people
```
- Observe the client-side preview area
- Change one word in the body from `confirms` to `denies`
- Observe the preview again
- In terminal, confirm the page still responds:
```bash
curl -i http://localhost:3000
```
- Expected success:
  - Home page shows a computed SHA-256 preview or proof preview state
  - Replacing one word changes the displayed hash
  - Empty body disables publish action
  - Over-limit content shows validation feedback
  - `curl` returns `HTTP/1.1 200 OK`
- Expected failure mode:
  - Hash preview never appears
  - Changing one word does not change the hash
  - Page throws `crypto.subtle` or client component errors

### Do not proceed to Phase 3 until
- A body string consistently produces a visible hash preview on the homepage
- Changing a single character changes the displayed hash

### Common failures and fixes
- Hash preview is blank → publish UI still rendered as a Server Component → move interactive logic into a Client Component
- Hash changes unexpectedly between whitespace-only edits → canonicalization logic is inconsistent → verify the normalization rules exactly match `proofpost-text-v1`
- Browser error about `crypto` → hashing code running on server instead of browser → keep live preview hashing inside the client component

## Phase 3 — Publish API, Storacha Server Client, And Supabase Metadata

### What gets built
- Create `lib/storacha/server-client.ts`
- Create `lib/storacha/abilities.ts`
- Create `lib/supabase/server.ts`
- Create `app/api/publish/route.ts`
- Create `supabase/migrations/001_create_posts.sql`
- Update `lib/env.ts`
- Update `types/db.ts`
- Update `types/api.ts`
- Write:
  - Storacha server client using BYO delegation env vars
  - Supabase server client helper using service role key
  - publish route request parsing and validation
  - server-side canonicalization and re-hashing
  - proof payload creation
  - Storacha upload of `proof.json`
  - Supabase insert into `posts`
  - publish response shape from the architecture
- No verify route yet
- No verify page behavior yet
- No homepage integration beyond direct API testing

### How to manually test this phase
- Create `.env.local` with:
```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
STORACHA_KEY=your-storacha-agent-key
STORACHA_PROOF=your-base64-delegation
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PROOFPOST_MAX_BODY_CHARS=20000
PROOFPOST_NORMALIZATION_VERSION=proofpost-text-v1
STORACHA_GATEWAY_SUBDOMAIN_ORIGIN=https://ipfs.storacha.link
```
- Apply the Supabase SQL in your Supabase SQL editor using the contents of:
  - [supabase/migrations/001_create_posts.sql](/Users/abinsaji/dev/GL/supabase/migrations/001_create_posts.sql)
- Start the app:
```bash
npm run dev
```
- Publish a proof with `curl`:
```bash
curl -i -X POST http://localhost:3000/api/publish \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Water shortage update",
    "body":"Government confirms water shortage in Bangalore affecting 2M people",
    "authorLabel":"demo",
    "uploadMode":"server",
    "cid":null,
    "sha256":null,
    "normalization":"proofpost-text-v1"
  }'
```
- Copy the returned `cid`
- Open the returned `gatewayUrl` in your browser
- Expected success:
  - `curl` returns `HTTP/1.1 201 Created`
  - Response JSON contains `postId`, `cid`, `filePath`, `gatewayUrl`, `sha256`, `publishedAt`, and `verifyUrl`
  - Visiting the `gatewayUrl` returns a JSON document named `proof.json`
  - The JSON contains `title`, `body`, `sha256`, `normalization`, and `publishedAt`
  - A row appears in Supabase `public.posts`
- Expected failure mode:
  - `500` with `STORACHA_UPLOAD_FAILED`
  - `500` with `DB_WRITE_FAILED`
  - `400` with `VALIDATION_ERROR`
  - Gateway URL 404s or returns non-JSON

### Do not proceed to Phase 4 until
- `POST /api/publish` returns a valid `201` response with a real CID
- Opening the returned `gatewayUrl` shows the expected `proof.json` payload

### Common failures and fixes
- `STORACHA_UPLOAD_FAILED` immediately → bad `STORACHA_KEY` or `STORACHA_PROOF` → recreate the delegated credentials and restart the dev server
- Publish succeeds but gateway URL fails → uploaded filename is not `proof.json` → force the uploaded file name to exactly `proof.json`
- `DB_WRITE_FAILED` with auth error → wrong Supabase key type → use the service role key on the server only
- `VALIDATION_ERROR` for valid input → request parser mismatched the architecture contract → check `uploadMode`, `cid`, and `normalization`

## Phase 4 — Verify API And Public Verify Page

### What gets built
- Create `app/api/verify/route.ts`
- Update `app/verify/[cid]/page.tsx`
- Update `components/verify-panel.tsx`
- Update `components/verify-result-badge.tsx`
- Update `lib/validators.ts`
- Update `types/api.ts`
- Write:
  - verify route request parsing
  - CID validation
  - gateway fetch of `proof.json`
  - payload parsing and validation
  - claimed body canonicalization and SHA-256 recomputation
  - verified vs tampered response handling
  - verify page form that submits claimed content to the API
- No homepage publish integration yet
- No dashboard yet
- No client delegation route yet

### How to manually test this phase
- Start the app:
```bash
npm run dev
```
- First publish one proof and save its `cid`:
```bash
curl -s -X POST http://localhost:3000/api/publish \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Water shortage update",
    "body":"Government confirms water shortage in Bangalore affecting 2M people",
    "authorLabel":"demo",
    "uploadMode":"server",
    "cid":null,
    "sha256":null,
    "normalization":"proofpost-text-v1"
  }'
```
- Verify matching content with `curl`:
```bash
curl -i -X POST http://localhost:3000/api/verify \
  -H "Content-Type: application/json" \
  -d '{
    "cid":"PASTE_CID_HERE",
    "claimedBody":"Government confirms water shortage in Bangalore affecting 2M people",
    "normalization":"proofpost-text-v1"
  }'
```
- Verify tampered content with `curl`:
```bash
curl -i -X POST http://localhost:3000/api/verify \
  -H "Content-Type: application/json" \
  -d '{
    "cid":"PASTE_CID_HERE",
    "claimedBody":"Government denies water shortage in Bangalore affecting 2M people",
    "normalization":"proofpost-text-v1"
  }'
```
- Visit [http://localhost:3000/verify/PASTE_CID_HERE](http://localhost:3000/verify/PASTE_CID_HERE)
- Paste the original body, submit, then paste the tampered body and submit again
- Expected success:
  - First `curl` returns `HTTP/1.1 200 OK` with `"status":"verified"`
  - Second `curl` returns `HTTP/1.1 200 OK` with `"status":"tampered"`
  - Verify page shows a clear verified state for matching content
  - Verify page shows a clear tampered state after one-word change
- Expected failure mode:
  - Invalid CID returns `400` or a structured `INVALID_CID`
  - Missing Storacha payload returns `PAYLOAD_NOT_FOUND`
  - Broken gateway JSON returns `PAYLOAD_INVALID`
  - Matching content incorrectly shows tampered

### Do not proceed to Phase 5 until
- `POST /api/verify` returns `verified` for original content and `tampered` for one-word edits
- `/verify/[cid]` shows the same result states as the raw API

### Common failures and fixes
- Original text shows `tampered` → canonicalization differs between publish and verify → reuse the same shared normalization helper on both paths
- Verify route cannot parse payload → gateway fetch URL is wrong → ensure it fetches `https://<cid>.ipfs.storacha.link/proof.json`
- Verify page loads but never updates → client form not wired to the route → inspect the POST request in browser devtools and compare to the API contract

## Phase 5 — Homepage Publish Flow, Proof Receipt, And Live Demo Loop

### What gets built
- Update `app/page.tsx`
- Update `components/publish-composer.tsx`
- Update `components/publish-submit.tsx`
- Update `components/proof-receipt.tsx`
- Update `components/demo-steps.tsx`
- Update `components/cid-chip.tsx`
- Wire homepage UI to `POST /api/publish`
- Render proof receipt from the real publish response
- Add the live tamper demo flow on the homepage using the existing publish and verify APIs
- Keep the homepage focused on:
  - one-sentence pitch
  - publish composer
  - proof receipt
  - live tamper demo
- No dashboard yet
- No client delegation route yet

### How to manually test this phase
- Start the app:
```bash
npm run dev
```
- Visit [http://localhost:3000](http://localhost:3000)
- Enter this title:
```text
PL Genesis result
```
- Enter this body:
```text
Abin Saji won first place at PL Genesis
```
- Click the publish action
- Copy the returned verification link
- Change the body to:
```text
Abin Saji lost first place at PL Genesis
```
- Use the homepage demo verify action
- Open the copied verification link in the browser
- Expected success:
  - Publish returns a visible proof receipt on the homepage
  - Receipt shows CID, publish timestamp, Storacha link, and verify link
  - Changing one word and verifying shows a clear tampered state
  - Visiting the verify link opens the public verification page for that CID
- Expected failure mode:
  - Publish button appears to work but no receipt appears
  - Receipt shows malformed URLs
  - Tamper demo keeps showing verified after content changes

### Do not proceed to Phase 6 until
- A full homepage publish produces a real receipt without using `curl`
- The homepage demo reproduces the judge moment: publish original text, edit one word, verify tampered

### Common failures and fixes
- Publish works through `curl` but not the homepage → client request body differs from API contract → compare the browser POST payload to the route schema
- Receipt link is broken → `NEXT_PUBLIC_APP_URL` is missing or wrong → set it to the actual local or deployed origin
- Demo verify uses stale text → local state not updated after edits → verify that the claimed body is read from the current textarea value

## Phase 6 — Dashboard And Optional Storacha Delegation Route

### What gets built
- Create `app/api/posts/route.ts`
- Create `app/api/storacha/delegation/route.ts`
- Create `lib/storacha/browser-client.ts`
- Update `app/dashboard/page.tsx`
- Update `components/dashboard-list.tsx`
- Update `components/empty-state.tsx`
- Update `lib/storacha/abilities.ts`
- Update `types/api.ts`
- Write:
  - dashboard list route backed by Supabase
  - dashboard page fetching recent proofs
  - optional short-lived UCAN delegation route for future browser-direct uploads
  - browser Storacha client helper for the delegated-client path
- Keep delegation route unused by the homepage unless intentionally enabled later
- No auth system
- No extra product scope beyond the architecture

### How to manually test this phase
- Start the app:
```bash
npm run dev
```
- Create at least two proofs from the homepage or with `curl`
- List posts in terminal:
```bash
curl -i "http://localhost:3000/api/posts?limit=20"
```
- Visit [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
- Test delegation route with a sample DID:
```bash
curl -i -X POST http://localhost:3000/api/storacha/delegation \
  -H "Content-Type: application/json" \
  -d '{
    "audienceDid":"did:key:z6MkhYExampleDidReplaceThis"
  }'
```
- Expected success:
  - `GET /api/posts` returns `HTTP/1.1 200 OK` with recent proof metadata
  - Dashboard lists recent items with title, CID, timestamp, and links
  - Delegation route returns either a valid delegation payload for a real DID or a structured invalid-DID error for a fake DID
  - Existing publish and verify flows still work unchanged
- Expected failure mode:
  - Dashboard is blank despite existing rows
  - `/api/posts` returns malformed data or wrong field names
  - Delegation route crashes instead of returning structured JSON

### Do not proceed to release prep until
- `/api/posts` and `/dashboard` both show the same recent proof data
- Adding the optional delegation route does not break the MVP server-upload publish flow

### Common failures and fixes
- Dashboard empty but Supabase has rows → query ordering or column mapping is wrong → compare selected columns to the `posts` schema exactly
- `/api/posts` returns `500` → server helper still reading wrong env vars → verify `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`
- Delegation route fails for a valid DID → Storacha server client setup is incomplete → confirm the app added the delegated space and set it current before creating user delegations

## Phase 7 — UI/UX Polish for End-User Readiness

### What gets built
- Create `components/site-header.tsx` — persistent top navigation with logo wordmark and page links
- Create `components/site-footer.tsx` — minimal footer with project name and Storacha attribution
- Create `lib/format.ts` — `formatDate()` (Intl.DateTimeFormat) and `copyToClipboard()` (navigator.clipboard) helpers
- Create `app/opengraph-image.tsx` — auto-generated OG social preview image using Next.js ImageResponse
- Create `public/favicon.svg` — branded SVG favicon
- Update `app/layout.tsx` — add `next/font/google` (Inter), render header and footer, add OG and Twitter metadata
- Update `app/globals.css` — add nav/footer styles, CSS transitions on buttons/badges/inputs, focus-visible rings, badge entrance animation, 480px and 840px responsive breakpoints, refined spacing and typography
- Update `components/cid-chip.tsx` — add copy-to-clipboard button with visual feedback
- Update `components/proof-receipt.tsx` — format dates with `formatDate()`, add copy-to-clipboard on verify and gateway URLs
- Update `components/verify-result-badge.tsx` — add inline SVG check/X icons and card entrance animation
- Update `components/demo-steps.tsx` — add numbered step indicators with active-step highlight
- Update `components/dashboard-list.tsx` — format dates, improve verify link text
- Update `components/empty-state.tsx` — add placeholder icon
- Update `components/publish-submit.tsx` — tighten preview card, truncate hash display
- Update `components/publish-composer.tsx` — tighten heading and description copy
- Update `components/verify-panel.tsx` — improve copy, promote verify button to primary
- Update `app/page.tsx` — tighten hero copy for end-user clarity, remove hackathon-specific eyebrow
- Update `app/verify/[cid]/page.tsx` — tighten copy, add back-to-home link
- Update `app/dashboard/page.tsx` — tighten copy, add back-to-home link
- No new runtime dependencies (next/font is built-in, clipboard and date formatting use browser APIs, icons are inline SVG)
- No Tailwind migration — stays on the existing CSS custom-property architecture

### How to manually test this phase
- Start the app:
```bash
npm run dev
```
- Visit [http://localhost:3000](http://localhost:3000)
- Confirm:
  - Persistent header with ProofPost logo and Home/Dashboard links appears at the top
  - Footer with Storacha attribution appears at the bottom
  - Font is Inter (sans-serif), not Georgia (serif)
  - Hero copy reads "Publish anything. Prove it hasn't changed." without hackathon references
  - Demo steps show numbered circles with active highlight
  - Publish a proof and confirm the receipt shows formatted dates and copyable CID/URLs
  - Click the copy button on a CID chip — it should show a checkmark briefly
  - Verified/tampered badges show check/X icons and animate in
- Visit [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
  - Back-to-home link appears above the hero
  - Dates are formatted (e.g. "Mar 28, 2026, 8:12 AM")
- Visit [http://localhost:3000/verify/test-cid](http://localhost:3000/verify/test-cid)
  - Back-to-home link appears above the hero
  - Verify button is primary (green), not ghost
- Check the favicon in the browser tab
- Resize the browser to 480px and confirm:
  - Nav links remain visible but compact
  - Buttons stack vertically
  - Cards have smaller padding and border-radius
  - Footer stacks vertically
- Expected success:
  - All three pages render with consistent nav and footer
  - No console errors
  - Fonts load without layout shift
  - Copy-to-clipboard works in all locations
- Expected failure mode:
  - `next/font` import error → verify Inter is available via `next/font/google`
  - Copy button does nothing → browser does not support `navigator.clipboard` in insecure context → test on `localhost` which is treated as secure
  - OG image route crashes → check `app/opengraph-image.tsx` for valid JSX (no unsupported CSS properties)

### Do not proceed to submission prep until
- `npm run dev` starts with no console errors
- All three pages show the shared header and footer
- Copy-to-clipboard works on CID chips and URL links
- Status badges animate in with check/X icons
- Mobile layout is correct at 480px

### Common failures and fixes
- Header/footer not visible → layout.tsx not importing the components → verify the import paths
- Font still serif → `inter.variable` not applied to `<html>` className → check layout.tsx
- Copy button throws → page served over non-localhost HTTP → clipboard API requires secure context
- OG image 500 → ImageResponse JSX uses unsupported CSS → only use flexbox, no grid in OG image JSX
- Badge animation not visible → browser caches old CSS → hard refresh
