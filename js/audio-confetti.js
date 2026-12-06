/* ==========================================================================
   Skyline Lab — Audio Synth (Web Audio API) & Canvas Confetti Engine
   Zero external dependencies; works cleanly offline / file:///.
   ========================================================================== */
(function () {
  window.TrigLab = window.TrigLab || {};

  var STORAGE_MUTE_KEY = 'skyline_trig_muted';

  var AudioEngine = {
    ctx: null,
    muted: localStorage.getItem(STORAGE_MUTE_KEY) === 'true',

    _getCtx: function () {
      if (this.muted) return null;
      if (!this.ctx) {
        var Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return null;
        try {
          this.ctx = new Ctor();
        } catch (e) {
          return null;
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        try { this.ctx.resume(); } catch (e) {}
      }
      return this.ctx;
    },

    setMuted: function (val) {
      this.muted = !!val;
      try { localStorage.setItem(STORAGE_MUTE_KEY, String(this.muted)); } catch (e) {}
    },

    _tone: function (freq, duration, type, volume, delay) {
      var ctx = this._getCtx();
      if (!ctx) return;
      try {
        var now = ctx.currentTime + (delay || 0);
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(volume || 0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (e) {}
    },

    playClick: function () {
      this._tone(520, 0.05, 'triangle', 0.06, 0);
    },

    playTick: function () {
      this._tone(680, 0.03, 'sine', 0.04, 0);
    },

    playCorrect: function () {
      this._tone(523.25, 0.14, 'triangle', 0.09, 0);
      this._tone(659.25, 0.16, 'triangle', 0.09, 0.09);
      this._tone(783.99, 0.24, 'triangle', 0.1, 0.18);
    },

    playWrong: function () {
      this._tone(240, 0.16, 'sawtooth', 0.06, 0);
      this._tone(185, 0.22, 'sawtooth', 0.06, 0.12);
    },

    playFanfare: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < notes.length; i++) {
        this._tone(notes[i], 0.26, 'triangle', 0.1, i * 0.1);
      }
    }
  };

  /* ----------------------------------------------------------------------
     Confetti Particle Celebration
     ---------------------------------------------------------------------- */
  var COLORS = ['#F04E45', '#0FA968', '#2563EB', '#F59E0B', '#0D9488', '#0284C7'];

  var Confetti = {
    canvas: null,
    ctx: null,
    particles: [],
    rafId: null,

    _ensureCanvas: function () {
      if (!this.canvas) {
        this.canvas = document.getElementById('confetti-canvas');
        if (this.canvas) {
          this.ctx = this.canvas.getContext('2d');
          this._resize();
          var self = this;
          window.addEventListener('resize', function () { self._resize(); });
        }
      }
      return this.ctx;
    },

    _resize: function () {
      if (!this.canvas) return;
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    },

    burst: function (originEl, count) {
      if (!this._ensureCanvas()) return;
      var x = window.innerWidth / 2;
      var y = window.innerHeight * 0.45;
      if (originEl && originEl.getBoundingClientRect) {
        var r = originEl.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      var n = count || 55;
      for (var i = 0; i < n; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 4 + Math.random() * 9;
        this.particles.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.24,
          color: COLORS[i % COLORS.length],
          alpha: 1
        });
      }
      if (!this.rafId) this._loop();
    },

    celebrate: function () {
      if (!this._ensureCanvas()) return;
      var w = window.innerWidth;
      var h = window.innerHeight;
      for (var s = 0; s < 3; s++) {
        var cx = w * (0.25 + s * 0.25);
        var cy = h * 0.35;
        for (var i = 0; i < 40; i++) {
          var angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.8;
          var speed = 5 + Math.random() * 10;
          this.particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            w: 7 + Math.random() * 6,
            h: 4 + Math.random() * 6,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 0.25,
            color: COLORS[i % COLORS.length],
            alpha: 1
          });
        }
      }
      if (!this.rafId) this._loop();
    },

    _loop: function () {
      var self = this;
      var ctx = this.ctx;
      var c = this.canvas;
      ctx.clearRect(0, 0, c.width, c.height);

      for (var i = this.particles.length - 1; i >= 0; i--) {
        var p = this.particles[i];
        p.vy += 0.24; // gravity
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > c.height * 0.75) p.alpha -= 0.025;

        if (p.alpha <= 0 || p.y > c.height + 30) {
          this.particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(function () { self._loop(); });
      } else {
        ctx.clearRect(0, 0, c.width, c.height);
        this.rafId = null;
      }
    }
  };

  window.TrigLab.Audio = AudioEngine;
  window.TrigLab.Confetti = Confetti;
})();
