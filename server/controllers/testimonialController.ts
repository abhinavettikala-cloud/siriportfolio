/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Request, Response } from 'express';
import { getTestimonials as fetchTestimonials } from '../db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// @desc Get all testimonials
// @route GET /api/testimonials
export const getTestimonials = asyncHandler(async (req: Request, res: Response) => {
  const testimonials = await fetchTestimonials();
  res.status(200).json(testimonials);
});
