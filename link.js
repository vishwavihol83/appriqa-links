/**
 * ============================================================================
 * APPRIQA — CENTRAL LINKS CONFIGURATION
 * ============================================================================
 * 
 * HOW TO USE:
 * 1. Add or change your official URLs in the `links` object below.
 * 2. To HIDE a link, simply leave it as an empty string: ""
 * 3. The website will automatically update and display only active links.
 * 
 * No other files need to be edited to manage your links!
 * ============================================================================
 */

const links = {
  // --- Featured / Official Platforms ---
  website: "https://appriqa.com",
  store: "https://store.appriqa.com",
  projects: "https://appriqa.com/projects",
  solutions: "https://appriqa.com/solutions",

  // --- Social Media Channels ---
  instagram: "https://instagram.com/appriqa",
  youtube: "https://youtube.com/@appriqa",
  linkedin: "https://linkedin.com/company/appriqa",
  twitter: "https://x.com/appriqa",
  facebook: "https://facebook.com/appriqa",
  github: "https://github.com/appriqa",

  // --- Direct Communication & Inquiries ---
  whatsapp: "https://wa.me/message/APPRIQA",
  telegram: "https://t.me/appriqa",
  email: "contact@appriqa.com",
  contact: "https://appriqa.com/contact",

  // --- Location & Studio Lab ---
  googleMaps: "https://maps.google.com/?q=APPRIQA",
};

// Universal export: works in direct browser loading, file:///, bundlers, and Node
if (typeof window !== "undefined") {
  window.APPRIQA_LINKS = links;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = links;
}
