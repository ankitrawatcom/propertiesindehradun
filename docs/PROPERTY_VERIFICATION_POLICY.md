# Property Verification Policy & Fact Provenance Standard — PropertiesInDehradun.in

**Document Status:** Phase 3A Governance Policy  
**Principle:** Zero fabricated claims. Every public fact on a property listing must accurately reflect its evidence tier.

---

## 1. The Four Verification Tiers

All claims, specifications, documents, and permitted-use notes are categorized into four explicit provenance tiers:

| Tier Enum Value | Public Meaning | Evidence Required | Permitted Public Phrasing |
|---|---|---|---|
| `seller_provided` | Supplied verbally, via WhatsApp, or in seller marketing notes; **not independently verified**. | Seller/agent message or listing brief | *"Reported by seller / advertiser (unverified)"* |
| `owner_verified` | Visually inspected or confirmed on site by Properties in Dehradun (e.g., physical road measurement, site visit, photos/videos taken/reviewed). | Site visit log, dated inspection photo/measurement | *"Site-checked / owner-verified on [YYYY-MM-DD]"* |
| `independently_documented` | Verified against official public portals or certified physical records reviewed offline (e.g., UKRERA ID, MDDA permit, Section 143 order, certified *Khatauni*). | Official portal lookup or reviewed legal/govt record retained in off-GitHub vault | *"Documented via [MDDA/UKRERA/Revenue record ref]"* |
| `not_yet_verified` | Missing, unclear, or awaiting review. | None | *"Pending verification / Not yet verified"* |

---

## 2. Hard Prohibitions (Never Claim Without Evidence)

Properties in Dehradun will **never** state or imply any of the following without supporting evidence recorded offline and authorized in the YAML verification block:

1. **RERA Approval (`regulatory.ukrera_status: 'registered'`):** Requires a verified Uttarakhand RERA registration number checked on `https://ukrera.uk.gov.in/`.
2. **MDDA Sanction (`regulatory.mdda_status: 'approved_verified'`):** Requires a verified Mussoorie Dehradun Development Authority permit/layout approval checked on `https://mddaonline.in/`. Properties in peri-urban/rural corridors outside MDDA planning boundaries must explicitly specify `outside_mdda_limits` or `unverified`—never "MDDA Approved".
3. **Commercial / Hotel / Resort / Hospitality Land Use:** Agricultural or un-converted land (`land_use_status: 'agricultural_restricted'` or `'unknown'`) **must never** be advertised as legally approved for a hotel, resort, or commercial build merely because a seller proposes hospitality development. Potential uses must be listed inside `permitted_uses[]` with `status: 'seller_provided'` or `'not_yet_verified'` until CLU / Section 143 / MDDA zoning documentation is verified.
4. **Clear Title or Freehold Status:** `ownership_docs.ownership_type: 'freehold'` and `title_verification_status` must remain `'unverified'` / `'not_yet_verified'` until latest *Khatauni* (`bhulekh.uk.gov.in`), chain of registered sale deeds, and non-encumbrance details are reviewed offline.
5. **Public Road Ownership & Exact Width:** Do not label an approach path as a public Nagar Nigam / PWD road or cite a fixed width unless measured on site (`owner_verified`) or shown on an approved layout plan (`independently_documented`).
6. **Non-Legal-Advice Boundary:** Published property pages must never guarantee buildability, FAR/ground coverage, loan eligibility, or Uttarakhand Bhoo Kanoon (Section 143 / outside-domicile ceiling) exemptions.

---

## 3. Schema Enforcement Rules

- Setting `verification.is_verified: true` triggers mandatory Zod validation requiring:
  - `verification.last_verified_at` (`YYYY-MM-DD`)
  - At least one scope in `verification.verified_scopes` (`ownership_reviewed`, `authorization_reviewed`, `mdda_checked`, `ukrera_checked`, `site_visited`).
- Setting `regulatory.ukrera_status: 'registered'` fails the build unless `regulatory.ukrera_reg_no` is provided.
- Setting `status: 'published'` or `'under_offer'` requires a confirmed `location.locality_slug`, non-empty `media.images`, and verified pricing/measurement blocks.
- Keeping raw private documents (Aadhaar, PAN, *Khatauni* PDFs, private phone numbers) inside Git or `public/` is strictly forbidden; all verification artifacts remain in the owner's offline encrypted vault.
