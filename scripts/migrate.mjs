import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !secretKey) {
  console.error('Missing Supabase configuration in environment.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, secretKey);

async function runMigration() {
  console.log('--- Step 1: Uploading Images to Supabase Storage ---');
  const localImgDir = path.join(process.cwd(), 'public', 'images', 'products');
  const files = fs.readdirSync(localImgDir);
  const uploadedUrls = {};

  for (const file of files) {
    const filePath = path.join(localImgDir, file);
    if (!fs.statSync(filePath).isFile()) continue;

    const fileBuffer = fs.readFileSync(filePath);
    const mimeType = file.endsWith('.png') ? 'image/png' : file.endsWith('.webp') ? 'image/webp' : 'image/jpeg';

    console.log(`Uploading ${file} (${mimeType})...`);
    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(file, fileBuffer, {
        contentType: mimeType,
        upsert: true,
      });

    if (uploadError) {
      console.error(`Failed to upload ${file}:`, uploadError.message);
    } else {
      const { data: urlData } = supabase.storage.from('product-images').getPublicUrl(file);
      uploadedUrls[`/images/products/${file}`] = urlData.publicUrl;
      console.log(`  -> CDN URL: ${urlData.publicUrl}`);
    }
  }

  console.log('\n--- Step 2: Preparing Product Records ---');
  const productsFile = path.join(process.cwd(), 'src', 'data', 'products.json');
  const rawData = JSON.parse(fs.readFileSync(productsFile, 'utf-8'));

  const mappedProducts = rawData.map((p) => {
    const cdnImage = uploadedUrls[p.image] || p.image;
    const cdnGallery = (p.galleryImages || []).map((img) => uploadedUrls[img] || img);

    return {
      id: p.id,
      code: p.code,
      name: p.name,
      subtitle: p.subtitle,
      category: p.category,
      category_name: p.categoryName,
      original_price: p.originalPrice,
      discounted_price: p.discountedPrice,
      discount_percent: p.discountPercent,
      rating: p.rating || 5.0,
      review_count: p.reviewCount || 0,
      sizes: p.sizes || ['2.4', '2.6', '2.8'],
      image: cdnImage,
      gallery_images: cdnGallery,
      description: p.description,
      artisan_story: p.artisanStory,
      specifications: p.specifications,
      stock_status: p.stockStatus || 'in_stock',
      is_best_seller: !!p.isBestSeller,
      is_new_arrival: !!p.isNewArrival,
      is_featured: !!p.isFeatured,
      accent_color: p.accentColor || '#831B2C',
    };
  });

  console.log(`Mapped ${mappedProducts.length} products to PostgreSQL schema.`);

  console.log('\n--- Step 3: Upserting Products into PostgreSQL ---');
  const { data: insertData, error: insertError } = await supabase
    .from('products')
    .upsert(mappedProducts, { onConflict: 'id' })
    .select();

  if (insertError) {
    if (insertError.code === 'PGRST205' || insertError.message.includes('schema cache')) {
      console.error('\n[ACTION REQUIRED] Table "public.products" does not exist yet!');
      console.error('Please run the SQL script located at "supabase/schema.sql" in your Supabase Dashboard SQL Editor.');
      console.error('After running the SQL, run this script again: "node --env-file=.env.local scripts/migrate.mjs"');
    } else {
      console.error('Failed to upsert products:', insertError);
    }
    return false;
  }

  console.log(`Successfully migrated ${insertData?.length || mappedProducts.length} products to Supabase!`);
  return true;
}

runMigration();
