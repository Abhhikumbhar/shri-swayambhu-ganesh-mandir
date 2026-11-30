// श्री क्षेत्र स्वयंभू गणेश मंदिर — साईट स्क्रिप्ट
document.addEventListener('DOMContentLoaded', function () {

  /* Mobile nav toggle */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  /* Scroll reveal */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Lightbox for gallery with slide navigation */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCap = document.getElementById('lightbox-caption');
  var lbClose = document.querySelector('.lightbox-close');
  var lbPrev = document.getElementById('lbPrevBtn');
  var lbNext = document.getElementById('lbNextBtn');
  var currentLbIdx = 0;

  function showLightboxSlide(idx) {
    if (!lightbox || !lightboxImg || !window._galleryData || !window._galleryData.length) return;
    if (idx < 0) idx = window._galleryData.length - 1;
    if (idx >= window._galleryData.length) idx = 0;
    currentLbIdx = idx;
    var photo = window._galleryData[idx];
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.alt;
    if (lightboxCap) lightboxCap.textContent = photo.caption;
  }

  function openLightbox(idx) {
    if (!lightbox) return;
    showLightboxSlide(idx);
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', function (e) { e.stopPropagation(); showLightboxSlide(currentLbIdx - 1); });
  if (lbNext) lbNext.addEventListener('click', function (e) { e.stopPropagation(); showLightboxSlide(currentLbIdx + 1); });
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (lightbox && lightbox.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightboxSlide(currentLbIdx - 1);
      if (e.key === 'ArrowRight') showLightboxSlide(currentLbIdx + 1);
    }
  });

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-a').style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove('open');
        a.style.maxHeight = null;
      } else {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* Back to top */
  var toTop = document.querySelector('.to-top');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      toTop.classList.add('show');
    } else {
      toTop.classList.remove('show');
    }
    var header = document.querySelector('.site-header');
    if (header) {
      header.style.boxShadow = window.scrollY > 10 ? '0 10px 30px -18px rgba(0,0,0,.6)' : 'none';
    }
  });
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Active nav link highlight on scroll (only if hash links exist) */
  var sections = document.querySelectorAll('main section[id]');
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if (navAnchors.length > 0 && sections.length && 'IntersectionObserver' in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var id = entry.target.getAttribute('id');
        var link = document.querySelector('.nav-links a[href="#' + id + '"]');
        if (!link) return;
        if (entry.isIntersecting) {
          navAnchors.forEach(function (a) { a.style.color = ''; });
          link.style.color = '#E9C766';
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach(function (s) { navIo.observe(s); });
  }

  /* =========================================================
     ऑनलाईन सेवा, UPI स्कॅनर व डिजिटल पावती (Online Pavti)
     ========================================================= */
  var TEMPLE_UPI = {
    whatsappNumber: '919850888184'
  };

  var sevaTypeEl = document.getElementById('seva-type');
  var sevaAmountEl = document.getElementById('seva-amount');
  var devoteeNameEl = document.getElementById('devotee-name');
  var devoteePhoneEl = document.getElementById('devotee-phone');
  var devoteeCityEl = document.getElementById('devotee-city');
  var poojaDateEl = document.getElementById('pooja-date');
  var devoteeGotraEl = document.getElementById('devotee-gotra');
  var devoteeNoteEl = document.getElementById('devotee-note');
  var upiUtrEl = document.getElementById('upi-utr');
  var qrAmountDisplay = document.getElementById('qr-amount-display');
  var sevaError = document.getElementById('seva-error');
  var pavtiResult = document.getElementById('pavti-result');

  function renderUpiQr() {
    if (!sevaAmountEl) return;
    var amt = Math.max(1, parseInt(sevaAmountEl.value, 10) || 101);
    if (qrAmountDisplay) qrAmountDisplay.textContent = '₹' + amt;
  }

  function syncChipActive(amt) {
    document.querySelectorAll('.amt-chip').forEach(function (chip) {
      chip.classList.toggle('active', String(chip.getAttribute('data-amt')) === String(amt));
    });
  }

  if (sevaTypeEl && sevaAmountEl) {
    renderUpiQr();
    syncChipActive(sevaAmountEl.value);

    sevaTypeEl.addEventListener('change', renderUpiQr);
    sevaAmountEl.addEventListener('input', function () {
      syncChipActive(sevaAmountEl.value);
      renderUpiQr();
    });

    document.querySelectorAll('.amt-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var val = chip.getAttribute('data-amt');
        sevaAmountEl.value = val;
        syncChipActive(val);
        renderUpiQr();
      });
    });

    document.querySelectorAll('.select-seva-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.seva-card').forEach(function (c) { c.classList.remove('is-selected'); });
        var parentCard = btn.closest('.seva-card');
        if (parentCard) parentCard.classList.add('is-selected');
        var seva = btn.getAttribute('data-seva');
        var amt = btn.getAttribute('data-amount');
        if (seva && sevaTypeEl) {
          for (var i = 0; i < sevaTypeEl.options.length; i++) {
            if (sevaTypeEl.options[i].value === seva || sevaTypeEl.options[i].text.indexOf(seva) !== -1) {
              sevaTypeEl.selectedIndex = i;
              break;
            }
          }
        }
        if (amt && sevaAmountEl) {
          sevaAmountEl.value = amt;
          syncChipActive(amt);
        }
        renderUpiQr();
        var portal = document.getElementById('seva-payment-box');
        if (portal) portal.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  var generatePavtiBtn = document.getElementById('generate-pavti-btn');
  if (generatePavtiBtn) {
    generatePavtiBtn.addEventListener('click', function () {
      var name = (devoteeNameEl.value || '').trim();
      var phone = (devoteePhoneEl.value || '').trim().replace(/\D/g, '');
      var city = (devoteeCityEl.value || '').trim() || 'कवलापूर';
      var poojaDate = (poojaDateEl && poojaDateEl.value) ? poojaDateEl.value : '';
      var gotra = (devoteeGotraEl && devoteeGotraEl.value) ? devoteeGotraEl.value.trim() : '';
      var note = (devoteeNoteEl.value || '').trim();
      var seva = sevaTypeEl ? sevaTypeEl.value : 'देणगी (दान)';
      var amt = parseInt(sevaAmountEl.value, 10);
      var utr = (upiUtrEl.value || '').trim();

      if (!name) {
        sevaError.textContent = 'कृपया भाविकाचे पूर्ण नाव टाका.';
        devoteeNameEl.focus();
        return;
      }
      if (phone.length !== 10) {
        sevaError.textContent = 'कृपया १० अंकी मोबाईल / WhatsApp नंबर टाका.';
        devoteePhoneEl.focus();
        return;
      }
      if (!amt || amt < 1) {
        sevaError.textContent = 'कृपया वैध रक्कम टाका.';
        sevaAmountEl.focus();
        return;
      }
      if (utr.length < 6) {
        sevaError.textContent = 'कृपया पेमेंटचा UTR / Transaction ID टाका.';
        upiUtrEl.focus();
        return;
      }
      sevaError.textContent = '';

      var now = new Date();
      var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
      var receiptNo = 'SGM-' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + '-' + Math.floor(1000 + Math.random() * 9000);
      var dateStr = now.toLocaleDateString('mr-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' | ' +
                    now.toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' });

      document.getElementById('p-receipt-no').textContent = receiptNo;
      document.getElementById('p-date').textContent = dateStr;
      document.getElementById('p-name').textContent = name;
      document.getElementById('p-phone').textContent = '+91 ' + phone;
      document.getElementById('p-city').textContent = city;
      document.getElementById('p-seva').textContent = seva;
      document.getElementById('p-utr').textContent = utr;
      document.getElementById('p-amount').textContent = '₹ ' + amt + '/-';

      var pPoojaDateRow = document.getElementById('p-pooja-date-row');
      var pPoojaDateVal = document.getElementById('p-pooja-date');
      if (poojaDate && pPoojaDateRow && pPoojaDateVal) {
        pPoojaDateVal.textContent = poojaDate;
        pPoojaDateRow.style.display = '';
      } else if (pPoojaDateRow) {
        pPoojaDateRow.style.display = 'none';
      }

      var pGotraRow = document.getElementById('p-gotra-row');
      var pGotraVal = document.getElementById('p-gotra');
      if (gotra && pGotraRow && pGotraVal) {
        pGotraVal.textContent = gotra;
        pGotraRow.style.display = '';
      } else if (pGotraRow) {
        pGotraRow.style.display = 'none';
      }

      var noteRow = document.getElementById('p-note-row');
      if (note) {
        document.getElementById('p-note').textContent = note;
        noteRow.style.display = '';
      } else {
        noteRow.style.display = 'none';
      }

      var waMsg =
        '॥ श्री गणेशाय नमः ॥\n' +
        '*श्री क्षेत्र स्वयंभू गणेश मंदिर, कवलापूर*\n' +
        '----------------------------------\n' +
        '*अधिकृत ऑनलाईन सेवा / देणगी पावती*\n' +
        'पावती क्र.: ' + receiptNo + '\n' +
        'दिनांक: ' + dateStr + '\n' +
        'भाविकाचे नाव: ' + name + '\n' +
        'मोबाईल: +91 ' + phone + '\n' +
        'गाव/शहर: ' + city + '\n' +
        'सेवा: ' + seva + '\n' +
        (poojaDate ? 'पूजेची तारीख: ' + poojaDate + '\n' : '') +
        (gotra ? 'गोत्र/रास: ' + gotra + '\n' : '') +
        (note ? 'संकल्प/प्रार्थना: ' + note + '\n' : '') +
        'रक्कम: ₹' + amt + '/-\n' +
        'UPI UTR क्र.: ' + utr + '\n' +
        '----------------------------------\n' +
        'गणपती बाप्पा मोरया!';

      document.getElementById('wa-temple-btn').href = 'https://wa.me/' + TEMPLE_UPI.whatsappNumber + '?text=' + encodeURIComponent(waMsg);
      document.getElementById('wa-devotee-btn').href = 'https://wa.me/91' + phone + '?text=' + encodeURIComponent(waMsg);

      pavtiResult.hidden = false;
      pavtiResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  var printPavtiBtn = document.getElementById('print-pavti-btn');
  if (printPavtiBtn) {
    printPavtiBtn.addEventListener('click', function () { window.print(); });
  }

  var newPavtiBtn = document.getElementById('new-pavti-btn');
  if (newPavtiBtn) {
    newPavtiBtn.addEventListener('click', function () {
      pavtiResult.hidden = true;
      upiUtrEl.value = '';
      devoteeNoteEl.value = '';
      if (poojaDateEl) poojaDateEl.value = '';
      if (devoteeGotraEl) devoteeGotraEl.value = '';
      var portal = document.getElementById('seva-payment-box');
      if (portal) portal.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* =========================================================
     संकष्टी कॅलेंडर परस्परसंवाद (Sankashti Calendar Actions)
     ========================================================= */
  document.querySelectorAll('.sankashti-book-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dateName = btn.getAttribute('data-date');
      var sevaName = btn.getAttribute('data-seva');
      var amt = btn.getAttribute('data-amt');

      if (sevaTypeEl) {
        for (var i = 0; i < sevaTypeEl.options.length; i++) {
          if (sevaTypeEl.options[i].value === sevaName || sevaTypeEl.options[i].text.indexOf(sevaName) !== -1) {
            sevaTypeEl.selectedIndex = i;
            break;
          }
        }
      }
      if (sevaAmountEl && amt) {
        sevaAmountEl.value = amt;
        syncChipActive(amt);
        renderUpiQr();
      }
      if (devoteeNoteEl && dateName) {
        devoteeNoteEl.value = dateName + ' निमित्त विशेष महाअभिषेक संकल्प';
      }

      var portal = document.getElementById('seva-payment-box');
      if (portal) portal.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ================= GALLERY SLIDE ANIMATION & CAROUSEL ================= */
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var galleryTrack = document.getElementById('galleryTrack');
  var continuousTrack = document.getElementById('continuousTrack');
  var sliderCatBadge = document.getElementById('sliderCatBadge');
  var sliderCountBadge = document.getElementById('sliderCountBadge');
  var sliderProgressFill = document.getElementById('sliderProgressFill');
  var sliderAutoBtn = document.getElementById('sliderAutoBtn');
  var sliderAutoIcon = document.getElementById('sliderAutoIcon');
  var sliderAutoText = document.getElementById('sliderAutoText');
  var galleryPrevBtn = document.getElementById('galleryPrevBtn');
  var galleryNextBtn = document.getElementById('galleryNextBtn');
  var viewSliderBtn = document.getElementById('view-slider-btn');
  var viewGridBtn = document.getElementById('view-grid-btn');
  var gallerySliderBox = document.getElementById('gallery-slider-box');
  var galleryGridBox = document.getElementById('gallery-grid-box');
  var galleryViewport = document.getElementById('galleryViewport');
  var galleryMoreWrap = document.getElementById('gallery-more-wrap');
  var galleryMoreBtn = document.getElementById('gallery-more-btn');

  var activeGalleryFilter = 'all';
  var galleryExpanded = false;
  var GALLERY_LIMIT = 9;

  var currentSlides = [];
  var currentSlideIdx = 0;
  var isAutoPlaying = true;
  var progressInterval = null;
  var slideDuration = 4000;
  var progressStep = 50;
  var currentProgress = 0;

  var categoryLabels = {
    all: 'सर्व फोटो संग्रह (३७)',
    idol: 'श्री स्वयंभू मूर्ती व गर्भगृह',
    uttsav: 'उत्सव, आरती व भक्तगण',
    construction: 'जुने मंदिर ते नवीन बांधकाम'
  };

  function toMarathiNumerals(n) {
    var digits = ['०','१','२','३','४','५','६','७','८','९'];
    var str = (n < 10 ? '0' + n : '' + n);
    return str.replace(/[0-9]/g, function (d) { return digits[parseInt(d, 10)]; });
  }

  // Parse all 37 gallery photos
  var allGalleryData = galleryItems.map(function (it, idx) {
    var img = it.querySelector('img');
    var cap = it.querySelector('.cap');
    return {
      id: idx,
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') || '' : '',
      cat: it.getAttribute('data-cat') || 'all',
      caption: cap ? cap.textContent.trim() : (img ? img.getAttribute('alt') : '')
    };
  });
  window._galleryData = allGalleryData;

  // Build Continuous Infinite Slide Strip (Marathon Reel)
  if (continuousTrack && allGalleryData.length) {
    var loopData = allGalleryData.concat(allGalleryData);
    loopData.forEach(function (data) {
      var thumb = document.createElement('div');
      thumb.className = 'continuous-thumb';
      thumb.setAttribute('data-target-id', data.id);
      thumb.title = data.caption;
      thumb.innerHTML = '<img src="' + data.src + '" alt="' + data.alt + '" loading="lazy">';
      thumb.addEventListener('click', function () {
        goToSlideById(data.id);
      });
      continuousTrack.appendChild(thumb);
    });
  }

  // Render main slider track
  function renderSlider(filterCat) {
    if (!galleryTrack) return;
    filterCat = filterCat || 'all';

    currentSlides = allGalleryData.filter(function (item) {
      return filterCat === 'all' || item.cat === filterCat;
    });

    galleryTrack.innerHTML = '';
    currentSlides.forEach(function (slide, sIdx) {
      var slideEl = document.createElement('div');
      slideEl.className = 'gallery-slide';
      slideEl.setAttribute('data-index', sIdx);
      slideEl.setAttribute('data-photo-id', slide.id);

      slideEl.innerHTML =
        '<img src="' + slide.src + '" alt="' + slide.alt + '" loading="' + (sIdx === 0 ? 'eager' : 'lazy') + '">' +
        '<div class="slide-caption">' +
          '<div class="slide-caption-title">' + slide.caption + '</div>' +
          '<div class="slide-caption-hint">🔍 क्लिक करून मोठे पहा</div>' +
        '</div>';

      slideEl.addEventListener('click', function () {
        openLightbox(slide.id);
      });

      galleryTrack.appendChild(slideEl);
    });

    currentSlideIdx = 0;
    updateSlidePosition(false);
    resetAutoPlayTimer();
  }

  function updateSlidePosition(animated) {
    if (!galleryTrack || !currentSlides.length) return;
    if (animated === undefined) animated = true;

    galleryTrack.style.transition = animated ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    galleryTrack.style.transform = 'translateX(-' + (currentSlideIdx * 100) + '%)';

    var currentItem = currentSlides[currentSlideIdx];
    if (currentItem) {
      if (sliderCatBadge) {
        sliderCatBadge.textContent = categoryLabels[currentItem.cat] || 'श्री स्वयंभू गणेश दर्शन';
      }
      if (sliderCountBadge) {
        sliderCountBadge.textContent = toMarathiNumerals(currentSlideIdx + 1) + ' / ' + toMarathiNumerals(currentSlides.length);
      }
      document.querySelectorAll('.continuous-thumb').forEach(function (t) {
        var tid = parseInt(t.getAttribute('data-target-id'), 10);
        t.classList.toggle('is-active', tid === currentItem.id);
      });
    }
  }

  function nextSlide() {
    if (!currentSlides.length) return;
    currentSlideIdx = (currentSlideIdx + 1) % currentSlides.length;
    updateSlidePosition(true);
    resetProgress();
  }

  function prevSlide() {
    if (!currentSlides.length) return;
    currentSlideIdx = (currentSlideIdx - 1 + currentSlides.length) % currentSlides.length;
    updateSlidePosition(true);
    resetProgress();
  }

  function goToSlideById(photoId) {
    var foundIdx = currentSlides.findIndex(function (s) { return s.id === photoId; });
    if (foundIdx === -1) {
      activeGalleryFilter = 'all';
      document.querySelectorAll('.gallery-tab').forEach(function (t) {
        t.classList.toggle('active', t.getAttribute('data-filter') === 'all');
      });
      renderSlider('all');
      foundIdx = currentSlides.findIndex(function (s) { return s.id === photoId; });
    }
    if (foundIdx !== -1) {
      currentSlideIdx = foundIdx;
      updateSlidePosition(true);
      resetProgress();
      if (gallerySliderBox) {
        gallerySliderBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  function resetProgress() {
    currentProgress = 0;
    if (sliderProgressFill) sliderProgressFill.style.width = '0%';
  }

  function startAutoPlay() {
    stopAutoPlay();
    if (!isAutoPlaying) return;
    progressInterval = setInterval(function () {
      currentProgress += (progressStep / slideDuration) * 100;
      if (sliderProgressFill) {
        sliderProgressFill.style.width = Math.min(currentProgress, 100) + '%';
      }
      if (currentProgress >= 100) {
        nextSlide();
      }
    }, progressStep);
  }

  function stopAutoPlay() {
    if (progressInterval) clearInterval(progressInterval);
    progressInterval = null;
  }

  function resetAutoPlayTimer() {
    resetProgress();
    if (isAutoPlaying) startAutoPlay();
  }

  if (galleryPrevBtn) {
    galleryPrevBtn.addEventListener('click', prevSlide);
  }
  if (galleryNextBtn) {
    galleryNextBtn.addEventListener('click', nextSlide);
  }

  if (sliderAutoBtn) {
    sliderAutoBtn.addEventListener('click', function () {
      isAutoPlaying = !isAutoPlaying;
      if (sliderAutoIcon) sliderAutoIcon.textContent = isAutoPlaying ? '⏸' : '▶';
      if (sliderAutoText) sliderAutoText.textContent = isAutoPlaying ? 'स्लाइड चालू' : 'स्लाइड थांबवली';
      if (isAutoPlaying) startAutoPlay();
      else stopAutoPlay();
    });
  }

  if (galleryViewport) {
    galleryViewport.addEventListener('mouseenter', function () {
      if (isAutoPlaying) stopAutoPlay();
    });
    galleryViewport.addEventListener('mouseleave', function () {
      if (isAutoPlaying) startAutoPlay();
    });

    var touchStartX = 0;
    galleryViewport.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
      if (isAutoPlaying) stopAutoPlay();
    }, { passive: true });

    galleryViewport.addEventListener('touchend', function (e) {
      var touchEndX = e.changedTouches[0].screenX;
      var diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
      if (isAutoPlaying) startAutoPlay();
    }, { passive: true });
  }

  // View Switcher (Slider vs Grid)
  if (viewSliderBtn && viewGridBtn && gallerySliderBox && galleryGridBox) {
    viewSliderBtn.addEventListener('click', function () {
      viewSliderBtn.classList.add('active');
      viewGridBtn.classList.remove('active');
      gallerySliderBox.style.display = 'block';
      galleryGridBox.style.display = 'none';
      updateSlidePosition(false);
      resetAutoPlayTimer();
    });

    viewGridBtn.addEventListener('click', function () {
      viewGridBtn.classList.add('active');
      viewSliderBtn.classList.remove('active');
      gallerySliderBox.style.display = 'none';
      galleryGridBox.style.display = 'block';
      stopAutoPlay();
      applyGalleryFilter();
    });
  }

  // Filter tabs for both slider & grid
  function applyGalleryFilter() {
    var matched = 0;
    var totalMatched = 0;
    galleryItems.forEach(function (item) {
      var cat = item.getAttribute('data-cat');
      var isMatch = activeGalleryFilter === 'all' || cat === activeGalleryFilter;
      if (isMatch) {
        totalMatched++;
        var showItem = galleryExpanded || matched < GALLERY_LIMIT;
        item.classList.toggle('is-hidden', !showItem);
        matched++;
      } else {
        item.classList.add('is-hidden');
      }
    });
    if (galleryMoreWrap && galleryMoreBtn) {
      if (totalMatched > GALLERY_LIMIT) {
        galleryMoreWrap.hidden = false;
        galleryMoreBtn.textContent = galleryExpanded
          ? '🔼 कमी फोटो दाखवा'
          : '📸 अजून फोटो पहा (' + (totalMatched - GALLERY_LIMIT) + '+)';
      } else {
        galleryMoreWrap.hidden = true;
      }
    }
  }

  document.querySelectorAll('.gallery-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filterCat = tab.getAttribute('data-filter') || 'all';
      activeGalleryFilter = filterCat;
      galleryExpanded = false;
      document.querySelectorAll('.gallery-tab').forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      renderSlider(filterCat);
      applyGalleryFilter();
    });
  });

  if (galleryMoreBtn) {
    galleryMoreBtn.addEventListener('click', function () {
      galleryExpanded = !galleryExpanded;
      applyGalleryFilter();
    });
  }

  // Hook initial grid item click to lightbox
  galleryItems.forEach(function (item, idx) {
    item.addEventListener('click', function () {
      openLightbox(idx);
    });
  });

  // Start initial slider
  renderSlider('all');

  /* Hero 16:9 Crossfade Slideshow */
  var heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length > 1) {
    var slideIdx = 0;
    setInterval(function () {
      heroSlides[slideIdx].classList.remove('active');
      slideIdx = (slideIdx + 1) % heroSlides.length;
      heroSlides[slideIdx].classList.add('active');
    }, 4500);
  }

  /* Stotra & Aarti Tabs */
  document.querySelectorAll('.stotra-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var targetId = tab.getAttribute('data-tab');
      document.querySelectorAll('.stotra-tab').forEach(function (t) { t.classList.remove('active'); });
      document.querySelectorAll('.stotra-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');
    });
  });

  /* ================= POOJA TIMETABLE LIVE STATUS ================= */
  var poojaSlots = [
    {
      id: 1,
      title: 'श्रींचा अभिषेक',
      startMins: 6 * 60,       // 06:00
      endMins: 6 * 60 + 30,    // 06:30
      timeText: 'पहाटे ०६:०० ते ०६:३० वा.'
    },
    {
      id: 2,
      title: 'सकाळची मंगल आरती',
      startMins: 7 * 60,       // 07:00
      endMins: 7 * 60 + 30,    // 07:30
      timeText: 'सकाळी ०७:०० वा.'
    },
    {
      id: 3,
      title: 'प्रसाद वाटप',
      startMins: 12 * 60,      // 12:00
      endMins: 13 * 60,        // 13:00
      timeText: 'दुपारी १२:०० वा. (दुपारी आरती नसते, फक्त प्रसाद वाटप)'
    },
    {
      id: 4,
      title: 'भजन व नामस्मरण',
      startMins: 18 * 60,      // 18:00
      endMins: 20 * 60,        // 20:00
      timeText: 'सायंकाळी ०६:०० ते ०८:०० वा.'
    },
    {
      id: 5,
      title: 'सायंकालीन महाआरती',
      startMins: 20 * 60 + 15, // 20:15
      endMins: 20 * 60 + 30,   // 20:30
      timeText: 'रात्री ०८:१५ वा.'
    },
    {
      id: 6,
      title: 'महाप्रसाद वितरण',
      startMins: 20 * 60 + 30, // 20:30
      endMins: 22 * 60,        // 22:00
      timeText: 'रात्री ०८:३० ते १०:०० वा.'
    }
  ];

  function updatePoojaStatus() {
    var now = new Date();
    var curMins = now.getHours() * 60 + now.getMinutes();

    // Format current time with Marathi numerals
    var timeStr = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
    var marathiDigits = ['०','१','२','३','४','५','६','७','८','९'];
    var marathiTimeStr = timeStr.replace(/[0-9]/g, function (d) {
      return marathiDigits[parseInt(d, 10)];
    });

    var timeEl = document.getElementById('liveTimeNow');
    if (timeEl) timeEl.textContent = marathiTimeStr;

    var activeSlot = null;
    var nextSlot = null;

    for (var i = 0; i < poojaSlots.length; i++) {
      var slot = poojaSlots[i];
      if (curMins >= slot.startMins && curMins < slot.endMins) {
        activeSlot = slot;
        break;
      }
    }

    if (!activeSlot) {
      for (var j = 0; j < poojaSlots.length; j++) {
        if (curMins < poojaSlots[j].startMins) {
          nextSlot = poojaSlots[j];
          break;
        }
      }
      if (!nextSlot) {
        nextSlot = poojaSlots[0];
      }
    }

    var descEl = document.getElementById('liveDescNow');
    if (descEl) {
      if (activeSlot) {
        descEl.innerHTML = '<span style="color:#2e7d32;font-weight:700;">🟢 सध्या चालू:</span> <strong>' +
          activeSlot.title + '</strong> (' + activeSlot.timeText + ')';
      } else if (nextSlot) {
        var isTomorrow = (curMins >= 22 * 60 || curMins < 6 * 60);
        descEl.innerHTML = '<span style="color:#d97706;font-weight:700;">⏳ पुढील विधी:</span> ' +
          (isTomorrow ? 'उद्या ' : '') + '<strong>' + nextSlot.title + '</strong> (' + nextSlot.timeText + ')';
      }
    }

    // Highlight desktop table and mobile cards
    document.querySelectorAll('[data-slot]').forEach(function (el) {
      el.classList.remove('is-current', 'is-next');
      var slotId = parseInt(el.getAttribute('data-slot'), 10);
      if (activeSlot && slotId === activeSlot.id) {
        el.classList.add('is-current');
      } else if (!activeSlot && nextSlot && slotId === nextSlot.id) {
        el.classList.add('is-next');
      }
    });

    // Update status slot badges
    document.querySelectorAll('[data-tag-slot]').forEach(function (tag) {
      var sId = parseInt(tag.getAttribute('data-tag-slot'), 10);
      var slotObj = null;
      for (var k = 0; k < poojaSlots.length; k++) {
        if (poojaSlots[k].id === sId) {
          slotObj = poojaSlots[k];
          break;
        }
      }
      tag.className = 'status-slot-tag';
      if (activeSlot && sId === activeSlot.id) {
        tag.classList.add('active');
        tag.textContent = '🟢 चालू आहे';
      } else if (!activeSlot && nextSlot && sId === nextSlot.id) {
        tag.classList.add('next');
        tag.textContent = '⏳ पुढील';
      } else if (slotObj && curMins >= slotObj.endMins) {
        tag.classList.add('passed');
        tag.textContent = 'संपन्न';
      } else {
        tag.textContent = 'नियोजित';
      }
    });
  }

  updatePoojaStatus();
  setInterval(updatePoojaStatus, 30000);
});
