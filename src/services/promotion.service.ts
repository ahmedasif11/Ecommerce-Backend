import { IPromotion } from '../models/Promotion';
import { CreatePromotionDto } from '../types';
import { PromotionRepository } from '../repositories/promotion.repository';
import { Types } from 'mongoose';

export class PromotionService {
  private static repository = new PromotionRepository();

  private static generatePromotionCode(): string {
    const prefix = 'PRM';
    const random = Math.random().toString(36).substring(2, 10).toUpperCase();
    return `${prefix}-${random}`;
  }

  static async createPromotion(data: CreatePromotionDto): Promise<IPromotion> {
    const code = data.code || this.generatePromotionCode();
    
    const codeExists = await this.repository.codeExists(code);
    if (codeExists) {
      throw new Error('Promotion code already exists');
    }

    const normalizedData = {
      ...data,
      discountType: data.discountType?.toLowerCase() as 'percentage' | 'fixed',
      code,
      eligibleCategories: data.eligibleCategories?.map(id => new Types.ObjectId(id)) || [],
      eligibleItems: data.eligibleItems?.map(id => new Types.ObjectId(id)) || [],
      usedCount: 0,
      isActive: data.isActive !== undefined ? data.isActive : true
    };

    return await this.repository.create(normalizedData);
  }

  static async getPromotions(filters?: { isActive?: boolean }): Promise<IPromotion[]> {
    if (filters?.isActive !== undefined) {
      return await this.repository.findByActiveStatus(filters.isActive);
    }
    return await this.repository.findMany();
  }

  static async getPromotionById(id: string): Promise<IPromotion | null> {
    return await this.repository.findByIdWithPopulate(id);
  }

  static async getPromotionByCode(code: string): Promise<IPromotion | null> {
    return await this.repository.findByCode(code);
  }

  static async updatePromotion(id: string, data: Partial<CreatePromotionDto>): Promise<IPromotion | null> {
    if (data.code) {
      const codeExists = await this.repository.codeExists(data.code, id);
      if (codeExists) {
        throw new Error('Promotion code already exists');
      }
    }

    const updateData: any = { ...data };
    
    if (updateData.discountType) {
      updateData.discountType = updateData.discountType.toLowerCase();
    }
    
    if (data.eligibleCategories) {
      updateData.eligibleCategories = data.eligibleCategories.map(id => new Types.ObjectId(id));
    }
    
    if (data.eligibleItems) {
      updateData.eligibleItems = data.eligibleItems.map(id => new Types.ObjectId(id));
    }

    const updated = await this.repository.update(id, updateData);
    if (!updated) {
      return null;
    }
    return await this.repository.findByIdWithPopulate(id);
  }

  static async deletePromotion(id: string): Promise<boolean> {
    return await this.repository.delete(id);
  }

  static async validatePromotion(
    code: string,
    orderItems: Array<{ productId: string; category: string }>
  ): Promise<{ valid: boolean; promotion?: IPromotion; error?: string }> {
    const promotion = await this.getPromotionByCode(code);
    
    if (!promotion) {
      return { valid: false, error: 'Promotion not found' };
    }

    if (!promotion.isActive) {
      return { valid: false, error: 'Promotion is not active' };
    }

    if (new Date() > promotion.expirationDate) {
      return { valid: false, error: 'Promotion has expired' };
    }

    if (promotion.usedCount >= promotion.usageLimit) {
      return { valid: false, error: 'Promotion usage limit exceeded' };
    }

    const eligibleProductIds = promotion.eligibleItems.map((item: any) => 
      (item._id || item).toString()
    );
    const eligibleCategoryIds = promotion.eligibleCategories.map((cat: any) => 
      (cat._id || cat).toString()
    );
    
    if (eligibleProductIds.length === 0 && eligibleCategoryIds.length === 0) {
      return { valid: true, promotion };
    }
    
    const hasEligibleItem = orderItems.some(item => {
      const isEligibleProduct = eligibleProductIds.includes(item.productId);
      const isEligibleCategory = eligibleCategoryIds.includes(item.category);
      return isEligibleProduct || isEligibleCategory;
    });

    if (!hasEligibleItem) {
      return { valid: false, error: 'No eligible items in order for this promotion' };
    }

    return { valid: true, promotion };
  }

  static async incrementUsage(id: string): Promise<void> {
    await this.repository.incrementUsage(id);
  }
}

