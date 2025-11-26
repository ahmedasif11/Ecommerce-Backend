import { ApplyDiscountDto, OrderItem } from '../types';
import { Types } from 'mongoose';

export class OrderBuilder {
  private userId?: string;
  private items: OrderItem[] = [];
  private voucherCode?: string;
  private promotionCodes: string[] = [];

  static create(): OrderBuilder {
    return new OrderBuilder();
  }

  withUserId(userId: string): this {
    this.userId = userId;
    return this;
  }

  withItem(item: OrderItem): this {
    this.items.push(item);
    return this;
  }

  withItems(items: OrderItem[]): this {
    this.items = [...this.items, ...items];
    return this;
  }

  withVoucherCode(code: string): this {
    this.voucherCode = code;
    return this;
  }

  withPromotionCode(code: string): this {
    this.promotionCodes.push(code);
    return this;
  }

  withPromotionCodes(codes: string[]): this {
    this.promotionCodes = [...this.promotionCodes, ...codes];
    return this;
  }

  build(): ApplyDiscountDto {
    if (!this.userId) {
      throw new Error('User ID is required');
    }
    if (this.items.length === 0) {
      throw new Error('At least one item is required');
    }

    const result: ApplyDiscountDto = {
      userId: this.userId,
      items: this.items
    };

    if (this.voucherCode) {
      result.voucherCode = this.voucherCode;
    }

    if (this.promotionCodes.length > 0) {
      result.promotionCodes = this.promotionCodes;
    }

    return result;
  }
}

