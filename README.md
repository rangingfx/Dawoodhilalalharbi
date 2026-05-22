# Dawood Hilal General Contracting Est. — Corporate Portal

This is the premium, ultra-fast, and highly search-optimized corporate website for **Dawood Hilal Contracting** (Riyadh, Saudi Arabia). Engineered for zero structural layouts shifts, high Core Web Vitals rating, and compliance with the National Data Security Framework.

### Portal Domains:
- Core Address: `dawoodhilalalharbi.com`

---

## 🛠 TECH STACK

- **Framework**: React 19 + TypeScript + Vite 6
- **Styles**: Tailwind CSS CSS v4 (mapped with classic "Inter" and display "Space Grotesk" typography)
- **Icons**: Lucide Vectors (fully localized, light and fully certified)
- **Deployment Format**: 100% Fully Static Export compilation compatible (`npm run build` serves static bundle `dist/` directly)

---

## 📂 FILE TREE SUMMARY

```text
├── /components               # Global reusable elements
│   ├── Breadcrumbs.tsx       # Standard secondary breadcrumbs navigation
│   ├── CookieConsent.tsx     # NDMO Local Cookie Alert disclaimer
│   ├── Footer.tsx            # Corporate Multi-tier footer with local coordinates
│   ├── IconResolver.tsx      # Vector icon mapping dispatcher
│   ├── Navbar.tsx            # Sticky header containing custom global search engine
│   └── WhatsAppCTA.tsx       # Floating quick-dialer & WhatsApp bento widget
├── /views                    # Specialized view panels
│   ├── AboutView.tsx         # Leadership addresses, values, credentials lists
│   ├── BlogView.tsx          # Dynamic search-ready Insights platform
│   ├── CareersView.tsx       # Recruitment boards featuring interactive application form
│   ├── ContactView.tsx       # Embedded Riyadh Maps and RFP inquiry inputs
│   ├── HomeView.tsx          # Cinematic hero, animated statistics, & Vision 2030 aligning
│   ├── IndustriesView.tsx    # Details of served petrochemical and utility sectors
│   ├── LegalViews.tsx        # Dynamic Tab-switching Privacy Policy and Terms of Use details
│   ├── NotFoundView.tsx      # Fallback premium 404 page helper
│   └── ServicesView.tsx      # Specifications & process timelines of 10 services
├── App.tsx                   # Central React routing dispatcher and metadata managers
├── data.ts                   # Central corporate records (Blueprints, copy writing, lists)
├── main.tsx                  # Main core bootstrapping index
├── index.css                 # Fonts imports layout rules
├── index.html                # Bootstrapping head with custom pre-injected titles
└── sitemap.xml & robots.txt  # Core SEO discoverability directories
```

---

## 🚀 DEPLOYMENT COMPILATION GUIDELINES

### 1. Cloudflare Pages Deployment (Highly Recommended)
Because Cloudflare Pages handles HTTPS, automatic caching, and CDN operations perfectly:
1. Connect your **GitHub Repository** to your Cloudflare Dashboard.
2. Select **Pages** -> **Create a Project** -> **Connect to Git**.
3. Choose the build parameters:
   - **Framework Preset**: `Vite` (or custom)
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
4. Tap **Save & Deploy**.
5. Once built, assign your custom domain name `dawoodhilalalharbi.com` inside your project settings. Cloudflare will automatically provision free, secure HTTPS.

### 2. GitHub Pages Deployment
1. Install deployment utilities:
   ```bash
   npm install gh-pages --save-dev
   ```
2. Within `vite.config.ts`, ensure you set the correct base path matching your repo name if deploying on a subpage:
   ```typescript
   export default defineConfig({
     base: '/<repository-name>/',
     // ...
   });
   ```
3. Set your deployment script in `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
4. Execute deployment:
   ```bash
   npm run deploy
   ```

### 3. Traditional cPanel Drag & Drop
1. Compile your site locally to produce assets:
   ```bash
   npm run build
   ```
2. Compress the contents of the resulting `/dist` folder into a single `.zip` file.
3. Log in to your hosting **cPanel**, navigate to **File Manager**, and enter your root address folder (`public_html`).
4. Upload and extract the `.zip` folder. The portal will load instantly on your domain!
