# ProofPost ✍️🔒

**Publish anything. Prove it hasn't changed.**

Built for the **PL_Genesis: Frontiers of Collaboration Hackathon**.

<img width="1461" height="844" alt="Screenshot 2026-03-28 at 4 28 25 PM" src="https://github.com/user-attachments/assets/8558e6b1-b346-4260-8622-14db822c087e" />


## 🚀 The Problem: Information Integrity in the AI Era

AI is flooding the internet with fake and manipulated content. Anyone can modify an article and claim it's the original, fabricate quotes attributed to real people, or alter records after the fact with no trace. 

There is no lightweight, open, decentralized way to prove content integrity. Screenshots can be faked. The Wayback Machine can be gamed. It's your word against theirs.

## 💡 The Solution: Storacha-Powered Cryptographic Provenance

ProofPost lets anyone publish content and get a cryptographic proof of existence tied to a permanent **CID (Content Identifier)** on the Storacha/IPFS network. 

The CID *is* the proof. Because IPFS uses content addressing, the hash changes if even a single character changes. If someone tampers with your content, verification fails immediately and visually highlights the tampered words. This isn't just "we store it on a server so trust us"—the math proves it. 

### 🏆 Hackathon Tracks Targeted

1. **Fresh Code (Primary):** ProofPost is a 100% brand new codebase built specifically for the PL_Genesis Hackathon.
2. **Infrastructure & Digital Rights (Secondary):** ProofPost expands digital human rights by ensuring censorship-resistant communication and immutable truth for journalists, independent creators, and researchers, protecting them against digital manipulation.
3. **Storacha Partner Bounty:** Storacha is the core data layer. This is not a bolt-on feature. ProofPost utilizes `@storacha/client` for decentralized storage, retrieval, and cryptographic content-addressing. 

## ✨ Key Features

- **⚡ One-Click Publish & Prove:** Instantly hash text client-side, upload to Storacha, and receive a guaranteed permanent CID. 
- **🔍 Visual Tamper Detection (Diffing):** If a third party alters the content and claims it's original, ProofPost fetches the stored CID payload, hashes the new content, and visually highlights the exact words added (green) or removed (red).
- **🛡️ Embeddable Trust Badge:** A lightweight `<iframe />` widget that any news outlet or blog can embed next to their articles to automatically prove authenticity.

## 💼 Business Use Cases & Revenue Model

While ProofPost is an open-source tool, it was built with a viable, fundable B2B enterprise model in mind:
1. **Digital Media & Journalism:** API integration for newsrooms to automatically hash and publish articles, injecting the Trust Badge to fight fake news. *(B2B volume-based SaaS)*
2. **Corporate & Legal Disclosures:** Immutable, timestamped proofs for public companies issuing earnings releases to prevent SEC disputes. *(Enterprise SLAs with private IPFS pinning)*
3. **Intellectual Property Audit Trails:** Establishing prior art for researchers and law firms. *(Pay-per-proof timestamping certificates)*
4. **Independent Creator Portfolios:** Decentralized portfolio verifying authorship and publication dates. *(Pro subscriptions for enhanced branding)*

## 🛠️ Tech Stack

- **Storage & Decentralization:** [Storacha](https://storacha.network/) (via `@storacha/client`)
- **Frontend / Fullstack:** Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Database (Metadata Indexing):** Supabase (PostgreSQL)
- **Hashing:** Native Web Crypto API (`crypto.subtle.digest('SHA-256')`)

**Built with ❤️ for PL_Genesis by Abin Saji (@arice77).**
# GL
