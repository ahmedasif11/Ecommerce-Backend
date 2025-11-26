import { CreateVoucherDto } from '../types';
import { IVoucher } from '../models/Voucher';

export class VoucherBuilder {
  private data: Partial<CreateVoucherDto> = {};
  private code?: string;

  static create(): VoucherBuilder {
    return new VoucherBuilder();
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

  withMinOrderValue(value: number): this {
    this.data.minOrderValue = value;
    return this;
  }

  withActiveStatus(isActive: boolean): this {
    this.data.isActive = isActive;
    return this;
  }

  build(): CreateVoucherDto & { code?: string } {
    if (this.code) {
      return { ...this.data, code: this.code } as CreateVoucherDto & { code: string };
    }
    return this.data as CreateVoucherDto;
  }
}

