/**
 * Central Contact Configuration — Aarohan Academy (Portfolio Demo)
 *
 * Leave whatsappNumber and contactEmail empty ("") for demonstration mode.
 * Both enquiry buttons remain disabled until real values are entered below.
 *
 * Example:
 *   whatsappNumber: "919876543210",
 *   contactEmail: "admissions@example.org"
 */
window.AAROHAN_CONFIG = {
  academyName: "Aarohan Academy",
  whatsappNumber: "",
  whatsappPrefill:
    "Hello Aarohan Academy, I would like written details regarding batch timings and programmes.",
  contactEmail: "",
  emailSubject: "Admissions Enquiry — Aarohan Academy",
  enquiryTemplate: [
    "Hello Aarohan Academy,",
    "",
    "Student Class & Board:",
    "Programme of Interest (Secondary Foundation / Senior Secondary / JEE-NEET Foundation / Test Series):",
    "Subjects Needed:",
    "Preferred Batch Timing (Morning / Evening):"
  ].join("\n")
};
