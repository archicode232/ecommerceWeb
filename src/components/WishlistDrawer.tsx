import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Product } from '../data/products';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  onClose,
  products,
  onRemove,
  onAddToCart,
}: WishlistDrawerProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            My Wishlist ({products.length})
          </SheetTitle>
        </SheetHeader>

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96">
            <Heart className="h-16 w-16 text-gray-300 mb-4" />
            <p className="text-gray-500">Your wishlist is empty</p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {products.map((product) => (
              <div key={product.id} className="flex gap-4 border-b pb-4">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-24 h-24 object-cover rounded"
                />

                <div className="flex-1 min-w-0">
                  <h4 className="line-clamp-2 mb-2">{product.name}</h4>
                  <p className="text-blue-600 mb-3">${product.price}</p>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        onAddToCart(product);
                        onRemove(product.id);
                      }}
                      disabled={product.stock === 0}
                    >
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onRemove(product.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
