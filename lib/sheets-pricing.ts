import type { Product } from '@/types';

export const PRODUCTS_SHEET_ID =
  process.env.NEXT_PUBLIC_PRODUCTS_SHEET_ID ||
  '1w4uhw1H9-dcjdw7ewq1SoDjgDesp2g9Bz5Ub4VOvOJs';

export const PRODUCTS_SHEET_URL = `https://docs.google.com/spreadsheets/d/${PRODUCTS_SHEET_ID}`;

interface GvizCell {
  v?: string | number | null;
  f?: string;
}

interface GvizRow {
  c?: (GvizCell | null)[];
}

function parseSheetNumber(cell: GvizCell | null | undefined): number | undefined {
  if (!cell || cell.v === null || cell.v === undefined || cell.v === '') {
    return undefined;
  }
  if (typeof cell.v === 'number') {
    return Number.isFinite(cell.v) ? Math.round(cell.v) : undefined;
  }
  const digits = String(cell.v).replace(/[^\d]/g, '');
  if (!digits) return undefined;
  const num = Number(digits);
  return Number.isFinite(num) ? num : undefined;
}

function parseSheetString(cell: GvizCell | null | undefined): string {
  if (!cell || cell.v === null || cell.v === undefined) return '';
  return String(cell.v).trim();
}

export interface SheetProductPatch {
  id?: number;
  slug?: string;
  name?: string;
  price?: number;
  original_price?: number;
  stock?: number;
}

/**
 * Tải bảng giá trực tiếp từ Google Sheets (gviz JSON API) để cập nhật giá/tồn kho
 * theo thời gian thực mà không cần build lại GitHub Pages.
 */
export async function fetchSheetPricing(): Promise<SheetProductPatch[] | null> {
  if (!PRODUCTS_SHEET_ID) return null;

  const url = `https://docs.google.com/spreadsheets/d/${PRODUCTS_SHEET_ID}/gviz/tq?tqx=out:json&_=${Date.now()}`;

  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;

    const text = await res.text();
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start === -1 || end === -1) return null;

    const json = JSON.parse(text.slice(start, end + 1));
    const rows: GvizRow[] = json?.table?.rows || [];
    if (!Array.isArray(rows) || rows.length === 0) return null;

    // Cột theo thứ tự trong Sheet:
    // 0: ID | 1: Slug | 2: Ảnh xem trước | 3: Tên sản phẩm | 4: Danh mục | 5: Giá bán | 6: Giá gốc | 7: Tồn kho
    const patches: SheetProductPatch[] = [];
    for (const row of rows) {
      const cells = row.c || [];
      const id = parseSheetNumber(cells[0]);
      const slug = parseSheetString(cells[1]);
      if (!id && !slug) continue;

      const name = parseSheetString(cells[3]);
      const price = parseSheetNumber(cells[5]);
      const original_price = parseSheetNumber(cells[6]);
      const stock = parseSheetNumber(cells[7]);

      patches.push({
        id,
        slug: slug || undefined,
        name: name || undefined,
        price,
        original_price,
        stock,
      });
    }

    return patches;
  } catch {
    return null;
  }
}

export function applySheetPatches(
  baseProducts: Product[],
  patches: SheetProductPatch[]
): Product[] {
  const byId = new Map<number, SheetProductPatch>();
  const bySlug = new Map<string, SheetProductPatch>();

  for (const p of patches) {
    if (p.id !== undefined) byId.set(p.id, p);
    if (p.slug) bySlug.set(p.slug, p);
  }

  return baseProducts.map((prod) => {
    const patch = byId.get(prod.id) ?? bySlug.get(prod.slug);
    if (!patch) return prod;

    return {
      ...prod,
      name: patch.name ?? prod.name,
      price: patch.price !== undefined ? patch.price : prod.price,
      original_price:
        patch.original_price !== undefined && patch.original_price > 0
          ? patch.original_price
          : undefined,
      stock: patch.stock !== undefined ? patch.stock : prod.stock,
    };
  });
}
