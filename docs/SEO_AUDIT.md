# SEO audit and implementation report — Lak Decor & Event Maker

Audit date: 22 November 2026. Primary market: Pondicherry / Puducherry. Production origin: https://www.lakdecor.com.

## Scope and architecture

This change updates the existing React + React Router + Vite application. Its theme, CSS, component layouts, navigation controls and animation behaviours remain in place. Text was corrected where it made unsupported claims; demo reviews were removed. No new service or location landing pages were created. The only new visitor route is a useful not-found view for invalid URLs.

The inventory contains 32 existing URLs: 7 core pages, 7 local service landing pages, 2 wedding aliases, 10 service detail pages and 6 portfolio detail pages. See [the complete route inventory](seo-route-inventory.csv) for every URL, title, description, canonical and indexing directive.

The initial architecture rendered pages through BrowserRouter and createRoot. Its old prerender script generated a manually written generic body rather than each actual React page. The replacement renders the existing components with React's server renderer and StaticRouter at build time, then hydrates the matching tree in the browser. Hosting remains static; no runtime application server or framework migration is required.

## Findings and changes

| Priority | Finding | Implemented correction |
| --- | --- | --- |
| Critical | All 32 live routes returned a generic prerender shell, with only title/description differences and mostly repeated body content. | Build-time rendering now emits each real page, its service copy, photos, headings, links and FAQs. No JavaScript is required to discover the content. |
| High | Runtime metadata, hard-coded index metadata and the prerender script had separate sources of truth. Seven existing secondary URLs disagreed with the intended primary canonical. | A shared route registry supplies production HTML and client navigation metadata. Every primary indexable page has one self canonical. Secondary URLs consistently nominate their primary URL in HTML and browser state. |
| High | Wedding alias pages and multiple service/local pages competed for the same intent. | Preserve all URLs with HTTP 200 and consolidate seven secondary URLs using rel=canonical. Only primary URLs appear in the sitemap. No mass URL renaming or location doorway pages. |
| High | Local landing pages exposed long keyword/locality lists and unverifiable venue, engineering and freshness claims. | Seven landing pages now explain distinct layouts, materials to discuss, customization, venue checks, planning, service areas, FAQs and related designs. Keyword chips were replaced by useful process copy and internal links using the existing panel styling. Named venue execution claims and guarantees were removed. |
| High | The testimonials page explicitly described its customer stories as demonstrations, yet displayed five-star reviews and verified badges. The project data also contained unsourced quotes and precise attendance figures. | Demo reviews, project quotes and unsourced dates/attendance figures were removed. Existing panels invite genuine feedback or discuss planning. Testimonials remains available with noindex, follow and is excluded from the sitemap until genuine sourced feedback is published. |
| High | Schema included inferred coordinates, price ranges, unverified social identities and a SearchAction for an unsupported search URL. Multiple head schemas could persist across route changes. | One route-specific graph now contains LocalBusiness, WebSite, WebPage, BreadcrumbList and, for relevant services, Service and FAQPage. No ratings, prices, exact coordinates or unsupported search action are emitted. Schema uses the existing published NAP without inventing new business facts. |
| Medium | FAQ answers were conditionally omitted from initial HTML. Animated heading word spans also concatenated words in extracted HTML. | FAQ answers remain in HTML and use hidden/expanded state for the existing interaction. Buttons expose expanded state and answer associations. Animated heading words retain actual spaces. |
| Medium | A Haldi image reference did not exist, and SSR initially exposed the development logo URL. | The Haldi reference uses an existing real asset. The same logo bytes now have a public production-safe URL. All rendered image sources and responsive variants are checked. |
| Medium | Large original images were used in small cards; above-fold images had no loading priority. | Build/dev generates cached responsive WebP variants, intrinsic dimensions, srcset and sizes. Banner/home hero images load eagerly with high priority; other images default to lazy decoding/loading. Existing images and lightboxes remain available. |
| Medium | Unknown client routes navigated to the home page; the broad host rewrite could serve home content for invalid URLs. | An actual noindex not-found page is generated. Static clean URLs serve existing page files; the blanket SPA rewrite was removed. Unknown files use the host's 404 handling. |
| Medium | The old verification suite checked strings such as search actions and keyword coverage rather than actual rendered page integrity. | Verification now parses real HTML, checks route metadata, sitemap parity, schema references, FAQ/content parity, all image instances, internal links, route reachability and not-found behaviour. Browser tests cover hydration, navigation and interactions. |

## Keyword ownership

The full mapping is provided in [seo-keyword-map.csv](seo-keyword-map.csv).

| Primary page | Main intent |
| --- | --- |
| /wedding-decoration-pondicherry | Wedding decoration, marriage decoration, wedding decorators in Puducherry; complete ceremony setting |
| /wedding-stage-decoration-pondicherry | Wedding/marriage stage decoration and wedding mandap layout |
| /floral-wedding-decoration-pondicherry | Floral wedding decoration, garlands, arches and seasonal flower choices |
| /birthday-decoration-pondicherry | All birthday variants: first/kids birthdays, balloon arches, home parties and birthday stages |
| /engagement-decoration-pondicherry | Engagement and ring ceremony decoration |
| /reception-decoration-pondicherry | Reception stages, couple seating and evening backdrops |
| /services/baby-shower-events | Baby shower, Seemantham and Valaikappu decoration |
| /services/haldi-mehendi-decorations | Haldi and Mehendi decoration |
| /services/corporate-event-decorations | Corporate stages, signs and brand-related decoration enquiries |
| /event-decorators-pondicherry | Other event decoration and housewarming enquiries |

The two wedding alias URLs and five overlapping service URLs remain usable. Their canonical targets are listed in the inventory and mapping. The sitemap contains 24 primary indexable URLs; seven secondary URLs and the feedback page are omitted. Standalone anniversary and custom-theme service pages retain their own URLs and self canonicals. Portfolio URLs remain self-canonical and describe visible design ideas without invented completion statistics.

## Local business information and verification boundary

Existing published information was retained: lak.decor & event maker; +91 95972 65450; dhivakar234@gmail.com; 52, SH 49, Ellaitharisu, Ganapathichettikulam, Pondicherry, Tamil Nadu 605014. Website copy and schema use this shared configuration. Pondicherry and Puducherry are treated as two names for the same primary market, rather than two separate service-area cities. Cuddalore and Villupuram enquiries are covered without creating location-variant pages; availability/travel must be confirmed for the actual venue.

The owner confirmed the existing phone/address in this conversation. Those fields are retained consistently in the footer, contact page and schema. Email, hours and other claims were not separately confirmed. The locality/state pairing, storefront eligibility, operating hours and precise map pin should be checked against the real business records and Google Business Profile. No new coordinates, opening-hours schema, prices, ratings or review counts were inferred. No GBP or Search Console account changes were made.

## Verification

- Production build includes image optimization, TypeScript compilation, Vite bundling and actual React HTML generation for all 32 routes plus 404.
- HTML validation checks 32 route documents, 24 exact sitemap entries, 311 image instances and 1,177 internal link instances. All canonical pages are reachable by following links from home.
- Each route has one main H1, one title, one description, one canonical and one parseable structured-data graph. Canonical titles/descriptions and complete main content are distinct. Primary service pages are indexable; only the feedback page and missing pages have noindex.
- Browser verification covers all 32 desktop routes, six mobile routes, FAQ expansion, gallery filtering/lightbox access, client-side head updates, invalid route status and JavaScript-disabled service content.
- Existing lint warnings about unused imports and pre-existing Navbar/Footer patterns remain; lint exits successfully. The conditional-hook error in the service page was corrected.
- Structural schema validation is local. Google's Rich Results Test and Search Console inspection are still required after deployment; their private reports and indexing state are not available in this workspace.

Run:

```sh
npm ci
npx playwright install chromium
npm run build
npm run test:seo
npm run test:browser
npm run lint
node scripts/audit-live-seo.js --verify
```

The browser suite uses Playwright's full Chromium channel. Generated responsive files live in public/assets/responsive and are ignored by Git; build and predev regenerate them. Test screenshots and machine-readable results are saved under artifacts. npm ci/build requires network access on a fresh environment to obtain dependencies.

## Live baseline

Before deployment, the HTTP audit confirmed 32/32 existing routes returned 200; all 32 used the old generic shell. Seven URLs disagreed with the new consolidated canonical policy. robots.txt and sitemap.xml returned 200; an invalid URL returned 404. HTTP www and HTTPS apex both redirected with 308 to https://www.lakdecor.com/. See [the captured baseline](seo-live-baseline.json). The web-reader could not open the site, so the audit used actual Node HTTPS fetches rather than inferring status from search snippets.

## Core Web Vitals and remaining measurements

Responsive sources reduce image transfer for card-sized requests, and prioritized hero/banner images improve resource discovery. The theme and animations were retained. These are implementation improvements, not a claimed Lighthouse score or demonstrated field CWV pass. Measure LCP, INP and CLS on the deployed site with PageSpeed Insights and the Search Console Core Web Vitals report. Test representative home, wedding, birthday, gallery and contact pages on mobile. Third-party fonts/maps and retained animation code still affect real-world performance; field data may take time to reflect changes.

## Google Search Console indexing checklist

1. Verify ownership of the correct domain/property. The existing HTML verification file is preserved; do not assume a file-derived token is a valid HTML meta verification token.
2. Deploy the production build and run the live verifier above. Confirm /, all primary landing pages, /robots.txt, /sitemap.xml, assets and an invalid URL before requesting indexing.
3. Submit https://www.lakdecor.com/sitemap.xml. It should list 24 canonical indexable URLs for this build. Do not expect immediate indexing or a fixed discovery time.
4. Use URL Inspection / Test Live URL for home, wedding, marriage stage, floral, birthday, engagement, reception, baby shower, Haldi and corporate service pages. Check retrieved HTML contains the full visible content and that screenshots load correctly.
5. Compare declared and Google-selected canonicals. Inspect the two wedding aliases and the five consolidated service URLs; duplicate/alternate canonical exclusion is expected for these secondary pages.
6. Confirm /testimonials is excluded by noindex until genuine feedback with source and consent is published. Do not submit secondary or noindex URLs as primary indexing requests.
7. Run representative URLs through Google's Rich Results Test and Schema Markup Validator. Breadcrumb eligibility and valid LocalBusiness properties do not guarantee enhanced search appearance. FAQ markup does not imply this commercial site is eligible for FAQ rich results.
8. Request indexing for the important primary pages after verifying their live version, then monitor Page Indexing, sitemap processing, crawl errors and canonical selection. Do not repeatedly request indexing for unchanged pages.
9. Compare queries/pages over time in Performance: wedding decoration, marriage stage, birthday, balloon, engagement and reception searches; include both Pondicherry and Puducherry variants. Track enquiries separately from rankings and impressions.
10. Monitor mobile Core Web Vitals and genuine 404s. Add redirects only for intentional permanent moves with clear equivalent destinations; do not redirect every missing page to home.

## Google Business Profile and genuine reviews

- Confirm business ownership, exact real-world name, phone, address/service-area status, hours and map pin. If customers are not received at the address, use the appropriate service-area setup rather than claiming a storefront.
- Choose categories that match the services actually offered and are available in the account. Do not add unrelated categories such as interior decoration merely for keyword coverage.
- Link the canonical website and contact page, add accurate service descriptions and actual service areas, and upload recent real event photographs with permission. Use the same NAP on genuine business listings.
- Send the profile's own review link or QR code to customers after their event and ask for honest feedback about their experience. Do not incentivize reviews, require positive wording, filter out unhappy customers or fabricate reviewer identities.
- Reply to feedback and retain a source/permission record before publishing customer words or photos on the website. Publish review counts, ratings, project dates, guest counts and business milestones only when their evidence is available.

## References

- [Google: JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google: consolidating duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google: LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Google Business Profile: genuine review collection](https://support.google.com/business/answer/3474122)
- [React: hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot)
- [Vite: server rendering](https://vite.dev/guide/ssr)
