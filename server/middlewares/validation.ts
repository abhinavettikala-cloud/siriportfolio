/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Request, Response, NextFunction } from 'express';

export const validatePortfolio = (req: Request, res: Response, next: NextFunction) => {
  const { title, category, description } = req.body;
  if (!title || !category || !description) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: Title, category, and description are required properties.',
    });
  }
  next();
};

export const validateService = (req: Request, res: Response, next: NextFunction) => {
  const { name, description, price, category } = req.body;
  if (!name || !description || price === undefined || !category) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: Name, description, price, and category are required properties.',
    });
  }
  next();
};

export const validateBooking = (req: Request, res: Response, next: NextFunction) => {
  const { customerName, email, phone, eventType, eventDate, selectedServices, totalAmount } = req.body;
  
  if (!customerName || !email || !phone || !eventType || !eventDate || !selectedServices || totalAmount === undefined) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: customerName, email, phone, eventType, eventDate, selectedServices, and totalAmount are required properties.',
    });
  }

  if (!Array.isArray(selectedServices) || selectedServices.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: selectedServices must be a non-empty array of items.',
    });
  }

  next();
};
