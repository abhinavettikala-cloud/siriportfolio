/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Request, Response } from 'express';
import {
  getPortfolioItems,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem
} from '../db.js';
import { uploadPortfolioImage } from '../services.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// @desc Get all portfolio items
// @route GET /api/portfolio
export const getPortfolios = asyncHandler(async (req: Request, res: Response) => {
  const portfolios = await getPortfolioItems();
  res.status(200).json(portfolios);
});

// @desc Get single portfolio item
// @route GET /api/portfolio/:id
export const getPortfolioById = asyncHandler(async (req: Request, res: Response) => {
  const portfolios = await getPortfolioItems();
  const portfolio = portfolios.find(i => i._id === req.params.id);
  
  if (!portfolio) {
    return res.status(404).json({ success: false, message: 'Portfolio item not found' });
  }

  res.status(200).json(portfolio);
});

// @desc Create a portfolio item
// @route POST /api/portfolio
export const createPortfolio = asyncHandler(async (req: Request, res: Response) => {
  const { title, category, description, imageUrl, base64Image } = req.body;
  let finalImageUrl = imageUrl || 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1200&q=80';

  if (base64Image) {
    try {
      const buffer = Buffer.from(base64Image.replace(/^data:image\/\w+;base64,/, ""), 'base64');
      finalImageUrl = await uploadPortfolioImage(buffer, category);
    } catch (uploadErr: any) {
      console.error("⚠️ Cloudinary upload warning in Controller:", uploadErr.message);
    }
  }

  const portfolio = await createPortfolioItem({
    title,
    category,
    description,
    imageUrl: finalImageUrl,
    createdAt: new Date().toISOString()
  } as any);

  res.status(201).json(portfolio);
});

// @desc Update portfolio item
// @route PUT /api/portfolio/:id
export const updatePortfolio = asyncHandler(async (req: Request, res: Response) => {
  const { title, category, description, imageUrl, base64Image } = req.body;
  
  const portfolios = await getPortfolioItems();
  const existing = portfolios.find(i => i._id === req.params.id);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Portfolio item not found' });
  }

  let finalImageUrl = imageUrl || existing.imageUrl;

  if (base64Image) {
    try {
      const buffer = Buffer.from(base64Image.replace(/^data:image\/\w+;base64,/, ""), 'base64');
      finalImageUrl = await uploadPortfolioImage(buffer, category || existing.category);
    } catch (uploadErr: any) {
      console.error("⚠️ Cloudinary upload warning in PUT Controller:", uploadErr.message);
    }
  }

  const updatedPortfolio = await updatePortfolioItem(req.params.id, {
    title: title || existing.title,
    category: category || existing.category,
    description: description || existing.description,
    imageUrl: finalImageUrl,
  });

  res.status(200).json(updatedPortfolio);
});

// @desc Delete portfolio item
// @route DELETE /api/portfolio/:id
export const deletePortfolio = asyncHandler(async (req: Request, res: Response) => {
  const success = await deletePortfolioItem(req.params.id);
  
  if (!success) {
    return res.status(404).json({ success: false, message: 'Portfolio item not found' });
  }

  res.status(200).json({ success: true, message: 'Portfolio item removed successfully' });
});
