(function () {
  "use strict";

  var config = window.ZERRY_CONFIG || {};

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
      var isOpen = primaryNav.classList.contains("is-open");
      setMenuOpen(!isOpen);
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

  // 2. Central Contact Configuration Hydration
  var whatsappDisplay = document.getElementById("whatsapp-display");
  var whatsappLink = document.getElementById("whatsapp-link");
  var emailDisplay = document.getElementById("email-display");
  var emailLink = document.getElementById("email-link");
  var footerWhatsapp = document.getElementById("footer-whatsapp");
  var footerEmail = document.getElementById("footer-email");
  var configStatus = document.getElementById("config-status");

  var cleanPhone = String(config.whatsappNumber || "").replace(/\D/g, "");
  var cleanEmail = String(config.contactEmail || "").trim();
  var hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

  if (cleanPhone && whatsappLink && whatsappDisplay) {
    var waText = encodeURIComponent(
      config.whatsappPrefillText || "Hello Zerry Digital Studio"
    );
    whatsappLink.href = "https://wa.me/" + cleanPhone + "?text=" + waText;
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";
    whatsappLink.removeAttribute("aria-disabled");
    whatsappDisplay.textContent = "+" + cleanPhone;
    if (footerWhatsapp) footerWhatsapp.textContent = "+" + cleanPhone;
  } else {
    var waLabel =
      config.whatsappPlaceholderLabel || "Setup required in js/config.js";
    if (whatsappDisplay) whatsappDisplay.textContent = waLabel;
    if (footerWhatsapp) footerWhatsapp.textContent = "[Setup pending]";
  }

  if (hasValidEmail && emailLink && emailDisplay) {
    var subject = encodeURIComponent(
      config.emailSubject || "Project Enquiry — Zerry Digital Studio"
    );
    var body = encodeURIComponent(config.enquiryTemplate || "");
    emailLink.href =
      "mailto:" + cleanEmail + "?subject=" + subject + "&body=" + body;
    emailLink.removeAttribute("aria-disabled");
    emailDisplay.textContent = cleanEmail;
    if (footerEmail) footerEmail.textContent = cleanEmail;
  } else {
    var mailLabel =
      config.emailPlaceholderLabel || "Setup required in js/config.js";
    if (emailDisplay) emailDisplay.textContent = mailLabel;
    if (footerEmail) footerEmail.textContent = "[Setup pending]";
  }

  if (configStatus && (!cleanPhone || !hasValidEmail)) {
    configStatus.textContent =
      "Contact setup notice: WhatsApp and/or email are currently placeholders in js/config.js.";
  }

  function handlePlaceholderClick(event) {
    var target = event.currentTarget;
    if (target.getAttribute("aria-disabled") === "true") {
      event.preventDefault();
      if (configStatus) {
        configStatus.textContent =
          "This enquiry button activates once real contact details are added in WEBSITE/js/config.js.";
      }
    }
  }

  if (whatsappLink) {
    whatsappLink.addEventListener("click", handlePlaceholderClick);
  }
  if (emailLink) {
    emailLink.addEventListener("click", handlePlaceholderClick);
  }

  // Sync Google Forms Project Enquiry link from central config if set
  var projectEnquiryLink = document.getElementById("project-enquiry-link");
  if (projectEnquiryLink && config.enquiryFormUrl) {
    projectEnquiryLink.href = config.enquiryFormUrl;
  }

  // 3. Copy Enquiry Message Template Helper
  var copyBtn = document.getElementById("copy-template-btn");
  var copyFeedback = document.getElementById("copy-feedback");

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var templateText = config.enquiryTemplate || "";
      if (!templateText) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(templateText)
          .then(function () {
            if (copyFeedback) {
              copyFeedback.textContent =
                "Enquiry template copied to clipboard.";
            }
          })
          .catch(function () {
            fallbackCopy(templateText);
          });
      } else {
        fallbackCopy(templateText);
      }
    });
  }

  function fallbackCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      if (copyFeedback) {
        copyFeedback.textContent = "Enquiry template copied to clipboard.";
      }
    } catch (err) {
      if (copyFeedback) {
        copyFeedback.textContent =
          "Unable to copy automatically — please copy the checklist points above.";
      }
    }
    document.body.removeChild(textarea);
  }

  // 4. Footer Copyright Year
  var yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    var currentYear = new Date().getFullYear();
    yearEl.textContent = String(Math.max(2026, currentYear));
  }
})();
