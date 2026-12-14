(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* ---------- Header state on scroll ---------- */
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  var toggleLabel = toggle.querySelector(".visually-hidden");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggleLabel.textContent = open ? "Close menu" : "Open menu";
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add("is-open"); });
    } else {
      menu.classList.remove("is-open");
      setTimeout(function () { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 400);
    }
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 900px)").addEventListener("change", function (mq) {
    if (mq.matches) setMenu(false);
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    // small stagger for siblings revealed together
    reveals.forEach(function (el) {
      var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
        return c.classList.contains("reveal");
      });
      var i = siblings.indexOf(el);
      if (i > 0) el.style.transitionDelay = Math.min(i, 5) * 80 + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Active nav link ---------- */
  var navLinks = document.querySelectorAll(".primary-nav a");
  if ("IntersectionObserver" in window && navLinks.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.setAttribute("aria-current", a.getAttribute("href") === "#" + entry.target.id ? "true" : "false");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    // observe every section, so the highlight clears in sections without a nav entry
    document.querySelectorAll("main section[id], main > section").forEach(function (s) {
      sectionObserver.observe(s);
    });
  }

  /* ---------- Gallery lightbox ---------- */
  var dialog = document.querySelector(".lightbox");
  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery button[data-full]"));
  if (dialog && typeof dialog.showModal === "function" && items.length) {
    var lbImg = dialog.querySelector("img");
    var lbCap = dialog.querySelector("figcaption");
    var current = 0;
    var opener = null;

    function show(i) {
      current = (i + items.length) % items.length;
      var btn = items[current];
      var thumb = btn.querySelector("img");
      lbImg.src = btn.getAttribute("data-full");
      lbImg.alt = thumb.alt;
      var cap = btn.parentElement.querySelector(".g__cap");
      lbCap.textContent = (cap ? cap.textContent : "") + "  ·  " + (current + 1) + " / " + items.length;
    }

    function openAt(i, from) {
      opener = from;
      show(i);
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    items.forEach(function (btn, i) {
      btn.addEventListener("click", function () { openAt(i, btn); });
    });
    document.querySelectorAll("[data-gallery-open]").forEach(function (b) {
      b.addEventListener("click", function () { openAt(0, b); });
    });

    dialog.querySelector(".lightbox__close").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector(".lightbox__nav--prev").addEventListener("click", function () { show(current - 1); });
    dialog.querySelector(".lightbox__nav--next").addEventListener("click", function () { show(current + 1); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
    // click on the dark area closes
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog || e.target.tagName === "FIGURE") dialog.close();
    });
    dialog.addEventListener("close", function () {
      document.body.style.overflow = "";
      if (opener) opener.focus();
    });
  }

  /* ---------- Mobile contact bar: show after the hero, hide at contact/footer ---------- */
  var bar = document.querySelector(".mobile-cta");
  var hero = document.querySelector(".hero");
  var contactEls = [document.getElementById("contact"), document.querySelector(".site-footer")];
  if (bar && hero && "IntersectionObserver" in window) {
    var pastHero = false, atContact = false, seen = new Set();
    var update = function () { bar.classList.toggle("is-visible", pastHero && !atContact); };
    new IntersectionObserver(function (e) { pastHero = !e[0].isIntersecting; update(); }).observe(hero);
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
      atContact = seen.size > 0; update();
    });
    contactEls.forEach(function (el) { if (el) co.observe(el); });
  }

  /* ---------- Footer year ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();

/* WhatsApp: the number is assembled only when a button is tapped, so it never appears in the page text */
document.querySelectorAll("[data-wa]").forEach(function (a) {
  a.addEventListener("click", function (e) {
    e.preventDefault();
    var n = ["7137", "3006", "5669"].join("").split("").reverse().join("");
    var msg = encodeURIComponent("Hello CasaNile, I'd like to ask about my apartment.");
    window.open("https://wa.me/" + n + "?text=" + msg, "_blank", "noopener");
  });
});
