/**
 * Central Studio Configuration — Zerry Digital Studio
 *
 * MANUAL LAUNCH SETUP (Private Local Edit):
 * 1. Enter your WhatsApp Business number below (country code + digits only).
 * 2. Enter your existing Zerry Digital Studio Yahoo email address below.
 * 3. Save this file before uploading WEBSITE/ to GitHub Pages.
 *
 * Example (replace with your real details):
 *   whatsappNumber: "919876543210",
 *   contactEmail: "yourstudio@yahoo.com"
 */
window.ZERRY_CONFIG = {
  studioName: "Zerry Digital Studio",

  // WhatsApp Business number (country code + digits only)
  whatsappNumber: "918619519252",
  whatsappPlaceholderLabel: "Add WhatsApp number in js/config.js",
  whatsappPrefillText:
    "Hello Zerry Digital Studio, I would like to enquire about a project.",

  // Zerry Digital Studio Yahoo email address
  contactEmail: "zerrydigitalstudios@yahoo.com",
  emailPlaceholderLabel: "Add Yahoo email in js/config.js",
  emailSubject: "Project Enquiry — Zerry Digital Studio",

  // Live Google Forms responder URL (integrated from CLIENT-SYSTEM/FORM-LINK.txt)
  enquiryFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSd1KH5YqmYpXLrZ7iKv17U6O4TZu9VubnmOm26l0grhL17WWw/viewform",

  // Standard written enquiry template copied by the Contact section helper button.
  enquiryTemplate: [
    "Hello Zerry Digital Studio,",
    "",
    "Business / Organisation Name:",
    "Service Needed (Website Design / Graphic Design / Social Media Design / Digital Growth):",
    "Project Goal / Brief Details:",
    "Preferred Timeline:"
  ].join("\n")
};
