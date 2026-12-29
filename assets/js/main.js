/* ==========================================================================
   AARNA CATERINGS · VISAKHAPATNAM — FRONTEND INTERACTIONS
   Pure vanilla JavaScript. No frameworks, no build step, no backend calls.
   Enquiries compose WhatsApp Click-to-Chat URLs or copy to clipboard.
   All contact links are centralised in SITE_CONFIG below — edit there first.
   Works over file:// and any static HTTP(S) host.
   ========================================================================== */

window.SITE_CONFIG = {
  businessName: 'Aarna Caterings',
  city: 'Visakhapatnam',
  locality: 'MVP Sector 12, MVP Colony',
  phoneDisplay: '+91 79958 95725',
  phoneTel: '+917995895725',
  whatsappNumber: '917995895725',
  bniPhoneDisplay: '+91 96421 21535',
  bniPhoneTel: '+919642121535',
  bniLabel: 'BNI Member Listing — Mahesh Kumar Karri',
  instagramHandle: '@aarnacateringsvizag',
  instagramUrl: 'https://www.instagram.com/aarnacateringsvizag/',
  mapsShortUrl: 'https://maps.app.goo.gl/jb4iBdzortMgtFpN8',
  mapsCidUrl: 'https://maps.google.com/?cid=16060861945206498274',
  mapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=17.7370751,83.3378311',
  mapsEmbedUrl: 'https://www.google.com/maps?q=17.7370751,83.3378311&output=embed',
  eventokartVendorUrl: 'https://www.eventokart.com/vendors/cmy2uplc6000213i0osnqlyja',
  eventokartListingUrl: 'https://www.eventokart.com/listings/cmy2uq5rj000913i0cvl99xte',
  eventokartVendorId: 'EKV-10581',
  eventokartListingId: 'EKL-10584',
  enquiryHours: 'Monday–Sunday, 7:00 AM – 9:00 PM',
  address: 'SS Boys Hostel, MVP Sector 12, Sector 12, MVP Colony, Visakhapatnam, Andhra Pradesh 530017, India',
  plusCode: 'P8PQ+R4 Visakhapatnam',
  defaultWaMessage: 'Namaste Aarna Caterings! I am planning an event in Visakhapatnam and would like to discuss catering options and request a quote.'
};

(function () {
  'use strict';

  var CFG = window.SITE_CONFIG;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  function hasOwn(obj, key) { return Object.hasOwn(obj, key); }

  function buildWaUrl(message) {
    var text = message || CFG.defaultWaMessage;
    return 'https://wa.me/' + CFG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  function lockBodyScroll() {
    document.body.style.overflow = 'hidden';
  }

  function unlockBodyScrollIfClear() {
    var anyOpen =
      (drawer && drawer.classList.contains('open')) ||
      (lightbox && lightbox.classList.contains('open')) ||
      (creditsModal && creditsModal.classList.contains('open'));
    if (!anyOpen) document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------
     1. Toast Feedback (aria-live polite)
     ------------------------------------------------------------------ */
  var toastEl = $('#toast');
  var toastTimer = null;
  function showToast(message, duration) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, duration || 3800);
  }

  /* ------------------------------------------------------------------
     2. Centralised Config Bindings & Static WhatsApp Links
     ------------------------------------------------------------------ */
  var HREF_MAP = {
    tel: 'tel:' + CFG.phoneTel,
    telBni: 'tel:' + CFG.bniPhoneTel,
    whatsapp: buildWaUrl(),
    instagram: CFG.instagramUrl,
    maps: CFG.mapsShortUrl,
    mapsCid: CFG.mapsCidUrl,
    mapsDirections: CFG.mapsDirectionsUrl,
    eventokartListing: CFG.eventokartListingUrl,
    eventokartVendor: CFG.eventokartVendorUrl
  };

  $all('[data-bind-href]').forEach(function (el) {
    var key = el.getAttribute('data-bind-href');
    if (key && hasOwn(HREF_MAP, key)) el.setAttribute('href', HREF_MAP[key]);
  });

  $all('[data-bind-text]').forEach(function (el) {
    var key = el.getAttribute('data-bind-text');
    if (key && hasOwn(CFG, key)) el.textContent = CFG[key];
  });

  $all('[data-wa-msg]').forEach(function (el) {
    var msg = el.getAttribute('data-wa-msg');
    if (msg) el.setAttribute('href', buildWaUrl(msg));
  });

  // Note: declare overlay refs before scroll/resize handlers run.
  var header = $('#siteHeader');
  var navToggle = $('#navToggle');
  var drawer = $('#mobileDrawer');
  var drawerBackdrop = $('#drawerBackdrop');
  var drawerClose = $('#drawerClose');
  var lightbox = $('#lightbox');
  var creditsModal = $('#creditsModal');

  /* ------------------------------------------------------------------
     3. Sticky Header, Mobile Drawer & Scrollspy
     ------------------------------------------------------------------ */
  function onScrollHeader() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    if (header) header.classList.toggle('scrolled', y > 20);
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  function isDrawerOpen() { return !!(drawer && drawer.classList.contains('open')); }

  function setDrawer(open, restoreFocus) {
    if (!drawer || !navToggle) return;
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (drawerBackdrop) drawerBackdrop.classList.toggle('open', open);
    if (open) {
      lockBodyScroll();
      setTimeout(function () {
        if (drawerClose) drawerClose.focus();
      }, 60);
    } else {
      unlockBodyScrollIfClear();
      if (restoreFocus !== false && navToggle.offsetParent !== null) navToggle.focus();
    }
  }

  if (navToggle && drawer) {
    navToggle.addEventListener('click', function () { setDrawer(!isDrawerOpen()); });
    if (drawerClose) drawerClose.addEventListener('click', function () { setDrawer(false); });
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', function () { setDrawer(false, false); });

    $all('a', drawer).forEach(function (link) {
      link.addEventListener('click', function () {
        // Occasion preselect links handle their own focus/scroll
        if (!link.hasAttribute('data-select-occasion')) setDrawer(false, false);
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1180 && isDrawerOpen()) setDrawer(false, false);
    });
  }

  // Scrollspy for desktop nav
  var spyLinks = $all('.site-nav .nav-link[href^="#"]');
  var spyMap = [];
  spyLinks.forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    var sec = id ? document.getElementById(id) : null;
    if (sec) spyMap.push({ link: link, section: sec });
  });

  if ('IntersectionObserver' in window && spyMap.length) {
    var currentSpyId = '';
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) currentSpyId = entry.target.id;
      });
      if (currentSpyId) {
        spyMap.forEach(function (item) {
          var active = item.section.id === currentSpyId;
          item.link.classList.toggle('active', active);
          if (active) item.link.setAttribute('aria-current', 'location');
          else item.link.removeAttribute('aria-current');
        });
      }
    }, { rootMargin: '-22% 0px -62% 0px', threshold: 0 });

    var seen = {};
    spyMap.forEach(function (item) {
      if (!seen[item.section.id]) {
        seen[item.section.id] = true;
        spyObserver.observe(item.section);
      }
    });
  }

  /* ------------------------------------------------------------------
     4. Reveal on Scroll (with safety fallback for older engines)
     ------------------------------------------------------------------ */
  var revealEls = $all('.reveal');
  function revealVisibleNow() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(function (el) {
      if (el.classList.contains('in-view')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < vh - 24 && rect.bottom > 0) el.classList.add('in-view');
    });
  }

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }
  window.addEventListener('scroll', revealVisibleNow, { passive: true });
  revealVisibleNow();

  /* ------------------------------------------------------------------
     5. Menu Tabs + Veg / Non-Veg Dietary Filter
     ------------------------------------------------------------------ */
  var menuTabs = $all('.menu-tab');
  var menuPanels = $all('.menu-panel');
  var dietBtns = $all('.diet-btn');
  var currentDiet = 'all';
  var menuCountEl = $('#menuCount');

  function applyDietFilter() {
    var activePanel = menuPanels.find(function (p) { return p.classList.contains('active') && !p.hidden; }) || menuPanels[0];
    var visibleInActive = 0;

    menuPanels.forEach(function (panel) {
      var panelVisible = 0;
      $all('.menu-item', panel).forEach(function (item) {
        var d = item.getAttribute('data-diet') || 'veg';
        var show = currentDiet === 'all' || d === currentDiet;
        item.hidden = !show;
        if (show) panelVisible++;
      });
      var emptyMsg = $('.menu-empty', panel);
      if (emptyMsg) emptyMsg.hidden = panelVisible > 0;
      if (panel === activePanel) visibleInActive = panelVisible;
    });

    if (menuCountEl) menuCountEl.textContent = String(visibleInActive);
  }

  function activateMenuTab(tab, focusTab) {
    var targetId = tab.getAttribute('aria-controls');
    menuTabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute('aria-selected', selected ? 'true' : 'false');
      t.tabIndex = selected ? 0 : -1;
      t.classList.toggle('active', selected);
    });
    menuPanels.forEach(function (panel) {
      var active = panel.id === targetId;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    applyDietFilter();
    if (focusTab) tab.focus();
  }

  menuTabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () { activateMenuTab(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % menuTabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + menuTabs.length) % menuTabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = menuTabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        activateMenuTab(menuTabs[nextIdx], true);
      }
    });
  });

  dietBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentDiet = btn.getAttribute('data-diet') || 'all';
      dietBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      applyDietFilter();
    });
  });

  applyDietFilter();

  /* ------------------------------------------------------------------
     6. Curate-Your-Own-Menu Shortlist Tray (localStorage persisted)
     ------------------------------------------------------------------ */
  var STORAGE_KEY = 'aarna_selected_dishes_v1';
  var selectedDishes = [];

  try {
    var savedRaw = window.localStorage.getItem(STORAGE_KEY);
    var parsed = savedRaw ? JSON.parse(savedRaw) : [];
    if (Array.isArray(parsed)) {
      selectedDishes = parsed.filter(function (x) { return typeof x === 'string' && x.trim(); });
    }
  } catch (e) {
    selectedDishes = [];
  }

  function persistDishes() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedDishes)); } catch (e) {}
  }

  var trayTitle = $('#trayTitle');
  var trayCount = $('#trayCount');
  var trayList = $('#trayList');
  var trayWaBtn = $('#trayWaBtn');
  var clearTrayBtn = $('#clearTrayBtn');
  var fillFormDishesBtn = $('#fillFormDishesBtn');
  var selectedDishesBox = $('#selectedDishesBox');
  var fDishesInput = $('#fDishes');

  function buildTrayWaMessage() {
    if (!selectedDishes.length) {
      return 'Namaste Aarna Caterings! I would like to discuss a customized menu for my upcoming event in Visakhapatnam. Please share your menu suggestions and a catering quote.';
    }
    var lines = [
      'Namaste Aarna Caterings!',
      'Here are the dishes I shortlisted from your website to customize for my event:',
      ''
    ];
    selectedDishes.forEach(function (d, i) { lines.push((i + 1) + '. ' + d); });
    lines.push('');
    lines.push('Could you please share availability, menu suggestions and a catering quote for these dishes? Thank you!');
    return lines.join('\n');
  }

  function toggleDish(dish) {
    var idx = selectedDishes.indexOf(dish);
    if (idx === -1) {
      selectedDishes.push(dish);
      showToast('Added "' + dish + '" to your shortlist.');
    } else {
      selectedDishes.splice(idx, 1);
      showToast('Removed "' + dish + '" from your shortlist.');
    }
    persistDishes();
    renderDishSelection();
  }

  function renderDishSelection() {
    var count = selectedDishes.length;

    $all('.menu-add-btn').forEach(function (btn) {
      var dish = btn.getAttribute('data-dish') || '';
      var isAdded = selectedDishes.indexOf(dish) !== -1;
      btn.classList.toggle('added', isAdded);
      btn.setAttribute('aria-pressed', isAdded ? 'true' : 'false');
      btn.setAttribute('aria-label', (isAdded ? 'Remove ' : 'Shortlist ') + dish + (isAdded ? ' from' : ' to') + ' your menu shortlist');
      var iconEl = $('.add-icon', btn);
      var labelEl = $('.add-label', btn);
      if (iconEl) iconEl.textContent = isAdded ? '✓' : '+';
      if (labelEl) labelEl.textContent = isAdded ? 'Added' : 'Shortlist';
      var card = btn.closest('.menu-item');
      if (card) card.classList.toggle('is-added', isAdded);
    });

    if (trayTitle) trayTitle.textContent = count ? 'Your Curated Menu Selection' : 'Curate Your Own Feast';
    if (trayCount) {
      trayCount.textContent = String(count);
      trayCount.hidden = count === 0;
    }

    if (trayList) {
      while (trayList.firstChild) trayList.removeChild(trayList.firstChild);
      if (!count) {
        var p = document.createElement('p');
        p.className = 'tray-empty-text';
        p.textContent = 'Tap "Shortlist" beside any dish above to build your custom menu — then send the list straight to our team on WhatsApp.';
        trayList.appendChild(p);
      } else {
        selectedDishes.forEach(function (dish) {
          var chip = document.createElement('span');
          chip.className = 'tray-chip';
          var label = document.createElement('span');
          label.textContent = dish;
          var rm = document.createElement('button');
          rm.type = 'button';
          rm.className = 'tray-chip-remove';
          rm.setAttribute('aria-label', 'Remove ' + dish + ' from shortlist');
          rm.textContent = '×';
          rm.addEventListener('click', function () { toggleDish(dish); });
          chip.appendChild(label);
          chip.appendChild(rm);
          trayList.appendChild(chip);
        });
      }
    }

    if (trayWaBtn) trayWaBtn.setAttribute('href', buildWaUrl(buildTrayWaMessage()));
    if (clearTrayBtn) clearTrayBtn.hidden = count === 0;

    if (selectedDishesBox) {
      selectedDishesBox.textContent = count
        ? 'Your shortlisted dishes (' + count + '): ' + selectedDishes.join(', ')
        : 'No dishes shortlisted yet (optional) — shortlist favourites with "Shortlist" in the menu above, or simply describe your preferences below.';
    }
    if (fDishesInput) fDishesInput.value = selectedDishes.join(', ');
  }

  $all('.menu-add-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dish = btn.getAttribute('data-dish') || '';
      if (dish) toggleDish(dish);
    });
  });

  if (clearTrayBtn) {
    clearTrayBtn.addEventListener('click', function () {
      selectedDishes = [];
      persistDishes();
      renderDishSelection();
      showToast('Menu shortlist cleared.');
    });
  }

  if (fillFormDishesBtn) {
    fillFormDishesBtn.addEventListener('click', function () {
      renderDishSelection();
      var contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(countToastText());
      setTimeout(function () {
        var nameInput = $('#fName');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 650);
    });
  }

  function countToastText() {
    return selectedDishes.length
      ? selectedDishes.length + ' shortlisted dish(es) attached to your enquiry form.'
      : 'Tip: you can shortlist dishes with "Shortlist" above, or send your enquiry directly.';
  }

  renderDishSelection();

  // Occasion pre-selection links/buttons (occasion cards & footer links)
  $all('[data-select-occasion]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      var occ = el.getAttribute('data-select-occasion') || '';
      var sel = $('#fOccasion');
      if (sel && occ) {
        var matched = $all('option', sel).some(function (opt) {
          if (opt.value === occ) { sel.value = occ; return true; }
          return false;
        });
        if (!matched) {
          $all('option', sel).forEach(function (opt) {
            if (opt.value && occ.toLowerCase().indexOf(opt.value.toLowerCase()) === 0) sel.value = opt.value;
          });
        }
        sel.setAttribute('aria-invalid', 'false');
        var err = $('#err-fOccasion');
        if (err) err.textContent = '';
      }
      if (el.tagName === 'A' || e) e.preventDefault();
      if (isDrawerOpen()) setDrawer(false, false);
      var contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (occ) showToast('Occasion selected: ' + occ + '. Fill in your details to request a quote.');
      setTimeout(function () {
        var nameInput = $('#fName');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 650);
    });
  });

  /* ------------------------------------------------------------------
     7. Gallery Filters + Accessible Lightbox (keyboard & touch)
     ------------------------------------------------------------------ */
  var galleryFilters = $all('.gallery-filter');
  var galleryItems = $all('.gallery-item');
  var galleryCountEl = $('#galleryCount');
  var visibleGalleryItems = galleryItems.slice();

  function refreshVisibleGallery() {
    visibleGalleryItems = galleryItems.filter(function (i) { return !i.hidden; });
    if (galleryCountEl) galleryCountEl.textContent = String(visibleGalleryItems.length);
  }

  galleryFilters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter') || 'all';
      galleryFilters.forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      galleryItems.forEach(function (item) {
        var cat = item.getAttribute('data-category') || '';
        item.hidden = filter !== 'all' && cat !== filter;
      });
      refreshVisibleGallery();
    });
  });

  var lbImg = $('#lightboxImg');
  var lbCaption = $('#lightboxCaption');
  var lbCredit = $('#lightboxCredit');
  var lbCount = $('#lightboxCount');
  var lbClose = $('#lbClose');
  var lbPrev = $('#lbPrev');
  var lbNext = $('#lbNext');
  var currentLbIndex = 0;
  var lastFocusedGalleryItem = null;

  function updateLightbox(index) {
    if (!visibleGalleryItems.length || !lbImg) return;
    var n = visibleGalleryItems.length;
    currentLbIndex = ((index % n) + n) % n;
    var item = visibleGalleryItems[currentLbIndex];
    var img = $('img', item);
    var caption = item.getAttribute('data-caption') || (img ? img.getAttribute('alt') : '') || '';
    var credit = item.getAttribute('data-credit') || '';
    var fullSrc = item.getAttribute('data-full') || (img ? img.getAttribute('src') : '');

    lbImg.src = fullSrc;
    lbImg.alt = img ? img.getAttribute('alt') || caption : caption;
    if (lbCaption) lbCaption.textContent = caption;
    if (lbCredit) lbCredit.textContent = credit ? credit + ' · Representative imagery (Unsplash License)' : 'Representative imagery · Unsplash License';
    if (lbCount) lbCount.textContent = (currentLbIndex + 1) + ' / ' + n;
  }

  function isLightboxOpen() { return !!(lightbox && lightbox.classList.contains('open')); }

  function openLightbox(item) {
    if (!lightbox) return;
    refreshVisibleGallery();
    var idx = visibleGalleryItems.indexOf(item);
    lastFocusedGalleryItem = item;
    updateLightbox(idx < 0 ? 0 : idx);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    lockBodyScroll();
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!isLightboxOpen()) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    unlockBodyScrollIfClear();
    if (lastFocusedGalleryItem) lastFocusedGalleryItem.focus();
  }

  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () { openLightbox(item); });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', function () { updateLightbox(currentLbIndex - 1); });
  if (lbNext) lbNext.addEventListener('click', function () { updateLightbox(currentLbIndex + 1); });

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    var touchStartX = 0;
    lightbox.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        if (dx < 0) updateLightbox(currentLbIndex + 1);
        else updateLightbox(currentLbIndex - 1);
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
     8. Photography Credits Modal
     ------------------------------------------------------------------ */
  var creditsClose = $('#creditsClose');
  var lastCreditsTrigger = null;

  function isCreditsOpen() { return !!(creditsModal && creditsModal.classList.contains('open')); }

  function openCreditsModal(trigger) {
    if (!creditsModal) return;
    lastCreditsTrigger = trigger || document.activeElement;
    creditsModal.classList.add('open');
    creditsModal.setAttribute('aria-hidden', 'false');
    lockBodyScroll();
    if (creditsClose) creditsClose.focus();
  }

  function closeCreditsModal() {
    if (!isCreditsOpen()) return;
    creditsModal.classList.remove('open');
    creditsModal.setAttribute('aria-hidden', 'true');
    unlockBodyScrollIfClear();
    if (lastCreditsTrigger && lastCreditsTrigger.focus) lastCreditsTrigger.focus();
  }

  $all('.open-credits-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { openCreditsModal(btn); });
  });
  if (creditsClose) creditsClose.addEventListener('click', closeCreditsModal);
  if (creditsModal) {
    creditsModal.addEventListener('click', function (e) {
      if (e.target === creditsModal) closeCreditsModal();
    });
  }

  /* ------------------------------------------------------------------
     9. Focus Trap Helper + Unified Keyboard Handling
     ------------------------------------------------------------------ */
  function getFocusable(container) {
    if (!container) return [];
    return $all('a[href], button:not([disabled]), input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetParent !== null && !el.hidden; });
  }

  function trapTab(container, e) {
    var focusables = getFocusable(container);
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = document.activeElement;
    if (e.shiftKey && (active === first || !container.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !container.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  }

  document.addEventListener('keydown', function (e) {
    if (isLightboxOpen()) {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); updateLightbox(currentLbIndex - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); updateLightbox(currentLbIndex + 1); }
      else if (e.key === 'Tab') { trapTab(lightbox, e); }
      return;
    }
    if (isCreditsOpen()) {
      if (e.key === 'Escape') { e.preventDefault(); closeCreditsModal(); }
      else if (e.key === 'Tab') { trapTab(creditsModal, e); }
      return;
    }
    if (isDrawerOpen()) {
      if (e.key === 'Escape') { e.preventDefault(); setDrawer(false); }
      else if (e.key === 'Tab') { trapTab(drawer, e); }
    }
  });

  /* ------------------------------------------------------------------
     10. FAQ Accordion — single-open behaviour on native <details>
     ------------------------------------------------------------------ */
  var faqItems = $all('.faq-item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      }
    });
  });

  /* ------------------------------------------------------------------
     11. Enquiry Form -> WhatsApp Composer + Copy to Clipboard
     ------------------------------------------------------------------ */
  var form = $('#enquiryForm');
  var directLinkBox = $('#quoteDirectLink');
  var directLinkAnchor = $('#quoteDirectAnchor');
  var previewTextEl = $('#quotePreviewText');

  function setFieldError(inputId, msg) {
    var input = document.getElementById(inputId);
    var err = document.getElementById('err-' + inputId);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
  }

  function localIsoDate() {
    var now = new Date();
    var tzOffset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - tzOffset).toISOString().split('T')[0];
  }

  function validateForm() {
    var firstInvalid = null;
    function markInvalid(id) {
      if (!firstInvalid) firstInvalid = document.getElementById(id);
    }

    var nameEl = $('#fName');
    var name = nameEl ? nameEl.value.trim() : '';
    if (name.length < 2) {
      setFieldError('fName', 'Please enter your name (at least 2 characters).');
      markInvalid('fName');
    } else {
      setFieldError('fName', '');
    }

    var phoneEl = $('#fPhone');
    var phoneRaw = phoneEl ? phoneEl.value.trim() : '';
    var digits = phoneRaw.replace(/\D/g, '');
    if (!phoneRaw) {
      setFieldError('fPhone', 'Please enter a contact phone number for your quote.');
      markInvalid('fPhone');
    } else if (digits.length < 10 || digits.length > 13) {
      setFieldError('fPhone', 'Please enter a valid 10-digit mobile number (with or without +91).');
      markInvalid('fPhone');
    } else {
      setFieldError('fPhone', '');
    }

    var occEl = $('#fOccasion');
    var occ = occEl ? occEl.value : '';
    if (!occ) {
      setFieldError('fOccasion', 'Please choose your event occasion.');
      markInvalid('fOccasion');
    } else {
      setFieldError('fOccasion', '');
    }

    var dateEl = $('#fDate');
    var dateVal = dateEl ? dateEl.value : '';
    if (dateVal && dateEl && dateEl.min && dateVal < dateEl.min) {
      setFieldError('fDate', 'Please choose today or a future date.');
      markInvalid('fDate');
    } else {
      setFieldError('fDate', '');
    }

    var guestsEl = $('#fGuests');
    var guestsVal = guestsEl ? guestsEl.value.trim() : '';
    if (guestsVal && (isNaN(Number(guestsVal)) || Number(guestsVal) < 1 || Number(guestsVal) > 100000)) {
      setFieldError('fGuests', 'Please enter a guest count between 1 and 100,000.');
      markInvalid('fGuests');
    } else {
      setFieldError('fGuests', '');
    }

    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  function buildEnquiryMessage() {
    var val = function (id) {
      var el = document.getElementById(id);
      return el ? el.value.trim() : '';
    };
    var name = val('fName');
    var phone = val('fPhone');
    var date = val('fDate');
    var occ = val('fOccasion');
    var guests = val('fGuests');
    var diet = val('fDiet');
    var area = val('fArea');
    var msg = val('fMsg');
    var dishes = selectedDishes.slice();

    var prettyDate = date;
    if (date) {
      var parts = date.split('-');
      if (parts.length === 3) prettyDate = parts[2] + '/' + parts[1] + '/' + parts[0];
    }

    var lines = [
      'Namaste Aarna Caterings!',
      'I would like to request a catering quote for my event.',
      ''
    ];
    lines.push('• Name: ' + name);
    lines.push('• Phone: ' + phone);
    lines.push('• Occasion: ' + occ);
    lines.push('• Event Date: ' + (prettyDate || 'Flexible / to be decided'));
    lines.push('• Estimated Guests: ' + (guests || 'To be confirmed'));
    lines.push('• Meal Preference: ' + (diet || 'Customizable'));
    lines.push('• Venue / Area: ' + (area || 'Visakhapatnam (to confirm)'));
    if (dishes.length) lines.push('• Dishes Shortlisted: ' + dishes.join(', '));
    if (msg) lines.push('• Special Notes: ' + msg);

    lines.push('');
    lines.push('Please share availability and a customized package quote for us. Dhanyavaad!');
    return lines.join('\n');
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) {
      return false;
    }
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  if (form) {
    var dateInput = $('#fDate');
    if (dateInput) dateInput.min = localIsoDate();

    ['fName', 'fPhone', 'fOccasion', 'fDate', 'fGuests'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        var clear = function () {
          if (el.getAttribute('aria-invalid') === 'true') setFieldError(id, '');
        };
        el.addEventListener('input', clear);
        el.addEventListener('change', clear);
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm()) {
        showToast('Please fill in the highlighted details above.');
        return;
      }
      var message = buildEnquiryMessage();
      var url = buildWaUrl(message);

      if (directLinkBox && directLinkAnchor) {
        directLinkAnchor.href = url;
        if (previewTextEl) previewTextEl.textContent = message;
        directLinkBox.hidden = false;
      }

      var win = null;
      try {
        win = window.open(url, '_blank', 'noopener');
      } catch (err) {
        win = null;
      }

      if (win) {
        showToast('WhatsApp opened with your quote details. Your booking is confirmed only once our team responds.', 5200);
      } else {
        showToast('Tap "Open WhatsApp Chat Now" in the box below to send your quote to our team.', 5600);
      }
    });

    var copyBtn = $('#copyEnquiryBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!validateForm()) {
          showToast('Please fill in the highlighted details first, then copy your enquiry.');
          return;
        }
        var message = buildEnquiryMessage();
        if (previewTextEl) previewTextEl.textContent = message;
        copyTextToClipboard(message).then(function (ok) {
          if (ok) {
            showToast('Enquiry copied! Paste it into WhatsApp (' + CFG.phoneDisplay + ') or Instagram DM ' + CFG.instagramHandle + '. Booking is confirmed only after our team replies.', 5800);
          } else {
            showToast('Browser blocked automatic copy — please tap "Send Quote on WhatsApp" or call ' + CFG.phoneDisplay + '.', 5200);
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     12. Lazy Google Map Embed (IntersectionObserver + manual button)
     ------------------------------------------------------------------ */
  var mapFrame = $('#mapFrame');
  if (mapFrame) {
    var mapLoaded = false;
    var mapPlaceholder = $('.map-placeholder', mapFrame);
    var loadMap = function () {
      if (mapLoaded) return;
      mapLoaded = true;
      var src = mapFrame.getAttribute('data-map-src') || CFG.mapsEmbedUrl;
      var iframe = document.createElement('iframe');
      iframe.loading = 'lazy';
      iframe.title = 'Google Maps location of Aarna Caterings, SS Boys Hostel, MVP Sector 12, Visakhapatnam';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      var markedLoaded = false;
      var markDone = function () {
        if (markedLoaded) return;
        markedLoaded = true;
        if (mapPlaceholder) mapPlaceholder.classList.add('is-loaded');
      };
      iframe.addEventListener('load', markDone);
      iframe.src = src;
      mapFrame.appendChild(iframe);
      // Safety fallback so users are never stuck staring at the placeholder
      setTimeout(markDone, 12000);
    };

    var manualMapBtn = $('#loadMapBtn');
    if (manualMapBtn) manualMapBtn.addEventListener('click', loadMap);

    if ('IntersectionObserver' in window) {
      var mapObs = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            loadMap();
            obs.disconnect();
          }
        });
      }, { rootMargin: '200px' });
      mapObs.observe(mapFrame);
    } else {
      loadMap();
    }
  }

  /* ------------------------------------------------------------------
     13. Footer Year
     ------------------------------------------------------------------ */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
