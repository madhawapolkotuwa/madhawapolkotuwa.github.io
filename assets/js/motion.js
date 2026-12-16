/* ===== Scroll animations =====
   1. Reveal: elements marked data-reveal ("" = rise, "left", "right") fade and slide in once
      as they enter the viewport, staggered when several arrive together.
   2. Hero drift: the headline lines move at slightly different speeds as you scroll away.
   3. Progress bar: a thin line at the top fills as you read down the page.
   Without JavaScript, or when the visitor prefers reduced motion, everything simply shows.
   Only classes and CSS variables are touched, so the language switcher is unaffected. */
(function () {
  "use strict";

  var root = document.documentElement;
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || !("IntersectionObserver" in window)) return;

  var pending = [].slice.call(document.querySelectorAll("[data-reveal], .hero h1 span, .hero .intro p, .hero .profile-links, .reel"));
  pending.forEach(function (el) {
    el.classList.add("rv");
    if (el.matches(".hero h1 span")) el.setAttribute("data-reveal", "rise");
  });

  function show(el, delay) {
    if (el.classList.contains("in")) return;
    el.style.transitionDelay = delay ? delay + "ms" : "";
    el.classList.add("in");
    el.addEventListener("transitionend", function done(ev) {
      if (ev.target !== el || ev.propertyName !== "opacity") return;
      el.removeEventListener("transitionend", done);
      el.style.transitionDelay = "";
      el.classList.add("rv-done");
    });
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries
        .filter(function (e) {
          return e.isIntersecting;
        })
        .sort(function (a, b) {
          var A = a.boundingClientRect,
            B = b.boundingClientRect;
          return A.top - B.top || A.left - B.left;
        })
        .forEach(function (e, i) {
          show(e.target, Math.min(i * 80, 480));
          io.unobserve(e.target);
        });
    },
    { threshold: 0, rootMargin: "0px 0px -6% 0px" }
  );
  pending.forEach(function (el) {
    io.observe(el);
  });

  function revealAll() {
    io.disconnect();
    pending.forEach(function (el) {
      show(el, 0);
    });
  }

  /* ---------- scroll-linked: progress bar + hero drift ---------- */
  var bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.insertBefore(bar, document.body.firstChild);

  var hero = document.querySelector(".hero"),
    heroH = 1,
    maxY = 1,
    lastP = -1,
    ticking = false,
    allShown = false;

  function update() {
    ticking = false;
    var y = window.pageYOffset || root.scrollTop || 0;
    bar.style.transform = "scaleX(" + Math.min(1, y / maxY).toFixed(4) + ")";
    if (hero) {
      var p = Math.round(Math.min(1, Math.max(0, y / heroH)) * 1000) / 1000;
      if (p !== lastP) {
        lastP = p;
        hero.style.setProperty("--p", p);
      }
    }
    /* at the very bottom, make sure short last items are not left hidden */
    if (!allShown && y >= maxY - 2) {
      allShown = true;
      revealAll();
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  function measure() {
    heroH = (hero && hero.offsetHeight) || 1;
    maxY = Math.max(1, root.scrollHeight - window.innerHeight);
    onScroll();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(document.body);
  else window.addEventListener("resize", measure);
  measure();

  /* the visitor turns reduced motion on while the page is open */
  if (motion.addEventListener)
    motion.addEventListener("change", function () {
      if (!motion.matches) return;
      revealAll();
      window.removeEventListener("scroll", onScroll);
      bar.style.display = "none";
      if (hero) hero.style.removeProperty("--p");
    });
})();
