import { Order, IOrder, Product, Category } from '../models';
import { ApplyDiscountDto } from '../types';
import { VoucherService } from './voucher.service';
import { PromotionService } from './promotion.service';
import { OrderRepository } from '../repositories/order.repository';
import { Types } from 'mongoose';

const MAX_DISCOUNT_PERCENTAGE = 50;

export class OrderService {
  private static repository = new OrderRepository();
  private static calculateDiscount(
    discountType: 'percentage' | 'fixed',
    discountValue: number,
    orderTotal: number
  ): number {
    if (discountType === 'percentage') {
      const discountAmount = (orderTotal * discountValue) / 100;
      const maxDiscount = (orderTotal * MAX_DISCOUNT_PERCENTAGE) / 100;
      return Math.min(discountAmount, maxDiscount);
    } else {
      return Math.min(discountValue, orderTotal);
    }
  }

  static async applyDiscounts(data: ApplyDiscountDto): Promise<IOrder> {
    const { userId, items, voucherCode, promotionCodes } = data;

    const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    let discountApplied = 0;
    let appliedVoucher: any = null;
    const appliedPromotions: any[] = [];

    if (voucherCode) {
      const validation = await VoucherService.validateVoucher(voucherCode, totalAmount);
      
      if (!validation.valid || !validation.voucher) {
        throw new Error(validation.error || 'Invalid voucher');
      }

      const voucherDiscount = this.calculateDiscount(
        validation.voucher.discountType,
        validation.voucher.discountValue,
        totalAmount
      );

      discountApplied += voucherDiscount;

      appliedVoucher = {
        voucherId: validation.voucher._id,
        code: validation.voucher.code,
        discountAmount: voucherDiscount
      };

      await VoucherService.incrementUsage(validation.voucher._id.toString());
    }

    if (promotionCodes && promotionCodes.length > 0) {
      const uniqueCodes = [...new Set(promotionCodes)];
      if (uniqueCodes.length !== promotionCodes.length) {
        throw new Error('Duplicate promotion codes are not allowed');
      }

      const promotionValidations = await Promise.all(
        uniqueCodes.map(code => PromotionService.validatePromotion(code, items))
      );

      for (let i = 0; i < promotionValidations.length; i++) {
        const validation = promotionValidations[i];
        
        if (!validation.valid || !validation.promotion) {
          throw new Error(validation.error || `Invalid promotion: ${uniqueCodes[i]}`);
        }

        const eligibleProductIds = validation.promotion!.eligibleItems.map((p: any) => 
          (p._id || p).toString()
        );
        const eligibleCategoryIds = validation.promotion!.eligibleCategories.map((c: any) => 
          (c._id || c).toString()
        );
        
        const eligibleItemsTotal = (eligibleProductIds.length === 0 && eligibleCategoryIds.length === 0)
          ? totalAmount
          : items
              .filter(item => {
                const isEligibleProduct = eligibleProductIds.includes(item.productId);
                const isEligibleCategory = eligibleCategoryIds.includes(item.category);
                return isEligibleProduct || isEligibleCategory;
              })
              .reduce((sum, item) => sum + (item.price * item.quantity), 0);

        const promotionDiscount = this.calculateDiscount(
          validation.promotion.discountType,
          validation.promotion.discountValue,
          eligibleItemsTotal
        );

        discountApplied += promotionDiscount;

        appliedPromotions.push({
          promotionId: validation.promotion._id,
          code: validation.promotion.code,
          discountAmount: promotionDiscount
        });

        await PromotionService.incrementUsage(validation.promotion._id.toString());
      }
    }

    discountApplied = Math.min(discountApplied, totalAmount);
    const finalAmount = totalAmount - discountApplied;

    const orderData = {
      userId: new Types.ObjectId(userId),
      items: items.map(item => ({
        productId: new Types.ObjectId(item.productId),
        category: item.category,
        price: item.price,
        quantity: item.quantity
      })),
      totalAmount,
      discountApplied,
      finalAmount,
      appliedVoucher: appliedVoucher || undefined,
      appliedPromotions
    };

    return await this.repository.create(orderData);
  }

  static async getUserOrders(userId: string): Promise<IOrder[]> {
    void Product;
    void Category;
    return await this.repository.findByUserId(userId);
  }

  static async getOrderById(id: string): Promise<IOrder | null> {
    void Product;
    void Category;
    return await this.repository.findByIdWithPopulate(id);
  }

  static async getAllOrders(): Promise<IOrder[]> {
    void Product;
    void Category;
    return await this.repository.findAllWithPopulate();
  }
}

