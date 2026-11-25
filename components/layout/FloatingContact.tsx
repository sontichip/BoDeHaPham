"use client";

import React, { useEffect, useState } from "react";
import { Phone, ArrowUp } from "lucide-react";
import { SHOP_CONTACT } from "@/lib/order-webhook";

export function FloatingContact() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    let lastVisible = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const visible = window.scrollY > 400;
          if (visible !== lastVisible) {
            lastVisible = visible;
            setShowTop(visible);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      {/* Nút cuộn lên đầu trang */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Lên đầu trang"
          title="Lên đầu trang"
          className="w-11 h-11 rounded-full bg-white text-stone-700 hover:text-accent border border-stone-200 shadow-lg flex items-center justify-center transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Nút Chat Zalo */}
      <a
        href={SHOP_CONTACT.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Zalo tư vấn"
        title={`Chat Zalo: ${SHOP_CONTACT.hotlineDisplay}`}
        className="group relative w-12 h-12 rounded-full bg-[#0068FF] hover:bg-[#0054cc] text-white shadow-lg flex items-center justify-center font-bold text-sm transition-transform hover:scale-105"
      >
        <span>Zalo</span>
        <span className="pointer-events-none absolute right-14 whitespace-nowrap bg-stone-900 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-md hidden sm:block">
          Chat Zalo: {SHOP_CONTACT.hotlineDisplay}
        </span>
      </a>

      {/* Nút Gọi Hotline */}
      <a
        href={SHOP_CONTACT.hotlineTel}
        aria-label="Gọi Hotline"
        title={`Gọi ngay: ${SHOP_CONTACT.hotlineDisplay}`}
        className="group relative w-12 h-12 rounded-full bg-accent hover:bg-accent-dark text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
      >
        <span className="absolute inset-0 rounded-full bg-accent/40 animate-ping pointer-events-none" />
        <Phone className="w-5 h-5 relative z-10" />
        <span className="pointer-events-none absolute right-14 whitespace-nowrap bg-stone-900 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-md hidden sm:block">
          Gọi ngay: {SHOP_CONTACT.hotlineDisplay}
        </span>
      </a>
    </div>
  );
}
