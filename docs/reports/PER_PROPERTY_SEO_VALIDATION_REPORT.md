# Per-Property SEO & AI Visibility Validation Report

**Canonical Host:** `https://propertiesindehradun.in/`  
**Built HTML Pages Audited:** 101  
**Total Gate Errors:** 0

| Property ID | Status | Demo Fixture? | Built Locales | Robots Directive | In XML Sitemaps? | Emitted JSON-LD Types | SEO Gate Verdict |
|---|---|---|---|---|---|---|---|
| `PID-DDN-000001` | `draft` | `false` | 0 | `Excluded (draft)` | No | None (Not Built) | **PASS (Draft Isolated)** |
| `PID-DDN-900001` | `published` | `true` | 3 | `noindex, nofollow` | No | Organization, WebSite, BreadcrumbList, WebPage, RealEstateListing | **PASS (Demo QA Isolated)** |
| `PID-DDN-900002` | `published` | `true` | 3 | `noindex, nofollow` | No | Organization, WebSite, BreadcrumbList, WebPage, RealEstateListing | **PASS (Demo QA Isolated)** |
| `PID-DDN-900003` | `published` | `true` | 3 | `noindex, nofollow` | No | Organization, WebSite, BreadcrumbList, WebPage, RealEstateListing | **PASS (Demo QA Isolated)** |
| `PID-DDN-900004` | `published` | `true` | 3 | `noindex, nofollow` | No | Organization, WebSite, BreadcrumbList, WebPage, RealEstateListing | **PASS (Demo QA Isolated)** |

## Automated Gate Checks Executed
- Global unique `<title>` and `<meta name="description">` across canonical built pages.
- Self-referencing apex `https://propertiesindehradun.in/...` canonicals, `og:url`, and reciprocal `hreflang`.
- Schema/content consistency (`WebPage`, `BreadcrumbList`, `RealEstateListing`, `ImageObject[]`, gated `VideoObject` & `FAQPage`).
- Internal guide & category link checks, image `alt` & asset resolution, zero `.zip` bundles in `dist/`, and draft/demo sitemap exclusion.
