/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import axios from 'axios';
import { PortfolioItem, ServicePackage, TestimonialItem, BookingPayload, BookingData } from '../types.js';

// Load base API URL from environment, fallback to relative URLs
const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || '';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('siri_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export interface CategoryItem {
  _id: string;
  name: string;
  description?: string;
}

export const DatabaseService = {
  status: async (): Promise<{ provider: string; isMock: boolean }> => {
    try {
      const res = await api.get<{ provider: string; isMock: boolean }>('/api/db-status');
      return res.data;
    } catch {
      return { provider: 'Disconnected Client-Side Offline Failover', isMock: true };
    }
  }
};

// REST endpoints layer
export const SiriPortApi = {
  // Portfolios
  getPortfolios: async (): Promise<PortfolioItem[]> => {
    const res = await api.get<PortfolioItem[]>('/api/portfolio');
    return res.data;
  },
  getPortfolio: async (id: string): Promise<PortfolioItem> => {
    const res = await api.get<PortfolioItem>(`/api/portfolio/${id}`);
    return res.data;
  },
  createPortfolio: async (data: Partial<PortfolioItem> & { base64Image?: string }): Promise<PortfolioItem> => {
    const res = await api.post<PortfolioItem>('/api/portfolio', data);
    return res.data;
  },
  updatePortfolio: async (id: string, data: Partial<PortfolioItem> & { base64Image?: string }): Promise<PortfolioItem> => {
    const res = await api.put<PortfolioItem>(`/api/portfolio/${id}`, data);
    return res.data;
  },
  deletePortfolio: async (id: string): Promise<{ success: boolean; message: string }> => {
    const res = await api.delete<{ success: boolean; message: string }>(`/api/portfolio/${id}`);
    return res.data;
  },

  // Services
  getServices: async (): Promise<ServicePackage[]> => {
    const res = await api.get<ServicePackage[]>('/api/services');
    return res.data;
  },
  getService: async (id: string): Promise<ServicePackage> => {
    const res = await api.get<ServicePackage>(`/api/services/${id}`);
    return res.data;
  },
  createService: async (data: Partial<ServicePackage>): Promise<ServicePackage> => {
    const res = await api.post<ServicePackage>('/api/services', data);
    return res.data;
  },
  updateService: async (id: string, data: Partial<ServicePackage>): Promise<ServicePackage> => {
    const res = await api.put<ServicePackage>(`/api/services/${id}`, data);
    return res.data;
  },
  deleteService: async (id: string): Promise<{ success: boolean; message: string }> => {
    const res = await api.delete<{ success: boolean; message: string }>(`/api/services/${id}`);
    return res.data;
  },

  // Bookings
  getBookings: async (): Promise<BookingData[]> => {
    const res = await api.get<BookingData[]>('/api/bookings');
    return res.data;
  },
  getMyOrders: async (): Promise<BookingData[]> => {
    const res = await api.get<BookingData[]>('/api/bookings/my-orders');
    return res.data;
  },
  getBooking: async (id: string): Promise<BookingData> => {
    const res = await api.get<BookingData>(`/api/bookings/${id}`);
    return res.data;
  },
  createBooking: async (data: BookingPayload): Promise<BookingData> => {
    const res = await api.post<BookingData>('/api/bookings', data);
    return res.data;
  },
  updateBooking: async (id: string, data: Partial<BookingData>): Promise<BookingData> => {
    const res = await api.put<BookingData>(`/api/bookings/${id}`, data);
    return res.data;
  },
  updateBookingStatus: async (id: string, status: string): Promise<BookingData> => {
    const res = await api.put<BookingData>(`/api/bookings/${id}/status`, { status });
    return res.data;
  },
  deleteBooking: async (id: string): Promise<{ success: boolean; message: string }> => {
    const res = await api.delete<{ success: boolean; message: string }>(`/api/bookings/${id}`);
    return res.data;
  },

  // Testimonials
  getTestimonials: async (): Promise<TestimonialItem[]> => {
    const res = await api.get<TestimonialItem[]>('/api/testimonials');
    return res.data;
  },

  // Categories
  getCategories: async (): Promise<CategoryItem[]> => {
    const res = await api.get<CategoryItem[]>('/api/categories');
    return res.data;
  },
};

// Legacy and direct aliases for backward compatibility with pre-existing view structures
export const PortfolioService = {
  list: () => SiriPortApi.getPortfolios(),
  create: (data: any) => SiriPortApi.createPortfolio(data),
  delete: (id: string) => SiriPortApi.deletePortfolio(id),
};

export const ServicesService = {
  list: () => SiriPortApi.getServices(),
  create: (data: any) => SiriPortApi.createService(data),
  delete: (id: string) => SiriPortApi.deleteService(id),
};

export const BookingService = {
  list: () => SiriPortApi.getBookings(),
  create: (data: any) => SiriPortApi.createBooking(data),
  delete: (id: string) => SiriPortApi.deleteBooking(id),
};

export const BookingsService = BookingService;

export const TestimonialsService = {
  list: () => SiriPortApi.getTestimonials(),
};

export const CategoriesService = {
  list: () => SiriPortApi.getCategories(),
};

export const AuthService = {
  login: async (data: any) => {
    const res = await api.post('/api/auth/login', data);
    return res.data;
  },
  register: async (data: any) => {
    const res = await api.post('/api/auth/register', data);
    return res.data;
  },
  forgotPassword: async (data: any) => {
    const res = await api.post('/api/auth/forgotpassword', data);
    return res.data;
  },
  resetPassword: async (data: any) => {
    const res = await api.post('/api/auth/resetpassword', data);
    return res.data;
  }
};
