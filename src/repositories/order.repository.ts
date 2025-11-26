import { BaseRepository } from './base.repository';
import { Order, IOrder } from '../models/Order';
import { Model, Types } from 'mongoose';

export class OrderRepository extends BaseRepository<IOrder> {
  constructor() {
    super(Order as Model<IOrder>);
  }

  async findByUserId(userId: string): Promise<IOrder[]> {
    if (!this.isValidObjectId(userId)) {
      return [];
    }
    const results = await this.model.find({ userId: new Types.ObjectId(userId) })
      .populate('items.productId', 'name price')
      .populate('appliedVoucher.voucherId', 'code discountType discountValue')
      .populate('appliedPromotions.promotionId', 'code discountType discountValue')
      .sort({ createdAt: -1 });
    return results as unknown as IOrder[];
  }

  async findByIdWithPopulate(id: string): Promise<IOrder | null> {
    if (!this.isValidObjectId(id)) {
      return null;
    }
    const result = await this.model.findById(id)
      .populate('items.productId', 'name price')
      .populate('appliedVoucher.voucherId', 'code discountType discountValue')
      .populate('appliedPromotions.promotionId', 'code discountType discountValue');
    return result as unknown as IOrder | null;
  }

  async findAllWithPopulate(): Promise<IOrder[]> {
    const results = await this.model.find()
      .populate('items.productId', 'name price')
      .populate('appliedVoucher.voucherId', 'code discountType discountValue')
      .populate('appliedPromotions.promotionId', 'code discountType discountValue')
      .sort({ createdAt: -1 });
    return results as unknown as IOrder[];
  }

  private isValidObjectId(id: string): boolean {
    return /^[0-9a-fA-F]{24}$/.test(id);
  }
}

