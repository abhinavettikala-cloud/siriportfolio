/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IService extends Document {
  name: string;
  description: string;
  price: number;
  features: string[];
  image: string;
  category: string;
  status: 'active' | 'inactive';
}

const ServiceSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  features: { type: [String], required: true, default: [] },
  image: { type: String, required: true },
  category: { type: String, required: true },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
});

const Service: Model<IService> = mongoose.models.Service as Model<IService> || mongoose.model<IService>('Service', ServiceSchema);

export default Service;
