/**
 * ============================================================================
 * APPRIQA — AUTHENTIC "ORIGINAL" BRAND LOGOS & ICONS REGISTRY
 * ============================================================================
 * Pixel-perfect, authentic trademark colors, gradients, and vector shapes.
 */

const icons = {
  // APPRIQA Brand Emblem (3D & Tech Geometric Hex-Core Monogram)
  brandLogo: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="appriqa-logo-svg" aria-hidden="true">
    <defs>
      <linearGradient id="brand-grad-orange" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FF7A00"/>
        <stop offset="100%" stop-color="#FF5500"/>
      </linearGradient>
    </defs>
    <!-- Geometric 3D Tech Hex-Core -->
    <path d="M24 4L41.32 14V34L24 44L6.68 34V14L24 4Z" stroke="url(#brand-grad-orange)" stroke-width="2.5" stroke-linejoin="round" fill="#121212" />
    <path d="M24 4V24M24 24L41.32 34M24 24L6.68 34" stroke="#333333" stroke-width="2" stroke-linecap="round" />
    <!-- Inner Core / 'A' Motif -->
    <path d="M24 12L33 28H15L24 12Z" fill="url(#brand-grad-orange)" />
    <path d="M24 18L28.5 26H19.5L24 18Z" fill="#121212" />
    <circle cx="24" cy="24" r="2.5" fill="#FFFFFF" />
  </svg>`,

  // 1. ORIGINAL Instagram Logo (Authentic Gradient & Camera Mark)
  instagram: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <defs>
      <radialGradient id="ig-grad-radial" cx="30%" cy="107%" r="130%" fx="30%" fy="107%">
        <stop offset="0%" stop-color="#fdf497" />
        <stop offset="5%" stop-color="#fdf497" />
        <stop offset="45%" stop-color="#fd5949" />
        <stop offset="60%" stop-color="#d6249f" />
        <stop offset="90%" stop-color="#285AEB" />
      </radialGradient>
    </defs>
    <rect width="24" height="24" rx="6.5" fill="url(#ig-grad-radial)"/>
    <rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" stroke="#FFFFFF" stroke-width="1.8" fill="none"/>
    <circle cx="12" cy="12" r="3.4" stroke="#FFFFFF" stroke-width="1.8" fill="none"/>
    <circle cx="15.8" cy="8.2" r="1.1" fill="#FFFFFF"/>
  </svg>`,

  // 2. ORIGINAL X / Twitter Logo (Official Pure Brand Vector)
  twitter: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#000000"/>
    <path d="M16.99 5.5H19.06L14.54 10.67L19.86 17.7H15.7L12.44 13.43L8.71 17.7H6.64L11.47 12.18L6.42 5.5H10.69L13.64 9.4L16.99 5.5ZM16.26 16.46H17.41L10.07 6.67H8.84L16.26 16.46Z" fill="#FFFFFF"/>
  </svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#000000"/>
    <path d="M16.99 5.5H19.06L14.54 10.67L19.86 17.7H15.7L12.44 13.43L8.71 17.7H6.64L11.47 12.18L6.42 5.5H10.69L13.64 9.4L16.99 5.5ZM16.26 16.46H17.41L10.07 6.67H8.84L16.26 16.46Z" fill="#FFFFFF"/>
  </svg>`,

  // 3. ORIGINAL WhatsApp Logo (Official Green Badge + Phone Handset)
  whatsapp: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#25D366"/>
    <path d="M17.5 14.3C17.2 14.1 15.6 13.3 15.3 13.2C15.1 13.1 14.9 13.1 14.7 13.3C14.5 13.7 14 14.3 13.8 14.5C13.6 14.7 13.4 14.7 13.1 14.6C12.8 14.5 11.8 14.1 10.7 13.1C9.8 12.3 9.2 11.3 9 11C8.8 10.7 9 10.6 9.1 10.4C9.3 10.3 9.4 10.1 9.6 9.9C9.7 9.8 9.8 9.6 9.8 9.5C9.9 9.3 9.8 9.2 9.8 9C9.7 8.9 9.1 7.6 8.9 7C8.7 6.5 8.5 6.5 8.3 6.5C8.1 6.5 7.9 6.5 7.7 6.5C7.5 6.5 7.2 6.6 7 6.8C6.7 7.1 6 7.8 6 9.2C6 10.6 7 11.9 7.2 12.1C7.3 12.3 9.2 15.2 12.1 16.5C14.5 17.5 15 17.3 15.5 17.2C16.4 17.1 17.6 16.4 17.8 15.5C18.1 14.7 18.1 13.9 18 13.8C17.9 13.6 17.7 13.5 17.5 13.3V14.3Z" fill="#FFFFFF"/>
  </svg>`,

  // 4. ORIGINAL Telegram Logo (Official Sky Blue Disc + White Plane)
  telegram: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#24A1DE"/>
    <path d="M5.4 11.6L16.8 7.2C17.3 7 17.8 7.4 17.6 7.9L15.7 17.1C15.5 17.7 14.9 17.9 14.4 17.5L11.5 15.3L10.1 16.6C9.9 16.8 9.8 17 9.5 17L9.7 14.1L15 9.3C15.2 9.1 15 9 14.7 9.2L8.2 13.3L5.4 12.4C4.8 12.2 4.8 11.8 5.4 11.6Z" fill="#FFFFFF"/>
  </svg>`,

  // 5. ORIGINAL GitHub Logo (Official GitHub Invertocat / Dark Silhouette)
  github: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#24292E"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 4C7.58 4 4 7.58 4 12C4 15.54 6.29 18.53 9.47 19.59C9.87 19.66 10.02 19.42 10.02 19.21C10.02 19.02 10.01 18.52 10.01 17.85C7.79 18.33 7.32 16.78 7.32 16.78C6.96 15.86 6.43 15.62 6.43 15.62C5.7 15.13 6.48 15.14 6.48 15.14C7.29 15.2 7.71 15.97 7.71 15.97C8.42 17.19 9.58 16.84 10.04 16.64C10.11 16.12 10.32 15.77 10.55 15.57C8.78 15.37 6.92 14.68 6.92 11.63C6.92 10.76 7.23 10.05 7.74 9.49C7.66 9.29 7.38 8.48 7.82 7.38C7.82 7.38 8.49 7.17 10.01 8.2C10.65 8.02 11.33 7.93 12 7.93C12.67 7.93 13.35 8.02 13.99 8.2C15.51 7.17 16.18 7.38 16.18 7.38C16.62 8.48 16.34 9.29 16.26 9.49C16.77 10.05 17.08 10.76 17.08 11.63C17.08 14.69 15.21 15.37 13.43 15.56C13.72 15.81 13.97 16.3 13.97 17.05C13.97 18.12 13.96 18.99 13.96 19.21C13.96 19.42 14.11 19.67 14.52 19.59C17.7 18.53 20 15.53 20 12C20 7.58 16.42 4 12 4Z" fill="#FFFFFF"/>
  </svg>`,

  // 6. ORIGINAL Google Maps Logo (Official 4-Color Map Pin)
  googleMaps: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <path d="M12 2C8.13 2 5 5.13 5 9C5 13.72 10.15 20.31 11.36 21.78C11.69 22.18 12.31 22.18 12.64 21.78C13.85 20.31 19 13.72 19 9C19 5.13 15.87 2 12 2Z" fill="#EA4335"/>
    <path d="M5 9C5 13.72 10.15 20.31 11.36 21.78C11.53 21.99 11.76 22.09 12 22.09V2C8.13 2 5 5.13 5 9Z" fill="#4285F4"/>
    <path d="M12 22.09C12.24 22.09 12.47 21.99 12.64 21.78C13.85 20.31 19 13.72 19 9H12V22.09Z" fill="#34A853"/>
    <path d="M12 5.5C10.07 5.5 8.5 7.07 8.5 9C8.5 10.93 10.07 12.5 12 12.5C13.93 12.5 15.5 10.93 15.5 9C15.5 7.07 13.93 5.5 12 5.5Z" fill="#FFFFFF"/>
    <circle cx="12" cy="9" r="2" fill="#1A73E8"/>
  </svg>`,
  maps: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <path d="M12 2C8.13 2 5 5.13 5 9C5 13.72 10.15 20.31 11.36 21.78C11.69 22.18 12.31 22.18 12.64 21.78C13.85 20.31 19 13.72 19 9C19 5.13 15.87 2 12 2Z" fill="#EA4335"/>
    <path d="M5 9C5 13.72 10.15 20.31 11.36 21.78C11.53 21.99 11.76 22.09 12 22.09V2C8.13 2 5 5.13 5 9Z" fill="#4285F4"/>
    <path d="M12 22.09C12.24 22.09 12.47 21.99 12.64 21.78C13.85 20.31 19 13.72 19 9H12V22.09Z" fill="#34A853"/>
    <path d="M12 5.5C10.07 5.5 8.5 7.07 8.5 9C8.5 10.93 10.07 12.5 12 12.5C13.93 12.5 15.5 10.93 15.5 9C15.5 7.07 13.93 5.5 12 5.5Z" fill="#FFFFFF"/>
    <circle cx="12" cy="9" r="2" fill="#1A73E8"/>
  </svg>`,

  // 7. ORIGINAL Email / Gmail Official Envelope Logo
  email: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#1E1E1E"/>
    <path d="M4 6.5C4 5.67 4.67 5 5.5 5H18.5C19.33 5 20 5.67 20 6.5V17.5C20 18.33 19.33 19 18.5 19H5.5C4.67 19 4 18.33 4 17.5V6.5Z" fill="#EA4335"/>
    <path d="M4 6.5L12 12.5L20 6.5V17.5C20 18.33 19.33 19 18.5 19H5.5C4.67 19 4 18.33 4 17.5V6.5Z" fill="#FBBC04"/>
    <path d="M4 6.5L12 12.5L20 6.5H4Z" fill="#EA4335"/>
    <path d="M4 6.5V17.5C4 18.33 4.67 19 5.5 19H7.5V9.5L4 6.5Z" fill="#4285F4"/>
    <path d="M20 6.5V17.5C20 18.33 19.33 19 18.5 19H16.5V9.5L20 6.5Z" fill="#34A853"/>
  </svg>`,

  // 8. ORIGINAL Website / Web Portal Logo (Electric Cyan Globe)
  website: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <defs>
      <linearGradient id="web-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="100%" stop-color="#0284C7"/>
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="#0C1929"/>
    <circle cx="12" cy="12" r="7.5" stroke="url(#web-grad)" stroke-width="1.6"/>
    <ellipse cx="12" cy="12" rx="3.4" ry="7.5" stroke="url(#web-grad)" stroke-width="1.4"/>
    <line x1="4.8" y1="12" x2="19.2" y2="12" stroke="url(#web-grad)" stroke-width="1.4"/>
  </svg>`,

  // 9. ORIGINAL APPRIQA Store Logo (Vibrant APPRIQA Orange Store & 3D Box)
  store: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <defs>
      <linearGradient id="store-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FF7A00"/>
        <stop offset="100%" stop-color="#FF4500"/>
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="#201205"/>
    <path d="M5.5 8L4 12V19C4 19.55 4.45 20 5 20H19C19.55 20 20 19.55 20 19V12L18.5 8H5.5Z" fill="url(#store-grad)"/>
    <path d="M16 11C16 13.21 14.21 15 12 15C9.79 15 8 13.21 8 11" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M8.5 8C8.5 6.07 10.07 4.5 12 4.5C13.93 4.5 15.5 6.07 15.5 8" stroke="#FF7A00" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  // 10. ORIGINAL Projects Logo (3D Printing & Hardware Prototyping Isometric Cube)
  projects: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#141923"/>
    <!-- Top Face (Orange Glow) -->
    <path d="M12 4.2L18.5 7.8L12 11.4L5.5 7.8L12 4.2Z" fill="#FF7A00"/>
    <!-- Left Face -->
    <path d="M5.5 7.8L12 11.4V19L5.5 15.4V7.8Z" fill="#0284C7"/>
    <!-- Right Face -->
    <path d="M12 11.4L18.5 7.8V15.4L12 19V11.4Z" fill="#38BDF8"/>
    <!-- 3D Precision Layer Line -->
    <line x1="12" y1="11.4" x2="12" y2="19" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round"/>
  </svg>`,

  // 11. ORIGINAL Solutions Logo (AI & Intelligent Computational Core)
  solutions: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <defs>
      <linearGradient id="sol-ai-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#10B981"/>
        <stop offset="100%" stop-color="#06B6D4"/>
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="#061F17"/>
    <rect x="7" y="7" width="10" height="10" rx="2.5" fill="url(#sol-ai-grad)"/>
    <circle cx="12" cy="12" r="2.2" fill="#FFFFFF"/>
    <!-- Circuit Pin Connectors -->
    <line x1="12" y1="3.5" x2="12" y2="7" stroke="#10B981" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="12" y1="17" x2="12" y2="20.5" stroke="#10B981" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="3.5" y1="12" x2="7" y2="12" stroke="#06B6D4" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="17" y1="12" x2="20.5" y2="12" stroke="#06B6D4" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,

  // 12. ORIGINAL Contact Logo (Inquiry & Support Speech Portal)
  contact: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#1C1808"/>
    <path d="M19 12C19 15.31 15.87 18 12 18C10.76 18 9.59 17.72 8.57 17.23L5 18.5L6.16 15.54C5.43 14.54 5 13.33 5 12C5 8.69 8.13 6 12 6C15.87 6 19 8.69 19 12Z" fill="#F59E0B"/>
    <circle cx="9" cy="12" r="1.2" fill="#FFFFFF"/>
    <circle cx="12" cy="12" r="1.2" fill="#FFFFFF"/>
    <circle cx="15" cy="12" r="1.2" fill="#FFFFFF"/>
  </svg>`,

  // 13. ORIGINAL YouTube Logo (Official Vibrant Red Pill + White Play)
  youtube: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#FF0000"/>
    <path d="M19.3 8.3C19.1 7.6 18.5 7 17.8 6.8C16.5 6.5 12 6.5 12 6.5C12 6.5 7.5 6.5 6.2 6.8C5.5 7 4.9 7.6 4.7 8.3C4.4 9.6 4.4 12 4.4 12C4.4 12 4.4 14.4 4.7 15.7C4.9 16.4 5.5 17 6.2 17.2C7.5 17.5 12 17.5 12 17.5C12 17.5 16.5 17.5 17.8 17.2C18.5 17 19.1 16.4 19.3 15.7C19.6 14.4 19.6 12 19.6 12C19.6 12 19.6 9.6 19.3 8.3Z" fill="#FF0000"/>
    <polygon points="10.2,14.6 15,12 10.2,9.4" fill="#FFFFFF"/>
  </svg>`,

  // 14. ORIGINAL LinkedIn Logo (Official Brand Blue + 'in' Monogram)
  linkedin: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#0A66C2"/>
    <path d="M7.4 6.7C6.7 6.7 6.2 7.2 6.2 7.9C6.2 8.6 6.7 9.1 7.4 9.1C8.1 9.1 8.6 8.6 8.6 7.9C8.6 7.2 8.1 6.7 7.4 6.7Z" fill="#FFFFFF"/>
    <rect x="6.3" y="10.2" width="2.2" height="7.3" fill="#FFFFFF"/>
    <path d="M10.1 10.2H12.2V11.2C12.5 10.6 13.3 10 14.5 10C16.8 10 17.2 11.5 17.2 13.5V17.5H15V14C15 13.1 14.9 11.9 13.7 11.9C12.5 11.9 12.3 12.8 12.3 13.9V17.5H10.1V10.2Z" fill="#FFFFFF"/>
  </svg>`,

  // 15. ORIGINAL Facebook Logo (Official Brand Blue + 'f')
  facebook: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#1877F2"/>
    <path d="M13.8 20V12.9H16.2L16.6 10.1H13.8V8.3C13.8 7.5 14 7 15.1 7H16.6V4.4C16.3 4.4 15.4 4.3 14.3 4.3C12.1 4.3 10.6 5.6 10.6 8.1V10.1H8.2V12.9H10.6V20H13.8Z" fill="#FFFFFF"/>
  </svg>`,

  // 16. Phone Handset (Vibrant Green)
  phone: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="link-icon-svg" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#10B981"/>
    <path d="M16.5 14.2C15.5 14.2 14.6 13.9 13.8 13.3L12.7 14.4C11.2 13.6 10 12.4 9.2 10.9L10.3 9.8C9.7 9 9.4 8.1 9.4 7.1C9.4 6.7 9.1 6.4 8.7 6.4H6.7C6.3 6.4 6 6.7 6 7.1C6 12.8 10.8 17.6 16.5 17.6C16.9 17.6 17.2 17.3 17.2 16.9V14.9C17.2 14.5 16.9 14.2 16.5 14.2Z" fill="#FFFFFF"/>
  </svg>`,

  // Chevron Action Arrow
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="card-arrow-svg" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>`,

  // Verified Badge Check
  verified: `<svg viewBox="0 0 24 24" fill="none" class="verified-svg" aria-hidden="true">
    <path d="M12 2L14.7 4.2L18.1 4L19.4 7.2L22.6 8.8L22.2 12.2L24 15.2L22 18L21.4 21.4L18 22L15.6 24.4L12 23.2L8.4 24.4L6 22L2.6 21.4L2 18L0 15.2L1.8 12.2L1.4 8.8L4.6 7.2L5.9 4L9.3 4.2L12 2Z" fill="#22C55E"/>
    <path d="M8 12.5L10.5 15L16 9.5" stroke="#0D0D0D" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  // Share icon
  share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="share-icon-svg" aria-hidden="true">
    <circle cx="18" cy="5" r="3"></circle>
    <circle cx="6" cy="12" r="3"></circle>
    <circle cx="18" cy="19" r="3"></circle>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
  </svg>`,

  // Copy icon
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="copy-icon-svg" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>`
};

// Universal export: works in direct browser loading, file:///, bundlers, and Node
if (typeof window !== "undefined") {
  window.APPRIQA_ICONS = icons;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = icons;
}
