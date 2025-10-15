// LocalStorage utilities for persistence
import type { CartItem } from './cartUtils';

const CART_KEY = 'shophub_cart';
const WISHLIST_KEY = 'shophub_wishlist';
const USER_KEY = 'shophub_user';
const THEME_KEY = 'shophub_theme';

// Cart persistence
export const saveCart = (items: CartItem[]): void => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save cart:', error);
  }
};

export const loadCart = (): CartItem[] => {
  try {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load cart:', error);
    return [];
  }
};

export const clearCart = (): void => {
  try {
    localStorage.removeItem(CART_KEY);
  } catch (error) {
    console.error('Failed to clear cart:', error);
  }
};

// Wishlist persistence
export const saveWishlist = (items: string[]): void => {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save wishlist:', error);
  }
};

export const loadWishlist = (): string[] => {
  try {
    const stored = localStorage.getItem(WISHLIST_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load wishlist:', error);
    return [];
  }
};

// User session
export const saveUser = (data: { isLoggedIn: boolean; userName: string; userEmail: string; isAdmin: boolean }): void => {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save user:', error);
  }
};

export const loadUser = (): { isLoggedIn: boolean; userName: string; userEmail: string; isAdmin: boolean } | null => {
  try {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Failed to load user:', error);
    return null;
  }
};

export const clearUser = (): void => {
  try {
    localStorage.removeItem(USER_KEY);
  } catch (error) {
    console.error('Failed to clear user:', error);
  }
};

// Theme persistence
export const saveTheme = (theme: 'light' | 'dark'): void => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Failed to save theme:', error);
  }
};

export const loadTheme = (): 'light' | 'dark' => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    return (stored as 'light' | 'dark') || 'light';
  } catch (error) {
    console.error('Failed to load theme:', error);
    return 'light';
  }
};
