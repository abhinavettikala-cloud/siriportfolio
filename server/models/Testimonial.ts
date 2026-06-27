/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITestimonial extends Document {
  name: string;
  review: string;
  rating: number;
  image?: string;
}

const TestimonialSchema: Schema = new Schema({
  name: { type: String, required: true },
  review: { type: String, required: true },
  rating: { type: Number, required: true, default: 5 },
  image: { type: String }
});

const Testimonial: Model<ITestimonial> = mongoose.models.Testimonial as Model<ITestimonial> || mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);

export default Testimonial;
