/* ==========================================================================
   AARNA CATERINGS · VISAKHAPATNAM — FRONTEND INTERACTIONS
   Pure vanilla JavaScript. No frameworks, no backend calls.
   All enquiries compose WhatsApp Click-to-Chat URLs or copy to clipboard.
   Works identically over file:// and any static HTTP(S) host.
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var WA_NUMBER = '917995895725';

  function buildWaUrl(message) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message || '');
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ------------------------------------------------------------------
     1. Toast Feedback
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
    }, duration || 3400);
  }

  /* ------------------------------------------------------------------
     2. Static WhatsApp CTAs (data-wa-msg)
     ------------------------------------------------------------------ */
  $all('[data-wa-msg]').forEach(function (el) {
    var msg = el.getAttribute('data-wa-msg');
    if (msg) el.setAttribute('href', buildWaUrl(msg));
  });

  /* ------------------------------------------------------------------
     3. Sticky Header, Mobile Drawer & Scrollspy
     ------------------------------------------------------------------ */
  var header = $('.site-header');
  var backToTop = $('#backToTop');

  function onScrollHeader() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (backToTop) backToTop.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var navToggle = $('#navToggle');
  var mobileMenu = $('#mobileMenu');

  function setMobileMenu(open) {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.classList.toggle('open', open);
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    $all('a', mobileMenu).forEach(function (link) {
      link.addEventListener('click', function () { setMobileMenu(false); });
    });

    document.addEventListener('click', function (e) {
      if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && e.target !== navToggle) {
        setMobileMenu(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        setMobileMenu(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 992) setMobileMenu(false);
    });
  }

  // Scrollspy across page sections
  var spyLinks = $all('.nav-link[href^="#"]');
  var spyMap = [];
  spyLinks.forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    var section = id ? document.getElementById(id) : null;
    if (section) spyMap.push({ link: link, section: section });
  });

  if ('IntersectionObserver' in window && spyMap.length) {
    var activeId = '';
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) activeId = entry.target.id;
      });
      if (activeId) {
        spyMap.forEach(function (item) {
          var match = item.section.id === activeId;
          item.link.classList.toggle('active', match);
          if (match) item.link.setAttribute('aria-current', 'location');
          else item.link.removeAttribute('aria-current');
        });
      }
    }, { rootMargin: '-25% 0px -62% 0px', threshold: 0 });

    var observedIds = {};
    spyMap.forEach(function (item) {
      if (!observedIds[item.section.id]) {
        observedIds[item.section.id] = true;
        spyObserver.observe(item.section);
      }
    });
  }

  /* ------------------------------------------------------------------
     4. Reveal on Scroll
     ------------------------------------------------------------------ */
  var revealEls = $all('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ------------------------------------------------------------------
     5. Menu Tabs + Veg/Non-Veg Filter
     ------------------------------------------------------------------ */
  var menuTabs = $all('.menu-tab');
  var menuPanels = $all('.menu-panel');
  var dietBtns = $all('.diet-btn');
  var currentDiet = 'all';

  function applyDietFilter() {
    menuPanels.forEach(function (panel) {
      $all('.menu-item', panel).forEach(function (item) {
        var d = item.getAttribute('data-diet') || 'veg';
        item.hidden = currentDiet !== 'all' && d !== currentDiet;
      });
    });
    var visibleCount = $all('.menu-item:not([hidden])').filter(function (el) {
      return el.closest('.menu-panel').classList.contains('active');
    }).length;
    var countLabel = $('#menuVisibleCount');
    if (countLabel) countLabel.textContent = String(visibleCount);
  }

  function activateMenuTab(tab, focusTab) {
    var targetId = tab.getAttribute('aria-controls');
    menuTabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute('aria-selected', selected ? 'true' : 'false');
      t.tabIndex = selected ? 0 : -1;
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
     6. Interactive "Curate Your Own Menu" Selection Tray
     ------------------------------------------------------------------ */
  var PLUS_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';

  var STORAGE_KEY = 'aarna_selected_dishes_v1';
  var selectedDishes = [];

  try {
    var saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) selectedDishes = saved.filter(function (x) { return typeof x === 'string'; });
  } catch (e) {
    selectedDishes = [];
  }

  function persistDishes() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedDishes)); } catch (e) {}
  }

  var trayList = $('#trayList');
  var trayTitle = $('#trayTitle');
  var trayWaBtn = $('#trayWaBtn');
  var clearTrayBtn = $('#clearTrayBtn');
  var selectedDishesBox = $('#selectedDishesBox');
  var fDishesInput = $('#fDishes');

  function buildTrayWaMessage() {
    if (!selectedDishes.length) {
      return 'Namaste Aarna Caterings! I would like to discuss a customized menu for my upcoming event in Visakhapatnam. Please share your menu suggestions and a quote.';
    }
    var lines = [
      'Namaste Aarna Caterings! 🙏',
      'Here are the dishes I shortlisted from your menu to customize for my event:',
      ''
    ];
    selectedDishes.forEach(function (d, i) { lines.push((i + 1) + '. ' + d); });
    lines.push('');
    lines.push('Could you please share package options and a catering quote for these dishes? Thank you!');
    return lines.join('\n');
  }

  function renderDishSelection() {
    var count = selectedDishes.length;

    $all('.menu-add-btn').forEach(function (btn) {
      var dish = btn.getAttribute('data-dish') || '';
      var isAdded = selectedDishes.indexOf(dish) !== -1;
      btn.classList.toggle('added', isAdded);
      btn.setAttribute('aria-pressed', isAdded ? 'true' : 'false');
      btn.setAttribute('aria-label', (isAdded ? 'Remove ' : 'Add ') + dish + (isAdded ? ' from' : ' to') + ' your custom menu selection');
      btn.innerHTML = isAdded ? CHECK_SVG : PLUS_SVG;
    });

    if (trayTitle) {
      trayTitle.textContent = count
        ? 'Your Curated Selection (' + count + ' dish' + (count === 1 ? '' : 'es') + ')'
        : 'Curate Your Own Feast';
    }
    if (trayList) {
      trayList.textContent = count
        ? selectedDishes.join(' · ')
        : 'Tap the + button beside any dish above to shortlist favourites — then send the list straight to our chefs on WhatsApp.';
    }
    if (trayWaBtn) trayWaBtn.setAttribute('href', buildWaUrl(buildTrayWaMessage()));
    if (clearTrayBtn) clearTrayBtn.style.display = count ? '' : 'none';

    if (selectedDishesBox) {
      selectedDishesBox.textContent = count
        ? 'Shortlisted dishes (' + count + '): ' + selectedDishes.join(', ')
        : 'No dishes shortlisted yet — optional. You can shortlist from the menu above, or simply describe what you have in mind below.';
    }
    if (fDishesInput) fDishesInput.value = selectedDishes.join(', ');
  }

  $all('.menu-add-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dish = btn.getAttribute('data-dish') || '';
      if (!dish) return;
      var idx = selectedDishes.indexOf(dish);
      if (idx === -1) {
        selectedDishes.push(dish);
        showToast('Added "' + dish + '" to your custom menu selection.');
      } else {
        selectedDishes.splice(idx, 1);
        showToast('Removed "' + dish + '" from your selection.');
      }
      persistDishes();
      renderDishSelection();
    });
  });

  if (clearTrayBtn) {
    clearTrayBtn.addEventListener('click', function () {
      selectedDishes = [];
      persistDishes();
      renderDishSelection();
      showToast('Menu selection cleared. Fresh start!');
    });
  }

  var fillFormDishesBtn = $('#fillFormDishesBtn');
  if (fillFormDishesBtn) {
    fillFormDishesBtn.addEventListener('click', function () {
      renderDishSelection();
      var contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (selectedDishes.length) {
        showToast(selectedDishes.length + ' shortlisted dish(es) attached to your enquiry form.');
      } else {
        showToast('Tip: shortlist dishes with + above, or send your enquiry directly.');
      }
      setTimeout(function () {
        var nameInput = $('#fName');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 700);
    });
  }

  renderDishSelection();

  /* ------------------------------------------------------------------
     7. Gallery Filters + Accessible Lightbox
     ------------------------------------------------------------------ */
  var galleryFilters = $all('.gallery-filter');
  var galleryItems = $all('.gallery-item');
  var visibleGalleryItems = galleryItems.slice();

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
      visibleGalleryItems = galleryItems.filter(function (i) { return !i.hidden; });
    });
  });

  var lightbox = $('#lightbox');
  var lbImg = $('#lightboxImg');
  var lbCaption = $('#lightboxCaption');
  var lbCount = $('#lightboxCount');
  var lbClose = $('#lbClose');
  var lbPrev = $('#lbPrev');
  var lbNext = $('#lbNext');
  var currentLbIndex = 0;
  var lastFocusedGalleryItem = null;

  function updateLightbox(index) {
    if (!visibleGalleryItems.length) return;
    var n = visibleGalleryItems.length;
    currentLbIndex = ((index % n) + n) % n;
    var item = visibleGalleryItems[currentLbIndex];
    var img = $('img', item);
    var caption = item.getAttribute('data-caption') || (img ? img.getAttribute('alt') : '') || '';
    var fullSrc = item.getAttribute('data-full') || (img ? img.getAttribute('src') : '');

    if (lbImg) {
      lbImg.src = fullSrc;
      lbImg.alt = img ? img.alt : caption;
    }
    if (lbCaption) lbCaption.textContent = caption;
    if (lbCount) lbCount.textContent = (currentLbIndex + 1) + ' / ' + n;
  }

  function openLightbox(item) {
    if (!lightbox) return;
    visibleGalleryItems = galleryItems.filter(function (i) { return !i.hidden; });
    var idx = visibleGalleryItems.indexOf(item);
    lastFocusedGalleryItem = item;
    updateLightbox(idx < 0 ? 0 : idx);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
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

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); updateLightbox(currentLbIndex - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); updateLightbox(currentLbIndex + 1); }
      else if (e.key === 'Tab') {
        // Simple focus trap among lightbox controls
        var focusables = $all('button, [href]', lightbox).filter(function (el) { return el.offsetParent !== null; });
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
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
     8. FAQ: Single-open behaviour for tidy accordions (optional native)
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
     9. Enquiry Form -> WhatsApp Composer + Copy to Clipboard
     ------------------------------------------------------------------ */
  var form = $('#enquiryForm');
  var directLinkBox = $('#quoteDirectLink');
  var directLinkAnchor = $('#quoteDirectAnchor');

  function setFieldError(inputId, msg) {
    var input = document.getElementById(inputId);
    var err = document.getElementById('err-' + inputId);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
  }

  function validateForm() {
    var firstInvalid = null;
    var nameEl = $('#fName');
    var phoneEl = $('#fPhone');
    var occEl = $('#fOccasion');

    var name = nameEl ? nameEl.value.trim() : '';
    if (name.length < 2) {
      setFieldError('fName', 'Please enter your name so we know who to address.');
      firstInvalid = firstInvalid || nameEl;
    } else {
      setFieldError('fName', '');
    }

    var phoneRaw = phoneEl ? phoneEl.value.trim() : '';
    if (phoneRaw) {
      var digits = phoneRaw.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 13) {
        setFieldError('fPhone', 'Please enter a valid phone number (e.g., 10-digit mobile number).');
        firstInvalid = firstInvalid || phoneEl;
      } else {
        setFieldError('fPhone', '');
      }
    } else {
      setFieldError('fPhone', '');
    }

    var occ = occEl ? occEl.value : '';
    if (!occ) {
      setFieldError('fOccasion', 'Please choose your event occasion.');
      firstInvalid = firstInvalid || occEl;
    } else {
      setFieldError('fOccasion', '');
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
      'Namaste Aarna Caterings! 🙏',
      'I would like to request a catering quote for my event.',
      ''
    ];
    lines.push('• Name: ' + name);
    if (phone) lines.push('• Phone: ' + phone);
    lines.push('• Occasion: ' + occ);
    lines.push('• Event Date: ' + (prettyDate || 'Flexible / to be decided'));
    lines.push('• Estimated Guests: ' + (guests || 'To be confirmed'));
    lines.push('• Meal Preference: ' + (diet || 'Customizable'));
    lines.push('• Venue / Area: ' + (area || 'Visakhapatnam (to confirm)'));
    if (dishes.length) {
      lines.push('• Dishes Interested In: ' + dishes.join(', '));
    }
    if (msg) lines.push('• Special Notes: ' + msg);

    lines.push('');
    lines.push('Please share availability and a customized package for us. Dhanyavaad!');
    return lines.join('\n');
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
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

  if (form) {
    // Prevent past dates in date picker (local timezone-safe format)
    var dateInput = $('#fDate');
    if (dateInput) {
      var now = new Date();
      var tzOffset = now.getTimezoneOffset() * 60000;
      var localIso = new Date(now.getTime() - tzOffset).toISOString().split('T')[0];
      dateInput.min = localIso;
    }

    ['fName', 'fPhone', 'fOccasion'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', function () {
          if (el.getAttribute('aria-invalid') === 'true') setFieldError(id, '');
        });
        el.addEventListener('change', function () {
          if (el.getAttribute('aria-invalid') === 'true') setFieldError(id, '');
        });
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
        directLinkBox.hidden = false;
      }

      var win = window.open(url, '_blank', 'noopener');
      if (!win) {
        // Popup blocker fallback: navigate a clickable confirmation in same tab or ask user
        showToast('Tap the green "Open WhatsApp Chat Now" link below to send your quote.');
      } else {
        showToast('Opening WhatsApp with your catering quote details…');
      }
    });

    var copyBtn = $('#copyEnquiryBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!validateForm()) {
          showToast('Please enter your name and occasion first, then copy your enquiry.');
          return;
        }
        var message = buildEnquiryMessage();
        copyTextToClipboard(message).then(function (ok) {
          if (ok) {
            showToast('Enquiry copied! Paste it in WhatsApp or an Instagram DM to @aarnacateringsvizag.', 4800);
          } else {
            showToast('Copy was blocked by the browser — please use WhatsApp or Call directly.', 4800);
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     10. Lazy Google Map Embed (loads when section approaches viewport)
     ------------------------------------------------------------------ */
  var mapFrame = $('#mapFrame');
  if (mapFrame) {
    var mapLoaded = false;
    var loadMap = function () {
      if (mapLoaded) return;
      mapLoaded = true;
      var src = mapFrame.getAttribute('data-map-src');
      if (!src) return;
      var iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.loading = 'lazy';
      iframe.title = 'Google Maps location of Aarna Caterings, SS Boys Hostel, MVP Sector 12, Visakhapatnam';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      iframe.addEventListener('load', function () {
        var ph = $('.map-placeholder', mapFrame);
        if (ph) ph.classList.add('loaded');
      });
      mapFrame.appendChild(iframe);
    };

    if ('IntersectionObserver' in window) {
      var mapObs = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            loadMap();
            obs.disconnect();
          }
        });
      }, { rootMargin: '250px' });
      mapObs.observe(mapFrame);
    } else {
      loadMap();
    }

    var manualMapBtn = $('#loadMapBtn');
    if (manualMapBtn) manualMapBtn.addEventListener('click', loadMap);
  }

  /* ------------------------------------------------------------------
     11. Footer Year
     ------------------------------------------------------------------ */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------
     12. Photography Credits Dialog (native <dialog>)
     ------------------------------------------------------------------ */
  var creditsDialog = $('#creditsDialog');
  var openCreditsBtn = $('#openCreditsBtn');
  var closeCreditsBtn = $('#closeCreditsBtn');
  if (creditsDialog && openCreditsBtn) {
    openCreditsBtn.addEventListener('click', function () {
      if (typeof creditsDialog.showModal === 'function') creditsDialog.showModal();
      else creditsDialog.setAttribute('open', '');
    });
    if (closeCreditsBtn) {
      closeCreditsBtn.addEventListener('click', function () {
        if (typeof creditsDialog.close === 'function') creditsDialog.close();
        else creditsDialog.removeAttribute('open');
      });
    }
    creditsDialog.addEventListener('click', function (e) {
      if (e.target === creditsDialog) {
        if (typeof creditsDialog.close === 'function') creditsDialog.close();
        else creditsDialog.removeAttribute('open');
      }
    });
  }
})();
