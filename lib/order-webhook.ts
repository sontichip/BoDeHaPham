import type { OrderRecord } from '@/types';
import { formatPrice } from './utils';

export const FREESHIP_THRESHOLD = 1_000_000;
export const STANDARD_SHIPPING_FEE = 30_000;

export const SHOP_CONTACT = {
  hotlineDisplay: '0915.883.318',
  hotlineTel: 'tel:0915883318',
  zaloUrl: 'https://zalo.me/0915883318',
  facebookUrl: 'https://www.facebook.com/tranhxuonglabodehapham',
  messengerUrl: 'https://m.me/tranhxuonglabodehapham',
};

/**
 * URL Google Apps Script Web App (miễn phí 100%, không cần host) để tự động lưu đơn về Google Sheets.
 * Bạn chỉ cần dán URL Web App vào biến môi trường NEXT_PUBLIC_ORDER_WEBHOOK_URL (hoặc trực tiếp tại đây).
 */
export const ORDER_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_ORDER_WEBHOOK_URL || '';

export function generateOrderCode(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const rand = Math.floor(100 + Math.random() * 900);
  return `BD-${dd}${mm}-${rand}`;
}

export function calculateShippingFee(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREESHIP_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}

export function formatOrderMessage(order: OrderRecord): string {
  const itemLines = order.items
    .map(
      (it, idx) =>
        `${idx + 1}. ${it.name}\n   SL: ${it.quantity} x ${formatPrice(
          it.price
        )} = ${formatPrice(it.price * it.quantity)}`
    )
    .join('\n');

  const shipText =
    order.shippingFee === 0
      ? 'Miễn phí vận chuyển'
      : formatPrice(order.shippingFee);

  const noteLine = order.customer.note?.trim()
    ? `\n📝 Ghi chú: ${order.customer.note.trim()}`
    : '';

  return [
    `🌸 ĐƠN HÀNG BỒ ĐỀ HÀ PHẠM (#${order.code}) 🌸`,
    `--------------------------------`,
    `👤 Khách hàng: ${order.customer.name}`,
    `📞 Số điện thoại: ${order.customer.phone}`,
    `📍 Địa chỉ: ${order.customer.address}${noteLine}`,
    `--------------------------------`,
    itemLines,
    `--------------------------------`,
    `🚚 Vận chuyển: ${shipText}`,
    `💰 TỔNG THANH TOÁN (COD): ${formatPrice(order.total)}`,
  ].join('\n');
}

/**
 * Gửi đơn hàng về Google Sheets (Apps Script Webhook) nếu đã cấu hình URL.
 * Dùng mode: 'no-cors' + text/plain để tránh lỗi CORS từ GitHub Pages.
 */
export async function submitOrderToWebhook(order: OrderRecord): Promise<boolean> {
  if (!ORDER_WEBHOOK_URL) {
    return false;
  }

  try {
    await fetch(ORDER_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        code: order.code,
        createdAt: order.createdAt,
        name: order.customer.name,
        phone: order.customer.phone,
        address: order.customer.address,
        note: order.customer.note || '',
        items: order.items
          .map((i) => `${i.quantity}x ${i.name} (${formatPrice(i.price)})`)
          .join(' | '),
        subtotal: order.subtotal,
        shippingFee: order.shippingFee,
        total: order.total,
      }),
    });
    return true;
  } catch {
    return false;
  }
}
