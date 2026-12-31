# AGENTS.md — Handoff for Aarna Caterings (`royal-website\`)

## Ownership Boundary — Read First
- This folder `D:\aarna-caterings\royal-website\` is an **isolated build**. A concurrent sibling session owns the repository root `D:\aarna-caterings\` (including root `logo.png`, root `assets\`, root `site.webmanifest`, and any sibling `index.html` / docs).
- **Never modify, overwrite or delete files outside `royal-website\`.** In particular, do not run root-level scripts such as `process_logo.py` that hardcode `D:\aarna-caterings`.
- When serving this build locally, use **port 8737** to avoid clashing with sibling servers.

## File Map
```
royal-website/
  index.html                  # Single-page site, all visible content, JSON-LD, credits dialog
  logo.png                    # Official transparent 443x443 crest (also assets/images/logo.png)
  site.webmanifest            # PWA manifest referencing logo.png + apple-touch-icon
  AGENTS.md                   # This handoff
  README.md                   # Guide + completion report + 24-image credits + QA summary
  assets/
    favicon.ico, favicon-16x16.png, favicon-32x32.png
    css/fonts.css             # @font-face declarations (8 local woff2)
    css/styles.css            # Complete design system (~70 KB)
    fonts/*.woff2             # Cinzel, Cormorant Garamond, Jost (latin + latin-ext)
    js/main.js                # All vanilla JS (~27 KB, no dependencies)
    images/                   # 24 Unsplash .jpg, credits.json, logo.png, logo-source.jpg, apple-touch-icon.png
```

## Harness Contract (`assets/js/main.js`)
`main.js` is dependency-free and binds to exact DOM hooks. Do not rename these IDs/classes without updating both files:

- **WhatsApp:** `WA_NUMBER = '917995895725'`. Every `[data-wa-msg]` anchor is rewritten to `https://wa.me/917995895725?text=<encodeURIComponent(msg)>`.
- **Header / scroll:** `.site-header.scrolled`, `#backToTop.show`, `#navToggle[aria-expanded]` ↔ `#mobileMenu.open`, `.icon-open` / `.icon-close`, `.nav-link[href^="#"]` scrollspy sets `.active` and `aria-current="location"`, `.reveal.in-view`.
- **Menu tabs:** `.menu-tab[aria-controls][aria-selected]` with roving `tabIndex` (`ArrowRight`, `ArrowLeft`, `Home`, `End`), `.menu-panel.active` + `hidden`, `#menuVisibleCount`.
- **Diet filter:** `.diet-btn[data-diet="all|veg|nonveg"][aria-pressed]` toggles `hidden` on `.menu-item[data-diet]` and updates `#menuVisibleCount`.
- **Shortlist:** `.menu-add-btn[data-dish]` toggles `.added` / `aria-pressed` and swaps `PLUS_SVG` / `CHECK_SVG`; storage key `aarna_selected_dishes_v1` (`localStorage`). Hooks: `#trayTitle`, `#trayList`, `#trayWaBtn`, `#clearTrayBtn`, `#selectedDishesBox`, `#fDishes`, `#fillFormDishesBtn`.
- **Gallery:** `.gallery-filter[data-filter]`, `<button class="gallery-item" data-category data-caption data-full>`; lightbox `#lightbox.open`, `#lightboxImg`, `#lightboxCaption`, `#lightboxCount`, `#lbClose`, `#lbPrev`, `#lbNext` (Escape / Arrow keys).
- **FAQ:** `<details class="faq-item">` single-open accordion (first item `open` by default).
- **Enquiry form:** `<form id="enquiryForm" novalidate>` with `#fName` (min 2 chars), `#fPhone` (optional, 10–13 digits), `#fDate` (min auto-set today), `#fOccasion` (placeholder `<option value="">`), `#fGuests`, `#fDiet`, `#fArea`, `#fMsg`, `#fDishes`, `#selectedDishesBox`; error nodes `#err-fName`, `#err-fPhone`, `#err-fOccasion`; `#copyEnquiryBtn`; `#quoteDirectLink[hidden]` + `#quoteDirectAnchor.href` set before `window.open`.
- **Map:** `#mapFrame[data-map-src]` appends the Google Maps iframe when near the viewport or on `#loadMapBtn` click, then adds `.loaded` to `.map-placeholder` on iframe load.
- **Credits / misc:** `#creditsDialog` + `#openCreditsBtn` + `#closeCreditsBtn`, `#year`, `#toast.show`.

## Facts, Disclosures & Forbidden Content
Use **only** verified facts listed in `README.md` §4. Primary CTA number is always `+91 79958 95725`; `+91 96421 21535` is a BNI reference contact only (tel link, no WhatsApp push).

**Never publish or imply as fact:** per-plate rates, minimum guests, what the ₹5,000 Eventokart starting price covers, pure-veg/Jain kitchen policy, staff/crockery/decor inclusions, tasting or cancellation/advance terms, FSSAI/GST numbers, email address, max capacity, years in business, event totals; old Siripuram address / restaurant closure; unrelated Lucknow listing (`+91 94546 59988`, ₹300, Mohan Meakin Road, `@itsaarnavizag`, UENI). Defer such questions to "Request a Quote on WhatsApp".

**Never add to visible UI, metadata or docs describing the site:** `"prototype"`, `"mock"`, `"[truncated"`, or an uncompleted `#EventCate` tag.

**Photography:** all 24 `assets/images/*.jpg` are Unsplash License stock photos; keep the visible representative-photography disclosure in Gallery + footer, the 24-entry `#creditsDialog`, and `assets/images/credits.json` in sync. Do not describe stock photos as past Aarna customer events.

## Editing & QA Workflow
1. Edit only inside `royal-website\`; keep all images local (no hotlinks) and all fonts self-hosted.
2. Start local server: `python -m http.server 8737 --bind 127.0.0.1` with workdir `D:\aarna-caterings\royal-website`.
3. Static audit: `python -X utf8 "C:\Users\Meghana Joseph\AppData\Local\Temp\opencode\audit_royal.py"` (forbidden strings, IDs, anchors, JS hooks, credits).
4. Live CDP QA (29 checks): `node "C:\Users\Meghana Joseph\AppData\Local\Temp\opencode\qa_royal.mjs"` using `cdp_helper.mjs` in the same temp folder.
5. Browser path: `C:\Program Files\Google\Chrome\Application\chrome.exe`.
6. Windows PowerShell 5.1 gotcha: avoid `&&` and double-quoted `python -c "..."` with embedded quotes; write `.py` / `.mjs` helper files and run `python -X utf8 "<path>"`.

Current baseline: **29/29 live QA checks passed**, 0 console/page/network errors, 0 external asset requests, 28/28 images loaded, 0 forbidden strings.
