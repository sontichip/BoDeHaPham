"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Search, X, ArrowUpDown } from "lucide-react";
import type { Product } from "@/types";
import { CategoryFilter } from "./CategoryFilter";
import { ProductGrid } from "./ProductGrid";
import { useProductsStore } from "@/store/products";

type SortOption = "default" | "price-asc" | "price-desc" | "discount";

function normalizeVietnamese(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

export function GallerySection({ products: initialProducts }: { products: Product[] }) {
  const storeProducts = useProductsStore((s) => s.products);
  const isSynced = useProductsStore((s) => s.isSynced);
  const syncFromSheet = useProductsStore((s) => s.syncFromSheet);
  const products = isSynced ? storeProducts : initialProducts;

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("default");

  // Đọc category từ URL & đồng bộ bảng giá mới nhất từ Google Sheets
  useEffect(() => {
    syncFromSheet();
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const cat = urlParams.get("category");
      if (cat) {
        setActiveCategory(cat);
      }
    }
  }, [syncFromSheet]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (cat === "all") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", cat);
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  const filtered = useMemo(() => {
    let list =
      activeCategory === "all"
        ? products
        : products.filter((p) => p.category === activeCategory);

    if (searchQuery.trim()) {
      const normalizedQuery = normalizeVietnamese(searchQuery);
      list = list.filter(
        (p) =>
          normalizeVietnamese(p.name).includes(normalizedQuery) ||
          normalizeVietnamese(p.description).includes(normalizedQuery)
      );
    }

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "discount") {
      list = [...list].sort((a, b) => {
        const discA = a.original_price ? a.original_price - a.price : 0;
        const discB = b.original_price ? b.original_price - b.price : 0;
        return discB - discA;
      });
    }

    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  const hasFilters =
    activeCategory !== "all" || searchQuery.trim() !== "" || sortBy !== "default";

  const resetFilters = () => {
    handleCategoryChange("all");
    setSearchQuery("");
    setSortBy("default");
  };

  return (
    <div className="space-y-8">
      {/* Thanh công cụ: Danh mục + Tìm kiếm & Sắp xếp */}
      <div className="space-y-4">
        <CategoryFilter
          active={activeCategory}
          onChange={handleCategoryChange}
        />

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Ô tìm kiếm */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tác phẩm (VD: Quan Âm, Chữ Cha, Treo xe...)"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-stone-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
                aria-label="Xóa từ khóa"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Đếm kết quả & Sắp xếp */}
          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="text-xs text-stone-500 whitespace-nowrap">
              Hiển thị <strong className="text-stone-800">{filtered.length}</strong>{" "}
              tác phẩm
            </span>

            <div className="relative flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 text-stone-400 absolute left-3 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sắp xếp sản phẩm"
                className="pl-8 pr-8 py-2.5 text-xs font-medium text-stone-700 bg-white border border-stone-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent cursor-pointer"
              >
                <option value="default">Sắp xếp: Mặc định</option>
                <option value="price-asc">Giá: Thấp đến Cao</option>
                <option value="price-desc">Giá: Cao đến Thấp</option>
                <option value="discount">Ưu đãi giảm giá nhiều</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-stone-200/60 p-8 space-y-3">
          <p className="text-sm text-stone-600 font-medium">
            Không tìm thấy tác phẩm nào phù hợp với bộ lọc hiện tại.
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2 text-xs font-semibold bg-accent text-white rounded-lg hover:bg-accent-dark transition-colors cursor-pointer"
            >
              Xem lại tất cả tác phẩm
            </button>
          )}
        </div>
      ) : (
        <ProductGrid products={filtered} />
      )}
    </div>
  );
}
