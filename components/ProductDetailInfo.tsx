"use client";

import React, { useEffect } from "react";
import { Star } from "lucide-react";
import type { Product } from "@/types";
import { CATEGORY_LABELS } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useProductsStore } from "@/store/products";
import { ProductActions } from "./ProductActions";

interface ProductDetailInfoProps {
  initialProduct: Product;
}

export function ProductDetailInfo({ initialProduct }: ProductDetailInfoProps) {
  const storeProducts = useProductsStore((s) => s.products);
  const isSynced = useProductsStore((s) => s.isSynced);
  const syncFromSheet = useProductsStore((s) => s.syncFromSheet);

  useEffect(() => {
    syncFromSheet();
  }, [syncFromSheet]);

  const product = isSynced
    ? storeProducts.find((p) => p.id === initialProduct.id) ?? initialProduct
    : initialProduct;

  return (
    <div className="lg:sticky lg:top-28 lg:self-start space-y-6">
      <div className="space-y-3">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent">
          {CATEGORY_LABELS[product.category]}
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900 leading-tight">
          {product.name}
        </h1>

        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <span className="text-sm text-stone-500">(5.0 • Đánh giá cao)</span>
        </div>
      </div>

      <div className="flex items-baseline gap-4 py-4 border-y border-stone-200/60">
        <span className="text-2xl sm:text-3xl font-semibold text-accent">
          {formatPrice(product.price)}
        </span>
        {product.original_price && (
          <span className="text-base text-stone-400 line-through">
            {formatPrice(product.original_price)}
          </span>
        )}
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        {product.description}
      </p>

      <p className="text-sm font-medium">
        Tình trạng:
        <span
          className={
            product.stock > 0 ? "text-green-600 ml-2" : "text-red-600 ml-2"
          }
        >
          {product.stock > 0 ? `Còn ${product.stock} sản phẩm` : "Hết hàng"}
        </span>
      </p>

      {/* Nút hành động */}
      <div className="pt-2">
        <ProductActions product={product} />
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-2 gap-4 pt-6 mt-6 border-t border-stone-200/60 text-sm text-stone-600">
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-stone-900">
            📦 Giao hàng toàn quốc
          </span>
          <span className="text-xs">Nhận hàng trong 2-5 ngày</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-stone-900">
            🛡️ Bảo hành 5 năm
          </span>
          <span className="text-xs">Đổi mới nếu lỗi kỹ thuật</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-stone-900">
            ✨ Chế tác thủ công
          </span>
          <span className="text-xs">Bởi nghệ nhân lành nghề</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-stone-900">
            💳 Kiểm hàng trước khi trả
          </span>
          <span className="text-xs">Thanh toán COD an toàn</span>
        </div>
      </div>
    </div>
  );
}
