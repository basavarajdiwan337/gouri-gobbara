import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function verify() {
  console.log('=== TEST 1 & 2: Record Count & Product Codes ===');
  const { data, error, count } = await supabase.from('products').select('*', { count: 'exact' });

  if (error) {
    console.error('Failed to query Supabase products:', error.message);
    process.exit(1);
  }

  console.log('Total record count in public.products:', count);
  const expectedCodes = ['GG-AGRI-040', 'GG-GRDN-005', 'GG-SOIL-025', 'GG-BIO-010'];
  const actualCodes = data.map((p) => p.code);
  console.log('Actual product codes:', actualCodes);

  const missingCodes = expectedCodes.filter((c) => !actualCodes.includes(c));
  if (missingCodes.length === 0) {
    console.log('✓ All 4 expected product codes exist!');
  } else {
    console.error('✗ Missing expected codes:', missingCodes);
  }

  console.log('\n=== TEST 3: Image & Gallery Storage URLs ===');
  for (const prod of data) {
    console.log(`\nProduct [${prod.code}] - ${prod.name}:`);
    console.log(`  Main Image: ${prod.image}`);
    console.log(`  Gallery (${prod.gallery_images?.length} images): ${prod.gallery_images?.join(', ')}`);

    // Verify main image HTTP status
    try {
      const res = await fetch(prod.image, { method: 'HEAD' });
      console.log(`  -> Main image HTTP status: ${res.status} (${res.headers.get('content-type')}, ${res.headers.get('content-length')} bytes)`);
    } catch (e) {
      console.error(`  -> Main image fetch failed:`, e.message);
    }
  }
}

verify();
