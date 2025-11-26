import { IVoucher } from '../models/Voucher';
import { CreateVoucherDto } from '../types';
import { VoucherRepository } from '../repositories/voucher.repository';
import { VoucherBuilder } from '../builders/voucher.builder';

export class VoucherService {
  private static repository = new VoucherRepository();

  private static generateVoucherCode(): string {
    const prefix = 'VCH';
    const random = Math.random().toString(36).substring(2, 10).toUpperCase();
    return `${prefix}-${random}`;
  }

  static async createVoucher(data: CreateVoucherDto): Promise<IVoucher> {
    const code = data.code || this.generateVoucherCode();
    
    const codeExists = await this.repository.codeExists(code);
    if (codeExists) {
      throw new Error('Voucher code already exists');
    }

    const normalizedData = {
      ...data,
      discountType: data.discountType?.toLowerCase() as 'percentage' | 'fixed',
      code,
      usedCount: 0,
      isActive: data.isActive !== undefined ? data.isActive : true
    };

    return await this.repository.create(normalizedData);
  }

  static async getVouchers(filters?: { isActive?: boolean }): Promise<IVoucher[]> {
    if (filters?.isActive !== undefined) {
      return await this.repository.findByActiveStatus(filters.isActive);
    }
    return await this.repository.findMany();
  }

  static async getVoucherById(id: string): Promise<IVoucher | null> {
    return await this.repository.findById(id);
  }

  static async getVoucherByCode(code: string): Promise<IVoucher | null> {
    return await this.repository.findByCode(code);
  }

  static async updateVoucher(id: string, data: Partial<CreateVoucherDto>): Promise<IVoucher | null> {
    if (data.code) {
      const codeExists = await this.repository.codeExists(data.code, id);
      if (codeExists) {
        throw new Error('Voucher code already exists');
      }
    }

    const updateData: any = { ...data };
    if (updateData.discountType) {
      updateData.discountType = updateData.discountType.toLowerCase();
    }

    return await this.repository.update(id, updateData);
  }

  static async deleteVoucher(id: string): Promise<boolean> {
    return await this.repository.delete(id);
  }

  static async validateVoucher(code: string, orderTotal: number): Promise<{ valid: boolean; voucher?: IVoucher; error?: string }> {
    const voucher = await this.getVoucherByCode(code);
    
    if (!voucher) {
      return { valid: false, error: 'Voucher not found' };
    }

    if (!voucher.isActive) {
      return { valid: false, error: 'Voucher is not active' };
    }

    if (new Date() > voucher.expirationDate) {
      return { valid: false, error: 'Voucher has expired' };
    }

    if (voucher.usedCount >= voucher.usageLimit) {
      return { valid: false, error: 'Voucher usage limit exceeded' };
    }

    if (orderTotal < voucher.minOrderValue) {
      return { valid: false, error: `Minimum order value of ${voucher.minOrderValue} required` };
    }

    return { valid: true, voucher };
  }

  static async incrementUsage(id: string): Promise<void> {
    await this.repository.incrementUsage(id);
  }
}


