// Recently viewed products utility
const STORAGE_KEY = 'recentlyViewed';
const MAX_ITEMS = 8;

export const addToRecentlyViewed = (productId: string): void => {
  try {
    const existing = getRecentlyViewed();
    const filtered = existing.filter(id => id !== productId);
    const updated = [productId, ...filtered].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save to recently viewed:', error);
  }
};

export const getRecentlyViewed = (): string[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to get recently viewed:', error);
    return [];
  }
};

export const clearRecentlyViewed = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear recently viewed:', error);
  }
};
