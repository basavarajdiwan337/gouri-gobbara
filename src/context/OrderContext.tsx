'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, OrderItem, CustomerOrderDetails } from '@/types';
import { STORE_CONTACT } from '@/data/products';

interface ToastState {
  title: string;
  message: string;
  productName?: string;
}

interface OrderContextType {
  items: OrderItem[];
  addToOrder: (product: Product, size: string, quantity?: number) => void;
  removeFromOrder: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearOrder: () => void;
  totalItems: number;
  subtotal: number;
  originalTotal: number;
  totalSavings: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  customerDetails: CustomerOrderDetails;
  updateCustomerDetails: (details: Partial<CustomerOrderDetails>) => void;
  toast: ToastState | null;
  hideToast: () => void;
  generateWhatsAppOrderUrl: (overrideDetails?: Partial<CustomerOrderDetails>) => string;
  generateSingleProductWhatsAppUrl: (product: Product, size: string, quantity: number) => string;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'jai_bhavani_order_list_v1';
const LOCAL_STORAGE_CUSTOMER_KEY = 'jai_bhavani_customer_details_v1';

export function OrderProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<OrderItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const savedItems = localStorage.getItem(LOCAL_STORAGE_KEY);
      return savedItems ? JSON.parse(savedItems) : [];
    } catch {
      return [];
    }
  });

  const [customerDetails, setCustomerDetails] = useState<CustomerOrderDetails>(() => {
    if (typeof window === 'undefined') {
      return { name: '', city: '', phone: '', notes: '' };
    }
    try {
      const savedCustomer = localStorage.getItem(LOCAL_STORAGE_CUSTOMER_KEY);
      return savedCustomer
        ? JSON.parse(savedCustomer)
        : { name: '', city: '', phone: '', notes: '' };
    } catch {
      return { name: '', city: '', phone: '', notes: '' };
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Synchronize items to localStorage on client
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore
    }
  }, [items]);

  // Synchronize customer details to localStorage on client
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CUSTOMER_KEY, JSON.stringify(customerDetails));
    } catch {
      // Ignore
    }
  }, [customerDetails]);

  const updateCustomerDetails = (details: Partial<CustomerOrderDetails>) => {
    setCustomerDetails((prev) => ({ ...prev, ...details }));
  };

  const showToast = (title: string, message: string, productName?: string) => {
    setToast({ title, message, productName });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const hideToast = () => setToast(null);

  const addToOrder = (product: Product, size: string, quantity = 1) => {
    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );

      if (existingIndex > -1) {
        const next = [...prevItems];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }

      return [...prevItems, { product, size, quantity }];
    });

    showToast(
      'Added to Order List',
      `${product.name} (Size: ${size}) has been added to your order inquiry list.`,
      product.name
    );
  };

  const removeFromOrder = (productId: string, size: string) => {
    setItems((prevItems) =>
      prevItems.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const updateQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromOrder(productId, size);
      return;
    }

    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.product.id === productId && item.size === size) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearOrder = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.discountedPrice * item.quantity,
    0
  );
  const originalTotal = items.reduce(
    (sum, item) => sum + item.product.originalPrice * item.quantity,
    0
  );
  const totalSavings = originalTotal - subtotal;

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const generateWhatsAppOrderUrl = (overrideDetails?: Partial<CustomerOrderDetails>): string => {
    const customer = { ...customerDetails, ...overrideDetails };

    let message = `✨ *JAI BHAVANI BANGLES - ORDER INQUIRY (SHRUTI)* ✨\n`;
    message += `───────────────────────────────────────\n`;
    message += `Namaste Shruti! I would like to order the following handcrafted bangles:\n\n`;

    if (items.length === 0) {
      message += `(I am browsing your catalog and would like to inquire about customized handmade bangles.)\n\n`;
    } else {
      items.forEach((item, index) => {
        const itemSubtotal = item.product.discountedPrice * item.quantity;
        message += `${index + 1}. *${item.product.name}*\n`;
        message += `   • Code: *${item.product.code}*\n`;
        message += `   • Bangle Size: *${item.size}*\n`;
        message += `   • Quantity: *${item.quantity}*\n`;
        message += `   • Price: ₹${item.product.discountedPrice.toLocaleString('en-IN')} each (Subtotal: ₹${itemSubtotal.toLocaleString('en-IN')})\n\n`;
      });

      message += `───────────────────────────────────────\n`;
      message += `📦 *Total Pieces:* ${totalItems}\n`;
      message += `💰 *Estimated Total:* ₹${subtotal.toLocaleString('en-IN')}\n`;
      if (totalSavings > 0) {
        message += `🎉 *Special Discount Saved:* ₹${totalSavings.toLocaleString('en-IN')}\n`;
      }
      message += `───────────────────────────────────────\n\n`;
    }

    message += `📋 *Customer Details:*\n`;
    message += `• *Name:* ${customer.name?.trim() || 'Not specified'}\n`;
    message += `• *City / Town:* ${customer.city?.trim() || 'Not specified'}\n`;
    if (customer.notes?.trim()) {
      message += `• *Custom Note / Sizing:* ${customer.notes.trim()}\n`;
    }
    message += `\nPlease confirm availability, dispatch date, and UPI payment details. Dhanyavad! 🙏`;

    const encoded = encodeURIComponent(message);
    return `https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encoded}`;
  };

  const generateSingleProductWhatsAppUrl = (
    product: Product,
    size: string,
    quantity: number
  ): string => {
    const itemTotal = product.discountedPrice * quantity;
    let message = `✨ *JAI BHAVANI BANGLES - DIRECT INQUIRY (SHRUTI)* ✨\n`;
    message += `───────────────────────────────────────\n`;
    message += `Namaste Shruti! I want to order this specific handcrafted bangle:\n\n`;
    message += `• *Product:* ${product.name}\n`;
    message += `• *Code:* ${product.code}\n`;
    message += `• *Selected Size:* ${size}\n`;
    message += `• *Quantity:* ${quantity}\n`;
    message += `• *Offer Price:* ₹${product.discountedPrice.toLocaleString('en-IN')} each\n`;
    message += `• *Total Amount:* ₹${itemTotal.toLocaleString('en-IN')}\n`;
    message += `───────────────────────────────────────\n`;
    if (customerDetails.name?.trim()) {
      message += `• *Customer Name:* ${customerDetails.name.trim()}\n`;
    }
    if (customerDetails.city?.trim()) {
      message += `• *City:* ${customerDetails.city.trim()}\n`;
    }
    message += `\nPlease confirm dispatch date, wrist sizing assistance, and payment method. Dhanyavad! 🙏`;

    const encoded = encodeURIComponent(message);
    return `https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encoded}`;
  };

  return (
    <OrderContext.Provider
      value={{
        items,
        addToOrder,
        removeFromOrder,
        updateQuantity,
        clearOrder,
        totalItems,
        subtotal,
        originalTotal,
        totalSavings,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        customerDetails,
        updateCustomerDetails,
        toast,
        hideToast,
        generateWhatsAppOrderUrl,
        generateSingleProductWhatsAppUrl,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
}
