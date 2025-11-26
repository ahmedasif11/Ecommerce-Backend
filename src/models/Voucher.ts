import { Schema, model, Document } from 'mongoose';

export interface IVoucher extends Document {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  expirationDate: Date;
  usageLimit: number;
  usedCount: number;
  minOrderValue: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const VoucherSchema = new Schema<IVoucher>(
  {
    code: { type: String, required: true, unique: true },
    discountType: { type: String, enum: ['percentage', 'fixed'], required: true },
    discountValue: { type: Number, required: true },
    expirationDate: { type: Date, required: true },
    usageLimit: { type: Number, required: true },
    usedCount: { type: Number, default: 0 },
    minOrderValue: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

// Indexes
VoucherSchema.index({ code: 1 }, { unique: true });
VoucherSchema.index({ expirationDate: 1 });
VoucherSchema.index({ isActive: 1 });

export const Voucher = model<IVoucher>('Voucher', VoucherSchema);


