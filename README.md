# ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara) — Natural Organic Manure Platform

An e-commerce showcase and direct WhatsApp ordering website for **ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara)**, developed by agricultural researcher and innovator **Gourishankar Karoshi** (Dharwad, Karnataka).

Built around the philosophy of *"ರೈತನಿಂದ ರೈತನಿಗೆ"* (From Farmer to Farmer) and *"ಕಡಿಮೆ ನೀರು, ಅಧಿಕ ಇಳುವರಿ"* (Less Water, Higher Yield).

---

## 🌟 Key Features

* **Direct WhatsApp Ordering**: Frictionless ordering flow with automated itemized messages sent directly to the business without complex payment gateway hurdles.
* **Dual Market Catalogue**:
  * **Agricultural Bulk (40 kg HDPE sacks)** for commercial field crops and orchards.
  * **Gouri Garden (5 kg tote bags)** tailored for urban terrace and potted gardening.
* **Application & Dosage Guide**: Interactive crop dosage chart and 6-point garden metric reference modal.
* **Secure Admin Portal (`/admin`)**: Protected with server-side PIN verification, rate limiting, and product inventory management.
* **High Performance**: Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Cloudflare OpenNext.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Configure your settings:
* `ADMIN_PIN`: Set your secure administrative PIN for `/admin` (Default: `7890`).
* `NEXT_PUBLIC_WHATSAPP_NUMBER`: Set your business WhatsApp number with country code (e.g. `919742187421`).
* `NEXT_PUBLIC_SUPABASE_URL` & `SUPABASE_SECRET_KEY`: Set your isolated Gouri Gobbara Supabase project credentials.

*(Note: The storefront works immediately out of the box with resilient in-memory product data if Supabase is not yet connected).*

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 🛠️ Verification & Build

To run TypeScript verification and production build:
```bash
npm run build
```

To build for Cloudflare Workers via OpenNext:
```bash
npm run build:worker
```
