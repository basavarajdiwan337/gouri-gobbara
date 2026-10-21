async function verifyStorefront() {
  console.log('=== Gouri Gobbara Storefront Verification ===');

  try {
    const res = await fetch('http://localhost:3000/api/products');
    const data = await res.json();
    console.log('/api/products response:');
    console.log(`  Success: ${data.success}`);
    console.log(`  Data Source: ${data.source}`);
    console.log(`  Product count: ${data.products?.length}`);
    console.log(`  First product: ${data.products?.[0]?.name}`);
    console.log(`  Category: ${data.products?.[0]?.category}`);

    if (data.success && data.products?.length > 0) {
      console.log('✓ Confirmed: API returned Gouri Gobbara products successfully!');
    }
  } catch (err) {
    console.error('Failed to fetch /api/products:', err.message);
  }
}

verifyStorefront();
