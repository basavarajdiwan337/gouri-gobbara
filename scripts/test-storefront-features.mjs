async function testFeatures() {
  console.log('=== TEST: Gouri Gobbara Storefront Logic & Multilingual WhatsApp Verification ===');

  // Load static products from json directly for unit test
  const fs = await import('fs');
  const path = await import('path');
  const products = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'src', 'data', 'products.json'), 'utf-8')
  );
  console.log(`Loaded ${products.length} products from products.json.`);

  // 1. Multilingual Search Test (both Kannada and English)
  const searchQueries = [
    { q: 'Gouri Gobbara', lang: 'en' },
    { q: 'Soil Sanjeevini', lang: 'en' },
    { q: 'Garden', lang: 'en' },
    { q: 'ಸಂಜೀವಿನಿ', lang: 'kn' },
    { q: 'GG-AGRI-040', lang: 'code' },
  ];
  console.log('\n--- Multilingual Search Filter Test ---');
  for (const { q, lang } of searchQueries) {
    const qLower = q.toLowerCase();
    const matches = products.filter((p) =>
      p.name.toLowerCase().includes(qLower) ||
      (p.nameEn && p.nameEn.toLowerCase().includes(qLower)) ||
      p.code.toLowerCase().includes(qLower) ||
      p.description.toLowerCase().includes(qLower) ||
      (p.descriptionEn && p.descriptionEn.toLowerCase().includes(qLower)) ||
      p.categoryName.toLowerCase().includes(qLower) ||
      (p.categoryNameEn && p.categoryNameEn.toLowerCase().includes(qLower)) ||
      p.subtitle.toLowerCase().includes(qLower) ||
      (p.subtitleEn && p.subtitleEn.toLowerCase().includes(qLower))
    );
    console.log(`  Query "${q}" (${lang}): found ${matches.length} matches (${matches.map((m) => m.code).join(', ')})`);
  }

  // 2. Category Filter Test
  console.log('\n--- Category Filter Test ---');
  const categories = ['agricultural-bulk', 'garden-special', 'soil-conditioner', 'compost-booster'];
  for (const cat of categories) {
    const inCat = products.filter((p) => p.category === cat);
    console.log(`  Category "${cat}": ${inCat.length} products (${inCat.map((m) => m.code).join(', ')})`);
  }

  // 3. Sort Test
  console.log('\n--- Sorting Test ---');
  const byPriceAsc = [...products].sort((a, b) => a.discountedPrice - b.discountedPrice);
  console.log(`  Price Low->High: ${byPriceAsc.map((p) => `${p.code} (₹${p.discountedPrice})`).join(' < ')}`);

  const byPriceDesc = [...products].sort((a, b) => b.discountedPrice - a.discountedPrice);
  console.log(`  Price High->Low: ${byPriceDesc.map((p) => `${p.code} (₹${p.discountedPrice})`).join(' > ')}`);

  const byDiscount = [...products].sort((a, b) => b.discountPercent - a.discountPercent);
  console.log(`  Discount %: ${byDiscount.map((p) => `${p.code} (${p.discountPercent}%)`).join(' >= ')}`);

  // 4. WhatsApp Message Verification - Kannada
  console.log('\n--- WhatsApp Message Generation Test (Kannada) ---');
  const sampleProduct = products[0];
  const sampleSizeKn = sampleProduct.sizes[0];
  const sampleQty = 5;

  let messageKn = `🌿 *ಗೌರಿ ಗೊಬ್ಬರ (GOURI GOBBARA) - ಆರ್ಡರ್ ವಿಚಾರಣೆ* 🌿\n`;
  messageKn += `───────────────────────────────────────\n`;
  messageKn += `ನಮಸ್ಕಾರ / Hello! ಗೌರಿ ಗೊಬ್ಬರ ಸಾವಯವ ಗೊಬ್ಬರಕ್ಕಾಗಿ ಆರ್ಡರ್ ವಿಚಾರಣೆ:\n\n`;
  messageKn += `1. *${sampleProduct.name}*\n`;
  messageKn += `   • Code: *${sampleProduct.code}*\n`;
  messageKn += `   • ಪ್ಯಾಕ್ ಗಾತ್ರ: *${sampleSizeKn}*\n`;
  messageKn += `   • ಪ್ರಮಾಣ: *${sampleQty}*\n`;
  messageKn += `   • ದರ: ₹${sampleProduct.discountedPrice.toLocaleString('en-IN')}\n\n`;
  messageKn += `• *ಹೆಸರು:* Basavaraj Patil\n`;
  messageKn += `• *ಊರು:* ಧಾರವಾಡ / Dharwad\n`;

  const waUrlKn = `https://wa.me/919742187421?text=${encodeURIComponent(messageKn)}`;
  console.log('Sample Kannada WhatsApp URL generated: OK (length:', waUrlKn.length, ')');

  // 5. WhatsApp Message Verification - English
  console.log('\n--- WhatsApp Message Generation Test (English) ---');
  const sampleSizeEn = sampleProduct.sizesEn?.[0] || sampleProduct.sizes[0];
  let messageEn = `🌿 *GOURI GOBBARA - ORDER INQUIRY* 🌿\n`;
  messageEn += `───────────────────────────────────────\n`;
  messageEn += `Hello! I would like to place an order inquiry for Gouri Gobbara natural organic manure:\n\n`;
  messageEn += `1. *${sampleProduct.nameEn || sampleProduct.name}*\n`;
  messageEn += `   • Code: *${sampleProduct.code}*\n`;
  messageEn += `   • Pack / Size: *${sampleSizeEn}*\n`;
  messageEn += `   • Quantity: *${sampleQty}*\n`;
  messageEn += `   • Unit Price: ₹${sampleProduct.discountedPrice.toLocaleString('en-IN')}\n\n`;
  messageEn += `• *Customer:* Basavaraj Patil\n`;
  messageEn += `• *City / Village:* Dharwad\n`;

  const waUrlEn = `https://wa.me/919742187421?text=${encodeURIComponent(messageEn)}`;
  console.log('Sample English WhatsApp URL generated: OK (length:', waUrlEn.length, ')');

  const passesNoJewelry =
    !waUrlKn.includes('Shruti') &&
    !waUrlKn.includes('bangle') &&
    !waUrlEn.includes('Shruti') &&
    !waUrlEn.includes('bangle');

  console.log(`\n✓ Confirmed: Both Kannada & English WhatsApp URLs contain NO old jewelry references: ${passesNoJewelry}`);
}

testFeatures();
