/* ==========================================================================
   Skyline Lab — App Bootstrap, Navigation, Word Bank & Self-Reflect
   ========================================================================== */
(function () {
  var REFLECT_KEY = 'skyline_trig_reflect';

  var REFLECT_ITEMS = [
    '1. Identify the opposite side and adjacent side based on an acute angle in a right-angled triangle.',
    '2. Make and verify the conjecture about acute angles and side ratios, and define sine, cosine, and tangent.',
    '3. Make and verify the conjecture about how changing angle size affects sine, cosine, and tangent.',
    '4. Determine the values of sine, cosine, and tangent of acute angles.',
    '5. Determine the values of sine, cosine, and tangent of 30°, 45°, and 60° without using a calculator.',
    '6. Perform calculations involving sine, cosine, and tangent (including DMS & inverse functions).',
    '7. Solve real-world 2D and 3D problems involving sine, cosine, and tangent.'
  ];

  function initScrollProgressAndSpy() {
    var fill = document.getElementById('scroll-progress');
    var pills = document.querySelectorAll('.nav-pill');
    var sections = [];
    for (var i = 0; i < pills.length; i++) {
      var href = pills[i].getAttribute('href');
      if (href && href.charAt(0) === '#') {
        var sec = document.getElementById(href.slice(1));
        if (sec) sections.push({ id: href.slice(1), el: sec, pill: pills[i] });
      }
    }

    function onScroll() {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      if (fill) fill.style.width = pct.toFixed(1) + '%';

      var active = sections[0];
      var marker = window.scrollY + 140;
      for (var s = 0; s < sections.length; s++) {
        if (sections[s].el.offsetTop <= marker) active = sections[s];
      }
      for (var k = 0; k < sections.length; k++) {
        sections[k].pill.classList.toggle('active', sections[k] === active);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initRevealObserver() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('visible');
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add('visible');
          obs.unobserve(entries[j].target);
        }
      }
    }, { threshold: 0.07 });
    for (var k = 0; k < els.length; k++) obs.observe(els[k]);
  }

  function initHeaderControls() {
    var wbBtn = document.getElementById('btn-wordbank');
    var wbDrawer = document.getElementById('wordbank-drawer');
    var wbClose = document.getElementById('btn-close-wb');
    var bmToggle = document.getElementById('btn-toggle-bm');

    if (wbBtn && wbDrawer) {
      wbBtn.addEventListener('click', function () {
        var isOpen = wbDrawer.classList.toggle('open');
        wbBtn.setAttribute('aria-expanded', String(isOpen));
        wbBtn.classList.toggle('is-on', isOpen);
        window.TrigLab.Audio.playClick();
      });
    }
    if (wbClose && wbDrawer) {
      wbClose.addEventListener('click', function () {
        wbDrawer.classList.remove('open');
        if (wbBtn) {
          wbBtn.setAttribute('aria-expanded', 'false');
          wbBtn.classList.remove('is-on');
        }
      });
    }
    if (bmToggle) {
      bmToggle.addEventListener('click', function () {
        var on = document.body.classList.toggle('show-bm');
        bmToggle.textContent = on ? 'On ✓' : 'Off';
        window.TrigLab.Audio.playClick();
      });
    }

    // Sound Toggle
    var soundBtn = document.getElementById('btn-sound');
    var soundIcon = document.getElementById('sound-icon');
    var soundLbl = document.getElementById('sound-label');
    function syncSoundBtn() {
      var muted = window.TrigLab.Audio.muted;
      if (soundIcon) soundIcon.textContent = muted ? '🔇' : '🔊';
      if (soundLbl) soundLbl.textContent = muted ? 'Muted' : 'Sound On';
      if (soundBtn) soundBtn.classList.toggle('is-on', !muted);
    }
    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        window.TrigLab.Audio.setMuted(!window.TrigLab.Audio.muted);
        syncSoundBtn();
        if (!window.TrigLab.Audio.muted) window.TrigLab.Audio.playClick();
      });
      syncSoundBtn();
    }

    // Al-Battani Accordion
    var eraCard = document.getElementById('era-card');
    var eraToggle = document.getElementById('era-toggle');
    var eraChev = document.getElementById('era-chevron');
    if (eraToggle && eraCard) {
      eraToggle.addEventListener('click', function () {
        var open = eraCard.classList.toggle('open');
        eraToggle.setAttribute('aria-expanded', String(open));
        if (eraChev) eraChev.textContent = open ? '▲' : '▼';
        window.TrigLab.Audio.playClick();
      });
    }
  }

  function initSelfReflect() {
    var root = document.getElementById('reflect-list');
    var scoreEl = document.getElementById('reflect-score');
    if (!root) return;

    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(REFLECT_KEY) || '{}'); } catch (e) {}

    function save() {
      try { localStorage.setItem(REFLECT_KEY, JSON.stringify(saved)); } catch (e) {}
    }

    function render() {
      var ready = 0;
      root.innerHTML = REFLECT_ITEMS.map(function (text, idx) {
        var st = saved[idx] || '';
        if (st === 'good') ready++;
        return '<div class="reflect-item">' +
          '<span>' + text + '</span>' +
          '<div class="reflect-btns">' +
            '<button type="button" class="mood-btn ' + (st === 'good' ? 'selected-good' : '') + '" data-ridx="' + idx + '" data-val="good">😊 Got it</button>' +
            '<button type="button" class="mood-btn ' + (st === 'review' ? 'selected-review' : '') + '" data-ridx="' + idx + '" data-val="review">🤔 Review</button>' +
          '</div>' +
        '</div>';
      }).join('');

      if (scoreEl) scoreEl.textContent = ready + ' / ' + REFLECT_ITEMS.length + ' Ready';

      var btns = root.querySelectorAll('.mood-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          var idx = this.getAttribute('data-ridx');
          var val = this.getAttribute('data-val');
          saved[idx] = saved[idx] === val ? '' : val;
          save();
          if (saved[idx] === 'good') {
            window.TrigLab.Audio.playCorrect();
          } else {
            window.TrigLab.Audio.playClick();
          }
          render();
        });
      }
    }

    render();
  }

  function initVideoModal(cfg) {
    var modal = document.getElementById(cfg.modalId);
    var openBtn = document.getElementById(cfg.openBtnId);
    var closeBtn = document.getElementById(cfg.closeBtnId);
    var backdrop = document.getElementById(cfg.backdropId);
    if (!modal || !openBtn) return;

    var video = modal.querySelector('#' + cfg.videoId);
    var bar = modal.querySelector('#' + cfg.chaptersId);
    if (!video || !bar) return;

    var btns = bar.querySelectorAll('.ch-jump');

    function syncActiveButton(t) {
      var activeBtn = btns[0];
      for (var i = 0; i < btns.length; i++) {
        if (t >= Number(btns[i].getAttribute('data-time'))) {
          activeBtn = btns[i];
        }
      }
      for (var j = 0; j < btns.length; j++) {
        var isCurrent = btns[j] === activeBtn;
        btns[j].classList.toggle('btn-primary', isCurrent);
        btns[j].classList.toggle('btn-secondary', !isCurrent);
      }
    }

    function openModal() {
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      window.TrigLab.Audio.playClick();
    }

    function closeModal() {
      if (modal.hidden) return;
      video.pause();
      modal.hidden = true;
      document.body.style.overflow = '';
      window.TrigLab.Audio.playClick();
    }

    openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('.ch-jump');
      if (!btn) return;
      var t = Number(btn.getAttribute('data-time'));
      video.currentTime = t;
      try { video.play(); } catch (err) {}
      syncActiveButton(t);
      window.TrigLab.Audio.playClick();
    });

    video.addEventListener('timeupdate', function () {
      syncActiveButton(video.currentTime);
    });
  }

  function initChapterVideos() {
    var chapters = [1, 2];
    for (var i = 0; i < chapters.length; i++) {
      var n = chapters[i];
      initVideoModal({
        modalId: 'ch' + n + '-video-modal',
        openBtnId: 'btn-open-ch' + n + '-video',
        closeBtnId: 'btn-close-ch' + n + '-video',
        backdropId: 'ch' + n + '-video-backdrop',
        videoId: 'ch' + n + '-video',
        chaptersId: 'ch' + n + '-video-chapters'
      });
    }
  }

  function initBeamToggle() {
    var btn = document.getElementById('btn-toggle-beam');
    var beam = document.getElementById('river-qr');
    if (!btn || !beam) return;
    btn.addEventListener('click', function () {
      var paused = beam.classList.toggle('paused');
      btn.setAttribute('aria-pressed', String(paused));
      btn.setAttribute('aria-label', paused ? 'Play sightline animation' : 'Pause sightline animation');
      btn.textContent = paused ? 'Play' : 'Pause';
      window.TrigLab.Audio.playClick();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderControls();
    initScrollProgressAndSpy();
    initRevealObserver();
    initBeamToggle();
    initChapterVideos();
    if (window.TrigLab.Diagrams) window.TrigLab.Diagrams.initAll();
    if (window.TrigLab.Examples) window.TrigLab.Examples.initAll();
    if (window.TrigLab.Quizzes) window.TrigLab.Quizzes.initAll();
    initSelfReflect();
  });
})();
