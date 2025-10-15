// Cart utility functions
export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  stock: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  discount: number;
}

export const calculateCartTotals = (items: CartItem[], discountAmount: number = 0): Cart => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1; // 10% tax
  const shipping = subtotal > 100 ? 0 : 15; // Free shipping over $100
  const total = subtotal + tax + shipping - discountAmount;

  return {
    items,
    subtotal,
    tax,
    shipping,
    total,
    discount: discountAmount,
  };
};

export const addToCart = (items: CartItem[], newItem: CartItem): CartItem[] => {
  const existingItem = items.find(item => item.productId === newItem.productId);
  
  if (existingItem) {
    return items.map(item =>
      item.productId === newItem.productId
        ? { ...item, quantity: Math.min(item.quantity + newItem.quantity, item.stock) }
        : item
    );
  }
  
  return [...items, newItem];
};

export const removeFromCart = (items: CartItem[], productId: string): CartItem[] => {
  return items.filter(item => item.productId !== productId);
};

export const updateQuantity = (items: CartItem[], productId: string, quantity: number): CartItem[] => {
  return items.map(item =>
    item.productId === productId
      ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) }
      : item
  );
};

// Coupon validation
export const coupons = {
  'SAVE10': { discount: 0.10, type: 'percentage' as const },
  'SAVE20': { discount: 0.20, type: 'percentage' as const },
  'FLAT50': { discount: 50, type: 'fixed' as const },
};

export const applyCoupon = (subtotal: number, code: string): number => {
  const coupon = coupons[code.toUpperCase() as keyof typeof coupons];
  
  if (!coupon) return 0;
  
  if (coupon.type === 'percentage') {
    return subtotal * coupon.discount;
  }
  
  return coupon.discount;
};
