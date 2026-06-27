/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  description?: string;
}

const CategorySchema: Schema = new Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String }
});

const Category: Model<ICategory> = mongoose.models.Category as Model<ICategory> || mongoose.model<ICategory>('Category', CategorySchema);

export default Category;
