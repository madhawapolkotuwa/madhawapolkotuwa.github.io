/* ===== Signal chain demo: ADC -> CIC -> FIR -> Phase shift =====
   A live JavaScript model of the dsPIC33CH firmware's signal chain, drawn into the canvases
   in the #chain section. Labels follow the page language through window.I18N (i18n.js). */
(function () {
  var root = document.getElementById("chain");
  var $ = function (id) {
    return document.getElementById(id);
  };
  var reduce =
    window.matchMedia &&
    matchMedia("(prefers-reduced-motion:reduce)").matches;

  /* ---------- Parameters (defaults come from the C files where noted) ---------- */
  var P = {
    // Input signal: NOT in the C files, demo defaults
    fin: 1.6, // Hz, centre of the 1.2-2.0 Hz band-pass in init_fir()
    amp: 10000, // counts (default)
    noise: 400, // counts rms (default)
    intf: true, // out-of-band interferers: 5 Hz tone + HF tone (default)
    // ADC (adc.c)
    fs: 1000, // per-channel rate: 4 kHz PWM tick / 4 muxed channels
    // CIC (cic_filter.c)
    N: 3, // stages: CIC_MAX_STAGES not in files, 3 is a default
    M: 10, // decimation 1 kHz -> 100 Hz (FIR is designed for fs = 100)
    gain: 1, // digital_gain.c table: 1, 2, 4, 8, 16, 32
    // FIR (fir_filters.c / fir_coeff_cal.c)
    type: "bp",
    win: "hamming",
    taps: 201, // FIR_TAPS not in files: default, adjust
    fl: 1.2,
    fh: 2.0, // Hz, from init_fir(..., 1.2f, 2.0f)
    // Phase shift (phase_shift.c)
    ang: 30, // degrees, default; C takes Q15 sin/cos from g_stPhaseAngle
    speed: 1,
  };
  var WIN = 6; // seconds of history shown
  var ADC_OFFSET = 1800; // demo DC offset (counts) removed by the offset calibration in adc.c

  // Labels are [English, Japanese]; a plain string is shown in both languages.
  var CFG = [
    [
      ["Input signal", "入力信号"],
      [
        {
          k: "fin",
          l: ["Input frequency", "入力周波数"],
          t: "r",
          min: 0.2,
          max: 20,
          s: 0.1,
          u: " Hz",
        },
        {
          k: "amp",
          l: ["Amplitude", "振幅"],
          t: "r",
          min: 500,
          max: 30000,
          s: 500,
          u: " cnt",
        },
        {
          k: "noise",
          l: ["Noise (rms)", "ノイズ（rms）"],
          t: "r",
          min: 0,
          max: 3000,
          s: 50,
          u: " cnt",
        },
        {
          k: "intf",
          l: ["Out-of-band interferers", "帯域外の干渉波"],
          t: "c",
        },
      ],
    ],
    [
      "ADC",
      [
        {
          k: "fs",
          l: ["Fs (per channel)", "Fs（チャンネルあたり）"],
          t: "s",
          o: [
            [500, "500 Hz"],
            [
              1000,
              ["1 kHz (4 kHz tick ÷ 4 ch)", "1 kHz（4 kHz tick ÷ 4ch）"],
            ],
            [2000, "2 kHz"],
            [5000, "5 kHz"],
            [10000, "10 kHz"],
            [
              20000,
              [
                "20 kHz (80 kHz tick ÷ 4 ch)",
                "20 kHz（80 kHz tick ÷ 4ch）",
              ],
            ],
          ],
        },
      ],
    ],
    [
      "CIC",
      [
        {
          k: "N",
          l: ["Order (stages)", "次数（段数）"],
          t: "s",
          o: [
            [1, "1"],
            [2, "2"],
            [3, "3"],
            [4, "4"],
            [5, "5"],
          ],
        },
        {
          k: "M",
          l: ["Decimation ratio M", "デシメーション比 M"],
          t: "r",
          min: 2,
          max: 100,
          s: 1,
          u: "×",
        },
        {
          k: "gain",
          l: ["Digital gain", "デジタルゲイン"],
          t: "s",
          o: [
            [1, "1×"],
            [2, "2×"],
            [4, "4×"],
            [8, "8×"],
            [16, "16×"],
            [32, "32×"],
          ],
        },
      ],
    ],
    [
      "FIR",
      [
        {
          k: "type",
          l: ["Filter type", "フィルタ種別"],
          t: "s",
          o: [
            ["bp", ["Band-pass", "バンドパス"]],
            ["lp", ["Low-pass", "ローパス"]],
            ["hp", ["High-pass", "ハイパス"]],
            ["bs", ["Band-stop", "バンドストップ"]],
          ],
        },
        {
          k: "win",
          l: ["Window", "窓関数"],
          t: "s",
          o: [
            ["hamming", ["Hamming", "ハミング"]],
            ["hann", ["Hann", "ハン"]],
            ["blackman", ["Blackman", "ブラックマン"]],
            ["kaiser", ["Kaiser (As = 60 dB)", "カイザー（As = 60 dB）"]],
            ["rect", ["Rectangular", "矩形"]],
          ],
        },
        {
          k: "taps",
          l: ["Taps", "タップ数"],
          t: "r",
          min: 31,
          max: 401,
          s: 2,
          u: "",
        },
        {
          k: "fl",
          l: ["Lower cutoff", "下側カットオフ"],
          t: "r",
          min: 0.2,
          max: 10,
          s: 0.1,
          u: " Hz",
        },
        {
          k: "fh",
          l: ["Upper cutoff", "上側カットオフ"],
          t: "r",
          min: 0.3,
          max: 20,
          s: 0.1,
          u: " Hz",
        },
      ],
    ],
    [
      ["Phase shift", "位相シフト"],
      [
        {
          k: "ang",
          l: ["Rotation angle", "回転角"],
          t: "r",
          min: 0,
          max: 360,
          s: 1,
          u: "°",
        },
      ],
    ],
    [
      ["Playback", "再生"],
      [
        {
          k: "speed",
          l: ["Speed", "再生速度"],
          t: "s",
          o: [
            [0.25, "0.25×"],
            [0.5, "0.5×"],
            [1, "1×"],
            [2, "2×"],
          ],
        },
      ],
    ],
  ];
  var TN = {
    bp: ["band-pass", "バンドパス"],
    lp: ["low-pass", "ローパス"],
    hp: ["high-pass", "ハイパス"],
    bs: ["band-stop", "バンドストップ"],
  };
  var WN = {
    hamming: ["hamming", "ハミング"],
    hann: ["hann", "ハン"],
    blackman: ["blackman", "ブラックマン"],
    kaiser: ["kaiser", "カイザー"],
    rect: ["rectangular", "矩形"],
  };
  function L(x) {
    return typeof x === "string" ? x : x[I18N.lang === "ja" ? 1 : 0];
  }
  var STRUCT = {
    fs: 1,
    N: 1,
    M: 1,
    type: 1,
    win: 1,
    taps: 1,
    fl: 1,
    fh: 1,
  };

  var playing = !reduce,
    dirty = true,
    visible = true,
    S,
    qh,
    resp;

  /* ---------- Controls ---------- */
  var els = {},
    heads = [],
    pb;
  function showVal(c) {
    if (c.t === "r") els[c.k].em.textContent = P[c.k] + (c.u || "");
  }
  function pbText() {
    pb.textContent = playing
      ? L(["Pause", "一時停止"])
      : L(["Play", "再生"]);
  }
  (function () {
    var pn = $("sc-panel");
    pb = document.createElement("button");
    pb.type = "button";
    pb.onclick = function () {
      playing = !playing;
      pbText();
    };
    pn.appendChild(pb);
    CFG.forEach(function (g) {
      var h = document.createElement("h3");
      heads.push([h, g[0]]);
      pn.appendChild(h);
      g[1].forEach(function (c) {
        var d = document.createElement("div");
        d.className = "ctl";
        var lab = document.createElement("label"),
          sp = document.createElement("span"),
          em = document.createElement("em");
        lab.appendChild(sp);
        lab.appendChild(em);
        d.appendChild(lab);
        var inp,
          opts = [];
        if (c.t === "r") {
          inp = document.createElement("input");
          inp.type = "range";
          inp.min = c.min;
          inp.max = c.max;
          inp.step = c.s;
          inp.value = P[c.k];
        } else if (c.t === "s") {
          inp = document.createElement("select");
          c.o.forEach(function (o) {
            var op = document.createElement("option");
            op.value = o[0];
            inp.appendChild(op);
            opts.push(op);
          });
          inp.value = P[c.k];
        } else {
          inp = document.createElement("input");
          inp.type = "checkbox";
          inp.checked = P[c.k];
          lab.appendChild(inp);
        }
        if (c.t !== "c") d.appendChild(inp);
        inp.oninput = function () {
          P[c.k] =
            c.t === "c"
              ? inp.checked
              : isNaN(+inp.value)
                ? inp.value
                : +inp.value;
          showVal(c);
          if (STRUCT[c.k]) build();
          else refresh();
        };
        els[c.k] = { inp: inp, em: em, sp: sp, opts: opts, c: c };
        pn.appendChild(d);
        showVal(c);
      });
    });
  })();
  function relabel() {
    heads.forEach(function (h) {
      h[0].textContent = L(h[1]);
    });
    for (var k in els) {
      var e = els[k];
      e.sp.textContent = L(e.c.l);
      e.inp.setAttribute("aria-label", L(e.c.l));
      if (e.c.t === "s")
        e.opts.forEach(function (op, i) {
          op.textContent = L(e.c.o[i][1]);
        });
    }
    pbText();
  }
  relabel();

  /* ---------- DSP design ---------- */
  function outFs() {
    return P.fs / P.M;
  }
  function sat16(v) {
    return v > 32767 ? 32767 : v < -32768 ? -32768 : v;
  }
  function i0(x) {
    var s = 1,
      t = 1;
    for (var k = 1; k < 80; k++) {
      t *= (x * x) / 4 / (k * k);
      s += t;
      if (t < 1e-12 * s) break;
    }
    return s;
  }
  function mMax() {
    return Math.floor(Math.pow(65535, 1 / P.N) + 1e-9);
  } // C rule: M^N <= 65535

  function design() {
    var fs = outFs(),
      N = P.taps,
      sh = Math.floor((N - 1) / 2);
    var fl = Math.min(P.fl, 0.45 * fs),
      fh = Math.min(Math.max(P.fh, fl + 0.1), 0.49 * fs);
    function lp(fc, k) {
      return k === 0
        ? (2 * fc) / fs
        : Math.sin((2 * Math.PI * fc * k) / fs) / (Math.PI * k);
    }
    var beta = 0.1102 * (60 - 8.7); // Kaiser beta for As = 60 dB (usAs = 600 in FirCoeffCalIni)
    var ib = i0(beta),
      h = new Float64Array(N),
      n;
    for (n = 0; n < N; n++) {
      var k = n - sh,
        d = k === 0 ? 1 : 0,
        a = (2 * Math.PI * n) / N; // C code uses n/N, not n/(N-1)
      var v =
        P.type === "lp"
          ? lp(fl, k)
          : P.type === "hp"
            ? d - lp(fl, k)
            : P.type === "bp"
              ? lp(fh, k) - lp(fl, k)
              : d - (lp(fh, k) - lp(fl, k));
      var w = 1;
      if (P.win === "hamming") w = 25 / 46 - (21 / 46) * Math.cos(a);
      else if (P.win === "hann") w = 0.5 * (1 - Math.cos(a));
      else if (P.win === "blackman")
        w = 0.42 - 0.5 * Math.cos(a) + 0.08 * Math.cos(2 * a);
      else if (P.win === "kaiser") {
        var r = (2 * (n - (N - 1) / 2)) / N;
        w = i0(beta * Math.sqrt(1 - r * r)) / ib;
      }
      h[n] = v * w;
    }
    // Gain normalisation as in __coeffCal()
    var sc = 0;
    if (P.type === "hp") {
      for (n = 0; n < N; n++) sc += n % 2 ? -h[n] : h[n];
    } else if (P.type === "bp") {
      var w0 = (2 * Math.PI * (fl + fh)) / 2 / fs,
        re = 0,
        im = 0;
      for (n = 0; n < N; n++) {
        re += h[n] * Math.cos(w0 * n);
        im -= h[n] * Math.sin(w0 * n);
      }
      sc = Math.hypot(re, im);
    } else for (n = 0; n < N; n++) sc += h[n];
    sc = Math.abs(sc);
    if (sc > 1e-6) for (n = 0; n < N; n++) h[n] /= sc;
    qh = new Int32Array(N);
    for (n = 0; n < N; n++)
      qh[n] = Math.max(-32768, Math.min(32767, Math.round(h[n] * 32768))); // Q15
    var fmax = Math.min(fs / 2, Math.max(10, 4 * fh));
    resp = { fmax: fmax, db: [] };
    for (var i = 0; i < 200; i++) {
      var f = (fmax * i) / 199,
        ww = (2 * Math.PI * f) / fs,
        rr = 0,
        ii = 0;
      for (n = 0; n < N; n++) {
        rr += qh[n] * Math.cos(ww * n);
        ii -= qh[n] * Math.sin(ww * n);
      }
      resp.db.push(
        20 * Math.log10(Math.max(Math.hypot(rr, ii) / 32768, 1e-5)),
      );
    }
  }

  /* ---------- Simulation state ---------- */
  function Buf(n) {
    this.n = n;
    this.d = new Float32Array(n);
    this.i = 0;
  }
  Buf.prototype.push = function (v) {
    this.d[this.i] = v;
    this.i = (this.i + 1) % this.n;
  };
  function pair(rate) {
    var n = Math.max(8, Math.round(rate * WIN));
    return [new Buf(n), new Buf(n)];
  }

  function build() {
    var mm = mMax();
    if (P.M > mm) {
      P.M = mm;
      els.M.inp.value = mm;
      showVal(els.M.c);
    }
    els.M.inp.max = Math.min(100, mm);
    design();
    var r = outFs();
    S = {
      n: 0,
      t: 0,
      ph: 0,
      p5: 0,
      ph2: 0,
      adc: pair(P.fs),
      cic: pair(r),
      fir: pair(r),
      out: pair(r),
      ch: [0, 1].map(function () {
        return { I: new Int32Array(5), C: new Int32Array(5), ph: 0 };
      }),
      dl: [0, 1].map(function () {
        return new Int32Array(P.taps);
      }),
      di: 0,
      div: Math.pow(P.M, P.N),
    };
    refresh();
    var n = Math.ceil(WIN * P.fs);
    for (var i = 0; i < n; i++) sample(); // pre-fill so plots are never empty
    S.t = S.n / P.fs;
    dirty = true;
  }
  function fmt(v) {
    return v >= 1000
      ? v / 1000 + " kHz"
      : v.toFixed(v < 10 ? 1 : 0) + " Hz";
  }
  function refresh() {
    var ja = I18N.lang === "ja",
      r = outFs(),
      N = P.N,
      M = P.M,
      ang = (P.ang * Math.PI) / 180;
    S.s = Math.round(Math.sin(ang) * 32767);
    S.c = Math.round(Math.cos(ang) * 32767);
    var bits = (N * Math.log2(M)).toFixed(1),
      tn = L(TN[P.type]),
      wn = L(WN[P.win]);
    var cut =
      P.type === "bp" || P.type === "bs" ? P.fl + "–" + P.fh : P.fl;
    var gd = ((P.taps - 1) / 2 / r).toFixed(2);
    $("sc-b1").textContent = ja
      ? "16ビット · " + fmt(P.fs) + "/ch"
      : "16-bit · " + fmt(P.fs) + " / ch";
    $("sc-b2").textContent = "N=" + N + " · ↓" + M + " → " + fmt(r);
    $("sc-b3").textContent = ja
      ? P.taps + "タップ " + tn + " · Q15"
      : P.taps + "-tap " + tn + " · Q15";
    $("sc-b4").textContent = ja
      ? P.ang + "°回転 · Q15 sin/cos"
      : "Rotate " + P.ang + "° · Q15 sin/cos";
    $("sc-i1").textContent = ja
      ? "LTC1867（16ビット・ユニポーラ）、4チャンネルのマルチプレクサ（Hペアを表示）。オフセット補正のうえ int16 に飽和。チャンネルあたり " +
      fmt(P.fs) +
      "。"
      : "LTC1867 16-bit unipolar, 4-channel mux (the H pair is shown). Offset-calibrated and saturated to int16, " +
      fmt(P.fs) +
      " per channel.";
    var alias = P.fin > r / 2;
    $("sc-i2").innerHTML = ja
      ? "ラップアラウンドする int32 の積分器とコム、M<sup>N</sup> = " +
      S.div +
      " でゲイン補正し、int16 に飽和。ビット増加 +" +
      bits +
      " ビット。出力レート " +
      fmt(P.fs) +
      " / " +
      M +
      " = <b>" +
      fmt(r) +
      "</b>。" +
      (alias
        ? ' <span class="warn">入力が出力のナイキスト周波数を超えているため、折り返し（エイリアシング）が発生します。</span>'
        : "")
      : "Wrapping int32 integrators and combs, ÷ M<sup>N</sup> = " +
      S.div +
      " gain correction, saturate int16. Bit growth +" +
      bits +
      " bits. Output rate " +
      fmt(P.fs) +
      " / " +
      M +
      " = <b>" +
      fmt(r) +
      "</b>." +
      (alias
        ? ' <span class="warn">Input is above the output Nyquist and will alias.</span>'
        : "");
    $("sc-i3").textContent = ja
      ? P.taps +
      "タップ、" +
      tn +
      "、" +
      wn +
      "窓、fs = " +
      fmt(r) +
      " で設計、カットオフ " +
      cut +
      " Hz。群遅延 " +
      gd +
      " 秒。"
      : P.taps +
      " taps, " +
      tn +
      ", " +
      wn +
      " window, designed at fs = " +
      fmt(r) +
      ", cutoff " +
      cut +
      " Hz. Group delay " +
      gd +
      " s.";
    $("sc-i4").textContent = ja
      ? "X′ = HX·sin θ − HY·cos θ,  Y′ = HX·cos θ + HY·sin θ  （Q15: sin = " +
      S.s +
      "、cos = " +
      S.c +
      "）。(HX, HY) ペアの回転です。"
      : "X′ = HX·sin θ − HY·cos θ,  Y′ = HX·cos θ + HY·sin θ  (Q15 sin = " +
      S.s +
      ", cos = " +
      S.c +
      "). A rotation of the (HX, HY) pair.";
    dirty = true;
  }

  function sample() {
    var A = P.amp,
      fs = P.fs,
      TP = 2 * Math.PI,
      q;
    S.ph = (S.ph + (TP * P.fin) / fs) % TP;
    S.p5 = (S.p5 + (TP * 5) / fs) % TP;
    S.ph2 = (S.ph2 + TP * 0.03) % TP; // HF interferer at 0.03·Fs (default)
    function g() {
      return (
        ((Math.random() + Math.random() + Math.random() - 1.5) / 0.5) *
        P.noise
      );
    }
    var x = A * Math.cos(S.ph),
      y = 0.6 * A * Math.sin(S.ph); // HY: quadrature-ish channel at 0.6 amplitude (default)
    if (P.intf) {
      var it = 0.5 * A * Math.sin(S.p5),
        hf = 0.3 * A * Math.sin(S.ph2);
      x += it + hf;
      y += 0.7 * it - hf;
    }
    // ADC: raw code (offset + 32768) clipped to 0..65535, calibrated offset subtracted, saturated (adc.c)
    var cal = 32768 + ADC_OFFSET;
    var a = [x, y].map(function (v) {
      return sat16(
        Math.min(65535, Math.max(0, Math.round(cal + v + g()))) - cal,
      );
    });
    S.adc[0].push(a[0]);
    S.adc[1].push(a[1]);
    S.n++;
    // CIC (cic_push)
    var N = P.N,
      out = [],
      ready = false;
    for (q = 0; q < 2; q++) {
      var c = S.ch[q],
        I = c.I,
        C = c.C;
      I[0] = (I[0] + a[q]) | 0;
      for (var s = 1; s < N; s++) I[s] = (I[s] + I[s - 1]) | 0;
      if (++c.ph < P.M) continue;
      c.ph = 0;
      var v = I[N - 1];
      for (s = 0; s < N; s++) {
        var t = (v - C[s]) | 0;
        C[s] = v;
        v = t;
      }
      out[q] = sat16(Math.trunc(v / S.div));
      ready = true;
    }
    if (!ready) return;
    // digital gain (digital_gain.c): saturating multiply
    for (q = 0; q < 2; q++) {
      var gv = sat16(Math.round(out[q] * P.gain));
      out[q] = gv;
      S.cic[q].push(gv);
    }
    // FIR: direct form, Q15 coefficients
    var T = P.taps,
      f = [];
    S.di = (S.di + 1) % T;
    for (q = 0; q < 2; q++) {
      var d = S.dl[q];
      d[S.di] = out[q];
      var acc = 0,
        idx = S.di;
      for (var k = 0; k < T; k++) {
        acc += qh[k] * d[idx];
        idx = idx === 0 ? T - 1 : idx - 1;
      }
      f[q] = sat16(Math.round(acc / 32768));
      S.fir[q].push(f[q]);
    }
    // Phase shift: PhaseShiftX / PhaseShiftY (Q15 rotation)
    var px = Math.floor((f[0] * S.s - f[1] * S.c) / 32768),
      py = Math.floor((f[0] * S.c + f[1] * S.s) / 32768);
    S.out[0].push(sat16(px));
    S.out[1].push(sat16(py)); // the C code does not saturate here; clamped for display only
  }

  /* ---------- Drawing ---------- */
  var cs = getComputedStyle(root);
  function col(n) {
    return cs.getPropertyValue(n).trim();
  }
  var FONT =
    '11px "Instrument Sans", "Hiragino Sans", "Yu Gothic", "Noto Sans JP", system-ui, sans-serif';
  function size(cv) {
    var d = window.devicePixelRatio || 1,
      w = cv.clientWidth,
      h = cv.clientHeight;
    if (
      cv.width !== Math.round(w * d) ||
      cv.height !== Math.round(h * d)
    ) {
      cv.width = Math.round(w * d);
      cv.height = Math.round(h * d);
    }
    var c = cv.getContext("2d");
    c.setTransform(d, 0, 0, d, 0, 0);
    return [c, w, h];
  }
  function plot(id, series) {
    var z = size($(id)),
      c = z[0],
      w = z[1],
      h = z[2];
    c.clearRect(0, 0, w, h);
    var m = 34,
      pw = w - m - 6;
    function y(v) {
      return h / 2 - (v / 32768) * (h / 2 - 8);
    }
    c.font = FONT;
    c.fillStyle = col("--c-mut");
    c.strokeStyle = col("--c-grid");
    c.lineWidth = 1;
    c.textBaseline = "middle";
    [-32768, -16384, 0, 16384, 32768].forEach(function (v) {
      c.beginPath();
      c.moveTo(m, y(v));
      c.lineTo(w - 6, y(v));
      c.stroke();
      c.fillText(v === 0 ? "0" : v / 1024 + "k", 2, y(v));
    });
    for (var s = 0; s <= WIN; s++) {
      var gx = m + (pw * s) / WIN;
      c.beginPath();
      c.moveTo(gx, 6);
      c.lineTo(gx, h - 6);
      c.stroke();
    }
    c.save();
    c.beginPath();
    c.rect(m, 0, pw, h);
    c.clip();
    series.forEach(function (sr) {
      var b = sr.b,
        n = b.n,
        pps = pw / n,
        i;
      c.strokeStyle = col(sr.c);
      c.fillStyle = col(sr.c);
      c.lineWidth = sr.w || 1.8;
      c.lineJoin = "round";
      c.beginPath();
      function at(k) {
        return b.d[(b.i + k) % n];
      }
      if (pps >= 2.5) {
        for (i = 0; i < n; i++) {
          var xx = m + i * pps,
            yy = y(at(i));
          if (i) c.lineTo(xx, yy);
          else c.moveTo(xx, yy);
        }
        c.stroke();
        if (pps >= 7)
          for (i = 0; i < n; i++) {
            c.beginPath();
            c.arc(m + i * pps, y(at(i)), 2.2, 0, 7);
            c.fill();
          }
      } else {
        var cols = Math.floor(pw);
        for (var px = 0; px < cols; px++) {
          var a0 = Math.floor((px / cols) * n),
            a1 = Math.max(a0 + 1, Math.floor(((px + 1) / cols) * n)),
            lo = 1e9,
            hi = -1e9;
          for (i = a0; i < a1; i++) {
            var vv = at(i);
            if (vv < lo) lo = vv;
            if (vv > hi) hi = vv;
          }
          c.lineTo(m + px, y(lo));
          c.lineTo(m + px, y(hi));
        }
        c.stroke();
      }
    });
    c.restore();
    c.fillStyle = col("--c-mut");
    c.textBaseline = "alphabetic";
    c.textAlign = "right";
    c.fillText(
      I18N.lang === "ja"
        ? "表示 " + WIN + " 秒 · 右端が最新"
        : WIN + " s window · newest at right",
      w - 8,
      h - 3,
    );
    c.textAlign = "left";
  }
  function drawResp() {
    if (!resp) return;
    var z = size($("sc-cr")),
      c = z[0],
      w = z[1],
      h = z[2];
    c.clearRect(0, 0, w, h);
    var m = 28;
    function y(d) {
      return 6 + ((5 - Math.max(-80, Math.min(5, d))) / 85) * (h - 20);
    }
    function x(f) {
      return m + ((w - m - 4) * f) / resp.fmax;
    }
    c.font = FONT;
    c.fillStyle = col("--c-mut");
    c.strokeStyle = col("--c-grid");
    c.lineWidth = 1;
    [0, -20, -40, -60, -80].forEach(function (d) {
      c.beginPath();
      c.moveTo(m, y(d));
      c.lineTo(w - 4, y(d));
      c.stroke();
      c.fillText(d, 2, y(d) + 3);
    });
    c.strokeStyle = col("--c-a");
    c.lineWidth = 2;
    c.beginPath();
    resp.db.forEach(function (d, i) {
      var f = (resp.fmax * i) / 199;
      if (i) c.lineTo(x(f), y(d));
      else c.moveTo(x(f), y(d));
    });
    c.stroke();
    if (P.fin <= resp.fmax) {
      c.strokeStyle = col("--c-b");
      c.setLineDash([4, 3]);
      c.beginPath();
      c.moveTo(x(P.fin), 4);
      c.lineTo(x(P.fin), h - 14);
      c.stroke();
      c.setLineDash([]);
    }
    c.fillStyle = col("--c-mut");
    c.fillText("0", m, h - 3);
    c.fillText(resp.fmax.toFixed(0) + " Hz", w - 44, h - 3);
  }
  function drawAll() {
    plot("sc-c1", [
      { b: S.adc[1], c: "--c-b", w: 1.2 },
      { b: S.adc[0], c: "--c-a" },
    ]);
    plot("sc-c2", [
      { b: S.adc[0], c: "--c-g", w: 1 },
      { b: S.cic[1], c: "--c-b", w: 1.2 },
      { b: S.cic[0], c: "--c-a" },
    ]);
    plot("sc-c3", [
      { b: S.cic[0], c: "--c-g", w: 1 },
      { b: S.fir[1], c: "--c-b", w: 1.2 },
      { b: S.fir[0], c: "--c-a" },
    ]);
    plot("sc-c4", [
      { b: S.fir[0], c: "--c-g", w: 1 },
      { b: S.out[1], c: "--c-b", w: 1.4 },
      { b: S.out[0], c: "--c-a" },
    ]);
    drawResp();
  }

  /* ---------- Main loop ---------- */
  var last = performance.now();
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (S && visible) {
      if (playing) {
        S.t += dt * P.speed;
        var n = Math.floor(S.t * P.fs) - S.n,
          cap = Math.ceil(P.fs * 0.12);
        if (n > cap) {
          n = cap;
          S.t = (S.n + cap) / P.fs;
        }
        for (var i = 0; i < n; i++) sample();
        dirty = true;
      }
      if (dirty) {
        drawAll();
        dirty = false;
      }
    }
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window)
    new IntersectionObserver(
      function (e) {
        visible = e[0].isIntersecting;
        if (visible) dirty = true;
      },
      { rootMargin: "100px" },
    ).observe(root);
  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      dirty = true;
    }, 100);
  });
  I18N.on(function () {
    relabel();
    refresh();
  });
  build();
  requestAnimationFrame(frame);
})();
