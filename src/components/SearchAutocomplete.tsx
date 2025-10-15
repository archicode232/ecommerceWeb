import { useState, useEffect, useRef } from 'react';
import { Search, Clock, TrendingUp } from 'lucide-react';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import type { Product } from '../data/products';

interface SearchAutocompleteProps {
  products: Product[];
  value: string;
  onChange: (value: string) => void;
  onSelectProduct: (productId: string) => void;
  className?: string;
}

const RECENT_SEARCHES_KEY = 'shophub_recent_searches';
const MAX_RECENT = 5;

export function SearchAutocomplete({
  products,
  value,
  onChange,
  onSelectProduct,
  className,
}: SearchAutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Load recent searches
  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
      if (stored) {
        setRecentSearches(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load recent searches:', error);
    }
  }, []);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Save search to recent
  const saveRecentSearch = (query: string) => {
    if (!query.trim()) return;
    
    try {
      const updated = [
        query,
        ...recentSearches.filter((s) => s.toLowerCase() !== query.toLowerCase()),
      ].slice(0, MAX_RECENT);
      
      setRecentSearches(updated);
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save recent search:', error);
    }
  };

  // Filter products
  const filteredProducts = value.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(value.toLowerCase()) ||
            p.description.toLowerCase().includes(value.toLowerCase()) ||
            p.category.toLowerCase().includes(value.toLowerCase())
        )
        .slice(0, 5)
    : [];

  // Popular searches (mock)
  const popularSearches = ['Headphones', 'Smart Watch', 'Laptop', 'Shoes', 'Sunglasses'];

  const handleSelectProduct = (productId: string, productName: string) => {
    saveRecentSearch(productName);
    onChange('');
    setIsOpen(false);
    onSelectProduct(productId);
  };

  const handleSelectSearch = (query: string) => {
    onChange(query);
    saveRecentSearch(query);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          type="search"
          placeholder="Search products..."
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="pl-10"
        />
      </div>

      {isOpen && (
        <Card className="absolute top-full mt-2 w-full z-50 max-h-96 overflow-auto">
          <CardContent className="p-0">
            {/* Product Suggestions */}
            {filteredProducts.length > 0 && (
              <div className="border-b">
                <div className="p-3 bg-gray-50">
                  <p className="text-sm text-gray-600">Products</p>
                </div>
                {filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleSelectProduct(product.id, product.name)}
                    className="w-full p-3 hover:bg-gray-50 flex items-center gap-3 text-left transition-colors"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="line-clamp-1">{product.name}</p>
                      <p className="text-sm text-blue-600">${product.price}</p>
                    </div>
                    {product.tags.includes('sale') && (
                      <Badge variant="destructive" className="text-xs">
                        Sale
                      </Badge>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Recent Searches */}
            {recentSearches.length > 0 && !value.trim() && (
              <div className="border-b">
                <div className="p-3 bg-gray-50 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-600" />
                  <p className="text-sm text-gray-600">Recent Searches</p>
                </div>
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectSearch(search)}
                    className="w-full p-3 hover:bg-gray-50 text-left transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            )}

            {/* Popular Searches */}
            {!value.trim() && (
              <div>
                <div className="p-3 bg-gray-50 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-gray-600" />
                  <p className="text-sm text-gray-600">Popular Searches</p>
                </div>
                {popularSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectSearch(search)}
                    className="w-full p-3 hover:bg-gray-50 text-left transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            )}

            {/* No Results */}
            {value.trim() && filteredProducts.length === 0 && (
              <div className="p-8 text-center text-gray-500">
                <p>No products found for "{value}"</p>
                <p className="text-sm mt-1">Try a different search term</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
