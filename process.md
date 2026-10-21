# ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara) — Operations, Architecture & Deployment Guide

> **Brand**: ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara)  
> **Founder & Innovator**: ಗೌರಿಶಂಕರ ಕರೋಶಿ (Gourishankar Karoshi)  
> **Origin**: ಧಾರವಾಡ, ಕರ್ನಾಟಕ (Dharwad, Karnataka, India)  
> **Philosophy**: *ರೈತನಿಂದ ರೈತನಿಗೆ* (From Farmer to Farmer) • *ದನಕಾಯೋರು* (Pastoral Heritage)  
> **Tagline**: *ಕಡಿಮೆ ನೀರು, ಅಧಿಕ ಇಳುವರಿ* (Less Water, Higher Yield)  
> **Official WhatsApp Order Line**: `+91 97421 87421` (`919742187421`)  
> **Admin Portal**: `/admin` (Default PIN: `7890`)  
> **Local URL**: `http://localhost:3000`  

---

## 1. Brand Pillars & Mission

**ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara)** is an agricultural innovation and natural soil revitalisation initiative founded in Dharwad by visionary agricultural researcher and grassroots innovator **Gourishankar Karoshi**.

Built to solve the critical challenges of soil compaction, loss of microbial life, and groundwater depletion, Gouri Gobbara provides 100% natural organic manure with proven benefits:
* **Enhanced Biological Activity (ಅಧಿಕ ಜೈವಿಕ ಕ್ರಿಯೆ)**: Multiplies beneficial micro-flora and restores active soil organic carbon.
* **100% Natural & Chemical-Free (ಸಂಪೂರ್ಣ ಸಾವಯವ)**: Free from heavy metals, synthetic chemical adulterants, or toxic residues.
* **Root Immunity (ಬೇರು ಮೂಲದ ರೋಗಗಳನ್ನು ಎದುರಿಸಲು)**: Suppresses soil-borne wilt, root rot, and damping-off pathogens by biological competition.
* **Drought Resilience (ಕಡಿಮೆ ನೀರು, ಅಧಿಕ ಇಳುವರಿ)**: Significantly increases soil water retention capacity, enabling crops to thrive during dry spells.

---

## 2. Completed Work & Changelog

### Phase 1: Brand & Domain Migration (From Jewelry to Agriculture)
- **Project Re-architecture**: Replaced all jewelry entities (bangles, gemstones, bridal sets) with agricultural fertilizer specifications, bag sizes (40 kg HDPE sacks, 25 kg laminated, 10 kg, 5 kg garden totes), application dosages, and crop compatibility metrics.
- **Visual Identity**: Replaced burgundy/gold aesthetic with deep agricultural tones (forest green, leaf green, rich soil brown, amber).
- **Official WhatsApp Integration**: Updated all touchpoints (Hero, Header, Order Drawer, WhatsApp Float Banner, Footer, Admin, and Product Details) to official phone number `+91 97421 87421`.

### Phase 2: Gourishankar Karoshi Founder Profile (`/about`)
- Created a dedicated page at [`/about`](file:///d:/web/gouri-gobbara/src/app/about/page.tsx) based on the founder's documentary profile:
  - High-resolution founder portrait integration (`public/images/goutishankar-photo.png`).
  - *ರೈತನಿಂದ ರೈತನಿಗೆ* (Farmer to Farmer) research philosophy.
  - Deep pastoral background (*ದನಕಾಯೋರು*), soil health research, water-conservation methods, and indigenous cow dung bio-enrichment.
  - Full dual-language support (Kannada & English).

### Phase 3: Comprehensive Multilingual System (ಕನ್ನಡ & English)
- **Storefront Localization**: Built [`src/context/LanguageContext.tsx`](file:///d:/web/gouri-gobbara/src/context/LanguageContext.tsx) and [`src/i18n/translations.ts`](file:///d:/web/gouri-gobbara/src/i18n/translations.ts) with persistent localStorage selection, defaulting to Kannada (`kn`).
- **One-Click Language Switcher**: Added in Header with visual flag and clear indicator (`🌐 English / ಕನ್ನಡ`).
- **Multilingual Admin Portal**: Completely translated the admin management system:
  - Login screen with bilingual prompts and quick language switcher.
  - Metrics cards, search bar, category chips, and catalog table headers.
  - Add/Edit product modal forms with Kannada and English field inputs.
  - Bilingual interactive toast feedback.
- **Dual-Language Product Schema**:
  - `name` & `nameEn`
  - `subtitle` & `subtitleEn`
  - `description` & `descriptionEn`
  - `artisanStory` & `artisanStoryEn`
  - `sizes` & `sizesEn`

### Phase 4: Product Sack Mockup Framing (`public/images/bag.jpg`)
- Implemented [`src/components/ProductImage.tsx`](file:///d:/web/gouri-gobbara/src/components/ProductImage.tsx) dynamic bag overlay:
  - If no custom product photograph is uploaded, the official Gouri Gobbara fertilizer sack mockup (`public/images/bag.jpg`) is automatically rendered.
  - Added an absolute positioning overlay targeted directly onto the right-side white label area of the sack.
  - Cleaned up cluttered IDs/codes to ensure only the product name is displayed in sharp, high-contrast serif typography without clipping.

### Phase 5: Admin Portal Security & Form UX
- **PIN Password Visibility**: Added an interactive Eye Toggle Icon (`Show/Hide PIN`) to the admin password entry field.
- **Dynamic PIN Management**: Integrated server-side PIN verification with HMAC cookies, rate limiting, and in-portal PIN change functionality.
- **Reliable Dual Data Layer**:
  - Automatically checks `hasSupabaseConfig()`. If remote Supabase is configured, data syncs to PostgreSQL with Row Level Security.
  - If Supabase is unconfigured, seamlessly falls back to reading and writing local file storage [`src/data/products.json`](file:///d:/web/gouri-gobbara/src/data/products.json), preventing 500 crashes.
- **Resilient Image Upload Fallback**:
  - [`src/app/api/upload/route.ts`](file:///d:/web/gouri-gobbara/src/app/api/upload/route.ts) saves uploaded product photographs to local `public/images/products/` (with base64 Data URL fallback for read-only serverless environments) when Supabase Storage is unconfigured, resolving the "Missing Supabase administrative credentials" toast error.
- **Auto-Close Modal on Update**: Fixed form submission flow so clicking **"Update Product"** or **"Publish Product"** immediately closes the modal (`setIsFormOpen(false)`), resets form inputs, and shows a success toast.
- **Enhanced Toast Feedback**: Distinct visual themes for success (forest green with checkmark) and errors/warnings (burgundy with warning alert icon).
- **Product Image Removal Feature**: Added an intuitive "Remove Image" action in the admin upload modal (including thumbnail badge and action button) allowing administrators to instantly detach custom photos and revert products back to the official Gouri Gobbara bag mockup with live centered typography.
- **Real-Time Dynamic Sync for Hero & Catalog**:
  - Replaced static inlined product state in [`src/components/Hero.tsx`](file:///d:/web/gouri-gobbara/src/components/Hero.tsx) with dynamic client-side fetching from `/api/products` on mount.
  - Added real-time window listeners (`focus`, `gouri-products-updated`, and cross-tab `storage`) across [`Hero.tsx`](file:///d:/web/gouri-gobbara/src/components/Hero.tsx) and [`CatalogSection.tsx`](file:///d:/web/gouri-gobbara/src/components/CatalogSection.tsx) so that any product update (such as removing an image or changing prices) reflects immediately without requiring a full browser refresh.
  - Enforced `force-dynamic`, `revalidate = 0`, and `no-store` headers on [`/api/products`](file:///d:/web/gouri-gobbara/src/app/api/products/route.ts).
- **Header Alignment & Typography Precision**:
  - Added strict `whitespace-nowrap` across all navigation links, buttons, and badges to prevent multi-word titles from awkwardly breaking into two lines.
  - Sized the brand logo naturally (`h-10 sm:h-11 lg:h-12 w-auto`) to preserve the 4:1 aspect ratio and remove phantom whitespace.
  - Standardized all 6 desktop navigation items with unified padding (`py-1.5 px-1`), responsive text sizing (`text-xs xl:text-sm`), and shared baseline vertical alignment.
  - Unified the 3 action controls (Language Toggle, WhatsApp Inquiry, and Order List) with matching `h-8` rounded-full pill geometry.
  - Optimized Kannada navigation widths: streamlined founder nav label (`ಸಂಸ್ಥಾಪಕರು`) and added responsive text length on WhatsApp (`ವಾಟ್ಸಾಪ್` / `ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ`) and Order (`ಆರ್ಡರ್` / `ಆರ್ಡರ್ ಪಟ್ಟಿ`) to eliminate edge clipping on 1280px laptop viewports.

---

## 3. Customer Journey & Frictionless WhatsApp Ordering

The storefront follows a transparent, direct-to-business WhatsApp ordering workflow. **No payment gateway or third-party intermediary is required.** Availability, bulk farm discounts, and freight dispatch from Dharwad are arranged directly.

```
┌────────────────────────────────────────────────────────┐
│  Customer Browses Agricultural Catalog                 │
│  (Farm Sacks, Garden Bags, Soil Conditioners, Bio)     │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│  Application & Dosage Guide (Modal)                    │
│  (Crop-specific dosage per acre or garden pot)         │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│  Add to Order List & Review Drawer                     │
│  (Select 40kg/5kg Pack, Quantity, Optional Address)    │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│  WhatsApp Chat Opens with Itemized Order Text          │
│  (Auto-formatted with code, pack size, and totals)     │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│  Direct Farmer-to-Business Confirmation                │
│  (Confirm stock, farm dispatch from Dharwad hub, UPI)  │
└────────────────────────────────────────────────────────┘
```

### Auto-Generated Itemized WhatsApp Message Format:
```text
🌿 *ಗೌರಿ ಗೊಬ್ಬರ (GOURI GOBBARA) - ORDER INQUIRY* 🌿
───────────────────────────────────────
ನಮಸ್ಕಾರ / Hello! I would like to place an order inquiry for Gouri Gobbara natural organic manure:

1. *ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara) - 40 kg Sack*
   • Code: *GG-AGRI-040*
   • Pack / Size: *40 kg HDPE Sack*
   • Quantity: *10*
   • Unit Price: ₹650 (Subtotal: ₹6,500)

───────────────────────────────────────
📦 *Total Packs/Bags:* 10
💰 *Estimated Total:* ₹6,500
🎉 *Special Savings:* ₹2,000
───────────────────────────────────────

📋 *Customer & Delivery Details:*
• *Name:* Basavaraj Patil
• *Phone:* 9876543210
• *Village / City:* Hubli
• *Delivery Address:* Near APMC Market, Hubli, Karnataka
• *Crops / Requirements:* For 5 acres of sugarcane basal soil application

Please confirm availability, final pricing, and delivery/transport arrangements. Dhanyavadagalu! 🙏
```

---

## 4. Product Hierarchy & Target Segments

1. **Gouri Gobbara (Agricultural Bulk - 40 kg HDPE Sack)**:
   - For commercial farming: Sugarcane, cotton, paddy, maize, pulses, vegetables, fruit orchards (pomegranate, mango, banana).
   - Packaging: Heavy-duty moisture-proof HDPE sack.
2. **Gouri Garden (Urban & Terrace Gardening - 5 kg Tote Bag)**:
   - For terrace pots, balcony plants, indoor palms, flowering shrubs.
   - 6 Key garden metrics: Growth, Strength, Health, Green, Shine, Fresh.
3. **Gouri Soil Sanjeevini (25 kg Laminated Sack)**:
   - Concentrated bio-matrix for root wilt suppression and soil carbon recovery.
4. **Gouri Samruddhi Bio-Enricher (10 kg Handle Pack)**:
   - Accelerated organic compost with phosphorus-solubilizing microbes and mycorrhizae.

---

## 5. Technical Stack

- **Framework**: Next.js 16 (App Router with Turbopack) + React 19 + TypeScript 5
- **Styling**: Tailwind CSS v4 with custom agricultural design tokens
- **Internationalization (i18n)**: Custom lightweight Context-based dictionary (`kn` / `en`)
- **State Management**: React Context (`OrderContext`, `LanguageContext`) + `localStorage`
- **Security**: HMAC-SHA256 signed session cookie (`gg_admin_session`) with server-side PIN authentication and IP rate limiting (5 attempts / 15-minute lockout)
- **Data Persistence**:
  - Remote: Supabase PostgreSQL with Row Level Security (RLS)
  - Local/Fallback: `src/data/products.json` via Node.js file system
- **Deployment Targets**: Cloudflare Workers (`@opennextjs/cloudflare`), Vercel, or standard Node.js server

---

## 6. Pre-Deployment Verification

Before triggering production deployment, execute the following validation steps locally:

```bash
# 1. Type-check all TypeScript files
npx tsc --noEmit

# 2. Run ESLint code checks
npm run lint

# 3. Create a production build locally to verify all pages and routes compile
npm run build
```

---

## 7. Deployment Options & Step-by-Step Instructions

### Option A: Deploy to Cloudflare Workers (Configured in Project)

The project includes pre-configured Cloudflare Worker bindings via `@opennextjs/cloudflare` and `wrangler.jsonc`.

#### Step 1: Set Environment Variables / Secrets
In your Cloudflare dashboard (or via Wrangler CLI):
```bash
# Set Admin PIN secret
npx wrangler secret put ADMIN_PIN
# (Enter your secret PIN, e.g. 7890)

# Set WhatsApp Phone Number
npx wrangler secret put NEXT_PUBLIC_WHATSAPP_NUMBER
# (Enter 919742187421)

# Set Display Contact Phone
npx wrangler secret put NEXT_PUBLIC_CONTACT_PHONE
# (Enter +91 97421 87421)
```

#### Step 2: Build the Worker Bundle
```bash
npm run build:worker
```

#### Step 3: Preview the Worker Locally (Optional)
```bash
npm run preview:worker
```

#### Step 4: Deploy to Cloudflare
```bash
npm run deploy:worker
```

---

### Option B: Deploy to Vercel (Fastest & Simplest)

If deploying via Vercel (GitHub integration or Vercel CLI):

1. **Push Repository**: Push the code to GitHub/GitLab.
2. **Import Project**: In Vercel, click **Add New Project** and select `gouri-gobbara`.
3. **Configure Environment Variables**:
   - `ADMIN_PIN`: `7890` (or your preferred production PIN)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`: `919742187421`
   - `NEXT_PUBLIC_CONTACT_PHONE`: `+91 97421 87421`
   - *(Optional)* `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase URL if using remote database.
   - *(Optional)* `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase service key.
4. **Build Settings**: Next.js defaults will be auto-detected:
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. **Deploy**: Click **Deploy**.

---

### Option C: Self-Hosted Node.js / Docker / VPS

For running on an Ubuntu/Debian VPS, AWS EC2, or Docker container:

```bash
# 1. Clone repository & install dependencies
git clone <your-repo-url>
cd gouri-gobbara
npm install

# 2. Configure .env.local
cat << 'EOF' > .env.local
ADMIN_PIN=7890
NEXT_PUBLIC_WHATSAPP_NUMBER=919742187421
NEXT_PUBLIC_CONTACT_PHONE=+91 97421 87421
EOF

# 3. Build optimized production bundle
npm run build

# 4. Start production server (with PM2 for zero-downtime)
npm install -g pm2
pm2 start npm --name "gouri-gobbara" -- start -- -p 3000
pm2 save
pm2 startup
```

---

## 8. Post-Deployment Checklist

- [ ] **Homepage (`/`)**: Verify hero section, category filters, and product cards render in Kannada by default.
- [ ] **Language Switcher**: Click the `🌐 English / ಕನ್ನಡ` toggle in the header and verify all titles, descriptions, and drawer texts switch instantly.
- [ ] **About Page (`/about`)**: Verify founder photo, background narrative, and research pillars display properly.
- [ ] **WhatsApp Drawer Checkout**: Add an item to the order drawer, enter test customer details, click **"Order on WhatsApp"**, and verify the message opens in WhatsApp addressed to `+91 97421 87421`.
- [ ] **Admin Portal (`/admin`)**:
  - Enter PIN `7890` and verify login.
  - Edit a product and click **"Update Product"** — verify modal closes immediately and toast appears.
  - Test the language switcher on the admin dashboard.
  - Change PIN in the admin dropdown if desired.
