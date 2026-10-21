'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, OrderItem, CustomerOrderDetails, Language } from '@/types';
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
  showToast: (title: string, message: string, productName?: string) => void;
  hideToast: () => void;
  generateWhatsAppOrderUrl: (overrideDetails?: Partial<CustomerOrderDetails>, lang?: Language) => string;
  generateSingleProductWhatsAppUrl: (product: Product, size: string, quantity: number, lang?: Language) => string;
  isWhatsAppConfigured: boolean;
  isHydrated: boolean;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'gouri_gobbara_order_list_v1';
const LOCAL_STORAGE_CUSTOMER_KEY = 'gouri_gobbara_customer_details_v1';

export function OrderProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<OrderItem[]>([]);
  const [customerDetails, setCustomerDetails] = useState<CustomerOrderDetails>({
    name: '',
    city: '',
    phone: '',
    deliveryAddress: '',
    notes: '',
  });
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Load from localStorage on client once mounted (prevents SSR hydration mismatch)
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedItems = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (savedItems) {
          setItems(JSON.parse(savedItems));
        }
      } catch {}

      try {
        const savedCustomer = localStorage.getItem(LOCAL_STORAGE_CUSTOMER_KEY);
        if (savedCustomer) {
          setCustomerDetails(JSON.parse(savedCustomer));
        }
      } catch {}

      setIsHydrated(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Synchronize items to localStorage on client ONLY after hydration
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, isHydrated]);

  // Synchronize customer details to localStorage on client ONLY after hydration
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(LOCAL_STORAGE_CUSTOMER_KEY, JSON.stringify(customerDetails));
    } catch {}
  }, [customerDetails, isHydrated]);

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
      'Order List Updated',
      `${product.name} (${size}) has been added to your order inquiry list.`,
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

  const isWhatsAppConfigured = STORE_CONTACT.isWhatsAppConfigured();

  const generateWhatsAppOrderUrl = (
    overrideDetails?: Partial<CustomerOrderDetails>,
    lang: Language = 'kn'
  ): string => {
    if (!isWhatsAppConfigured) {
      return '';
    }

    const customer = { ...customerDetails, ...overrideDetails };
    const isEn = lang === 'en';

    let message = isEn
      ? `🌿 *GOURI GOBBARA - ORDER INQUIRY* 🌿\n`
      : `🌿 *ಗೌರಿ ಗೊಬ್ಬರ (GOURI GOBBARA) - ಆರ್ಡರ್ ವಿಚಾರಣೆ* 🌿\n`;
    message += `───────────────────────────────────────\n`;
    message += isEn
      ? `Hello! I would like to place an order inquiry for Gouri Gobbara natural organic manure:\n\n`
      : `ನಮಸ್ಕಾರ / Hello! ಗೌರಿ ಗೊಬ್ಬರ ಸಾವಯವ ಗೊಬ್ಬರಕ್ಕಾಗಿ ಆರ್ಡರ್ ವಿಚಾರಣೆ:\n\n`;

    if (items.length === 0) {
      message += isEn
        ? `(I am reviewing the Gouri Gobbara product catalogue and would like to inquire about agricultural manure availability and dosage.)\n\n`
        : `(ನಾನು ಗೌರಿ ಗೊಬ್ಬರ ಉತ್ಪನ್ನಗಳ ಪಟ್ಟಿಯನ್ನು ನೋಡುತ್ತಿದ್ದು, ಲಭ್ಯತೆ ಮತ್ತು ಡೋಸೇಜ್ ಕುರಿತು ವಿಚಾರಿಸಲು ಬಯಸುತ್ತೇನೆ.)\n\n`;
    } else {
      items.forEach((item, index) => {
        const itemSubtotal = item.product.discountedPrice * item.quantity;
        const itemName = isEn ? (item.product.nameEn || item.product.name) : item.product.name;
        message += `${index + 1}. *${itemName}*\n`;
        message += `   • Code: *${item.product.code}*\n`;
        message += `   • ${isEn ? 'Pack / Size' : 'ಪ್ಯಾಕ್ ಗಾತ್ರ'}: *${item.size}*\n`;
        message += `   • ${isEn ? 'Quantity' : 'ಪ್ರಮಾಣ'}: *${item.quantity}*\n`;
        message += `   • ${isEn ? 'Unit Price' : 'ದರ'}: ₹${item.product.discountedPrice.toLocaleString('en-IN')} (${isEn ? 'Subtotal' : 'ಒಟ್ಟು'}: ₹${itemSubtotal.toLocaleString('en-IN')})\n\n`;
      });

      message += `───────────────────────────────────────\n`;
      message += isEn
        ? `📦 *Total Packs/Bags:* ${totalItems}\n`
        : `📦 *ಒಟ್ಟು ಪ್ಯಾಕ್‌ಗಳು:* ${totalItems}\n`;
      message += isEn
        ? `💰 *Estimated Total:* ₹${subtotal.toLocaleString('en-IN')}\n`
        : `💰 *ಅಂದಾಜು ಮೊತ್ತ:* ₹${subtotal.toLocaleString('en-IN')}\n`;
      if (totalSavings > 0) {
        message += isEn
          ? `🎉 *Special Savings:* ₹${totalSavings.toLocaleString('en-IN')}\n`
          : `🎉 *ಉಳಿತಾಯ:* ₹${totalSavings.toLocaleString('en-IN')}\n`;
      }
      message += `───────────────────────────────────────\n\n`;
    }

    message += isEn
      ? `📋 *Customer & Delivery Details:*\n`
      : `📋 *ಗ್ರಾಹಕರ ಮತ್ತು ಡೆಲಿವರಿ ವಿವರಗಳು:*\n`;
    message += `• *${isEn ? 'Name' : 'ಹೆಸರು'}:* ${customer.name?.trim() || (isEn ? 'Not specified' : 'ತಿಳಿಸಿಲ್ಲ')}\n`;
    if (customer.phone?.trim()) {
      message += `• *${isEn ? 'Phone' : 'ಫೋನ್'}:* ${customer.phone.trim()}\n`;
    }
    message += `• *${isEn ? 'Village / City' : 'ಊರು / ನಗರ'}:* ${customer.city?.trim() || (isEn ? 'Not specified' : 'ತಿಳಿಸಿಲ್ಲ')}\n`;
    if (customer.deliveryAddress?.trim()) {
      message += `• *${isEn ? 'Delivery Address' : 'ವಿಳಾಸ'}:* ${customer.deliveryAddress.trim()}\n`;
    }
    if (customer.notes?.trim()) {
      message += `• *${isEn ? 'Crops / Requirements' : 'ಬೆಳೆ / ಅಗತ್ಯತೆ'}:* ${customer.notes.trim()}\n`;
    }
    message += isEn
      ? `\nPlease confirm availability, final pricing, and delivery/transport arrangements. Thank you! 🙏`
      : `\nದಯವಿಟ್ಟು ಲಭ್ಯತೆ, ಅಂತಿಮ ದರ ಹಾಗೂ ಸಾಗಾಣಿಕೆ ವ್ಯವಸ್ಥೆಯನ್ನು ಖಚಿತಪಡಿಸಿ. ಧನ್ಯವಾದಗಳು! 🙏`;

    const encoded = encodeURIComponent(message);
    const cleanNumber = STORE_CONTACT.whatsappNumber.replace(/[^0-9]/g, '');
    return `https://wa.me/${cleanNumber}?text=${encoded}`;
  };

  const generateSingleProductWhatsAppUrl = (
    product: Product,
    size: string,
    quantity: number,
    lang: Language = 'kn'
  ): string => {
    if (!isWhatsAppConfigured) {
      return '';
    }

    const isEn = lang === 'en';
    const itemName = isEn ? (product.nameEn || product.name) : product.name;
    const itemTotal = product.discountedPrice * quantity;

    let message = isEn
      ? `🌿 *GOURI GOBBARA - DIRECT PRODUCT INQUIRY* 🌿\n`
      : `🌿 *ಗೌರಿ ಗೊಬ್ಬರ (GOURI GOBBARA) - ನೇರ ವಿಚಾರಣೆ* 🌿\n`;
    message += `───────────────────────────────────────\n`;
    message += isEn
      ? `Hello! I would like to inquire about this Gouri Gobbara product:\n\n`
      : `ನಮಸ್ಕಾರ / Hello! ಈ ಉತ್ಪನ್ನದ ಕುರಿತು ವಿಚಾರಿಸಲು ಬಯಸುತ್ತೇನೆ:\n\n`;
    message += `• *${isEn ? 'Product' : 'ಉತ್ಪನ್ನ'}:* ${itemName}\n`;
    message += `• *Code:* ${product.code}\n`;
    message += `• *${isEn ? 'Selected Pack' : 'ಆಯ್ಕೆ ಮಾಡಿದ ಪ್ಯಾಕ್'}:* ${size}\n`;
    message += `• *${isEn ? 'Quantity' : 'ಪ್ರಮಾಣ'}:* ${quantity}\n`;
    message += `• *${isEn ? 'Estimated Price' : 'ಅಂದಾಜು ಬೆಲೆ'}:* ₹${product.discountedPrice.toLocaleString('en-IN')} each\n`;
    message += `• *${isEn ? 'Subtotal' : 'ಒಟ್ಟು ಮೊತ್ತ'}:* ₹${itemTotal.toLocaleString('en-IN')}\n`;
    message += `───────────────────────────────────────\n`;
    if (customerDetails.name?.trim()) {
      message += `• *${isEn ? 'Customer Name' : 'ಹೆಸರು'}:* ${customerDetails.name.trim()}\n`;
    }
    if (customerDetails.city?.trim()) {
      message += `• *${isEn ? 'Village / City' : 'ಊರು'}:* ${customerDetails.city.trim()}\n`;
    }
    message += isEn
      ? `\nPlease confirm stock availability, dosage guidance, and delivery options. Thank you! 🙏`
      : `\nದಯವಿಟ್ಟು ಸ್ಟಾಕ್ ಲಭ್ಯತೆ, ಡೋಸೇಜ್ ಸಲಹೆ ಹಾಗೂ ಡೆಲಿವರಿ ಆಯ್ಕೆಗಳನ್ನು ತಿಳಿಸಿ. ಧನ್ಯವಾದಗಳು! 🙏`;

    const encoded = encodeURIComponent(message);
    const cleanNumber = STORE_CONTACT.whatsappNumber.replace(/[^0-9]/g, '');
    return `https://wa.me/${cleanNumber}?text=${encoded}`;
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
        showToast,
        hideToast,
        generateWhatsAppOrderUrl,
        generateSingleProductWhatsAppUrl,
        isWhatsAppConfigured,
        isHydrated,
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
