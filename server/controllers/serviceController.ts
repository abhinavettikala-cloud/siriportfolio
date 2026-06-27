/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Request, Response } from 'express';
import {
  getServices as fetchServices,
  createService as addService,
  updateServiceItem,
  deleteServiceItem
} from '../db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// @desc Get all services
// @route GET /api/services
export const getServices = asyncHandler(async (req: Request, res: Response) => {
  const services = await fetchServices();
  const activeServices = services.filter(s => s.status === 'active');
  res.status(200).json(activeServices);
});

// @desc Get single service package
// @route GET /api/services/:id
export const getServiceById = asyncHandler(async (req: Request, res: Response) => {
  const services = await fetchServices();
  const service = services.find(s => s._id === req.params.id);
  
  if (!service) {
    return res.status(404).json({ success: false, message: 'Service package not found' });
  }

  res.status(200).json(service);
});

// @desc Create service package
// @route POST /api/services
export const createService = asyncHandler(async (req: Request, res: Response) => {
  const { name, description, price, features, image, category, status } = req.body;

  const service = await addService({
    name,
    description,
    price: Number(price),
    features: features || [],
    image: image || 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=600&q=80',
    category,
    status: status || 'active'
  });

  res.status(201).json(service);
});

// @desc Update service package
// @route PUT /api/services/:id
export const updateService = asyncHandler(async (req: Request, res: Response) => {
  const { name, description, price, features, image, category, status } = req.body;

  const services = await fetchServices();
  const existing = services.find(s => s._id === req.params.id);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Service package not found' });
  }

  const updatedService = await updateServiceItem(req.params.id, {
    name: name || existing.name,
    description: description || existing.description,
    price: price !== undefined ? Number(price) : existing.price,
    features: features || existing.features,
    image: image || existing.image,
    category: category || existing.category,
    status: status || existing.status,
  });

  res.status(200).json(updatedService);
});

// @desc Delete service package
// @route DELETE /api/services/:id
export const deleteService = asyncHandler(async (req: Request, res: Response) => {
  const success = await deleteServiceItem(req.params.id);
  
  if (!success) {
    return res.status(404).json({ success: false, message: 'Service package not found' });
  }

  res.status(200).json({ success: true, message: 'Service package removed successfully' });
});
