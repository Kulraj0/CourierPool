import { Schema, model, Types } from "mongoose";
export interface IBooking { senderId: Types.ObjectId; parcelRequestId: Types.ObjectId; totalPrice: number; status: string; }
const bookingSchema = new Schema<IBooking>({ senderId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true }, parcelRequestId: { type: Schema.Types.ObjectId, ref: "ParcelRequest", required: true }, totalPrice: { type: Number, required: true }, status: { type: String, enum: ["REQUESTED","ACCEPTED","AWAITING_PICKUP","PICKED_UP","IN_TRANSIT","DELIVERED","CANCELLED","DISPUTED"], default: "REQUESTED" } }, { timestamps: true });
export const Booking = model<IBooking>("Booking", bookingSchema);
export interface IBookingLeg { bookingId: Types.ObjectId; journeyId: Types.ObjectId; carrierId: Types.ObjectId; sequence: number; status: string; }
const legSchema = new Schema<IBookingLeg>({ bookingId: { type: Schema.Types.ObjectId, ref: "Booking", required: true, index: true }, journeyId: { type: Schema.Types.ObjectId, ref: "Journey", required: true }, carrierId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true }, sequence: { type: Number, default: 1 }, status: { type: String, enum: ["PENDING","ACCEPTED","PICKED_UP","IN_TRANSIT","DELIVERED","CANCELLED"], default: "PENDING" } }, { timestamps: true });
export const BookingLeg = model<IBookingLeg>("BookingLeg", legSchema);
