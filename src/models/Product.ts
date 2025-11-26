import { Schema, model, Document, Types } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  categoryId: Types.ObjectId;
  price: number;
  description?: string;
  stock: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    price: { type: Number, required: true },
    description: { type: String },
    stock: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

ProductSchema.index({ name: 1 });
ProductSchema.index({ categoryId: 1 });

export const Product = model<IProduct>('Product', ProductSchema);

