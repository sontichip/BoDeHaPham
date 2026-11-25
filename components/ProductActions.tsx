"use client";

import React, { useState } from "react";
import { ShoppingCart, Check, MessageCircle, Zap } from "lucide-react";
import type { Product } from "@/types";
import { useCartStore } from "@/store/cart";

interface ProductActionsProps {
  product: Product;
}

export function ProductActions({ product }: ProductActionsProps) {
  const addItem = useCartStore((s) => s.addItem);
  const setIsOpen = useCartStore((s) => s.setIsOpen);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setIsOpen(true, "items");
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, qty);
    setIsOpen(true, "checkout");
  };

  return (
    <div className="space-y-4">
      {/* Quantity */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-stone-700">Số lượng</span>
        <div className="flex items-center border border-stone-200 rounded-md overflow-hidden bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-10 h-10 flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-50 transition-colors text-lg cursor-pointer"
            aria-label="Giảm số lượng"
          >
            −
          </button>
          <span className="w-12 h-10 flex items-center justify-center text-sm font-semibold text-stone-900 border-x border-stone-200 tabular-nums">
            {qty}
          </span>
          <button
            type="button"
            onClick={() =>
              setQty((q) => Math.max(1, Math.min(product.stock, q + 1)))
            }
            className="w-10 h-10 flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-50 transition-colors text-lg cursor-pointer"
            aria-label="Tăng số lượng"
          >
            +
          </button>
        </div>
      </div>

      {/* Action Buttons (Pure CSS transitions, zero framer-motion overhead) */}
      <div className="space-y-3 pt-2">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleBuyNow}
            disabled={product.stock <= 0}
            className="flex-1 py-3.5 bg-accent hover:bg-accent-dark active:scale-[0.98] text-white text-sm font-bold tracking-wide flex items-center justify-center gap-2 rounded-lg shadow-md transition-all disabled:bg-stone-200 disabled:text-stone-400 disabled:cursor-not-allowed disabled:shadow-none cursor-pointer"
          >
            <Zap className="w-4 h-4" />
            Đặt hàng ngay (COD)
          </button>

          <button
            type="button"
            onClick={handleAdd}
            disabled={product.stock <= 0}
            className={`flex-1 py-3.5 text-sm font-bold tracking-wide flex items-center justify-center gap-2 rounded-lg border-2 active:scale-[0.98] transition-all cursor-pointer ${
              added
                ? "bg-green-600 border-green-600 text-white"
                : "bg-white border-accent text-accent hover:bg-amber-50"
            } disabled:border-stone-200 disabled:bg-stone-100 disabled:text-stone-400 disabled:cursor-not-allowed`}
          >
            {added ? (
              <>
                <Check className="w-5 h-5" />
                Đã thêm vào giỏ
              </>
            ) : (
              <>
                <ShoppingCart className="w-5 h-5" />
                Thêm vào giỏ hàng
              </>
            )}
          </button>
        </div>

        <a
          href={`https://zalo.me/0915883318?text=${encodeURIComponent(
            `Tôi cần tư vấn thêm về sản phẩm: ${product.name}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-blue-500 text-blue-600 font-semibold text-sm rounded-lg hover:bg-blue-50 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Tư vấn nhanh qua Zalo (0915.883.318)
        </a>
      </div>
    </div>
  );
}
