/* ==========================================================================
   Skyline Lab — Interactive Motion Diagrams & 3D Triangle Hunter
   ========================================================================== */
(function () {
  window.TrigLab = window.TrigLab || {};

  var DEG = Math.PI / 180;
  function $(id) { return document.getElementById(id); }

  function svgEl(tag, attrs, text) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) {
          el.setAttribute(k, attrs[k]);
        }
      }
    }
    if (text !== undefined) el.textContent = text;
    return el;
  }

  /* ----------------------------------------------------------------------
     0. Hero: River Surveyor Theodolite Motion Diagram (p. 106)
     ---------------------------------------------------------------------- */
  function initRiverHero() {
    var thetaIn = $('hero-theta');
    var pqIn = $('hero-pq');
    if (!thetaIn || !pqIn) return;

    function update() {
      var theta = Number(thetaIn.value);
      var pq = Number(pqIn.value);
      var tanVal = Math.tan(theta * DEG);
      var width = pq * tanVal;

      $('hero-theta-val').textContent = theta + '°';
      $('hero-pq-val').textContent = pq + ' m';
      $('hero-angle-badge').textContent = 'θ = ' + theta + '°';
      $('hero-tan-out').textContent = tanVal.toFixed(3);
      $('hero-width-out').textContent = width.toFixed(1) + ' m';
      $('river-pq-txt').textContent = 'PQ = ' + pq + ' m';
      $('river-pr-txt').textContent = 'PR = ' + width.toFixed(1) + ' m';

      // Geometry inside SVG: P=(370,225), R=(370,90) -> PR=135px fixed visually for clarity,
      // Q moves horizontally so visual angle matches theta!
      var prPx = 135;
      var pqPx = Math.max(52, Math.min(310, prPx / tanVal));
      var qx = 370 - pqPx;
      var qy = 225;

      $('river-tri').setAttribute('points', '370,225 ' + qx.toFixed(1) + ',225 370,90');
      $('river-pq').setAttribute('x1', qx.toFixed(1));
      $('river-qr').setAttribute('x1', qx.toFixed(1));
      $('river-theodolite').setAttribute('transform', 'translate(' + qx.toFixed(1) + ',225)');
      $('river-q-lbl').setAttribute('x', (qx - 20).toFixed(1));
      $('river-pq-tag').setAttribute('transform', 'translate(' + ((qx + 370) / 2).toFixed(1) + ',248)');

      // Angle arc at Q
      var rad = 34;
      var angActual = Math.atan2(prPx, pqPx);
      var ax = qx + rad * Math.cos(angActual);
      var ay = qy - rad * Math.sin(angActual);
      $('river-arc').setAttribute('d', 'M' + (qx + rad) + ',' + qy + ' A' + rad + ',' + rad + ' 0 0,0 ' + ax.toFixed(1) + ',' + ay.toFixed(1) + ' L' + qx + ',' + qy + ' Z');
      $('river-theta-lbl').setAttribute('x', (qx + 40).toFixed(1));
      $('river-theta-lbl').setAttribute('y', (qy - 9).toFixed(1));
    }

    thetaIn.addEventListener('input', update);
    pqIn.addEventListener('input', update);
    update();
  }

  /* ----------------------------------------------------------------------
     1. Chapter 1: Angle-Swap Morphing Triangle (p. 108)
     ---------------------------------------------------------------------- */
  function initAngleSwapLab() {
    var svg = $('svg-angle-swap');
    if (!svg) return;

    var gridG = $('swap-grid');
    for (var gx = 40; gx < 520; gx += 30) {
      gridG.appendChild(svgEl('line', { x1: gx, y1: 0, x2: gx, y2: 300, stroke: '#cbd5e1', 'stroke-width': 1 }));
    }
    for (var gy = 30; gy < 300; gy += 30) {
      gridG.appendChild(svgEl('line', { x1: 0, y1: gy, x2: 520, y2: gy, stroke: '#cbd5e1', 'stroke-width': 1 }));
    }

    var PRESETS = {
      std: { P: [120, 62], Q: [120, 240], R: [405, 240], lblP: [100, 56], lblQ: [100, 256], lblR: [420, 246] },
      rot: { P: [280, 56], Q: [155, 215], R: [410, 240], lblP: [282, 44], lblQ: [135, 224], lblR: [422, 248] },
      flip: { P: [400, 232], Q: [400, 64], R: [115, 64], lblP: [414, 244], lblQ: [414, 62], lblR: [95, 62] }
    };

    var state = { orient: 'std', ref: 'R' };

    function norm(vx, vy) {
      var len = Math.hypot(vx, vy) || 1;
      return [vx / len, vy / len];
    }

    function render() {
      var g = PRESETS[state.orient];
      var P = g.P, Q = g.Q, R = g.R;

      $('swap-fill').setAttribute('points', P.join(',') + ' ' + Q.join(',') + ' ' + R.join(','));

      // Hypotenuse is always PR
      $('swap-side-hyp').setAttribute('x1', P[0]); $('swap-side-hyp').setAttribute('y1', P[1]);
      $('swap-side-hyp').setAttribute('x2', R[0]); $('swap-side-hyp').setAttribute('y2', R[1]);
      // PQ
      $('swap-side-pq').setAttribute('x1', P[0]); $('swap-side-pq').setAttribute('y1', P[1]);
      $('swap-side-pq').setAttribute('x2', Q[0]); $('swap-side-pq').setAttribute('y2', Q[1]);
      // QR
      $('swap-side-qr').setAttribute('x1', Q[0]); $('swap-side-qr').setAttribute('y1', Q[1]);
      $('swap-side-qr').setAttribute('x2', R[0]); $('swap-side-qr').setAttribute('y2', R[1]);

      // Right angle square at Q
      var uQP = norm(P[0] - Q[0], P[1] - Q[1]);
      var uQR = norm(R[0] - Q[0], R[1] - Q[1]);
      var s = 16;
      var p1 = [Q[0] + uQP[0] * s, Q[1] + uQP[1] * s];
      var p2 = [p1[0] + uQR[0] * s, p1[1] + uQR[1] * s];
      var p3 = [Q[0] + uQR[0] * s, Q[1] + uQR[1] * s];
      $('swap-right-mark').setAttribute('d', 'M' + p1[0] + ',' + p1[1] + ' L' + p2[0] + ',' + p2[1] + ' L' + p3[0] + ',' + p3[1]);

      // Vertex labels
      $('swap-lbl-p').setAttribute('x', g.lblP[0]); $('swap-lbl-p').setAttribute('y', g.lblP[1]);
      $('swap-lbl-q').setAttribute('x', g.lblQ[0]); $('swap-lbl-q').setAttribute('y', g.lblQ[1]);
      $('swap-lbl-r').setAttribute('x', g.lblR[0]); $('swap-lbl-r').setAttribute('y', g.lblR[1]);

      // Colors based on ref angle
      var pqIsOpp = state.ref === 'R';
      var oppColor = '#f04e45', adjColor = '#0fa968';
      $('swap-side-pq').setAttribute('stroke', pqIsOpp ? oppColor : adjColor);
      $('swap-side-qr').setAttribute('stroke', pqIsOpp ? adjColor : oppColor);

      // Update floating pills
      var midHyp = [(P[0] + R[0]) / 2, (P[1] + R[1]) / 2];
      var midPQ = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
      var midQR = [(Q[0] + R[0]) / 2, (Q[1] + R[1]) / 2];
      var cx = (P[0] + Q[0] + R[0]) / 3, cy = (P[1] + Q[1] + R[1]) / 3;

      function pushOut(pt, dist) {
        var d = norm(pt[0] - cx, pt[1] - cy);
        return [pt[0] + d[0] * dist, pt[1] + d[1] * dist];
      }
      var hp = pushOut(midHyp, 28);
      var pp = pushOut(midPQ, 42);
      var qp = pushOut(midQR, 28);
      $('swap-pill-hyp').setAttribute('transform', 'translate(' + hp[0].toFixed(1) + ',' + hp[1].toFixed(1) + ')');
      $('swap-pill-pq').setAttribute('transform', 'translate(' + pp[0].toFixed(1) + ',' + pp[1].toFixed(1) + ')');
      $('swap-pill-qr').setAttribute('transform', 'translate(' + qp[0].toFixed(1) + ',' + qp[1].toFixed(1) + ')');

      var pqRect = $('swap-pill-pq').querySelector('rect');
      var pqTxt = $('swap-txt-pq');
      var qrRect = $('swap-pill-qr').querySelector('rect');
      var qrTxt = $('swap-txt-qr');

      if (pqIsOpp) {
        pqRect.setAttribute('fill', '#fff0ef'); pqRect.setAttribute('stroke', oppColor);
        pqTxt.setAttribute('fill', oppColor); pqTxt.textContent = 'Opposite (PQ)';
        qrRect.setAttribute('fill', '#ecfdf4'); qrRect.setAttribute('stroke', adjColor);
        qrTxt.setAttribute('fill', adjColor); qrTxt.textContent = 'Adjacent (QR)';
      } else {
        pqRect.setAttribute('fill', '#ecfdf4'); pqRect.setAttribute('stroke', adjColor);
        pqTxt.setAttribute('fill', adjColor); pqTxt.textContent = 'Adjacent (PQ)';
        qrRect.setAttribute('fill', '#fff0ef'); qrRect.setAttribute('stroke', oppColor);
        qrTxt.setAttribute('fill', oppColor); qrTxt.textContent = 'Opposite (QR)';
      }

      // Sightline beam & Angle Arc
      var V = state.ref === 'R' ? R : P;
      var target = state.ref === 'R' ? midPQ : midQR;
      $('swap-beam').setAttribute('x1', V[0]); $('swap-beam').setAttribute('y1', V[1]);
      $('swap-beam').setAttribute('x2', target[0]); $('swap-beam').setAttribute('y2', target[1]);

      var A = state.ref === 'R' ? Q : Q;
      var B = state.ref === 'R' ? P : R;
      var uVA = norm(A[0] - V[0], A[1] - V[1]);
      var uVB = norm(B[0] - V[0], B[1] - V[1]);
      var ar = 38;
      var sA = [V[0] + uVA[0] * ar, V[1] + uVA[1] * ar];
      var sB = [V[0] + uVB[0] * ar, V[1] + uVB[1] * ar];
      var cross = uVA[0] * uVB[1] - uVA[1] * uVB[0];
      var sweep = cross < 0 ? 0 : 1;
      $('swap-arc').setAttribute('d', 'M' + sA[0].toFixed(1) + ',' + sA[1].toFixed(1) + ' A' + ar + ',' + ar + ' 0 0,' + sweep + ' ' + sB[0].toFixed(1) + ',' + sB[1].toFixed(1) + ' L' + V[0] + ',' + V[1] + ' Z');

      var bis = norm(uVA[0] + uVB[0], uVA[1] + uVB[1]);
      $('swap-lbl-ang').setAttribute('x', (V[0] + bis[0] * 52).toFixed(1));
      $('swap-lbl-ang').setAttribute('y', (V[1] + bis[1] * 52 + 4).toFixed(1));
      $('swap-lbl-ang').textContent = state.ref === 'R' ? 'x' : 'y';
    }

    $('swap-orient-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-orient]');
      if (!btn) return;
      state.orient = btn.getAttribute('data-orient');
      var all = $('swap-orient-tabs').querySelectorAll('.tab-btn');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
      btn.classList.add('active');
      window.TrigLab.Audio.playClick();
      render();
    });

    $('btn-ref-r').addEventListener('click', function () {
      state.ref = 'R';
      $('btn-ref-r').className = 'btn btn-sm btn-primary';
      $('btn-ref-p').className = 'btn btn-sm btn-secondary';
      window.TrigLab.Audio.playClick();
      render();
    });

    $('btn-ref-p').addEventListener('click', function () {
      state.ref = 'P';
      $('btn-ref-p').className = 'btn btn-sm btn-primary';
      $('btn-ref-r').className = 'btn btn-sm btn-secondary';
      window.TrigLab.Audio.playClick();
      render();
    });

    render();
  }

  /* ----------------------------------------------------------------------
     2. Chapter 2: Scaling Lab (Brainstorming 1, p. 110)
     ---------------------------------------------------------------------- */
  function initScalingLab() {
    var slider = $('scale-slider');
    if (!slider) return;

    var gridG = $('scale-grid');
    var cutsG = $('scale-cuts');
    // 16 x 12 units -> 20px per unit starting at P=(80, 270)
    var P = [80, 270], u = 20;
    for (var i = 0; i <= 16; i++) {
      var x = P[0] + i * u;
      gridG.appendChild(svgEl('line', { x1: x, y1: 30, x2: x, y2: 270, stroke: '#e2e8f0', 'stroke-width': 1 }));
    }
    for (var j = 0; j <= 12; j++) {
      var y = P[1] - j * u;
      gridG.appendChild(svgEl('line', { x1: 80, y1: y, x2: 400, y2: y, stroke: '#e2e8f0', 'stroke-width': 1 }));
    }

    // Draw all 4 nested vertical cuts R1Q1, R2Q2, R3Q3, RQ with labels & 90° marks
    var cuts = [
      { k: 1, qLbl: 'Q₁', rLbl: 'R₁', rDx: -14, rDy: -8 },
      { k: 2, qLbl: 'Q₂', rLbl: 'R₂', rDx: -14, rDy: -8 },
      { k: 3, qLbl: 'Q₃', rLbl: 'R₃', rDx: -14, rDy: -8 },
      { k: 4, qLbl: 'Q', rLbl: 'R', rDx: 10, rDy: 4 }
    ];
    if (cutsG) {
      cuts.forEach(function (c) {
        var cx = P[0] + 4 * c.k * u;
        var cyTop = P[1] - 3 * c.k * u;
        cutsG.appendChild(svgEl('line', {
          x1: cx, y1: P[1], x2: cx, y2: cyTop,
          stroke: '#94a3b8', 'stroke-width': 1.6, 'stroke-dasharray': '4 3'
        }));
        cutsG.appendChild(svgEl('polyline', {
          points: (cx - 9) + ',' + P[1] + ' ' + (cx - 9) + ',' + (P[1] - 9) + ' ' + cx + ',' + (P[1] - 9),
          fill: 'none', stroke: '#94a3b8', 'stroke-width': 1.4
        }));
        cutsG.appendChild(svgEl('circle', { cx: cx, cy: cyTop, r: 3, fill: '#64748b' }));
        cutsG.appendChild(svgEl('text', {
          x: cx, y: P[1] + 17, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: '#475569'
        }, c.qLbl));
        cutsG.appendChild(svgEl('text', {
          x: cx + c.rDx, y: cyTop + c.rDy, 'font-size': 12, 'font-weight': 800, fill: '#475569'
        }, c.rLbl));
      });
    }

    var snaps = document.querySelectorAll('.scale-snap');
    var tableRows = document.querySelectorAll('#scale-ratio-tbody tr');

    function update() {
      var k = Number(slider.value);
      var opp = 3 * k;
      var adj = 4 * k;
      var hyp = 5 * k;

      var qx = P[0] + adj * u;
      var qy = P[1];
      var ry = P[1] - opp * u;

      $('scale-poly').setAttribute('points', P[0] + ',' + P[1] + ' ' + qx.toFixed(1) + ',' + qy + ' ' + qx.toFixed(1) + ',' + ry.toFixed(1));
      $('scale-adj').setAttribute('x2', qx.toFixed(1));
      $('scale-opp').setAttribute('x1', qx.toFixed(1)); $('scale-opp').setAttribute('x2', qx.toFixed(1)); $('scale-opp').setAttribute('y2', ry.toFixed(1));
      $('scale-hyp').setAttribute('x2', qx.toFixed(1)); $('scale-hyp').setAttribute('y2', ry.toFixed(1));
      $('scale-rt').setAttribute('points', (qx - 12).toFixed(1) + ',' + qy + ' ' + (qx - 12).toFixed(1) + ',' + (qy - 12) + ' ' + qx.toFixed(1) + ',' + (qy - 12));

      var fmt = function (n) { return Number.isInteger(n) ? String(n) : n.toFixed(1); };
      $('scale-lbl-opp').setAttribute('x', (qx + 12).toFixed(1));
      $('scale-lbl-opp').setAttribute('y', ((qy + ry) / 2 + 5).toFixed(1));
      $('scale-lbl-opp').textContent = fmt(opp);

      $('scale-lbl-adj').setAttribute('x', ((P[0] + qx) / 2).toFixed(1));
      $('scale-lbl-adj').textContent = fmt(adj);

      $('scale-lbl-hyp').setAttribute('x', ((P[0] + qx) / 2 - 22).toFixed(1));
      $('scale-lbl-hyp').setAttribute('y', ((P[1] + ry) / 2 - 10).toFixed(1));
      $('scale-lbl-hyp').textContent = fmt(hyp);

      $('scale-k-val').textContent = 'k = ' + fmt(k) + ' (' + fmt(opp) + '-' + fmt(adj) + '-' + fmt(hyp) + ')';
      $('scale-sin-frac').textContent = fmt(opp) + ' / ' + fmt(hyp);
      $('scale-cos-frac').textContent = fmt(adj) + ' / ' + fmt(hyp);
      $('scale-tan-frac').textContent = fmt(opp) + ' / ' + fmt(adj);

      var pythEl = $('scale-pyth-out');
      if (pythEl) {
        var sub = k === 1 ? '₁' : k === 2 ? '₂' : k === 3 ? '₃' : '';
        var lblPr = Number.isInteger(k) ? ('PR' + sub) : 'PRₖ';
        var sumSq = adj * adj + opp * opp;
        var sqText = Number.isInteger(sumSq) ? String(sumSq) : sumSq.toFixed(2);
        pythEl.textContent = lblPr + ' = √(' + fmt(adj) + '² + ' + fmt(opp) + '²) = √' + sqText + ' = ' + fmt(hyp);
      }

      for (var s = 0; s < snaps.length; s++) {
        var sk = Number(snaps[s].getAttribute('data-k'));
        snaps[s].className = 'btn btn-sm scale-snap ' + (Math.abs(k - sk) < 0.05 ? 'btn-primary' : 'btn-secondary');
      }
      for (var r = 0; r < tableRows.length; r++) {
        var rk = Number(tableRows[r].getAttribute('data-k'));
        tableRows[r].classList.toggle('active-row', Math.abs(k - rk) < 0.05);
      }
    }

    slider.addEventListener('input', update);
    for (var s = 0; s < snaps.length; s++) {
      snaps[s].addEventListener('click', function () {
        slider.value = this.getAttribute('data-k');
        window.TrigLab.Audio.playClick();
        update();
      });
    }
    for (var r = 0; r < tableRows.length; r++) {
      tableRows[r].addEventListener('click', function () {
        slider.value = this.getAttribute('data-k');
        window.TrigLab.Audio.playClick();
        update();
      });
    }
    update();
  }

  function initCh2InsightLabs() {
    var discBtn = $('ch2-disc-btn');
    var discAns = $('ch2-disc-ans');
    if (discBtn && discAns) {
      discBtn.addEventListener('click', function () {
        var isHidden = discAns.hidden;
        discAns.hidden = !isHidden;
        discBtn.setAttribute('aria-expanded', String(isHidden));
        discBtn.textContent = isHidden ? 'Hide Answers' : 'Show Answers';
        window.TrigLab.Audio.playClick();
      });
    }

    // Angle-Swap Complementarity Lab (Example 2, p. 111)
    var compBtnX = $('ch2-comp-btn-x');
    var compBtnY = $('ch2-comp-btn-y');
    if (compBtnX && compBtnY) {
      function setComp(angle) {
        var isX = angle === 'x';
        compBtnX.className = 'btn btn-sm ' + (isX ? 'btn-primary' : 'btn-secondary');
        compBtnY.className = 'btn btn-sm ' + (!isX ? 'btn-primary' : 'btn-secondary');

        // Triangle Q=(65,155), R=(65,32), P=(285,155)
        var oppLine = $('ch2-comp-opp');
        var adjLine = $('ch2-comp-adj');
        var beam = $('ch2-comp-beam');
        var arc = $('ch2-comp-arc');
        var pqLbl = $('ch2-comp-ang-lbl');
        var qrLbl = $('ch2-comp-qr-lbl');
        var readout = $('ch2-comp-readout');

        if (isX) {
          oppLine.setAttribute('x1', '65'); oppLine.setAttribute('y1', '32');
          oppLine.setAttribute('x2', '65'); oppLine.setAttribute('y2', '155');
          adjLine.setAttribute('x1', '65'); adjLine.setAttribute('y1', '155');
          adjLine.setAttribute('x2', '285'); adjLine.setAttribute('y2', '155');
          beam.setAttribute('x1', '285'); beam.setAttribute('y1', '155');
          beam.setAttribute('x2', '65'); beam.setAttribute('y2', '93.5');
          arc.setAttribute('d', 'M251,155 A34,34 0 0,1 255.3,138.4 L285,155 Z');
          pqLbl.setAttribute('fill', '#0fa968'); pqLbl.textContent = 'Adj = PQ';
          qrLbl.setAttribute('fill', '#f04e45'); qrLbl.textContent = 'Opp = QR';
          readout.innerHTML = '<strong>From ∠x (at P):</strong> <span class="mono">sin x = QR/PR</span>, <span class="mono">cos x = PQ/PR</span>, <span class="mono">tan x = QR/PQ</span>.<br />Swapping to <span class="c-ang">∠y</span> flips Opp &amp; Adj ⇒ <span class="mono c-vio">sin x = cos y, cos x = sin y, tan x = 1 / tan y</span>!';
        } else {
          oppLine.setAttribute('x1', '65'); oppLine.setAttribute('y1', '155');
          oppLine.setAttribute('x2', '285'); oppLine.setAttribute('y2', '155');
          adjLine.setAttribute('x1', '65'); adjLine.setAttribute('y1', '32');
          adjLine.setAttribute('x2', '65'); adjLine.setAttribute('y2', '155');
          beam.setAttribute('x1', '65'); beam.setAttribute('y1', '32');
          beam.setAttribute('x2', '175'); beam.setAttribute('y2', '155');
          arc.setAttribute('d', 'M65,66 A34,34 0 0,0 94.7,48.6 L65,32 Z');
          pqLbl.setAttribute('fill', '#f04e45'); pqLbl.textContent = 'Opp = PQ';
          qrLbl.setAttribute('fill', '#0fa968'); qrLbl.textContent = 'Adj = QR';
          readout.innerHTML = '<strong>From ∠y (at R):</strong> <span class="mono">sin y = PQ/PR</span>, <span class="mono">cos y = QR/PR</span>, <span class="mono">tan y = PQ/QR</span>.<br />Compare with <span class="c-ang">∠x</span> ⇒ <span class="mono c-vio">sin y = cos x, cos y = sin x, tan y = 1 / tan x</span>!';
        }
      }

      compBtnX.addEventListener('click', function () {
        window.TrigLab.Audio.playClick();
        setComp('x');
      });
      compBtnY.addEventListener('click', function () {
        window.TrigLab.Audio.playClick();
        setComp('y');
      });
    }

    // Altitude-Split Caution Lab (Mind Test 5.1b, p. 111)
    var altBtnX = $('ch2-alt-btn-x');
    var altBtnY = $('ch2-alt-btn-y');
    if (altBtnX && altBtnY) {
      function setAlt(angle) {
        var isX = angle === 'x';
        altBtnX.className = 'btn btn-sm ' + (isX ? 'btn-primary' : 'btn-secondary');
        altBtnY.className = 'btn btn-sm ' + (!isX ? 'btn-primary' : 'btn-secondary');

        var triPqs = $('ch2-alt-tri-pqs');
        var triRqs = $('ch2-alt-tri-rqs');
        var adjLine = $('ch2-alt-adj');
        var hypLine = $('ch2-alt-hyp');
        var badge = $('ch2-alt-badge');
        var readout = $('ch2-alt-readout');

        if (isX) {
          triPqs.setAttribute('fill', 'rgba(245,158,11,0.18)');
          triRqs.setAttribute('fill', 'rgba(148,163,184,0.08)');
          adjLine.setAttribute('x1', '85'); adjLine.setAttribute('y1', '155');
          adjLine.setAttribute('x2', '150'); adjLine.setAttribute('y2', '155');
          hypLine.setAttribute('x1', '85'); hypLine.setAttribute('y1', '155');
          hypLine.setAttribute('x2', '150'); hypLine.setAttribute('y2', '25');
          badge.textContent = '△PQS · Hyp = PQ';
          readout.innerHTML = '<strong>Evaluating ∠x:</strong> Always check the <span class="mono">90°</span> square at <strong>S</strong>! Use right-angled <strong>△PQS</strong> (<span class="c-hyp">Hyp = PQ</span>, <span class="c-opp">Opp = QS</span>, <span class="c-adj">Adj = PS</span>).';
        } else {
          triPqs.setAttribute('fill', 'rgba(148,163,184,0.08)');
          triRqs.setAttribute('fill', 'rgba(245,158,11,0.18)');
          adjLine.setAttribute('x1', '150'); adjLine.setAttribute('y1', '155');
          adjLine.setAttribute('x2', '270'); adjLine.setAttribute('y2', '155');
          hypLine.setAttribute('x1', '270'); hypLine.setAttribute('y1', '155');
          hypLine.setAttribute('x2', '150'); hypLine.setAttribute('y2', '25');
          badge.textContent = '△RQS · Hyp = QR';
          readout.innerHTML = '<strong>Evaluating ∠y:</strong> Outer ∠Q is not 90°! Use right-angled <strong>△RQS</strong> (<span class="c-hyp">Hyp = QR</span>, <span class="c-opp">Opp = QS</span>, <span class="c-adj">Adj = RS</span>).';
        }
      }

      altBtnX.addEventListener('click', function () {
        window.TrigLab.Audio.playClick();
        setAlt('x');
      });
      altBtnY.addEventListener('click', function () {
        window.TrigLab.Audio.playClick();
        setAlt('y');
      });
    }
  }

  /* ----------------------------------------------------------------------
     3. Chapter 3: Live Angle Sweeper 0-90° (Brainstorming 2, pp. 112-113)
     ---------------------------------------------------------------------- */
  function initAngleSweeperLab() {
    var slider = $('sweep-slider');
    var svg = $('svg-sweeper');
    if (!slider || !svg) return;

    var ox = 90, oy = 265, R = 210;

    // Precompute mini curves inside panel (x: 22..155 for 0..90 deg, y: 210..50 for 0..1)
    function buildCurves() {
      var dSin = '', dCos = '', dTan = '';
      for (var deg = 0; deg <= 90; deg += 2) {
        var px = 22 + (deg / 90) * 133;
        var sY = 210 - Math.sin(deg * DEG) * 160;
        var cY = 210 - Math.cos(deg * DEG) * 160;
        dSin += (deg === 0 ? 'M' : 'L') + px.toFixed(1) + ',' + sY.toFixed(1) + ' ';
        dCos += (deg === 0 ? 'M' : 'L') + px.toFixed(1) + ',' + cY.toFixed(1) + ' ';
        if (deg <= 76) {
          var tY = 210 - Math.min(1, Math.tan(deg * DEG) / 4) * 160;
          dTan += (deg === 0 ? 'M' : 'L') + px.toFixed(1) + ',' + tY.toFixed(1) + ' ';
        }
      }
      $('curve-sin').setAttribute('d', dSin);
      $('curve-cos').setAttribute('d', dCos);
      $('curve-tan').setAttribute('d', dTan);
    }
    buildCurves();

    var playing = false;
    var rafId = null;

    function update(degVal) {
      var deg = Math.max(0, Math.min(90, Number(degVal)));
      slider.value = deg;
      $('sweep-slider-val').textContent = deg + '°';

      var rad = deg * DEG;
      var sVal = Math.sin(rad);
      var cVal = Math.cos(rad);
      var is90 = deg === 90;
      var tVal = is90 ? Infinity : Math.tan(rad);

      var hx = ox + R * cVal;
      var hy = oy - R * sVal;

      $('sweep-tri').setAttribute('points', ox + ',' + oy + ' ' + hx.toFixed(1) + ',' + oy + ' ' + hx.toFixed(1) + ',' + hy.toFixed(1));
      $('sweep-adj').setAttribute('x2', hx.toFixed(1));
      $('sweep-opp').setAttribute('x1', hx.toFixed(1)); $('sweep-opp').setAttribute('x2', hx.toFixed(1)); $('sweep-opp').setAttribute('y2', hy.toFixed(1));
      $('sweep-hyp').setAttribute('x2', hx.toFixed(1)); $('sweep-hyp').setAttribute('y2', hy.toFixed(1));
      $('sweep-handle').setAttribute('cx', hx.toFixed(1)); $('sweep-handle').setAttribute('cy', hy.toFixed(1));

      if (deg > 4 && deg < 86) {
        $('sweep-rt').setAttribute('points', (hx - 12).toFixed(1) + ',' + oy + ' ' + (hx - 12).toFixed(1) + ',' + (oy - 12) + ' ' + hx.toFixed(1) + ',' + (oy - 12));
        $('sweep-rt').style.display = 'inline';
      } else {
        $('sweep-rt').style.display = 'none';
      }

      var ar = 42;
      var ax = ox + ar * cVal;
      var ay = oy - ar * sVal;
      $('sweep-arc').setAttribute('d', deg === 0 ? '' : 'M' + (ox + ar) + ',' + oy + ' A' + ar + ',' + ar + ' 0 0,0 ' + ax.toFixed(1) + ',' + ay.toFixed(1) + ' L' + ox + ',' + oy + ' Z');
      $('sweep-ang-txt').textContent = deg + '°';

      // Panel dots
      var px = 22 + (deg / 90) * 133;
      $('curve-cursor').setAttribute('x1', px.toFixed(1));
      $('curve-cursor').setAttribute('x2', px.toFixed(1));
      $('dot-sin').setAttribute('cx', px.toFixed(1)); $('dot-sin').setAttribute('cy', (210 - sVal * 160).toFixed(1));
      $('dot-cos').setAttribute('cx', px.toFixed(1)); $('dot-cos').setAttribute('cy', (210 - cVal * 160).toFixed(1));
      $('dot-tan').setAttribute('cx', px.toFixed(1));
      $('dot-tan').setAttribute('cy', (is90 ? 45 : 210 - Math.min(1, tVal / 4) * 160).toFixed(1));

      // Gauges
      $('sweep-sin-val').textContent = sVal.toFixed(4);
      $('sweep-cos-val').textContent = cVal.toFixed(4);
      $('sweep-tan-val').textContent = is90 ? '∞ (Undefined)' : tVal.toFixed(4);

      $('sweep-sin-bar').style.width = (sVal * 100).toFixed(1) + '%';
      $('sweep-cos-bar').style.width = (cVal * 100).toFixed(1) + '%';
      $('sweep-tan-bar').style.width = (is90 ? 100 : Math.min(100, (tVal / 5) * 100)).toFixed(1) + '%';
    }

    slider.addEventListener('input', function () {
      stopPlay();
      update(slider.value);
    });

    // Pointer drag directly on protractor SVG handle
    var dragging = false;
    function pointerAngle(evt) {
      var rect = svg.getBoundingClientRect();
      var sx = (evt.clientX - rect.left) * (540 / rect.width);
      var sy = (evt.clientY - rect.top) * (310 / rect.height);
      var dx = Math.max(0, sx - ox);
      var dy = Math.max(0, oy - sy);
      var ang = Math.round(Math.atan2(dy, dx) / DEG);
      update(ang);
    }

    $('sweep-handle').addEventListener('pointerdown', function (e) {
      dragging = true;
      stopPlay();
      $('sweep-handle').setPointerCapture(e.pointerId);
    });
    svg.addEventListener('pointermove', function (e) {
      if (dragging) pointerAngle(e);
    });
    window.addEventListener('pointerup', function () { dragging = false; });

    function stopPlay() {
      playing = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      $('btn-sweep-play').textContent = '▶ Auto-Sweep';
    }

    var dir = 1;
    var curDeg = 40;
    function stepPlay() {
      if (!playing) return;
      curDeg += dir * 0.45;
      if (curDeg >= 89) { curDeg = 89; dir = -1; }
      if (curDeg <= 1) { curDeg = 1; dir = 1; }
      update(Math.round(curDeg));
      rafId = requestAnimationFrame(stepPlay);
    }

    $('btn-sweep-play').addEventListener('click', function () {
      window.TrigLab.Audio.playClick();
      if (playing) {
        stopPlay();
      } else {
        playing = true;
        curDeg = Number(slider.value);
        $('btn-sweep-play').textContent = '⏸ Pause';
        stepPlay();
      }
    });

    $('btn-sweep-0').addEventListener('click', function () { stopPlay(); window.TrigLab.Audio.playClick(); update(0); });
    $('btn-sweep-90').addEventListener('click', function () { stopPlay(); window.TrigLab.Audio.playClick(); update(90); });

    update(40);
  }

  /* ----------------------------------------------------------------------
     4. Chapter 4: Origami Proof Lab (p. 119)
     ---------------------------------------------------------------------- */
  function initOrigamiLab() {
    var svg = $('svg-origami');
    if (!svg) return;

    var state = { shape: 'equi', step: 1, hl: null };

    var CAPTIONS = {
      equi: {
        1: 'Step 1: Start with equilateral △PRS where every side is 2 units and every angle is 60°.',
        2: 'Step 2: Slice vertically down the symmetry line SQ! The base splits into 1 unit + 1 unit, and top ∠PSQ becomes 30°.',
        3: 'Step 3: By Pythagoras, height QS = √(2² − 1²) = √3. Now read 30° & 60° ratios straight off △PQS!'
      },
      isos: {
        1: 'Step 1: Start with an isosceles right-angled △KLM where legs KL = 1 and LM = 1.',
        2: 'Step 2: Because two legs are equal, both acute angles ∠LKM and ∠LMK must equal 45°!',
        3: 'Step 3: By Pythagoras, hypotenuse KM = √(1² + 1²) = √2. Read all 45° ratios from this single triangle!'
      }
    };

    var READOUTS = {
      'sin-30': 'sin 30° = Opp / Hyp = 1 / 2 (look from top 30° angle across to base 1)',
      'cos-30': 'cos 30° = Adj / Hyp = √3 / 2 (next to 30° is height √3, over hyp 2)',
      'tan-30': 'tan 30° = Opp / Adj = 1 / √3 (base 1 over height √3)',
      'sin-60': 'sin 60° = Opp / Hyp = √3 / 2 (across from 60° is height √3, over hyp 2)',
      'cos-60': 'cos 60° = Adj / Hyp = 1 / 2 (next to 60° is base 1, over hyp 2)',
      'tan-60': 'tan 60° = Opp / Adj = √3 / 1 = √3',
      'sin-45': 'sin 45° = Opp / Hyp = 1 / √2',
      'cos-45': 'cos 45° = Adj / Hyp = 1 / √2',
      'tan-45': 'tan 45° = Opp / Adj = 1 / 1 = 1'
    };

    function render() {
      svg.innerHTML = '';
      svg.appendChild(svgEl('rect', { width: 500, height: 280, fill: '#fffdf8' }));

      if (state.shape === 'equi') {
        var P = [130, 235], Q = [250, 235], R = [370, 235], S = [250, 35];
        if (state.step === 1) {
          svg.appendChild(svgEl('polygon', { points: P + ' ' + R + ' ' + S, fill: 'rgba(124,58,237,0.1)', stroke: '#7c3aed', 'stroke-width': 3.5 }));
          svg.appendChild(svgEl('text', { x: 170, y: 128, 'font-size': 15, 'font-weight': 800, fill: '#7c3aed' }, '2 units'));
          svg.appendChild(svgEl('text', { x: 300, y: 128, 'font-size': 15, 'font-weight': 800, fill: '#7c3aed' }, '2 units'));
          svg.appendChild(svgEl('text', { x: 230, y: 258, 'font-size': 15, 'font-weight': 800, fill: '#7c3aed' }, '2 units'));
          svg.appendChild(svgEl('text', { x: 325, y: 224, 'font-size': 14, 'font-weight': 800, fill: '#b45309' }, '60°'));
        } else {
          // Left half active triangle PQS
          svg.appendChild(svgEl('polygon', { points: P + ' ' + Q + ' ' + S, fill: 'rgba(124,58,237,0.12)' }));
          svg.appendChild(svgEl('polygon', { points: Q + ' ' + R + ' ' + S, fill: 'rgba(203,213,225,0.22)', stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
          // Right angle at Q
          svg.appendChild(svgEl('polyline', { points: '236,235 236,221 250,221', fill: 'none', stroke: '#161b26', 'stroke-width': 2 }));
          // Sides
          var hypCol = '#2563eb';
          var baseCol = (state.hl && (state.hl === 'sin-30' || state.hl === 'cos-60' || state.hl === 'tan-30' || state.hl === 'tan-60')) ? '#f04e45' : '#0fa968';
          var htCol = (state.hl && (state.hl === 'sin-60' || state.hl === 'cos-30' || state.hl === 'tan-30' || state.hl === 'tan-60')) ? '#f04e45' : '#0fa968';
          svg.appendChild(svgEl('line', { x1: P[0], y1: P[1], x2: S[0], y2: S[1], stroke: hypCol, 'stroke-width': 5 }));
          svg.appendChild(svgEl('line', { x1: P[0], y1: P[1], x2: Q[0], y2: Q[1], stroke: baseCol, 'stroke-width': 5 }));
          svg.appendChild(svgEl('line', { x1: Q[0], y1: Q[1], x2: S[0], y2: S[1], stroke: htCol, 'stroke-width': 5, 'stroke-dasharray': state.step === 2 ? '6 4' : '' }));

          svg.appendChild(svgEl('text', { x: 162, y: 128, 'font-size': 16, 'font-weight': 800, fill: hypCol }, '2'));
          svg.appendChild(svgEl('text', { x: 184, y: 256, 'font-size': 16, 'font-weight': 800, fill: baseCol }, '1'));
          svg.appendChild(svgEl('text', { x: 262, y: 145, 'font-size': 16, 'font-weight': 800, fill: htCol }, state.step === 3 ? '√3' : '?'));
          svg.appendChild(svgEl('text', { x: 215, y: 88, 'font-size': 14, 'font-weight': 800, fill: '#b45309' }, '30°'));
          svg.appendChild(svgEl('text', { x: 158, y: 224, 'font-size': 14, 'font-weight': 800, fill: '#b45309' }, '60°'));
        }
        svg.appendChild(svgEl('text', { x: 112, y: 244, 'font-size': 15, 'font-weight': 800 }, 'P'));
        svg.appendChild(svgEl('text', { x: 245, y: 256, 'font-size': 15, 'font-weight': 800 }, 'Q'));
        svg.appendChild(svgEl('text', { x: 378, y: 244, 'font-size': 15, 'font-weight': 800, fill: '#94a3b8' }, 'R'));
        svg.appendChild(svgEl('text', { x: 246, y: 24, 'font-size': 15, 'font-weight': 800 }, 'S'));
      } else {
        // Isosceles 45-45-90 triangle KLM
        var L = [155, 235], M = [335, 235], K = [155, 55];
        svg.appendChild(svgEl('polygon', { points: K + ' ' + L + ' ' + M, fill: 'rgba(14,165,233,0.1)' }));
        svg.appendChild(svgEl('polyline', { points: '155,219 171,219 171,235', fill: 'none', stroke: '#161b26', 'stroke-width': 2 }));
        svg.appendChild(svgEl('line', { x1: K[0], y1: K[1], x2: L[0], y2: L[1], stroke: '#f04e45', 'stroke-width': 5 }));
        svg.appendChild(svgEl('line', { x1: L[0], y1: L[1], x2: M[0], y2: M[1], stroke: '#0fa968', 'stroke-width': 5 }));
        svg.appendChild(svgEl('line', { x1: K[0], y1: K[1], x2: M[0], y2: M[1], stroke: '#2563eb', 'stroke-width': 5, 'stroke-dasharray': state.step < 3 ? '6 4' : '' }));

        svg.appendChild(svgEl('text', { x: 130, y: 150, 'font-size': 16, 'font-weight': 800, fill: '#f04e45' }, '1'));
        svg.appendChild(svgEl('text', { x: 240, y: 256, 'font-size': 16, 'font-weight': 800, fill: '#0fa968' }, '1'));
        svg.appendChild(svgEl('text', { x: 255, y: 136, 'font-size': 17, 'font-weight': 800, fill: '#2563eb' }, state.step === 3 ? '√2' : '?'));

        if (state.step >= 2) {
          svg.appendChild(svgEl('text', { x: 282, y: 222, 'font-size': 14, 'font-weight': 800, fill: '#b45309' }, '45°'));
          svg.appendChild(svgEl('text', { x: 166, y: 102, 'font-size': 14, 'font-weight': 800, fill: '#b45309' }, '45°'));
        }
        svg.appendChild(svgEl('text', { x: 144, y: 45, 'font-size': 15, 'font-weight': 800 }, 'K'));
        svg.appendChild(svgEl('text', { x: 136, y: 246, 'font-size': 15, 'font-weight': 800 }, 'L'));
        svg.appendChild(svgEl('text', { x: 344, y: 246, 'font-size': 15, 'font-weight': 800 }, 'M'));
      }

      $('origami-caption').textContent = CAPTIONS[state.shape][state.step];
    }

    $('origami-shape-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-shape]');
      if (!btn) return;
      state.shape = btn.getAttribute('data-shape');
      var all = $('origami-shape-tabs').querySelectorAll('.tab-btn');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
      btn.classList.add('active');
      window.TrigLab.Audio.playClick();
      render();
    });

    var stepBtns = document.querySelectorAll('.origami-step-btn');
    for (var i = 0; i < stepBtns.length; i++) {
      stepBtns[i].addEventListener('click', function () {
        state.step = Number(this.getAttribute('data-step'));
        for (var j = 0; j < stepBtns.length; j++) {
          stepBtns[j].className = 'btn btn-sm origami-step-btn ' + (stepBtns[j] === this ? 'btn-primary' : 'btn-secondary');
        }
        window.TrigLab.Audio.playClick();
        render();
      });
    }

    $('special-table').addEventListener('click', function (e) {
      var td = e.target.closest('.cell-btn');
      if (!td) return;
      var ang = td.getAttribute('data-angle');
      var fn = td.getAttribute('data-fn');
      state.shape = ang === '45' ? 'isos' : 'equi';
      state.step = 3;
      state.hl = fn + '-' + ang;

      // Sync tabs & step buttons
      var tabs = $('origami-shape-tabs').querySelectorAll('.tab-btn');
      tabs[0].classList.toggle('active', state.shape === 'equi');
      tabs[1].classList.toggle('active', state.shape === 'isos');
      for (var j = 0; j < stepBtns.length; j++) {
        stepBtns[j].className = 'btn btn-sm origami-step-btn ' + (j === 2 ? 'btn-primary' : 'btn-secondary');
      }

      var cells = $('special-table').querySelectorAll('.cell-btn');
      for (var c = 0; c < cells.length; c++) cells[c].classList.remove('active');
      td.classList.add('active');

      $('special-readout-text').textContent = READOUTS[state.hl] || '';
      window.TrigLab.Audio.playTick();
      render();
    });

    render();
  }

  /* ----------------------------------------------------------------------
     5A. Chapter 5: DMS <-> Decimal Live Converter (p. 120)
     ---------------------------------------------------------------------- */
  function initDmsConverter() {
    var decIn = $('dms-dec-in');
    var degIn = $('dms-deg-in');
    var minIn = $('dms-min-in');
    if (!decIn || !degIn || !minIn) return;

    function updateDecToDms() {
      var val = Math.max(0, Math.min(89.999, parseFloat(decIn.value) || 0));
      var d = Math.floor(val);
      var frac = +(val - d).toFixed(4);
      var minsExact = frac * 60;
      var m = Math.round(minsExact);
      if (m === 60) { d += 1; m = 0; }
      $('dms-out-str').textContent = d + '° ' + m + "'";
      $('dms-steps-1').textContent = d + '° + (' + frac + ' × 60)\' = ' + d + '° + ' + minsExact.toFixed(1).replace(/\.0$/, '') + '\' ≈ ' + d + '° ' + m + "'";
    }

    function updateDmsToDec() {
      var d = Math.max(0, Math.min(89, parseInt(degIn.value, 10) || 0));
      var m = Math.max(0, Math.min(59, parseInt(minIn.value, 10) || 0));
      var frac = m / 60;
      var total = d + frac;
      $('dec-out-str').textContent = total.toFixed(2).replace(/\.?0+$/, '') + '°';
      $('dms-steps-2').textContent = d + '° + (' + m + ' ÷ 60)° = ' + d + '° + ' + frac.toFixed(3).replace(/\.?0+$/, '') + '° = ' + total.toFixed(2).replace(/\.?0+$/, '') + '°';
    }

    decIn.addEventListener('input', updateDecToDms);
    degIn.addEventListener('input', updateDmsToDec);
    minIn.addEventListener('input', updateDmsToDec);

    var presets = document.querySelectorAll('.dms-preset');
    for (var i = 0; i < presets.length; i++) {
      presets[i].addEventListener('click', function () {
        decIn.value = this.getAttribute('data-dec');
        degIn.value = this.getAttribute('data-d');
        minIn.value = this.getAttribute('data-m');
        window.TrigLab.Audio.playClick();
        updateDecToDms();
        updateDmsToDec();
      });
    }

    updateDecToDms();
    updateDmsToDec();
  }

  /* ----------------------------------------------------------------------
     5B. Chapter 5: Smart Finger Scientific Calculator (pp. 121-122)
     ---------------------------------------------------------------------- */
  function initSmartCalculator() {
    var keysEl = $('calc-keys');
    if (!keysEl) return;

    var exprEl = $('calc-expr');
    var resEl = $('calc-res');
    var shiftInd = $('calc-shift-ind');

    var state = {
      shift: false,
      fn: 'sin',
      inv: false,
      tokens: ['45', '°', '6', "'"], // Preloaded Ex 13a
      lastAnswerDeg: null,
      demoTimer: null
    };

    function formatExpr() {
      var prefix = state.fn ? (state.fn + (state.inv ? '⁻¹ ' : ' ')) : '';
      return prefix + state.tokens.join('');
    }

    function parseAngleDeg() {
      var str = state.tokens.join('');
      var dmsMatch = str.match(/^(\d+(?:\.\d+)?)°(?:(\d+(?:\.\d+)?)'?)?$/);
      if (dmsMatch) {
        var d = parseFloat(dmsMatch[1]) || 0;
        var m = parseFloat(dmsMatch[2]) || 0;
        return d + m / 60;
      }
      return parseFloat(str);
    }

    function toDmsText(degVal) {
      var d = Math.floor(degVal);
      var remM = (degVal - d) * 60;
      var m = Math.floor(remM);
      var s = (remM - m) * 60;
      var roundedM = s >= 30 ? m + 1 : m;
      var roundedD = d;
      if (roundedM >= 60) { roundedD += 1; roundedM -= 60; }
      return {
        raw: d + '° ' + m + "' " + s.toFixed(2) + "''",
        rounded: roundedD + '° ' + roundedM + "'",
        sec: s
      };
    }

    function evaluate() {
      var val = parseAngleDeg();
      if (isNaN(val)) { resEl.textContent = 'Syntax Error'; return; }

      if (!state.fn) {
        resEl.textContent = String(val);
        return;
      }

      if (!state.inv) {
        var out = state.fn === 'sin' ? Math.sin(val * DEG)
                : state.fn === 'cos' ? Math.cos(val * DEG)
                : Math.tan(val * DEG);
        state.lastAnswerDeg = null;
        resEl.textContent = out.toFixed(4) + ' (' + out.toPrecision(8) + ')';
      } else {
        if ((state.fn === 'sin' || state.fn === 'cos') && (val < -1 || val > 1)) {
          resEl.textContent = 'Math Error (|x| ≤ 1)';
          return;
        }
        var rad = state.fn === 'sin' ? Math.asin(val)
                : state.fn === 'cos' ? Math.acos(val)
                : Math.atan(val);
        var deg = rad / DEG;
        state.lastAnswerDeg = deg;
        var dms = toDmsText(deg);
        resEl.textContent = deg.toFixed(1) + '°  |  ' + dms.rounded;
        $('calc-rounding-note').innerHTML =
          '<div class="callout-title">🔔 Smart Finger DMS Conversion</div>' +
          'Exact: <span class="mono">' + dms.raw + '</span> → Seconds = <strong>' + dms.sec.toFixed(2) + '\'\'</strong> ' +
          (dms.sec >= 30 ? '(≥ 30\'\', add +1\')' : '(< 30\'\', keep minute)') +
          ' → Rounded: <strong class="mono">' + dms.rounded + '</strong>';
      }
    }

    function setShift(on) {
      state.shift = on;
      shiftInd.style.opacity = on ? '1' : '0';
      var sBtn = keysEl.querySelector('[data-key="SHIFT"]');
      sBtn.classList.toggle('active', on);
    }

    function pressKey(k) {
      window.TrigLab.Audio.playTick();
      if (k === 'SHIFT') {
        setShift(!state.shift);
        return;
      }
      if (k === 'AC') {
        state.fn = null;
        state.inv = false;
        state.tokens = [];
        state.lastAnswerDeg = null;
        setShift(false);
        exprEl.textContent = '0';
        resEl.textContent = '0';
        return;
      }
      if (k === 'DEL') {
        state.tokens.pop();
        exprEl.textContent = formatExpr() || '0';
        return;
      }
      if (k === 'sin' || k === 'cos' || k === 'tan') {
        state.fn = k;
        state.inv = state.shift;
        state.tokens = [];
        state.lastAnswerDeg = null;
        setShift(false);
        exprEl.textContent = formatExpr();
        resEl.textContent = '…';
        return;
      }
      if (k === 'DMS') {
        if (state.lastAnswerDeg !== null) {
          var dms = toDmsText(state.lastAnswerDeg);
          resEl.textContent = dms.raw + ' ≈ ' + dms.rounded;
          return;
        }
        var hasDeg = state.tokens.indexOf('°') !== -1;
        state.tokens.push(hasDeg ? "'" : '°');
        exprEl.textContent = formatExpr();
        return;
      }
      if (k === '=') {
        evaluate();
        return;
      }
      state.tokens.push(k);
      exprEl.textContent = formatExpr();
    }

    keysEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-key]');
      if (!btn) return;
      if (state.demoTimer) { clearInterval(state.demoTimer); state.demoTimer = null; }
      pressKey(btn.getAttribute('data-key'));
    });

    // Animated Textbook Key-Sequence Demos
    var DEMOS = {
      ex13a: ['AC', 'sin', '4', '5', 'DMS', '6', 'DMS', '='],
      ex13b: ['AC', 'cos', '2', '0', '.', '7', '='],
      ex14a: ['AC', 'SHIFT', 'sin', '0', '.', '8', '3', '7', '7', '=', 'DMS'],
      ex14b: ['AC', 'SHIFT', 'cos', '0', '.', '7', '0', '2', '1', '=', 'DMS'],
      ex14c: ['AC', 'SHIFT', 'tan', '2', '.', '4', '8', '7', '6', '=', 'DMS']
    };

    var demoBtns = document.querySelectorAll('.calc-demo');
    for (var d = 0; d < demoBtns.length; d++) {
      demoBtns[d].addEventListener('click', function () {
        if (state.demoTimer) clearInterval(state.demoTimer);
        var seq = DEMOS[this.getAttribute('data-demo')];
        var idx = 0;
        state.demoTimer = setInterval(function () {
          var prevHl = keysEl.querySelector('.highlight');
          if (prevHl) prevHl.classList.remove('highlight');
          if (idx >= seq.length) {
            clearInterval(state.demoTimer);
            state.demoTimer = null;
            return;
          }
          var k = seq[idx++];
          var keyBtn = keysEl.querySelector('[data-key="' + k + '"]');
          if (keyBtn) keyBtn.classList.add('highlight');
          pressKey(k);
        }, 280);
      });
    }
  }

  /* ----------------------------------------------------------------------
     6A. Chapter 6: 2D Real-World Scene Lab (pp. 108, 123, 127)
     ---------------------------------------------------------------------- */
  function initScene2DLab() {
    var svg = $('svg-scene2d');
    var s1 = $('scene2d-s1');
    var s2 = $('scene2d-s2');
    if (!svg || !s1 || !s2) return;

    var scene = 'elev';

    function setupSliders() {
      if (scene === 'elev') {
        $('scene2d-s1-lbl').textContent = 'Angle of Elevation';
        s1.min = 20; s1.max = 75; s1.value = 55;
        $('scene2d-s2-lbl').textContent = 'Line-of-Sight Distance';
        s2.min = 60; s2.max = 220; s2.value = 145;
      } else if (scene === 'dep') {
        $('scene2d-s1-lbl').textContent = 'Angle of Depression';
        s1.min = 18; s1.max = 70; s1.value = 41;
        $('scene2d-s2-lbl').textContent = 'Horizontal Distance to Ship';
        s2.min = 80; s2.max = 300; s2.value = 200;
      } else {
        $('scene2d-s1-lbl').textContent = 'Eye Height (x)';
        s1.min = 1; s1.max = 2.2; s1.step = 0.1; s1.value = 1.5;
        $('scene2d-s2-lbl').textContent = 'Distance to Pole (z)';
        s2.min = 4; s2.max = 20; s2.step = 0.5; s2.value = 10;
      }
      if (scene !== 'pole') { s1.step = 1; s2.step = 1; }
    }

    function render() {
      svg.innerHTML = '';
      svg.appendChild(svgEl('rect', { width: 500, height: 290, fill: '#f0f9ff' }));
      var v1 = Number(s1.value);
      var v2 = Number(s2.value);

      if (scene === 'elev') {
        $('scene2d-s1-val').textContent = v1 + '°';
        $('scene2d-s2-val').textContent = v2 + ' m';
        var d = v2 * Math.cos(v1 * DEG);
        var h = v2 * Math.sin(v1 * DEG);

        // Ground
        svg.appendChild(svgEl('rect', { x: 0, y: 245, width: 500, height: 45, fill: '#bbf7d0' }));
        // Observer Aisyah on left (x=80, y=245)
        svg.appendChild(svgEl('circle', { cx: 80, cy: 215, r: 10, fill: '#f472b6' }));
        svg.appendChild(svgEl('rect', { x: 73, y: 225, width: 14, height: 20, rx: 4, fill: '#ec4899' }));
        // Lamp post on right (x=395)
        var topY = Math.max(36, 230 - Math.tan(v1 * DEG) * 140);
        svg.appendChild(svgEl('rect', { x: 392, y: topY, width: 8, height: 245 - topY, fill: '#334155' }));
        svg.appendChild(svgEl('circle', { cx: 396, cy: topY, r: 9, fill: '#fde047', stroke: '#ca8a04', 'stroke-width': 2 }));

        // Triangle
        svg.appendChild(svgEl('line', { x1: 86, y1: 215, x2: 392, y2: 215, stroke: '#0fa968', 'stroke-width': 4 }));
        svg.appendChild(svgEl('line', { x1: 392, y1: 215, x2: 392, y2: topY, stroke: '#f04e45', 'stroke-width': 4 }));
        svg.appendChild(svgEl('line', { x1: 86, y1: 215, x2: 392, y2: topY, stroke: '#2563eb', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }));

        svg.appendChild(svgEl('text', { x: 132, y: 206, 'font-size': 13, 'font-weight': 800, fill: '#b45309' }, v1 + '°'));
        svg.appendChild(svgEl('text', { x: 220, y: 235, 'font-size': 13, 'font-weight': 800, fill: '#0fa968' }, 'd = ' + d.toFixed(1) + ' m'));
        svg.appendChild(svgEl('text', { x: 200, y: (215 + topY) / 2 - 12, 'font-size': 13, 'font-weight': 800, fill: '#2563eb' }, v2 + ' m'));

        $('scene2d-math').innerHTML =
          '<strong>Mind Test 5.1i Q2 (p. 123):</strong> cos ' + v1 + '° = <span class="c-adj">d</span> / <span class="c-hyp">' + v2 + '</span> ⇒ <span class="c-adj mono">d = ' + v2 + ' cos ' + v1 + '° = ' + d.toFixed(1) + ' m</span> (Height above eye = ' + h.toFixed(1) + ' m)';
      } else if (scene === 'dep') {
        $('scene2d-s1-val').textContent = v1 + '°';
        $('scene2d-s2-val').textContent = v2 + ' m';
        var h2 = v2 * Math.tan(v1 * DEG);

        // Sea
        svg.appendChild(svgEl('rect', { x: 0, y: 225, width: 500, height: 65, fill: '#38bdf8' }));
        // Lighthouse on right (x=420, topY=65)
        svg.appendChild(svgEl('rect', { x: 405, y: 65, width: 30, height: 165, fill: '#f8fafc', stroke: '#ef4444', 'stroke-width': 3 }));
        svg.appendChild(svgEl('rect', { x: 405, y: 115, width: 30, height: 32, fill: '#ef4444' }));
        svg.appendChild(svgEl('circle', { cx: 420, cy: 56, r: 10, fill: '#fde047' }));
        // Ship on left
        var shipX = Math.max(55, 405 - Math.min(330, 160 / Math.tan(v1 * DEG)));
        svg.appendChild(svgEl('polygon', { points: (shipX - 24) + ',225 ' + (shipX + 24) + ',225 ' + (shipX + 16) + ',238 ' + (shipX - 16) + ',238', fill: '#334155' }));

        // Horizontal eye line & alternate angle
        svg.appendChild(svgEl('line', { x1: shipX, y1: 65, x2: 405, y2: 65, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
        svg.appendChild(svgEl('line', { x1: shipX, y1: 225, x2: 405, y2: 225, stroke: '#0fa968', 'stroke-width': 4 }));
        svg.appendChild(svgEl('line', { x1: 405, y1: 65, x2: 405, y2: 225, stroke: '#f04e45', 'stroke-width': 4 }));
        svg.appendChild(svgEl('line', { x1: 405, y1: 65, x2: shipX, y2: 225, stroke: '#2563eb', 'stroke-width': 3, 'stroke-dasharray': '6 4' }));

        svg.appendChild(svgEl('text', { x: 342, y: 83, 'font-size': 13, 'font-weight': 800, fill: '#b45309' }, v1 + '°'));
        svg.appendChild(svgEl('text', { x: shipX + 32, y: 216, 'font-size': 13, 'font-weight': 800, fill: '#b45309' }, v1 + '° (alt.)'));
        svg.appendChild(svgEl('text', { x: 444, y: 148, 'font-size': 13, 'font-weight': 800, fill: '#f04e45' }, 'h'));
        svg.appendChild(svgEl('text', { x: (shipX + 405) / 2, y: 245, 'font-size': 13, 'font-weight': 800, fill: '#fff' }, v2 + ' m'));

        $('scene2d-math').innerHTML =
          '<strong>Mind Test 5.1i Q3 (p. 123):</strong> By alternate angles, elevation = depression = ' + v1 + '°. tan ' + v1 + '° = <span class="c-opp">h</span> / <span class="c-adj">' + v2 + '</span> ⇒ <span class="c-opp mono">h = ' + v2 + ' tan ' + v1 + '° = ' + h2.toFixed(2) + ' m</span>';
      } else {
        // DIY 45° Cardboard Clinometer (p. 127)
        $('scene2d-s1-val').textContent = v1.toFixed(1) + ' m';
        $('scene2d-s2-val').textContent = v2.toFixed(1) + ' m';
        var poleY = v2 + v1; // since tan 45 = 1

        svg.appendChild(svgEl('rect', { x: 0, y: 245, width: 500, height: 45, fill: '#d6d3d1' }));
        // Pole on right (x=400)
        svg.appendChild(svgEl('rect', { x: 396, y: 55, width: 10, height: 190, fill: '#78350f' }));
        // Observer at left (x=110)
        var eyeY = 200;
        svg.appendChild(svgEl('circle', { cx: 110, cy: eyeY, r: 7, fill: '#1e293b' }));
        svg.appendChild(svgEl('line', { x1: 110, y1: eyeY + 7, x2: 110, y2: 245, stroke: '#1e293b', 'stroke-width': 3 }));
        // Cardboard 45° triangle attached to rod
        svg.appendChild(svgEl('polygon', { points: '140,200 185,200 185,155', fill: '#fde047', stroke: '#ca8a04', 'stroke-width': 2 }));
        // Sight triangle
        svg.appendChild(svgEl('line', { x1: 110, y1: 200, x2: 396, y2: 200, stroke: '#0fa968', 'stroke-width': 3.5 }));
        svg.appendChild(svgEl('line', { x1: 396, y1: 200, x2: 396, y2: 55, stroke: '#f04e45', 'stroke-width': 4 }));
        svg.appendChild(svgEl('line', { x1: 110, y1: 200, x2: 396, y2: 55, stroke: '#2563eb', 'stroke-width': 2.8, 'stroke-dasharray': '6 4' }));

        svg.appendChild(svgEl('text', { x: 150, y: 194, 'font-size': 12, 'font-weight': 800, fill: '#b45309' }, '45°'));
        svg.appendChild(svgEl('text', { x: 240, y: 218, 'font-size': 13, 'font-weight': 800, fill: '#0fa968' }, 'z = ' + v2.toFixed(1) + ' m'));
        svg.appendChild(svgEl('text', { x: 412, y: 132, 'font-size': 13, 'font-weight': 800, fill: '#f04e45' }, 'y − x'));
        svg.appendChild(svgEl('text', { x: 75, y: 228, 'font-size': 12, 'font-weight': 800 }, 'x=' + v1.toFixed(1)));

        $('scene2d-math').innerHTML =
          '<strong>Exploring Mathematics (p. 127):</strong> tan 45° = (<span class="c-opp">y − x</span>) / <span class="c-adj">z</span> = 1 ⇒ <span class="mono">y = z tan 45° + x = ' + v2.toFixed(1) + '(1) + ' + v1.toFixed(1) + ' = <strong>' + poleY.toFixed(1) + ' m</strong></span>';
      }
    }

    $('scene2d-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-scene]');
      if (!btn) return;
      scene = btn.getAttribute('data-scene');
      var all = $('scene2d-tabs').querySelectorAll('.tab-btn');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
      btn.classList.add('active');
      setupSliders();
      window.TrigLab.Audio.playClick();
      render();
    });

    s1.addEventListener('input', render);
    s2.addEventListener('input', render);
    setupSliders();
    render();
  }

  /* ----------------------------------------------------------------------
     6B. Chapter 6: Interactive 3D Rotatable Cuboid & Pyramid Viewer
     ---------------------------------------------------------------------- */
  function initViewer3D() {
    var canvas = $('canvas-3d');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');

    var state = {
      model: 'cuboid',
      step: 1,
      yaw: -0.58,
      pitch: 0.36,
      autoSpin: true,
      dragging: false,
      lastX: 0,
      lastY: 0
    };

    // 3D Models centered roughly around (0,0,0)
    // Cuboid ABCDEFGH (Ex 15, p. 122): BC=8 (X), CH=5 (Z), HE=4 (Y)
    // Let X in [-4, 4], Y in [-2, 2], Z in [-2.5, 2.5]
    var CUBOID = {
      verts: {
        A: [-4,  2, -2.5], B: [-4, -2, -2.5], C: [ 4, -2, -2.5], D: [ 4,  2, -2.5],
        F: [-4,  2,  2.5], G: [-4, -2,  2.5], H: [ 4, -2,  2.5], E: [ 4,  2,  2.5]
      },
      edges: [
        ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'],
        ['F', 'G'], ['G', 'H'], ['H', 'E'], ['E', 'F'],
        ['A', 'F'], ['B', 'G'], ['C', 'H'], ['D', 'E']
      ],
      step1Tri: ['B', 'C', 'G'], // Base triangle: BC=8, BG=5, CG=sqrt(89)
      step2Tri: ['F', 'G', 'C'], // Vertical triangle: FG=4, CG=sqrt(89)
      info: {
        0: '<strong>Cuboid ABCDEFGH (Example 15, p. 122):</strong> BC = 8 cm, CH = 5 cm, HE = 4 cm. Drag to inspect how right-angled △FGC cuts diagonally inside the box!',
        1: '<strong>Step 1 — Base Triangle △BCG:</strong> On the bottom face, ∠CBG = 90°, BC = 8 cm, BG = CH = 5 cm ⇒ <span class="mono c-adj">CG = √(8² + 5²) = √89 cm</span>.',
        2: '<strong>Step 2 — Internal Vertical Triangle △FGC:</strong> FG = HE = 4 cm (Opp), CG = √89 cm (Adj) ⇒ <span class="mono c-vio">tan ∠FCG = 4 / √89 ⇒ ∠FCG = 22.98° (22° 59\')</span>.'
      }
    };

    // Right Pyramid PQRST (Mind Test 5.1i Q4, p. 123): QT=8, TS=6, PW=12
    // Scale down Y height slightly for visual fit (12 -> 4.8 units in 3D view, label remains 12 cm)
    var PYRAMID = {
      verts: {
        Q: [-4, -2, -3], T: [-4, -2, 3], S: [4, -2, 3], R: [4, -2, -3],
        W: [0, -2, 0], P: [0, 3.4, 0]
      },
      edges: [
        ['Q', 'T'], ['T', 'S'], ['S', 'R'], ['R', 'Q'],
        ['P', 'Q'], ['P', 'T'], ['P', 'S'], ['P', 'R'],
        ['Q', 'S'], ['R', 'T'], ['P', 'W']
      ],
      step1Tri: ['Q', 'T', 'S'], // Base triangle to get QS = 10 -> WT = 5
      step2Tri: ['P', 'W', 'T'], // Vertical triangle: PW=12, WT=5 -> PT=13
      info: {
        0: '<strong>Right Pyramid PQRST (Mind Test 5.1i Q4, p. 123):</strong> Rectangular base QT = 8 cm, TS = 6 cm, height PW = 12 cm above midpoint W.',
        1: '<strong>Step 1 — Base Diagonal △QTS:</strong> RT = QS = √(8² + 6²) = 10 cm. Since W is midpoint, <span class="mono c-adj">WT = 10 ÷ 2 = 5 cm</span>.',
        2: '<strong>Step 2 — Vertical △PWT:</strong> PW = 12 cm (Opp), WT = 5 cm (Adj) ⇒ <span class="mono c-hyp">PT = √(12² + 5²) = 13 cm</span>, and <span class="mono c-vio">∠PTR = tan⁻¹(12/5) = 67° 23\'</span>.'
      }
    };

    function project(pt) {
      var x = pt[0], y = pt[1], z = pt[2];
      // Rotate around Y (yaw)
      var cy = Math.cos(state.yaw), sy = Math.sin(state.yaw);
      var x1 = x * cy - z * sy;
      var z1 = x * sy + z * cy;
      // Rotate around X (pitch)
      var cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);
      var y2 = y * cp - z1 * sp;
      var z2 = y * sp + z1 * cp;

      var dist = 16;
      var scale = (canvas.width * 0.62) / (dist - z2);
      return {
        x: canvas.width / 2 + x1 * scale,
        y: canvas.height / 2 - y2 * scale + 10,
        z: z2
      };
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var m = state.model === 'cuboid' ? CUBOID : PYRAMID;
      var proj = {};
      for (var k in m.verts) {
        if (Object.prototype.hasOwnProperty.call(m.verts, k)) {
          proj[k] = project(m.verts[k]);
        }
      }

      // Draw highlighted triangle fill
      var tri = state.step === 1 ? m.step1Tri : state.step === 2 ? m.step2Tri : null;
      if (tri) {
        var A = proj[tri[0]], B = proj[tri[1]], C = proj[tri[2]];
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath();
        ctx.fillStyle = state.step === 1 ? 'rgba(15, 169, 104, 0.28)' : 'rgba(240, 78, 69, 0.28)';
        ctx.fill();
        ctx.restore();
      }

      // Draw wireframe edges
      for (var i = 0; i < m.edges.length; i++) {
        var e = m.edges[i];
        var p1 = proj[e[0]], p2 = proj[e[1]];
        var isInternal = (e[0] === 'W' || e[1] === 'W' || e[0] === 'Q' && e[1] === 'S' || e[0] === 'R' && e[1] === 'T');
        ctx.beginPath();
        ctx.setLineDash(isInternal ? [5, 5] : []);
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = isInternal ? '#64748b' : '#334155';
        ctx.lineWidth = isInternal ? 1.8 : 2.3;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Draw highlighted triangle bold colored sides
      if (tri) {
        var pA = proj[tri[0]], pB = proj[tri[1]], pC = proj[tri[2]];
        var sides = [
          [pA, pB, state.step === 1 ? '#0fa968' : '#f04e45'],
          [pB, pC, '#0fa968'],
          [pA, pC, '#2563eb']
        ];
        for (var s = 0; s < sides.length; s++) {
          ctx.beginPath();
          ctx.moveTo(sides[s][0].x, sides[s][0].y);
          ctx.lineTo(sides[s][1].x, sides[s][1].y);
          ctx.strokeStyle = sides[s][2];
          ctx.lineWidth = 4.5;
          ctx.stroke();
        }
      }

      // Vertex dots & labels
      ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
      for (var v in proj) {
        if (!Object.prototype.hasOwnProperty.call(proj, v)) continue;
        var pt = proj[v];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = (tri && tri.indexOf(v) !== -1) ? '#f59e0b' : '#1e293b';
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.fillText(v, pt.x + 8, pt.y - 6);
      }

      $('viewer3d-math').innerHTML = m.info[state.step];
    }

    function loop() {
      if (state.autoSpin && !state.dragging) {
        state.yaw += 0.0065;
      }
      draw();
      requestAnimationFrame(loop);
    }

    canvas.addEventListener('pointerdown', function (e) {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!state.dragging) return;
      var dx = e.clientX - state.lastX;
      var dy = e.clientY - state.lastY;
      state.yaw += dx * 0.01;
      state.pitch = Math.max(-1.1, Math.min(1.1, state.pitch + dy * 0.01));
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    });
    window.addEventListener('pointerup', function () { state.dragging = false; });

    $('viewer3d-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-model]');
      if (!btn) return;
      state.model = btn.getAttribute('data-model');
      var all = $('viewer3d-tabs').querySelectorAll('.tab-btn');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
      btn.classList.add('active');
      window.TrigLab.Audio.playClick();
    });

    var stepBtns = document.querySelectorAll('.viewer3d-step');
    for (var i = 0; i < stepBtns.length; i++) {
      stepBtns[i].addEventListener('click', function () {
        state.step = Number(this.getAttribute('data-step'));
        for (var j = 0; j < stepBtns.length; j++) {
          stepBtns[j].className = 'btn btn-sm viewer3d-step ' + (stepBtns[j] === this ? 'btn-primary' : 'btn-secondary');
        }
        window.TrigLab.Audio.playClick();
      });
    }

    $('btn-3d-auto').addEventListener('click', function () {
      state.autoSpin = !state.autoSpin;
      this.textContent = '⟳ Auto-Spin: ' + (state.autoSpin ? 'On' : 'Off');
      window.TrigLab.Audio.playClick();
    });

    loop();
  }

  window.TrigLab.Diagrams = {
    initAll: function () {
      initRiverHero();
      initAngleSwapLab();
      initScalingLab();
      initCh2InsightLabs();
      initAngleSweeperLab();
      initOrigamiLab();
      initDmsConverter();
      initSmartCalculator();
      initScene2DLab();
      initViewer3D();
    }
  };
})();
