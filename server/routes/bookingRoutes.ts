/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Router } from 'express';
import { 
  getBookings, 
  getBookingById, 
  createBooking, 
  updateBooking, 
  deleteBooking,
  getMyOrders,
  updateBookingStatus
} from '../controllers/bookingController.js';
import { validateBooking } from '../middlewares/validation.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = Router();

router.route('/my-orders')
  .get(protect, getMyOrders);

router.route('/')
  .get(getBookings)
  .post(protect, validateBooking, createBooking);

router.route('/:id/status')
  .put(updateBookingStatus);

router.route('/:id')
  .get(getBookingById)
  .put(updateBooking)
  .delete(deleteBooking);

export default router;
