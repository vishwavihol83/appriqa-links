/**
 * ============================================================================
 * APPRIQA — CORE LINK HUB ENGINE
 * ============================================================================
 * Dynamically reads link.js, filters active URLs, applies sanitization,
 * and renders high-performance, accessible link cards.
 */

(function () {
  "use strict";

  // Access central configuration
  const getLinks = () => (typeof window !== "undefined" && window.APPRIQA_LINKS) || {};
  const getIcons = () => (typeof window !== "undefined" && window.APPRIQA_ICONS) || {};

  // Link display metadata and priority definitions
  const LINK_REGISTRY = {
    website: {
      label: "APPRIQA Website",
      subtitle: "Official Innovation & Technology Portal",
      badge: "Official",
      iconKey: "website",
      featured: true,
      isExternal: true,
    },
    store: {
      label: "APPRIQA Store",
      subtitle: "Hardware, 3D Prints & DIY Products",
      badge: "Store",
      iconKey: "store",
      featured: true,
      isExternal: true,
    },
    projects: {
      label: "Featured Projects",
      subtitle: "3D Prototyping, Robotics & R&D",
      badge: "Portfolio",
      iconKey: "projects",
      featured: false,
      isExternal: true,
    },
    solutions: {
      label: "Technology & AI Solutions",
      subtitle: "Software Engineering & Intelligent Systems",
      badge: "Solutions",
      iconKey: "solutions",
      featured: false,
      isExternal: true,
    },
    instagram: {
      label: "Instagram",
      subtitle: "@appriqa • Designs & Behind the Scenes",
      badge: "Social",
      iconKey: "instagram",
      featured: false,
      isExternal: true,
    },
    youtube: {
      label: "YouTube",
      subtitle: "Engineering Vlogs, Tech & Demos",
      badge: "Video",
      iconKey: "youtube",
      featured: false,
      isExternal: true,
    },
    linkedin: {
      label: "LinkedIn",
      subtitle: "Company Updates & Professional Network",
      badge: "Network",
      iconKey: "linkedin",
      featured: false,
      isExternal: true,
    },
    twitter: {
      label: "X (formerly Twitter)",
      subtitle: "@appriqa • Announcements & Discussions",
      badge: "Updates",
      iconKey: "twitter",
      featured: false,
      isExternal: true,
    },
    facebook: {
      label: "Facebook",
      subtitle: "Community & Product Highlights",
      badge: "Social",
      iconKey: "facebook",
      featured: false,
      isExternal: true,
    },
    github: {
      label: "GitHub",
      subtitle: "Open Source Code & Repositories",
      badge: "Dev",
      iconKey: "github",
      featured: false,
      isExternal: true,
    },
    whatsapp: {
      label: "WhatsApp",
      subtitle: "Instant Inquiries & Customer Support",
      badge: "Chat",
      iconKey: "whatsapp",
      featured: false,
      isExternal: true,
    },
    telegram: {
      label: "Telegram",
      subtitle: "Community Channel & Real-Time Alerts",
      badge: "Channel",
      iconKey: "telegram",
      featured: false,
      isExternal: true,
    },
    email: {
      label: "Email Us",
      subtitle: "Direct Contact & Business Inquiries",
      badge: "Contact",
      iconKey: "email",
      featured: false,
      isExternal: false,
      isEmail: true,
    },
    googleMaps: {
      label: "Studio & Lab Location",
      subtitle: "Find APPRIQA Headquarters",
      badge: "Location",
      iconKey: "googleMaps",
      featured: false,
      isExternal: true,
    },
    maps: {
      label: "Studio & Lab Location",
      subtitle: "Find APPRIQA Headquarters",
      badge: "Location",
      iconKey: "googleMaps",
      featured: false,
      isExternal: true,
    },
    x: {
      label: "X (formerly Twitter)",
      subtitle: "@appriqa • Announcements & Discussions",
      badge: "Updates",
      iconKey: "x",
      featured: false,
      isExternal: true,
    },
    contact: {
      label: "Contact Portal",
      subtitle: "Get in touch with the team",
      badge: "Inquiry",
      iconKey: "contact",
      featured: false,
      isExternal: true,
    },
    phone: {
      label: "Phone",
      subtitle: "Direct Call",
      badge: "Call",
      iconKey: "phone",
      featured: false,
      isExternal: false,
      isPhone: true,
    },
  };

  // Priority ordering for link appearance
  const ORDERED_KEYS = [
    "website",
    "store",
    "projects",
    "solutions",
    "instagram",
    "youtube",
    "linkedin",
    "twitter",
    "x",
    "facebook",
    "github",
    "whatsapp",
    "telegram",
    "email",
    "googleMaps",
    "maps",
    "contact",
    "phone",
  ];

  /**
   * Sanitize and format URL string based on type
   */
  function sanitizeUrl(rawUrl, metadata) {
    if (!rawUrl || typeof rawUrl !== "string") return null;
    const trimmed = rawUrl.trim();
    if (!trimmed) return null;

    if (metadata.isEmail) {
      return trimmed.startsWith("mailto:") ? trimmed : `mailto:${trimmed}`;
    }

    if (metadata.isPhone) {
      return trimmed.startsWith("tel:") ? trimmed : `tel:${trimmed.replace(/\s+/g, "")}`;
    }

    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      return trimmed;
    }

    // Handle WhatsApp numbers if passed raw
    if (metadata.iconKey === "whatsapp" && /^\+?[0-9\s-]+$/.test(trimmed)) {
      return `https://wa.me/${trimmed.replace(/[^0-9]/g, "")}`;
    }

    // Default to secure HTTPS
    return `https://${trimmed}`;
  }

  /**
   * Creates and renders link cards
   */
  function renderLinks() {
    const container = document.getElementById("link-list-container");
    if (!container) return;

    container.innerHTML = "";
    const currentLinks = getLinks();
    const currentIcons = getIcons();

    // Combine ordered keys with any additional custom keys present in link.js
    const allKeys = Array.from(new Set([...ORDERED_KEYS, ...Object.keys(currentLinks)]));

    let renderedCount = 0;

    allKeys.forEach((key, index) => {
      const rawUrl = currentLinks[key];
      if (!rawUrl || typeof rawUrl !== "string" || !rawUrl.trim()) {
        return; // Skip empty or missing links
      }

      const meta = LINK_REGISTRY[key] || {
        label: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, " $1"),
        subtitle: rawUrl.replace(/^https?:\/\//i, ""),
        badge: "Link",
        iconKey: "website",
        featured: false,
        isExternal: true,
      };

      const finalUrl = sanitizeUrl(rawUrl, meta);
      if (!finalUrl) return;

      const iconSvg = currentIcons[meta.iconKey] || currentIcons.website || "";
      const arrowSvg = currentIcons.arrowRight || `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-arrow-svg"><polyline points="9 18 15 12 9 6"></polyline></svg>`;

      // Create Card element
      const card = document.createElement("a");
      card.className = `link-card ${meta.featured ? "featured-card" : ""}`;
      card.href = finalUrl;
      card.id = `link-${key}`;
      card.setAttribute("role", "listitem");
      card.setAttribute("aria-label", `${meta.label} - ${meta.subtitle}`);

      if (meta.isExternal) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }

      // Set animation delay for smooth staggered load
      card.style.animationDelay = `${Math.min(index * 45, 450)}ms`;

      card.innerHTML = `
        <div class="card-icon-container" aria-hidden="true">
          ${iconSvg}
        </div>
        <div class="card-text-container">
          <div class="card-title-row">
            <span class="card-title">${meta.label}</span>
            ${meta.featured ? `<span class="card-badge">${meta.badge}</span>` : ""}
          </div>
          <span class="card-subtitle">${meta.subtitle}</span>
        </div>
        <div class="card-action-container" aria-hidden="true">
          ${arrowSvg}
        </div>
      `;

      container.appendChild(card);
      renderedCount++;
    });

    // Handle case where no links are configured
    if (renderedCount === 0) {
      const emptyNotice = document.createElement("div");
      emptyNotice.className = "empty-links-state";
      emptyNotice.innerHTML = `
        <p>No active links configured.</p>
        <small>Edit <code>link.js</code> to add your official URLs.</small>
      `;
      container.appendChild(emptyNotice);
    }
  }

  /**
   * Setup Share and Copy Action
   */
  function setupShareActions() {
    const shareBtn = document.getElementById("share-hub-btn");
    const toast = document.getElementById("toast-notification");

    if (!shareBtn) return;

    function showToast(message) {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add("visible");
      setTimeout(() => {
        toast.classList.remove("visible");
      }, 2800);
    }

    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: "APPRIQA | Official Link Hub",
        text: "Explore APPRIQA — 3D Printing, Software, AI, Robotics & Product Design.",
        url: window.location.href,
      };

      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        try {
          await navigator.share(shareData);
        } catch (err) {
          if (err.name !== "AbortError") {
            fallbackCopy();
          }
        }
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).then(() => {
            showToast("Link hub URL copied to clipboard!");
          }).catch(() => {
            showToast("URL: " + window.location.href);
          });
        } else {
          showToast("URL: " + window.location.href);
        }
      }
    });
  }

  function init() {
    renderLinks();
    setupShareActions();
  }

  // Robust lifecycle initialization
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
