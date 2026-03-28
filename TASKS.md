# TASKS.md — ProofPost Build Tracker

## How to use this file
- Check off tasks as you complete them
- Never skip a phase gate test before moving to the next phase
- If a task is blocked, write WHY next to it

---

## Phase 1 — Project Scaffolding + Env Setup
- [x] Task 1.1 — Create `package.json`
- [x] Task 1.2 — Create `tsconfig.json`
- [x] Task 1.3 — Create `next.config.js`
- [x] Task 1.4 — Create `app/layout.tsx`
- [x] Task 1.5 — Create `app/globals.css`
- [x] Task 1.6 — Create `app/page.tsx`
- [x] Task 1.7 — Create `app/verify/[cid]/page.tsx`
- [x] Task 1.8 — Create `app/dashboard/page.tsx`
- [x] Task 1.9 — Create `components/publish-composer.tsx`
- [x] Task 1.10 — Create `components/publish-submit.tsx`
- [x] Task 1.11 — Create `components/proof-receipt.tsx`
- [x] Task 1.12 — Create `components/verify-panel.tsx`
- [x] Task 1.13 — Create `components/verify-result-badge.tsx`
- [x] Task 1.14 — Create `components/cid-chip.tsx`
- [x] Task 1.15 — Create `components/demo-steps.tsx`
- [x] Task 1.16 — Create `components/dashboard-list.tsx`
- [x] Task 1.17 — Create `components/empty-state.tsx`
- [x] Task 1.18 — Create `public/badge-preview.svg`
- [x] Task 1.19 — Create `lib/env.ts`
- [x] Task 1.20 — Create `types/api.ts`
- [x] Task 1.21 — Create `types/proof.ts`
- [x] Task 1.22 — Create `types/db.ts`
### Phase 1 Gate Test
- [x] `npm run dev` starts successfully
- [x] `/`, `/verify/test-cid`, and `/dashboard` all render with no runtime error
---

## Phase 2 — Storacha Client Isolation Test
- [x] Task 2.1 — Create `lib/canonicalize.ts`
- [x] Task 2.2 — Write `canonicalizeProofBody` in `lib/canonicalize.ts`
- [x] Task 2.3 — Create `lib/hash.ts`
- [x] Task 2.4 — Write browser SHA-256 helper in `lib/hash.ts`
- [x] Task 2.5 — Create `lib/proof-payload.ts`
- [x] Task 2.6 — Write proof payload builder in `lib/proof-payload.ts`
- [x] Task 2.7 — Create `lib/validators.ts`
- [x] Task 2.8 — Write publish request validation helpers in `lib/validators.ts`
- [x] Task 2.9 — Create `lib/gateway.ts`
- [x] Task 2.10 — Write Storacha gateway URL builder in `lib/gateway.ts`
- [x] Task 2.11 — Update `types/proof.ts`
- [x] Task 2.12 — Update `types/api.ts`
- [x] Task 2.13 — Update `lib/env.ts`
- [x] Task 2.14 — Update `components/publish-composer.tsx`
- [x] Task 2.15 — Update `components/publish-submit.tsx`
- [x] Task 2.16 — Update `app/page.tsx`
### Phase 2 Gate Test
- [x] A body string consistently produces a visible hash preview on the homepage
- [x] Changing a single character changes the displayed hash
---

## Phase 3 — Publish API + Storacha + Supabase Metadata
- [x] Task 3.1 — Create `lib/storacha/server-client.ts`
- [x] Task 3.2 — Write Storacha server client factory in `lib/storacha/server-client.ts`
- [x] Task 3.3 — Create `lib/storacha/abilities.ts`
- [x] Task 3.4 — Write delegated ability constants in `lib/storacha/abilities.ts`
- [x] Task 3.5 — Create `lib/supabase/server.ts`
- [x] Task 3.6 — Write Supabase server client factory in `lib/supabase/server.ts`
- [x] Task 3.7 — Create `app/api/publish/route.ts`
- [x] Task 3.8 — Write `POST` handler in `app/api/publish/route.ts`
- [x] Task 3.9 — Create `supabase/migrations/001_create_posts.sql`
- [x] Task 3.10 — Update `lib/env.ts`
- [x] Task 3.11 — Update `types/db.ts`
- [x] Task 3.12 — Update `types/api.ts`
### Phase 3 Gate Test
- [x] `POST /api/publish` returns a valid `201` response with a real CID
- [x] Opening the returned `gatewayUrl` shows the expected `proof.json` payload
---

## Phase 4 — Verify API + Public Verify Page
- [x] Task 4.1 — Create `app/api/verify/route.ts`
- [x] Task 4.2 — Write `POST` handler in `app/api/verify/route.ts`
- [x] Task 4.3 — Update `app/verify/[cid]/page.tsx`
- [x] Task 4.4 — Update `components/verify-panel.tsx`
- [x] Task 4.5 — Update `components/verify-result-badge.tsx`
- [x] Task 4.6 — Update `lib/validators.ts`
- [x] Task 4.7 — Write CID validation helper in `lib/validators.ts`
- [x] Task 4.8 — Update `types/api.ts`
### Phase 4 Gate Test
- [x] `POST /api/verify` returns `verified` for original content and `tampered` for one-word edits
- [x] `/verify/[cid]` shows the same result states as the raw API
---

## Phase 5 — Homepage Publish Flow + Demo Loop
- [x] Task 5.1 — Update `app/page.tsx`
- [x] Task 5.2 — Update `components/publish-composer.tsx`
- [x] Task 5.3 — Update `components/publish-submit.tsx`
- [x] Task 5.4 — Write publish form submission flow in `components/publish-submit.tsx`
- [x] Task 5.5 — Update `components/proof-receipt.tsx`
- [x] Task 5.6 — Update `components/demo-steps.tsx`
- [x] Task 5.7 — Update `components/cid-chip.tsx`
### Phase 5 Gate Test
- [x] A full homepage publish produces a real receipt without using `curl`
- [x] The homepage demo reproduces the judge moment: publish original text, edit one word, verify tampered
---

## Phase 6 — Dashboard + Optional Delegation Route
- [x] Task 6.1 — Create `app/api/posts/route.ts`
- [x] Task 6.2 — Write `GET` handler in `app/api/posts/route.ts`
- [x] Task 6.3 — Create `app/api/storacha/delegation/route.ts`
- [x] Task 6.4 — Write `POST` handler in `app/api/storacha/delegation/route.ts`
- [x] Task 6.5 — Create `lib/storacha/browser-client.ts`
- [x] Task 6.6 — Write browser Storacha client factory in `lib/storacha/browser-client.ts`
- [x] Task 6.7 — Update `app/dashboard/page.tsx`
- [x] Task 6.8 — Update `components/dashboard-list.tsx`
- [x] Task 6.9 — Update `components/empty-state.tsx`
- [x] Task 6.10 — Update `lib/storacha/abilities.ts`
- [x] Task 6.11 — Update `types/api.ts`
### Phase 6 Gate Test
- [x] `/api/posts` and `/dashboard` both show the same recent proof data
- [x] Adding the optional delegation route does not break the MVP server-upload publish flow
---

## Phase 7 — UI/UX Polish for End-User Readiness
- [x] Task 7.1 — Create `components/site-header.tsx`
- [x] Task 7.2 — Create `components/site-footer.tsx`
- [x] Task 7.3 — Create `lib/format.ts` with `formatDate()` and `copyToClipboard()` helpers
- [x] Task 7.4 — Update `app/layout.tsx` with `next/font` (Inter), header, footer, and OG metadata
- [x] Task 7.5 — Expand `app/globals.css` with nav/footer styles, transitions, focus-visible, badge animations, and 480px/840px breakpoints
- [x] Task 7.6 — Update `components/cid-chip.tsx` with copy-to-clipboard button
- [x] Task 7.7 — Update `components/proof-receipt.tsx` with formatted dates and copy-to-clipboard on URLs
- [x] Task 7.8 — Update `components/verify-result-badge.tsx` with inline SVG status icons and entrance animation
- [x] Task 7.9 — Update `components/demo-steps.tsx` with numbered step indicators and active highlight
- [x] Task 7.10 — Update `components/dashboard-list.tsx` with formatted dates and verify links
- [x] Task 7.11 — Update `components/empty-state.tsx` with placeholder icon
- [x] Task 7.12 — Update `components/publish-submit.tsx` with cleaner preview card
- [x] Task 7.13 — Update `components/publish-composer.tsx` with tightened copy
- [x] Task 7.14 — Update `components/verify-panel.tsx` with improved copy and button prominence
- [x] Task 7.15 — Tighten hero/heading copy on `app/page.tsx` for end-user clarity
- [x] Task 7.16 — Tighten hero/heading copy on `app/verify/[cid]/page.tsx` with back link
- [x] Task 7.17 — Tighten hero/heading copy on `app/dashboard/page.tsx` with back link
- [x] Task 7.18 — Create `public/favicon.svg`
- [x] Task 7.19 — Create `app/opengraph-image.tsx` for auto-generated OG image
- [x] Task 7.20 — Update `PHASES.md`, `TASKS.md`, and `ARCHITECTURE.md` with Phase 7 additions
### Phase 7 Gate Test
- [ ] `npm run dev` starts successfully with no console errors
- [ ] All three pages render with the shared header and footer
- [ ] Favicon appears in the browser tab
- [ ] Copy-to-clipboard works on CID chips and URLs
- [ ] Status badges show checkmark/X icons and animate on appearance
- [ ] Dates display in human-readable format (e.g. "Mar 28, 2026, 8:12 AM")
- [ ] Mobile layout stacks correctly at 480px and 840px breakpoints
---

## Phase 8 — Visual Diffing & Embeddable Badge
- [x] Task 8.1 — Run `npm install diff` and `npm install -D @types/diff`
- [x] Task 8.2 — Update `app/api/verify/route.ts` to return `originalBody`
- [x] Task 8.3 — Create `components/verify-diff.tsx`
- [x] Task 8.4 — Update `components/verify-panel.tsx` to render diffs
- [x] Task 8.5 — Create `app/embed/[cid]/page.tsx` for iframe
- [x] Task 8.6 — Create `components/embed-code-snippet.tsx`
- [x] Task 8.7 — Update `components/proof-receipt.tsx` with embed code
- [x] Task 8.8 — Update `app/dashboard/page.tsx` with embed code
### Phase 8 Gate Test
- [ ] Submitting tampered text successfully highlights additions and deletions.
- [ ] The iframe code snippet correctly embeds a working validation badge.
---

## Submission Checklist
- [ ] Fresh Code track selected on devspot
- [ ] Infrastructure & Digital Rights track selected
- [ ] Storacha bounty selected
- [ ] Summary written
- [ ] Demo video recorded (max 2 min)
- [ ] GitHub repo public
- [ ] README complete
- [ ] Tweet posted with @PL__Genesis @protocollabs #PLGenesis
- [ ] Community Vote bounty submitted
