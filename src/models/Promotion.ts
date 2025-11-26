import { Schema, model, Document, Types } from 'mongoose';

export interface IPromotion extends Document {
  code: string;
  eligibleCategories: Types.ObjectId[];
  eligibleItems: Types.ObjectId[];
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  expirationDate: Date;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const PromotionSchema = new Schema<IPromotion>(
  {
    code: { type: String, required: true, unique: true },
    eligibleCategories: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
    eligibleItems: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
    discountType: { type: String, enum: ['percentage', 'fixed'], required: true },
    discountValue: { type: Number, required: true },
    expirationDate: { type: Date, required: true },
    usageLimit: { type: Number, required: true },
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

PromotionSchema.index({ code: 1 }, { unique: true });
PromotionSchema.index({ eligibleCategories: 1 });
PromotionSchema.index({ eligibleItems: 1 });

export const Promotion = model<IPromotion>('Promotion', PromotionSchema);

