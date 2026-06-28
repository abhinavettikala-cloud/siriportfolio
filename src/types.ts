/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PortfolioItem {
  _id: string;
  title: string;
  category: string;
  coverImage?: string;
  imageUrl?: string;
  images?: string[];
  description: string;
  status?: string;
  createdAt?: string;
}

export interface ServicePackage {
  _id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  category: 'Wedding' | 'Pre-Wedding' | 'Birthday' | 'Corporate';
  image: string;
  status: 'active' | 'inactive';
}

export interface TestimonialItem {
  _id: string;
  name: string;
  review: string;
  rating: number;
  image: string;
}

export interface CartItem {
  service: ServicePackage;
  customizationNotes?: string;
  quantity?: number; // Usually 1 for events, but support it
}

export interface BookingPayload {
  customerId?: string;
  customerName: string;
  email: string;
  phone: string;
  eventDate: string;
  eventType: string;
  venue?: string;
  notes?: string;
  selectedServices: Array<{
    packageId: string;
    packageName: string;
    price: number;
    notes?: string;
  }>;
  totalAmount: number;
  requirements?: string;
}

export interface BookingData extends BookingPayload {
  _id: string;
  status: 'Pending' | 'Accepted' | 'Rejected' | 'Completed';
  createdAt: string;
}

export interface Customer {
  _id: string;
  name: string;
  email: string;
  phone: string;
  bookings: string[]; // references
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  password?: string;
  role: 'customer' | 'admin';
  createdAt: string;
}
