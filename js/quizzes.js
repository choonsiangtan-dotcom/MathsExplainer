/* ==========================================================================
   Skyline Lab — Interactive Checkpoint Quizzes (2 × 8 Questions = 16 Total)
   ========================================================================== */
(function () {
  window.TrigLab = window.TrigLab || {};

  function frac(n, d) {
    return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }
  function surd(v) {
    return '<span class="surd"><span>' + v + '</span></span>';
  }

  /* ----------------------------------------------------------------------
     QUIZ 1: Sides, Ratios & Angle Relationships (8 Questions)
     ---------------------------------------------------------------------- */
  var QUIZ_1 = {
    title: 'Checkpoint Quiz 1',
    questions: [
      {
        q: 'In right-angled △KLM (∠L = 90°), which side is the <strong>Opposite side</strong> relative to acute angle <strong>∠LMK</strong>?',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<polygon points="45,50 235,35 135,140" fill="rgba(245,158,11,0.12)" stroke="#161b26" stroke-width="2.5"/>' +
          '<polyline points="124,130 135,119 146,129" fill="none" stroke="#161b26" stroke-width="2"/>' +
          '<text x="30" y="52" font-size="13" font-weight="800">K</text><text x="132" y="158" font-size="13" font-weight="800">L</text><text x="242" y="38" font-size="13" font-weight="800">M</text>' +
          '<circle cx="235" cy="35" r="7" fill="rgba(245,158,11,0.45)" stroke="#f59e0b" stroke-width="2"/></svg>',
        options: ['KL', 'LM', 'KM', 'MK'],
        answer: 0,
        hint: 'Stand at corner M (∠LMK) and look straight across the triangle (not touching M!).',
        explain: 'The side opposite 90° is Hypotenuse KM. Looking across from vertex M, the side that does not touch M is <strong>KL</strong>.'
      },
      {
        q: 'In △PQR (∠Q = 90°), PQ = 9 cm, QR = 12 cm, and PR = 15 cm. What is the simplified value of <strong>sin x</strong>?',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<polygon points="55,145 230,145 55,35" fill="rgba(240,78,69,0.1)" stroke="#161b26" stroke-width="2.5"/>' +
          '<polyline points="55,131 69,131 69,145" fill="none" stroke="#161b26" stroke-width="2"/>' +
          '<text x="42" y="36" font-size="13" font-weight="800">P</text><text x="40" y="154" font-size="13" font-weight="800">Q</text><text x="236" y="154" font-size="13" font-weight="800">R</text>' +
          '<text x="22" y="95" font-size="12" font-weight="800" fill="#f04e45">9 cm</text><text x="130" y="162" font-size="12" font-weight="800" fill="#0fa968">12 cm</text>' +
          '<text x="155" y="82" font-size="12" font-weight="800" fill="#2563eb">15 cm</text><text x="196" y="138" font-size="13" font-weight="800" fill="#b45309">x</text></svg>',
        options: [
          '<span class="math">' + frac('3', '5') + '</span>',
          '<span class="math">' + frac('4', '5') + '</span>',
          '<span class="math">' + frac('3', '4') + '</span>',
          '<span class="math">' + frac('4', '3') + '</span>'
        ],
        answer: 0,
        hint: 'SOH: sin x = Opposite / Hypotenuse. Simplify 9/15!',
        explain: 'Opposite to x is PQ = 9 cm, Hypotenuse is PR = 15 cm. Thus sin x = 9/15 = <strong>3/5</strong>.'
      },
      {
        q: 'Right triangle A has sides 3, 4, 5 and right triangle B has sides 9, 12, 15. How do their trigonometric ratios for angles x and y compare?',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<polygon points="25,145 115,145 25,75" fill="rgba(15,169,104,0.14)" stroke="#0fa968" stroke-width="2"/>' +
          '<polygon points="145,145 260,145 145,50" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="2"/>' +
          '<text x="86" y="138" font-size="12" font-weight="800" fill="#b45309">x</text><text x="230" y="138" font-size="12" font-weight="800" fill="#b45309">y</text>' +
          '<text x="65" y="162" font-size="11" font-weight="700">3-4-5</text><text x="195" y="162" font-size="11" font-weight="700">9-12-15</text></svg>',
        options: [
          'They are equal because corresponding sides are proportional (scale factor 3)',
          'Triangle B has ratios 3 times larger than Triangle A',
          'Only sin is equal; cos and tan are different',
          'Triangle A has larger ratios because it is smaller'
        ],
        answer: 0,
        hint: 'Check 9/15 vs 3/5, 12/15 vs 4/5, and 9/12 vs 3/4.',
        explain: 'Similar triangles have proportional sides (each side × 3), so all common factors cancel out and every trigonometric ratio stays <strong>equal</strong>!'
      },
      {
        q: 'As an acute angle θ increases from 10° to 80°, what happens to the values of <strong>sin θ</strong>, <strong>cos θ</strong>, and <strong>tan θ</strong>?',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<path d="M50,140 L230,140 L190,45 Z" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="2.5"/>' +
          '<text x="140" y="100" text-anchor="middle" font-size="14" font-weight="800" fill="#b45309">θ: 10° → 80°</text></svg>',
        options: [
          'sin θ increases, cos θ decreases, tan θ increases',
          'sin θ decreases, cos θ increases, tan θ decreases',
          'All three ratios increase toward 1',
          'sin θ and cos θ stay constant'
        ],
        answer: 0,
        hint: 'Recall Brainstorming 2: sin 0°=0 → sin 90°=1, while cos 0°=1 → cos 90°=0.',
        explain: 'As acute angle θ increases, the opposite side grows while the adjacent side shrinks: <strong>sin θ increases</strong>, <strong>cos θ decreases</strong>, and <strong>tan θ increases</strong>.'
      },
      {
        q: 'In right-angled △PQR, PQ = 15 cm and QR = 8 cm. Calculate <strong>sin ∠PRQ</strong>.',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<polygon points="65,40 225,40 65,145" fill="rgba(37,99,235,0.1)" stroke="#161b26" stroke-width="2.2"/>' +
          '<polyline points="65,54 79,54 79,40" fill="none" stroke="#161b26" stroke-width="2"/>' +
          '<text x="52" y="38" font-size="12" font-weight="800">Q</text><text x="232" y="42" font-size="12" font-weight="800">P</text><text x="54" y="160" font-size="12" font-weight="800">R</text>' +
          '<text x="135" y="30" font-size="12" font-weight="800" fill="#f04e45">15 cm</text><text x="24" y="96" font-size="12" font-weight="800" fill="#0fa968">8 cm</text></svg>',
        options: [
          '<span class="math">' + frac('15', '17') + '</span>',
          '<span class="math">' + frac('8', '17') + '</span>',
          '<span class="math">' + frac('8', '15') + '</span>',
          '<span class="math">' + frac('15', '8') + '</span>'
        ],
        answer: 0,
        hint: 'First find hypotenuse PR = √(15² + 8²).',
        explain: 'PR = √(225 + 64) = √289 = 17 cm. Opposite to ∠PRQ is PQ (15 cm), so sin ∠PRQ = <strong>15/17</strong>.'
      },
      {
        q: 'If <strong>sin θ = 0.6</strong> and <strong>cos θ = 0.8</strong>, what is the value of <strong>tan θ</strong>?',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<text x="140" y="75" text-anchor="middle" font-size="17" font-weight="800" fill="#f04e45">sin θ = 0.6</text>' +
          '<text x="140" y="108" text-anchor="middle" font-size="17" font-weight="800" fill="#0fa968">cos θ = 0.8</text></svg>',
        options: ['0.75', '1.33', '0.48', '1.40'],
        answer: 0,
        hint: 'Use the relationship tan θ = sin θ ÷ cos θ.',
        explain: 'tan θ = sin θ / cos θ = 0.6 / 0.8 = 3/4 = <strong>0.75</strong>.'
      },
      {
        q: 'In △PQR (∠Q = 90°), hypotenuse PR = 20 cm and sin ∠QPR = 3/5. Calculate the length of <strong>QR</strong>.',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<polygon points="45,140 235,140 185,42" fill="rgba(15,169,104,0.12)" stroke="#161b26" stroke-width="2.2"/>' +
          '<text x="32" y="148" font-size="12" font-weight="800">P</text><text x="182" y="34" font-size="12" font-weight="800">Q</text><text x="242" y="148" font-size="12" font-weight="800">R</text>' +
          '<text x="130" y="157" font-size="12" font-weight="800" fill="#2563eb">20 cm</text></svg>',
        options: ['12 cm', '16 cm', '15 cm', '10 cm'],
        answer: 0,
        hint: 'sin ∠QPR = QR / PR = 3/5. Substitute PR = 20.',
        explain: 'QR / 20 = 3 / 5 ⇒ QR = (3 × 20) / 5 = <strong>12 cm</strong>.'
      },
      {
        q: 'In the figure (Example 5), PQR is a straight line, PQ = 4 cm, SQ = 6 cm, and T is the midpoint of SQ. Find <strong>tan ∠PTQ</strong>.',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<polygon points="145,148 145,35 245,148" fill="rgba(245,158,11,0.12)" stroke="#161b26" stroke-width="2"/>' +
          '<polygon points="145,148 145,92 75,148" fill="rgba(37,99,235,0.14)" stroke="#161b26" stroke-width="2"/>' +
          '<text x="142" y="26" font-size="12" font-weight="800">S</text><text x="129" y="92" font-size="12" font-weight="800">T</text>' +
          '<text x="60" y="156" font-size="12" font-weight="800">P</text><text x="141" y="164" font-size="12" font-weight="800">Q</text><text x="250" y="156" font-size="12" font-weight="800">R</text>' +
          '<text x="102" y="164" font-size="11.5" font-weight="800">4 cm</text></svg>',
        options: [
          '<span class="math">' + frac('4', '3') + '</span>',
          '<span class="math">' + frac('3', '4') + '</span>',
          '<span class="math">' + frac('4', '5') + '</span>',
          '<span class="math">' + frac('3', '5') + '</span>'
        ],
        answer: 0,
        hint: 'T is the midpoint of SQ (6 cm), so TQ = 3 cm. Look from angle ∠PTQ!',
        explain: 'TQ = 6 ÷ 2 = 3 cm. Relative to ∠PTQ, Opposite = PQ = 4 cm and Adjacent = TQ = 3 cm, so tan ∠PTQ = <strong>4/3</strong>.'
      }
    ]
  };

  /* ----------------------------------------------------------------------
     QUIZ 2: Special Angles, DMS, Calculator & 2D/3D Apps (8 Questions)
     ---------------------------------------------------------------------- */
  var QUIZ_2 = {
    title: 'Checkpoint Quiz 2',
    questions: [
      {
        q: 'Without using a calculator, what is the exact value of <strong>cos 30°</strong>?',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<polygon points="75,145 195,145 195,35" fill="rgba(13,148,136,0.1)" stroke="#0d9488" stroke-width="2.5"/>' +
          '<text x="172" y="75" font-size="12" font-weight="800" fill="#b45309">30°</text>' +
          '<text x="115" y="88" font-size="13" font-weight="800" fill="#2563eb">2</text>' +
          '<text x="204" y="95" font-size="13" font-weight="800" fill="#0fa968">√3</text>' +
          '<text x="132" y="162" font-size="13" font-weight="800" fill="#f04e45">1</text></svg>',
        options: [
          '<span class="math">' + frac(surd('3'), '2') + '</span>',
          '<span class="math">' + frac('1', '2') + '</span>',
          '<span class="math">' + frac('1', surd('2')) + '</span>',
          '<span class="math">' + frac('1', surd('3')) + '</span>'
        ],
        answer: 0,
        hint: 'At 30° in the 1-√3-2 triangle, the adjacent side is √3 and hypotenuse is 2.',
        explain: 'cos 30° = Adjacent / Hypotenuse = <strong>√3 / 2</strong>.'
      },
      {
        q: 'Calculate the exact value of <strong>2 tan 45° − 2 cos 60°</strong> without a calculator.',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<text x="140" y="92" text-anchor="middle" font-size="18" font-weight="800" fill="#0d9488">2 tan 45° − 2 cos 60°</text></svg>',
        options: ['1', '0', '2', '<span class="math">' + surd('3') + '</span>'],
        answer: 0,
        hint: 'Substitute tan 45° = 1 and cos 60° = 1/2.',
        explain: '2(1) − 2(1/2) = 2 − 1 = <strong>1</strong> (Textbook Example 11c).'
      },
      {
        q: 'Evaluate <strong>sin 45° + cos 45°</strong> in simplest surd form.',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<polygon points="85,145 195,145 85,35" fill="rgba(14,165,233,0.12)" stroke="#2563eb" stroke-width="2.2"/>' +
          '<text x="68" y="95" font-size="13" font-weight="800">1</text><text x="135" y="162" font-size="13" font-weight="800">1</text>' +
          '<text x="150" y="85" font-size="13" font-weight="800" fill="#2563eb">√2</text><text x="160" y="138" font-size="12" font-weight="800" fill="#b45309">45°</text></svg>',
        options: [
          '<span class="math">' + surd('2') + '</span>',
          '<span class="math">' + frac('1', surd('2')) + '</span>',
          '1',
          '<span class="math">2' + surd('2') + '</span>'
        ],
        answer: 0,
        hint: '1/√2 + 1/√2 = 2/√2. Rationalise by multiplying top and bottom by √2!',
        explain: '2 / √2 = (2√2) / (√2 × √2) = 2√2 / 2 = <strong>√2</strong>.'
      },
      {
        q: 'Convert <strong>30.2°</strong> into degrees and minutes (DMS).',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<text x="140" y="80" text-anchor="middle" font-size="22" font-weight="800" fill="#b45309">30.2° → ?° ?\'</text>' +
          '<text x="140" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#556070">Remember: 1° = 60\'</text></svg>',
        options: ['30° 12\'', '30° 2\'', '30° 20\'', '30° 30\''],
        answer: 0,
        hint: 'Multiply the decimal part 0.2 by 60 minutes.',
        explain: '30° + (0.2 × 60)\' = 30° + 12\' = <strong>30° 12\'</strong> (Example 12a).'
      },
      {
        q: 'Convert <strong>43° 30\'</strong> into decimal degrees.',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<text x="140" y="80" text-anchor="middle" font-size="22" font-weight="800" fill="#2563eb">43° 30\' → ?°</text>' +
          '<text x="140" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#556070">Divide minutes by 60</text></svg>',
        options: ['43.5°', '43.3°', '43.05°', '43.6°'],
        answer: 0,
        hint: '30 minutes is half of 60 minutes.',
        explain: '43° + (30 ÷ 60)° = 43° + 0.5° = <strong>43.5°</strong> (Example 12b).'
      },
      {
        q: 'A scientific calculator displays <strong>56° 53\' 52.93\'\'</strong> for sin⁻¹(0.8377). Rounded to the nearest minute, what is the angle?',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<rect x="35" y="45" width="210" height="80" rx="12" fill="#d9ead3" stroke="#161b26" stroke-width="2"/>' +
          '<text x="140" y="92" text-anchor="middle" font-size="19" font-weight="800" fill="#142616">56° 53\' 52.93\'\'</text></svg>',
        options: ['56° 54\'', '56° 53\'', '57° 00\'', '56° 52\''],
        answer: 0,
        hint: 'Check whether the seconds (52.93\'\') are 30\'\' or more.',
        explain: 'Since 52.93\'\' ≥ 30\'\', add +1\' to 53\' ⇒ <strong>56° 54\'</strong> (Example 14a).'
      },
      {
        q: 'A ladder PR leans against a wall of height QR = 2.5 m at ∠QPR = 50° (sin 50° ≈ 0.7660). What is the ladder length <strong>PR</strong>?',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<polygon points="65,145 215,145 215,40" fill="rgba(240,78,69,0.1)" stroke="#161b26" stroke-width="2.2"/>' +
          '<text x="98" y="138" font-size="12" font-weight="800" fill="#b45309">50°</text>' +
          '<text x="224" y="96" font-size="12" font-weight="800" fill="#f04e45">2.5 m</text>' +
          '<text x="52" y="156" font-size="12" font-weight="800">P</text><text x="220" y="156" font-size="12" font-weight="800">Q</text><text x="220" y="38" font-size="12" font-weight="800">R</text></svg>',
        options: ['3.26 m', '1.92 m', '2.10 m', '3.89 m'],
        answer: 0,
        hint: 'sin 50° = 2.5 / PR ⇒ PR = 2.5 ÷ sin 50°.',
        explain: 'PR = 2.5 / sin 50° = 2.5 / 0.7660 ≈ <strong>3.26 m</strong> (Example 15a).'
      },
      {
        q: 'In cuboid ABCDEFGH, BC = 8 cm and BG = 5 cm on the rectangular base. What is the exact length of base diagonal <strong>CG</strong>?',
        svg: '<svg viewBox="0 0 280 175"><rect width="280" height="175" fill="#fffdf8"/>' +
          '<polygon points="55,135 200,135 100,85" fill="rgba(15,169,104,0.16)" stroke="#0fa968" stroke-width="2.5"/>' +
          '<text x="42" y="144" font-size="12" font-weight="800">B</text><text x="206" y="144" font-size="12" font-weight="800">C</text><text x="92" y="76" font-size="12" font-weight="800">G</text>' +
          '<text x="125" y="152" font-size="12" font-weight="800">8 cm</text><text x="55" y="108" font-size="12" font-weight="800">5 cm</text></svg>',
        options: [
          '<span class="math">' + surd('89') + ' cm</span>',
          '<span class="math">' + surd('39') + ' cm</span>',
          '13 cm',
          '<span class="math">' + surd('64') + ' cm</span>'
        ],
        answer: 0,
        hint: 'Base triangle △BCG is right-angled at B. Use Pythagoras theorem!',
        explain: 'CG = √(BC² + BG²) = √(8² + 5²) = √(64 + 25) = <strong>√89 cm</strong> (Example 15b).'
      }
    ]
  };

  /* ----------------------------------------------------------------------
     Reusable Quiz Renderer
     ---------------------------------------------------------------------- */
  function renderQuiz(containerId, config) {
    var root = document.getElementById(containerId);
    if (!root) return;

    var qs = config.questions;
    var cur = 0;
    var chosen = new Array(qs.length).fill(null);
    var streak = 0;
    var finished = false;
    var letters = ['A', 'B', 'C', 'D'];

    function calcScore() {
      var s = 0;
      for (var i = 0; i < qs.length; i++) {
        if (chosen[i] === qs[i].answer) s++;
      }
      return s;
    }

    function draw() {
      var score = calcScore();
      var answeredCount = chosen.filter(function (v) { return v !== null; }).length;

      if (finished) {
        var pct = Math.round((score / qs.length) * 100);
        var msg = score >= 6
          ? 'Awesome mastery! You crushed ' + config.title + '!'
          : 'Good effort! Review the highlighted steps above and give it another shot.';

        root.innerHTML =
          '<div class="quiz-card quiz-summary">' +
            '<div class="score-ring" style="--pct:' + pct + ';"><div class="score-ring-inner">' + score + '/' + qs.length + '</div></div>' +
            '<h3>' + (score >= 6 ? '🏆 Quiz Complete!' : '📘 Keep Practicing!') + '</h3>' +
            '<p style="color:var(--ink-muted); max-width:46ch; margin:0 auto 18px;">' + msg + '</p>' +
            '<div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">' +
              '<button type="button" class="btn btn-violet quiz-retry">↻ Retry Quiz</button>' +
              '<button type="button" class="btn btn-secondary quiz-review">🔍 Review Answers</button>' +
            '</div>' +
          '</div>';

        root.querySelector('.quiz-retry').addEventListener('click', function () {
          chosen = new Array(qs.length).fill(null);
          cur = 0;
          streak = 0;
          finished = false;
          window.TrigLab.Audio.playClick();
          draw();
        });
        root.querySelector('.quiz-review').addEventListener('click', function () {
          cur = 0;
          finished = false;
          window.TrigLab.Audio.playClick();
          draw();
        });
        return;
      }

      var item = qs[cur];
      var userAns = chosen[cur];
      var isAnswered = userAns !== null;
      var isCorrect = isAnswered && userAns === item.answer;

      var dotsHtml = qs.map(function (qItem, idx) {
        var cls = 'quiz-dot';
        if (idx === cur) cls += ' current';
        if (chosen[idx] !== null) cls += chosen[idx] === qItem.answer ? ' correct' : ' wrong';
        return '<button type="button" class="' + cls + '" data-qidx="' + idx + '">' + (idx + 1) + '</button>';
      }).join('');

      var optsHtml = item.options.map(function (opt, oi) {
        var cls = 'quiz-opt';
        if (isAnswered) {
          if (oi === item.answer) cls += ' is-correct';
          else if (oi === userAns) cls += ' is-wrong';
        }
        return '<button type="button" class="' + cls + '" data-opt="' + oi + '"' + (isAnswered ? ' disabled' : '') + '>' +
          '<span class="opt-letter">' + letters[oi] + '</span>' +
          '<span>' + opt + '</span>' +
        '</button>';
      }).join('');

      var fbHtml = '';
      if (isAnswered) {
        fbHtml =
          '<div class="quiz-feedback show ' + (isCorrect ? 'ok' : 'bad') + '">' +
            '<strong>' + (isCorrect ? '✓ Spot on!' : '✗ Not quite!') + '</strong> ' + item.explain +
          '</div>';
      }

      var isLast = cur === qs.length - 1;
      var allDone = answeredCount === qs.length;

      root.innerHTML =
        '<div class="quiz-card">' +
          '<div class="quiz-top">' +
            '<div class="quiz-dots">' + dotsHtml + '</div>' +
            '<div class="quiz-stats">' +
              '<span class="stat-chip">Score: <span class="mono">' + score + '/' + qs.length + '</span></span>' +
              '<span class="stat-chip streak">🔥 Streak: <span class="mono">' + streak + '</span></span>' +
            '</div>' +
          '</div>' +
          '<div class="quiz-layout">' +
            '<div class="quiz-diagram">' + item.svg + '</div>' +
            '<div>' +
              '<div style="font-size:0.78rem; font-weight:800; color:var(--violet); text-transform:uppercase; margin-bottom:4px;">Question ' + (cur + 1) + ' of ' + qs.length + '</div>' +
              '<div class="quiz-q-text">' + item.q + '</div>' +
              '<div class="quiz-options">' + optsHtml + '</div>' +
              '<div class="quiz-hint-box" id="' + containerId + '-hint">💡 <strong>Hint:</strong> ' + item.hint + '</div>' +
              fbHtml +
              '<div class="quiz-actions">' +
                '<div style="display:flex; gap:8px;">' +
                  '<button type="button" class="btn btn-sm btn-secondary quiz-prev"' + (cur === 0 ? ' disabled style="opacity:0.5;"' : '') + '>← Prev</button>' +
                  '<button type="button" class="btn btn-sm btn-secondary quiz-hint-btn">💡 Hint</button>' +
                '</div>' +
                '<div style="display:flex; gap:8px;">' +
                  (allDone ? '<button type="button" class="btn btn-sm btn-violet quiz-finish">See Results ★</button>' : '') +
                  (!isLast ? '<button type="button" class="btn btn-sm btn-primary quiz-next">Next →</button>' : '') +
                  (isLast && !allDone ? '<button type="button" class="btn btn-sm btn-violet quiz-finish">Finish Quiz ★</button>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      // Events
      var dotBtns = root.querySelectorAll('[data-qidx]');
      for (var d = 0; d < dotBtns.length; d++) {
        dotBtns[d].addEventListener('click', function () {
          cur = Number(this.getAttribute('data-qidx'));
          window.TrigLab.Audio.playClick();
          draw();
        });
      }

      var optBtns = root.querySelectorAll('[data-opt]');
      for (var o = 0; o < optBtns.length; o++) {
        optBtns[o].addEventListener('click', function () {
          if (chosen[cur] !== null) return;
          var pick = Number(this.getAttribute('data-opt'));
          chosen[cur] = pick;
          if (pick === item.answer) {
            streak++;
            window.TrigLab.Audio.playCorrect();
            window.TrigLab.Confetti.burst(this, 36);
          } else {
            streak = 0;
            window.TrigLab.Audio.playWrong();
          }
          draw();
        });
      }

      var prevBtn = root.querySelector('.quiz-prev');
      if (prevBtn) prevBtn.addEventListener('click', function () { if (cur > 0) { cur--; draw(); } });

      var nextBtn = root.querySelector('.quiz-next');
      if (nextBtn) nextBtn.addEventListener('click', function () { if (cur < qs.length - 1) { cur++; draw(); } });

      root.querySelector('.quiz-hint-btn').addEventListener('click', function () {
        var h = document.getElementById(containerId + '-hint');
        h.classList.toggle('show');
        window.TrigLab.Audio.playClick();
      });

      var finBtn = root.querySelector('.quiz-finish');
      if (finBtn) {
        finBtn.addEventListener('click', function () {
          finished = true;
          var finalScore = calcScore();
          if (finalScore >= 6) {
            window.TrigLab.Audio.playFanfare();
            window.TrigLab.Confetti.celebrate();
          } else {
            window.TrigLab.Audio.playClick();
          }
          draw();
        });
      }
    }

    draw();
  }

  window.TrigLab.Quizzes = {
    initAll: function () {
      renderQuiz('quiz-1-container', QUIZ_1);
      renderQuiz('quiz-2-container', QUIZ_2);
    }
  };
})();
