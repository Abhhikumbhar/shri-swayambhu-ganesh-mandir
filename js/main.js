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

  /* Lightbox for gallery */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  document.querySelectorAll('.gallery-item img').forEach(function (img) {
    img.addEventListener('click', function () {
      if (!lightbox) return;
      lightboxImg.src = img.getAttribute('src');
      lightboxImg.alt = img.getAttribute('alt') || '';
      lightbox.classList.add('open');
    });
  });
  var lbClose = document.querySelector('.lightbox-close');
  if (lbClose) lbClose.addEventListener('click', function () { lightbox.classList.remove('open'); });
  if (lightbox) lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) lightbox.classList.remove('open');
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
     थेट दर्शन व आजचे रूप परस्परसंवाद (Live Darshan Interactions)
     ========================================================= */
  // 1. Temple Bell Audio Synthesis (Web Audio API)
  var bellBtn = document.getElementById('bell-chime-btn');
  if (bellBtn) {
    bellBtn.addEventListener('click', function () {
      try {
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        var ctx = new AudioCtx();
        var now = ctx.currentTime;
        var freqs = [528, 1056, 1584, 2112, 2640];
        var gains = [0.42, 0.22, 0.14, 0.07, 0.03];

        freqs.forEach(function (f, i) {
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = i === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(f, now);
          gain.gain.setValueAtTime(gains[i], now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + (3.4 - i * 0.4));
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 3.6);
        });

        bellBtn.style.transform = 'scale(0.92)';
        setTimeout(function () { bellBtn.style.transform = ''; }, 200);
      } catch (err) {
        console.log('Bell audio note:', err);
      }
    });
  }

  // 2. Flower Shower (पुष्प अर्पण)
  var flowerBtn = document.getElementById('flower-shower-btn');
  var darshanStage = document.getElementById('darshan-stage');
  if (flowerBtn && darshanStage) {
    flowerBtn.addEventListener('click', function () {
      var flowers = ['🌺', '🌸', '🌼', '🏵️', '💐', '🌹'];
      for (var i = 0; i < 22; i++) {
        (function (idx) {
          setTimeout(function () {
            var petal = document.createElement('span');
            petal.className = 'flower-particle';
            petal.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            petal.style.left = (Math.random() * 88 + 6) + '%';
            petal.style.fontSize = (Math.random() * 1.2 + 1.2) + 'rem';
            petal.style.animationDuration = (Math.random() * 1.4 + 1.8) + 's';
            darshanStage.appendChild(petal);
            setTimeout(function () {
              if (petal.parentNode) petal.parentNode.removeChild(petal);
            }, 3200);
          }, idx * 75);
        })(i);
      }
    });
  }

  // 3. Toggle Darshan / Alankar Photo
  var togglePhotoBtn = document.getElementById('toggle-darshan-photo-btn');
  var darshanMainImg = document.getElementById('darshan-main-img');
  var darshanPhotos = [
    'images/swayambhu-idol-darshan.jpg',
    'images/hero-idol-grand.jpg',
    'images/idol-mukut-01.jpg',
    'images/idol-flower-wall.jpg',
    'images/idol-prasad-01.jpg',
    'images/idol.jpg'
  ];
  var currentPhotoIdx = 0;
  if (togglePhotoBtn && darshanMainImg) {
    togglePhotoBtn.addEventListener('click', function () {
      currentPhotoIdx = (currentPhotoIdx + 1) % darshanPhotos.length;
      darshanMainImg.style.opacity = '0.35';
      setTimeout(function () {
        darshanMainImg.src = darshanPhotos[currentPhotoIdx];
        darshanMainImg.style.opacity = '1';
      }, 200);
    });
  }

  // 4. Set Today's Date in Live Darshan
  var darshanDateEl = document.getElementById('darshan-current-date');
  if (darshanDateEl) {
    var today = new Date();
    var days = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
    var months = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'];
    darshanDateEl.textContent = '📅 ' + days[today.getDay()] + ', ' + today.getDate() + ' ' + months[today.getMonth()] + ' ' + today.getFullYear() + ' (आजचे दर्शन)';
  }

  // 5. Highlight Current Aarti according to local time
  var aartiItems = document.querySelectorAll('.aarti-timeline .aarti-time-item');
  if (aartiItems.length) {
    var curHour = new Date().getHours();
    var curAartiIdx = 0;
    if (curHour >= 5 && curHour < 8) curAartiIdx = 0; // Kakad Aarti
    else if (curHour >= 8 && curHour < 12) curAartiIdx = 1; // Mahapooja
    else if (curHour >= 12 && curHour < 16) curAartiIdx = 2; // Naivedya
    else if (curHour >= 16 && curHour < 21) curAartiIdx = 3; // Sandhya Aarti
    else curAartiIdx = 4; // Shej Aarti
    aartiItems.forEach(function (item, idx) {
      item.classList.toggle('active-now', idx === curAartiIdx);
    });
  }

  // 6. Sankashti Calendar "अभिषेक नोंदवा" buttons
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

  /* Gallery filter tabs (Masonry + Show More) */
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var galleryMoreWrap = document.getElementById('gallery-more-wrap');
  var galleryMoreBtn = document.getElementById('gallery-more-btn');
  var activeGalleryFilter = 'idol';
  var galleryExpanded = false;
  var GALLERY_LIMIT = 6;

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

  if (galleryItems.length) {
    applyGalleryFilter();
    document.querySelectorAll('.gallery-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeGalleryFilter = tab.getAttribute('data-filter') || 'idol';
        galleryExpanded = false;
        document.querySelectorAll('.gallery-tab').forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        applyGalleryFilter();
      });
    });
    if (galleryMoreBtn) {
      galleryMoreBtn.addEventListener('click', function () {
        galleryExpanded = !galleryExpanded;
        applyGalleryFilter();
      });
    }
  }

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
});
