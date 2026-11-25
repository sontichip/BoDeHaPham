export type Category = 'leaves' | 'wall-art' | 'desk-art' | 'zodiac' | 'calligraphy';

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  original_price?: number;
  category: Category;
  imageUrls: string[];
  description: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  address: string;
  note?: string;
}

export interface OrderRecord {
  code: string;
  createdAt: string;
  items: {
    id: number;
    name: string;
    slug: string;
    price: number;
    quantity: number;
    imageUrl: string;
  }[];
  subtotal: number;
  shippingFee: number;
  total: number;
  customer: OrderCustomer;
  syncedToSheet: boolean;
}

export const CATEGORY_LABELS: Record<Category | 'all', string> = {
  all: 'Tất cả',
  leaves: 'Lá Bồ Đề',
  'wall-art': 'Tranh Treo Tường',
  'desk-art': 'Tranh Để Bàn',
  zodiac: 'Con Giáp',
  calligraphy: 'Thư Pháp',
};
