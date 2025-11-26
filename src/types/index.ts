export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface CreateVoucherDto {
  code?: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  expirationDate: Date;
  usageLimit: number;
  minOrderValue?: number;
  isActive?: boolean;
}

export interface CreatePromotionDto {
  code?: string;
  eligibleCategories?: string[];
  eligibleItems?: string[];
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  expirationDate: Date;
  usageLimit: number;
  isActive?: boolean;
}

export interface ApplyDiscountDto {
  userId: string;
  items: Array<{
    productId: string;
    category: string;
    price: number;
    quantity: number;
  }>;
  voucherCode?: string;
  promotionCodes?: string[];
}

export interface OrderItem {
  productId: string;
  category: string;
  price: number;
  quantity: number;
}


