# ProofPost

**Publish anything and prove it hasn't changed.**

When someone edits your article and claims theirs is the original, ProofPost points to the exact words that changed and backs it up with a hash anyone can check.

[**Try it live →**](https://gl-umber.vercel.app) · Built for PL_Genesis: Frontiers of Collaboration (Protocol Labs), March 2026

![ProofPost: publish a text and get a permanent proof](docs/screenshots/publish.jpg)

## The problem

Screenshots can be faked, Wayback captures can be disputed, and AI makes rewriting a quote or an article trivial. Journalists, researchers and independent writers have no light, open way to say "this is exactly what I published, on this date", in a form anyone can check without trusting them or a server.

## What it does

1. **Publish.** Paste your text. ProofPost canonicalises it, hashes it with SHA-256 and uploads a small proof file to Storacha (IPFS). You get a permanent **CID**.
2. **Share.** Every post gets a public verify page and an embeddable badge (`/embed/<cid>`) that a blog or newsroom can drop next to an article.
3. **Verify.** Paste any version of the text. ProofPost fetches the original from IPFS and re-hashes your version. On a mismatch it shows the exact words that were **added (green)** or **removed (red)**.

Because IPFS is content-addressed, changing one character of the proof changes its CID. The proof doesn't depend on trusting ProofPost's server.

## How it works

```
Browser ──► /api/publish ──► canonicalise ─► SHA-256 ─► proof.json ─► Storacha (IPFS) ─► CID
                                                              └─► Supabase: CID + hash index (no full text)
Browser ──► /api/verify  ──► fetch proof.json by CID from the gateway ─► canonicalise + re-hash claim
                                                              └─► match ✓  or  word-level diff ✗
```

Some decisions that mattered:

- **Canonicalisation before hashing** (`lib/canonicalize.ts`): line endings, trailing spaces and blank edges are normalised, so pasting from a different editor doesn't fail verification. The rule is versioned (`proofpost-text-v1`) and saved in every proof, so old proofs stay verifiable if the rule changes.
- **The proof lives on IPFS; the database is only an index.** Supabase holds the CID, the hash and a short preview for listing posts. If the database disappeared, every proof could still be checked from the CID alone.
- **Two upload paths:** a server upload, or a delegated client upload where the browser gets a scoped Storacha delegation (`/api/storacha/delegation`). The server key never reaches the client.
- **Typed errors on every API route** (`INVALID_CID`, `PAYLOAD_NOT_FOUND`, `VERIFICATION_FAILED`, …), so the UI can say exactly what went wrong.

## Who it's for

Newsrooms putting a trust badge on articles, companies proving the wording of a public disclosure, researchers recording prior art, and writers proving authorship and date.

## Tech

Next.js 14 (App Router) · TypeScript · Storacha (`@storacha/client`) on IPFS · Supabase Postgres · Web Crypto SHA-256 · `diff` for word-level diffs

## Run it locally

```sh
git clone https://github.com/arice77/proofpost && cd proofpost
npm install
touch .env.local             # then fill in the values below
npm run dev
```

| Variable | What it is |
|---|---|
| `STORACHA_KEY`, `STORACHA_PROOF` | Storacha agent key and space delegation proof |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Supabase project for the post index (run `supabase/migrations/001_create_posts.sql`) |
| `NEXT_PUBLIC_APP_URL` | Public URL, used for embed links |

---

Built by [Abin Saji](https://github.com/arice77).
