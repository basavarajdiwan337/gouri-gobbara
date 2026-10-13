import { NextRequest, NextResponse } from 'next/server';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import { Product } from '@/types';

const PRODUCTS_FILE = path.join(process.cwd(), 'src', 'data', 'products.json');

async function getStoredProducts(): Promise<Product[]> {
  try {
    const data = await readFile(PRODUCTS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveStoredProducts(products: Product[]): Promise<void> {
  await writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf-8');
}

export async function GET() {
  try {
    const products = await getStoredProducts();
    return NextResponse.json({ success: true, products });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, product, id } = body;

    const products = await getStoredProducts();

    if (action === 'delete' || request.method === 'DELETE') {
      const targetId = id || product?.id;
      if (!targetId) {
        return NextResponse.json({ success: false, error: 'Product ID required' }, { status: 400 });
      }
      const updated = products.filter((p) => p.id !== targetId);
      await saveStoredProducts(updated);
      return NextResponse.json({ success: true, products: updated });
    }

    if (!product || !product.name || !product.code) {
      return NextResponse.json(
        { success: false, error: 'Product name and code are required' },
        { status: 400 }
      );
    }

    // Check if updating existing or adding new
    const existingIndex = products.findIndex((p) => p.id === product.id);
    if (existingIndex >= 0) {
      products[existingIndex] = { ...products[existingIndex], ...product };
    } else {
      // Ensure unique ID
      const newProduct: Product = {
        ...product,
        id: product.id || `jb-${Date.now()}`,
      };
      products.unshift(newProduct);
    }

    await saveStoredProducts(products);
    return NextResponse.json({ success: true, products });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID required' }, { status: 400 });
    }

    const products = await getStoredProducts();
    const updated = products.filter((p) => p.id !== id);
    await saveStoredProducts(updated);
    return NextResponse.json({ success: true, products: updated });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
