async function testAuth() {
  console.log('=== TEST 6: Admin Authentication & Route Protection Security Test ===');

  const BASE_URL = 'http://localhost:3000';

  // 1. Unauthorized POST /api/products
  console.log('\n--- 1. Testing Unauthorized Product Write ---');
  const unauthWriteRes = await fetch(`${BASE_URL}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ product: { name: 'Hacker Item', code: 'HACK-999' } }),
  });
  const unauthWriteData = await unauthWriteRes.json();
  console.log(`  POST /api/products status: ${unauthWriteRes.status} (Expected: 401)`);
  console.log(`  Response message: "${unauthWriteData.error}"`);
  console.log(`  Protected: ${unauthWriteRes.status === 401 ? '✓ YES' : '✗ NO'}`);

  // 2. Unauthorized DELETE /api/products
  console.log('\n--- 2. Testing Unauthorized Product Delete ---');
  const unauthDelRes = await fetch(`${BASE_URL}/api/products?id=gg-farm-40kg`, {
    method: 'DELETE',
  });
  const unauthDelData = await unauthDelRes.json();
  console.log(`  DELETE /api/products status: ${unauthDelRes.status} (Expected: 401)`);
  console.log(`  Response message: "${unauthDelData.error}"`);
  console.log(`  Protected: ${unauthDelRes.status === 401 ? '✓ YES' : '✗ NO'}`);

  // 3. Unauthorized POST /api/upload
  console.log('\n--- 3. Testing Unauthorized Image Upload ---');
  const unauthUpRes = await fetch(`${BASE_URL}/api/upload`, {
    method: 'POST',
  });
  const unauthUpData = await unauthUpRes.json();
  console.log(`  POST /api/upload status: ${unauthUpRes.status} (Expected: 401)`);
  console.log(`  Response message: "${unauthUpData.error}"`);
  console.log(`  Protected: ${unauthUpRes.status === 401 ? '✓ YES' : '✗ NO'}`);

  // 4. Incorrect PIN Login
  console.log('\n--- 4. Testing Incorrect PIN Login ---');
  const wrongPinRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin: '0000' }),
  });
  const wrongPinData = await wrongPinRes.json();
  console.log(`  POST /api/auth/login (PIN '0000') status: ${wrongPinRes.status} (Expected: 401)`);
  console.log(`  Response: "${wrongPinData.error}"`);

  // 5. Correct PIN Login
  console.log('\n--- 5. Testing Correct PIN Login ---');
  const validPin = process.env.ADMIN_PIN || '7890';
  const correctPinRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin: validPin }),
  });
  const correctPinData = await correctPinRes.json();
  const setCookieHeader = correctPinRes.headers.get('set-cookie');
  console.log(`  POST /api/auth/login (PIN '9535') status: ${correctPinRes.status} (Expected: 200)`);
  console.log(`  Response: "${correctPinData.message}"`);
  console.log(`  Set-Cookie Present: ${!!setCookieHeader}`);
  console.log(`  Cookie Attributes: ${setCookieHeader ? setCookieHeader.split(';').slice(0, 4).join('; ') : 'none'}`);

  const cookieVal = setCookieHeader ? setCookieHeader.split(';')[0] : '';

  // 6. Check Auth Status with Cookie
  console.log('\n--- 6. Verifying Authenticated Session ---');
  const statusRes = await fetch(`${BASE_URL}/api/auth/status`, {
    headers: { Cookie: cookieVal },
  });
  const statusData = await statusRes.json();
  console.log(`  GET /api/auth/status with session: authenticated = ${statusData.authenticated} (Expected: true)`);

  // 7. Logout
  console.log('\n--- 7. Testing Logout ---');
  const logoutRes = await fetch(`${BASE_URL}/api/auth/logout`, {
    method: 'POST',
    headers: { Cookie: cookieVal },
  });
  await logoutRes.json();
  const logoutCookieHeader = logoutRes.headers.get('set-cookie');
  console.log(`  POST /api/auth/logout status: ${logoutRes.status}`);
  console.log(`  Logout Cookie Header: ${logoutCookieHeader}`);

  // 8. Verify Unauthenticated Status After Logout
  const postLogoutStatusRes = await fetch(`${BASE_URL}/api/auth/status`);
  const postLogoutStatusData = await postLogoutStatusRes.json();
  console.log(`  GET /api/auth/status after logout: authenticated = ${postLogoutStatusData.authenticated} (Expected: false)`);
}

testAuth();
