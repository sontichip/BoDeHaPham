"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  Phone,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  MessageCircle,
  Truck,
  CheckCircle2,
  ClipboardList,
  Trash2,
} from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useOrderStore } from "@/store/orders";
import { formatPrice, getAssetUrl } from "@/lib/utils";
import {
  FREESHIP_THRESHOLD,
  SHOP_CONTACT,
  calculateShippingFee,
  formatOrderMessage,
  generateOrderCode,
  submitOrderToWebhook,
} from "@/lib/order-webhook";
import type { OrderRecord } from "@/types";

export function CartDrawer() {
  const {
    items,
    isOpen,
    step,
    setIsOpen,
    setStep,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCartStore();
  const totalItems = useCartStore((s) => s.totalItems());
  const subtotal = useCartStore((s) => s.subtotal());

  const addOrder = useOrderStore((s) => s.addOrder);
  const setHistoryOpen = useOrderStore((s) => s.setHistoryOpen);

  // Form đặt hàng COD
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Đơn vừa tạo xong
  const [createdOrder, setCreatedOrder] = useState<OrderRecord | null>(null);
  const [copied, setCopied] = useState(false);

  const shippingFee = calculateShippingFee(subtotal);
  const grandTotal = subtotal + shippingFee;
  const remainingForFreeship = Math.max(0, FREESHIP_THRESHOLD - subtotal);
  const freeshipProgress = Math.min(
    100,
    Math.round((subtotal / FREESHIP_THRESHOLD) * 100)
  );

  // Khóa cuộn trang nền khi mở giỏ hàng
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setCopied(false);
      setFormError("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Đóng bằng phím Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, setIsOpen]);

  const copyText = (text: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        navigator.clipboard.writeText(text);
      }
    } catch {
      // Ignore if clipboard blocked
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const buildQuickCartSummary = () => {
    const list = items
      .map(
        (it, idx) =>
          `${idx + 1}. ${it.name} (SL: ${it.quantity}) - ${formatPrice(
            it.price * it.quantity
          )}`
      )
      .join("\n");
    return `🌸 ĐẶT HÀNG BỒ ĐỀ HÀ PHẠM 🌸\n${list}\n👉 Tổng tạm tính: ${formatPrice(
      subtotal
    )}`;
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[\s.-]/g, "");
    const trimmedAddress = address.trim();

    if (!trimmedName) {
      setFormError("Vui lòng nhập họ và tên người nhận.");
      return;
    }
    if (!/^(0|\+84)[0-9]{8,10}$/.test(cleanedPhone)) {
      setFormError("Vui lòng nhập số điện thoại hợp lệ (10 số, bắt đầu bằng 0).");
      return;
    }
    if (trimmedAddress.length < 8) {
      setFormError("Vui lòng nhập địa chỉ nhận hàng chi tiết hơn.");
      return;
    }
    if (items.length === 0) {
      setFormError("Giỏ hàng của bạn đang trống.");
      return;
    }

    setSubmitting(true);

    const newOrder: OrderRecord = {
      code: generateOrderCode(),
      createdAt: new Date().toISOString(),
      items: items.map((it) => ({
        id: it.id,
        name: it.name,
        slug: it.slug,
        price: it.price,
        quantity: it.quantity,
        imageUrl: it.imageUrls[0],
      })),
      subtotal,
      shippingFee,
      total: grandTotal,
      customer: {
        name: trimmedName,
        phone: cleanedPhone,
        address: trimmedAddress,
        note: note.trim() || undefined,
      },
      syncedToSheet: false,
    };

    const synced = await submitOrderToWebhook(newOrder);
    newOrder.syncedToSheet = synced;

    addOrder(newOrder);
    setCreatedOrder(newOrder);
    clearCart();
    setSubmitting(false);
    setStep("success");
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleDirectContactWithCopy = (text: string) => {
    copyText(text);
    setIsOpen(false);
  };

  if (!isOpen) {
    return null;
  }

  const orderSummaryText = createdOrder
    ? formatOrderMessage(createdOrder)
    : buildQuickCartSummary();

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-sm transition-opacity duration-200"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-8">
        <aside className="w-screen max-w-md bg-stone-50 shadow-2xl flex flex-col border-l border-stone-200 h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-stone-200">
            <div className="flex items-center gap-2.5">
              {step === "checkout" && (
                <button
                  type="button"
                  onClick={() => setStep("items")}
                  className="p-1.5 -ml-2 text-stone-500 hover:text-stone-900 rounded-md hover:bg-stone-100 transition-colors cursor-pointer"
                  aria-label="Quay lại giỏ hàng"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <h2 className="text-base font-bold tracking-wide text-stone-900 uppercase">
                {step === "items" && `Giỏ hàng (${totalItems})`}
                {step === "checkout" && "Thông tin đặt hàng"}
                {step === "success" && "Đặt hàng thành công"}
              </h2>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="p-2 text-stone-400 hover:text-stone-900 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* ================= BƯỚC 1: DANH SÁCH GIỎ HÀNG ================= */}
          {step === "items" && (
            <>
              {/* Thanh tiến trình Freeship */}
              {items.length > 0 && (
                <div className="px-6 py-3 bg-amber-50/70 border-b border-amber-200/60">
                  <div className="flex items-center gap-2 text-xs font-medium text-stone-700 mb-1.5">
                    <Truck className="w-4 h-4 text-accent flex-none" />
                    {remainingForFreeship > 0 ? (
                      <span>
                        Mua thêm{" "}
                        <strong className="text-accent">
                          {formatPrice(remainingForFreeship)}
                        </strong>{" "}
                        để được <strong>Miễn phí vận chuyển</strong>
                      </span>
                    ) : (
                      <span className="text-green-700 font-semibold">
                        🎉 Đơn hàng đã được Miễn phí vận chuyển toàn quốc!
                      </span>
                    )}
                  </div>
                  <div className="w-full h-1.5 bg-amber-200/70 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 rounded-full ${
                        remainingForFreeship === 0
                          ? "bg-green-600"
                          : "bg-accent"
                      }`}
                      style={{ width: `${freeshipProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex-1 overflow-y-auto px-6 py-5">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-16">
                    <div className="w-16 h-16 rounded-full bg-stone-200/60 flex items-center justify-center text-stone-400">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-base font-medium text-stone-800">
                        Giỏ hàng đang trống
                      </p>
                      <p className="text-xs text-stone-500 max-w-xs mx-auto">
                        Hãy chọn những tác phẩm Lá Bồ Đề ưng ý để mang bình an
                        và tài lộc về nhà nhé!
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-2 px-6 py-2.5 bg-accent text-white text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-accent-dark transition-colors shadow-sm cursor-pointer"
                    >
                      Khám phá bộ sưu tập
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-3.5 p-3 bg-white rounded-xl border border-stone-200/70 shadow-sm"
                      >
                        <div className="relative w-20 h-24 rounded-lg overflow-hidden bg-stone-100 flex-none border border-stone-100">
                          <Image
                            src={getAssetUrl(item.imageUrls[0])}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/product/${item.slug}`}
                                prefetch={false}
                                onClick={handleClose}
                                className="text-sm font-medium text-stone-900 line-clamp-2 hover:text-accent transition-colors leading-snug"
                              >
                                {item.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                className="text-stone-400 hover:text-red-500 transition-colors flex-none p-1 cursor-pointer"
                                aria-label="Xóa sản phẩm"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <p className="text-sm font-bold text-accent mt-1">
                              {formatPrice(item.price)}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2.5">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, -1)}
                                className="w-7 h-7 bg-stone-100 border border-stone-200 rounded-md flex items-center justify-center text-stone-600 hover:bg-stone-200 transition-colors cursor-pointer"
                                aria-label="Giảm số lượng"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-sm font-semibold text-stone-900 tabular-nums w-6 text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, 1)}
                                className="w-7 h-7 bg-stone-100 border border-stone-200 rounded-md flex items-center justify-center text-stone-600 hover:bg-stone-200 transition-colors cursor-pointer"
                                aria-label="Tăng số lượng"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="text-xs font-semibold text-stone-500">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Bước 1 */}
              {items.length > 0 && (
                <div className="px-6 py-4 bg-white border-t border-stone-200 space-y-3">
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between text-stone-500">
                      <span>Tạm tính</span>
                      <span className="font-medium text-stone-800">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-500">
                      <span>Phí giao hàng</span>
                      <span
                        className={
                          shippingFee === 0
                            ? "font-semibold text-green-600"
                            : "font-medium text-stone-800"
                        }
                      >
                        {shippingFee === 0
                          ? "Miễn phí"
                          : formatPrice(shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline pt-2 border-t border-stone-100">
                      <span className="font-semibold text-stone-900">
                        Tổng cộng
                      </span>
                      <span className="text-xl font-bold text-accent">
                        {formatPrice(grandTotal)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep("checkout")}
                    className="w-full py-3.5 bg-accent hover:bg-accent-dark text-white text-sm font-bold tracking-wide uppercase rounded-lg shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Tạo đơn đặt hàng
                  </button>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full py-1.5 text-xs text-stone-500 hover:text-stone-800 transition-colors text-center cursor-pointer"
                  >
                    Tiếp tục chọn thêm tác phẩm
                  </button>
                </div>
              )}
            </>
          )}

          {/* ================= BƯỚC 2: FORM TẠO ĐƠN ONLINE (COD) ================= */}
          {step === "checkout" && (
            <form
              onSubmit={handleSubmitOrder}
              className="flex-1 flex flex-col min-h-0"
            >
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                <div className="p-3.5 bg-amber-50/80 border border-amber-200 rounded-xl flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-accent flex-none mt-0.5" />
                  <p className="text-xs text-stone-700 leading-relaxed">
                    <strong>Thanh toán khi nhận hàng (COD)</strong> — Không cần
                    thẻ ngân hàng. Quý khách kiểm tra đúng mẫu thủ công mới
                    thanh toán.
                  </p>
                </div>

                {/* Form Fields */}
                <div className="space-y-3.5 bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      Họ và tên người nhận <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="VD: Nguyễn Văn An"
                      className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-phone"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      Số điện thoại <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="VD: 0915883318"
                      className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-address"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      Địa chỉ nhận hàng <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="order-address"
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành..."
                      className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all resize-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-note"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      Ghi chú (không bắt buộc)
                    </label>
                    <input
                      id="order-note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="VD: Giao giờ hành chính, gói làm quà tặng..."
                      className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
                    />
                  </div>
                </div>

                {formError && (
                  <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-lg">
                    {formError}
                  </p>
                )}

                {/* Tóm tắt ngắn gọn */}
                <div className="p-4 bg-white rounded-xl border border-stone-200 space-y-2 text-xs">
                  <div className="flex justify-between font-semibold text-stone-500 uppercase tracking-wider pb-1.5 border-b border-stone-100">
                    <span>Đơn hàng ({totalItems} món)</span>
                    <span className="text-accent text-sm font-bold">
                      {formatPrice(grandTotal)}
                    </span>
                  </div>
                  <div className="space-y-1 max-h-24 overflow-y-auto text-stone-700">
                    {items.map((it) => (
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
                </div>

                {/* Hoặc chốt nhanh qua Zalo không cần điền form */}
                <div className="text-center pt-1">
                  <a
                    href={SHOP_CONTACT.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      handleDirectContactWithCopy(buildQuickCartSummary())
                    }
                    className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-medium underline underline-offset-2"
                  >
                    Hoặc nhắn trực tiếp Zalo {SHOP_CONTACT.hotlineDisplay} không
                    cần điền form
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Footer Bước 2 */}
              <div className="px-6 py-4 bg-white border-t border-stone-200 space-y-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-accent hover:bg-accent-dark disabled:opacity-60 text-white text-sm font-bold tracking-wide uppercase rounded-lg shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {submitting
                    ? "Đang tạo đơn hàng..."
                    : `Xác nhận đặt hàng • ${formatPrice(grandTotal)}`}
                </button>
              </div>
            </form>
          )}

          {/* ================= BƯỚC 3: ĐẶT HÀNG THÀNH CÔNG ================= */}
          {step === "success" && createdOrder && (
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              <div className="text-center space-y-2.5 py-2">
                <div className="w-14 h-14 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-stone-900">
                  Đã tạo đơn hàng thành công!
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Mã đơn của bạn:{" "}
                  <span className="font-mono font-bold text-accent bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    #{createdOrder.code}
                  </span>
                </p>
                <p className="text-xs text-stone-500">
                  Để shop xác nhận và đi đơn nhanh nhất, quý khách vui lòng bấm
                  nút <strong>Gửi đơn qua Zalo</strong> bên dưới (nội dung đơn
                  đã được tự động sao chép sẵn).
                </p>
              </div>

              {/* Chi tiết đơn vừa tạo */}
              <div className="p-4 bg-white rounded-xl border border-stone-200 shadow-sm space-y-2.5 text-xs">
                <div className="space-y-1 text-stone-700 pb-2 border-b border-stone-100">
                  <p>
                    <span className="text-stone-400">Người nhận:</span>{" "}
                    <strong>{createdOrder.customer.name}</strong>
                  </p>
                  <p>
                    <span className="text-stone-400">SĐT:</span>{" "}
                    <strong>{createdOrder.customer.phone}</strong>
                  </p>
                  <p>
                    <span className="text-stone-400">Địa chỉ:</span>{" "}
                    {createdOrder.customer.address}
                  </p>
                  {createdOrder.customer.note && (
                    <p>
                      <span className="text-stone-400">Ghi chú:</span>{" "}
                      {createdOrder.customer.note}
                    </p>
                  )}
                </div>

                <div className="space-y-1 text-stone-700">
                  {createdOrder.items.map((it) => (
                    <div key={it.id} className="flex justify-between gap-2">
                      <span className="truncate">
                        {it.quantity}x {it.name}
                      </span>
                      <span className="font-semibold flex-none">
                        {formatPrice(it.price * it.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-baseline pt-2 border-t border-stone-100 font-bold">
                  <span className="text-stone-700">Tổng thanh toán (COD)</span>
                  <span className="text-base text-accent">
                    {formatPrice(createdOrder.total)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => copyText(orderSummaryText)}
                  className="w-full mt-2 py-2 px-3 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                      <span className="text-green-600 font-semibold">
                        Đã sao chép toàn bộ nội dung đơn!
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Sao chép thông tin đơn hàng</span>
                    </>
                  )}
                </button>
              </div>

              {/* Các kênh gửi xác nhận tức thì */}
              <div className="space-y-2.5">
                <a
                  href={SHOP_CONTACT.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleDirectContactWithCopy(orderSummaryText)}
                  className="w-full p-3.5 bg-[#0068FF] hover:bg-[#0054cc] text-white rounded-xl shadow-md transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                      Z
                    </div>
                    <div>
                      <p className="text-sm font-bold">
                        Gửi đơn qua Zalo ngay
                      </p>
                      <p className="text-[11px] text-white/80">
                        Tự copy đơn • Chỉ cần Dán & Gửi ({SHOP_CONTACT.hotlineDisplay})
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/80" />
                </a>

                <a
                  href={SHOP_CONTACT.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleDirectContactWithCopy(orderSummaryText)}
                  className="w-full p-3.5 bg-[#0866FF] hover:bg-[#0052cc] text-white rounded-xl shadow-md transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">
                        Gửi qua Facebook Messenger
                      </p>
                      <p className="text-[11px] text-white/80">
                        Fanpage Tranh Xương Lá Bồ Đề
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/80" />
                </a>

                <a
                  href={SHOP_CONTACT.hotlineTel}
                  onClick={handleClose}
                  className="w-full p-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl shadow-md transition-all flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-accent">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">
                        Gọi xác nhận: {SHOP_CONTACT.hotlineDisplay}
                      </p>
                      <p className="text-[11px] text-stone-300">
                        Hỗ trợ tư vấn 24/7
                      </p>
                    </div>
                  </div>
                </a>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setHistoryOpen(true);
                  }}
                  className="flex-1 py-2.5 px-3 border border-stone-300 text-stone-700 hover:bg-stone-100 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ClipboardList className="w-3.5 h-3.5" />
                  Xem đơn của tôi
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 py-2.5 px-3 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Tiếp tục mua sắm
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
