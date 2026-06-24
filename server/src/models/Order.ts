import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderItem {
  product: mongoose.Types.ObjectId | string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface IOrder {
  user: mongoose.Types.ObjectId | string;
  items: IOrderItem[];
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  totalAmount: number;
  status: string; // 'Pending' | 'Paid' | 'Shipped' | 'Cancelled'
  paymentMethod: string;
  createdAt?: Date;
}

export interface IOrderDocument extends IOrder, Document {}

const OrderItemSchema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  imageUrl: { type: String, required: true },
});

const OrderSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: [OrderItemSchema],
    shippingAddress: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      postalCode: { type: String, required: true },
      country: { type: String, required: true },
    },
    totalAmount: { type: Number, required: true },
    status: { type: String, required: true, default: 'Pending' },
    paymentMethod: { type: String, required: true, default: 'Card' },
  },
  { timestamps: true }
);

export const Order = mongoose.models.Order || mongoose.model<IOrderDocument>('Order', OrderSchema);
