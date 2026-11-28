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

  /* Active nav link highlight on scroll */
  var sections = document.querySelectorAll('main section[id]');
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if (sections.length && 'IntersectionObserver' in window) {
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
    upiId: '9850888184@ybl', // येथे मंदिराचा अधिकृत UPI ID बदलता येईल
    payeeName: 'Shri Swayambhu Ganesh Mandir',
    whatsappNumber: '919850888184'
  };

  var sevaTypeEl = document.getElementById('seva-type');
  var sevaAmountEl = document.getElementById('seva-amount');
  var devoteeNameEl = document.getElementById('devotee-name');
  var devoteePhoneEl = document.getElementById('devotee-phone');
  var devoteeCityEl = document.getElementById('devotee-city');
  var devoteeNoteEl = document.getElementById('devotee-note');
  var upiUtrEl = document.getElementById('upi-utr');
  var qrBox = document.getElementById('upi-qr-box');
  var qrAmountDisplay = document.getElementById('qr-amount-display');
  var upiIdText = document.getElementById('upi-id-text');
  var upiDeepLink = document.getElementById('upi-deep-link');
  var sevaError = document.getElementById('seva-error');
  var pavtiResult = document.getElementById('pavti-result');

  function buildUpiUri(amount, sevaName) {
    var cleanAmt = Math.max(1, parseInt(amount, 10) || 101);
    return (
      'upi://pay?pa=' + encodeURIComponent(TEMPLE_UPI.upiId) +
      '&pn=' + encodeURIComponent(TEMPLE_UPI.payeeName) +
      '&am=' + encodeURIComponent(cleanAmt) +
      '&cu=INR' +
      '&tn=' + encodeURIComponent('Ganesh Mandir Seva - ' + sevaName)
    );
  }

  function renderUpiQr() {
    if (!qrBox || !sevaAmountEl || !sevaTypeEl) return;
    var amt = Math.max(1, parseInt(sevaAmountEl.value, 10) || 101);
    var seva = sevaTypeEl.value || 'देणगी (दान)';
    var upiUri = buildUpiUri(amt, seva);

    if (qrAmountDisplay) qrAmountDisplay.textContent = '₹' + amt;
    if (upiIdText) upiIdText.textContent = TEMPLE_UPI.upiId;
    if (upiDeepLink) upiDeepLink.href = upiUri;

    qrBox.innerHTML = '';
    if (typeof QRCode !== 'undefined') {
      new QRCode(qrBox, {
        text: upiUri,
        width: 186,
        height: 186,
        colorDark: '#2B140C',
        colorLight: '#FFFFFF',
        correctLevel: QRCode.CorrectLevel.M
      });
    } else {
      qrBox.innerHTML = '<p style="font-size:.85rem;color:#5b3e2e;margin:0;">QR लोड होत आहे किंवा वर दिलेला UPI ID वापरा.</p>';
    }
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
        if (seva) sevaTypeEl.value = seva;
        if (amt) {
          sevaAmountEl.value = amt;
          syncChipActive(amt);
        }
        renderUpiQr();
        var portal = document.getElementById('seva-payment-box');
        if (portal) portal.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  var copyUpiBtn = document.getElementById('copy-upi-btn');
  if (copyUpiBtn) {
    copyUpiBtn.addEventListener('click', function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(TEMPLE_UPI.upiId).then(function () {
          copyUpiBtn.textContent = 'कॉपी झाले ✓';
          setTimeout(function () { copyUpiBtn.textContent = 'कॉपी करा'; }, 1800);
        });
      }
    });
  }

  var generatePavtiBtn = document.getElementById('generate-pavti-btn');
  if (generatePavtiBtn) {
    generatePavtiBtn.addEventListener('click', function () {
      var name = (devoteeNameEl.value || '').trim();
      var phone = (devoteePhoneEl.value || '').trim().replace(/\D/g, '');
      var city = (devoteeCityEl.value || '').trim() || 'नमूद नाही';
      var note = (devoteeNoteEl.value || '').trim();
      var seva = sevaTypeEl.value;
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
        (note ? 'संकल्प: ' + note + '\n' : '') +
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
      var portal = document.getElementById('seva-payment-box');
      if (portal) portal.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* Gallery filter tabs */
  document.querySelectorAll('.gallery-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = tab.getAttribute('data-filter');
      document.querySelectorAll('.gallery-tab').forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      document.querySelectorAll('.gallery-item').forEach(function (item) {
        var cat = item.getAttribute('data-cat');
        item.classList.toggle('is-hidden', filter !== 'all' && cat !== filter);
      });
    });
  });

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
