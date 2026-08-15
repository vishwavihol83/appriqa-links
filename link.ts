/**
 * ============================================================================
 * APPRIQA — CENTRAL LINKS CONFIGURATION (TypeScript Definition)
 * ============================================================================
 * 
 * HOW TO USE:
 * 1. Add or change your official URLs in the `links` object below.
 * 2. To HIDE a link, leave it as an empty string: ""
 * 3. The website dynamically reads this configuration and renders only active links.
 * ============================================================================
 */

export interface AppriqaLinks {
  // Featured / Official Platforms
  website?: string;
  store?: string;
  projects?: string;
  solutions?: string;

  // Social Media Channels
  instagram?: string;
  youtube?: string;
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  github?: string;

  // Direct Communication & Inquiries
  whatsapp?: string;
  telegram?: string;
  email?: string;
  contact?: string;

  // Location & Studio
  googleMaps?: string;

  // Extensible index signature
  [key: string]: string | undefined;
}

export const links: AppriqaLinks = {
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

export default links;
