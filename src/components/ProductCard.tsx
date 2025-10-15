import { ShoppingCart, Heart, Star, GitCompare } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onViewDetails: (productId: string) => void;
  isInWishlist: boolean;
  onAddToComparison?: (product: Product) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  onViewDetails,
  isInWishlist,
  onAddToComparison,
}: ProductCardProps) {
  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <CardContent className="p-0">
        <div className="relative" onClick={() => onViewDetails(product.id)}>
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover"
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.tags.includes('sale') && (
              <Badge variant="destructive">
                {discountPercentage}% OFF
              </Badge>
            )}
            {product.tags.includes('popular') && (
              <Badge className="bg-blue-600">Popular</Badge>
            )}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {onAddToComparison && (
              <Button
                size="icon"
                variant="secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToComparison(product);
                }}
              >
                <GitCompare className="h-4 w-4" />
              </Button>
            )}
            <Button
              size="icon"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                onToggleWishlist(product.id);
              }}
            >
              <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
          </div>

          {/* Stock Warning */}
          {product.stock < 10 && (
            <Badge variant="destructive" className="absolute bottom-2 left-2">
              Only {product.stock} left!
            </Badge>
          )}
        </div>

        <div className="p-4">
          <h3 className="line-clamp-1 mb-1" onClick={() => onViewDetails(product.id)}>
            {product.name}
          </h3>
          
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">({product.reviews})</span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl text-blue-600">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          <Button
            className="w-full"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            disabled={product.stock === 0}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
