# APPRIQA — Official Link Hub & Brand Website

A mobile-first, high-performance one-page brand identity and link hub website for **APPRIQA** (Technology • Innovation • Design).

Built with a modern dark industrial aesthetic, subtle micro-interactions, responsive typography, and centralized link management.

---

## 🚀 Quick Start: Managing Links

All official URLs and social channels are controlled from **ONE** central file:

👉 **[`link.js`](./link.js)** *(or [`link.ts`](./link.ts) if using TypeScript)*

### How to update or add links:
Open [`link.js`](./link.js) and simply modify the values:

```javascript
const links = {
  // --- Official Hubs ---
  website: "https://appriqa.com",
  store: "https://store.appriqa.com",
  projects: "https://appriqa.com/projects",
  solutions: "https://appriqa.com/solutions",

  // --- Social Media ---
  instagram: "https://instagram.com/appriqa",
  youtube: "https://youtube.com/@appriqa",
  linkedin: "https://linkedin.com/company/appriqa",
  twitter: "https://x.com/appriqa",
  facebook: "https://facebook.com/appriqa",
  github: "https://github.com/appriqa",

  // --- Direct Inquiries ---
  whatsapp: "https://wa.me/message/APPRIQA",
  telegram: "https://t.me/appriqa",
  email: "contact@appriqa.com",
  contact: "https://appriqa.com/contact",

  // --- Studio Location ---
  googleMaps: "https://maps.google.com/?q=APPRIQA",
};

export default links;
```

### 💡 How to Hide a Link:
If a link is not active yet, set it to an empty string `""`:
```javascript
instagram: ""  // Instagram button will automatically be hidden!
```

The website dynamically evaluates `link.js` on load:
- **Active URL** $\rightarrow$ Renders the styled interactive button with icon, label, and action chevron.
- **Empty string `""`** $\rightarrow$ Completely omitted from the UI with zero layout shifts.

---

## 🎨 Brand Design Tokens

| Token | Hex Value | Role |
|---|---|---|
| **Background Base** | `#0D0D0D` | Main dark canvas |
| **Secondary Background** | `#151515` | Section & icon backdrops |
| **Card Surface** | `#1B1B1B` | Base link card surface |
| **Elevated Card** | `#222222` | Card hover / active elevation |
| **Border Subtle** | `#2A2A2A` | Card & container outlines |
| **Primary Accent** | `#FF6A00` | APPRIQA signature orange |
| **Bright Accent** | `#FF7A00` | Hover glow & highlight orange |
| **Active Accent** | `#22C55E` | Systems operational status green |
| **Primary Text** | `#F5F5F5` | High-contrast headings |
| **Secondary Text** | `#A3A3A3` | Subtitles & metadata |

---

## 📁 Project Structure

```
APPRIQA_WEBSITE/
├── index.html        # Main HTML5 entry with rich SEO, OpenGraph & Favicon
├── style.css         # Dark industrial CSS design system & micro-animations
├── link.js           # 🌟 Central link configuration (Edit URLs here)
├── link.ts           # TypeScript definition mirror
├── main.js           # Rendering engine, link filtering & clipboard sharing
├── icons.js          # Pixel-perfect SVG vector icon registry
├── vercel.json       # Production deployment configuration & security headers
├── robots.txt        # Search engine crawler directives
├── sitemap.xml       # XML sitemap
└── README.md         # Documentation
```

---

## 🌐 Deploying to Production

This website is zero-dependency and 100% static:

### Option 1: Vercel (Recommended)
1. Push this folder to a GitHub repository.
2. Import the repository into [Vercel](https://vercel.com).
3. Click **Deploy**. Vercel will automatically read `vercel.json` and serve the site with global CDN caching.

### Option 2: Netlify / Cloudflare Pages / GitHub Pages
Simply connect your repository or drag-and-drop this folder directly into Netlify.

### Option 3: Local Testing
You can open `index.html` directly in any web browser, or serve it via any static local server (e.g., VS Code Live Server, Python `python -m http.server 3000`, or `npx serve .`).

---

## ♿ Accessibility & Performance
- Semantic HTML (`<header>`, `<main>`, `<footer>`, `<section>`).
- Touch targets designed $\ge 58\text{px}$ for mobile ease of use.
- High-contrast keyboard focus indicators (`:focus-visible`).
- Full support for `prefers-reduced-motion`.
- Secure `target="_blank"` with `rel="noopener noreferrer"`.
