"use strict";
/* Shared behaviour for the Eleventy pages: author drawer (mobile),
   homepage carousel, age filter, story text-size control, and
   click-anywhere-on-a-card. Adapted from the original single-file site. */
(function () {
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Side panel drawer ---------- */
  var sidebar = document.getElementById("sidebar");
  var scrim = document.getElementById("scrim");
  var openBtn = document.getElementById("openDrawer");
  var closeBtn = document.getElementById("closeDrawer");
  function setDrawer(open) {
    if (!sidebar || !scrim || !openBtn) return;
    sidebar.classList.toggle("open", open);
    scrim.classList.toggle("show", open);
    openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && closeBtn) closeBtn.focus();
  }
  if (openBtn) openBtn.addEventListener("click", function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); if (openBtn) openBtn.focus(); });
  if (scrim) scrim.addEventListener("click", function () { setDrawer(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sidebar && sidebar.classList.contains("open")) { setDrawer(false); if (openBtn) openBtn.focus(); }
  });
  if (sidebar) sidebar.addEventListener("click", function (e) {
    if (e.target.closest("a")) setDrawer(false);
  });

  /* ---------- Slider (homepage carousel) ---------- */
  var slideIndex = 0;
  var slideTimer = null;
  var slides = document.querySelectorAll(".slide");
  var slideCount = slides.length;
  function stopSlider() { if (slideTimer) { clearInterval(slideTimer); slideTimer = null; } }
  function goToSlide(i) {
    if (!slideCount) return;
    slideIndex = (i + slideCount) % slideCount;
    var track = document.getElementById("sliderTrack");
    if (track) track.style.transform = "translateX(-" + slideIndex * 100 + "%)";
    slides.forEach(function (s, si) {
      s.classList.toggle("active", si === slideIndex);
      s.setAttribute("aria-hidden", si === slideIndex ? "false" : "true");
      var link = s.querySelector(".read-btn");
      if (link) link.tabIndex = si === slideIndex ? 0 : -1;
    });
    var dots = document.querySelectorAll(".slider-dots button");
    dots.forEach(function (d, di) { d.setAttribute("aria-current", di === slideIndex ? "true" : "false"); });
    var status = document.getElementById("sliderStatus");
    if (status) status.textContent = "Story " + (slideIndex + 1) + " of " + slideCount + ": " + (slides[slideIndex].dataset.title || "");
  }
  function startSlider() {
    stopSlider();
    if (reducedMotion || slideCount < 2) return;
    slideTimer = setInterval(function () {
      if (!document.hidden) goToSlide(slideIndex + 1);
    }, 6000);
  }
  var slider = document.getElementById("slider");
  if (slider) {
    var prevBtn = document.getElementById("slidePrev");
    var nextBtn = document.getElementById("slideNext");
    if (prevBtn) prevBtn.addEventListener("click", function () { goToSlide(slideIndex - 1); startSlider(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goToSlide(slideIndex + 1); startSlider(); });
    document.querySelectorAll(".slider-dots button").forEach(function (d, di) {
      d.addEventListener("click", function () { goToSlide(di); startSlider(); });
    });
    slider.addEventListener("mouseenter", stopSlider);
    slider.addEventListener("mouseleave", startSlider);
    slider.addEventListener("focusin", stopSlider);
    slider.addEventListener("focusout", startSlider);
    slider.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { goToSlide(slideIndex - 1); startSlider(); }
      if (e.key === "ArrowRight") { goToSlide(slideIndex + 1); startSlider(); }
    });
    var startX = null;
    slider.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; stopSlider(); }, { passive: true });
    slider.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) goToSlide(slideIndex + (dx < 0 ? 1 : -1));
      startX = null; startSlider();
    }, { passive: true });
    goToSlide(slideIndex);
    startSlider();
  }

  /* ---------- Age filter (story shelf) ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        var shown = 0;
        document.querySelectorAll(".story-card[data-age-group]").forEach(function (card) {
          var match = value === "all" || card.getAttribute("data-age-group") === value;
          card.hidden = !match;
          if (match) shown++;
        });
        var empty = document.getElementById("shelfEmpty");
        if (empty) empty.hidden = shown !== 0;
      });
    });
  }

  /* ---------- Text size (story page) ---------- */
  var storySize = 1.22;
  var smallerBtn = document.getElementById("textSmaller");
  var biggerBtn = document.getElementById("textBigger");
  if (smallerBtn && biggerBtn) {
    function applySize() {
      document.documentElement.style.setProperty("--story-size", storySize.toFixed(2) + "rem");
    }
    smallerBtn.addEventListener("click", function () {
      storySize = Math.max(1.02, storySize - 0.12); applySize();
    });
    biggerBtn.addEventListener("click", function () {
      storySize = Math.min(1.7, storySize + 0.12); applySize();
    });
    applySize();
  }

  /* ---------- Clicking anywhere else on a story card opens that story ---------- */
  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!target.closest) return;
    if (target.closest("a, button")) return;
    var card = target.closest(".story-card");
    if (!card) return;
    var link = card.querySelector("h4 a");
    if (link) window.location.href = link.href;
  });
})();
