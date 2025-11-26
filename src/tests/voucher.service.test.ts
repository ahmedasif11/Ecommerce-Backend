import { VoucherService } from '../services/voucher.service';
import { VoucherRepository } from '../repositories/voucher.repository';
import { Voucher } from '../models/Voucher';
import { connectDatabase, disconnectDatabase } from '../config/database';

describe('VoucherService', () => {
  beforeAll(async () => {
    await connectDatabase();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  beforeEach(async () => {
    await Voucher.deleteMany({});
  });

  describe('createVoucher', () => {
    it('should create a voucher with auto-generated code', async () => {
      const voucherData = {
        discountType: 'percentage' as const,
        discountValue: 10,
        expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        usageLimit: 100,
        minOrderValue: 50
      };

      const voucher = await VoucherService.createVoucher(voucherData);

      expect(voucher).toBeDefined();
      expect(voucher.code).toBeDefined();
      expect(voucher.code).toMatch(/^VCH-/);
      expect(voucher.discountType).toBe('percentage');
      expect(voucher.discountValue).toBe(10);
      expect(voucher.usedCount).toBe(0);
      expect(voucher.isActive).toBe(true);
    });

    it('should create a voucher with custom code', async () => {
      const voucherData = {
        code: 'CUSTOM-CODE',
        discountType: 'fixed' as const,
        discountValue: 20,
        expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        usageLimit: 50
      };

      const voucher = await VoucherService.createVoucher(voucherData);

      expect(voucher.code).toBe('CUSTOM-CODE');
    });

    it('should throw error for duplicate code', async () => {
      const voucherData = {
        code: 'DUPLICATE',
        discountType: 'percentage' as const,
        discountValue: 10,
        expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        usageLimit: 100
      };

      await VoucherService.createVoucher(voucherData);

      await expect(VoucherService.createVoucher(voucherData)).rejects.toThrow('Voucher code already exists');
    });
  });

  describe('validateVoucher', () => {
    it('should validate a valid voucher', async () => {
      const voucher = await VoucherService.createVoucher({
        discountType: 'percentage',
        discountValue: 10,
        expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        usageLimit: 100,
        minOrderValue: 50
      });

      const validation = await VoucherService.validateVoucher(voucher.code, 100);

      expect(validation.valid).toBe(true);
      expect(validation.voucher).toBeDefined();
    });

    it('should reject expired voucher', async () => {
      const voucher = await VoucherService.createVoucher({
        discountType: 'percentage',
        discountValue: 10,
        expirationDate: new Date(Date.now() - 1000), // Expired
        usageLimit: 100
      });

      const validation = await VoucherService.validateVoucher(voucher.code, 100);

      expect(validation.valid).toBe(false);
      expect(validation.error).toContain('expired');
    });

    it('should reject voucher below minimum order value', async () => {
      const voucher = await VoucherService.createVoucher({
        discountType: 'percentage',
        discountValue: 10,
        expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        usageLimit: 100,
        minOrderValue: 100
      });

      const validation = await VoucherService.validateVoucher(voucher.code, 50);

      expect(validation.valid).toBe(false);
      expect(validation.error).toContain('Minimum order value');
    });
  });
});


