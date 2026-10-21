-- ==============================================================================
-- GOURI GOBBARA (ಗೌರಿ ಗೊಬ್ಬರ) - SUPABASE DATABASE SCHEMA
-- ==============================================================================

-- 1. Create Products Table
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  category TEXT NOT NULL,
  category_name TEXT NOT NULL,
  original_price NUMERIC(10, 2) NOT NULL,
  discounted_price NUMERIC(10, 2) NOT NULL,
  discount_percent INTEGER NOT NULL,
  rating NUMERIC(3, 2) NOT NULL DEFAULT 5.0,
  review_count INTEGER NOT NULL DEFAULT 0,
  sizes TEXT[] NOT NULL DEFAULT ARRAY['40 kg HDPE Sack'],
  image TEXT NOT NULL,
  gallery_images TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  description TEXT NOT NULL,
  usage_instructions TEXT,
  artisan_story TEXT NOT NULL,
  specifications JSONB NOT NULL,
  stock_status TEXT NOT NULL DEFAULT 'in_stock',
  is_best_seller BOOLEAN NOT NULL DEFAULT FALSE,
  is_new_arrival BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  accent_color TEXT NOT NULL DEFAULT '#15803d',
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc', NOW()),

  -- Constraints & Validation
  CONSTRAINT chk_positive_original_price CHECK (original_price > 0),
  CONSTRAINT chk_positive_discounted_price CHECK (discounted_price > 0),
  CONSTRAINT chk_price_hierarchy CHECK (discounted_price <= original_price),
  CONSTRAINT chk_discount_percent CHECK (discount_percent >= 0 AND discount_percent <= 100),
  CONSTRAINT chk_stock_status CHECK (stock_status IN ('in_stock', 'made_to_order', 'out_of_stock')),
  CONSTRAINT chk_category CHECK (category IN ('agricultural-bulk', 'garden-special', 'soil-conditioner', 'compost-booster')),
  CONSTRAINT chk_rating CHECK (rating >= 1.0 AND rating <= 5.0)
);

-- 2. Indexes for High-Performance Storefront Queries
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
CREATE INDEX IF NOT EXISTS idx_products_code ON public.products(code);
CREATE INDEX IF NOT EXISTS idx_products_is_featured ON public.products(is_featured);
CREATE INDEX IF NOT EXISTS idx_products_created_at ON public.products(created_at DESC);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- 4. Policies: Allow Public Visitor Read Access
DROP POLICY IF EXISTS "Public can view products" ON public.products;
CREATE POLICY "Public can view products"
ON public.products FOR SELECT
TO anon, authenticated
USING (true);

-- 5. Updated At Trigger
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc', NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS on_products_updated ON public.products;
CREATE TRIGGER on_products_updated
BEFORE UPDATE ON public.products
FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
