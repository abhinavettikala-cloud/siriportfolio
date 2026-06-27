/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Request, Response } from 'express';
import {
  getBookings as fetchBookings,
  createBooking as addBooking,
  updateBookingItem,
  deleteBookingItem
} from '../db.js';
import { 
  sendBookingNotification, 
  sendCustomerConfirmation, 
  sendBookingAccepted, 
  sendBookingRejected, 
  sendBookingCompleted 
} from '../services/emailService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AuthRequest } from '../middlewares/authMiddleware.js';

// @desc Get all bookings
// @route GET /api/bookings
export const getBookings = asyncHandler(async (req: Request, res: Response) => {
  const bookings = await fetchBookings();
  res.status(200).json(bookings);
});

// @desc Get single booking
// @route GET /api/bookings/:id
export const getBookingById = asyncHandler(async (req: Request, res: Response) => {
  const bookings = await fetchBookings();
  const booking = bookings.find(b => b._id === req.params.id);
  
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking reservation not found' });
  }

  res.status(200).json(booking);
});

// @desc Create a booking
// @route POST /api/bookings
export const createBooking = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { customerName, email, phone, eventType, eventDate, venue, selectedServices, totalAmount, requirements, notes } = req.body;

  // 1. Create the booking document via resilient DB helpers
  const booking = await addBooking({
    customerId: req.user?._id,
    customerName,
    email,
    phone,
    eventType,
    eventDate,
    venue: venue || '',
    selectedServices,
    totalAmount: Number(totalAmount),
    requirements: requirements || notes || ''
  });

  // 2. Dispatch confirmation emails
  try {
    const emailAdapter = {
      _id: booking._id ? booking._id.toString() : 'local_' + Date.now(),
      customerName: booking.customerName,
      email: booking.email,
      phone: booking.phone,
      eventDate: booking.eventDate,
      eventType: booking.eventType,
      venue: booking.venue || venue || 'To Be Nominated',
      selectedServices: booking.selectedServices || [],
      totalAmount: booking.totalAmount || Number(totalAmount) || 0,
      notes: booking.requirements || booking.notes || requirements || notes || ''
    };

    // Dispatch notification to studio and confirmation receipt to customer back-to-back
    await Promise.all([
      sendBookingNotification(emailAdapter),
      sendCustomerConfirmation(emailAdapter)
    ]);
  } catch (mailErr: any) {
    console.error("⚠️ Nodemailer dispatch alert warning:", mailErr.message);
  }

  res.status(201).json(booking);
});

// @desc Update booking
// @route PUT /api/bookings/:id
export const updateBooking = asyncHandler(async (req: Request, res: Response) => {
  const { customerName, email, phone, eventType, eventDate, selectedServices, totalAmount, requirements, notes, status } = req.body;

  const bookings = await fetchBookings();
  const existing = bookings.find(b => b._id === req.params.id);
  
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Booking reservation not found' });
  }

  const updatedBooking = await updateBookingItem(req.params.id, {
    customerName: customerName || existing.customerName,
    email: email || existing.email,
    phone: phone || existing.phone,
    eventType: eventType || existing.eventType,
    eventDate: eventDate || existing.eventDate,
    selectedServices: selectedServices || existing.selectedServices,
    totalAmount: totalAmount !== undefined ? Number(totalAmount) : existing.totalAmount,
    requirements: requirements !== undefined ? requirements : (notes !== undefined ? notes : existing.requirements),
    status: status || existing.status,
  });

  res.status(200).json(updatedBooking);
});

// @desc Delete booking
// @route DELETE /api/bookings/:id
export const deleteBooking = asyncHandler(async (req: Request, res: Response) => {
  const success = await deleteBookingItem(req.params.id);
  
  if (!success) {
    return res.status(404).json({ success: false, message: 'Booking reservation not found' });
  }

  res.status(200).json({ success: true, message: 'Booking reservation removed successfully' });
});

// @desc Get logged in user's bookings
// @route GET /api/bookings/my-orders
export const getMyOrders = asyncHandler(async (req: AuthRequest, res: Response) => {
  const bookings = await fetchBookings();
  const userBookings = bookings.filter(b => b.customerId === req.user?._id || b.email === req.user?.email);
  res.status(200).json(userBookings);
});

// @desc Update booking status
// @route PUT /api/bookings/:id/status
export const updateBookingStatus = asyncHandler(async (req: Request, res: Response) => {
  const { status } = req.body; // 'Pending', 'Accepted', 'Rejected', 'Completed'
  
  const bookings = await fetchBookings();
  const existing = bookings.find(b => b._id === req.params.id);
  
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Booking reservation not found' });
  }

  const updatedBooking = await updateBookingItem(req.params.id, {
    status
  });

  if (updatedBooking) {
    const emailAdapter = {
      _id: updatedBooking._id ? updatedBooking._id.toString() : 'local_status',
      customerName: updatedBooking.customerName,
      email: updatedBooking.email,
      phone: updatedBooking.phone,
      eventDate: updatedBooking.eventDate,
      eventType: updatedBooking.eventType,
      venue: updatedBooking.venue || 'To Be Nominated',
      selectedServices: updatedBooking.selectedServices || [],
      totalAmount: updatedBooking.totalAmount || 0,
      notes: updatedBooking.requirements || updatedBooking.notes || ''
    };

    try {
      if (status === 'Accepted') {
        await sendBookingAccepted(emailAdapter);
      } else if (status === 'Rejected') {
        await sendBookingRejected(emailAdapter);
      } else if (status === 'Completed') {
        await sendBookingCompleted(emailAdapter);
      }
    } catch (mailErr: any) {
      console.error(`⚠️ Failed to send ${status} status email:`, mailErr.message);
    }
  }

  res.status(200).json(updatedBooking);
});
