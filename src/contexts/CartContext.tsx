/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, ServicePackage } from '../types.js';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (service: ServicePackage, customization?: string) => void;
  removeFromCart: (packageId: string) => void;
  updateCustomization: (packageId: string, customization: string) => void;
  clearCart: () => void;
  totalPrice: number;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [currentTab, setCurrentTabState] = useState<string>('home');

  // Load cart from localStorage on init
  useEffect(() => {
    const savedCart = localStorage.getItem('siri_cart_items');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (err) {
        console.error("⚠️ Failed to restore saved shopping cart items:", err);
      }
    }

    // Capture standard window hash for native browser deep links
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setCurrentTabState(hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial check
    if (window.location.hash) {
      handleHashChange();
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Sync cart item arrays to localStorage
  const saveCartToStorage = (updatedCart: CartItem[]) => {
    setCartItems(updatedCart);
    localStorage.setItem('siri_cart_items', JSON.stringify(updatedCart));
  };

  const setCurrentTab = (tab: string) => {
    window.location.hash = `#${tab}`;
    setCurrentTabState(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (service: ServicePackage, customization = '') => {
    const exists = cartItems.find(item => item.service._id === service._id);
    if (exists) {
      // Just update customization notes if matching item already exists
      const updated = cartItems.map(item => 
        item.service._id === service._id 
          ? { ...item, customizationNotes: customization ? `${item.customizationNotes}\n${customization}` : item.customizationNotes }
          : item
      );
      saveCartToStorage(updated);
    } else {
      const updated = [...cartItems, { service, customizationNotes: customization, quantity: 1 }];
      saveCartToStorage(updated);
    }
  };

  const removeFromCart = (packageId: string) => {
    const updated = cartItems.filter(item => item.service._id !== packageId);
    saveCartToStorage(updated);
  };

  const updateCustomization = (packageId: string, customization: string) => {
    const updated = cartItems.map(item => 
      item.service._id === packageId 
        ? { ...item, customizationNotes: customization }
        : item
    );
    saveCartToStorage(updated);
  };

  const clearCart = () => {
    saveCartToStorage([]);
  };

  // Compute total service sum
  const totalPrice = cartItems.reduce((acc, item) => {
    return acc + (item.service.price * (item.quantity || 1));
  }, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateCustomization,
      clearCart,
      totalPrice,
      currentTab,
      setCurrentTab
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider element');
  }
  return context;
};
