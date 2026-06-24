import mongoose, { Schema, Document } from 'mongoose';

export interface IUser {
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  createdAt?: Date;
}

export interface IUserDocument extends IUser, Document {}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, required: true, default: 'customer' },
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model<IUserDocument>('User', UserSchema);
