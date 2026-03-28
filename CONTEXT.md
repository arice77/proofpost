# ProofPost — Hackathon Context Document
> This file is the single source of truth for the AI code editor. Read this fully before writing any code.

---

## 1. Hackathon Overview

**Name:** PL_Genesis: Frontiers of Collaboration Hackathon
**Organizer:** Protocol Labs
**Platform:** DevSpot (devspot.app)
**Submission Deadline:** April 1, 2026 @ 12:29 PM
**Winners Announced:** April 10, 2026
**Total Prize Pool:** $155,500
**Participants:** 1,816
**Projects Submitted So Far:** ~508

### What This Hackathon Is About
Protocol Labs is running a global hackathon exploring how coordination, governance, and shared intelligence can reshape collaboration across critical technological frontiers. The four main focus areas are:
- Web3 & Digital Human Rights
- Crypto & Economic Systems
- AI/AGI & Robotics
- Neurotechnology & Brain-Computer Interfaces

---

## 2. Tracks & Bounties We Are Targeting

### PRIMARY: Fresh Code — $50,000 pool
- **Prize:** Top 10 projects each get $5,000
- **Requirement:** Brand new codebase. Must meaningfully integrate at least one partner bounty.
- **Judge:** Sabeen (Head of Early Builder Programs @ Polaris)
- **What they look for:** Working product, real sponsor integration, fundable startup potential

### SECONDARY: Infrastructure & Digital Rights — $6,000 pool
- **Sponsor:** Protocol Labs
- **Prizes:** 1st $3,000 | 2nd $2,000 | 3rd $1,000
- **Theme:** Build foundational systems that secure the internet and expand digital human rights. Decentralized cloud, data ownership, privacy, censorship-resistant communication.
- **Judging Criteria:**
  - Innovation/Creativity (how original is the idea)
  - Impact/Usefulness (does it solve a real problem)
  - Relevance to Theme (how well does it fit Infrastructure & Digital Rights)
  - Use of Sponsor Tech/APIs (how deeply is Storacha/IPFS integrated)
- **Example ideas from the track brief:** Personal data vaults with granular consent, dead man's switch for digital inheritance, file storage with client-side encryption and token incentives
- **Requirements:** summary, video, demo

### TERTIARY: Storacha Bounty — $500 pool
- **Sponsor:** Storacha
- **Prizes:** 1st $200 | 2nd $100 | 3rd-6th $50 each
- **What Storacha wants:** Meaningful use of Storacha for storage, retrieval, or UCAN delegation. They specifically want agent memory, decentralized RAG, or creative UCAN use cases.
- **Judge:** Dhruv Varshney (DevRel @ Storacha) — he will check if Storacha is core to the product or just bolted on
- **Requirements:** Must use @storacha/client JS SDK

### BONUS: Community Vote Bounty — $1,000
- **Sponsor:** Protocol Labs
- **Prize:** $1,000 to most liked+retweeted post on X
- **How:** Post about your project tagging @PL__Genesis @protocollabs with #PLGenesis
- **Must include:** What the project is, the problem, how it solves it, which sponsor bounty, which PL focus area

---

## 3. Key Judges & What They Care About

| Judge | Role | Cares About |
|---|---|---|
| Juan Benet | Protocol Labs Founder | Durable primitives, open internet, real technical depth |
| Sabeen | Head of Early Builder Programs @ Polaris | Is this fundable? Is there a startup here? |
| Meghan Hughes | CMO, ex-Solana marketing VP | One-sentence narrative, mainstream appeal, non-technical judges should feel it |
| Dhruv Varshney | DevRel @ Storacha | Is Storacha core to the product or just a token mention? |
| Nneoma Kanu | Judge | Agent architecture, technical execution |
| Molly Mackinlay | Protocol Labs ecosystem | Open web, ecosystem alignment |

---

## 4. Competition Analysis (What's Already Submitted)

These are submitted projects that overlap with our idea space so we can differentiate:

- **Dead Man's Switch Vault** — AES-256 encryption, IPFS storage, Shamir secret shares, beneficiary unlock on missed check-in. Generic secrets app.
- **AgentDB** — Decentralized memory for AI agents using Storacha + UCAN. Agent memory, not human memory.
- **ZDrive** — Encrypted cloud drive on Filecoin + Storacha + Zama FHE. Enterprise data room.
- **p2pmd** — P2P Google Docs alternative using IPFS + Holesail. Collaborative editor.
- **Cloakline** — Privacy RPC for Ethereum, Zama fhEVM logging.
- **ProofOfAction** — Emergency response with World ID + Filecoin.
- **NeuroVault** — Neural data wallet on Filecoin.
- **KintaGen** — Scientific research logbook on Flow blockchain + IPFS.

**Gap identified:** Nobody has built a content integrity/provenance tool for AI-generated content using Storacha content addressing. This is our space.

---

## 5. The Project — ProofPost

### One-Line Pitch
**"Publish anything. Prove it's yours. Prove it hasn't changed."**

### The Problem
AI is flooding the internet with fake and manipulated content. Anyone can:
- Modify an article and claim it's the original
- Fabricate quotes attributed to real people
- Alter records after the fact with no trace

There is no lightweight, open, decentralized way to prove content integrity. Screenshots can be faked. Wayback Machine can be gamed. Your word against theirs.

### The Solution
ProofPost lets anyone publish content and get a cryptographic proof of existence tied to a permanent CID on Storacha/IPFS. The CID IS the proof — because content addressing means the hash changes if even one character changes. If someone tampers with your content, verification fails immediately and visually.

### Concrete Example

**Step 1:** Journalist writes:
> "Government confirms water shortage in Bangalore affecting 2M people"

**Step 2:** Hits "Publish" on ProofPost.
- Text gets hashed
- Uploaded to Storacha
- Returns CID: `bafybeiabc123xyz...`
- Journalist gets a badge: `✅ Verified March 28, 2026 | CID: bafybeiabc123xyz`

**Step 3:** Two weeks later someone edits the article to:
> "Government denies water shortage, situation normal"

**Step 4:** Reader clicks the badge → ProofPost hashes current content → compares to stored CID:
```
❌ Content mismatch.
Original published: March 28, 2026
This content has been modified.
Original CID: bafybeiabc123xyz
```

### The Demo Moment (What Judges Will See Live)
1. Type: "Abin Saji won first place at PL Genesis"
2. Click Publish → CID appears → green badge ✅
3. Change one word to "Abin Saji lost"
4. Click Verify → badge shows ❌ TAMPERED
5. Judges feel it immediately. No explanation needed.

### Why Storacha Specifically
Content addressing is the core mechanism. The CID IS the proof. You cannot fake a CID — if content changes, the CID changes. This isn't "we store it on a server and trust us" — the math proves it. Storacha also backs content to Filecoin automatically, making it permanent decentralized storage. This is Storacha used as intended, not bolted on.

### Why This Wins
- **Juan Benet:** Content addressing solving the misinformation crisis is the original promise of IPFS
- **Meghan Hughes:** "AI fakes are destroying trust. ProofPost fixes it." — one sentence, mainstream narrative
- **Dhruv Varshney:** Storacha CID is the core product, not decoration
- **Sabeen:** Content integrity is a $10B market, this is a fundable company
- **Demo:** Self-proving. The tamper detection works live in 30 seconds.

---

## 6. Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript

### Storage & Proof Layer
- **Package:** `@storacha/client` (official Storacha JS SDK)
- **What it does:**
  - Uploads content blob to Storacha network
  - Returns a CID (Content Identifier) — this is the cryptographic proof
  - Content is automatically backed to Filecoin
  - Accessible via `https://storacha.link/ipfs/{CID}`
- **Why this:** Content addressing means CID is derived from content. Change content = different CID = proof of tampering.

### Hashing
- **Method:** SHA-256 via Web Crypto API (built into browser, no package needed)
- **What it does:** Hash the text content client-side before upload
- **Why:** Even if Storacha went down, the hash can be independently verified

### Database (minimal)
- **Option:** Supabase (you already know this)
- **What it stores:** `{ id, title, cid, hash, created_at, author_id }`
- **Why:** So users can see their published posts in a dashboard. The source of truth is still the CID on Storacha.

### Authentication (optional, keep simple)
- **Option:** NextAuth with GitHub OAuth OR just wallet connect
- **Keep minimal:** Even anonymous publishing works — you just get a CID and hash back

### No blockchain needed
- No smart contracts
- No EVM
- No wallet required for core flow
- Storacha is not a blockchain — it's decentralized storage

---

## 7. How Storacha Works (Technical)

### Install
```bash
npm install @storacha/client
```

### Upload flow
```typescript
import * as Client from '@storacha/client'
import { StoreMemory } from '@storacha/client/stores/memory'

// Initialize client
const client = await Client.create({ store: new StoreMemory() })

// Login (do this once, store the delegation)
await client.login('your@email.com')

// Create a space
const space = await client.createSpace('proofpost')
await client.setCurrentSpace(space.did())

// Upload content
const content = JSON.stringify({
  title: "My Article",
  body: "Full article text here...",
  publishedAt: new Date().toISOString()
})
const blob = new Blob([content], { type: 'application/json' })
const cid = await client.uploadFile(blob)

// CID is your proof
console.log(`https://storacha.link/ipfs/${cid}`)
```

### Retrieve & Verify flow
```typescript
// Fetch original content from Storacha using CID
const response = await fetch(`https://storacha.link/ipfs/${cid}`)
const original = await response.json()

// Hash current content
const currentHash = await hashContent(currentText)
const originalHash = await hashContent(original.body)

// Compare
if (currentHash === originalHash) {
  return { status: 'verified', message: '✅ Content unchanged' }
} else {
  return { status: 'tampered', message: '❌ Content has been modified' }
}
```

### Hash function
```typescript
async function hashContent(text: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(text)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}
```

### Backend delegation (so users don't need Storacha accounts)
```typescript
// Backend route: /api/storacha-delegation
// Takes user's agent DID, returns a UCAN delegation
import * as DID from '@ipld/dag-ucan/did'
import * as Client from '@storacha/client'
import * as Signer from '@storacha/client/principal/ed25519'

export async function POST(req: Request) {
  const { did } = await req.json()
  
  const principal = Signer.parse(process.env.STORACHA_KEY!)
  const client = await Client.create({ principal })
  
  const audience = DID.parse(did)
  const delegation = await client.createDelegation(
    audience,
    ['space/blob/add', 'space/index/add', 'upload/add'],
    { expiration: Math.floor(Date.now() / 1000) + (60 * 60 * 24) }
  )
  
  const archive = await delegation.archive()
  return new Response(archive.ok)
}
```

---

## 8. App Architecture

```
proofpost/
├── app/
│   ├── page.tsx              # Landing page with publish form
│   ├── verify/
│   │   └── [cid]/
│   │       └── page.tsx      # Verification page — check if content matches CID
│   ├── dashboard/
│   │   └── page.tsx          # User's published posts
│   └── api/
│       ├── publish/
│       │   └── route.ts      # Upload to Storacha, store metadata in Supabase
│       ├── verify/
│       │   └── route.ts      # Fetch from Storacha, compare hashes
│       └── delegate/
│           └── route.ts      # Generate UCAN delegation for frontend client
├── components/
│   ├── PublishForm.tsx        # Text editor + publish button
│   ├── VerifyBadge.tsx        # The ✅/❌ badge component
│   ├── ProofCard.tsx          # Shows CID, timestamp, hash
│   └── TamperDemo.tsx         # Interactive demo for the showcase
├── lib/
│   ├── storacha.ts            # Storacha client setup and helpers
│   ├── hash.ts                # SHA-256 hashing utility
│   └── supabase.ts            # Supabase client
└── .env.local
    ├── STORACHA_KEY=           # Agent private key from `storacha key create`
    ├── STORACHA_PROOF=         # Base64 delegation proof
    ├── NEXT_PUBLIC_SUPABASE_URL=
    └── NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

---

## 9. Database Schema (Supabase)

```sql
create table posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  body text not null,
  cid text not null unique,           -- Storacha CID, this is the proof
  hash text not null,                 -- SHA-256 of body
  author text,                        -- optional, can be anonymous
  created_at timestamptz default now()
);

-- Index for fast CID lookup during verification
create index on posts(cid);
```

---

## 10. Key User Flows

### Flow 1: Publish
1. User types title + body in the editor
2. Clicks "Publish & Prove"
3. Frontend hashes the body (SHA-256)
4. Backend uploads JSON blob to Storacha → gets CID
5. CID + hash stored in Supabase
6. User gets shareable proof URL: `proofpost.app/verify/{CID}`
7. User gets embeddable badge snippet

### Flow 2: Verify
1. Reader sees content somewhere on the web
2. Clicks the ProofPost badge OR goes to `proofpost.app/verify/{CID}`
3. App fetches original from Storacha using CID
4. Hashes the claimed current content
5. Compares to stored hash
6. Shows ✅ VERIFIED or ❌ TAMPERED with timestamp of original

### Flow 3: Live Demo (for judges)
1. Open proofpost.app
2. Type any text
3. Click Publish → CID appears
4. Edit one word
5. Click Verify → shows ❌ TAMPERED
6. Click "View Original" → shows original text from Storacha

---

## 11. Build Phases

### Phase 1 — Core Storage (Day 1, 3-4 hours)
- Next.js project setup with Tailwind
- Storacha client initialized with env vars
- `/api/publish` route: hash text → upload to Storacha → return CID
- `/api/verify` route: fetch from Storacha CID → compare hashes
- Basic form UI: textarea + publish button + CID display

**Done when:** You can publish text and get a CID back, then verify it returns ✅

### Phase 2 — Verification UI (Day 2, 3-4 hours)
- `VerifyBadge` component showing ✅/❌ with animation
- `/verify/[cid]` page — public verification page anyone can visit
- Live tamper demo on homepage — type, publish, edit, verify, see it fail
- Supabase integration to store and list posts

**Done when:** The live tamper demo works end-to-end in the browser

### Phase 3 — Polish & Demo Prep (Day 3, 3-4 hours)
- Dashboard showing user's published posts
- Embeddable badge code snippet (copy-paste HTML)
- Clean up UI — make it look like a real product
- Add "View on Storacha" link for each CID
- Mobile responsive

**Done when:** You'd be comfortable showing this to a non-technical person

### Phase 4 — Submission (Day 4, 2-3 hours)
- Record 2-minute demo video showing the tamper detection live
- Write README with architecture diagram
- Submit to: Fresh Code + Infrastructure & Digital Rights + Storacha
- Post tweet thread for Community Vote bounty
- Tag @PL__Genesis @protocollabs #PLGenesis

---

## 12. Submission Requirements Checklist

### Fresh Code (Primary — $5,000)
- [x] Brand new codebase
- [ ] Meaningfully integrates partner bounty (Storacha)
- [ ] summary
- [ ] video
- [ ] demo (live link or video)
- [ ] github (public repo)

### Infrastructure & Digital Rights ($1K-$3K)
- [ ] summary
- [ ] video
- [ ] demo
- [ ] Must qualify via sponsor challenge (Storacha qualifies)

### Storacha ($50-$200)
- [ ] Uses @storacha/client meaningfully
- [ ] Working demo
- [ ] GitHub repo

### Community Vote ($1,000)
- [ ] One tweet/thread about the project
- [ ] Tag @PL__Genesis @protocollabs
- [ ] Hashtag #PLGenesis
- [ ] Include: what it is, problem, solution, sponsor bounty used, PL focus area

---

## 13. Environment Setup Commands

```bash
# Create project
npx create-next-app@latest proofpost --typescript --tailwind --app

# Install dependencies
cd proofpost
npm install @storacha/client @supabase/supabase-js

# Setup Storacha CLI for generating keys
npm install -g @storacha/cli

# Generate agent key
storacha key create
# Save the private key (Mg...) as STORACHA_KEY
# Save the public DID (did:key:...) for delegation

# Login to Storacha
storacha login your@email.com

# Create a space
storacha space create proofpost

# Create delegation proof
storacha delegation create \
  -c space/blob/add \
  -c space/index/add \
  -c filecoin/offer \
  -c upload/add \
  <YOUR_AGENT_DID> \
  --base64
# Save this as STORACHA_PROOF

# Run dev server
npm run dev
```

---

## 14. What NOT to Build

- No blockchain / smart contracts
- No wallet connection (keep it accessible to non-crypto users)
- No token / NFT
- No complex auth (GitHub OAuth is enough, or even just anonymous)
- No ERC-8004 (not needed for this project)
- No P2P networking (Storacha handles the decentralized layer)
- No mobile app

Keep it simple. The power is in the concept and the demo, not the complexity.

---

## 15. One-Paragraph Submission Summary (Draft)

> ProofPost is a content integrity platform that lets anyone publish text with a cryptographic proof of existence stored on Storacha/IPFS. When content is published, it's hashed and uploaded to Storacha — returning a permanent CID that IS the proof. If content is ever modified, verification fails immediately because the CID changes. Built for the AI era where synthetic and manipulated content is flooding the internet, ProofPost gives writers, journalists, and researchers a tool to prove their words, timestamped and tamper-evident, owned by them — not a platform. Integrates Storacha as the core storage and verification layer with IPFS content addressing as the trust mechanism.

---

*Last updated: March 28, 2026*
*Builder: Abin Saji (@arice77)*
*Hackathon: PL_Genesis: Frontiers of Collaboration*
*Deadline: April 1, 2026*
