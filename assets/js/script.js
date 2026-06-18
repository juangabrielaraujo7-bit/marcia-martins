/* =========================================================
   Marcia Martins Estética — interações
   ========================================================= */
(function () {
  "use strict";

  /* ---- Ano dinâmico no rodapé ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Header com fundo ao rolar ---- */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 30) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Menu mobile ---- */
  var toggle = document.getElementById("navToggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  /* ---- Reveal on scroll ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el, i) {
      // pequeno escalonamento para cards irmãos
      var delay = (i % 4) * 70;
      el.style.transitionDelay = delay + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Imagens: fallback elegante caso a foto não exista ---- */
  document.querySelectorAll(".hero-photo img, .about-photo img").forEach(function (img) {
    img.addEventListener("error", function () {
      var wrap = img.parentElement;
      if (!wrap || wrap.dataset.fallback) return;
      wrap.dataset.fallback = "1";
      wrap.classList.add("photo-fallback");
      wrap.innerHTML =
        '<div class="photo-ph"><span>MM</span><small>Marcia Martins</small></div>';
    });
  });
})();
