/* ==========================================================================
   Skyline Lab — Interactive Textbook Worked Examples Stepper (Ex 1 – 15)
   ========================================================================== */
(function () {
  window.TrigLab = window.TrigLab || {};

  function frac(n, d) {
    return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }
  function surd(v) {
    return '<span class="surd"><span>' + v + '</span></span>';
  }

  var EXAMPLES_BY_SECTION = {
    'example-ch1': [
      {
        id: 'ex1',
        label: 'Example 1 (p. 109)',
        prompt: 'Identify the <span class="c-hyp">hypotenuse</span>, <span class="c-opp">opposite side</span>, and <span class="c-adj">adjacent side</span> for the right-angled triangles △ABC, △KLM, and △PQT / △RQS.',
        svg: '<svg viewBox="0 0 430 205"><rect width="430" height="205" fill="#fffdf8"/>' +
          '<text x="12" y="28" font-size="11.5" font-weight="800" fill="#556070">(a)</text>' +
          '<polygon points="28,48 118,48 28,158" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>' +
          '<polyline points="28,60 40,60 40,48" fill="none" stroke="#161b26" stroke-width="1.6"/>' +
          '<text x="17" y="45" font-size="11.5" font-weight="800">B</text><text x="122" y="48" font-size="11.5" font-weight="800">C</text><text x="18" y="172" font-size="11.5" font-weight="800">A</text>' +
          '<text x="142" y="28" font-size="11.5" font-weight="800" fill="#556070">(b)</text>' +
          '<polygon points="155,105 205,155 275,85" fill="#fce7f3" stroke="#db2777" stroke-width="2.2"/>' +
          '<polyline points="196.5,146.5 205,138 213.5,146.5" fill="none" stroke="#161b26" stroke-width="1.6"/>' +
          '<text x="142" y="108" font-size="11.5" font-weight="800">K</text><text x="202" y="172" font-size="11.5" font-weight="800">L</text><text x="279" y="88" font-size="11.5" font-weight="800">M</text>' +
          '<text x="292" y="28" font-size="11.5" font-weight="800" fill="#556070">(c)</text>' +
          '<polygon points="302,158 350,158 350,96" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.2"/>' +
          '<polygon points="350,158 410,158 350,36" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>' +
          '<polyline points="339,158 339,147 350,147" fill="none" stroke="#161b26" stroke-width="1.6"/>' +
          '<text x="347" y="28" font-size="11.5" font-weight="800">S</text><text x="336" y="94" font-size="11.5" font-weight="800">T</text>' +
          '<text x="291" y="172" font-size="11.5" font-weight="800">P</text><text x="346" y="175" font-size="11.5" font-weight="800">Q</text><text x="413" y="172" font-size="11.5" font-weight="800">R</text>' +
          '</svg>',
        steps: [
          '<strong>△ABC (∠B = 90°):</strong> Hypotenuse = <span class="c-hyp">AC</span>. For ∠BAC: Opposite = <span class="c-opp">BC</span>, Adjacent = <span class="c-adj">AB</span>. For ∠BCA: Opposite = <span class="c-opp">AB</span>, Adjacent = <span class="c-adj">BC</span>.',
          '<strong>△KLM (∠L = 90°):</strong> Hypotenuse = <span class="c-hyp">KM</span>. For ∠LKM: Opp = <span class="c-opp">LM</span>, Adj = <span class="c-adj">KL</span>. For ∠LMK: Opp = <span class="c-opp">KL</span>, Adj = <span class="c-adj">LM</span>.',
          '<strong>△PQT &amp; △RQS (∠Q = 90°):</strong> For ∠TPQ: Hyp = <span class="c-hyp">PT</span>, Opp = <span class="c-opp">QT</span>, Adj = <span class="c-adj">PQ</span>. For ∠QRS: Hyp = <span class="c-hyp">RS</span>, Opp = <span class="c-opp">QS</span>, Adj = <span class="c-adj">QR</span>.'
        ]
      }
    ],

    'example-ch2': [
      {
        id: 'ex2',
        label: 'Example 2 (p. 111)',
        prompt: 'Write all 6 trigonometric ratios (sin x, cos x, tan x, sin y, cos y, tan y) for right-angled △PQR.',
        svg: '<svg viewBox="0 0 320 200"><rect width="320" height="200" fill="#fffdf8"/>' +
          '<polygon points="75,40 75,165 255,165" fill="rgba(124,58,237,0.12)" stroke="#161b26" stroke-width="2.5"/>' +
          '<polyline points="75,151 89,151 89,165" fill="none" stroke="#161b26" stroke-width="2"/>' +
          '<path d="M223,165 A32,32 0 0,1 228.7,146.7" fill="none" stroke="#f59e0b" stroke-width="2"/>' +
          '<path d="M228,165 A27,27 0 0,1 232.8,149.6" fill="none" stroke="#f59e0b" stroke-width="1.8"/>' +
          '<path d="M75,67 A27,27 0 0,0 97.2,55.4" fill="none" stroke="#f59e0b" stroke-width="2"/>' +
          '<text x="64" y="34" font-size="13" font-weight="800">R</text><text x="62" y="178" font-size="13" font-weight="800">Q</text><text x="262" y="175" font-size="13" font-weight="800">P</text>' +
          '<text x="86" y="79" font-size="13" font-weight="800" fill="#b45309">y</text><text x="210" y="156" font-size="13" font-weight="800" fill="#b45309">x</text></svg>',
        steps: [
          'From <span class="c-ang">∠x</span> (at P): Opposite = QR, Adjacent = PQ, Hypotenuse = PR.',
          '<span class="math">sin x = ' + frac('QR', 'PR') + ', &nbsp; cos x = ' + frac('PQ', 'PR') + ', &nbsp; tan x = ' + frac('QR', 'PQ') + '</span>',
          'From <span class="c-ang">∠y</span> (at R): Opposite &amp; Adjacent swap! <span class="math">sin y = ' + frac('PQ', 'PR') + ', &nbsp; cos y = ' + frac('QR', 'PR') + ', &nbsp; tan y = ' + frac('PQ', 'QR') + '</span>',
          '<strong>Complementarity check:</strong> <span class="math">sin x = cos y</span>, <span class="math">cos x = sin y</span>, and <span class="math">tan x = ' + frac('1', 'tan y') + '</span>!'
        ]
      },
      {
        id: 'mt51b',
        label: 'Mind Test 5.1b (p. 111)',
        prompt: 'Write the values of sin x, cos x, tan x, sin y, cos y, and tan y for (a) △DEF, (b) △KLM, and (c) △PQR (split by altitude QS).',
        svg: '<svg viewBox="0 0 430 190"><rect width="430" height="190" fill="#fffdf8"/>' +
          '<text x="10" y="24" font-size="11.5" font-weight="800" fill="#556070">(a)</text>' +
          '<polygon points="24,45 114,45 114,148" fill="rgba(37,99,235,0.1)" stroke="#2563eb" stroke-width="2.2"/>' +
          '<polyline points="102,45 102,57 114,57" fill="none" stroke="#161b26" stroke-width="1.6"/>' +
          '<path d="M46,45 A22,22 0 0,1 38.5,61.6" fill="none" stroke="#f59e0b" stroke-width="1.8"/>' +
          '<path d="M42,45 A18,18 0 0,1 35.9,58.5" fill="none" stroke="#f59e0b" stroke-width="1.6"/>' +
          '<path d="M114,126 A22,22 0 0,0 99.5,131.4" fill="none" stroke="#f59e0b" stroke-width="1.8"/>' +
          '<text x="13" y="42" font-size="11.5" font-weight="800">D</text><text x="118" y="42" font-size="11.5" font-weight="800">E</text><text x="118" y="158" font-size="11.5" font-weight="800">F</text>' +
          '<text x="48" y="62" font-size="11.5" font-weight="800" fill="#b45309">x</text><text x="98" y="122" font-size="11.5" font-weight="800" fill="#b45309">y</text>' +
          '<text x="142" y="24" font-size="11.5" font-weight="800" fill="#556070">(b)</text>' +
          '<polygon points="221,53 165,95 207,151" fill="rgba(13,148,136,0.1)" stroke="#0d9488" stroke-width="2.2"/>' +
          '<polyline points="173.8,88.4 180.4,97.2 171.6,103.8" fill="none" stroke="#161b26" stroke-width="1.6"/>' +
          '<path d="M193.8,133.4 A22,22 0 0,1 210.1,129.2" fill="none" stroke="#f59e0b" stroke-width="1.8"/>' +
          '<path d="M196.2,136.6 A18,18 0 0,1 209.6,133.2" fill="none" stroke="#f59e0b" stroke-width="1.6"/>' +
          '<path d="M203.4,66.2 A22,22 0 0,0 217.9,74.8" fill="none" stroke="#f59e0b" stroke-width="1.8"/>' +
          '<text x="225" y="52" font-size="11.5" font-weight="800">K</text><text x="150" y="99" font-size="11.5" font-weight="800">L</text><text x="204" y="166" font-size="11.5" font-weight="800">M</text>' +
          '<text x="197" y="125" font-size="11.5" font-weight="800" fill="#b45309">x</text><text x="200" y="84" font-size="11.5" font-weight="800" fill="#b45309">y</text>' +
          '<text x="252" y="24" font-size="11.5" font-weight="800" fill="#556070">(c)</text>' +
          '<polygon points="262,148 408,148 318,40" fill="rgba(245,158,11,0.12)" stroke="#161b26" stroke-width="2.2"/>' +
          '<line x1="318" y1="40" x2="318" y2="148" stroke="#f04e45" stroke-width="2.2"/>' +
          '<polyline points="318,136 330,136 330,148" fill="none" stroke="#161b26" stroke-width="1.6"/>' +
          '<path d="M284,148 A22,22 0 0,0 272.2,128.5" fill="none" stroke="#f59e0b" stroke-width="1.8"/>' +
          '<path d="M280,148 A18,18 0 0,0 270.4,132.1" fill="none" stroke="#f59e0b" stroke-width="1.6"/>' +
          '<path d="M385,148 A23,23 0 0,1 393.3,130.3" fill="none" stroke="#f59e0b" stroke-width="1.8"/>' +
          '<text x="250" y="158" font-size="11.5" font-weight="800">P</text><text x="314" y="34" font-size="11.5" font-weight="800">Q</text>' +
          '<text x="412" y="158" font-size="11.5" font-weight="800">R</text><text x="314" y="164" font-size="11.5" font-weight="800">S</text>' +
          '<text x="285" y="141" font-size="11.5" font-weight="800" fill="#b45309">x</text><text x="373" y="141" font-size="11.5" font-weight="800" fill="#b45309">y</text></svg>',
        steps: [
          '<strong>(a) △DEF (∠E = 90°, Hyp = DF):</strong> <span class="math">sin x = ' + frac('EF', 'DF') + ', cos x = ' + frac('DE', 'DF') + ', tan x = ' + frac('EF', 'DE') + '</span> &nbsp;|&nbsp; <span class="math">sin y = ' + frac('DE', 'DF') + ', cos y = ' + frac('EF', 'DF') + ', tan y = ' + frac('DE', 'EF') + '</span>',
          '<strong>(b) △KLM (∠L = 90°, Hyp = KM):</strong> <span class="math">sin x = ' + frac('KL', 'KM') + ', cos x = ' + frac('LM', 'KM') + ', tan x = ' + frac('KL', 'LM') + '</span> &nbsp;|&nbsp; <span class="math">sin y = ' + frac('LM', 'KM') + ', cos y = ' + frac('KL', 'KM') + ', tan y = ' + frac('LM', 'KL') + '</span>',
          '<strong>(c) △PQR split at S (∠Q ≠ 90°!):</strong> Use <strong>△PQS</strong> for <span class="c-ang">x</span> (<span class="math">sin x = ' + frac('QS', 'PQ') + ', cos x = ' + frac('PS', 'PQ') + ', tan x = ' + frac('QS', 'PS') + '</span>) and <strong>△RQS</strong> for <span class="c-ang">y</span> (<span class="math">sin y = ' + frac('QS', 'QR') + ', cos y = ' + frac('RS', 'QR') + ', tan y = ' + frac('QS', 'RS') + '</span>).'
        ]
      },
      {
        id: 'ex4',
        label: 'Example 4 (p. 114)',
        prompt: 'In right-angled △PQR, PQ = 15 cm and QR = 8 cm. Calculate (a) length PR, (b) sin ∠PRQ, (c) cos ∠PRQ, (d) tan ∠QPR.',
        svg: '<svg viewBox="0 0 320 200"><rect width="320" height="200" fill="#fffdf8"/>' +
          '<polygon points="75,45 255,45 75,160" fill="rgba(240,78,69,0.12)" stroke="#161b26" stroke-width="2.5"/>' +
          '<polyline points="75,60 90,60 90,45" fill="none" stroke="#161b26" stroke-width="2"/>' +
          '<text x="63" y="40" font-size="13" font-weight="800">Q</text><text x="262" y="46" font-size="13" font-weight="800">P</text><text x="64" y="176" font-size="13" font-weight="800">R</text>' +
          '<text x="150" y="34" font-size="13" font-weight="800" fill="#0fa968">15 cm</text><text x="25" y="106" font-size="13" font-weight="800" fill="#f04e45">8 cm</text></svg>',
        steps: [
          '(a) By Pythagoras theorem: <span class="math">PR = ' + surd('15² + 8²') + ' = ' + surd('289') + ' = <strong>17 cm</strong></span>',
          '(b) &amp; (c) At ∠PRQ: Opp = PQ (15), Adj = QR (8), Hyp = PR (17) ⇒ <span class="math">sin ∠PRQ = ' + frac('15', '17') + ', &nbsp; cos ∠PRQ = ' + frac('8', '17') + '</span>',
          '(d) At ∠QPR: Opp = QR (8), Adj = PQ (15) ⇒ <span class="math">tan ∠QPR = ' + frac('8', '15') + '</span>'
        ]
      },
      {
        id: 'ex5',
        label: 'Example 5 (p. 114)',
        prompt: 'PQT and RQS are right-angled triangles on straight line PQR. Given PQ = 4 cm, RS = 10 cm, SQ = 6 cm and T is the midpoint of SQ (TQ = 3 cm), find QR, PT, sin ∠QRS, cos ∠TPQ, tan ∠PTQ, and tan ∠QSR.',
        svg: '<svg viewBox="0 0 320 200"><rect width="320" height="200" fill="#fffdf8"/>' +
          '<polygon points="150,165 150,35 280,165" fill="rgba(245,158,11,0.14)" stroke="#161b26" stroke-width="2.2"/>' +
          '<polygon points="150,165 150,100 75,165" fill="rgba(37,99,235,0.14)" stroke="#161b26" stroke-width="2.2"/>' +
          '<polyline points="138,165 138,153 150,153" fill="none" stroke="#161b26" stroke-width="1.8"/>' +
          '<polyline points="150,153 162,153 162,165" fill="none" stroke="#161b26" stroke-width="1.8"/>' +
          '<text x="145" y="27" font-size="12" font-weight="800">S</text><text x="134" y="102" font-size="12" font-weight="800">T</text>' +
          '<text x="58" y="172" font-size="12" font-weight="800">P</text><text x="145" y="182" font-size="12" font-weight="800">Q</text><text x="285" y="172" font-size="12" font-weight="800">R</text>' +
          '<text x="95" y="180" font-size="11.5" font-weight="800" fill="#0fa968">4 cm</text><text x="220" y="95" font-size="11.5" font-weight="800" fill="#2563eb">10 cm</text></svg>',
        steps: [
          '(a) <span class="math">QR = ' + surd('10² − 6²') + ' = ' + surd('64') + ' = <strong>8 cm</strong></span> &nbsp;|&nbsp; (b) <span class="math">PT = ' + surd('4² + 3²') + ' = ' + surd('25') + ' = <strong>5 cm</strong></span>',
          '(c) <span class="math">sin ∠QRS = ' + frac('6', '10') + ' = ' + frac('3', '5') + '</span> &nbsp;|&nbsp; (d) <span class="math">cos ∠TPQ = ' + frac('4', '5') + '</span>',
          '(e) <span class="math">tan ∠PTQ = ' + frac('4', '3') + '</span> &nbsp;|&nbsp; (f) <span class="math">tan ∠QSR = ' + frac('8', '6') + ' = ' + frac('4', '3') + '</span> (Always simplify ratios!)'
        ]
      }
    ],

    'example-ch3': [
      {
        id: 'ex6',
        label: 'Example 6 (p. 115)',
        prompt: 'If sin θ = 0.6 and cos θ = 0.8, calculate the value of tan θ.',
        svg: '<svg viewBox="0 0 300 175"><rect width="300" height="175" fill="#fffdf8"/><text x="150" y="75" text-anchor="middle" font-size="18" font-weight="800" fill="#2563eb">sin θ = 0.6, cos θ = 0.8</text><text x="150" y="112" text-anchor="middle" font-size="15" font-weight="700" fill="#556070">Use tan θ = sin θ / cos θ</text></svg>',
        steps: [
          'Recall the identity: <span class="math">tan θ = ' + frac('sin θ', 'cos θ') + '</span>',
          'Substitute: <span class="math">tan θ = ' + frac('0.6', '0.8') + ' = ' + frac('3', '4') + ' = <strong>0.75</strong></span>'
        ]
      },
      {
        id: 'ex7',
        label: 'Example 7 (p. 115)',
        prompt: 'If sin θ = 3/8 and tan θ = 3/√55, calculate the value of cos θ.',
        svg: '<svg viewBox="0 0 300 175"><rect width="300" height="175" fill="#fffdf8"/><text x="150" y="72" text-anchor="middle" font-size="17" font-weight="800" fill="#f04e45">sin θ = 3/8</text><text x="150" y="106" text-anchor="middle" font-size="17" font-weight="800" fill="#b45309">tan θ = 3/√55</text></svg>',
        steps: [
          'Start with <span class="math">tan θ = ' + frac('sin θ', 'cos θ') + '</span> ⇒ <span class="math">' + frac('3', surd('55')) + ' = ' + frac('3/8', 'cos θ') + '</span>',
          'Rearrange: <span class="math">cos θ = ' + frac('3/8', '3/' + surd('55')) + ' = <strong>' + frac(surd('55'), '8') + '</strong></span>'
        ]
      },
      {
        id: 'ex8',
        label: 'Example 8 (p. 116)',
        prompt: 'In △PQR (∠Q = 90°), PR = 20 cm and sin ∠QPR = 3/5. Calculate (a) QR, (b) cos ∠QPR.',
        svg: '<svg viewBox="0 0 300 180"><rect width="300" height="180" fill="#fffdf8"/>' +
          '<polygon points="45,140 245,140 190,40" fill="rgba(15,169,104,0.14)" stroke="#161b26" stroke-width="2.2"/>' +
          '<text x="32" y="148" font-size="12" font-weight="800">P</text><text x="186" y="32" font-size="12" font-weight="800">Q</text><text x="252" y="148" font-size="12" font-weight="800">R</text>' +
          '<text x="135" y="158" font-size="12" font-weight="800" fill="#2563eb">20 cm</text></svg>',
        steps: [
          '(a) <span class="math">sin ∠QPR = ' + frac('QR', 'PR') + ' = ' + frac('3', '5') + '</span> ⇒ <span class="math">' + frac('QR', '20') + ' = ' + frac('3', '5') + '</span> ⇒ <span class="math">QR = ' + frac('3(20)', '5') + ' = <strong>12 cm</strong></span>',
          '(b) Find PQ using Pythagoras: <span class="math">PQ = ' + surd('20² − 12²') + ' = ' + surd('256') + ' = 16 cm</span>',
          'Thus <span class="math">cos ∠QPR = ' + frac('PQ', 'PR') + ' = ' + frac('16', '20') + ' = <strong>' + frac('4', '5') + '</strong></span>'
        ]
      },
      {
        id: 'ex9',
        label: 'Example 9 (p. 116)',
        prompt: 'Right-angled △PQT and △RQS have straight lines PQR and STQ (with ST = TQ). PQ = 12 cm, PT = 13 cm, SR = 26 cm. Find cos x.',
        svg: '<svg viewBox="0 0 320 185"><rect width="320" height="185" fill="#fffdf8"/>' +
          '<polygon points="135,155 135,30 285,155" fill="rgba(245,158,11,0.14)" stroke="#161b26" stroke-width="2"/>' +
          '<polygon points="135,155 135,92 40,155" fill="rgba(37,99,235,0.1)" stroke="#161b26" stroke-width="2"/>' +
          '<text x="26" y="162" font-size="12" font-weight="800">P</text><text x="132" y="172" font-size="12" font-weight="800">Q</text><text x="290" y="162" font-size="12" font-weight="800">R</text><text x="132" y="22" font-size="12" font-weight="800">S</text><text x="122" y="92" font-size="12" font-weight="800">T</text>' +
          '<text x="78" y="170" font-size="11" font-weight="800">12 cm</text><text x="68" y="114" font-size="11" font-weight="800">13 cm</text><text x="215" y="88" font-size="11" font-weight="800">26 cm</text><text x="242" y="148" font-size="12" font-weight="800" fill="#b45309">x</text></svg>',
        steps: [
          'Find TQ first: <span class="math">TQ = ' + surd('13² − 12²') + ' = ' + surd('25') + ' = 5 cm</span> ⇒ <span class="math">SQ = 2(5) = 10 cm</span>',
          'Next find RQ: <span class="math">RQ = ' + surd('26² − 10²') + ' = ' + surd('576') + ' = 24 cm</span>',
          'Thus <span class="math">cos x = ' + frac('RQ', 'SR') + ' = ' + frac('24', '26') + ' = <strong>' + frac('12', '13') + '</strong></span>'
        ]
      },
      {
        id: 'ex10',
        label: 'Example 10 (pp. 116–117)',
        prompt: 'In right-angled △PRS, PQR is a straight line, PQ = QS = 10 cm, ∠QPS = 30°, and cos 60° = 0.5. Calculate PS (2 d.p.).',
        svg: '<svg viewBox="0 0 320 185"><rect width="320" height="185" fill="#fffdf8"/>' +
          '<polygon points="45,155 260,155 260,35" fill="rgba(245,158,11,0.18)" stroke="#161b26" stroke-width="2.2"/>' +
          '<line x1="165" y1="155" x2="260" y2="35" stroke="#161b26" stroke-width="2"/>' +
          '<text x="34" y="162" font-size="12" font-weight="800">P</text><text x="162" y="172" font-size="12" font-weight="800">Q</text><text x="266" y="162" font-size="12" font-weight="800">R</text><text x="266" y="38" font-size="12" font-weight="800">S</text>' +
          '<text x="80" y="148" font-size="11.5" font-weight="800" fill="#b45309">30°</text><text x="95" y="172" font-size="11.5" font-weight="800">10 cm</text></svg>',
        steps: [
          'Since △PQS is isosceles (PQ = QS), ∠QSP = 30°, so ∠PQS = 180° − 30° − 30° = 120° ⇒ <strong>∠SQR = 60°</strong>.',
          'Using <span class="math">cos 60° = ' + frac('QR', '10') + ' = ' + frac('1', '2') + '</span> ⇒ <span class="math">QR = 5 cm</span>, so <span class="math">SR = ' + surd('10² − 5²') + ' = ' + surd('75') + ' cm</span>.',
          'Finally in △PRS (PR = 10 + 5 = 15): <span class="math">PS = ' + surd('(' + surd('75') + ')² + 15²') + ' = ' + surd('300') + ' = <strong>17.32 cm</strong></span>'
        ]
      }
    ],

    'example-ch4': [
      {
        id: 'ex11',
        label: 'Example 11 (p. 119)',
        prompt: 'Calculate the exact values below without using a calculator (parts a–e).',
        svg: '<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#fffdf8"/>' +
          '<text x="160" y="45" text-anchor="middle" font-size="15" font-weight="800" fill="#0d9488">Special Angles Cheat Sheet</text>' +
          '<text x="160" y="82" text-anchor="middle" font-size="13" font-weight="700">sin 30° = 1/2   |   cos 30° = √3/2   |   tan 30° = 1/√3</text>' +
          '<text x="160" y="112" text-anchor="middle" font-size="13" font-weight="700">sin 45° = 1/√2  |   cos 45° = 1/√2   |   tan 45° = 1</text>' +
          '<text x="160" y="142" text-anchor="middle" font-size="13" font-weight="700">sin 60° = √3/2  |   cos 60° = 1/2    |   tan 60° = √3</text></svg>',
        steps: [
          '<strong>(a) sin 45° + cos 45°</strong> = ' + frac('1', surd('2')) + ' + ' + frac('1', surd('2')) + ' = ' + frac('2', surd('2')) + ' = <strong>' + surd('2') + '</strong>',
          '<strong>(b) 3 cos 30° − 2 sin 60°</strong> = 3(' + frac(surd('3'), '2') + ') − 2(' + frac(surd('3'), '2') + ') = <strong>' + frac(surd('3'), '2') + '</strong>',
          '<strong>(c) 2 tan 45° − 2 cos 60°</strong> = 2(1) − 2(' + frac('1', '2') + ') = 2 − 1 = <strong>1</strong>',
          '<strong>(d) (2 sin 60°)(4 cos 30°) − 4 tan 60°</strong> = 2(' + frac(surd('3'), '2') + ')·4(' + frac(surd('3'), '2') + ') − 4' + surd('3') + ' = 2(3) − 4' + surd('3') + ' = <strong>6 − 4' + surd('3') + '</strong>',
          '<strong>(e) (3 tan 30°)(4 sin 60°) + 4 sin 45°</strong> = 3(' + frac('1', surd('3')) + ')·4(' + frac(surd('3'), '2') + ') + 4(' + frac('1', surd('2')) + ') = 6 + ' + frac('4', surd('2')) + ' = <strong>6 + 2' + surd('2') + '</strong>'
        ]
      }
    ],

    'example-ch6': [
      {
        id: 'ex15a',
        label: 'Example 15a — Ladder (p. 122)',
        prompt: 'A ladder leans against a wall forming right-angled △PQR. Height QR = 2.5 m and ∠QPR = 50°. Calculate the length of ladder PR (2 d.p.).',
        svg: '<svg viewBox="0 0 300 180"><rect width="300" height="180" fill="#fffdf8"/>' +
          '<polygon points="75,150 220,150 220,40" fill="rgba(240,78,69,0.1)" stroke="#161b26" stroke-width="2.2"/>' +
          '<polyline points="206,150 206,136 220,136" fill="none" stroke="#161b26" stroke-width="2"/>' +
          '<text x="60" y="162" font-size="12" font-weight="800">P</text><text x="225" y="162" font-size="12" font-weight="800">Q</text><text x="225" y="38" font-size="12" font-weight="800">R</text>' +
          '<text x="106" y="143" font-size="12" font-weight="800" fill="#b45309">50°</text><text x="230" y="98" font-size="12" font-weight="800" fill="#f04e45">2.5 m</text></svg>',
        steps: [
          'Opposite = QR (2.5 m), Hypotenuse = PR ⇒ choose <strong>sin</strong>!',
          '<span class="math">sin 50° = ' + frac('2.5', 'PR') + '</span>',
          '<span class="math">PR = ' + frac('2.5', 'sin 50°') + ' = <strong>3.26 m</strong> (2 d.p.)</span>'
        ]
      },
      {
        id: 'ex15b',
        label: 'Example 15b — Cuboid (pp. 122–123)',
        prompt: 'In cuboid ABCDEFGH, BC = 8 cm, CH = 5 cm, and height HE = 4 cm. Calculate the value of ∠FCG in right-angled △FGC.',
        svg: '<svg viewBox="0 0 300 180"><rect width="300" height="180" fill="#fffdf8"/>' +
          '<polygon points="65,140 205,140 95,95" fill="rgba(245,158,11,0.2)" stroke="#161b26" stroke-width="2"/>' +
          '<polygon points="95,45 95,95 205,140" fill="rgba(240,78,69,0.22)" stroke="#f04e45" stroke-width="2.2"/>' +
          '<text x="52" y="148" font-size="12" font-weight="800">B</text><text x="212" y="148" font-size="12" font-weight="800">C</text>' +
          '<text x="80" y="96" font-size="12" font-weight="800">G</text><text x="82" y="42" font-size="12" font-weight="800">F</text>' +
          '<text x="128" y="156" font-size="11.5" font-weight="800">8 cm</text><text x="58" y="118" font-size="11.5" font-weight="800">5 cm</text><text x="64" y="72" font-size="11.5" font-weight="800" fill="#f04e45">4 cm</text></svg>',
        steps: [
          'First find base diagonal CG in △BCG: <span class="math">CG = ' + surd('8² + 5²') + ' = ' + surd('89') + ' cm</span>',
          'In vertical △FGC, FG = HE = 4 cm (Opposite) and CG = ' + surd('89') + ' cm (Adjacent).',
          '<span class="math">tan ∠FCG = ' + frac('4', surd('89')) + '</span> ⇒ <span class="math">∠FCG = tan⁻¹(' + frac('4', surd('89')) + ') = <strong>22.98°</strong> or <strong>22° 59\'</strong></span>'
        ]
      }
    ]
  };

  function renderStepper(containerId, list) {
    var root = document.getElementById(containerId);
    if (!root || !list || list.length === 0) return;

    var activeIdx = 0;
    var revealedCount = 1;

    function draw() {
      var ex = list[activeIdx];
      var tabsHtml = '';
      if (list.length > 1) {
        tabsHtml = '<div class="tab-group">' + list.map(function (item, i) {
          return '<button type="button" class="tab-btn ' + (i === activeIdx ? 'active' : '') + '" data-ex-idx="' + i + '">' + item.label + '</button>';
        }).join('') + '</div>';
      }

      var stepsHtml = ex.steps.map(function (st, idx) {
        var hidden = idx >= revealedCount ? ' hidden' : '';
        return '<div class="step-card' + hidden + '"><div class="step-num">Step ' + (idx + 1) + '</div><div>' + st + '</div></div>';
      }).join('');

      var doneAll = revealedCount >= ex.steps.length;

      root.innerHTML =
        '<div class="example-box">' +
          '<div class="example-topbar">' +
            '<div class="example-tag">📘 Textbook Worked Example · ' + ex.label + '</div>' +
            tabsHtml +
          '</div>' +
          '<div class="example-body">' +
            '<div class="example-figure">' + ex.svg + '</div>' +
            '<div>' +
              '<p style="font-weight:700;">' + ex.prompt + '</p>' +
              '<div class="step-list">' + stepsHtml + '</div>' +
              '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
                '<button type="button" class="btn btn-sm btn-primary ex-next" ' + (doneAll ? 'disabled style="opacity:0.55;"' : '') + '>' + (doneAll ? 'All Steps Revealed ✓' : 'Reveal Next Step →') + '</button>' +
                '<button type="button" class="btn btn-sm btn-secondary ex-all">Show All</button>' +
                '<button type="button" class="btn btn-sm btn-secondary ex-reset">Reset</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      // Bind events
      var tabBtns = root.querySelectorAll('[data-ex-idx]');
      for (var t = 0; t < tabBtns.length; t++) {
        tabBtns[t].addEventListener('click', function () {
          activeIdx = Number(this.getAttribute('data-ex-idx'));
          revealedCount = 1;
          window.TrigLab.Audio.playClick();
          draw();
        });
      }
      root.querySelector('.ex-next').addEventListener('click', function () {
        if (revealedCount < ex.steps.length) {
          revealedCount++;
          window.TrigLab.Audio.playTick();
          draw();
        }
      });
      root.querySelector('.ex-all').addEventListener('click', function () {
        revealedCount = ex.steps.length;
        window.TrigLab.Audio.playClick();
        draw();
      });
      root.querySelector('.ex-reset').addEventListener('click', function () {
        revealedCount = 1;
        window.TrigLab.Audio.playClick();
        draw();
      });
    }

    draw();
  }

  window.TrigLab.Examples = {
    initAll: function () {
      for (var cid in EXAMPLES_BY_SECTION) {
        if (Object.prototype.hasOwnProperty.call(EXAMPLES_BY_SECTION, cid)) {
          renderStepper(cid, EXAMPLES_BY_SECTION[cid]);
        }
      }
    }
  };
})();
