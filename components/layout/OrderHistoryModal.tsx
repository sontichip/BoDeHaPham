"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  ClipboardList,
  Copy,
  Check,
  Trash2,
  ExternalLink,
  PackageCheck,
} from "lucide-react";
import { useOrderStore } from "@/store/orders";
import { formatPrice } from "@/lib/utils";
import { formatOrderMessage, SHOP_CONTACT } from "@/lib/order-webhook";

export function OrderHistoryModal() {
  const { orders, isHistoryOpen, setHistoryOpen, removeOrder } =
    useOrderStore();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    if (isHistoryOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isHistoryOpen]);

  useEffect(() => {
    if (!isHistoryOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHistoryOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isHistoryOpen, setHistoryOpen]);

  if (!isHistoryOpen) return null;

  const handleCopy = (code: string, text: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        navigator.clipboard.writeText(text);
      }
    } catch {
      // ignore
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-sm"
        onClick={() => setHistoryOpen(false)}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-8">
        <aside className="w-screen max-w-md bg-stone-50 shadow-2xl flex flex-col border-l border-stone-200 h-full">
          <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-stone-200">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-accent" />
              <h2 className="text-base font-bold tracking-wide text-stone-900 uppercase">
                Đơn hàng của tôi ({orders.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setHistoryOpen(false)}
              className="p-2 text-stone-400 hover:text-stone-900 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
            {orders.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center gap-3 py-16">
                <div className="w-16 h-16 rounded-full bg-stone-200/60 flex items-center justify-center text-stone-400">
                  <PackageCheck className="w-7 h-7" />
                </div>
                <p className="text-sm font-medium text-stone-800">
                  Bạn chưa có đơn hàng nào trên thiết bị này
                </p>
                <p className="text-xs text-stone-500 max-w-xs">
                  Khi bạn tạo đơn đặt hàng, mã đơn và chi tiết sẽ tự động được
                  lưu lại tại đây để tiện theo dõi.
                </p>
              </div>
            ) : (
              orders.map((order) => {
                const msg = formatOrderMessage(order);
                const dateStr = new Date(order.createdAt).toLocaleString(
                  "vi-VN",
                  {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }
                );

                return (
                  <div
                    key={order.code}
                    className="bg-white rounded-xl border border-stone-200 shadow-sm p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-100">
                      <div>
                        <span className="font-mono text-xs font-bold text-accent bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          #{order.code}
                        </span>
                        <p className="text-[11px] text-stone-400 mt-1">
                          {dateStr}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeOrder(order.code)}
                        className="p-1.5 text-stone-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                        aria-label="Xóa khỏi lịch sử"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-xs text-stone-600 space-y-1">
                      <p>
                        <strong className="text-stone-800">
                          {order.customer.name}
                        </strong>{" "}
                        • {order.customer.phone}
                      </p>
                      <p className="text-stone-500">{order.customer.address}</p>
                    </div>

                    <div className="space-y-1 text-xs text-stone-700 pt-1">
                      {order.items.map((it) => (
                        <div key={it.id} className="flex justify-between gap-2">
                          <span className="truncate">
                            {it.quantity}x {it.name}
                          </span>
                          <span className="font-medium flex-none">
                            {formatPrice(it.price * it.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-baseline pt-2 border-t border-stone-100 text-xs">
                      <span className="font-semibold text-stone-600">
                        Tổng thanh toán (COD)
                      </span>
                      <span className="text-sm font-bold text-accent">
                        {formatPrice(order.total)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleCopy(order.code, msg)}
                        className="flex-1 py-2 px-3 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedCode === order.code ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-green-600" />
                            <span className="text-green-600 font-semibold">
                              Đã chép
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Chép đơn</span>
                          </>
                        )}
                      </button>

                      <a
                        href={SHOP_CONTACT.zaloUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          handleCopy(order.code, msg);
                          setHistoryOpen(false);
                        }}
                        className="flex-1 py-2 px-3 bg-[#0068FF] hover:bg-[#0054cc] text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Nhắn Zalo</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
