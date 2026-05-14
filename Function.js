(function () {
  var CONTACT_EMAIL = "hello@portraitco.example";
  var header = document.querySelector(".site-header");
  var nav = document.querySelector(".site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var yearEl = document.getElementById("year");
  var contactForm = document.getElementById("contact-form");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var revealNodes = document.querySelectorAll(".reveal");

  function markRevealsVisible() {
    revealNodes.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (revealNodes.length) {
    if (reduceMotion.matches) {
      markRevealsVisible();
    } else if ("IntersectionObserver" in window) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { root: null, rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
      );
      revealNodes.forEach(function (el) {
        revealObserver.observe(el);
      });
    } else {
      markRevealsVisible();
    }
  }

  reduceMotion.addEventListener("change", function () {
    if (reduceMotion.matches) {
      markRevealsVisible();
    }
  });

  function setHeaderSolid() {
    if (!header) return;
    header.classList.toggle("is-solid", window.scrollY > 24);
  }

  setHeaderSolid();
  window.addEventListener("scroll", setHeaderSolid, { passive: true });

  var mqNav = window.matchMedia("(max-width: 768px)");

  function syncBodyNavScroll(isOpen) {
    if (mqNav.matches) {
      document.body.classList.toggle("nav-open", isOpen);
    } else {
      document.body.classList.remove("nav-open");
    }
  }

  mqNav.addEventListener("change", function () {
    if (!mqNav.matches) {
      document.body.classList.remove("nav-open");
    }
  });

  if (toggle && nav && header) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      header.classList.toggle("is-nav-open", open);
      syncBodyNavScroll(open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        header.classList.remove("is-nav-open");
        syncBodyNavScroll(false);
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  function openLightbox(src, caption, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
    lightboxImg.alt = "";
    lightboxCaption.textContent = "";
    document.body.classList.remove("lightbox-open");
  }

  document.querySelectorAll(".gallery-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var full = btn.getAttribute("data-full");
      var caption = btn.getAttribute("data-caption") || "";
      var img = btn.querySelector("img");
      var alt = img ? img.getAttribute("alt") || "" : "";
      if (full) openLightbox(full, caption, alt);
    });
  });

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  var closeBtn = document.querySelector(".lightbox-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("contact-name");
      var email = document.getElementById("contact-email");
      var message = document.getElementById("contact-message");
      var to = CONTACT_EMAIL;
      var subject = encodeURIComponent("Inquiry from " + (name && name.value ? name.value : "website"));
      var bodyLines = [];
      if (email && email.value) bodyLines.push("Email: " + email.value);
      if (message && message.value) bodyLines.push("", message.value);
      var body = encodeURIComponent(bodyLines.join("\n"));
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
    });
  }
})();
