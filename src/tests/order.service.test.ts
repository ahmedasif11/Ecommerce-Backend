import { OrderService } from '../services/order.service';
import { VoucherService } from '../services/voucher.service';
import { PromotionService } from '../services/promotion.service';
import { Order } from '../models/Order';
import { Voucher } from '../models/Voucher';
import { Promotion } from '../models/Promotion';
import { Product } from '../models/Product';
import { Category } from '../models/Category';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { Types } from 'mongoose';

describe('OrderService', () => {
  let testCategory: any;
  let testProduct: any;
  let testVoucher: any;
  let testPromotion: any;

  beforeAll(async () => {
    await connectDatabase();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  beforeEach(async () => {
    await Order.deleteMany({});
    await Voucher.deleteMany({});
    await Promotion.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});

    // Create test category
    testCategory = await Category.create({
      name: 'Test Category',
      description: 'Test Description'
    });

    // Create test product
    testProduct = await Product.create({
      name: 'Test Product',
      categoryId: testCategory._id,
      price: 100,
      stock: 10
    });

    // Create test voucher
    testVoucher = await VoucherService.createVoucher({
      discountType: 'percentage',
      discountValue: 10,
      expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      usageLimit: 100,
      minOrderValue: 0
    });

    // Create test promotion
    testPromotion = await PromotionService.createPromotion({
      discountType: 'fixed',
      discountValue: 20,
      expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      usageLimit: 100,
      eligibleItems: [testProduct._id.toString()]
    });
  });

  describe('applyDiscounts', () => {
    it('should create order with voucher discount', async () => {
      const orderData = {
        userId: new Types.ObjectId().toString(),
        items: [
          {
            productId: testProduct._id.toString(),
            category: testCategory._id.toString(),
            price: 100,
            quantity: 2
          }
        ],
        voucherCode: testVoucher.code
      };

      const order = await OrderService.applyDiscounts(orderData);

      expect(order).toBeDefined();
      expect(order.totalAmount).toBe(200);
      expect(order.discountApplied).toBe(20); // 10% of 200
      expect(order.finalAmount).toBe(180);
      expect(order.appliedVoucher).toBeDefined();
      expect(order.appliedVoucher?.code).toBe(testVoucher.code);
    });

    it('should create order with promotion discount', async () => {
      const orderData = {
        userId: new Types.ObjectId().toString(),
        items: [
          {
            productId: testProduct._id.toString(),
            category: testCategory._id.toString(),
            price: 100,
            quantity: 1
          }
        ],
        promotionCodes: [testPromotion.code]
      };

      const order = await OrderService.applyDiscounts(orderData);

      expect(order).toBeDefined();
      expect(order.totalAmount).toBe(100);
      expect(order.discountApplied).toBe(20); // Fixed 20
      expect(order.finalAmount).toBe(80);
      expect(order.appliedPromotions).toHaveLength(1);
    });

    it('should enforce maximum discount percentage', async () => {
      const highDiscountVoucher = await VoucherService.createVoucher({
        discountType: 'percentage',
        discountValue: 60, // More than 50%
        expirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        usageLimit: 100
      });

      const orderData = {
        userId: new Types.ObjectId().toString(),
        items: [
          {
            productId: testProduct._id.toString(),
            category: testCategory._id.toString(),
            price: 100,
            quantity: 1
          }
        ],
        voucherCode: highDiscountVoucher.code
      };

      const order = await OrderService.applyDiscounts(orderData);

      expect(order.discountApplied).toBe(50); // Capped at 50%
      expect(order.finalAmount).toBe(50);
    });

    it('should reject duplicate promotion codes', async () => {
      const orderData = {
        userId: new Types.ObjectId().toString(),
        items: [
          {
            productId: testProduct._id.toString(),
            category: testCategory._id.toString(),
            price: 100,
            quantity: 1
          }
        ],
        promotionCodes: [testPromotion.code, testPromotion.code]
      };

      await expect(OrderService.applyDiscounts(orderData)).rejects.toThrow('Duplicate promotion codes');
    });
  });
});


