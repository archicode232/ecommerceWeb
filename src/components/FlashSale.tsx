import { Zap } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { ProductCard } from './ProductCard';
import { CountdownTimer } from './CountdownTimer';
import type { Product } from '../data/products';

interface FlashSaleProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onViewDetails: (productId: string) => void;
  wishlist: string[];
  onAddToComparison?: (product: Product) => void;
}

export function FlashSale({
  products,
  onAddToCart,
  onToggleWishlist,
  onViewDetails,
  wishlist,
  onAddToComparison,
}: FlashSaleProps) {
  // Flash sale ends in 24 hours
  const endDate = new Date();
  endDate.setHours(endDate.getHours() + 24);

  // Only show products on sale
  const saleProducts = products.filter(p => p.tags.includes('sale')).slice(0, 4);

  if (saleProducts.length === 0) return null;

  return (
    <Card className="bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-600 text-white p-2 rounded-lg">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-red-600">Flash Sale</h2>
              <p className="text-sm text-gray-600">Limited time offers - Hurry up!</p>
            </div>
          </div>
          
          <CountdownTimer endDate={endDate} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {saleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              onViewDetails={onViewDetails}
              isInWishlist={wishlist.includes(product.id)}
              onAddToComparison={onAddToComparison}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
