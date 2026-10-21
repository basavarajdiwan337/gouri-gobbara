import { NextRequest, NextResponse } from 'next/server';
import { Product } from '@/types';
import { isAdminAuthenticated } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { createClient as createServerSupabase } from '@/lib/supabase/server';
import { mapRowToProduct, mapProductToRow, ProductRow } from '@/lib/product-mapper';
import { PRODUCTS } from '@/data/products';
import fs from 'fs/promises';
import path from 'path';

const PRODUCTS_JSON_PATH = path.join(process.cwd(), 'src', 'data', 'products.json');

async function getLocalProducts(): Promise<Product[]> {
  try {
    const content = await fs.readFile(PRODUCTS_JSON_PATH, 'utf-8');
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {}
  return PRODUCTS;
}

async function saveLocalProducts(products: Product[]): Promise<void> {
  try {
    await fs.writeFile(PRODUCTS_JSON_PATH, JSON.stringify(products, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write products.json:', err);
  }
}

function hasSupabaseConfig(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)
  );
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const noCacheHeaders = {
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      Pragma: 'no-cache',
      Expires: '0',
    };

    // 1. Attempt to read from Supabase if configured
    if (hasSupabaseConfig()) {
      try {
        const supabase = await createServerSupabase();
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && Array.isArray(data) && data.length > 0) {
          const products = (data as unknown as ProductRow[]).map(mapRowToProduct);
          return NextResponse.json(
            { success: true, products, source: 'supabase' },
            { headers: noCacheHeaders }
          );
        }
      } catch {
        // Fallback to local file below
      }
    }

    // 2. Resilient local file fallback
    const products = await getLocalProducts();
    return NextResponse.json(
      { success: true, products, source: 'local-file' },
      { headers: noCacheHeaders }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    // 1. Strict Server-Side PIN Authentication Check
    const isAuthed = await isAdminAuthenticated();
    if (!isAuthed) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Admin PIN session required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { action, product, id } = body;

    // Handle Delete via POST
    if (action === 'delete') {
      const targetId = id || product?.id;
      if (!targetId) {
        return NextResponse.json({ success: false, error: 'Product ID required' }, { status: 400 });
      }

      if (hasSupabaseConfig()) {
        try {
          const adminSupabase = createAdminClient();
          await adminSupabase.from('products').delete().eq('id', targetId);
        } catch {}
      }

      const currentProducts = await getLocalProducts();
      const updated = currentProducts.filter((p) => p.id !== targetId);
      await saveLocalProducts(updated);

      return NextResponse.json({ success: true, products: updated });
    }

    if (!product || !product.name || !product.code) {
      return NextResponse.json(
        { success: false, error: 'Product name and code are required' },
        { status: 400 }
      );
    }

    const targetProduct: Product = {
      ...product,
      id: product.id || `gg-${Date.now()}`,
    };

    // Try Supabase if configured
    if (hasSupabaseConfig()) {
      try {
        const adminSupabase = createAdminClient();
        const row = mapProductToRow(targetProduct);
        await adminSupabase.from('products').upsert(row, { onConflict: 'id' });
      } catch (err) {
        console.warn('Supabase upsert warning, persisting locally:', err);
      }
    }

    // Always update local file
    const currentProducts = await getLocalProducts();
    const existingIndex = currentProducts.findIndex((p) => p.id === targetProduct.id);
    let updatedProducts: Product[];
    if (existingIndex >= 0) {
      updatedProducts = [...currentProducts];
      updatedProducts[existingIndex] = {
        ...currentProducts[existingIndex],
        ...targetProduct,
      };
    } else {
      updatedProducts = [targetProduct, ...currentProducts];
    }

    await saveLocalProducts(updatedProducts);

    return NextResponse.json({ success: true, products: updatedProducts });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const isAuthed = await isAdminAuthenticated();
    if (!isAuthed) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Admin PIN session required' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID required' }, { status: 400 });
    }

    if (hasSupabaseConfig()) {
      try {
        const adminSupabase = createAdminClient();
        await adminSupabase.from('products').delete().eq('id', id);
      } catch {}
    }

    const currentProducts = await getLocalProducts();
    const updated = currentProducts.filter((p) => p.id !== id);
    await saveLocalProducts(updated);

    return NextResponse.json({ success: true, products: updated });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
