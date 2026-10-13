# Jai Bhavani Bangles — Operations & Technical Process Guide

> **Brand**: Jai Bhavani Handmade Jewelry  
> **Artisan & Owner**: Shruti  
> **Contact**: +91 95355 75772  
> **WhatsApp**: [wa.me/919535575772](https://wa.me/919535575772)  
> **Instagram**: [@jaibhavani_handmadejewelry](https://www.instagram.com/jaibhavani_handmadejewelry)  
> **Admin Portal**: `/admin` (Default PIN: `9535`)  

---

## 1. Executive Summary

**Jai Bhavani Bangles** is a dedicated online showcase and ordering platform for handmade bangles designed and individually crafted by **Shruti**. 

Unlike mass-manufactured or factory-cast jewelry, each bangle set is made by hand using:
* Smooth, skin-friendly **silk thread wrapping** in festive Indian color palettes.
* Sparkly **kundan stones**, floral creepers, and petal settings.
* Delicate cut **mirrors** reflecting natural festive light.
* Custom Indian wrist sizing ranging from **2.2 (petite)** to **2.10 (extra broad)**.

---

## 2. Customer Experience & Ordering Process (WhatsApp Flow)

The website uses a **frictionless, direct-to-artisan ordering workflow**. Customers do not have to create accounts, enter passwords, or go through third-party payment gateways with high fees.

```
┌─────────────────────────────────┐
│  Customer Browses Website       │
│  (Catalog, Categories, Sizes)   │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│  Customer Selects Size & Bangle │
│  (Size Guide: 2.2, 2.4, 2.6...) │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│  Order Bag or Direct WhatsApp   │
│  (Auto-generates structured msg)│
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│  WhatsApp Chat Opens w/ Shruti  │
│  (Product Code, Size, Price)    │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│  Shruti Confirms Fit & Payment  │
│  (UPI / GPay / NetBanking)      │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│  Handcrafting / Pack & Dispatch │
│  (Express courier across India) │
└─────────────────────────────────┘
```

### Step-by-Step Flow:
1. **Catalog Exploration**:
   * Customers view bangles categorized into *Silk Thread & Mirror Work*, *Antique & Kundan*, and *Festive Silk Stacks*.
   * Customers can search by name, code (e.g. `JB-LTS-101`), or filter by price/discount.
2. **Wrist Measurement**:
   * Customers click the **Wrist Size Chart** to view standard Indian sizes (2.2, 2.4, 2.6, 2.8, 2.10) with exact inner diameter in inches and millimeters.
3. **Cart / Inquiry Bag**:
   * Customers can click **"Add to Order List"** to compile multiple sets into a temporary bag.
   * Or click **"Order on WhatsApp Now"** for an instant single-item inquiry.
4. **Pre-Filled WhatsApp Message**:
   * The website automatically formats an itemized message including:
     * Product name and code
     * Selected wrist size
     * Quantity and price
     * Total amount
5. **Direct Confirmation & Dispatch**:
   * Shruti verifies stock, confirms customer wrist measurements, shares UPI details, and schedules express shipping.

---

## 3. Shruti's 4-Stage Handcrafting Process

Every bangle undergoes a dedicated artisanal process:

| Stage | Process Name | Description |
|---|---|---|
| **01** | **Thread & Palette Selection** | Shruti hand-picks high-grade silk threads to match festive sarees, lehengas, and bridal attire (e.g., Rani Pink, Emerald Green, Haldi Yellow, Royal Blue, Maroon). |
| **02** | **Seamless Hand-Wrapping** | Silk thread is wound continuously around the lightweight core by hand. This ensures a uniform, scratch-free, and smooth surface that feels gentle on the skin. |
| **03** | **Kundan & Mirror Embellishment** | Individual kundan stones, floral bud settings, and diamond mirrors are placed and set by hand using specialized adhesive techniques. |
| **04** | **Fit Verification & Velvet Packaging** | Each bangle is inspected against standard sizing gauges, gently cleaned, and packaged in a protective velvet pouch or box for transit. |

---

## 4. Studio Admin Portal (`/admin`)

Shruti has a built-in, private management portal to upload and manage her jewelry catalog directly from her mobile phone or computer.

### Access:
* **URL**: [http://localhost:3000/admin](http://localhost:3000/admin) *(or `/admin` on production)*
* **Footer Link**: Click **"Studio Admin Login"** in the website footer.
* **Initial Studio PIN**: `9535`

### Capabilities:
1. **Upload New Bangle Designs**:
   * **Photo**: Upload bangle photos directly from smartphone camera or file system (`JPG`, `PNG`, `WebP`).
   * **Bangle Details**: Name, unique product code (auto-generated or custom), subtitle, and collection category.
   * **Pricing**: Original MRP (₹) and Selling Price (₹) — *discount percentage calculates automatically*.
   * **Sizes Available**: Checkbox selection for wrist sizes in stock (`2.2`, `2.4`, `2.6`, `2.8`, `2.10`).
   * **Artisan Story & Care**: Custom notes describing how the bangle was made.
   * **Badges**: Mark items as *Best Seller*, *New Arrival*, or *Featured*.
2. **Edit Existing Designs**: Update prices, change images, or update in-stock sizes with 1 click.
3. **Delete Designs**: Remove discontinued bangle sets from the catalog.
4. **Change Studio PIN**: Update the access PIN anytime from the dashboard header.

---

## 5. Technical Architecture

### Tech Stack
* **Framework**: Next.js 16 (App Router with Turbopack)
* **Language**: TypeScript (`strict: true`)
* **Styling**: Tailwind CSS v4 with brand color tokens
* **Icons**: Custom optimized SVG icon set
* **Data Layer**: Local JSON file storage (`src/data/products.json`) with Next.js API Routes (`/api/products`, `/api/upload`).

### Key Project Structure
```
jai-bhavani-jewelry/
├── public/
│   ├── images/
│   │   ├── logo.svg               # Brand emblem
│   │   └── products/              # Stored product photos
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── products/route.ts  # GET, POST (create/update), DELETE APIs
│   │   │   └── upload/route.ts    # Multipart image upload handler
│   │   ├── admin/
│   │   │   └── page.tsx           # Studio Admin Portal (/admin)
│   │   ├── products/[id]/
│   │   │   └── page.tsx           # Product detail page
│   │   ├── globals.css            # Brand utilities & theme colors
│   │   ├── layout.tsx             # Root layout with Header, Footer, OrderDrawer
│   │   └── page.tsx               # Homepage assembling all sections
│   ├── components/
│   │   ├── Header.tsx             # Sticky brand navigation & WhatsApp link
│   │   ├── Hero.tsx               # Compact hero with featured bangle showcase
│   │   ├── CategoriesSection.tsx  # Bangle collection cards
│   │   ├── CatalogSection.tsx     # Dynamic catalog & category filter
│   │   ├── CategoryFilter.tsx     # Search bar, sort dropdown, category tabs
│   │   ├── ProductCard.tsx        # Bangle card with price, discount, WhatsApp CTA
│   │   ├── ProductDetailClient.tsx# Detailed product page with size picker
│   │   ├── CraftsmanshipSection.tsx# 4-stage handmade craft workflow
│   │   ├── WhatsAppOrderBanner.tsx# Direct WhatsApp protocol banner
│   │   ├── SizeGuideModal.tsx     # Bounded Indian bangle measurement modal
│   │   ├── OrderDrawer.tsx        # Slide-out inquiry bag
│   │   ├── Footer.tsx             # Footer with Instagram, WhatsApp, Admin link
│   │   └── icons.tsx              # Vector icons (WhatsApp, Instagram, etc.)
│   ├── context/
│   │   └── OrderContext.tsx       # React state for cart & WhatsApp message generator
│   ├── data/
│   │   ├── products.json          # Live editable products database
│   │   └── products.ts            # Type definitions, constants, and helper lookups
│   └── types/
│       └── index.ts               # TypeScript interfaces
├── process.md                     # This operations guide
└── package.json                   # Dependencies and scripts
```

---

## 6. Daily Operations Checklist for Shruti

| Task | Frequency | Where | Action |
|---|---|---|---|
| **Check WhatsApp Inquiries** | Real-time | WhatsApp (`9535575772`) | Reply to customer messages, confirm wrist size, send UPI QR / details. |
| **Upload New Creations** | As made | `/admin` (PIN `9535`) | Take clear photo of bangle on phone, enter price, click Publish. |
| **Share on Instagram** | Daily / Weekly | Instagram (`@jaibhavani_handmadejewelry`) | Post reels of thread-wrapping and stone setting with link to website. |
| **Update Out-of-Stock Sizes** | When sold | `/admin` | Edit bangle, uncheck sold size, click Update. |

---

## 7. Development & Deployment Commands

```bash
# Start local development server
npm run dev

# Run static TypeScript and ESLint checks
npm run lint

# Compile production build
npm run build

# Start production server
npm run start
```
