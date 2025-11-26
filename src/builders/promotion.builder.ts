import { CreatePromotionDto } from '../types';

export class PromotionBuilder {
  private data: Partial<CreatePromotionDto> = {};
  private code?: string;

  static create(): PromotionBuilder {
    return new PromotionBuilder();
  }

  withCode(code: string): this {
    this.code = code;
    return this;
  }

  withDiscountType(type: 'percentage' | 'fixed'): this {
    this.data.discountType = type;
    return this;
  }

  withDiscountValue(value: number): this {
    this.data.discountValue = value;
    return this;
  }

  withExpirationDate(date: Date): this {
    this.data.expirationDate = date;
    return this;
  }

  withUsageLimit(limit: number): this {
    this.data.usageLimit = limit;
    return this;
  }

  withEligibleCategories(categoryIds: string[]): this {
    this.data.eligibleCategories = categoryIds;
    return this;
  }

  withEligibleItems(itemIds: string[]): this {
    this.data.eligibleItems = itemIds;
    return this;
  }

  withActiveStatus(isActive: boolean): this {
    this.data.isActive = isActive;
    return this;
  }

  build(): CreatePromotionDto & { code?: string } {
    if (this.code) {
      return { ...this.data, code: this.code } as CreatePromotionDto & { code: string };
    }
    return this.data as CreatePromotionDto;
  }
}

