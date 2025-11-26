import { BaseRepository } from './base.repository';
import { Promotion, IPromotion } from '../models/Promotion';
import { Model } from 'mongoose';

export class PromotionRepository extends BaseRepository<IPromotion> {
  constructor() {
    super(Promotion as Model<IPromotion>);
  }

  async findByCode(code: string): Promise<IPromotion | null> {
    const result = await this.model.findOne({ code })
      .populate('eligibleCategories', 'name')
      .populate('eligibleItems', 'name price');
    return result as unknown as IPromotion | null;
  }

  async findActive(): Promise<IPromotion[]> {
    const results = await this.model.find({ isActive: true })
      .populate('eligibleCategories', 'name')
      .populate('eligibleItems', 'name price')
      .sort({ createdAt: -1 });
    return results as unknown as IPromotion[];
  }

  async findInactive(): Promise<IPromotion[]> {
    const results = await this.model.find({ isActive: false })
      .populate('eligibleCategories', 'name')
      .populate('eligibleItems', 'name price')
      .sort({ createdAt: -1 });
    return results as unknown as IPromotion[];
  }

  async findByActiveStatus(isActive: boolean): Promise<IPromotion[]> {
    const results = await this.model.find({ isActive })
      .populate('eligibleCategories', 'name')
      .populate('eligibleItems', 'name price')
      .sort({ createdAt: -1 });
    return results as unknown as IPromotion[];
  }

  async findByIdWithPopulate(id: string): Promise<IPromotion | null> {
    if (!this.isValidObjectId(id)) {
      return null;
    }
    const result = await this.model.findById(id)
      .populate('eligibleCategories', 'name')
      .populate('eligibleItems', 'name price');
    return result as unknown as IPromotion | null;
  }

  async incrementUsage(id: string): Promise<void> {
    if (!this.isValidObjectId(id)) {
      return;
    }
    await this.model.findByIdAndUpdate(id, { $inc: { usedCount: 1 } });
  }

  async codeExists(code: string, excludeId?: string): Promise<boolean> {
    const filter: any = { code };
    if (excludeId) {
      filter._id = { $ne: excludeId };
    }
    return await this.exists(filter);
  }

  private isValidObjectId(id: string): boolean {
    return /^[0-9a-fA-F]{24}$/.test(id);
  }
}

