import { Schema, model } from "mongoose";

export interface IUser {
  firstName: string; lastName: string; email: string; phone?: string; passwordHash: string;
  role: "USER" | "ADMIN"; profilePhoto?: string; phoneVerified: boolean; emailVerified: boolean;
  identityVerificationStatus: "UNVERIFIED" | "PENDING" | "VERIFIED" | "REJECTED";
  carrierOnboardingCompleted: boolean; averageRating?: number; completedDeliveries: number;
}
const schema = new Schema<IUser>({
  firstName: { type: String, required: true, trim: true }, lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true }, phone: String,
  passwordHash: { type: String, required: true, select: false }, role: { type: String, enum: ["USER", "ADMIN"], default: "USER" },
  profilePhoto: String, phoneVerified: { type: Boolean, default: false }, emailVerified: { type: Boolean, default: false },
  identityVerificationStatus: { type: String, enum: ["UNVERIFIED", "PENDING", "VERIFIED", "REJECTED"], default: "UNVERIFIED" },
  carrierOnboardingCompleted: { type: Boolean, default: false }, averageRating: Number, completedDeliveries: { type: Number, default: 0 }
}, { timestamps: true });
export const User = model<IUser>("User", schema);
