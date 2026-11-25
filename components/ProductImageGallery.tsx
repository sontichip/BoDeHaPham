"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types";
import { getAssetUrl } from "@/lib/utils";

interface ProductImageGalleryProps {
  product: Product;
}

export function ProductImageGallery({ product }: ProductImageGalleryProps) {
  const images =
    product.imageUrls.length > 0
      ? product.imageUrls
      : ["/images/products/la-bo-de-van-su-binh-an.jpg"];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft" && images.length > 1) {
        setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      }
      if (e.key === "ArrowRight" && images.length > 1) {
        setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, images.length]);

  const activeUrl = getAssetUrl(images[activeIndex]);

  return (
    <div className="space-y-4">
      {/* Ảnh chính */}
      <div
        onClick={() => setLightboxOpen(true)}
        className="group relative aspect-[4/5] bg-stone-100 rounded-xl overflow-hidden border border-stone-200/70 shadow-sm cursor-zoom-in"
      >
        <Image
          src={activeUrl}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Nhãn giảm giá */}
        {product.original_price && (
          <div className="absolute top-4 left-4 z-10">
            <span className="text-xs font-semibold tracking-wide uppercase px-3 py-1.5 bg-red-500 text-white rounded-md shadow-sm">
              Giảm Giá
            </span>
          </div>
        )}

        {/* Nút phóng to */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(true);
          }}
          className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 px-3 py-2 bg-white/90 hover:bg-white text-stone-800 text-xs font-medium rounded-lg shadow-md border border-stone-200/70 transition-all cursor-pointer"
          aria-label="Phóng to ảnh"
        >
          <ZoomIn className="w-4 h-4" />
          <span>Phóng to</span>
        </button>
      </div>

      {/* Dải ảnh nhỏ (Thumbnails) */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((url, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`${url}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative aspect-square bg-stone-100 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  isSelected
                    ? "border-accent ring-2 ring-accent/20"
                    : "border-stone-200/70 opacity-75 hover:opacity-100 hover:border-stone-400"
                }`}
                aria-label={`Xem ảnh ${idx + 1}`}
              >
                <Image
                  src={getAssetUrl(url)}
                  alt={`${product.name} - ảnh ${idx + 1}`}
                  fill
                  sizes="(max-width: 1024px) 25vw, 12vw"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Phóng to */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer z-20"
            aria-label="Đóng ảnh phóng to"
          >
            <X className="w-6 h-6" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer z-20"
                aria-label="Ảnh trước"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer z-20"
                aria-label="Ảnh tiếp theo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-3xl aspect-[4/5] max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeUrl}
              alt={product.name}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-white/80 bg-black/50 px-3 py-1 rounded-full">
            {activeIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </div>
  );
}
