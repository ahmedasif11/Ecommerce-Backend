import { Schema, model, Document, Types } from 'mongoose';

export interface IOrderItem {
  productId: Types.ObjectId;
  category: string;
  price: number;
  quantity: number;
}

export interface IAppliedVoucher {
  voucherId: Types.ObjectId;
  code: string;
  discountAmount: number;
}

export interface IAppliedPromotion {
  promotionId: Types.ObjectId;
  code: string;
  discountAmount: number;
}

export interface IOrder extends Document {
  userId: Types.ObjectId;
  items: IOrderItem[];
  totalAmount: number;
  discountApplied: number;
  finalAmount: number;
  appliedVoucher?: IAppliedVoucher;
  appliedPromotions: IAppliedPromotion[];
  createdAt?: Date;
  updatedAt?: Date;
}

const OrderItemSchema = new Schema<IOrderItem>({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true }
});

const OrderSchema = new Schema<IOrder>(
  {
    userId: { type: Schema.Types.ObjectId, required: true },
    items: { type: [OrderItemSchema], required: true },
    totalAmount: { type: Number, required: true },
    discountApplied: { type: Number, default: 0 },
    finalAmount: { type: Number },
    appliedVoucher: {
      voucherId: { type: Schema.Types.ObjectId, ref: 'Voucher' },
      code: { type: String },
      discountAmount: { type: Number }
    },
    appliedPromotions: [
      {
        promotionId: { type: Schema.Types.ObjectId, ref: 'Promotion' },
        code: { type: String },
        discountAmount: { type: Number }
      }
    ]
  },
  { timestamps: true }
);

OrderSchema.index({ userId: 1 });
OrderSchema.index({ 'appliedVoucher.voucherId': 1 });
OrderSchema.index({ 'appliedPromotions.promotionId': 1 });

export const Order = model<IOrder>('Order', OrderSchema);

