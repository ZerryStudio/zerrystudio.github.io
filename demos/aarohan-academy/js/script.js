(function () {
  "use strict";

  var config = window.AAROHAN_CONFIG || {};

  // 1. Mobile Navigation Menu
  var menuToggle = document.getElementById("menu-toggle");
  var primaryNav = document.getElementById("primary-nav");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !primaryNav) return;
    primaryNav.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", function () {
      setMenuOpen(!primaryNav.classList.contains("is-open"));
    });

    primaryNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // 2. Programme Filter Tabs
  var filterButtons = document.querySelectorAll(".filter-btn");
  var courseCards = document.querySelectorAll(".course-card");

  if (filterButtons.length && courseCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        courseCards.forEach(function (card) {
          var category = card.getAttribute("data-category");
          var show = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  // 3. Accessible FAQ Accordion
  var faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var expanded = trigger.getAttribute("aria-expanded") === "true";
      var panelId = trigger.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  // 4. WhatsApp & Email Central Configuration
  var whatsappBtn = document.getElementById("whatsapp-btn");
  var emailBtn = document.getElementById("email-btn");
  var displayWhatsapp = document.getElementById("display-whatsapp");
  var displayEmail = document.getElementById("display-email");
  var footerWhatsapp = document.getElementById("footer-whatsapp");
  var footerEmail = document.getElementById("footer-email");
  var enquiryStatus = document.getElementById("enquiry-status");

  var cleanPhone = String(config.whatsappNumber || "").replace(/\D/g, "");
  var cleanEmail = String(config.contactEmail || "").trim();
  var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

  if (cleanPhone && whatsappBtn) {
    var waText = encodeURIComponent(
      config.whatsappPrefill || "Hello Aarohan Academy"
    );
    whatsappBtn.href = "https://wa.me/" + cleanPhone + "?text=" + waText;
    whatsappBtn.target = "_blank";
    whatsappBtn.rel = "noopener noreferrer";
    whatsappBtn.removeAttribute("aria-disabled");
    if (displayWhatsapp) displayWhatsapp.textContent = "+" + cleanPhone;
    if (footerWhatsapp) footerWhatsapp.textContent = "+" + cleanPhone;
  } else {
    if (displayWhatsapp) {
      displayWhatsapp.textContent = "Placeholder — configure in js/config.js";
    }
    if (footerWhatsapp) footerWhatsapp.textContent = "[Setup pending]";
  }

  if (validEmail && emailBtn) {
    var subject = encodeURIComponent(
      config.emailSubject || "Admissions Enquiry — Aarohan Academy"
    );
    var body = encodeURIComponent(config.enquiryTemplate || "");
    emailBtn.href = "mailto:" + cleanEmail + "?subject=" + subject + "&body=" + body;
    emailBtn.removeAttribute("aria-disabled");
    if (displayEmail) displayEmail.textContent = cleanEmail;
    if (footerEmail) footerEmail.textContent = cleanEmail;
  } else {
    if (displayEmail) {
      displayEmail.textContent = "Placeholder — configure in js/config.js";
    }
    if (footerEmail) footerEmail.textContent = "[Setup pending]";
  }

  if (enquiryStatus && (!cleanPhone || !validEmail)) {
    enquiryStatus.textContent =
      "Demonstration mode: WhatsApp and email links remain disabled until real contact details are set in js/config.js.";
  }

  function preventDisabledClick(event) {
    if (event.currentTarget.getAttribute("aria-disabled") === "true") {
      event.preventDefault();
      if (enquiryStatus) {
        enquiryStatus.textContent =
          "Disabled in demo mode: add a real number or email in PORTFOLIO/aarohan-academy/js/config.js to activate.";
      }
    }
  }

  if (whatsappBtn) whatsappBtn.addEventListener("click", preventDisabledClick);
  if (emailBtn) emailBtn.addEventListener("click", preventDisabledClick);

  // 5. Copy Enquiry Format Button
  var copyBtn = document.getElementById("copy-enquiry-btn");
  var copyStatus = document.getElementById("copy-status");

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = config.enquiryTemplate || "";
      if (!text) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(function () {
            if (copyStatus) copyStatus.textContent = "Enquiry format copied.";
          })
          .catch(function () {
            fallbackCopy(text);
          });
      } else {
        fallbackCopy(text);
      }
    });
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      if (copyStatus) copyStatus.textContent = "Enquiry format copied.";
    } catch (err) {
      if (copyStatus) {
        copyStatus.textContent = "Please copy the checklist items above.";
      }
    }
    document.body.removeChild(ta);
  }

  // 6. Footer Copyright Year
  var yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }
})();
