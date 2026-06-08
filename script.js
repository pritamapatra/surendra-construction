/* ============================================================
   Surendra Construction and Suppliers
   script.js — Mobile Menu, Theme Toggle, Scroll Reveal,
               Sticky Header, FAQ, WhatsApp interactions
   ============================================================ */

(function () {
  "use strict";

  /* ============================================================
     THEME TOGGLE
     ============================================================ */

  var html = document.documentElement;
  var themeToggleBtn = document.querySelector("[data-theme-toggle]");

  var systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var currentTheme = systemPrefersDark ? "dark" : "light";

  html.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      currentTheme = currentTheme === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", currentTheme);
      updateThemeIcon(currentTheme);
      themeToggleBtn.setAttribute(
        "aria-label",
        "Switch to " + (currentTheme === "dark" ? "light" : "dark") + " mode"
      );
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    if (theme === "dark") {
      themeToggleBtn.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    } else {
      themeToggleBtn.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }


  /* ============================================================
     MOBILE NAVIGATION
     ============================================================ */

  var menuToggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.classList.contains("is-open");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu when a nav link is clicked
    var mobileNavLinks = mobileNav.querySelectorAll("a");
    mobileNavLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu();
      });
    });

    // Close menu on Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuToggle.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  function openMenu() {
    menuToggle.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
    mobileNav.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    mobileNav.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }


  /* ============================================================
     STICKY HEADER — add shadow class on scroll
     ============================================================ */

  var siteHeader = document.getElementById("site-header");

  if (siteHeader) {
    var headerScrolled = false;

    window.addEventListener(
      "scroll",
      function () {
        var isScrolled = window.scrollY > 20;

        if (isScrolled && !headerScrolled) {
          siteHeader.style.boxShadow = "0 4px 24px rgba(0,0,0,0.35)";
          headerScrolled = true;
        } else if (!isScrolled && headerScrolled) {
          siteHeader.style.boxShadow = "0 2px 20px rgba(0,0,0,0.25)";
          headerScrolled = false;
        }
      },
      { passive: true }
    );
  }


  /* ============================================================
     ACTIVE NAV LINK — highlight based on scroll position
     ============================================================ */

  var navLinks = document.querySelectorAll(".nav-desktop a[href^='#']");
  var sections = [];

  navLinks.forEach(function (link) {
    var targetId = link.getAttribute("href").replace("#", "");
    var section = document.getElementById(targetId);
    if (section) {
      sections.push({ link: link, section: section });
    }
  });

  if (sections.length > 0) {
    window.addEventListener(
      "scroll",
      function () {
        var scrollPos = window.scrollY + 120;
        var activeIndex = -1;

        sections.forEach(function (item, index) {
          if (item.section.offsetTop <= scrollPos) {
            activeIndex = index;
          }
        });

        sections.forEach(function (item, index) {
          if (index === activeIndex) {
            item.link.style.color = "#ffffff";
            item.link.style.setProperty("--after-width", "100%");
          } else {
            item.link.style.color = "";
            item.link.style.setProperty("--after-width", "");
          }
        });
      },
      { passive: true }
    );
  }


  /* ============================================================
     SMOOTH SCROLL for anchor links
     ============================================================ */

  var anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var targetId = link.getAttribute("href");
      if (targetId === "#") return;

      var targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      var headerHeight = siteHeader ? siteHeader.offsetHeight : 72;
      var targetTop =
        targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

      window.scrollTo({ top: targetTop, behavior: "smooth" });
    });
  });


  /* ============================================================
     SCROLL REVEAL — fade in sections as they enter viewport
     ============================================================ */

  var revealElements = document.querySelectorAll(
    ".service-card, .material-card, .stat-card, .faq-item, .why-us-content, .why-us-stats, .contact-details, .contact-map, .hero-content, .section-header"
  );

  // Add the reveal class to each element
  revealElements.forEach(function (el, index) {
    el.classList.add("reveal");

    // Stagger delay for grid children
    var parent = el.parentElement;
    if (parent) {
      var siblings = Array.from(parent.children).filter(function (child) {
        return child.classList.contains("reveal");
      });
      var elIndex = siblings.indexOf(el);
      if (elIndex === 1) el.classList.add("reveal-delay-1");
      if (elIndex === 2) el.classList.add("reveal-delay-2");
      if (elIndex === 3) el.classList.add("reveal-delay-3");
      if (elIndex === 4) el.classList.add("reveal-delay-4");
    }
  });

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback for older browsers — show everything immediately
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }


  /* ============================================================
     HERO STATS — inject the stats and visual card into HTML
     (fills the hero-visual and hero-stats sections dynamically)
     ============================================================ */

  // Build the hero visual card content
  var heroVisual = document.querySelector(".hero-visual");
  if (heroVisual) {
    heroVisual.innerHTML =
      '<div class="hero-location-tag">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
      "Debendrapur, Baripada, Odisha 757003" +
      "</div>" +
      '<div class="hero-materials-card">' +
      '<div class="hero-materials-card-label">Materials We Supply</div>' +
      '<div class="hero-materials-grid">' +
      '<div class="hero-material-tag">AAC Blocks</div>' +
      '<div class="hero-material-tag">Red Bricks</div>' +
      '<div class="hero-material-tag">Cement</div>' +
      '<div class="hero-material-tag">TMT Bars</div>' +
      '<div class="hero-material-tag">Sand</div>' +
      '<div class="hero-material-tag">Aggregates</div>' +
      '<div class="hero-material-tag">Arch. Design</div>' +
      '<div class="hero-material-tag">Construction</div>' +
      "</div>" +
      "</div>";
  }

  // Build the hero stats bar content
  var heroStatsInner = document.querySelector(".hero-stats-inner");
  if (heroStatsInner) {
    heroStatsInner.innerHTML =
      '<div class="hero-stat-item">' +
      '<span class="stat-number" data-target="10">0</span>' +
      '<span class="stat-label">Years of Service</span>' +
      "</div>" +
      '<div class="hero-stat-item">' +
      '<span class="stat-number" data-target="500">0</span>' +
      '<span class="stat-label">Projects Supplied</span>' +
      "</div>" +
      '<div class="hero-stat-item">' +
      '<span class="stat-number" data-target="8">0</span>' +
      '<span class="stat-label">Material Categories</span>' +
      "</div>";

    // Trigger count-up when stats come into view
    animateCountersOnView();
  }


  /* ============================================================
     COUNT-UP ANIMATION for stats numbers
     ============================================================ */

  function animateCountersOnView() {
    var counters = document.querySelectorAll(".stat-number[data-target]");
    if (!counters.length) return;

    if ("IntersectionObserver" in window) {
      var counterObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );

      counters.forEach(function (counter) {
        counterObserver.observe(counter);
      });
    } else {
      counters.forEach(function (counter) {
        animateCounter(counter);
      });
    }
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10);
    var suffix = el.closest(".hero-stat-item") ? "+" : "+";
    var duration = 1400;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(eased * target);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(step);
  }


  /* ============================================================
     WHATSAPP CTA — prefilled message based on material clicked
     ============================================================ */

  var materialCards = document.querySelectorAll(".material-card");

  materialCards.forEach(function (card) {
    var quotBtn = card.querySelector(".btn-outline");
    var materialName = card.querySelector("h3");

    if (quotBtn && materialName) {
      var name = materialName.textContent.trim();
      var encodedMsg = encodeURIComponent(
        "Hello, I would like to request a quote for " +
          name +
          " from Surendra Construction and Suppliers, Baripada."
      );
      quotBtn.setAttribute(
        "href",
        "https://wa.me/919579659442?text=" + encodedMsg
      );
    }
  });


  /* ============================================================
     FAQ — keyboard accessibility (Enter/Space on summary)
     ============================================================ */

  var faqSummaries = document.querySelectorAll(".faq-item summary");

  faqSummaries.forEach(function (summary) {
    summary.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        summary.click();
      }
    });
  });


  /* ============================================================
     STICKY WHATSAPP BUTTON — hide when contact section is visible
     ============================================================ */

  var stickyWhatsapp = document.querySelector(".sticky-whatsapp");
  var contactSection = document.getElementById("contact");

  if (stickyWhatsapp && contactSection && "IntersectionObserver" in window) {
    var contactObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            stickyWhatsapp.style.opacity = "0";
            stickyWhatsapp.style.pointerEvents = "none";
            stickyWhatsapp.style.transform = "translateY(16px)";
          } else {
            stickyWhatsapp.style.opacity = "1";
            stickyWhatsapp.style.pointerEvents = "";
            stickyWhatsapp.style.transform = "";
          }
        });
      },
      { threshold: 0.3 }
    );

    contactObserver.observe(contactSection);

    // Add CSS transition for smooth hide/show
    stickyWhatsapp.style.transition =
      "opacity 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease";
  }


  /* ============================================================
     CLOSE MOBILE MENU when clicking outside
     ============================================================ */

  document.addEventListener("click", function (e) {
    if (!menuToggle || !mobileNav) return;
    if (!menuToggle.classList.contains("is-open")) return;

    var isInsideHeader = e.target.closest(".site-header");
    if (!isInsideHeader) {
      closeMenu();
    }
  });

    /* ============================================================
     WHATSAPP — track hero CTA click (prefilled message)
     ============================================================ */

  var heroCTAs = document.querySelectorAll(".hero-actions a.btn-primary");
  heroCTAs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.textContent = "Opening WhatsApp...";
      setTimeout(function () {
        btn.innerHTML =
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg> Request a Quote on WhatsApp';
      }, 2000);
    });
  });


  /* ============================================================
     NAV LINK active underline via CSS variable workaround
     ============================================================ */

  var style = document.createElement("style");
  style.textContent =
    ".nav-desktop a.is-active { color: #ffffff !important; }" +
    ".nav-desktop a.is-active::after { width: 100% !important; }";
  document.head.appendChild(style);

  window.addEventListener(
    "scroll",
    function () {
      var scrollPos = window.scrollY + 130;
      sections.forEach(function (item) {
        item.link.classList.remove("is-active");
        if (item.section.offsetTop <= scrollPos) {
          navLinks.forEach(function (l) { l.classList.remove("is-active"); });
          item.link.classList.add("is-active");
        }
      });
    },
    { passive: true }
  );

})();