/* BONECARE – tương tác phía trình duyệt (không cần thư viện) */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Header dính khi cuộn ---- */
  var header = document.querySelector('[data-header]');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 160);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Menu di động ---- */
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.querySelector('[data-nav]');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(!document.body.classList.contains('nav-open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        setNav(false);
        toggle.focus();
      }
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
  }
  document.querySelectorAll('[data-submenu-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.nextElementSibling.classList.toggle('is-open', !open);
    });
  });

  /* ---- Ô “Bạn đang gặp vấn đề gì?”: tự nhập + gợi ý bên dưới ---- */
  var combo = document.querySelector('[data-combo]');
  if (combo) {
    var cInput = combo.querySelector('[data-combo-input]');
    var cList = combo.querySelector('[data-combo-list]');
    var cEmpty = combo.querySelector('[data-combo-empty]');
    var cForm = combo.closest('form');
    var opts = Array.prototype.slice.call(cList.querySelectorAll('[role="option"]'));
    var active = -1;

    // Bỏ dấu tiếng Việt để tìm “dau goi” vẫn ra “Đau gối”
    var norm = function (t) {
      return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').trim();
    };
    // Nhận diện vùng đau → chuyên khoa (dùng chung với server: data/symptoms.js)
    var guess = function (text) {
      return window.BCSymptoms ? window.BCSymptoms.guessSpecialty(text) : '';
    };
    var esc = function (t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var visible = function () { return opts.filter(function (o) { return !o.hidden; }); };
    var setActive = function (i) {
      var v = visible();
      opts.forEach(function (o) { o.classList.remove('is-active'); o.setAttribute('aria-selected', 'false'); });
      active = i;
      if (i >= 0 && v[i]) {
        v[i].classList.add('is-active');
        v[i].setAttribute('aria-selected', 'true');
        cInput.setAttribute('aria-activedescendant', v[i].id);
        v[i].scrollIntoView({ block: 'nearest' });
      } else {
        cInput.removeAttribute('aria-activedescendant');
      }
    };
    var open = function () { cList.hidden = false; cInput.setAttribute('aria-expanded', 'true'); };
    var close = function () { cList.hidden = true; cInput.setAttribute('aria-expanded', 'false'); setActive(-1); };
    var filter = function () {
      var q = norm(cInput.value);
      var words = q.split(/\s+/).filter(Boolean);
      var shown = 0;
      opts.forEach(function (o) {
        var label = o.getAttribute('data-label');
        var n = norm(label);
        var ok = !words.length || words.every(function (w) { return n.indexOf(w) !== -1; }) || (guess(cInput.value) === o.getAttribute('data-to'));
        o.hidden = !ok;
        if (ok) shown++;
        o.querySelector('span').innerHTML = esc(label);
      });
      cEmpty.hidden = shown > 0;
      setActive(-1);
    };
    var choose = function (o) {
      window.location.href = '/chuyen-khoa/' + o.getAttribute('data-to');
    };

    cInput.addEventListener('focus', function () { filter(); open(); });
    cInput.addEventListener('click', function () { filter(); open(); });
    cInput.addEventListener('input', function () { filter(); open(); });
    cInput.addEventListener('keydown', function (e) {
      var v = visible();
      if (e.key === 'ArrowDown') { e.preventDefault(); open(); setActive(Math.min(active + 1, v.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(active - 1, -1)); }
      else if (e.key === 'Escape') { close(); }
      else if (e.key === 'Enter' && active >= 0 && v[active]) { e.preventDefault(); choose(v[active]); }
    });
    opts.forEach(function (o) {
      o.addEventListener('mousedown', function (e) { e.preventDefault(); });
      o.addEventListener('click', function () { choose(o); });
    });
    document.addEventListener('click', function (e) { if (!combo.contains(e.target)) close(); });

    // Gõ tự do rồi Enter / bấm mũi tên → sang trang đặt lịch, điền sẵn triệu chứng
    cForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = cInput.value.trim();
      if (!text) { cInput.focus(); open(); return; }
      // Server tự nhận diện vùng đau từ triệu chứng và hiện đúng chuyên khoa
      window.location.href = '/dat-lich?trieu_chung=' + encodeURIComponent(text) + '#thong-tin-dat-lich';
    });
  }

  /* ---- Hiện dần khi cuộn ---- */
  var items = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---- Đếm số (khối số liệu) ---- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var counters = document.querySelectorAll('[data-count]');
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target;
        var raw = el.getAttribute('data-count');
        var m = raw.match(/^([\d.]+)(.*)$/);
        if (!m) return;
        var target = parseInt(m[1].replace(/\./g, ''), 10);
        var suffix = m[2];
        var start = null;
        var dur = 1400;
        function fmt(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
        function tick(t) {
          if (!start) start = t;
          var p = Math.min((t - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt(Math.round(target * eased)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ---- Form đặt lịch → Zalo ---- */
  var form = document.querySelector('[data-booking]');
  if (form) {
    var done = document.querySelector('[data-done]');
    var msgBox = document.querySelector('[data-message]');
    var status = document.querySelector('[data-copy-status]');
    var copyBtn = document.querySelector('[data-copy]');
    var againBtn = document.querySelector('[data-again]');

    // Đổi chuyên khoa → đổi khối “bệnh thường gặp” bên dưới
    var spec = form.querySelector('#specialty');
    var regions = document.querySelectorAll('[data-region-item]');
    if (spec && regions.length) {
      spec.addEventListener('change', function () {
        var opt = spec.options[spec.selectedIndex];
        var slug = (opt && opt.getAttribute('data-slug')) || 'none';
        regions.forEach(function (r) { r.hidden = r.getAttribute('data-region-item') !== slug; });
      });
    }

    // Không cho chọn ngày trong quá khứ
    var dateInput = form.querySelector('#date');
    if (dateInput) {
      var d = new Date();
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      dateInput.min = d.toISOString().slice(0, 10);
    }

    var rules = {
      name: function (v) { return v.trim().length >= 2 || 'Vui lòng nhập họ tên.'; },
      phone: function (v) {
        var digits = v.replace(/[\s.\-]/g, '');
        return /^(\+?84|0)\d{9}$/.test(digits) || 'Số điện thoại chưa đúng (ví dụ 0909 123 456).';
      },
      specialty: function (v) { return !!v || 'Vui lòng chọn chuyên khoa.'; },
      date: function (v) {
        if (!v) return 'Vui lòng chọn ngày khám mong muốn.';
        return new Date(v + 'T00:00:00').getDay() !== 0 || 'Phòng khám nghỉ chủ nhật, vui lòng chọn ngày khác.';
      },
    };

    function validateField(input) {
      var rule = rules[input.name];
      if (!rule) return true;
      var res = rule(input.value);
      var field = input.closest('.field');
      var err = field.querySelector('.error');
      if (res === true) {
        field.classList.remove('is-invalid');
        input.removeAttribute('aria-invalid');
        return true;
      }
      field.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      if (err) err.textContent = res;
      return false;
    }

    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      if (!input) return;
      input.addEventListener('blur', function () { if (input.value) validateField(input); });
      input.addEventListener('input', function () {
        if (input.closest('.field').classList.contains('is-invalid')) validateField(input);
      });
    });

    function buildMessage(data) {
      var lines = [
        'ĐẶT LỊCH KHÁM – BONECARE',
        'Họ tên: ' + data.name.trim(),
        'Điện thoại: ' + data.phone.trim(),
      ];
      if (data.age) lines.push('Năm sinh: ' + data.age);
      lines.push('Chuyên khoa: ' + data.specialty);
      var dt = data.date.split('-').reverse().join('/');
      lines.push('Ngày mong muốn: ' + dt + (data.time ? ' – ' + data.time : ''));
      if (data.note && data.note.trim()) lines.push('Triệu chứng: ' + data.note.trim());
      return lines.join('\n');
    }

    function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
      }
      return new Promise(function (resolve, reject) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
        document.body.removeChild(ta);
      });
    }

    function showCopied(ok) {
      status.textContent = ok
        ? 'Đã sao chép nội dung. Mở Zalo và dán (giữ ngón tay / Ctrl+V) để gửi.'
        : 'Chưa sao chép tự động được, vui lòng bôi đen nội dung bên dưới để sao chép.';
      status.style.color = ok ? '' : 'var(--danger)';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(rules).forEach(function (name) {
        var input = form.elements[name];
        if (input && !validateField(input) && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }

      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      var text = buildMessage(data);
      msgBox.textContent = text;
      form.hidden = true;
      done.classList.add('is-visible');
      done.setAttribute('tabindex', '-1');
      done.focus();
      copyText(text).then(function () { showCopied(true); }, function () { showCopied(false); });
    });

    if (copyBtn) copyBtn.addEventListener('click', function () {
      copyText(msgBox.textContent).then(function () { showCopied(true); }, function () { showCopied(false); });
    });
    if (againBtn) againBtn.addEventListener('click', function () {
      done.classList.remove('is-visible');
      form.hidden = false;
      form.elements.name.focus();
    });
  }
})();
