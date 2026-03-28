# ProofPost Architecture

## Purpose

This document turns the hackathon brief in [CONTEXT.md](/Users/abinsaji/dev/GL/CONTEXT.md) into a build-ready technical plan for a Next.js 14 App Router app that proves content integrity with Storacha CIDs, Web Crypto SHA-256 hashes, and a minimal Supabase metadata layer.

This is architecture only. No application code is included here.

## Feasibility Verdict

Yes, the core flows are buildable with the currently documented SDKs and APIs:

1. Publish:
   - Create a deterministic proof payload in the app.
   - Hash the body text with `crypto.subtle.digest('SHA-256', ...)`.
   - Upload the payload to Storacha with `@storacha/client`.
   - Receive a content CID.
   - Store metadata in Supabase.
2. Verify:
   - Fetch the original payload back from Storacha through an IPFS gateway using the CID.
   - Recompute the hash for the claimed content using the same normalization rules.
   - Compare the recomputed hash with the original hash stored inside the Storacha payload and in Supabase.

The plan is technically sound, but the docs reveal a few important gotchas:

1. Storacha email login is for persistent clients, not serverless backends. For Next.js route handlers, use Storacha's bring-your-own-delegation setup with a generated key and delegation proof in env vars.
2. Storacha `uploadFile` wraps uploads in an IPFS directory by default. Retrieval must therefore use a predictable filename path such as `/proof.json`, not just the bare CID URL.
3. Storacha uploads are public and effectively durable. Never upload private drafts or anything that may need guaranteed deletion later.
4. Next.js route handlers use the Web `Request` / `Response` APIs and `GET` handlers are cached by default. Use `POST` for verification logic and force the runtime to Node.js for Storacha server helpers.
5. Web Crypto `digest()` is not streaming. For this product, that is acceptable because the MVP is short-form article/text proofing, not multi-megabyte documents.
6. The CID proves the uploaded payload bytes, not directly the user-visible article body in isolation. To make verification UX simple, the uploaded JSON payload must include the canonicalized body text and its SHA-256 digest.

## Recommended Architecture Choice

Use a server-upload MVP first, while structuring the code so browser-direct Storacha uploads via delegated UCANs can be added without a rewrite.

Why this is the right hackathon choice:

1. Lowest integration risk for the first working demo.
2. Keeps Storacha central to the proof model.
3. Still uses the documented Storacha serverless-safe delegation pattern.
4. Leaves a clean upgrade path to direct browser uploads if we want a more impressive Storacha story after the MVP works.

### Upload Modes

Primary MVP mode:

- Browser hashes content.
- Browser sends payload to `POST /api/publish`.
- Next.js route uploads to Storacha using server-owned delegated credentials.
- Route stores metadata in Supabase and returns the proof receipt.

Optional phase-2 mode:

- Browser requests a short-lived Storacha delegation from `POST /api/storacha/delegation`.
- Browser uploads directly to Storacha with `@storacha/client`.
- Browser then calls `POST /api/publish` in "metadata-only" mode to persist the resulting CID.

The folder structure below supports both, but only the server-upload path is required for the first working product.

## Proof Model

### Canonical Text Rule

Hash the exact text the user intends to prove after applying one normalization function that is versioned and shared everywhere:

- Convert line endings to `\n`
- Trim trailing whitespace on each line
- Trim leading and trailing empty lines
- Preserve internal whitespace and punctuation

Store the normalization version with each proof. This prevents future verification drift.

### Payload Stored on Storacha

Upload a single JSON file named `proof.json` with this shape:

```json
{
  "version": 1,
  "title": "Government confirms water shortage in Bangalore affecting 2M people",
  "body": "Government confirms water shortage in Bangalore affecting 2M people",
  "sha256": "hex-encoded-body-hash",
  "normalization": "proofpost-text-v1",
  "publishedAt": "2026-03-28T08:12:31.000Z",
  "app": {
    "name": "ProofPost",
    "source": "proofpost.app"
  }
}
```

Why this payload:

1. The CID locks the exact JSON bytes.
2. The JSON contains the original body and the body hash.
3. Verification can be explained visually and quickly to judges.
4. Retrieval through `CID + /proof.json` is straightforward.

## Folder And File Structure

Exact planned structure:

```text
/Users/abinsaji/dev/GL/
├── CONTEXT.md
├── gk/
│   └── ARCHITECTURE.md
├── app/
│   ├── layout.tsx
│   ├── opengraph-image.tsx
│   ├── page.tsx
│   ├── verify/
│   │   └── [cid]/
│   │       └── page.tsx
│   ├── embed/
│   │   └── [cid]/
│   │       └── page.tsx
│   ├── dashboard/
│   │   └── page.tsx
│   ├── api/
│   │   ├── publish/
│   │   │   └── route.ts
│   │   ├── verify/
│   │   │   └── route.ts
│   │   ├── posts/
│   │   │   └── route.ts
│   │   └── storacha/
│   │       └── delegation/
│   │           └── route.ts
│   └── globals.css
├── components/
│   ├── site-header.tsx
│   ├── site-footer.tsx
│   ├── publish-composer.tsx
│   ├── publish-submit.tsx
│   ├── proof-receipt.tsx
│   ├── verify-panel.tsx
│   ├── verify-result-badge.tsx
│   ├── cid-chip.tsx
│   ├── demo-steps.tsx
│   ├── dashboard-list.tsx
│   └── empty-state.tsx
├── lib/
│   ├── env.ts
│   ├── hash.ts
│   ├── canonicalize.ts
│   ├── proof-payload.ts
│   ├── validators.ts
│   ├── gateway.ts
│   ├── format.ts
│   ├── supabase/
│   │   └── server.ts
│   └── storacha/
│       ├── server-client.ts
│       ├── browser-client.ts
│       └── abilities.ts
├── types/
│   ├── api.ts
│   ├── proof.ts
│   └── db.ts
├── supabase/
│   └── migrations/
│       └── 001_create_posts.sql
├── public/
│   ├── badge-preview.svg
│   └── favicon.svg
├── .env.local
├── package.json
├── tsconfig.json
└── next.config.js
```

## Route Plan

All API routes live in Next.js App Router route handlers.

### `POST /api/publish`

Purpose:

- Primary endpoint for creating a proof.
- In MVP mode, uploads to Storacha and writes Supabase metadata.
- In delegated-upload mode, skips Storacha upload if a CID is already supplied.

Request body:

```json
{
  "title": "string",
  "body": "string",
  "authorLabel": "string | null",
  "uploadMode": "server",
  "cid": null,
  "sha256": "optional hex string from client",
  "normalization": "proofpost-text-v1"
}
```

Alternate delegated-upload request body:

```json
{
  "title": "string",
  "body": "string",
  "authorLabel": "string | null",
  "uploadMode": "delegated-client",
  "cid": "bafy...",
  "sha256": "hex string",
  "normalization": "proofpost-text-v1"
}
```

Validation rules:

1. `title` required, max 160 chars.
2. `body` required, max 20,000 chars for MVP.
3. `normalization` must equal supported version.
4. If `uploadMode=delegated-client`, `cid` and `sha256` are required.
5. Server always recomputes the canonical hash before persisting.

Success response `201`:

```json
{
  "postId": "uuid",
  "cid": "bafy...",
  "filePath": "proof.json",
  "gatewayUrl": "https://bafy....ipfs.storacha.link/proof.json",
  "sha256": "hex string",
  "publishedAt": "2026-03-28T08:12:31.000Z",
  "verifyUrl": "https://app.example.com/verify/bafy..."
}
```

Failure responses:

```json
{
  "error": {
    "code": "VALIDATION_ERROR | STORACHA_UPLOAD_FAILED | DB_WRITE_FAILED",
    "message": "human readable message"
  }
}
```

### `POST /api/verify`

Purpose:

- Compares claimed content with the original proof payload referenced by CID.
- Central verification entry point for homepage demo and verify page.

Request body:

```json
{
  "cid": "bafy...",
  "claimedBody": "string",
  "normalization": "proofpost-text-v1"
}
```

Processing steps:

1. Fetch `proof.json` from Storacha gateway using CID.
2. Parse payload JSON.
3. Recompute hash for `claimedBody`.
4. Compare with payload `sha256`.
5. Optionally look up metadata row in Supabase for display details.

Success response `200` when verified:

```json
{
  "status": "verified",
  "cid": "bafy...",
  "publishedAt": "2026-03-28T08:12:31.000Z",
  "title": "string",
  "originalSha256": "hex string",
  "claimedSha256": "hex string",
  "gatewayUrl": "https://bafy....ipfs.storacha.link/proof.json"
}
```

Success response `200` when tampered:

```json
{
  "status": "tampered",
  "cid": "bafy...",
  "publishedAt": "2026-03-28T08:12:31.000Z",
  "title": "string",
  "originalSha256": "hex string",
  "claimedSha256": "hex string",
  "gatewayUrl": "https://bafy....ipfs.storacha.link/proof.json",
  "originalBody": "string"
}
```

Failure responses:

```json
{
  "error": {
    "code": "INVALID_CID | PAYLOAD_NOT_FOUND | PAYLOAD_INVALID | VERIFICATION_FAILED",
    "message": "human readable message"
  }
}
```

### `POST /api/storacha/delegation`

Purpose:

- Optional phase-2 route for direct browser uploads using Storacha UCAN delegation.
- Not required for MVP demo, but should exist in the architecture because it is the documented browser-direct path.

Request body:

```json
{
  "audienceDid": "did:key:..."
}
```

Success response `200`:

```json
{
  "delegationArchiveBase64": "base64-encoded-archive",
  "spaceDid": "did:key:...",
  "abilities": [
    "space/blob/add",
    "space/index/add",
    "filecoin/offer",
    "upload/add"
  ],
  "expiresAt": "2026-03-29T08:12:31.000Z"
}
```

Failure response:

```json
{
  "error": {
    "code": "INVALID_AUDIENCE_DID | DELEGATION_FAILED",
    "message": "human readable message"
  }
}
```

### `GET /api/posts`

Purpose:

- Dashboard metadata list.
- Server-side only for MVP.

Query params:

- `limit`: optional, default `20`, max `50`
- `cursor`: optional ISO timestamp or opaque cursor

Success response `200`:

```json
{
  "items": [
    {
      "id": "uuid",
      "title": "string",
      "cid": "bafy...",
      "sha256": "hex string",
      "publishedAt": "2026-03-28T08:12:31.000Z",
      "authorLabel": "string | null"
    }
  ],
  "nextCursor": "string | null"
}
```

## Database Schema

Supabase is metadata storage only. Storacha remains the source of truth for original proof content.

### Table: `posts`

```sql
create extension if not exists pgcrypto;

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  cid text not null unique,
  file_path text not null default 'proof.json',
  gateway_url text not null,
  sha256 text not null,
  normalization text not null default 'proofpost-text-v1',
  author_label text,
  body_preview text not null,
  body_length integer not null check (body_length >= 0),
  upload_mode text not null check (upload_mode in ('server', 'delegated-client')),
  created_at timestamptz not null default now()
);

create index posts_created_at_idx on public.posts (created_at desc);
create index posts_cid_idx on public.posts (cid);
```

Why this schema:

1. Enough data for dashboard and proof receipts.
2. No full-body duplication in Supabase.
3. Verification still succeeds even if Supabase is unavailable, as long as the CID is known.

### RLS Strategy

For hackathon MVP:

1. Do not expose direct browser writes to `posts`.
2. Use the Supabase service-role key only from server code.
3. Route handlers perform all inserts and reads.

This is the fastest safe setup for a demo. Full end-user auth can be added later.

## Data Flows

### Flow A: Publish In MVP Server-Upload Mode

```text
[User types title/body]
        |
        v
[Browser canonicalizes body]
        |
        v
[Browser computes SHA-256 with Web Crypto]
        |
        v
[POST /api/publish]
        |
        v
[Next route rebuilds canonical body + recomputes hash]
        |
        v
[Next route creates proof.json payload]
        |
        v
[Storacha server client uploads proof.json]
        |
        v
[Storacha returns CID]
        |
        +------> [Build gateway URL: https://<cid>.ipfs.storacha.link/proof.json]
        |
        v
[Insert metadata row into Supabase]
        |
        v
[Return proof receipt to browser]
```

### Flow B: Verify

```text
[User opens /verify/<cid> or pastes content into verifier]
        |
        v
[POST /api/verify with cid + claimedBody]
        |
        v
[Next route fetches proof.json from Storacha gateway]
        |
        v
[Parse original payload]
        |
        +------> [original sha256]
        +------> [original title]
        +------> [publishedAt]
        |
        v
[Canonicalize claimedBody]
        |
        v
[Compute claimed SHA-256]
        |
        v
[Compare claimed hash to original hash]
        |
        +------> match    -> VERIFIED
        |
        +------> mismatch -> TAMPERED
```

### Flow C: Optional Delegated Browser Upload

```text
[Browser creates Storacha client]
        |
        v
[Browser gets agent DID]
        |
        v
[POST /api/storacha/delegation]
        |
        v
[Server uses its BYO-delegation client to create short-lived delegation]
        |
        v
[Browser adds delegation to local Storacha client]
        |
        v
[Browser uploads proof.json directly to Storacha]
        |
        v
[Browser calls POST /api/publish with cid + metadata]
```

## Storacha Setup

### Serverless-Safe Storacha Client

Per Storacha's docs, serverless backends should not rely on interactive email login. They should use a generated agent key plus a pre-created delegation.

Planned setup:

1. Use CLI once outside the app:
   - `storacha key create`
   - `storacha delegation create <agent-did> --base64`
2. Put the private key and proof archive into env vars.
3. In `lib/storacha/server-client.ts`:
   - Parse the private key with the Storacha signer helper.
   - Use `StoreMemory`.
   - Parse the proof from env.
   - `addSpace(proof)` and `setCurrentSpace(space.did())`.
4. Reuse this helper in `POST /api/publish` and `POST /api/storacha/delegation`.

### File Naming Strategy

Always upload a single file named `proof.json`.

Reason:

1. Storacha wraps files in directories by default.
2. Retrieval becomes deterministic:
   - `https://<cid>.ipfs.storacha.link/proof.json`
3. This avoids ambiguity during verification.

### Recommended Storacha Abilities For User Delegation

If phase-2 direct browser upload is enabled, delegate only:

- `space/blob/add`
- `space/index/add`
- `filecoin/offer`
- `upload/add`

Use short expiration windows, for example 24 hours or less.

## Next.js Architecture Notes

1. Use the App Router everywhere.
2. Keep pages as Server Components by default.
3. Mark only interactive UI pieces as Client Components.
4. Use route handlers for publish, verify, and optional delegation.
5. Force Storacha routes to `runtime = 'nodejs'`.
6. Use `POST` for verification actions to avoid accidental GET caching behavior.

## Component Breakdown

### `components/site-header.tsx`

Responsibilities:

1. Persistent sticky top navigation bar with backdrop blur.
2. Logo wordmark linking to homepage.
3. Navigation links to Home and Dashboard.

### `components/site-footer.tsx`

Responsibilities:

1. Minimal footer with project name and Storacha attribution.
2. Pushed to bottom of viewport via flex layout.

### `app/page.tsx`

Responsibilities:

1. Show one-sentence pitch and demo framing.
2. Render the publish composer.
3. Render the live tamper demo block.
4. Show proof receipt after publish.

### `components/publish-composer.tsx`

Responsibilities:

1. Input for title.
2. Textarea for body.
3. Character count.
4. Publish action wiring.

### `components/publish-submit.tsx`

Responsibilities:

1. Handles pending state.
2. Calls browser hash helper.
3. Calls publish endpoint.

### `components/proof-receipt.tsx`

Responsibilities:

1. Display CID.
2. Display publish timestamp.
3. Display verification link.
4. Link out to Storacha gateway.

### `app/verify/[cid]/page.tsx`

Responsibilities:

1. Read CID from route params.
2. Render verification form and result state.
3. Support paste-in verification for judges.

### `components/verify-panel.tsx`

Responsibilities:

1. Textarea for claimed content.
2. Verify button.
3. Calls `POST /api/verify`.

### `components/verify-result-badge.tsx`

Responsibilities:

1. Visual `VERIFIED` or `TAMPERED` state.
2. Show original timestamp and CID.
3. Show short explanation judges can understand instantly.

### `app/dashboard/page.tsx`

Responsibilities:

1. Show recent proofs from Supabase.
2. Link each row to verify page.
3. Nice-to-have only after core publish/verify works.

### `app/embed/[cid]/page.tsx`

Responsibilities:

1. Read CID from route params.
2. Render a minimalistic, iframe-optimized version of the Verification Badge.
3. Automatically run verification on load using `POST /api/verify`.
4. Provide a "Powered by ProofPost" link.

## Environment Variables

Required for MVP:

```bash
NEXT_PUBLIC_APP_URL=https://proofpost.app

STORACHA_KEY=Mg...
STORACHA_PROOF=base64-ucan-proof

SUPABASE_URL=https://<project>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
```

Useful optional env vars:

```bash
NEXT_PUBLIC_STORACHA_GATEWAY_ORIGIN=https://storacha.link
STORACHA_GATEWAY_SUBDOMAIN_ORIGIN=https://ipfs.storacha.link
PROOFPOST_MAX_BODY_CHARS=20000
PROOFPOST_NORMALIZATION_VERSION=proofpost-text-v1
```

Not required for MVP:

- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- OAuth secrets
- blockchain or wallet env vars

## Validation And Error Policy

### Input validation

Reject:

1. Empty title or body.
2. Body longer than MVP limit.
3. Invalid CID format.
4. Unsupported normalization version.
5. Non-JSON Storacha payloads during verify.

### Error UX

Surface short, plain-language product messages:

1. `We couldn't store this proof right now. Please try again.`
2. `This proof could not be found on Storacha.`
3. `The original proof payload is invalid.`
4. `This content has been modified since publication.`

## Security And Product Constraints

1. Treat all Storacha uploads as public.
2. Never keep Storacha credentials in browser code.
3. Keep Supabase service-role usage server-only.
4. Recompute hashes on the server before persistence.
5. Consider light request throttling on publish and verify endpoints if time permits.

## What Not To Build

Deliberate scope cuts for hackathon success:

1. No blockchain, wallet connect, or smart contracts.
2. No rich-text editor. Plain text only.
3. No collaborative editing.
4. No browser extension.
5. No on-chain timestamping.
6. No custom IPFS node or retrieval infrastructure.
7. No full user auth system in v1.
8. No comments, likes, social feed, or moderation dashboard.
9. No file uploads in v1. Text-first demo is the clearest judge story.
10. No "compare entire webpage by URL" crawler in v1.

## Recommended Build Order

1. Implement canonicalization and hash utilities.
2. Implement Storacha server client helper with BYO delegation env setup.
3. Implement `POST /api/publish`.
4. Implement `POST /api/verify`.
5. Build homepage publish flow.
6. Build verify page and tamper demo.
7. Add Supabase-backed dashboard only if the core demo already feels solid.

## Final Recommendation

Build the smallest possible product that makes the live demo undeniable:

1. User publishes text.
2. ProofPost returns a CID and proof link.
3. User edits one word.
4. Verification shows `TAMPERED`.

That is the winning loop. Everything else is secondary.

## Source Notes

Primary docs used for this architecture:

1. Storacha upload docs: [docs.storacha.network/how-to/upload](https://docs.storacha.network/how-to/upload/)
2. Storacha retrieve docs: [docs.storacha.network/how-to/retrieve](https://docs.storacha.network/how-to/retrieve/)
3. Storacha content addressing: [docs.storacha.network/concepts/content-addressing](https://docs.storacha.network/concepts/content-addressing/)
4. Storacha gateway docs: [docs.storacha.network/concepts/ipfs-gateways](https://docs.storacha.network/concepts/ipfs-gateways/)
5. Storacha architecture options: [docs.storacha.network/concepts/architecture-options](https://docs.storacha.network/concepts/architecture-options)
6. Next.js 14 App Router: [nextjs.org/docs/14/app](https://nextjs.org/docs/14/app)
7. Next.js 14 route handlers: [nextjs.org/docs/14/app/building-your-application/routing/route-handlers](https://nextjs.org/docs/14/app/building-your-application/routing/route-handlers)
8. Next.js 14 dynamic routes: [nextjs.org/docs/14/app/building-your-application/routing/dynamic-routes](https://nextjs.org/docs/14/app/building-your-application/routing/dynamic-routes)
9. Next.js 14 environment variables: [nextjs.org/docs/14/app/building-your-application/configuring/environment-variables](https://nextjs.org/docs/14/app/building-your-application/configuring/environment-variables)
10. Supabase JS reference: [supabase.com/docs/reference/javascript/introduction](https://supabase.com/docs/reference/javascript/introduction)
11. Supabase JS insert: [supabase.com/docs/reference/javascript/insert](https://supabase.com/docs/reference/javascript/insert)
12. Supabase JS select: [supabase.com/docs/reference/javascript/select](https://supabase.com/docs/reference/javascript/select)
13. Web Crypto SHA-256: [developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest)
