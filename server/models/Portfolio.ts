/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPortfolio extends Document {
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  createdAt: Date;
}

const PortfolioSchema: Schema = new Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  imageUrl: { type: String, required: true },
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Portfolio: Model<IPortfolio> = mongoose.models.Portfolio as Model<IPortfolio> || mongoose.model<IPortfolio>('Portfolio', PortfolioSchema);

export default Portfolio;
