import { BaseRepository } from './base.repository';
import { Voucher, IVoucher } from '../models/Voucher';
import { Model } from 'mongoose';

export class VoucherRepository extends BaseRepository<IVoucher> {
  constructor() {
    super(Voucher as Model<IVoucher>);
  }

  async findByCode(code: string): Promise<IVoucher | null> {
    return await this.findOne({ code });
  }

  async findActive(): Promise<IVoucher[]> {
    const results = await this.model.find({ isActive: true }).sort({ createdAt: -1 });
    return results as unknown as IVoucher[];
  }

  async findInactive(): Promise<IVoucher[]> {
    const results = await this.model.find({ isActive: false }).sort({ createdAt: -1 });
    return results as unknown as IVoucher[];
  }

  async findByActiveStatus(isActive: boolean): Promise<IVoucher[]> {
    const results = await this.model.find({ isActive }).sort({ createdAt: -1 });
    return results as unknown as IVoucher[];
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

