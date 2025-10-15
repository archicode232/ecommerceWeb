import { Clock } from 'lucide-react';
import { ProductCard } from './ProductCard';
import type { Product } from '../data/products';

interface RecentlyViewedProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onViewDetails: (productId: string) => void;
  wishlist: string[];
}

export function RecentlyViewed({
  products,
  onAddToCart,
  onToggleWishlist,
  onViewDetails,
  wishlist,
}: RecentlyViewedProps) {
  if (products.length === 0) return null;

  return (
    <div className="mt-12">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="h-5 w-5" />
        <h3>Recently Viewed</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            onViewDetails={onViewDetails}
            isInWishlist={wishlist.includes(product.id)}
          />
        ))}
      </div>
    </div>
  );
}
