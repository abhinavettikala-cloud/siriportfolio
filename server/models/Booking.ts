/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBookingSelectedService {
  packageId: string;
  packageName: string;
  price: number;
  notes?: string;
}

export interface IBooking extends Document {
  customerId?: string;
  customerName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  venue?: string;
  selectedServices: IBookingSelectedService[];
  totalAmount: number;
  notes?: string;
  status: 'Pending' | 'Accepted' | 'Rejected' | 'Completed';
  createdAt: Date;
}

const BookingSchema: Schema = new Schema({
  customerId: { type: String },
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  eventType: { type: String, required: true },
  eventDate: { type: String, required: true },
  venue: { type: String, default: '' },
  selectedServices: { type: Array, required: true },
  totalAmount: { type: Number, required: true },
  notes: { type: String, default: '' },
  status: { type: String, enum: ['Pending', 'Accepted', 'Rejected', 'Completed'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

const Booking: Model<IBooking> = mongoose.models.Booking as Model<IBooking> || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;
