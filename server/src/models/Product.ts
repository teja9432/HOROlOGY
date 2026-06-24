import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct {
  name: string;
  brand: string;
  description: string;
  price: number;
  imageUrl: string;
  movement: string;
  caseMaterial: string;
  stock: number;
  specs: {
    waterResistance: string;
    diameter: string;
    powerReserve: string;
  };
  sku: string;
  createdAt?: Date;
}

export interface IProductDocument extends IProduct, Document {}

const ProductSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    imageUrl: { type: String, required: true },
    movement: { type: String, required: true },
    caseMaterial: { type: String, required: true },
    stock: { type: Number, required: true, default: 0 },
    specs: {
      waterResistance: { type: String, required: true },
      diameter: { type: String, required: true },
      powerReserve: { type: String, required: true },
    },
    sku: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

export const Product = mongoose.models.Product || mongoose.model<IProductDocument>('Product', ProductSchema);
