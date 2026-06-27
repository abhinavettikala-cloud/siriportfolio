import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext.tsx';
import { SiriPortApi } from '../services/api.js';
import { Package, Calendar, Clock, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export const MyOrders: React.FC = () => {
  const { user } = useAuth();
  const { data: orders, isLoading, error } = useQuery({
    queryKey: ['my-orders'],
    queryFn: SiriPortApi.getMyOrders,
    refetchInterval: 10000, // Poll every 10 seconds for real-time status updates
    enabled: !!user // Only fetch if user is logged in
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Accepted':
        return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold uppercase tracking-wider">Accepted</span>;
      case 'Rejected':
        return <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold uppercase tracking-wider">Rejected</span>;
      case 'Completed':
        return <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold uppercase tracking-wider">Completed</span>;
      case 'Pending':
      default:
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold uppercase tracking-wider">Pending</span>;
    }
  };

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-offwhite">
        <p className="text-gray-500 text-lg">Please sign in to view your orders.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-offwhite">
        <p className="text-gold-600 font-medium">Loading your reservations...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-offwhite">
        <p className="text-red-500 font-medium">Failed to load reservations.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-offwhite py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-display font-light text-charcoal tracking-widest uppercase mb-4">
            My Orders
          </h1>
          <p className="text-gray-500 text-sm font-light">
            Welcome back, {user.name}. Here are your reservations and session tracking details.
          </p>
        </div>

        {(!orders || orders.length === 0) ? (
          <div className="text-center p-12 bg-white rounded-xl shadow-sm border border-gold-200/40">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-charcoal">No bookings found</h3>
            <p className="text-gray-500 mt-2">You haven't made any reservations yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, idx) => (
              <motion.div 
                key={order._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-xl shadow-sm border border-gold-200/40 overflow-hidden"
              >
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                    <div>
                      <h3 className="text-xl font-display text-charcoal uppercase tracking-widest mb-1">
                        {order.eventType}
                      </h3>
                      <p className="text-xs text-gray-400 font-mono">Ref: {order._id}</p>
                    </div>
                    <div className="mt-4 sm:mt-0 flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gold-600">${(order.totalAmount || 0).toLocaleString()}</p>
                      </div>
                      <div>
                        {getStatusBadge(order.status || 'Pending')}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2 text-gold-500" />
                      {order.eventDate}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-2 text-gold-500" />
                      {order.venue || 'To Be Nominated'}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-2 text-gold-500" />
                      Booked on: {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-6">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Packages Included</h4>
                    <div className="space-y-3">
                      {order.selectedServices?.map((srv, i) => (
                        <div key={i} className="flex justify-between items-center text-sm">
                          <span className="text-charcoal">{srv.packageName}</span>
                          <span className="text-gray-500">${srv.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
