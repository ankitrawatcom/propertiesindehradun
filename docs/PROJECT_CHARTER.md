# Project Charter — PropertiesInDehradun.in

**Document Status:** Phase 0 Draft (For Owner Review)  
**Project Name:** PropertiesInDehradun.in  
**Brand Name:** Properties in Dehradun  
**Domain:** `https://propertiesindehradun.in`  
**Owner:** Ankit Rawat  
**Repository:** `https://github.com/ankitrawatcom/propertiesindehradun` (default branch: `main`)  

---

## 1. Purpose & Vision

PropertiesInDehradun.in is being established as a long-term, locally grounded, multilingual real-estate discovery and lead-generation marketplace dedicated to **Dehradun, Uttarakhand** and its surrounding residential, investment, and second-home corridors.

Unlike generic national aggregators that suffer from stale listings, unverified claims, duplicate broker spam, and poor local regulatory context, **Properties in Dehradun** aims to differentiate on:
1. **Transparency of Listing Source:** Clearly distinguishing business-owned inventory, directly represented inventory, verified individual owners, builders/developers, and agents/channel partners.
2. **Verification Integrity:** Never marking a property as verified, RERA-registered, or MDDA-approved without documented evidence and human review.
3. **Trilingual Accessibility:** Native, non-machine-duplicated experiences in **English (`en-IN`)**, **Hindi (`hi-IN`)**, and **Hinglish (`hi-Latn-IN`)**.
4. **Search-First Architecture:** Built from day one for Google organic search, local intent, Core Web Vitals, and accurate extraction by AI-powered search systems.

---

## 2. Confirmed Strategic Decisions (Locked)

| Parameter | Confirmed Decision |
|---|---|
| Business Model | Hybrid marketplace (5 distinct listing source roles) |
| Brand Name | Properties in Dehradun |
| Transaction Scope | Property Sale + Property Rental |
| Property Categories | Plots/Land, Flats/Apartments, Independent Houses/Duplexes, Villas, Luxury Homes, Vacation/Holiday/Second Homes |
| Geographic Focus | Dehradun City, Dehradun District, and immediate surrounding corridors |
| Supported Languages | English (`en-IN`), Hindi (`hi-IN`), Hinglish (`hi-Latn-IN`) |
| Hosting Infrastructure | Hostinger Business Shared Web Hosting (hPanel + SSH) |
| Source Control | GitHub (`ankitrawatcom/propertiesindehradun`, `main` branch) |
| Current Execution Phase | Phase 0 (Planning, Architecture, SEO & Foundation) |
| Production Deployment | **Not authorized in Phase 0** |

---

## 3. Scope & Non-Scope

### In Scope (Long-Term Platform)
- Public multilingual property search, category landing pages, locality guides, buyer/legal guides, and canonical property detail pages.
- Lead capture (enquiry forms, WhatsApp click tracking, click-to-call tracking, site visit requests, buyer/rental requirement intake).
- Secure Role-Based Access Control (RBAC) administration dashboard for managing properties, owners, agents, builders, verification records, private documents, leads, multilingual copy, SEO metadata, and audit logs.
- Duplicate listing detection and human review queues.

### Out of Scope (Current Horizon / Explicit Constraints)
- Online payment processing, escrow, or token-booking checkout (unless explicitly added in a future approved phase).
- Automated merging or auto-publishing of unverified third-party listings.
- Misrepresenting third-party listings as owned by Properties in Dehradun.
- Offering legal guarantees on land title, Section 143 status, MDDA approval, or UKRERA compliance.
- Heavy infrastructure requiring VPS/root access (Docker, Redis, Elasticsearch, WebSockets, persistent queue workers).

---

## 4. Phase 0 Objectives & Exit Criteria

Phase 0 produces the complete engineering, hosting, database, SEO, multilingual, security, analytics, and delivery blueprint before writing production application code.

**Phase 0 Exit Criteria:**
1. Local environment and GitHub repository verified.
2. Hostinger Business compatibility audited with explicit distinction between documented plan limits and account-specific checks.
3. Architecture option comparison completed and final stack recommended.
4. Normalized MySQL database blueprint documented.
5. Initial Dehradun SEO, keyword, and competitor research documented without fabricated metrics.
6. Multilingual URL, hreflang, and canonical strategy finalized.
7. Complete 15-document Phase 0 suite committed and pushed to a feature branch on GitHub.
8. Owner review and written sign-off on [Open Decisions](OPEN_DECISIONS.md) before Phase 1 begins.

---

## 5. Governance & Authorization Rules

- **Production Isolation:** Zero production deployments, DNS modifications, SSL edits, hPanel changes, or production database actions may occur without explicit written authorization from the owner.
- **Branch Protection Workflow:** All Phase 0 and subsequent development work occurs on descriptive feature branches and merges to `main` only after review and owner approval.
- **Truthfulness Principle:** All property claims, legal statuses, structured data, and verification badges must reflect verified database facts. Unresolved business decisions are escalated to [OPEN_DECISIONS.md](OPEN_DECISIONS.md).
