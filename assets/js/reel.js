/* ===== Hero reel: a looping animated summary (about 82 s) =====
   Eight scenes play one after another, then start over. Scene timing comes from
   data-d (seconds) on each .rl-sc. Scene text uses data-i18n (translated by
   i18n.js); this script only re-labels its own buttons when the language changes.
   It pauses when scrolled off screen, when the tab is hidden, or when the viewer
   presses pause, and it starts paused if the visitor prefers reduced motion. */
(function () {
  var reel = document.querySelector(".reel");
  if (!reel) return;
  var scenes = [].slice.call(reel.querySelectorAll(".rl-sc")),
    segs = [].slice.call(reel.querySelectorAll(".rl-seg")),
    bar = reel.querySelector(".rl-bar"),
    btn = reel.querySelector(".rl-btn"),
    cv = reel.querySelector(".rl-cv"),
    chips = [].slice.call(reel.querySelectorAll(".rl-flow .rl-chip")),
    n = scenes.length,
    SIG = 1,
    dur = scenes.map(function (s) {
      return (+s.getAttribute("data-d") || 8) * 1000;
    }),
    names = [
      ["Introduction", "紹介"],
      ["Signal filtering", "信号処理"],
      ["SQUID detector", "SQUID検出機"],
      ["Edge AI", "エッジAI"],
      ["Automotive Bluetooth", "車載Bluetooth"],
      ["Signal processor", "信号処理プロセッサ"],
      ["Skills", "技術"],
      ["Open source", "発信"],
    ],
    reduce = window.matchMedia("(prefers-reduced-motion: reduce)"),
    idx = 0,
    t = 0,
    last = null,
    running = false,
    onScreen = true,
    playing = !reduce.matches,
    counters = [];

  bar.hidden = false;

  /* ---------- signal scene (canvas) ---------- */
  var ctx = cv.getContext("2d"),
    W = 0,
    H = 0,
    NOISE = [0.9, 0.5, 0.2, 0.04],
    PHASE = [0, 0, 0, 0.9],
    amp = 0.9,
    ph = 0,
    stage = -1,
    nz = [],
    nzAt = 0,
    STAGE_MS = 3300,
    css = getComputedStyle(document.documentElement),
    cAmber = css.getPropertyValue("--blue").trim() || "#e3a41f",
    cInk = css.getPropertyValue("--ink").trim() || "#f8f0a8";

  function sizeCanvas() {
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    W = cv.clientWidth;
    H = cv.clientHeight;
    if (!W || !H) return;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function clean(u, time, p) {
    return (
      0.62 * Math.sin(6.2832 * (2.2 * u - time * 0.28 + p)) +
      0.22 * Math.sin(6.2832 * (5.1 * u - time * 0.5 + p * 2))
    );
  }

  function drawSignal(dt) {
    if (!W || !H) return;
    var k = Math.min(3, Math.floor(t / STAGE_MS));
    if (k !== stage) {
      stage = k;
      chips.forEach(function (c, j) {
        c.classList.toggle("rl-act", j === k);
      });
    }
    var ease = 1 - Math.exp(-dt / 380);
    amp += (NOISE[k] - amp) * ease;
    ph += (PHASE[k] - ph) * ease;

    var N = Math.max(60, Math.floor(W / 3)),
      time = t / 1000;
    if (!nz.length || nz.length !== N || t - nzAt > 60) {
      nz = [];
      for (var i = 0; i < N; i++) nz.push(Math.random() * 2 - 1);
      nzAt = t;
    }
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(248,240,168,0.09)";
    for (var g = 1; g < 4; g++) {
      ctx.beginPath();
      ctx.moveTo(0, (H * g) / 4);
      ctx.lineTo(W, (H * g) / 4);
      ctx.stroke();
    }
    var sc = H * 0.34,
      mid = H / 2;
    function path(a, p, col, lw) {
      ctx.beginPath();
      for (var j = 0; j < N; j++) {
        var u = j / (N - 1),
          y = mid - (clean(u, time, p) + nz[j] * a * 0.7) * sc;
        if (j) ctx.lineTo(u * W, y);
        else ctx.moveTo(0, y);
      }
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.lineJoin = "round";
      ctx.stroke();
    }
    path(NOISE[0], 0, "rgba(248,240,168,0.28)", 1);
    path(amp, ph * 0.12, cAmber, 2);
  }

  /* ---------- scene control ---------- */
  function pickCounters() {
    counters = [].slice.call(scenes[idx].querySelectorAll("[data-count]"));
    counters.forEach(function (el) {
      el.textContent = "0";
    });
  }

  function mark() {
    segs.forEach(function (s, k) {
      s.classList.toggle("rl-done", k < idx);
      s.style.removeProperty("--x");
      s.firstElementChild.style.transform = "";
      if (k === idx) s.setAttribute("aria-current", "true");
      else s.removeAttribute("aria-current");
    });
  }

  function go(i) {
    var el = scenes[idx];
    el.classList.remove("rl-on");
    if (i === idx) void el.offsetWidth; /* restart the same scene */
    idx = i;
    t = 0;
    scenes[idx].classList.add("rl-on");
    mark();
    pickCounters();
    if (idx === SIG) {
      amp = NOISE[0];
      ph = 0;
      stage = -1;
      sizeCanvas();
      drawSignal(0);
    }
  }

  function render(dt) {
    segs[idx].firstElementChild.style.transform =
      "scaleX(" + Math.min(1, t / dur[idx]).toFixed(3) + ")";
    if (counters.length) {
      var p = Math.min(1, Math.max(0, (t - 800) / 1800)),
        e = 1 - Math.pow(1 - p, 3);
      counters.forEach(function (el) {
        el.textContent = Math.round(+el.getAttribute("data-count") * e);
      });
    }
    if (idx === SIG && !reduce.matches) drawSignal(dt);
  }

  function frame(now) {
    if (!running) return;
    if (last === null) last = now;
    var dt = Math.min(100, now - last);
    last = now;
    t += dt;
    while (t >= dur[idx]) {
      var rest = t - dur[idx];
      go((idx + 1) % n);
      t = rest;
    }
    render(dt);
    requestAnimationFrame(frame);
  }

  function start() {
    if (running || !playing || !onScreen || document.hidden) return;
    running = true;
    last = null;
    requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
  }

  /* ---------- labels, language ---------- */
  function labels(lang) {
    var ja = lang === "ja";
    btn.setAttribute(
      "aria-label",
      playing
        ? ja ? "アニメーションを一時停止" : "Pause animation"
        : ja ? "アニメーションを再生" : "Play animation",
    );
    segs.forEach(function (s, k) {
      s.setAttribute(
        "aria-label",
        (ja ? "シーン " : "Scene ") + (k + 1) + ": " + names[k][ja ? 1 : 0],
      );
    });
  }

  function setPlaying(b) {
    playing = b;
    reel.classList.toggle("rl-paused", !b);
    labels(window.I18N ? I18N.lang : "en");
    if (b) start();
    else stop();
  }

  /* ---------- wiring ---------- */
  btn.addEventListener("click", function () {
    setPlaying(!playing);
  });
  segs.forEach(function (s, k) {
    s.addEventListener("click", function () {
      go(k);
      setPlaying(true);
    });
  });

  if ("IntersectionObserver" in window)
    new IntersectionObserver(
      function (e) {
        onScreen = e[0].isIntersecting;
        reel.classList.toggle("rl-hold", !onScreen);
        if (onScreen) start();
        else stop();
      },
      { threshold: 0.1 },
    ).observe(reel);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });

  if ("ResizeObserver" in window)
    new ResizeObserver(function () {
      sizeCanvas();
      if (idx === SIG) drawSignal(0);
    }).observe(cv);
  else window.addEventListener("resize", sizeCanvas);

  if (reduce.addEventListener)
    reduce.addEventListener("change", function () {
      if (reduce.matches) setPlaying(false);
    });

  if (window.I18N) I18N.on(labels);

  /* first scene is already marked .rl-on in the markup */
  mark();
  pickCounters();
  reel.classList.toggle("rl-paused", !playing);
  labels(window.I18N ? I18N.lang : "en");
  start();
})();
