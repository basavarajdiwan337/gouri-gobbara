import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import fs from 'fs/promises';
import path from 'path';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function hasSupabaseConfig(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)
  );
}

export async function POST(request: NextRequest) {
  try {
    // 1. Strict Server-Side Authentication Check
    const isAuthed = await isAdminAuthenticated();
    if (!isAuthed) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Admin PIN session required' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: 'No image file uploaded' }, { status: 400 });
    }

    // 2. File size and MIME type validation
    if (!file.type.startsWith('image/') || !ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Uploaded file must be a JPG, PNG, or WebP image' },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: 'Image file size must be less than 5MB' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 3. Clean and sanitize filename without filesystem dependencies
    const originalName = file.name || 'image';
    const lastDotIndex = originalName.lastIndexOf('.');
    const rawExt = lastDotIndex !== -1 ? originalName.slice(lastDotIndex).toLowerCase() : '';
    const validExts = ['.jpg', '.jpeg', '.png', '.webp'];
    const ext = validExts.includes(rawExt)
      ? rawExt
      : file.type === 'image/png'
      ? '.png'
      : file.type === 'image/webp'
      ? '.webp'
      : '.jpg';

    const rawBase = lastDotIndex !== -1 ? originalName.slice(0, lastDotIndex) : originalName;
    const safeBase = rawBase.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 50) || 'product';
    const safeName = `${Date.now()}_${safeBase}${ext}`;

    // 4. Upload to Supabase Storage Bucket if configured
    if (hasSupabaseConfig()) {
      try {
        const adminSupabase = createAdminClient();
        const { error: uploadError } = await adminSupabase.storage
          .from('product-images')
          .upload(safeName, buffer, {
            contentType: file.type,
            upsert: true,
          });

        if (!uploadError) {
          const { data: urlData } = adminSupabase.storage
            .from('product-images')
            .getPublicUrl(safeName);

          return NextResponse.json({
            success: true,
            url: urlData.publicUrl,
            fileName: safeName,
            storage: 'supabase',
          });
        }
        console.warn('Supabase storage upload error, falling back to local storage:', uploadError);
      } catch (err) {
        console.warn('Supabase client error, falling back to local storage:', err);
      }
    }

    // 5. Local file storage fallback
    try {
      const uploadDir = path.join(process.cwd(), 'public', 'images', 'products');
      await fs.mkdir(uploadDir, { recursive: true });
      const targetFilePath = path.join(uploadDir, safeName);
      await fs.writeFile(targetFilePath, buffer);

      return NextResponse.json({
        success: true,
        url: `/images/products/${safeName}`,
        fileName: safeName,
        storage: 'local-file',
      });
    } catch (fsErr) {
      console.warn('Filesystem write failed, falling back to Data URL:', fsErr);
      // In serverless / read-only filesystem environments, fallback to Data URL
      const base64Data = buffer.toString('base64');
      const dataUrl = `data:${file.type};base64,${base64Data}`;

      return NextResponse.json({
        success: true,
        url: dataUrl,
        fileName: safeName,
        storage: 'data-url',
      });
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Upload failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

