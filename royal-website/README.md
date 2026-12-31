# Aarna Caterings — Royal Single-Page Website

> **Good Food. Beautiful Celebrations.**
> **Tradition . Taste . Trust** — Visakhapatnam, Andhra Pradesh

A self-contained, frontend-only, single-page website for **Aarna Caterings** built in an isolated folder (`royal-website\`). All content lives in `index.html`; styling, typography, scripting, the official logo, and all 24 photographs are local files. There is **no backend, no form submission to a server, and no hotlinked external image, font, CSS or JS asset**.

---

## 1. Quick Start

Open `index.html` directly in any modern browser, or serve the folder locally:

```powershell
cd D:\aarna-caterings\royal-website
python -m http.server 8737 --bind 127.0.0.1
# then visit http://127.0.0.1:8737/index.html
```

The page also works over `file://` (verified in headless Chrome). Google Maps is loaded **on demand only** when a visitor clicks **Load Interactive Map** or scrolls the map card near the viewport, so opening the page makes zero external asset requests.

---

## 2. What Was Built — Completion Report

### Deliverables
| Path | Purpose |
| --- | --- |
| `index.html` | Complete single-page site (~163 KB, 1,601 lines): head/SEO/OG/JSON-LD, all 11 visible sections, Photography Credits `<dialog>`, floating quick actions. |
| `assets/css/styles.css` | ~70 KB royal design system: responsive grid, dark/ivory theme alternation, accessible focus states, print rules, reduced-motion support. |
| `assets/css/fonts.css` | Self-hosted `@font-face` declarations for Cinzel, Cormorant Garamond and Jost. |
| `assets/fonts/*.woff2` | 8 local WOFF2 files (Latin + Latin Extended; italic Cormorant Garamond included). |
| `assets/js/main.js` | ~27 KB vanilla JS: scrollspy, mobile drawer, menu tabs with roving tabindex, Veg/Non-Veg filter, dish shortlist, gallery filters + lightbox, FAQ accordion, WhatsApp quote composer, lazy map, credits dialog. |
| `logo.png` (root & `assets/images/`) | Official transparent 443×443 Aarna Caterings crest, derived from `assets/images/logo-source.jpg`. |
| `assets/images/*.jpg` | 24 royalty-free Unsplash photos (76–324 KB each), optimized locally; 16 distinct photos used in the filterable Gallery. |
| `assets/images/credits.json` | Machine-readable source of truth for all 24 images: file, Unsplash ID, dimensions, truthful label, alt text, author, author URL, photo page, download URL, license. |
| `site.webmanifest`, `assets/favicon.ico`, `assets/favicon-16x16.png`, `assets/favicon-32x32.png`, `assets/images/apple-touch-icon.png` | Brand favicons and PWA manifest using the official logo. |
| `AGENTS.md` | Agent/developer handoff: ownership boundaries, DOM contract, exact verified facts, forbidden strings, QA commands. |

### Visual Direction
- **Royal palette:** deep maroon `#3B090C` (`#1b0406` / `#260609` shadows), champagne gold `#F9E487` / `#F2D06B` / `#E2B94F`, warm ivory `#FAF4E6`.
- **Typography:** Cinzel (display headings & crests), Cormorant Garamond (editorial serif / italic gold accents), Jost (clean UI & body). All self-hosted — no Google Fonts or CDN calls.
- **Theme rhythm:** Hero (dark) → Gold Marquee Ribbon → About (dark) → Occasions (ivory) → Menu (dark) → Packages (ivory) → Gallery (dark) → Reviews (ivory) → Why Us & Process (dark) → FAQ (ivory) → Contact (dark) → gold rule → Footer (dark).
- **Ornamentation:** subtle diya/paisley CSS background patterns, gold filigree dividers, palace-arch hero frame with official logo seal, crest cards, and responsive mobile contact dock.

### Sections & Interactions
1. **Header & Top Bar** — sticky navigation with official `logo.png`, primary phone/WhatsApp CTAs, scrollspy active link, accessible mobile drawer (`#navToggle` / `#mobileMenu`).
2. **Hero** — "Aarna Caterings / Good Food. Beautiful Celebrations.", royal palace-arch image frame, official logo emblem seal, Google rating summary (5.0★ from 2 reviews), primary WhatsApp quote CTA, "Request a Quote on WhatsApp" and "Explore Our Menu".
3. **Gold Marquee Ribbon** — continuous CSS ticker with cuisine & occasion keywords.
4. **About** — owner-supplied positioning copy, official crest card, 4 stat cells drawn from verified public presence only (no invented years, staff counts or event totals).
5. **Occasions We Serve** — 8 illustrated occasion cards (6 based on owner's verbatim wording, plus customizable celebration & bulk-order cards).
6. **Explore the Menu** — 6 category tabs (Starters & Tandoor, Andhra Classics, Biryani & Rice, Curries & Mains, South Indian Tiffin, Sweets & Beverages) × 12 dishes = **72 representative, customizable typographic dish cards**; Veg / Non-Veg / All filter with live visible count; `+` shortlist button persisted to `localStorage` (`aarna_selected_dishes_v1`), feeding a floating selection tray, a WhatsApp-quote URL and the contact form's hidden `#fDishes` field; 3-photo editorial showcase. **No prices shown on dish cards.**
7. **Celebration Packages** — 3 consultation-led tier cards + an Eventokart vendor fact card with verified listing IDs and explicit disclaimer that the ₹5,000 starting price's unit/scope is unconfirmed.
8. **Gallery** — 16 distinct representative photos, 5 truthful category filters (`all`, `food`, `tandoor`, `south`, `ambiance`), dense masonry grid, keyboard-accessible lightbox (Prev/Next/Escape), visible stock-photography disclosure and a **Photography Credits & Licensing** dialog listing all 24 images.
9. **Reviews & Social** — the two verbatim 5-star owner replies (Raj kiran chella; Dr. Subha Bandhapu's rating-only review), official logo seal, Instagram snapshot card and Google review link.
10. **Why Aarna & Our Process** — 6 service-pillar cards (written as general, non-verifiable claims or consultation-led points, not fabricated credentials) + 4-step enquiry-to-celebration process.
11. **FAQ** — 10 single-open `<details>` items covering menus, pricing, tasting, dietary requests, service scope, documentation, booking and location. Unpublished specifics are explicitly deferred to WhatsApp.
12. **Contact & Enquiry Form** — official logo brand header, primary phone/WhatsApp, clearly labelled secondary BNI reference contact, MVP Colony address + Plus Code + coordinates, enquiry hours, Instagram & Eventokart links, lazy Google Maps embed, and a validated client-side form that composes a URL-encoded WhatsApp message to `+91 79958 95725` (plus "Copy Enquiry Text" and a fallback direct-link button). Nothing is posted to a server.

### Official Logo Placements
`logo.png` appears in: sticky header brand lockup, hero emblem seal, about crest card, reviews seal, contact brand header, footer brand crest, `site.webmanifest`, `apple-touch-icon.png`, `favicon.ico`, `favicon-16x16.png` and `favicon-32x32.png`.

---

## 3. Photography & Representative Content Disclosure

**All food, banquet and kitchen photographs on this site are representative royalty-free stock imagery from Unsplash (Unsplash License).** They illustrate cuisine styles and event ambiance only and are **not claimed to depict past Aarna Caterings customer events, dishes, staff or venues**. This is stated visibly in the Gallery (`#gallery`), in the Photography Credits `<dialog>`, and in the footer. The only brand asset is the official Aarna Caterings crest/logo.

All 24 downloaded images were checked with Windows OCR for embedded text/watermarks (0 found on the 24 stock photos; only `logo-source.jpg` contains the brand lettering), and their subjects were verified conservatively via reverse-image search so labels and `alt` text stay accurate.

### Complete 24-Image Credit Manifest

| Local file | Subject / label | Photographer | Unsplash ID / source | License |
| --- | --- | --- | --- | --- |
| `hero-curries.jpg` | Rich Indian curries served in bowls | Unsplash contributor | [photo-1585937421612-70a008356fbe](https://images.unsplash.com/photo-1585937421612-70a008356fbe) | Unsplash License |
| `about-thali.jpg` | Grand Indian thali platter with assorted curries, naan, tandoori chicken and yoghurt | Unsplash contributor | [photo-1567337710282-00832b415979](https://images.unsplash.com/photo-1567337710282-00832b415979) | Unsplash License |
| `biryani-special.jpg` | Aromatic biryani rice | Unsplash contributor | [photo-1563379091339-03b21ab4a4f8](https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8) | Unsplash License |
| `paneer-curry.jpg` | Creamy paneer curry | Unsplash contributor | [photo-1631452180519-c014fe946bc7](https://images.unsplash.com/photo-1631452180519-c014fe946bc7) | Unsplash License |
| `gulab-jamun.jpg` | Gulab jamun festive sweets | [Umair Ali Asad](https://unsplash.com/@umair_ali_asad) | [photo-1666190092159-3171cf0fbb12](https://unsplash.com/photos/2oJ4eGRPqrE) | Unsplash License |
| `banquet-hall.jpg` | Grand banquet hall setup | [Ibrahim Boran](https://unsplash.com/@ibrahimboran) | [photo-1519167758481-83f550bb49b3](https://images.unsplash.com/photo-1519167758481-83f550bb49b3) | Unsplash License |
| `event-decor.jpg` | Wedding and event table decor | Unsplash contributor | [photo-1464366400600-7168b8af9bc3](https://images.unsplash.com/photo-1464366400600-7168b8af9bc3) | Unsplash License |
| `buffet-spread.jpg` | Catering buffet spread | Unsplash contributor | [photo-1555244162-803834f70033](https://images.unsplash.com/photo-1555244162-803834f70033) | Unsplash License |
| `dining-interior.jpg` | Banquet and dining interior | Unsplash contributor | [photo-1517248135467-4c7edcad34c4](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4) | Unsplash License |
| `fine-dining-table.jpg` | Fine dining table presentation | Unsplash contributor | [photo-1414235077428-338989a2e8c0](https://images.unsplash.com/photo-1414235077428-338989a2e8c0) | Unsplash License |
| `butter-chicken.jpg` | Butter chicken curry | Unsplash contributor | [photo-1603894584373-5ac82b2ae398](https://images.unsplash.com/photo-1603894584373-5ac82b2ae398) | Unsplash License |
| `paneer-tikka.jpg` | Paneer tikka | [Sonance (Viktor Forgacs)](https://unsplash.com/@sonance) | [photo-1567188040759-fb8a883dc6d8](https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8) | Unsplash License |
| `tandoori-chicken.jpg` | Tandoori chicken / tangdi kebab | Unsplash contributor | [photo-1626074353765-517a681e40be](https://images.unsplash.com/photo-1626074353765-517a681e40be) | Unsplash License |
| `kebab-skewers.jpg` | Grilled kebabs and skewers | [Khizar](https://unsplash.com/@khizar) | [photo-1599487488170-d11ec9c172f0](https://images.unsplash.com/photo-1599487488170-d11ec9c172f0) | Unsplash License |
| `idli-dosa.jpg` | South Indian idli and vada with sambar and chutney | [Prabhakaran Sambandam](https://unsplash.com/@prabhakaransambandam) | [photo-1630383249896-424e482df921](https://unsplash.com/photos/cf70bezhyyU) | Unsplash License |
| `dosa-crisp.jpg` | Crisp South Indian dosa | Unsplash contributor | [photo-1589301760014-d929f3979dbc](https://images.unsplash.com/photo-1589301760014-d929f3979dbc) | Unsplash License |
| `samosa-starters.jpg` | Crisp samosas | Unsplash contributor | [photo-1601050690597-df0568f70950](https://images.unsplash.com/photo-1601050690597-df0568f70950) | Unsplash License |
| `chana-masala.jpg` | Chana masala chickpea curry | Unsplash contributor | [photo-1610192244261-3f33de3f55e4](https://images.unsplash.com/photo-1610192244261-3f33de3f55e4) | Unsplash License |
| `biryani-bowl.jpg` | Biryani rice dish | [Shreyak Singh](https://unsplash.com/@shreyaksingh) | [photo-1589302168068-964664d93dc0](https://unsplash.com/photos/0j4bisyPo3M) | Unsplash License |
| `fried-rice.jpg` | Wok-tossed fried rice | Unsplash contributor | [photo-1512058564366-18510be2db19](https://images.unsplash.com/photo-1512058564366-18510be2db19) | Unsplash License |
| `chef-flambe.jpg` | Chef flambeing in kitchen | [Johnathan Macedo](https://unsplash.com/@johnathanmacedo) | [photo-1600565193348-f74bd3c7ccdf](https://unsplash.com/photos/4NQEvxW2_4w) | Unsplash License |
| `chef-kitchen.jpg` | Chef working in professional kitchen | Unsplash contributor | [photo-1577219491135-ce391730fb2c](https://images.unsplash.com/photo-1577219491135-ce391730fb2c) | Unsplash License |
| `pav-bhaji.jpg` | Pav bhaji Indian street-style classic | Unsplash contributor | [photo-1606491956689-2ea866880c84](https://images.unsplash.com/photo-1606491956689-2ea866880c84) | Unsplash License |
| `spiced-chicken.jpg` | Spiced roasted chicken | [Nathan Dumlao](https://unsplash.com/@nate_dumlao) | [photo-1610057099431-d73a1c9d2f2f](https://unsplash.com/photos/Xt4yZUIpRTo) | Unsplash License |

Machine-readable records (including exact `alt`, dimensions, `photo_page` and `download_url`) live in `assets/images/credits.json`.

---

## 4. Verified Facts vs. Deliberately Unpublished Information

### Verified public facts used on the page
- **Business:** Aarna Caterings, Visakhapatnam. Taglines: "Good Food. Beautiful Celebrations." / "Tradition . Taste . Trust".
- **Primary phone / WhatsApp:** `+91 79958 95725` (`https://wa.me/917995895725`). Every primary CTA uses this number.
- **Secondary BNI reference:** `+91 96421 21535` (Mahesh Kumar Karri's BNI member profile), labelled as a reference contact only — no WhatsApp CTA points to it.
- **Address:** SS Boys Hostel, MVP Sector 12, MVP Colony, Visakhapatnam, Andhra Pradesh 530017; Plus Code `P8PQ+R4`; coordinates `17.7370751, 83.3378311`.
- **Google Maps:** `https://maps.app.goo.gl/jb4iBdzortMgtFpN8` and Google Business CID link `https://maps.google.com/?cid=16060861945206498274`; Google rating **5.0★ from 2 reviews**.
- **Enquiry hours:** 7:00 AM – 9:00 PM daily (labelled as *enquiry hours*, not event service hours).
- **Instagram:** `https://www.instagram.com/aarnacateringsvizag/` (`@aarnacateringsvizag`; 7,607 followers snapshot 29 Dec 2026).
- **Eventokart:** verified vendor `EKV-10581` (`https://www.eventokart.com/vendors/cmy2uplc6000213i0osnqlyja`), listing `EKL-10584` (`https://www.eventokart.com/listings/cmy2uq5rj000913i0cvl99xte`), "New on Eventokart" since Dec 2026, "from ₹5,000" (unit unspecified), Capacity "Contact vendor", Amenities "Customizable", 0% commission / pay vendor directly, free quote requests.
- **Verbatim owner replies:** Raj kiran chella ("Thank you, Raj Kiran Chella, for your wonderful feedback! 😊 We’re happy to know that you enjoyed our delicious food, quality service, and reasonable pricing.") and Dr. Subha Bandhapu's 5-star rating-only review with the owner's complete reply ("Thank you, Dr. Subha Bandhapu, for your valuable 5-star rating! We truly appreciate your support and trust in Aarna Caterings. Your encouragement motivates us to continue delivering delicious food and quality catering services. We look forward to serving you again! ❤️").

### Never stated as fact (deferred to "Request a Quote on WhatsApp")
Per-plate rates; minimum guest count; what the ₹5,000 starting price covers; pure-veg / Jain kitchen policy; staff, crockery, decor or service inclusions; tasting policy; advance / cancellation terms; FSSAI or GST registration numbers; business email; maximum capacity; years in business or cumulative events served. The old Siripuram address / restaurant closure and an unrelated Lucknow listing (`₹300`, `+91 94546 59988`, `@itsaarnavizag`, UENI) are deliberately excluded.

The words "prototype" and "mock" do not appear anywhere in the visible UI, metadata or site descriptions.

---

## 5. Owner Confirmation & Launch Checklist

Before going live on a real domain, the owner should confirm or supply:
1. Exact per-plate / package pricing and what the Eventokart ₹5,000 starting price covers.
2. Minimum guest count, maximum capacity, and service-area radius around Visakhapatnam.
3. Whether pure-veg / Jain preparation is available and any kitchen separation policy.
4. What is included in a booking (staffing, serving ware, decor, delivery, taxes).
5. Tasting, advance payment and cancellation policies.
6. FSSAI licence number and GST details if corporate invoicing is offered.
7. Real photographs of actual Aarna Caterings events (to replace representative stock imagery if desired) and updated Google/Instagram snapshots.

Technical launch steps once a domain is registered:
1. Add `<link rel="canonical" href="https://your-domain.example/">`, `og:url`, and `url` inside the `Caterer` JSON-LD block in `index.html`.
2. Replace the placeholder-map disclosure with the live Google Maps embed (already wired via `#mapFrame[data-map-src]`).
3. Upload the whole `royal-website\` folder to any static host (or add simply `index.html` plus `assets/` and `logo.png` / `site.webmanifest`).

---

## 6. Quality Assurance Summary

**Live headless Chrome / CDP test suite: 29 / 29 checks passed** over `http://127.0.0.1:8737/index.html` and `file:///D:/aarna-caterings/royal-website/index.html`:

- **Assets & runtime:** 0 console errors, 0 page exceptions, 0 failed network requests, 0 HTTP ≥ 400 responses, 0 external image/font/CSS/JS requests; all 28 `<img>` elements load with `naturalWidth > 0`; all 6 self-hosted font faces load; lazy gallery images load on scroll (16/16); lazy map iframe absent until triggered.
- **Responsive layout:** no horizontal overflow at 1440×900, 768×1024 or 390×844; mobile drawer opens and closes on navigation; contact grid constrained with `minmax(0, 1fr)` / `min-width: 0` so no card is clipped on narrow phones.
- **Menu:** 6 panels, 72 dishes, keyboard roving tabs (`ArrowRight`, `Home`, `End`), truthful Veg/Non-Veg filter with live count, shortlist persisted in `localStorage` across reload, `+`/`✓` toggle, tray WhatsApp URL and hidden `#fDishes` field.
- **Gallery & dialogs:** 16 items, category filters, lightbox open/next/Escape, 24-entry Photography Credits `<dialog>`.
- **FAQ & form:** 10 items with single-open accordion; required-field validation; `window.open` captured `https://wa.me/917995895725?text=...` with encoded form + shortlist details; fallback direct link; clipboard copy; lazy map iframe loads on button click.
- **Static audit:** 74 unique IDs, 0 duplicate IDs, 0 broken in-page anchors, 28/28 `alt` attributes present, all local asset paths exist, all 25 `wa.me` links use `917995895725`, all 34 JS DOM hooks exist, 24/24 credit entries present, 0 forbidden strings or fabricated facts.
- **Image integrity:** Windows OCR watermark scan (0/24 stock photos contain text/watermarks); conservative reverse-image subject verification reflected in `credits.json`, labels and alt text.

---

*Report generated 31 Dec 2026 for the isolated `royal-website\` build.*
