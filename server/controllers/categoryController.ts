/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Request, Response } from 'express';
import { getCategories as fetchCategories } from '../db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// @desc Get all categories
// @route GET /api/categories
export const getCategories = asyncHandler(async (req: Request, res: Response) => {
  const categories = await fetchCategories();
  res.status(200).json(categories);
});
